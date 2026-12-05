// Player-to-player rooms over WebRTC. A public PeerJS broker only introduces
// the players; after that the host's game talks to each guest directly.
import Peer from 'peerjs';

const PREFIX = 'delivery-rush-3d-room-';
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I/L mix-ups
/** Swap in your own PeerJS server here for a launch you control (see README). */
const BROKER = {};
const PING_EVERY = 2000;
const SILENT_LIMIT = 15000; // nothing heard for this long: they are gone

export const randomCode = () =>
  Array.from({ length: 5 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');

export const cleanCode = (text) => String(text || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);

const describe = (error) => {
  const type = error?.type || '';
  if (type === 'peer-unavailable') return "Couldn't find that room. Check the code.";
  if (type === 'network' || type === 'server-error' || type === 'socket-error' || type === 'socket-closed') {
    return 'Could not reach the online service. Check your connection and try again.';
  }
  if (type === 'browser-incompatible') return 'This browser does not support online play.';
  return 'Connection problem. Please try again.';
};

/**
 * One connection to a room, as host or guest. `onMessage(message)` receives
 * everything: data from others (with `from`) and status events
 * ({ type: 'joined' | 'left' | 'closed' | 'error' }).
 */
export function createNet(onMessage) {
  // Tests can set window.__netLag = { ms, jitter } to act like a real internet link
  // (each incoming message is held back; order is kept per connection)
  const queues = new WeakMap();
  const arrive = (conn, fn) => {
    const lag = window.__netLag;
    if (!lag) return fn();
    const at = Math.max(queues.get(conn) || 0, performance.now() + lag.ms + Math.random() * (lag.jitter || 0));
    queues.set(conn, at);
    setTimeout(fn, at - performance.now());
  };
  // Round-trip times, to know how old each position update is when it arrives
  const rtt = new Map(); // 'host' or guest id -> ms
  const sampleRtt = (key, sentAt) => {
    const sample = Math.max(0, Date.now() - sentAt);
    const old = rtt.get(key);
    rtt.set(key, old === undefined ? sample : old * 0.7 + sample * 0.3);
  };
  /** Handles pings and pongs; returns true when the message was one of them. */
  const heartbeat = (conn, key, data) => {
    if (data?.t === 'ping') {
      if (conn.open) conn.send({ t: 'pong', at: data.at });
      return true;
    }
    if (data?.t === 'pong') {
      if (Number.isFinite(data.at)) sampleRtt(key, data.at);
      return true;
    }
    return false;
  };
  let peer = null;
  let host = false;
  let toHost = null;
  const guests = new Map(); // peer id -> connection
  let code = '';
  const heard = new Map(); // connection -> last time we heard from it
  // Car positions use a second, unordered channel: a late packet never holds up newer ones
  const fast = new Map(); // host: guest id -> fast connection
  let fastToHost = null;

  // Say goodbye first: browsers can take a long time to notice a dropped link
  const close = () => {
    const conns = [...guests.values(), ...(toHost ? [toHost] : [])];
    const old = peer;
    for (const conn of conns) {
      try {
        if (conn.open) conn.send({ t: 'bye' });
      } catch {
        // already gone
      }
    }
    const quick = [...fast.values(), ...(fastToHost ? [fastToHost] : [])];
    guests.clear();
    heard.clear();
    fast.clear();
    rtt.clear();
    toHost = null;
    fastToHost = null;
    peer = null;
    setTimeout(() => {
      for (const conn of [...conns, ...quick]) conn.close();
      old?.destroy();
    }, 250);
  };

  const hostLost = () => {
    if (!toHost) return;
    toHost = null;
    onMessage({ type: 'closed' });
  };
  const guestLost = (id) => {
    const conn = guests.get(id);
    if (!conn) return;
    guests.delete(id);
    heard.delete(conn);
    conn.close();
    fast.get(id)?.close();
    fast.delete(id);
    onMessage({ type: 'left', from: id });
  };

  // Keep quiet rooms (the lobby) alive, measure the link, notice players who vanished
  setInterval(() => {
    const now = Date.now();
    for (const [id, conn] of guests) {
      if (now - (heard.get(conn) ?? now) > SILENT_LIMIT) guestLost(id);
      else if (conn.open) conn.send({ t: 'ping', at: now });
    }
    if (toHost) {
      if (now - (heard.get(toHost) ?? now) > SILENT_LIMIT) hostLost();
      else if (toHost.open) toHost.send({ t: 'ping', at: now });
    }
  }, PING_EVERY);
  window.addEventListener('pagehide', () => {
    if (peer) close();
  });

  return {
    kind: 'direct',
    get isHost() {
      return host;
    },
    get code() {
      return code;
    },
    get open() {
      return Boolean(peer) && (host || Boolean(toHost?.open));
    },
    get guestCount() {
      return guests.size;
    },
    /** Estimated one-way delay in ms: to the host (guest) or to a guest (host). */
    oneWay(id = 'host') {
      return (rtt.get(id) ?? 80) / 2;
    },

    /** Create a room; resolves with its code. Retries if a code is taken. */
    hostRoom(attempt = 0) {
      close();
      host = true;
      code = randomCode();
      return new Promise((resolve, reject) => {
        peer = new Peer(PREFIX + code, { ...BROKER, debug: 0 });
        peer.on('open', () => resolve(code));
        peer.on('error', (error) => {
          if (error.type === 'unavailable-id' && attempt < 4) {
            this.hostRoom(attempt + 1).then(resolve, reject);
          } else if (!peer?.open) {
            reject(new Error(describe(error)));
          } else {
            onMessage({ type: 'error', message: describe(error) });
          }
        });
        peer.on('connection', (conn) => {
          if (conn.label === 'fast') {
            conn.on('open', () => fast.set(conn.peer, conn));
            conn.on('data', (data) => arrive(conn, () => {
              if (data?.t === 'pos' && guests.has(conn.peer)) onMessage({ ...data, from: conn.peer });
            }));
            conn.on('close', () => {
              if (fast.get(conn.peer) === conn) fast.delete(conn.peer);
            });
            conn.on('error', () => {});
            return;
          }
          conn.on('open', () => {
            guests.set(conn.peer, conn);
            heard.set(conn, Date.now());
            conn.send({ t: 'ping', at: Date.now() });
            onMessage({ type: 'joined', from: conn.peer });
          });
          conn.on('data', (data) => arrive(conn, () => {
            if (guests.get(conn.peer) !== conn) return;
            heard.set(conn, Date.now());
            if (heartbeat(conn, conn.peer, data)) return;
            if (data?.t === 'bye') guestLost(conn.peer);
            else onMessage({ ...data, from: conn.peer });
          }));
          conn.on('close', () => {
            if (guests.get(conn.peer) === conn) guestLost(conn.peer);
          });
          conn.on('error', () => {});
        });
        peer.on('disconnected', () => peer?.reconnect?.());
      });
    },

    /** Join a room by code; resolves once connected to the host. */
    joinRoom(roomCode) {
      close();
      host = false;
      code = cleanCode(roomCode);
      return new Promise((resolve, reject) => {
        let settled = false;
        let attempt = null;
        const fail = (message, kind = 'error') => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          // A newer join or room may have replaced this attempt: leave it alone
          if (peer === attempt) close();
          else attempt?.destroy();
          const error = new Error(message);
          error.kind = kind;
          reject(error);
        };
        const timer = setTimeout(() => fail("Couldn't connect to that room. Check the code, or try again on Wi-Fi.", 'timeout'), 13000);
        peer = new Peer({ ...BROKER, debug: 0 });
        attempt = peer;
        peer.on('error', (error) => {
          if (!settled) fail(describe(error));
          else if (peer === attempt) onMessage({ type: 'error', message: describe(error) });
        });
        peer.on('open', () => {
          if (peer !== attempt || settled) return;
          const conn = peer.connect(PREFIX + code, { reliable: true });
          toHost = conn;
          conn.on('open', () => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            heard.set(conn, Date.now());
            conn.send({ t: 'ping', at: Date.now() });
            const quick = attempt.connect(PREFIX + code, { label: 'fast', reliable: false, serialization: 'json' });
            fastToHost = quick;
            quick.on('data', (data) => arrive(quick, () => {
              if (fastToHost !== quick || toHost !== conn || data?.t !== 'pos') return;
              heard.set(conn, Date.now());
              onMessage({ ...data, from: 'host' });
            }));
            quick.on('error', () => {});
            resolve(attempt.id);
          });
          conn.on('data', (data) => arrive(conn, () => {
            if (toHost !== conn) return;
            heard.set(conn, Date.now());
            if (heartbeat(conn, 'host', data)) return;
            if (data?.t === 'bye') hostLost();
            else onMessage({ ...data, from: 'host' });
          }));
          conn.on('close', () => {
            if (settled && toHost === conn) hostLost();
          });
          conn.on('error', () => {});
        });
      });
    },

    /** Guest: send to the host. */
    send(message) {
      if (toHost?.open) toHost.send(message);
    },
    /** Guest: send a position update (fast channel when it is up). */
    sendFast(message) {
      if (fastToHost?.open) fastToHost.send(message);
      else if (toHost?.open) toHost.send(message);
    },
    /** Host: position updates to every guest. */
    broadcastFast(message) {
      for (const [id, conn] of guests) {
        const quick = fast.get(id);
        if (quick?.open) quick.send(message);
        else if (conn.open) conn.send(message);
      }
    },
    /** Host: send to every guest (or one). */
    broadcast(message, only = null) {
      for (const [id, conn] of guests) {
        if ((!only || id === only) && conn.open) conn.send(message);
      }
    },
    /** Host: drop a guest from the room. */
    kick(id) {
      const conn = guests.get(id);
      guests.delete(id);
      heard.delete(conn);
      conn?.close();
    },
    leave: close,
  };
}
