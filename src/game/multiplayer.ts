import Peer, { type DataConnection } from 'peerjs';
import type { AiDifficulty, GameState, PlayerSeatConfig, VillainId } from './types';
import { VILLAIN_LIST } from './villains';

const PEER_PREFIX = 'villainous-vrr-';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export interface OnlineSeat {
  seatIndex: number;
  peerId: string | null;
  playerName: string;
  villainId: VillainId;
  isHost: boolean;
  isAi: boolean;
  connected: boolean;
}

export interface OnlineLobbySnapshot {
  role: 'host' | 'guest';
  roomCode: string;
  mySeatIndex: number;
  seats: OnlineSeat[];
  difficulty: AiDifficulty;
  status: 'connecting' | 'lobby' | 'playing' | 'error';
  errorMessage?: string;
}

type WireMessage =
  | { type: 'join'; playerName: string }
  | { type: 'pick_villain'; villainId: VillainId }
  | { type: 'seat_assigned'; seatIndex: number; roomCode: string }
  | {
      type: 'lobby_update';
      roomCode: string;
      seats: OnlineSeat[];
      difficulty: AiDifficulty;
      started: boolean;
    }
  | { type: 'game_start'; state: GameState }
  | { type: 'state_update'; state: GameState; version: number }
  | { type: 'sync_state'; state: GameState }
  | { type: 'error'; message: string };

export function generateRoomCode(): string {
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return code;
}

export function normalizeRoomCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
}

export function getInviteUrl(roomCode: string): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.search = `?room=${encodeURIComponent(roomCode)}`;
  return url.toString();
}

export interface OnlineRoomCallbacks {
  onLobbyChange: (snapshot: OnlineLobbySnapshot) => void;
  onGameStart: (state: GameState, mySeatIndex: number) => void;
  onStateUpdate: (state: GameState) => void;
}

export class OnlineRoomController {
  private peer: Peer | null = null;
  private hostConn: DataConnection | null = null; // Guest -> Host
  private guestConns = new Map<string, DataConnection>(); // Host -> Guests (by peerId)
  private callbacks: OnlineRoomCallbacks;

  private role: 'host' | 'guest' = 'host';
  private roomCode = '';
  private mySeatIndex = 0;
  private seats: OnlineSeat[] = [];
  private difficulty: AiDifficulty = 'normal';
  private status: OnlineLobbySnapshot['status'] = 'connecting';
  private errorMessage: string | undefined;
  private started = false;
  private stateVersion = 0;

  constructor(callbacks: OnlineRoomCallbacks) {
    this.callbacks = callbacks;
  }

  private emitLobby() {
    this.callbacks.onLobbyChange({
      role: this.role,
      roomCode: this.roomCode,
      mySeatIndex: this.mySeatIndex,
      seats: this.seats.map((s) => ({ ...s })),
      difficulty: this.difficulty,
      status: this.status,
      errorMessage: this.errorMessage,
    });
  }

  private broadcastLobby() {
    if (this.role !== 'host') return;
    const msg: WireMessage = {
      type: 'lobby_update',
      roomCode: this.roomCode,
      seats: this.seats,
      difficulty: this.difficulty,
      started: this.started,
    };
    this.guestConns.forEach((conn) => {
      if (conn.open) conn.send(msg);
    });
  }

  private pickUnusedVillain(excludeSeatIdx?: number): VillainId {
    const used = new Set(
      this.seats
        .filter((s) => s.seatIndex !== excludeSeatIdx)
        .map((s) => s.villainId)
    );
    return VILLAIN_LIST.find((v) => !used.has(v.id))?.id ?? 'prince_john';
  }

  /** Host: create a new online room with a 6-character code */
  createRoom(hostName: string, seatCount: number, difficulty: AiDifficulty, hostVillain: VillainId) {
    this.destroy();
    this.role = 'host';
    this.roomCode = generateRoomCode();
    this.mySeatIndex = 0;
    this.difficulty = difficulty;
    this.started = false;
    this.status = 'connecting';
    this.errorMessage = undefined;

    const cleanName = hostName.trim() || 'Anfitrión';
    const initialSeats: OnlineSeat[] = [
      {
        seatIndex: 0,
        peerId: 'host',
        playerName: cleanName,
        villainId: hostVillain,
        isHost: true,
        isAi: false,
        connected: true,
      },
    ];
    const used = new Set<VillainId>([hostVillain]);
    for (let i = 1; i < Math.min(6, Math.max(2, seatCount)); i++) {
      const nextV = VILLAIN_LIST.find((v) => !used.has(v.id))?.id ?? 'maleficent';
      used.add(nextV);
      initialSeats.push({
        seatIndex: i,
        peerId: null,
        playerName: `IA ${i + 1}`,
        villainId: nextV,
        isHost: false,
        isAi: true,
        connected: false,
      });
    }
    this.seats = initialSeats;
    this.emitLobby();

    const peer = new Peer(`${PEER_PREFIX}${this.roomCode}`);
    this.peer = peer;

    peer.on('open', () => {
      this.status = 'lobby';
      this.emitLobby();
    });

    peer.on('connection', (conn) => {
      conn.on('data', (raw) => {
        this.handleHostIncoming(conn, raw as WireMessage);
      });
      conn.on('close', () => {
        this.handleGuestDisconnected(conn.peer);
      });
      conn.on('error', () => {
        this.handleGuestDisconnected(conn.peer);
      });
    });

    peer.on('error', (err) => {
      this.status = 'error';
      this.errorMessage =
        err.type === 'unavailable-id'
          ? 'El código de sala ya está en uso. Intenta crear otra sala.'
          : `Error de conexión P2P: ${err.message || err.type}`;
      this.emitLobby();
    });
  }

