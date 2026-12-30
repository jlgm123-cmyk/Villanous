import Peer, { type DataConnection, type PeerOptions } from 'peerjs';
import type { AiDifficulty, GameState, PlayerSeatConfig, VillainId } from './types';
import { VILLAIN_LIST } from './villains';

const PEER_PREFIX = 'villainous-vrr-';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export const RECONNECT_BACKOFF_MS = [1000, 2000, 4000] as const;
export const MAX_PEER_UNAVAILABLE_RETRIES = 2;
export const PEER_UNAVAILABLE_RETRY_DELAY_MS = 1500;
export const JOIN_CONNECT_TIMEOUT_MS = 15000;

export interface TurnEnvConfig {
  VITE_TURN_URL?: string;
  VITE_TURN_USERNAME?: string;
  VITE_TURN_CREDENTIAL?: string;
}

const DEFAULT_STUN_SERVERS: RTCIceServer[] = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
  { urls: 'stun:stun.cloudflare.com:3478' },
  { urls: 'stun:global.stun.twilio.com:3478' },
];

const PEERJS_FALLBACK_TURN_SERVER: RTCIceServer = {
  urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'],
  username: 'peerjs',
  credential: 'peerjsp',
};

function readViteTurnEnv(): TurnEnvConfig {
  const metaEnv = (import.meta as { env?: Record<string, string | undefined> }).env;
  if (!metaEnv) return {};
  return {
    VITE_TURN_URL: metaEnv.VITE_TURN_URL,
    VITE_TURN_USERNAME: metaEnv.VITE_TURN_USERNAME,
    VITE_TURN_CREDENTIAL: metaEnv.VITE_TURN_CREDENTIAL,
  };
}

export function buildPeerOptions(env: TurnEnvConfig = readViteTurnEnv()): PeerOptions {
  const iceServers: RTCIceServer[] = [...DEFAULT_STUN_SERVERS];
  const rawTurnUrls = (env.VITE_TURN_URL ?? '')
    .split(',')
    .map((u) => u.trim())
    .filter(Boolean);

  if (rawTurnUrls.length > 0) {
    const customTurn: RTCIceServer = {
      urls: rawTurnUrls.length === 1 ? rawTurnUrls[0] : rawTurnUrls,
    };
    const username = env.VITE_TURN_USERNAME?.trim();
    const credential = env.VITE_TURN_CREDENTIAL?.trim();
    if (username) customTurn.username = username;
    if (credential) customTurn.credential = credential;
    iceServers.push(customTurn);
  }

  iceServers.push(PEERJS_FALLBACK_TURN_SERVER);

  return {
    secure: true,
    pingInterval: 5000,
    config: {
      iceCandidatePoolSize: 10,
      iceServers,
    },
  };
}

export const PEER_OPTIONS: PeerOptions = buildPeerOptions();

export function getReconnectDelayMs(attempt: number): number {
  const idx = Math.min(Math.max(0, attempt), RECONNECT_BACKOFF_MS.length - 1);
  return RECONNECT_BACKOFF_MS[idx];
}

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
  statusMessage?: string;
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
  | { type: 'sync_state'; state: GameState; version: number }
  | { type: 'error'; message: string };

export function generateRoomCode(): string {
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return code;
}

