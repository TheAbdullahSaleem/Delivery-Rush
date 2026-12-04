// Delivery jobs, the shift timer, combos, world markers and collectible stars.
import * as THREE from 'three';
import { JOB_TYPES, SHIFT_TIME, COMBO_WINDOW, TOKEN_VALUE, TOKEN_BONUS, TOKEN_COUNT, PICKUP_BONUS, comboMultiplier } from './config.js';
import { GeoBuilder } from './geo.js';
import { clamp, TAU } from './util.js';
import { save } from './save.js';

const PICKUP_RADIUS = 5.2;
const DROP_COLOR = 0x47e27a;

const manhattan = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.z - b.z);

// ---- Markers ------------------------------------------------------------
function beamTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 4;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 64, 0, 0);
  g.addColorStop(0, 'rgba(255,255,255,0.75)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 64);
  return new THREE.CanvasTexture(canvas);
}

export function createMarkerFactory(scene) {
  const texture = beamTexture();
  const beamGeo = new THREE.CylinderGeometry(3.2, 3.2, 15, 24, 1, true).translate(0, 7.5, 0);
  const ringGeo = new THREE.RingGeometry(3.4, 4.5, 36).rotateX(-Math.PI / 2);
  const material = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: 0x333333 });
  const parcelGeo = new GeoBuilder()
    .box(0, 0, 0, 1.7, 1.5, 1.7, 0xd99a55)
    .box(0, 0.76, 0, 0.34, 0.03, 1.72, 0xfff3d6)
    .box(0, 0, 0.86, 0.34, 1.52, 0.02, 0xfff3d6)
    .box(0, 0, -0.86, 0.34, 1.52, 0.02, 0xfff3d6)
    .build();
  const homeGeo = new GeoBuilder()
    .box(0, -0.25, 0, 1.6, 1.1, 1.3, 0xfaf7ee)
    .roof(0, 0.3, 0, 2, 0.9, 1.7, 0x2fb862)
    .box(0, -0.45, 0.67, 0.45, 0.7, 0.03, 0x2fb862)
    .build();

  return () => {
    const group = new THREE.Group();
    const basic = (opacity) => new THREE.MeshBasicMaterial({
      transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, fog: false,
    });
    const beam = new THREE.Mesh(beamGeo, basic(0.75));
    beam.material.map = texture;
    const ring = new THREE.Mesh(ringGeo, basic(0.95));
    ring.position.y = 0.22;
    const icon = new THREE.Mesh(parcelGeo, material);
    group.add(beam, ring, icon);
    group.visible = false;
    scene.add(group);

    return {
      group,
      show(spot, color, isDrop) {
        group.visible = true;
        group.position.set(spot.x, 0, spot.z);
        beam.material.color.setHex(color);
        ring.material.color.setHex(color);
        icon.geometry = isDrop ? homeGeo : parcelGeo;
      },
      hide() {
        group.visible = false;
      },
      update(time, distance) {
        if (!group.visible) return;
        icon.position.y = 4.2 + Math.sin(time * 3) * 0.4;
        icon.rotation.y = time * 1.4;
        ring.scale.setScalar(1 + Math.sin(time * 5) * 0.08);
        // Thin the beam out up close so it never blocks the view
        beam.material.opacity = 0.2 + 0.55 * clamp((distance - 4) / 30, 0, 1);
      },
    };
  };
}

function createTokens(scene, spots) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.42 : 1;
    const a = (i / 10) * TAU + Math.PI / 2;
    shape[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.24, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.1, bevelSegments: 1,
  }).translate(0, 0, -0.12);
  const mat = new THREE.MeshPhongMaterial({ color: 0xffd23f, emissive: 0x8a5a00, shininess: 100, flatShading: true });
  return spots.map(([x, z], id) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, 1.6, z);
    mesh.castShadow = true;
    scene.add(mesh);
    return { id, x, z, mesh };
  });
}