  private handleHostIncoming(conn: DataConnection, msg: WireMessage) {
    if (!msg || typeof msg !== 'object') return;

    if (msg.type === 'join') {
      if (this.started) {
        conn.send({ type: 'error', message: 'La partida ya ha comenzado.' } satisfies WireMessage);
        return;
      }
      // Find first open AI/unoccupied seat
      const openSeat = this.seats.find((s) => !s.isHost && !s.peerId);
      if (!openSeat) {
        // Auto-expand up to 6 if room has < 6 seats
        if (this.seats.length < 6) {
          const newIdx = this.seats.length;
          const v = this.pickUnusedVillain();
          this.seats.push({
            seatIndex: newIdx,
            peerId: conn.peer,
            playerName: msg.playerName.trim() || `Jugador ${newIdx + 1}`,
            villainId: v,
            isHost: false,
            isAi: false,
            connected: true,
          });
          this.guestConns.set(conn.peer, conn);
          conn.send({
            type: 'seat_assigned',
            seatIndex: newIdx,
            roomCode: this.roomCode,
          } satisfies WireMessage);
          this.emitLobby();
          this.broadcastLobby();
          return;
        }
        conn.send({ type: 'error', message: 'La sala está llena (máximo 6 jugadores).' } satisfies WireMessage);
        return;
      }
      openSeat.peerId = conn.peer;
      openSeat.playerName = msg.playerName.trim() || `Jugador ${openSeat.seatIndex + 1}`;
      openSeat.isAi = false;
      openSeat.connected = true;
      this.guestConns.set(conn.peer, conn);
      conn.send({
        type: 'seat_assigned',
        seatIndex: openSeat.seatIndex,
        roomCode: this.roomCode,
      } satisfies WireMessage);
      this.emitLobby();
      this.broadcastLobby();
      return;
    }

    if (msg.type === 'pick_villain') {
      const seat = this.seats.find((s) => s.peerId === conn.peer);
      if (!seat || this.started) return;
      this.assignVillainToSeat(seat.seatIndex, msg.villainId);
      return;
    }

    if (msg.type === 'sync_state' && this.started) {
      this.stateVersion += 1;
      const relay: WireMessage = {
        type: 'state_update',
        state: msg.state,
        version: this.stateVersion,
      };
      this.guestConns.forEach((c, pid) => {
        if (pid !== conn.peer && c.open) c.send(relay);
      });
      this.callbacks.onStateUpdate(msg.state);
    }
  }

  private handleGuestDisconnected(peerId: string) {
    this.guestConns.delete(peerId);
    const seat = this.seats.find((s) => s.peerId === peerId);
    if (!seat) return;
    if (!this.started) {
      seat.peerId = null;
      seat.isAi = true;
      seat.connected = false;
      seat.playerName = `IA ${seat.seatIndex + 1}`;
    } else {
      seat.connected = false;
    }
    this.emitLobby();
    this.broadcastLobby();
  }

  /** Guest: join an existing room by 6-character code */
  joinRoom(rawCode: string, playerName: string) {
    this.destroy();
    const code = normalizeRoomCode(rawCode);
    if (code.length < 4) {
      this.status = 'error';
      this.errorMessage = 'Introduce un código de sala válido (6 caracteres).';
      this.emitLobby();
      return;
    }
    this.role = 'guest';
    this.roomCode = code;
    this.mySeatIndex = -1;
    this.seats = [];
    this.started = false;
    this.status = 'connecting';
    this.errorMessage = undefined;
    this.emitLobby();

    const peer = new Peer();
    this.peer = peer;

    peer.on('open', () => {
      const conn = peer.connect(`${PEER_PREFIX}${code}`, { reliable: true });
      this.hostConn = conn;

      conn.on('open', () => {
        conn.send({
          type: 'join',
          playerName: playerName.trim() || 'Invitado',
        } satisfies WireMessage);
      });

      conn.on('data', (raw) => {
        this.handleGuestIncoming(raw as WireMessage);
      });

      conn.on('close', () => {
        if (this.status !== 'error') {
          this.status = 'error';
          this.errorMessage = 'Se perdió la conexión con el anfitrión de la sala.';
          this.emitLobby();
        }
      });

      conn.on('error', () => {
        this.status = 'error';
        this.errorMessage = 'No se pudo conectar con la sala. Verifica el código.';
        this.emitLobby();
      });
    });

    peer.on('error', (err) => {
      this.status = 'error';
      this.errorMessage =
        err.type === 'peer-unavailable'
          ? `No existe ninguna sala activa con el código ${code}.`
          : `Error de conexión P2P: ${err.message || err.type}`;
      this.emitLobby();
    });
  }

