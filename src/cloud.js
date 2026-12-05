// Firebase (free Spark plan): a worldwide leaderboard, and online rooms that
// work on every network. Rooms only use Firebase while it has room to spare;
// otherwise the game falls back to player-hosted rooms (net.js).
import { initializeApp } from 'firebase/app';
import { initializeAuth, browserLocalPersistence, inMemoryPersistence, signInAnonymously } from 'firebase/auth';
import {
  getDatabase, ref, get, set, push, remove, onValue, onChildAdded, onChildChanged, onChildRemoved,
  onDisconnect, query, orderByKey, startAfter, serverTimestamp, goOffline, goOnline,
} from 'firebase/database';

const CONFIG = {
  apiKey: 'AIzaSyBwbWDi23pbSULyJvYG0Z5r7WtD4k4FG1Q',
  authDomain: 'delivery-rush-ee1b8.firebaseapp.com',
  databaseURL: 'https://delivery-rush-ee1b8-default-rtdb.firebaseio.com',
  projectId: 'delivery-rush-ee1b8',
  storageBucket: 'delivery-rush-ee1b8.firebasestorage.app',
  messagingSenderId: '648613230508',
  appId: '1:648613230508:web:14c440efff9aef4c452c09',
};
const URL = CONFIG.databaseURL;
/** The free plan allows 100 live connections; keep a margin for leaderboard visits. */
export const ROOM_CAPACITY = 80;
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

let app = null;
let auth = null;
let db = null;
let signingIn = null;
let offset = 0; // server clock minus ours, so position ages are right on every device
let holders = 0;
let idle = null;

const withTimeout = (promise, ms, message) => Promise.race([
  promise,
  new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms)),
]);

function firebase() {
  if (!app) {
    app = initializeApp(CONFIG);
    // localStorage keeps the same player id between visits; IndexedDB can hang in private windows
    auth = initializeAuth(app, { persistence: [browserLocalPersistence, inMemoryPersistence] });
  }
  return app;
}

/** Anonymous sign-in: every player gets an id, nobody sees a login screen. */
let failedAt = -Infinity;
function signIn() {
  firebase();
  if (auth.currentUser) return Promise.resolve(auth.currentUser);
  // After a failure, don't keep knocking: player-hosted rooms take over for a minute
  if (Date.now() - failedAt < 60000) return Promise.reject(new Error('Firebase unavailable'));
  if (!signingIn) {
    signingIn = withTimeout(signInAnonymously(auth), 15000, 'sign-in timed out')
      .then((cred) => cred.user)
      .catch((error) => {
        failedAt = Date.now();
        throw error;
      })
      .finally(() => {
        signingIn = null;
      });
  }
  return signingIn;
}

async function token() {
  const user = await signIn();
  return { uid: user.uid, token: await user.getIdToken() };
}

/** The realtime connection is only open while someone is in a Firebase room. */
function database() {
  firebase();
  if (!db) {
    db = getDatabase(app);
    onValue(ref(db, '.info/serverTimeOffset'), (snap) => {
      offset = snap.val() || 0;
    });
  }
  return db;
}
function hold() {
  holders++;
  clearTimeout(idle);
  goOnline(database());
}
function release() {
  holders = Math.max(0, holders - 1);
  clearTimeout(idle);
  if (!holders) idle = setTimeout(() => db && goOffline(db), 5000);
}
const serverNow = () => Date.now() + offset;

async function rest(path, { method = 'GET', body, auth: needsAuth = false, params = '' } = {}) {
  let url = `${URL}/${path}.json?${params}`;
  if (needsAuth) url += `&auth=${(await token()).token}`;
  const response = await withTimeout(fetch(url, {
    method, body: body === undefined ? undefined : JSON.stringify(body),
  }), 15000, 'request timed out');
  if (!response.ok) throw new Error(`Firebase ${response.status}`);
  return response.json();
}

