// Online rooms: up to four couriers race for the same parcels in one city.
// The host's game decides who gets each parcel and keeps the clock and scores;
// every player drives their own car and sends its position to the others.
import { VEHICLES, vehicleStats } from './config.js';
import { createVehicleModel, disposeVehicleModel } from './models.js';
import { surfaceHeight } from './player.js';
import { createCameraRig } from './camera.js';
import { createGuide } from './guide.js';
import { createMinimap, findRoute } from './minimap.js';
import { createMarkerFactory } from './missions.js';
import { createSkidMarks } from './effects.js';
import { createNet, cleanCode } from './net.js';
import { cloud, createCloudNet } from './cloud.js';
import { clamp, clock, damp, money, wrapAngle } from './util.js';

const MAX_PLAYERS = 4;
const RACE_SECONDS = 180;
const JOB_COUNT = 5;
const REACH = 5.2;
const STEP = 1 / 120;
const SEND_EVERY = 1 / 20;
const PREDICT = 0.5; // seconds we extrapolate a car past its last update
export const COLORS = [0xff5a3c, 0x2d9cff, 0x3fbf5a, 0xb36bff];
const CSS = ['#ff5a3c', '#2d9cff', '#3fbf5a', '#b36bff'];
const PICKUP_COLOR = 0xffc531;
const NO_UPGRADES = { engine: 0, handling: 0, armor: 0, boost: 0, cargo: 0 };
const IDLE = { throttle: 0, brake: 0, steer: 0, handbrake: true, boost: false };
const OFFSETS = [-4.8, -1.6, 1.6, 4.8];
const $ = (id) => document.getElementById(id);
const manhattan = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.z - b.z);
const escape = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const ADJECTIVES = ['Turbo', 'Swift', 'Lucky', 'Rapid', 'Zippy', 'Speedy', 'Rocket', 'Nimble', 'Sunny', 'Brave', 'Jolly', 'Mighty'];
const NOUNS = ['Courier', 'Driver', 'Rider', 'Runner', 'Hauler', 'Dasher', 'Wheels', 'Express'];
export const randomName = () =>
  `${ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)]} ${NOUNS[Math.floor(Math.random() * NOUNS.length)]} ${10 + Math.floor(Math.random() * 90)}`;
/** Names come only from our own word lists, so there is nothing to moderate. */
const safeName = (name) => {
  const parts = String(name || '').split(' ');
  return parts.length === 3 && ADJECTIVES.includes(parts[0]) && NOUNS.includes(parts[1]) && /^\d{2}$/.test(parts[2])
    ? name : randomName();
};