export function normalizeRoomCode(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  // If user pasted a full invite URL containing ?room=..., extract the room query param first
  const roomParamMatch = trimmed.match(/[?&]room=([^&#]+)/i);
  const candidate = roomParamMatch ? decodeURIComponent(roomParamMatch[1]) : trimmed;
  return candidate.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
}

export function getInviteUrl(roomCode: string): string {
  if (typeof window === 'undefined') return '';
  const cleanCode = normalizeRoomCode(roomCode);
  const url = new URL(window.location.href);
  url.search = `?room=${encodeURIComponent(cleanCode)}`;
  return url.toString();
}

/**
 * Returns the seat index(es) currently authorized to submit a GameState mutation
 * in Online WebRTC P2P mode (active player or current pending interaction owner).
 */
export function getAuthorizedOnlineSeats(state: GameState): number[] {
  const p = state.pending;
  if (!p) return [state.activePlayerIndex];
  if (p.type === 'lt_vicious_jokes_pick') {
    return [p.ltPlayerIndex];
  }
  if (p.type === 'louis_fortune_pick') {
    return [p.opponentIndex !== undefined ? p.opponentIndex : p.facilierPlayerIndex];
  }
  if (p.type === 'eudora_choose_opponent') {
    return [p.facilierPlayerIndex];
  }
  if (p.type === 'olivia_defeated_choose_opponent') {
    return [p.ratiganPlayerIndex];
  }
  if (p.type === 'yzma_pick_fate_deck' && p.mode === 'superiority' && p.targetPlayerIndex !== undefined) {
    return [p.targetPlayerIndex];
  }
  if ('actorPlayerIndex' in p && typeof p.actorPlayerIndex === 'number') {
    return [p.actorPlayerIndex];
  }
  if ('playerIndex' in p && typeof p.playerIndex === 'number') {
    return [p.playerIndex];
  }
  return [state.activePlayerIndex];
}

export function validateHostSyncState(
  latestState: GameState | null,
  currentVersion: number,
  senderSeatIndex: number,
  incomingVersion: number
): { accepted: boolean; reason?: 'no_state' | 'unauthorized_seat' | 'stale_version' } {
  if (!latestState) {
    return { accepted: false, reason: 'no_state' };
  }
  const authorizedSeats = getAuthorizedOnlineSeats(latestState);
  if (!authorizedSeats.includes(senderSeatIndex)) {
    return { accepted: false, reason: 'unauthorized_seat' };
  }
  if (!Number.isFinite(incomingVersion) || incomingVersion < currentVersion) {
    return { accepted: false, reason: 'stale_version' };
  }
  return { accepted: true };
}

export interface OnlineRoomCallbacks {
  onLobbyChange: (snapshot: OnlineLobbySnapshot) => void;
  onGameStart: (state: GameState, mySeatIndex: number) => void;
  onStateUpdate: (state: GameState) => void;
  onGuestDisconnectedInGame?: (seatIndex: number, playerName: string) => void;
}

export type PeerFactory = (id: string | undefined, options: PeerOptions) => Peer;

export interface OnlineRoomControllerOptions {
  peerFactory?: PeerFactory;
  reconnectBackoffMs?: readonly number[];
  peerUnavailableRetryDelayMs?: number;
  joinConnectTimeoutMs?: number;
}

const defaultPeerFactory: PeerFactory = (id, options) =>
  id ? new Peer(id, options) : new Peer(options);

export class OnlineRoomController {
  private peer: Peer | null = null;
  private hostConn: DataConnection | null = null; // Guest -> Host
  private guestConns = new Map<string, DataConnection>(); // Host -> Guests (by peerId)
  private callbacks: OnlineRoomCallbacks;
  private peerFactory: PeerFactory;
  private reconnectBackoffMs: readonly number[];
  private peerUnavailableRetryDelayMs: number;
  private joinConnectTimeoutMs: number;

  private role: 'host' | 'guest' = 'host';
  private roomCode = '';
  private mySeatIndex = 0;
  private seats: OnlineSeat[] = [];
  private difficulty: AiDifficulty = 'normal';
  private status: OnlineLobbySnapshot['status'] = 'connecting';
  private statusMessage: string | undefined;
  private errorMessage: string | undefined;
  private started = false;
  private stateVersion = 0;
  private latestState: GameState | null = null;

  private reconnectAttempt = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private joinRetryTimer: ReturnType<typeof setTimeout> | null = null;
  private joinTimeoutTimer: ReturnType<typeof setTimeout> | null = null;
  private visibilityHandler: (() => void) | null = null;

  constructor(callbacks: OnlineRoomCallbacks, options: OnlineRoomControllerOptions = {}) {
    this.callbacks = callbacks;
    this.peerFactory = options.peerFactory ?? defaultPeerFactory;
    this.reconnectBackoffMs = options.reconnectBackoffMs ?? RECONNECT_BACKOFF_MS;
    this.peerUnavailableRetryDelayMs =
      options.peerUnavailableRetryDelayMs ?? PEER_UNAVAILABLE_RETRY_DELAY_MS;
    this.joinConnectTimeoutMs = options.joinConnectTimeoutMs ?? JOIN_CONNECT_TIMEOUT_MS;
  }

  private emitLobby() {
    this.callbacks.onLobbyChange({
      role: this.role,
      roomCode: this.roomCode,
      mySeatIndex: this.mySeatIndex,
      seats: this.seats.map((s) => ({ ...s })),
      difficulty: this.difficulty,
      status: this.status,
      statusMessage: this.statusMessage,
      errorMessage: this.errorMessage,
    });
  }

  private clearReconnectTimer() {
    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  private clearJoinTimers() {
    if (this.joinRetryTimer !== null) {
      clearTimeout(this.joinRetryTimer);
      this.joinRetryTimer = null;
    }
    if (this.joinTimeoutTimer !== null) {
      clearTimeout(this.joinTimeoutTimer);
      this.joinTimeoutTimer = null;
    }
  }

  private detachVisibilityListener() {
    if (this.visibilityHandler && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.visibilityHandler);
    }
    this.visibilityHandler = null;
  }

  private attachSignalingReconnection(peer: Peer) {
    this.reconnectAttempt = 0;
    this.clearReconnectTimer();
    this.detachVisibilityListener();

    peer.on('disconnected', () => {
      if (this.peer !== peer || peer.destroyed) return;
      this.clearReconnectTimer();
      const idx = Math.min(this.reconnectAttempt, this.reconnectBackoffMs.length - 1);
      const delay = this.reconnectBackoffMs[idx] ?? 4000;
      this.reconnectAttempt += 1;
      this.reconnectTimer = setTimeout(() => {
        this.reconnectTimer = null;
        if (this.peer === peer && !peer.destroyed && peer.disconnected) {
          try {
            peer.reconnect();
          } catch {
            // ignore transient signaling reconnect error
          }
        }
      }, delay);
    });

    if (typeof document !== 'undefined') {
      this.visibilityHandler = () => {
        if (document.visibilityState !== 'visible') return;
        const activePeer = this.peer;
        if (!activePeer || activePeer.destroyed || !activePeer.disconnected) return;
        this.clearReconnectTimer();
        try {
          activePeer.reconnect();
        } catch {
          // ignore transient signaling reconnect error
        }
      };
      document.addEventListener('visibilitychange', this.visibilityHandler);
    }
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
    this.statusMessage = undefined;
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

    const peer = this.peerFactory(`${PEER_PREFIX}${this.roomCode}`, PEER_OPTIONS);
    this.peer = peer;
    this.attachSignalingReconnection(peer);

    peer.on('open', () => {
      if (this.peer !== peer) return;
      this.reconnectAttempt = 0;
      this.clearReconnectTimer();
      this.statusMessage = undefined;
      if (!this.started) {
        this.status = 'lobby';
      }
      this.emitLobby();
    });

    peer.on('connection', (conn) => {
      if (this.peer !== peer) return;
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
      if (this.peer !== peer) return;
      const isTransientSignaling =
        err.type === 'network' ||
        err.type === 'disconnected' ||
        err.type === 'socket-closed';
      if (isTransientSignaling && (this.status === 'lobby' || this.status === 'playing')) {
        // Signaling auto-reconnect handler will restore host registration without kicking players
        return;
      }
      this.status = 'error';
      this.statusMessage = undefined;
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
      const senderSeat = this.seats.find((s) => s.peerId === conn.peer);
      if (!senderSeat) return;

      const validation = validateHostSyncState(
        this.latestState,
        this.stateVersion,
        senderSeat.seatIndex,
        msg.version
      );
      if (!validation.accepted) {
        if (this.latestState && conn.open) {
          conn.send({
            type: 'state_update',
            state: this.latestState,
            version: this.stateVersion,
          } satisfies WireMessage);
        }
        return;
      }

      this.stateVersion += 1;
      this.latestState = msg.state;
      const relay: WireMessage = {
        type: 'state_update',
        state: msg.state,
        version: this.stateVersion,
      };
      // Broadcast authoritative version to ALL guests (including sender so its stateVersion stays in sync)
      this.guestConns.forEach((c) => {
        if (c.open) c.send(relay);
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
      this.emitLobby();
      this.broadcastLobby();
    } else if (seat.connected) {
      const departedName = seat.playerName;
      seat.connected = false;
      seat.isAi = true;
      this.emitLobby();
      this.broadcastLobby();
      this.callbacks.onGuestDisconnectedInGame?.(seat.seatIndex, departedName);
    }
  }

  /** Guest: join an existing room by 6-character code */
  joinRoom(rawCode: string, playerName: string) {
    this.destroy();
    const code = normalizeRoomCode(rawCode);
    if (code.length < 4) {
      this.role = 'guest';
      this.roomCode = code;
      this.status = 'error';
      this.statusMessage = undefined;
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
    this.statusMessage = `Conectando a la sala ${code}...`;
    this.errorMessage = undefined;
    this.emitLobby();

    const cleanPlayerName = playerName.trim() || 'Invitado';
    const peer = this.peerFactory(undefined, PEER_OPTIONS);
    this.peer = peer;
    this.attachSignalingReconnection(peer);

    let peerUnavailableRetries = 0;

    const detachCurrentHostConn = () => {
      const prevConn = this.hostConn;
      this.hostConn = null;
      if (prevConn) {
        try {
          prevConn.close();
        } catch {
          // ignore
        }
      }
    };

    const attemptConnectToHost = () => {
      if (this.peer !== peer || peer.destroyed || this.status !== 'connecting') return;
      this.clearJoinTimers();
      detachCurrentHostConn();

      const conn = peer.connect(`${PEER_PREFIX}${code}`, { reliable: true });
      this.hostConn = conn;

      this.joinTimeoutTimer = setTimeout(() => {
        this.joinTimeoutTimer = null;
        if (this.peer !== peer || this.hostConn !== conn || conn.open) return;
        detachCurrentHostConn();
        this.status = 'error';
        this.statusMessage = undefined;
        this.errorMessage = `La sala ${code} fue localizada, pero la red o el firewall bloqueó la conexión directa P2P. Prueba en la misma red Wi-Fi o revisa tu VPN / datos móviles.`;
        this.emitLobby();
      }, this.joinConnectTimeoutMs);

      conn.on('open', () => {
        if (this.peer !== peer || this.hostConn !== conn) return;
        this.clearJoinTimers();
        peerUnavailableRetries = 0;
        this.statusMessage = undefined;
        conn.send({
          type: 'join',
          playerName: cleanPlayerName,
        } satisfies WireMessage);
      });

      conn.on('data', (raw) => {
        if (this.peer !== peer || this.hostConn !== conn) return;
        this.handleGuestIncoming(raw as WireMessage);
      });

      conn.on('close', () => {
        if (this.peer !== peer || this.hostConn !== conn) return;
        this.clearJoinTimers();
        if (this.status !== 'error') {
          this.status = 'error';
          this.statusMessage = undefined;
          this.errorMessage = 'Se perdió la conexión con el anfitrión de la sala.';
          this.emitLobby();
        }
      });

      conn.on('error', () => {
        if (this.peer !== peer || this.hostConn !== conn) return;
        this.clearJoinTimers();
        this.status = 'error';
        this.statusMessage = undefined;
        this.errorMessage = 'No se pudo conectar con la sala. Verifica el código.';
        this.emitLobby();
      });
    };

    peer.on('open', () => {
      if (this.peer !== peer) return;
      this.reconnectAttempt = 0;
      this.clearReconnectTimer();
      // Only initiate the host data channel on initial open (not on signaling reconnects once connected)
      if (!this.hostConn && this.status === 'connecting') {
        attemptConnectToHost();
      }
    });

    peer.on('error', (err) => {
      if (this.peer !== peer) return;
      if (
        err.type === 'peer-unavailable' &&
        this.status === 'connecting' &&
        !this.started &&
        peerUnavailableRetries < MAX_PEER_UNAVAILABLE_RETRIES
      ) {
        peerUnavailableRetries += 1;
        this.clearJoinTimers();
        detachCurrentHostConn();
        this.statusMessage = `Buscando sala ${code} (reintento ${peerUnavailableRetries}/${MAX_PEER_UNAVAILABLE_RETRIES})...`;
        this.emitLobby();
        this.joinRetryTimer = setTimeout(() => {
          this.joinRetryTimer = null;
          attemptConnectToHost();
        }, this.peerUnavailableRetryDelayMs);
        return;
      }

      const isTransientSignaling =
        err.type === 'network' ||
        err.type === 'disconnected' ||
        err.type === 'socket-closed';
      if (isTransientSignaling && (this.status === 'lobby' || this.status === 'playing')) {
        return;
      }

      this.clearJoinTimers();
      this.status = 'error';
      this.statusMessage = undefined;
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
      this.stateVersion = 1;
      this.latestState = msg.state;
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
        this.latestState = msg.state;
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
    this.latestState = initialState;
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
      this.latestState = nextState;
      const msg: WireMessage = {
        type: 'state_update',
        state: nextState,
        version: this.stateVersion,
      };
      this.guestConns.forEach((conn) => {
        if (conn.open) conn.send(msg);
      });
    } else if (this.hostConn?.open) {
      this.hostConn.send({
        type: 'sync_state',
        state: nextState,
        version: this.stateVersion,
      } satisfies WireMessage);
    }
  }

  destroy() {
    this.clearReconnectTimer();
    this.clearJoinTimers();
    this.detachVisibilityListener();
    this.reconnectAttempt = 0;
    this.statusMessage = undefined;

    this.guestConns.forEach((c) => {
      try {
        c.close();
      } catch {
        // ignore
      }
    });
    this.guestConns.clear();
    if (this.hostConn) {
      const connToClose = this.hostConn;
      this.hostConn = null;
      try {
        connToClose.close();
      } catch {
        // ignore
      }
    }
    if (this.peer) {
      const peerToDestroy = this.peer;
      this.peer = null;
      try {
        peerToDestroy.destroy();
      } catch {
        // ignore
      }
    }
    this.started = false;
    this.stateVersion = 0;
    this.latestState = null;
  }
}
