import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type Peer from 'peerjs';
import type { DataConnection, PeerOptions } from 'peerjs';
import {
  buildPeerOptions,
  getReconnectDelayMs,
  normalizeRoomCode,
  OnlineRoomController,
  PEER_OPTIONS,
  type OnlineLobbySnapshot,
} from './multiplayer';
import { createGame } from './engine';

type Handler = (...args: unknown[]) => void;

class MockEmitter {
  private listeners = new Map<string, Set<Handler>>();

  on(event: string, fn: Handler) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event)!.add(fn);
    return this;
  }

  emit(event: string, ...args: unknown[]) {
    this.listeners.get(event)?.forEach((fn) => fn(...args));
  }
}

class MockDataConnection extends MockEmitter {
  peer: string;
  open = false;
  closed = false;
  sent: unknown[] = [];

  constructor(peer: string) {
    super();
    this.peer = peer;
  }

  send(msg: unknown) {
    this.sent.push(msg);
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    this.open = false;
    this.emit('close');
  }

  triggerOpen() {
    this.open = true;
    this.emit('open');
  }
}

class MockPeer extends MockEmitter {
  id: string;
  options: PeerOptions;
  destroyed = false;
  disconnected = false;
  reconnectCalls = 0;
  connectCalls: Array<{ targetId: string; conn: MockDataConnection }> = [];

  constructor(id: string | undefined, options: PeerOptions) {
    super();
    this.id = id ?? `guest-${Math.random().toString(36).slice(2, 8)}`;
    this.options = options;
  }

  connect(targetId: string) {
    const conn = new MockDataConnection(targetId);
    this.connectCalls.push({ targetId, conn });
    return conn as unknown as DataConnection;
  }

  reconnect() {
    this.reconnectCalls += 1;
  }