export function createOnline({
  scene, city, renderer, traffic, props, particles, environment, audio, input, save, player,
  onRaceStart, onRaceEnd, onClosed, onResult = () => {},
}) {
  // Two ways to carry a room: Firebase (works on every network) while it has
  // capacity, otherwise player-hosted (the host's game is the server).
  const direct = createNet((m) => net === direct && receive(m));
  const server = createCloudNet((m) => net === server && receive(m));
  let net = direct;
  const makeMarker = createMarkerFactory(scene);
  const pickupMarkers = Array.from({ length: JOB_COUNT }, makeMarker);
  const dropMarker = makeMarker();
  const rig = createCameraRig(city.colliders);
  rig.camera.layers.enable(3);
  const guide = createGuide(scene, 3);
  const skids = createSkidMarks(scene);
  const map = createMinimap($('on-map'), city);
  const addresses = city.addresses;

  let me = null;
  let phase = 'idle'; // idle | lobby | countdown | race | results
  let players = new Map();
  let jobs = [];
  let nextJob = 1;
  let vehicleId = 'hatch';
  let timeLeft = 0;
  let countdown = 0;
  let countdownShown = 0;
  let accumulator = 0;
  let sendTimer = 0;
  let mapTimer = 0;
  let crashCooldown = 0;
  let joinTicket = 0;
  let seq = 0; // numbers my position updates so stale ones are ignored
  // A guest's pickup or delivery shows at once; the host confirms it moments later
  let guess = null; // { kind: 'take' | 'drop', job, x, z, until, resend }
  const GUESS_MS = 3000;
  let pending = 0; // guest waiting for the host to confirm a pickup or drop
  let route = null;
  let routeTimer = 0;
  let target = null;
  let time = 0;
  let raceAt = 0; // when GO happens (performance.now() ms)
  let endsAt = 0; // host: when the race ends
  let nextShare = 0;
  const shown = new Map();
  const now = () => performance.now();
  const text = (id, value) => {
    if (shown.get(id) === value) return;
    shown.set(id, value);
    $(id).textContent = value;
  };

  // ------------------------------------------------------------ helpers
  const myself = () => players.get(me);
  const ranking = () => [...players.values()]
    .map((p) => ({ id: p.id, name: p.name, slot: p.slot, money: p.money, deliveries: p.deliveries }))
    .sort((a, b) => b.money - a.money || b.deliveries - a.deliveries);
  const lobbyList = () => [...players.values()].map((p) => ({ id: p.id, name: p.name, slot: p.slot }));
  const scoreList = () => [...players.values()].map((p) => ({
    id: p.id, money: p.money, deliveries: p.deliveries, carried: p.carried,
  }));

  function popup(title, subtitle, small = true) {
    const host = $('on-pop');
    host.querySelectorAll(small ? '.popup.small' : '.popup:not(.small)').forEach((n) => n.remove());
    const el = document.createElement('div');
    el.className = `popup${small ? ' small' : ''}`;
    const b = document.createElement('b');
    b.textContent = title;
    const span = document.createElement('span');
    span.textContent = subtitle;
    el.append(b, span);
    host.append(el);
    el.addEventListener('animationend', () => el.remove());
  }

  function showCountdown(value) {
    const el = $('on-countdown');
    el.textContent = value;
    el.classList.remove('tick');
    if (value) {
      void el.offsetWidth;
      el.classList.add('tick');
    }
  }

  function setStatus(message, error = false) {
    const el = $('on-status');
    el.textContent = message || '';
    el.classList.toggle('error', error);
  }

  // ------------------------------------------------------------ lobby screen
  function renderLobby() {
    const inRoom = phase === 'lobby' && net.open;
    $('on-start-view').hidden = inRoom;
    $('on-room-view').hidden = !inRoom;
    $('on-name').textContent = save.data.onlineName;
    if (!inRoom) return;
    $('on-code').textContent = net.code;
    $('on-mode').textContent = net.kind === 'cloud' ? 'Online server' : 'Player-hosted';
    $('on-players').innerHTML = [...players.values()].sort((a, b) => a.slot - b.slot).map((p) => `
      <li><i style="background:${CSS[p.slot]}"></i>${escape(p.name)}${p.id === me ? ' <small>(you)</small>' : ''}${p.id === 'host' ? ' <small>host</small>' : ''}</li>`).join('')
      + Array.from({ length: MAX_PLAYERS - players.size }, () => '<li class="empty"><i></i>Waiting for a player…</li>').join('');
    const canStart = net.isHost && players.size >= 2;
    $('on-begin').hidden = !net.isHost;
    $('on-begin').disabled = !canStart;
    $('on-wait').hidden = net.isHost;
    $('on-hint').textContent = net.isHost
      ? players.size < 2 ? 'Share the code with friends. Start when at least one has joined.' : 'Everyone ready? Start the race!'
      : 'Waiting for the host to start the race…';
  }

  // ------------------------------------------------------------ remote cars
  function ensureModel(p) {
    if (p.id === me || p.model) return;
    p.model = createVehicleModel(vehicleId, COLORS[p.slot]);
    p.model.parcels.forEach((parcel) => (parcel.visible = false));
    scene.add(p.model.root);
  }

  function dropModel(p) {
    if (!p.model) return;
    scene.remove(p.model.root);
    disposeVehicleModel(p.model);
    p.model = null;
  }

  function clearPlayers() {
    for (const p of players.values()) dropModel(p);
    players = new Map();
  }

  // ------------------------------------------------------------ host rules
  function fill() {
    for (let guard = 0; jobs.length < JOB_COUNT && guard < 40; guard++) {
      const options = addresses
        .map((a, i) => [a, i])
        .filter(([a]) => a.kind !== 'home'
          && [...players.values()].every((p) => manhattan(a, p) > 35)
          && jobs.every((j) => manhattan(addresses[j.p], a) > 55));
      if (!options.length) break;
      const [pickup, p] = options[Math.floor(Math.random() * options.length)];
      const drops = addresses.map((a, i) => [a, i]).filter(([a]) => a !== pickup && manhattan(a, pickup) > 110 && manhattan(a, pickup) < 260);
      const [drop, d] = drops[Math.floor(Math.random() * drops.length)] || [addresses[(p + 7) % addresses.length], (p + 7) % addresses.length];
      jobs.push({ id: nextJob++, p, d, pay: Math.round(30 + manhattan(pickup, drop) * 0.25) });
    }
  }

  function shareState(event = null) {
    const message = { t: 'state', jobs, players: scoreList(), left: timeLeft, event };
    net.broadcast(message);
    applyState(message);
  }

  function hostStart() {
    if (!net.isHost || players.size < 2) return;
    vehicleId = save.data.selected;
    jobs = [];
    let slot = 0;
    for (const p of players.values()) Object.assign(p, { money: 0, deliveries: 0, carried: null, slot: p.slot ?? slot++ });
    for (const p of players.values()) {
      p.x = city.spawn.x + OFFSETS[p.slot];
      p.z = city.spawn.z;
    }
    fill();
    const message = { t: 'start', vehicle: vehicleId, jobs, players: lobbyList(), seconds: RACE_SECONDS };
    net.broadcast(message);
    begin(message);
  }

  /** Where a player says they are, if it fits what we last heard (stops teleport cheats). */
  const placeOf = (p, spot) => (spot && Number.isFinite(spot.x) && Number.isFinite(spot.z)
    && Math.hypot(spot.x - p.x, spot.z - p.z) < 35 ? spot : p);

  function hostTake(id, jobId, spot = null) {
    const p = players.get(id);
    const job = jobs.find((j) => j.id === jobId);
    if (phase !== 'race' || !p || p.carried || !job) return;
    if (manhattan(placeOf(p, spot), addresses[job.p]) > 12) return; // must really be there
    p.carried = job;
    jobs = jobs.filter((j) => j !== job);
    fill();
    shareState({ kind: 'take', id, job });
  }

  function hostDrop(id, spot = null) {
    const p = players.get(id);
    if (phase !== 'race' || !p || !p.carried) return;
    if (manhattan(placeOf(p, spot), addresses[p.carried.d]) > 12) return;
    const pay = p.carried.pay;
    p.money += pay;
    p.deliveries++;
    const job = p.carried;
    p.carried = null;
    shareState({ kind: 'drop', id, pay, job });
  }

  function hostJoin(id, name) {
    if (phase !== 'lobby' || players.size >= MAX_PLAYERS) {
      net.broadcast({ t: 'refused', reason: phase === 'lobby' ? 'That room is full.' : 'That race has already started.' }, id);
      setTimeout(() => net.kick(id), 300);
      return;
    }
    const used = new Set([...players.values()].map((p) => p.slot));
    const slot = [0, 1, 2, 3].find((s) => !used.has(s));
    players.set(id, { id, name: safeName(name), slot, money: 0, deliveries: 0, carried: null, x: 0, z: 0, h: 0, y: 0 });
    net.broadcast({ t: 'lobby', players: lobbyList() });
    net.broadcast({ t: 'you', id }, id);
    renderLobby();
    audio.coin();
  }

  function hostLeft(id) {
    const p = players.get(id);
    if (!p) return;
    dropModel(p);
    if (p.carried) jobs.push(p.carried); // their parcel goes back on the map
    players.delete(id);
    net.broadcast({ t: 'lobby', players: lobbyList() });
    if (phase === 'race' || phase === 'countdown') {
      fill();
      shareState({ kind: 'left', name: p.name });
      if (players.size < 2) finish();
    }
    renderLobby();
  }

  function finish() {
    if (phase !== 'race' && phase !== 'countdown') return;
    const message = { t: 'end', ranking: ranking() };
    net.broadcast(message);
    end(message);
  }

  // ------------------------------------------------------------ everyone
  function applyLobby(list) {
    const next = new Map();
    for (const item of list) {
      const old = players.get(item.id);
      next.set(item.id, { money: 0, deliveries: 0, carried: null, x: 0, z: 0, h: 0, y: 0, ...old, ...item });
    }
    for (const [id, p] of players) if (!next.has(id)) dropModel(p);
    players = next;
    renderLobby();
  }

  function pickupFeedback(job) {
    audio.pickup();
    particles.burst(player.x, 2, player.z, [PICKUP_COLOR, 0xffffff], 24, 0.6);
    popup('Picked up', `Take it to ${addresses[job.d].name}`);
  }
  function deliverFeedback(job, pay) {
    const mine = myself();
    audio.deliver(1);
    const drop = addresses[job.d];
    particles.burst(drop.x, 1.5, drop.z, [COLORS[mine?.slot ?? 0], 0xffc93c, 0xffffff], 70);
    popup(`+${money(pay)}`, 'Delivered!', false);
  }

  /** Guest: act on a pickup or delivery straight away and tell the host. */
  function guessAction(kind, job) {
    const mine = myself();
    guess = { kind, job, x: player.x, z: player.z, until: now() + GUESS_MS, resend: now() + 900 };
    if (kind === 'take') {
      mine.carried = job;
      jobs = jobs.filter((j) => j.id !== job.id);
      pickupFeedback(job);
      net.send({ t: 'take', job: job.id, x: guess.x, z: guess.z });
    } else {
      mine.carried = null;
      deliverFeedback(job, job.pay);
      net.send({ t: 'drop', x: guess.x, z: guess.z });
    }
    player.setParcels(mine.carried ? 1 : 0);
    syncMarkers();
  }

  /**
   * Called with the host's latest view of me: drop the guess once the host
   * agrees (or time is up), otherwise keep showing it.
   */
  function holdGuess(mine) {
    if (!guess || !mine) return;
    const confirmed = guess.kind === 'take' ? mine.carried?.id === guess.job.id : mine.carried?.id !== guess.job.id;
    if (confirmed || now() > guess.until) {
      guess = null;
      return;
    }
    if (guess.kind === 'take') {
      mine.carried = guess.job;
      jobs = jobs.filter((j) => j.id !== guess.job.id);
    } else mine.carried = null;
  }

  function applyState({ jobs: list, players: scores, left, event }) {
    jobs = list;
    timeLeft = left;
    for (const s of scores) {
      const p = players.get(s.id);
      if (p) Object.assign(p, { money: s.money, deliveries: s.deliveries, carried: s.carried });
    }
    // Someone else got the parcel I was reaching for: the host decides
    if (guess?.kind === 'take' && event?.kind === 'take' && event.id !== me && event.job.id === guess.job.id) {
      guess = null;
      const who = players.get(event.id);
      popup(`${who?.name ?? 'Someone'} got there first!`, '');
    }
    const guessed = guess && event?.id === me && event.job?.id === guess.job.id && event.kind === guess.kind;
    holdGuess(myself());
    const mine = myself();
    if (mine) player.setParcels(mine.carried ? 1 : 0);
    syncMarkers();
    if (!event) return;
    const who = players.get(event.id);
    if (event.kind === 'take') {
      if (event.id === me) {
        pending = 0;
        if (!guessed) pickupFeedback(event.job);
      } else if (who) popup(`${who.name} grabbed a parcel`, '');
    } else if (event.kind === 'drop') {
      if (event.id === me) {
        pending = 0;
        if (!guessed) deliverFeedback(event.job, event.pay);
      } else if (who) popup(`${who.name} delivered`, `+${money(event.pay)}`);
    } else if (event.kind === 'left') popup(`${event.name} left the race`, '');
  }

  function syncMarkers() {
    const racing = phase === 'race' || phase === 'countdown';
    const mine = myself();
    pickupMarkers.forEach((m, i) => {
      const job = jobs[i];
      if (racing && job && !mine?.carried) m.show(addresses[job.p], PICKUP_COLOR, false);
      else m.hide();
    });
    if (racing && mine?.carried) dropMarker.show(addresses[mine.carried.d], COLORS[mine.slot], true);
    else dropMarker.hide();
  }

  function begin({ vehicle, jobs: list, players: roster, seconds }) {
    vehicleId = VEHICLES.some((v) => v.id === vehicle) ? vehicle : 'hatch';
    applyLobby(roster);
    jobs = list;
    timeLeft = seconds;
    phase = 'countdown';
    countdown = 3;
    raceAt = now() + 3000;
    countdownShown = 0;
    accumulator = 0;
    pending = 0;
    guess = null;
    shown.clear();
    const v = VEHICLES.find((x) => x.id === vehicleId);
    const mine = myself();
    if (!mine) return;
    player.setVehicle(v, vehicleStats(v, NO_UPGRADES), COLORS[mine.slot]);
    player.place(city.spawn.x + OFFSETS[mine.slot], city.spawn.z, city.spawn.heading);
    player.boost = 1;
    player.setParcels(0);
    for (const p of players.values()) {
      Object.assign(p, { money: 0, deliveries: 0, carried: null, x: city.spawn.x + OFFSETS[p.slot], z: city.spawn.z, h: 0, y: 0 });
      Object.assign(p, { tx: p.x, tz: p.z, th: 0, ty: 0, tvx: 0, tvz: 0, vx: 0, vz: 0, seq: undefined, at: 0, cx: undefined, cz: undefined, cy: undefined, ch: undefined });
      dropModel(p);
      ensureModel(p);
    }
    rig.snap(player, save.data.settings.camera);
    skids.clear();
    traffic.clearAround(city.spawn.x, city.spawn.z, 35);
    props.reset();
    particles.clear();
    $('on-pop').innerHTML = '';
    $('on-you').style.background = CSS[mine.slot];
    syncMarkers();
    onRaceStart();
  }

  function end({ ranking: list }) {
    phase = 'results';
    syncMarkers();
    guide.hide();
    const mineIndex = list.findIndex((r) => r.id === me);
    $('on-winner').textContent = mineIndex === 0 ? 'You win!' : `${list[0]?.name ?? 'Nobody'} wins!`;
    $('on-ranking').innerHTML = list.map((r, i) => `
      <li class="${r.id === me ? 'me' : ''}"><b>${i + 1}</b><i style="background:${CSS[r.slot]}"></i>
        <span>${escape(r.name)}${r.id === me ? ' (you)' : ''}</span><small>${r.deliveries} delivered</small><b>${money(r.money)}</b></li>`).join('');
    $('on-again').hidden = !net.isHost;
    $('on-again-wait').hidden = net.isHost;
    const mineRow = list[mineIndex];
    if (mineRow) onResult(mineIndex === 0, mineRow.money);
    if (mineIndex === 0) audio.levelUp();
    else audio.gameOver();
    onRaceEnd();
  }

  function goRace() {
    if (phase !== 'countdown') return;
    countdown = 0;
    phase = 'race';
    if (net.isHost) {
      endsAt = now() + timeLeft * 1000;
      nextShare = 0;
    }
    showCountdown('GO!');
    audio.countdown(true);
    setTimeout(() => showCountdown(''), 800);
    syncMarkers();
  }

  function relayPositions() {
    net.broadcastFast({
      t: 'pos',
      list: [...players.values()].map((p) => ({
        id: p.id, x: p.x, z: p.z, h: p.h ?? 0, y: p.y ?? 0, vx: p.vx ?? 0, vz: p.vz ?? 0, s: p.seq ?? 0,
        a: p.id === me || !p.at ? 0 : Math.round(now() - p.at), // how old this position already is
      })),
    });
  }

  /** The host's referee duties, driven by the clock rather than by frames. */
  function hostClock() {
    if (!net.isHost) return;
    if (phase === 'countdown' && now() >= raceAt) goRace();
    if (phase !== 'race') return;
    timeLeft = Math.max(0, (endsAt - now()) / 1000);
    if (now() >= nextShare) {
      nextShare = now() + 1000;
      shareState();
    }
    if (timeLeft <= 0) finish();
  }

  // Browsers stop animation frames in background tabs, so the host also
  // keeps time and relays positions from a timer (at least once a second).
  setInterval(() => {
    if (!net.isHost || (phase !== 'race' && phase !== 'countdown')) return;
    hostClock();
    if (document.hidden) relayPositions();
  }, 250);

  /** A newer position for another car (out-of-order updates are dropped). */
  /** `age` is how many ms ago the position was true on the sender's screen. */
  function track(p, m, age) {
    if (!p || !Number.isFinite(m.x) || !Number.isFinite(m.z)) return;
    if (Number.isFinite(m.s) && Number.isFinite(p.seq) && m.s <= p.seq && m.s > p.seq - 1000) return;
    p.seq = m.s;
    p.at = now() - clamp(age || 0, 0, 1000);
    Object.assign(p, {
      tx: m.x, tz: m.z, th: m.h || 0, ty: m.y || 0, tvx: m.vx || 0, tvz: m.vz || 0,
      x: m.x, z: m.z, h: m.h || 0, y: m.y || 0, vx: m.vx || 0, vz: m.vz || 0,
    });
    // Keep the car where it is drawn now and blend the correction away smoothly
    if (p.cx !== undefined) {
      const [px, pz] = predicted(p);
      p.ox = p.cx - px;
      p.oz = p.cz - pz;
      if (Math.hypot(p.ox, p.oz) > 18) p.ox = p.oz = 0; // respawn or teleport: snap
    }
  }

  /** Where a car should be right now, from its last known position and speed. */
  function predicted(p) {
    const ahead = p.at ? Math.min((now() - p.at) / 1000, PREDICT) : 0;
    return [(p.tx ?? 0) + (p.tvx || 0) * ahead, (p.tz ?? 0) + (p.tvz || 0) * ahead];
  }

  function receive(message) {
    switch (message.type || message.t) {
      // --- connection events
      case 'joined':
        break;
      case 'left':
        if (net.isHost) hostLeft(message.from);
        break;
      case 'closed':
        leave();
        onClosed('The host closed the room.');
        break;
      case 'error':
        setStatus(message.message, true);
        break;
      // --- guest -> host
      case 'hello':
        if (net.isHost) hostJoin(message.from, message.name);
        break;
      case 'take':
        if (net.isHost) hostTake(message.from, message.job, message);
        break;
      case 'drop':
        if (net.isHost) hostDrop(message.from, message);
        break;
      case 'pos':
        if (net.isHost && message.from !== 'host') track(players.get(message.from), message, (message.a || 0) + net.oneWay(message.from));
        else if (!net.isHost) {
          const delay = net.oneWay();
          for (const item of message.list) {
            if (item.id !== me) track(players.get(item.id), item, (item.a || 0) + delay);
          }
        }
        break;
      // --- host -> guests
      case 'you':
        me = message.id;
        renderLobby();
        break;
      case 'lobby':
        applyLobby(message.players);
        break;
      case 'refused':
        leave();
        onClosed(message.reason);
        break;
      case 'start':
        begin(message);
        break;
      case 'state':
        applyState(message);
        break;
      case 'end':
        end(message);
        break;
      default:
    }
  }

  function leave() {
    direct.leave();
    server.leave();
    phase = 'idle';
    jobs = [];
    syncMarkers();
    guide.hide();
    skids.clear();
    clearPlayers();
    me = null;
  }

  // ------------------------------------------------------------ driving
  function effects(controls, dt) {
    const p = player;
    const fx = Math.sin(p.heading);
    const fz = Math.cos(p.heading);
    const skidding = countdown <= 0 && (p.drifting || (controls.handbrake && p.speed > 8) || (p.braking && p.speed > 13));
    p.model.wheels.filter((w) => !w.front).forEach((wheel, k) => {
      const x = p.x + Math.cos(p.heading) * wheel.x + fx * wheel.z;
      const z = p.z - Math.sin(p.heading) * wheel.x + fz * wheel.z;
      if (skidding) {
        skids.add(k, x, surfaceHeight(x, z), z);
        if (Math.random() < dt * 22) particles.smoke(x, 0.35, z);
      } else skids.lift(k);
    });
    if (p.boosting) {
      const back = p.vehicle.length / 2;
      particles.flame(p.x - fx * back, 0.65 + p.y, p.z - fz * back, p.vx * 0.7 - fx * 6, p.vz * 0.7 - fz * 6);
    }
    return skidding ? clamp(Math.abs(p.lateralSpeed) / 9 + 0.15, 0, 1) : 0;
  }

  return {
    get phase() {
      return phase;
    },
    get camera() {
      return rig.camera;
    },
    get code() {
      return net.code;
    },
    get isHost() {
      return net.isHost;
    },
    /** 'cloud' (Firebase) or 'direct' (player-hosted). */
    get transport() {
      return net.kind || 'direct';
    },
    get state() {
      return { me, phase, jobs, timeLeft, players: [...players.values()].map(({ model, ...rest }) => rest) };
    },
    remotes() {
      return [...players.values()].filter((p) => p.id !== me);
    },

    openLobby() {
      if (!save.data.onlineName) save.data.onlineName = randomName();
      phase = net.open ? phase : 'idle';
      setStatus('');
      renderLobby();
    },

    status: setStatus,

    shuffleName() {
      save.data.onlineName = randomName();
      save.write();
      renderLobby();
    },

    async create() {
      const ticket = ++joinTicket; // any join still in flight no longer matters
      setStatus('Creating a room…');
      try {
        leave();
        // Firebase when it has capacity; player-hosted if it is busy or unreachable
        const forced = window.__roomMode;
        const useServer = forced ? forced === 'cloud' : await cloud.hasRoom();
        if (ticket !== joinTicket) return null;
        net = useServer ? server : direct;
        await net.hostRoom().catch((error) => {
          if (net !== server || forced) throw error;
          net = direct;
          return direct.hostRoom();
        });
        if (ticket !== joinTicket) return null;
        me = 'host';
        phase = 'lobby';
        clearPlayers();
        players.set('host', { id: 'host', name: save.data.onlineName, slot: 0, money: 0, deliveries: 0, carried: null, x: 0, z: 0, h: 0, y: 0 });
        setStatus('');
        renderLobby();
        return net.code;
      } catch (error) {
        phase = 'idle';
        setStatus(error.message, true);
        return null;
      }
    },

    async join(code) {
      const clean = cleanCode(code);
      if (clean.length !== 5) {
        setStatus('Room codes have 5 letters and numbers.', true);
        return false;
      }
      setStatus('Joining…');
      const ticket = ++joinTicket;
      try {
        leave();
        // The same code works for both kinds of room: look on Firebase first
        const onServer = await cloud.roomExists(clean);
        if (ticket !== joinTicket) return false;
        net = onServer ? server : direct;
        // A lost handshake message just stalls; one quiet retry fixes most of those
        await net.joinRoom(clean).catch((error) => {
          if (error.kind !== 'timeout' || ticket !== joinTicket) throw error;
          setStatus('Still connecting…');
          return net.joinRoom(clean);
        });
        if (ticket !== joinTicket) return false;
        phase = 'lobby';
        clearPlayers();
        net.send({ t: 'hello', name: save.data.onlineName });
        setStatus('');
        renderLobby();
        return true;
      } catch (error) {
        if (ticket !== joinTicket) return false; // a newer attempt took over
        phase = 'idle';
        setStatus(error.message, true);
        return false;
      }
    },

    start: hostStart,
    /** Host, from the results: everyone back to the start line. */
    again() {
      if (net.isHost) hostStart();
    },
    leave,
    finish,

    update(dt, menuOpen) {
      time += dt;
      const settings = save.data.settings;
      let controls = menuOpen ? IDLE : input.read();

      if (phase === 'countdown') {
        countdown = Math.max(0, (raceAt - now()) / 1000);
        const label = Math.ceil(countdown);
        if (label > 0 && label !== countdownShown) {
          countdownShown = label;
          showCountdown(String(label));
          audio.countdown(false);
        }
        controls = IDLE;
        if (countdown <= 0) goRace();
      }
      if (phase === 'results') controls = IDLE;

      // Physics for my car
      accumulator = Math.min(accumulator + dt, 0.1);
      let impact = 0;
      while (accumulator >= STEP) {
        accumulator -= STEP;
        if (phase !== 'race') continue;
        const hit = player.step(STEP, controls);
        if (hit) impact = Math.max(impact, hit.speed);
        const t = traffic.collide(player, STEP);
        if (t.impact) impact = Math.max(impact, t.impact.speed);
      }
      crashCooldown -= dt;
      if (impact > 4 && crashCooldown <= 0) {
        crashCooldown = 0.25;
        audio.crash(impact);
      }
      for (const item of props.collide(player.x, player.z, player.radius, player.vx, player.vz)) {
        audio.thud();
        particles.burst(item.x, 0.8, item.z, [0xdfe2ea], 14, 0.45);
      }
      if (player.landing) {
        player.landing = 0;
        audio.thud();
        particles.burst(player.x, 0.3, player.z, [0xd9d4cc, 0xbfb6a8], 18, 0.5);
      }
      player.updateVisuals(dt, controls.steer);
      const skid = effects(controls, dt);

      // Pickups and drop-offs: the host decides; guests see theirs at once
      const mine = myself();
      pending -= dt;
      if (guess && now() > guess.until) guess = null; // the host's next update shows what really happened
      if (guess && now() > guess.resend && phase === 'race') {
        // Not confirmed yet: ask again from where it happened
        guess.resend = now() + 900;
        net.send(guess.kind === 'take'
          ? { t: 'take', job: guess.job.id, x: guess.x, z: guess.z }
          : { t: 'drop', x: guess.x, z: guess.z });
      }
      if (phase === 'race' && mine && pending <= 0 && !guess) {
        if (!mine.carried) {
          const job = jobs.find((j) => Math.hypot(addresses[j.p].x - player.x, addresses[j.p].z - player.z) < REACH);
          if (job) {
            pending = 0.35;
            if (net.isHost) {
              Object.assign(mine, { x: player.x, z: player.z });
              hostTake(me, job.id);
            } else guessAction('take', job);
          }
        } else {
          const drop = addresses[mine.carried.d];
          if (Math.hypot(drop.x - player.x, drop.z - player.z) < REACH) {
            pending = 0.35;
            if (net.isHost) {
              Object.assign(mine, { x: player.x, z: player.z });
              hostDrop(me);
            } else guessAction('drop', mine.carried);
          }
        }
      }

      // Share my position; the host shares everyone's
      sendTimer -= dt;
      if (sendTimer <= 0) {
        sendTimer = net.sendEvery || SEND_EVERY;
        const pos = {
          x: +player.x.toFixed(2), z: +player.z.toFixed(2), h: +player.heading.toFixed(3), y: +player.y.toFixed(2),
          vx: +player.vx.toFixed(2), vz: +player.vz.toFixed(2), s: ++seq,
        };
        if (net.isHost) {
          if (mine) Object.assign(mine, { ...pos, seq: pos.s });
          relayPositions();
        } else net.sendFast({ t: 'pos', ...pos });
      }

      // The host runs the clock; guests count down between its updates
      if (net.isHost) hostClock();
      else if (phase === 'race') timeLeft = Math.max(0, timeLeft - dt);

      // Other couriers glide toward their latest positions
      for (const p of players.values()) {
        if (p.id === me || !p.model) continue;
        // Predicted position plus a correction that fades out: no trailing behind
        const [px, pz] = predicted(p);
        const fade = Math.exp(-8 * dt);
        p.ox = (p.ox || 0) * fade;
        p.oz = (p.oz || 0) * fade;
        p.cx = px + p.ox;
        p.cz = pz + p.oz;
        const k = damp(14, dt);
        p.cy = p.cy === undefined ? p.ty : p.cy + ((p.ty || 0) - p.cy) * k;
        p.ch = p.ch === undefined ? p.th : wrapAngle(p.ch + wrapAngle((p.th || 0) - p.ch) * k);
        p.model.root.position.set(p.cx || 0, p.cy || 0, p.cz || 0);
        p.model.root.rotation.y = p.ch || 0;
        p.model.parcels[0].visible = Boolean(p.carried);
      }

      // Guidance and HUD
      if (phase === 'race' || phase === 'countdown') {
        let spot = null;
        if (mine?.carried) spot = addresses[mine.carried.d];
        else {
          let best = Infinity;
          for (const j of jobs) {
            const a = addresses[j.p];
            const d = Math.hypot(a.x - player.x, a.z - player.z);
            if (d < best) {
              best = d;
              spot = a;
            }
          }
        }
        target = spot ? { spot, drop: Boolean(mine?.carried), job: { type: 'standard' }, distance: Math.hypot(spot.x - player.x, spot.z - player.z) } : null;
        routeTimer -= dt;
        if (routeTimer <= 0) {
          routeTimer = 0.25;
          route = target ? findRoute(player, target.spot) : null;
        }
        guide.update(dt, {
          player, target, tint: target?.drop ? COLORS[mine.slot] : PICKUP_COLOR,
          cameraHeading: rig.heading, topDown: settings.camera === 2, time,
        });
      } else guide.hide();
      rig.follow(dt, player, settings.camera);

      if (mine) {
        text('on-money', money(mine.money));
        text('on-count', `${mine.deliveries} delivered`);
      }
      text('on-target', target ? `${target.drop ? 'Deliver to' : 'Pick up at'} ${target.spot.name} · ${Math.round(target.distance)} m` : '');
      text('on-speed', String(Math.round(player.speed * 4.2)));
      $('on-nitro').style.width = `${Math.round(player.boost * 100)}%`;
      text('on-time', clock(timeLeft));
      $('on-timer').classList.toggle('low', phase === 'race' && timeLeft < 11);
      const board = ranking().map((r, i) => `<li class="${r.id === me ? 'me' : ''}"><b>${i + 1}</b><i style="background:${CSS[r.slot]}"></i><span>${escape(r.name)}</span><b>${money(r.money)}</b></li>`).join('');
      if (shown.get('board') !== board) {
        shown.set('board', board);
        $('on-board').innerHTML = board;
      }
      mapTimer -= dt;
      if (mapTimer <= 0 && mine) {
        mapTimer = 1 / 20;
        const state = {
          jobs: jobs.map((j) => ({ pickup: addresses[j.p], drop: addresses[j.d], type: 'standard' })),
          carried: mine.carried ? [{ job: { drop: addresses[mine.carried.d] } }] : [],
          capacity: 1,
        };
        const dots = [...traffic.cars, ...this.remotes().map((p) => ({ active: true, x: p.cx ?? p.tx, z: p.cz ?? p.tz }))];
        map.draw(player, state, route, target, [], dots, time);
      }
      for (const m of [...pickupMarkers, dropMarker]) {
        m.update(time, Math.hypot(m.group.position.x - player.x, m.group.position.z - player.z));
      }

      audio.drive(phase === 'race', {
        speed: player.forwardSpeed, top: player.stats.speed, throttle: controls.throttle, drift: skid,
        boosting: player.boosting, pitch: player.vehicle.engine,
      });
    },

    render() {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      const camera = rig.camera;
      if (Math.abs(camera.aspect - w / h) > 1e-3) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      environment.update(time, player, camera);
      renderer.render(scene, camera);
    },
  };
}