// ---- Missions ---------------------------------------------------------------
export function createMissions(scene, city, emit) {
  const makeMarker = createMarkerFactory(scene);
  const pickupMarkers = [makeMarker(), makeMarker(), makeMarker()];
  const dropMarkers = Array.from({ length: 5 }, makeMarker);
  const tokens = createTokens(scene, city.tokenSpots);
  const addresses = city.addresses;
  let nextId = 1;
  let time = 0;

  const state = {
    active: false,
    freeRoam: false,
    jobs: [], // waiting to be picked up
    carried: [],
    timeLeft: 0,
    elapsed: 0,
    capacity: 1,
    armor: 1,
    combo: 0,
    comboTime: 0,
    earnings: 0,
    deliveries: 0,
    bestCombo: 0,
    nearMisses: 0,
    stars: 0,
  };

  const refreshTokens = () => {
    for (const t of tokens) t.mesh.visible = !save.data.tokens.includes(t.id);
  };

  const pickSpot = (filter) => {
    const options = addresses.filter(filter);
    return options[Math.floor(Math.random() * options.length)];
  };

  const busy = (spot) =>
    state.jobs.some((j) => manhattan(j.pickup, spot) < 70) ||
    state.carried.some((c) => manhattan(c.job.drop, spot) < 40);

  const createJob = (player, near, forced = null) => {
    const first = state.tutorial && state.deliveries === 0 && !state.carried.length && near;
    const pickup =
      // A brand-new player's first parcel is just down the road
      (first && pickSpot((a) => a.kind !== 'home' && manhattan(a, player) > 20 && manhattan(a, player) < 75 && !busy(a))) ||
      (near && pickSpot((a) => a.kind !== 'home' && manhattan(a, player) > 30 && manhattan(a, player) < 120 && !busy(a))) ||
      pickSpot((a) => a.kind !== 'home' && manhattan(a, player) > 55 && manhattan(a, player) < 260 && !busy(a)) ||
      pickSpot((a) => manhattan(a, player) > 40);
    const longest = 190 + Math.min(150, state.deliveries * 14);
    const drop =
      (first && pickSpot((a) => a !== pickup && manhattan(a, pickup) > 80 && manhattan(a, pickup) < 150)) ||
      pickSpot((a) => a !== pickup && manhattan(a, pickup) > 100 && manhattan(a, pickup) < longest) ||
      pickSpot((a) => manhattan(a, pickup) > 100);
    const roll = Math.random();
    const type = forced || (state.deliveries < 1 || roll < 0.55 ? 'standard' : roll < 0.78 ? 'express' : 'fragile');
    const distance = manhattan(pickup, drop);
    return {
      id: nextId++, pickup, drop, type, distance,
      pay: Math.round((22 + distance * 0.24) * JOB_TYPES[type].pay),
    };
  };

  const fillJobs = (player) => {
    while (state.jobs.length < 3) state.jobs.push(createJob(player, state.jobs.length === 0));
  };

  const syncMarkers = () => {
    const room = state.carried.length < state.capacity;
    pickupMarkers.forEach((m, i) => {
      const job = state.jobs[i];
      if (state.active && job && room) m.show(job.pickup, JOB_TYPES[job.type].color, false);
      else m.hide();
    });
    dropMarkers.forEach((m, i) => {
      const c = state.carried[i];
      if (state.active && c) m.show(c.job.drop, DROP_COLOR, true);
      else m.hide();
    });
  };

  const pickUp = (job) => {
    const par = job.distance / 11 + (job.type === 'express' ? 5 : 10);
    state.jobs.splice(state.jobs.indexOf(job), 1);
    state.carried.push({ job, condition: 1, age: 0, par });
    if (!state.freeRoam) state.timeLeft += PICKUP_BONUS;
    emit('pickup', { job, count: state.carried.length });
  };

  const deliver = (entry, player) => {
    const { job, condition, age, par } = entry;
    state.carried.splice(state.carried.indexOf(entry), 1);
    state.combo = state.comboTime > 0 ? state.combo + 1 : 1;
    state.comboTime = COMBO_WINDOW;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    state.deliveries++;

    const multiplier = comboMultiplier(state.combo);
    const fast = age <= par;
    let base = job.pay * (0.45 + 0.55 * condition);
    if (job.type === 'express' && !fast) base *= 0.6;
    if (state.freeRoam) base *= 0.5;
    const tip = fast ? Math.round(job.pay * 0.25) : 0;
    const total = Math.round(base * multiplier + tip);
    const pressure = Math.max(0.42, 1 - state.deliveries * 0.035);
    const bonusTime = state.freeRoam ? 0 : Math.round((job.distance / 14 + 8) * pressure) + (job.type === 'gold' ? 8 : 0);
    state.timeLeft += bonusTime;
    state.earnings += total;
    emit('deliver', { job, total, tip, fast, condition, multiplier, combo: state.combo, bonusTime });
    fillJobs(player);
  };

  refreshTokens();

  return {
    state,
    tokens,
    refreshTokens,
    /** Re-place the beams after jobs are changed from outside. */
    refresh: syncMarkers,

    start(player, { freeRoam = false, capacity, armor, tutorial = false }) {
      Object.assign(state, {
        active: true, freeRoam, tutorial, jobs: [], carried: [], timeLeft: freeRoam ? 0 : SHIFT_TIME + (tutorial ? 30 : 0), elapsed: 0,
        capacity, armor, combo: 0, comboTime: 0, earnings: 0, deliveries: 0, bestCombo: 0,
        nearMisses: 0, stars: 0, overtimeUsed: false, goldTimer: 35,
      });
      refreshTokens();
      fillJobs(player);
      syncMarkers();
    },

    stop() {
      state.active = false;
      state.jobs = [];
      state.carried = [];
      syncMarkers();
    },

    /** Overtime: the clock restarts with a few more seconds, once per shift. */
    resume(seconds) {
      state.active = true;
      state.overtimeUsed = true;
      state.timeLeft = seconds;
      syncMarkers();
    },

    /** Crash damage to everything on board. */
    damage(speed) {
      if (speed < 7 || !state.carried.length) return 0;
      let worst = 0;
      for (const c of state.carried) {
        const loss = ((speed - 6) * 0.013 * JOB_TYPES[c.job.type].damage) / state.armor;
        c.condition = Math.max(0, c.condition - loss);
        worst = Math.max(worst, loss);
      }
      return worst;
    },

    nearMiss() {
      const amount = 5 + Math.min(10, state.combo * 2);
      state.nearMisses++;
      state.earnings += amount;
      return amount;
    },

    /** The stop the player should head for next. */
    target(player) {
      const list = state.carried.length
        ? state.carried.map((c) => ({ spot: c.job.drop, entry: c, job: c.job, drop: true }))
        : state.jobs.map((job) => ({ spot: job.pickup, job, drop: false }));
      let best = null;
      for (const item of list) {
        const d = manhattan(item.spot, player);
        // Express parcels jump the queue
        const score = d * (item.drop && item.job.type === 'express' ? 0.55 : !item.drop && item.job.type === 'gold' ? 0.35 : 1);
        if (!best || score < best.score) best = { ...item, score, distance: Math.hypot(item.spot.x - player.x, item.spot.z - player.z) };
      }
      return best;
    },

    update(dt, player) {
      time += dt;
      for (const t of tokens) {
        if (!t.mesh.visible) continue;
        t.mesh.rotation.y = time * 2 + t.id;
        t.mesh.position.y = 1.6 + Math.sin(time * 2.5 + t.id) * 0.25;
      }
      const markers = [...pickupMarkers, ...dropMarkers];
      for (const m of markers) {
        m.update(time, Math.hypot(m.group.position.x - player.x, m.group.position.z - player.z));
      }
      if (!state.active) return;

      state.elapsed += dt;
      if (state.comboTime > 0) {
        state.comboTime -= dt;
        if (state.comboTime <= 0) {
          if (state.combo > 1) emit('comboLost', {});
          state.combo = 0;
        }
      }
      for (const c of state.carried) c.age += dt;

      let changed = false;
      const gold = state.jobs.find((j) => j.type === 'gold');
      if (gold) {
        gold.expires -= dt;
        if (gold.expires <= 0) {
          state.jobs.splice(state.jobs.indexOf(gold), 1);
          fillJobs(player);
          state.goldTimer = 40 + Math.random() * 20;
          changed = true;
          emit('goldGone', {});
        }
      } else if (state.deliveries > 0 && !state.carried.some((c) => c.job.type === 'gold')) {
        state.goldTimer -= dt;
        if (state.goldTimer <= 0) {
          const job = createJob(player, true, 'gold');
          job.expires = 30;
          state.jobs[state.jobs.length - 1] = job;
          state.goldTimer = 40 + Math.random() * 20;
          changed = true;
          emit('gold', { job });
        }
      }
      for (const job of [...state.jobs]) {
        if (state.carried.length >= state.capacity) break;
        if (Math.hypot(job.pickup.x - player.x, job.pickup.z - player.z) < PICKUP_RADIUS) {
          pickUp(job);
          fillJobs(player);
          changed = true;
        }
      }
      for (const entry of [...state.carried]) {
        const { drop } = entry.job;
        // A parcel cannot be picked up and handed over in the same instant
        if (entry.age > 0.5 && Math.hypot(drop.x - player.x, drop.z - player.z) < PICKUP_RADIUS) {
          deliver(entry, player);
          changed = true;
        }
      }
      if (changed) syncMarkers();

      for (const t of tokens) {
        if (!t.mesh.visible || Math.hypot(t.x - player.x, t.z - player.z) > 2.6) continue;
        t.mesh.visible = false;
        save.data.tokens.push(t.id);
        const all = save.data.tokens.length >= Math.min(TOKEN_COUNT, tokens.length);
        const value = TOKEN_VALUE + (all ? TOKEN_BONUS : 0);
        state.stars++;
        state.earnings += value;
        if (!state.freeRoam) state.timeLeft += 3;
        emit('token', { value, found: save.data.tokens.length, total: tokens.length, all, x: t.x, z: t.z });
      }

      if (!state.freeRoam) {
        const before = Math.ceil(state.timeLeft);
        state.timeLeft -= dt;
        const after = Math.ceil(state.timeLeft);
        if (after !== before && after <= 10 && after > 0) emit('countdown', { after });
        if (state.timeLeft <= 0) {
          state.timeLeft = 0;
          state.active = false;
          syncMarkers();
          emit('timeup', {});
        }
      }
    },
  };
}