  destroy() {
    this.destroyed = true;
    this.disconnected = true;
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('WebRTC P2P Multiplayer Reliability', () => {
  it('1. PEER_OPTIONS & buildPeerOptions configure secure, pingInterval, STUN pool, optional VITE_TURN_*, and PeerJS fallback TURN', () => {
    assert.equal(PEER_OPTIONS.secure, true);
    assert.equal(PEER_OPTIONS.pingInterval, 5000);
    assert.equal(PEER_OPTIONS.config?.iceCandidatePoolSize, 10);

    const defaultServers: RTCIceServer[] = PEER_OPTIONS.config?.iceServers ?? [];
    const flattenedUrls = defaultServers.flatMap((s: RTCIceServer) =>
      Array.isArray(s.urls) ? s.urls : [s.urls]
    );
    for (const stun of [
      'stun:stun.l.google.com:19302',
      'stun:stun1.l.google.com:19302',
      'stun:stun2.l.google.com:19302',
      'stun:stun.cloudflare.com:3478',
      'stun:global.stun.twilio.com:3478',
    ]) {
      assert.ok(flattenedUrls.includes(stun), `Missing STUN server ${stun}`);
    }
    assert.ok(flattenedUrls.includes('turn:eu-0.turn.peerjs.com:3478'));
    assert.ok(flattenedUrls.includes('turn:us-0.turn.peerjs.com:3478'));

    // With custom VITE_TURN_* env vars (single & multiple URLs)
    const custom = buildPeerOptions({
      VITE_TURN_URL: 'turn:relay.example.com:3478, turns:relay.example.com:5349',
      VITE_TURN_USERNAME: 'alice',
      VITE_TURN_CREDENTIAL: 'secret-pass',
    });
    const servers: RTCIceServer[] = custom.config?.iceServers ?? [];
    const customTurn = servers.find((s: RTCIceServer) => s.username === 'alice');
    assert.ok(customTurn);
    assert.deepEqual(customTurn.urls, [
      'turn:relay.example.com:3478',
      'turns:relay.example.com:5349',
    ]);
    assert.equal(customTurn.credential, 'secret-pass');
    // Fallback PeerJS TURN still present after custom TURN
    assert.ok(servers.some((s: RTCIceServer) => s.username === 'peerjs'));
  });

  it('2. createRoom & joinRoom pass PEER_OPTIONS and auto-reconnect on disconnected & visibilitychange (cleaned up on destroy)', async () => {
    const createdPeers: MockPeer[] = [];
    const snapshots: OnlineLobbySnapshot[] = [];

    // Mock global document for visibilitychange test in Node
    const docListeners = new Map<string, Set<() => void>>();
    const mockDoc = {
      visibilityState: 'hidden',
      addEventListener(type: string, fn: () => void) {
        if (!docListeners.has(type)) docListeners.set(type, new Set());
        docListeners.get(type)!.add(fn);
      },
      removeEventListener(type: string, fn: () => void) {
        docListeners.get(type)?.delete(fn);
      },
      dispatchVisibility(state: 'visible' | 'hidden') {
        this.visibilityState = state;
        docListeners.get('visibilitychange')?.forEach((fn) => fn());
      },
    };
    const prevDoc = (globalThis as { document?: unknown }).document;
    (globalThis as { document?: unknown }).document = mockDoc;

    try {
      assert.equal(getReconnectDelayMs(0), 1000);
      assert.equal(getReconnectDelayMs(1), 2000);
      assert.equal(getReconnectDelayMs(2), 4000);
      assert.equal(getReconnectDelayMs(5), 4000);

      const ctrl = new OnlineRoomController(
        {
          onLobbyChange: (s) => snapshots.push(s),
          onGameStart: () => {},
          onStateUpdate: () => {},
        },
        {
          peerFactory: (id, opts) => {
            const p = new MockPeer(id, opts);
            createdPeers.push(p);
            return p as unknown as Peer;
          },
          reconnectBackoffMs: [15, 30, 60],
        }
      );

      ctrl.createRoom('Host', 2, 'normal', 'prince_john');
      assert.equal(createdPeers.length, 1);
      const hostPeer = createdPeers[0];
      assert.deepEqual(hostPeer.options, PEER_OPTIONS);

      hostPeer.emit('open', hostPeer.id);
      assert.equal(snapshots.at(-1)?.status, 'lobby');

      // Signaling drops -> auto-reconnect after first backoff
      hostPeer.disconnected = true;
      hostPeer.emit('disconnected');
      await sleep(35);
      assert.equal(hostPeer.reconnectCalls, 1);

      // Mobile returns to foreground while disconnected -> immediate reconnect!
      hostPeer.disconnected = true;
      mockDoc.dispatchVisibility('visible');
      assert.equal(hostPeer.reconnectCalls, 2);

      // Destroy cleans up visibilitychange listener and prevents further reconnects
      ctrl.destroy();
      assert.equal(docListeners.get('visibilitychange')?.size ?? 0, 0);
      hostPeer.emit('disconnected');
      await sleep(35);
      assert.equal(hostPeer.reconnectCalls, 2);
    } finally {
      (globalThis as { document?: unknown }).document = prevDoc;
    }
  });

  it('3. joinRoom retries peer-unavailable twice before showing final error, and succeeds if retry connects', async () => {
    const createdPeers: MockPeer[] = [];
    const snapshots: OnlineLobbySnapshot[] = [];

    const ctrl = new OnlineRoomController(
      {
        onLobbyChange: (s) => snapshots.push(s),
        onGameStart: () => {},
        onStateUpdate: () => {},
      },
      {
        peerFactory: (id, opts) => {
          const p = new MockPeer(id, opts);
          createdPeers.push(p);
          return p as unknown as Peer;
        },
        peerUnavailableRetryDelayMs: 20,
        joinConnectTimeoutMs: 500,
      }
    );

    ctrl.joinRoom(' k7m-9p2 ', 'Invitado');
    const guestPeer = createdPeers[0];
    assert.deepEqual(guestPeer.options, PEER_OPTIONS);

    guestPeer.emit('open', guestPeer.id);
    assert.equal(guestPeer.connectCalls.length, 1);
    assert.equal(guestPeer.connectCalls[0].targetId, 'villainous-vrr-K7M9P2');

    // Attempt 1 fails with peer-unavailable -> retries (still connecting, NOT error)
    guestPeer.emit('error', { type: 'peer-unavailable', message: 'unavailable' });
    assert.equal(snapshots.at(-1)?.status, 'connecting');
    await sleep(35);
    assert.equal(guestPeer.connectCalls.length, 2);

    // Attempt 2 fails with peer-unavailable -> retries second time (still connecting)
    guestPeer.emit('error', { type: 'peer-unavailable', message: 'unavailable' });
    assert.equal(snapshots.at(-1)?.status, 'connecting');
    await sleep(35);
    assert.equal(guestPeer.connectCalls.length, 3);

    // Attempt 3 fails -> now emits definitive Spanish error
    guestPeer.emit('error', { type: 'peer-unavailable', message: 'unavailable' });
    assert.equal(snapshots.at(-1)?.status, 'error');
    assert.ok(snapshots.at(-1)?.errorMessage?.includes('No existe ninguna sala activa con el código K7M9P2'));

    // Now test recovery on retry #1 -> opens and sends join
    ctrl.joinRoom('AB12CD', 'Ana');
    const guestPeer2 = createdPeers[1];
    guestPeer2.emit('open', guestPeer2.id);
    guestPeer2.emit('error', { type: 'peer-unavailable', message: 'unavailable' });
    await sleep(35);
    assert.equal(guestPeer2.connectCalls.length, 2);
    const secondConn = guestPeer2.connectCalls[1].conn;
    secondConn.triggerOpen();
    assert.deepEqual(secondConn.sent[0], { type: 'join', playerName: 'Ana' });
    ctrl.destroy();
  });

  it('4. joinRoom 15s connection timeout triggers firewall/network P2P error and clears on open/destroy', async () => {
    const createdPeers: MockPeer[] = [];
    const snapshots: OnlineLobbySnapshot[] = [];

    const ctrl = new OnlineRoomController(
      {
        onLobbyChange: (s) => snapshots.push(s),
        onGameStart: () => {},
        onStateUpdate: () => {},
      },
      {
        peerFactory: (id, opts) => {
          const p = new MockPeer(id, opts);
          createdPeers.push(p);
          return p as unknown as Peer;
        },
        joinConnectTimeoutMs: 40,
      }
    );

    ctrl.joinRoom('XYZ987', 'Carlos');
    const guestPeer = createdPeers[0];
    guestPeer.emit('open', guestPeer.id);
    assert.equal(guestPeer.connectCalls.length, 1);

    // Never call conn.triggerOpen() -> timeout fires
    await sleep(65);
    const latest = snapshots.at(-1);
    assert.equal(latest?.status, 'error');
    assert.ok(latest?.errorMessage?.includes('firewall'));
    assert.ok(latest?.errorMessage?.includes('Wi-Fi'));
    assert.equal(guestPeer.connectCalls[0].conn.closed, true);

    // Verify open cancels the timeout
    ctrl.joinRoom('XYZ987', 'Carlos');
    const guestPeer2 = createdPeers[1];
    guestPeer2.emit('open', guestPeer2.id);
    guestPeer2.connectCalls[0].conn.triggerOpen();
    await sleep(65);
    assert.notEqual(snapshots.at(-1)?.status, 'error');
    ctrl.destroy();
  });

  it('5. normalizeRoomCode cleans whitespace, case, dashes, and pasted invite URLs, and existing protocol works intact', () => {
    assert.equal(normalizeRoomCode('  k7m-9p2  '), 'K7M9P2');
    assert.equal(normalizeRoomCode('ab 12_cd99'), 'AB12CD');
    assert.equal(normalizeRoomCode('https://app.example.com/?room=%20k7m-9p2%20&foo=1'), 'K7M9P2');

    // Verify host <-> guest lobby_update & sync_state/state_update protocol remains intact
    let hostPeer!: MockPeer;
    const hostUpdates: unknown[] = [];
    const guestUpdates: unknown[] = [];

    const host = new OnlineRoomController(
      {
        onLobbyChange: () => {},
        onGameStart: () => {},
        onStateUpdate: (s) => hostUpdates.push(s),
      },
      {
        peerFactory: (id, opts) => {
          hostPeer = new MockPeer(id, opts);
          return hostPeer as unknown as Peer;
        },
      }
    );

    host.createRoom('Anfitrión', 2, 'normal', 'prince_john');
    hostPeer.emit('open', hostPeer.id);

    const serverConn = new MockDataConnection('guest-1');
    serverConn.open = true;
    hostPeer.emit('connection', serverConn);
    serverConn.emit('data', { type: 'join', playerName: 'Invitado' });

    assert.ok(serverConn.sent.some((m: any) => m.type === 'seat_assigned' && m.seatIndex === 1));
    assert.ok(serverConn.sent.some((m: any) => m.type === 'lobby_update'));

    const initial = createGame(host.buildSeatConfigs(), 'ai', 'normal', 99);
    host.startOnlineGame(initial);
    assert.ok(serverConn.sent.some((m: any) => m.type === 'game_start'));

    // Guest sends state_update via host pushState
    const nextState = { ...initial, turnNumber: 2 };
    host.pushState(nextState);
    assert.ok(serverConn.sent.some((m: any) => m.type === 'state_update' && m.version === 2));
    assert.equal(hostUpdates.length, 0);
    assert.equal(guestUpdates.length, 0);

    host.destroy();
  });
});