  private handleGuestIncoming(msg: WireMessage) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'error') {
      this.status = 'error';
      this.errorMessage = msg.message;
      this.emitLobby();
      return;
    }
    if (msg.type === 'seat_assigned') {
      this.mySeatIndex = msg.seatIndex;
      this.roomCode = msg.roomCode;
      this.status = 'lobby';
      this.emitLobby();
      return;
    }
    if (msg.type === 'lobby_update') {
      this.seats = msg.seats;
      this.difficulty = msg.difficulty;
      this.started = msg.started;
      if (this.status === 'connecting') this.status = 'lobby';
      this.emitLobby();
      return;
    }
    if (msg.type === 'game_start') {
      this.started = true;
      this.status = 'playing';
      const resolvedSeat =
        this.mySeatIndex >= 0
          ? this.mySeatIndex
          : (this.seats.find((s) => s.peerId === this.peer?.id)?.seatIndex ?? 1);
      this.mySeatIndex = resolvedSeat;
      this.emitLobby();
      this.callbacks.onGameStart(msg.state, resolvedSeat);
      return;
    }
    if (msg.type === 'state_update') {
      if (msg.version >= this.stateVersion) {
        this.stateVersion = msg.version;
        this.callbacks.onStateUpdate(msg.state);
      }
    }
  }

  /** Assign a villain to a seat (swapping if another seat already has it) */
  assignVillainToSeat(seatIndex: number, villainId: VillainId) {
    if (this.role === 'guest') {
      if (this.hostConn?.open) {
        this.hostConn.send({ type: 'pick_villain', villainId } satisfies WireMessage);
      }
      return;
    }
    const target = this.seats[seatIndex];
    if (!target || target.villainId === villainId) return;
    const conflict = this.seats.find((s) => s.seatIndex !== seatIndex && s.villainId === villainId);
    if (conflict) {
      conflict.villainId = target.villainId;
    }
    target.villainId = villainId;
    this.emitLobby();
    this.broadcastLobby();
  }

  /** Host: change total seats (2..6) */
  setSeatCount(count: 2 | 3 | 4 | 5 | 6) {
    if (this.role !== 'host' || this.started) return;
    if (this.seats.length > count) {
      // Only remove trailing seats that don't have connected guests
      while (this.seats.length > count && !this.seats[this.seats.length - 1].peerId) {
        this.seats.pop();
      }
    } else {
      while (this.seats.length < count) {
        const idx = this.seats.length;
        this.seats.push({
          seatIndex: idx,
          peerId: null,
          playerName: `IA ${idx + 1}`,
          villainId: this.pickUnusedVillain(),
          isHost: false,
          isAi: true,
          connected: false,
        });
      }
    }
    this.emitLobby();
    this.broadcastLobby();
  }

  setDifficulty(diff: AiDifficulty) {
    if (this.role !== 'host' || this.started) return;
    this.difficulty = diff;
    this.emitLobby();
    this.broadcastLobby();
  }

  /** Host: build PlayerSeatConfig[] for createGame */
  buildSeatConfigs(): PlayerSeatConfig[] {
    return this.seats.map((s) => ({
      villainId: s.villainId,
      isAi: s.isAi,
      name: s.playerName,
    }));
  }

  /** Host: launch game and broadcast initial GameState to all guests */
  startOnlineGame(initialState: GameState) {
    if (this.role !== 'host') return;
    this.started = true;
    this.status = 'playing';
    this.stateVersion = 1;
    const msg: WireMessage = { type: 'game_start', state: initialState };
    this.guestConns.forEach((conn) => {
      if (conn.open) conn.send(msg);
    });
    this.emitLobby();
    this.callbacks.onGameStart(initialState, 0);
  }

  /** Broadcast a new GameState computed locally by the active player */
  pushState(nextState: GameState) {
    if (!this.started) return;
    if (this.role === 'host') {
      this.stateVersion += 1;
      const msg: WireMessage = {
        type: 'state_update',
        state: nextState,
        version: this.stateVersion,
      };
      this.guestConns.forEach((conn) => {
        if (conn.open) conn.send(msg);
      });
    } else if (this.hostConn?.open) {
      this.hostConn.send({ type: 'sync_state', state: nextState } satisfies WireMessage);
    }
  }

  destroy() {
    this.guestConns.forEach((c) => {
      try {
        c.close();
      } catch {
        // ignore
      }
    });
    this.guestConns.clear();
    if (this.hostConn) {
      try {
        this.hostConn.close();
      } catch {
        // ignore
      }
      this.hostConn = null;
    }
    if (this.peer) {
      try {
        this.peer.destroy();
      } catch {
        // ignore
      }
      this.peer = null;
    }
    this.started = false;
  }
}