// ------------------------------------------------------------------ leaderboard
export const cloud = {
  get uid() {
    return auth?.currentUser?.uid ?? null;
  },

  /** Top scores, best first. */
  async topScores(count = 50) {
    const data = await rest('scores', { params: `orderBy="money"&limitToLast=${count}` });
    return Object.entries(data || {})
      .map(([uid, s]) => ({ uid, name: String(s.name || 'Courier'), money: Number(s.money) || 0, deliveries: Number(s.deliveries) || 0 }))
      .sort((a, b) => b.money - a.money);
  },

  /** Post a new personal best. The database rules reject anything that is not one. */
  async submitScore({ name, money, deliveries, vehicle }) {
    const { uid, token: id } = await token();
    const body = {
      name: String(name).slice(0, 30), money: Math.round(money), deliveries: Math.round(deliveries),
      vehicle: String(vehicle || ''), at: { '.sv': 'timestamp' },
    };
    const response = await withTimeout(fetch(`${URL}/scores/${uid}.json?auth=${id}`, {
      method: 'PUT', body: JSON.stringify(body),
    }), 15000, 'request timed out');
    return response.ok;
  },

  /** Delete this player's world score (used by the automated tests to clean up). */
  async removeScore() {
    const { uid, token: id } = await token();
    const response = await fetch(`${URL}/scores/${uid}.json?auth=${id}`, { method: 'DELETE' });
    return response.ok;
  },

  /** Can Firebase take another room right now? Answers false rather than wait long. */
  async hasRoom() {
    try {
      const online = await rest('online', { auth: true, params: 'shallow=true' });
      return Object.keys(online || {}).length < ROOM_CAPACITY;
    } catch {
      return false;
    }
  },

  /** Does a Firebase room with this code exist? null when Firebase cannot be reached. */
  async roomExists(code) {
    try {
      const host = await rest(`rooms/${code}/host`, { auth: true });
      return Boolean(host);
    } catch {
      return null;
    }
  },
};

// ------------------------------------------------------------------ rooms
/**
 * Same interface as net.js (createNet), carried by the Realtime Database.
 * Every message is stored as JSON text so it arrives exactly as sent.
 */
export function createCloudNet(onMessage) {
  let host = false;
  let code = '';
  let uid = null;
  let hostUid = null;
  let inRoom = false;
  let offs = [];
  let cleanups = [];
  const players = new Set();
  // One position write in flight at a time; newer positions replace waiting ones.
  // Firebase delivers writes in order, so a backlog would delay everything else.
  let posBusy = false;
  let posNext = null;
  function writePos(value) {
    posNext = value;
    if (posBusy || !inRoom) return;
    posBusy = true;
    const send = posNext;
    posNext = null;
    set(sub(`pos/${uid}`), { ...send, ts: serverNow() })
      .catch(() => {})
      .finally(() => {
        posBusy = false;
        if (posNext && inRoom) writePos(posNext);
      });
  }

  const roomRef = () => ref(database(), `rooms/${code}`);
  const sub = (path) => ref(database(), `rooms/${code}/${path}`);
  const since = (path) => query(sub(path), orderByKey(), startAfter(push(sub(path)).key));
  const listen = (unsubscribe) => offs.push(unsubscribe);
  const age = (ts) => (Number.isFinite(ts) ? Math.max(0, Math.min(1000, serverNow() - ts)) : 0);
  const read = (snap) => {
    try {
      return JSON.parse(snap.val());
    } catch {
      return null;
    }
  };

  function stop() {
    posNext = null;
    for (const off of offs) off();
    offs = [];
    players.clear();
    const was = inRoom;
    inRoom = false;
    if (was) release();
    return was;
  }

  async function presence() {
    const me = ref(database(), `online/${uid}`);
    await set(me, serverNow());
    onDisconnect(me).remove();
    cleanups.push(() => remove(me));
  }

  function watchPositions(fromHost) {
    const handle = (snap) => {
      if (snap.key === uid) return;
      const value = snap.val() || {};
      const item = { ...value, a: age(value.ts) };
      if (fromHost) onMessage({ t: 'pos', ...item, from: snap.key });
      else onMessage({ t: 'pos', list: [{ ...item, id: snap.key === hostUid ? 'host' : snap.key }] });
    };
    listen(onChildAdded(sub('pos'), handle));
    listen(onChildChanged(sub('pos'), handle));
  }

  return {
    kind: 'cloud',
    sendEvery: 1 / 10, // 10 updates a second keeps 80 players inside the free plan's write budget
    get isHost() {
      return host;
    },
    get code() {
      return code;
    },
    get open() {
      return inRoom;
    },
    get guestCount() {
      return players.size;
    },
    oneWay() {
      return 0; // every position carries its own age
    },

    async hostRoom() {
      this.leave();
      host = true;
      const user = await signIn();
      uid = user.uid;
      hold();
      inRoom = true;
      try {
        for (let attempt = 0; ; attempt++) {
          code = Array.from({ length: 5 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');
          const taken = await withTimeout(get(ref(database(), `rooms/${code}/host`)), 15000, 'timed out');
          if (!taken.exists() || attempt > 4) break;
        }
        await withTimeout(set(roomRef(), { host: uid, at: serverTimestamp() }), 15000, 'timed out');
        onDisconnect(roomRef()).remove();
        cleanups.push(() => remove(roomRef()));
        await presence();
      } catch (error) {
        stop();
        throw new Error('Could not reach the online service. Check your connection and try again.');
      }
      hostUid = uid;
      listen(onChildAdded(sub('players'), (snap) => {
        players.add(snap.key);
        onMessage({ type: 'joined', from: snap.key });
      }));
      listen(onChildRemoved(sub('players'), (snap) => {
        if (players.delete(snap.key)) onMessage({ type: 'left', from: snap.key });
      }));
      listen(onChildAdded(since('up'), (snap) => {
        const value = snap.val() || {};
        let message = null;
        try {
          message = JSON.parse(value.m);
        } catch {
          // ignore anything malformed
        }
        remove(snap.ref);
        if (message && typeof value.from === "string") onMessage({ ...message, from: value.from });
      }));
      watchPositions(true);
      return code;
    },

    async joinRoom(roomCode) {
      this.leave();
      host = false;
      code = roomCode;
      const user = await signIn();
      uid = user.uid;
      hold();
      inRoom = true;
      try {
        const room = await withTimeout(get(ref(database(), `rooms/${code}/host`)), 15000, 'timed out');
        if (!room.exists()) {
          const error = new Error("Couldn't find that room. Check the code.");
          error.kind = 'missing';
          throw error;
        }
        hostUid = room.val();
        const mine = sub(`players/${uid}`);
        await withTimeout(set(mine, serverNow()), 15000, 'timed out');
        onDisconnect(mine).remove();
        onDisconnect(sub(`pos/${uid}`)).remove();
        cleanups.push(() => remove(mine), () => remove(sub(`pos/${uid}`)));
        await presence();
      } catch (error) {
        stop();
        if (error.kind) throw error;
        const failure = new Error('Could not reach the online service. Check your connection and try again.');
        failure.kind = 'unreachable';
        throw failure;
      }
      let seenHost = false;
      listen(onValue(sub('host'), (snap) => {
        if (snap.exists()) seenHost = true;
        else if (seenHost && inRoom) {
          stop();
          onMessage({ type: 'closed' });
        }
      }));
      let seenMe = false;
      listen(onValue(sub(`players/${uid}`), (snap) => {
        if (snap.exists()) seenMe = true;
        else if (seenMe && inRoom) {
          stop();
          onMessage({ type: 'closed' });
        }
      }));
      for (const path of ['down', `to/${uid}`]) {
        listen(onChildAdded(since(path), (snap) => {
          const message = read(snap);
          if (message) onMessage({ ...message, from: 'host' });
        }));
      }
      watchPositions(false);
      return uid;
    },

    /** Guest: to the host. */
    send(message) {
      if (inRoom && !host) push(sub('up'), { from: uid, m: JSON.stringify(message) });
    },
    sendFast(message) {
      if (inRoom) writePos(strip(message));
    },
    /** Host: to every guest, or one. */
    broadcast(message, only = null) {
      if (!inRoom || !host) return;
      push(only ? sub(`to/${only}`) : sub('down'), JSON.stringify(message));
    },
    /** Host: everyone reads positions straight from the database, so only mine is written. */
    broadcastFast(message) {
      const mine = message.list?.find((item) => item.id === 'host');
      if (inRoom && host && mine) writePos(strip(mine));
    },
    kick(id) {
      if (inRoom && host) remove(sub(`players/${id}`));
    },
    leave() {
      const run = cleanups;
      cleanups = [];
      if (stop()) for (const cleanup of run) cleanup();
    },
  };
}

/** Positions only: numbers the receiver needs. */
function strip(m) {
  const out = {};
  for (const k of ['x', 'z', 'h', 'y', 'vx', 'vz', 's']) if (Number.isFinite(m[k])) out[k] = m[k];
  return out;
}
