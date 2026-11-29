// Delivery Rush 3D: boot, game states and the main loop.
import * as THREE from 'three';
import {
  VEHICLES, PAINTS, UPGRADES, JOB_TYPES, PICKUP_BONUS, vehicleStats, upgradeCost, levelFromXp,
} from './config.js';
import { save } from './save.js';
import { createInput } from './input.js';
import { createAudio } from './audio.js';
import { createUI } from './ui.js';
import { buildCity } from './city.js';
import { createProps } from './props.js';
import { createEnvironment } from './environment.js';
import { Player, surfaceHeight } from './player.js';
import { createTraffic } from './traffic.js';
import { createMissions } from './missions.js';
import { createMinimap, findRoute, routeLookAhead } from './minimap.js';
import { createParticles, createSkidMarks } from './effects.js';
import { createCameraRig } from './camera.js';
import { clamp, money } from './util.js';

const STEP = 1 / 120;
const QUALITY = {
  low: { ratio: 1, shadows: 0, cars: 16 },
  medium: { ratio: 1.5, shadows: 1024, cars: 23 },
  high: { ratio: 2, shadows: 2048, cars: 30 },
};
const TIMES = ['day', 'sunset', 'night'];

function boot() {
  const ui = createUI();
  const canvas = document.getElementById('game');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (error) {
    console.warn(error);
    ui.fail('This game needs WebGL. Enable hardware acceleration or try another browser.');
    return;
  }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const audio = createAudio();
  const city = buildCity(scene);
  const environment = createEnvironment(scene, city);
  const props = createProps(scene, city.knockables);
  const player = new Player(scene, city.colliders);
  const traffic = createTraffic(scene, city.lightMats);
  const particles = createParticles(scene);
  const skids = createSkidMarks(scene);
  const rig = createCameraRig(city.colliders);
  const minimap = createMinimap(document.getElementById('minimap'), city);
  const missions = createMissions(scene, city, onMissionEvent);

  // Guidance arrow above the vehicle
  const pivot = new THREE.Group(); // tilts the arrow face toward the camera
  const arrow = new THREE.Group();
  {
    const shape = new THREE.Shape([
      new THREE.Vector2(0, 1), new THREE.Vector2(0.85, 0), new THREE.Vector2(0.32, 0),
      new THREE.Vector2(0.32, -0.85), new THREE.Vector2(-0.32, -0.85), new THREE.Vector2(-0.32, 0),
      new THREE.Vector2(-0.85, 0),
    ]);
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.24, bevelEnabled: false }).rotateX(Math.PI / 2);
    const mesh = new THREE.Mesh(geometry, new THREE.MeshPhongMaterial({ color: 0xffc93c, emissive: 0x664400 }));
    const outline = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: 0x1a1f3d, side: THREE.BackSide }));
    outline.scale.set(1.16, 1.5, 1.16);
    arrow.add(outline, mesh);
    arrow.userData.material = mesh.material;
    arrow.visible = false;
    pivot.add(arrow);
    scene.add(pivot);
  }

  // Soft headlight pool on the road at night
  const headlight = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const gradient = g.createRadialGradient(64, 100, 4, 64, 64, 62);
    gradient.addColorStop(0, 'rgba(255,240,190,0.9)');
    gradient.addColorStop(1, 'rgba(255,240,190,0)');
    g.fillStyle = gradient;
    g.fillRect(0, 0, 128, 128);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(9, 15).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      }),
    );
    scene.add(mesh);
    return mesh;
  })();

  // ---------------- State ----------------
  let mode = 'menu'; // menu | garage | playing | paused | results
  let pausedFrom = 'playing';
  const modals = []; // stack of how-to / settings / confirm overlays
  let freeRoam = false;
  let countdown = 0;
  let countdownShown = 0;
  let levelAtStart = 1;
  let bestAtStart = 0;
  let shiftOpen = false;
  let garageView = save.data.selected;
  let route = null;
  let routeTimer = 0;
  let target = null;
  let time = 0;
  let accumulator = 0;
  let boostWas = false;
  let scrapeCooldown = 0;
  let unsaved = 0;
  let mapTimer = 0;
  let autoTier = null;
  let slowTime = 0;
  let frameAvg = 1 / 60;

  const coarse = matchMedia('(pointer: coarse)').matches;
  if (coarse) document.body.classList.add('touch');
  window.addEventListener('touchstart', () => document.body.classList.add('touch'), { passive: true });

  const input = createInput({
    isDriving: () => mode === 'playing' && !modals.length,
    press: onKey,
  });

  // ---------------- Settings ----------------
  function qualityName() {
    const q = save.data.settings.quality;
    if (q !== 'auto') return q;
    return autoTier ?? (coarse || (navigator.hardwareConcurrency || 4) <= 4 ? 'medium' : 'high');
  }

  function applyQuality() {
    const q = QUALITY[qualityName()];
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.ratio));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    environment.setShadows(q.shadows);
    traffic.setDensity(q.cars);
  }

  function applyTime() {
    const choice = save.data.settings.time;
    const name = choice === 'auto' ? TIMES[save.data.stats.shifts % 3] : choice;
    environment.apply(name);
    headlight.material.opacity = name === 'night' ? 0.65 : name === 'sunset' ? 0.3 : 0;
    headlight.visible = name !== 'day';
  }

  function resize() {
    applyQuality();
    rig.resize();
  }

  // ---------------- Vehicles ----------------
  function loadVehicle(id) {
    const vehicle = VEHICLES.find((v) => v.id === id);
    player.setVehicle(vehicle, vehicleStats(vehicle, save.data.upgrades[id]), PAINTS[save.data.paint[id]]);
  }

  function parkAtDepot() {
    player.place(city.spawn.x, city.spawn.z, city.spawn.heading);
    player.boost = 1;
    player.setParcels(0);
    player.updateVisuals(0, 0);
  }

  // ---------------- Screens ----------------
  function baseScreen() {
    return { menu: 'menu', garage: 'garage', paused: 'pause', results: 'results' }[mode];
  }

  function refreshScreens() {
    ui.show(...[baseScreen(), ...modals].filter(Boolean));
  }

  function openModal(id) {
    if (id === 'settings') {
      const s = save.data.settings;
      document.getElementById('s-sfx').value = s.sfx;
      document.getElementById('s-music').value = s.music;
      document.getElementById('s-quality').value = s.quality;
      document.getElementById('s-time').value = s.time;
      document.getElementById('s-camera').value = s.camera;
      document.getElementById('s-shake').checked = s.shake;
      // Erasing progress mid-shift would corrupt the running shift
      document.getElementById('s-reset').style.display = shiftOpen ? 'none' : '';
    }
    modals.push(id);
    refreshScreens();
  }

  function closeModal() {
    modals.pop();
    refreshScreens();
  }

  function toMenu() {
    mode = 'menu';
    modals.length = 0;
    missions.stop();
    loadVehicle(save.data.selected);
    parkAtDepot();
    applyTime();
    ui.setDriving(false);
    ui.refreshCareer();
    refreshScreens();
  }

  function toGarage() {
    mode = 'garage';
    modals.length = 0;
    missions.stop();
    garageView = save.data.selected;
    loadVehicle(garageView);
    parkAtDepot();
    traffic.clearAround(player.x, player.z, 25);
    applyTime();
    ui.setDriving(false);
    ui.renderGarage(garageView);
    refreshScreens();
  }

  function startShift(free) {
    if (shiftOpen) commitShift();
    freeRoam = free;
    mode = 'playing';
    modals.length = 0;
    levelAtStart = levelFromXp(save.data.xp);
    bestAtStart = save.data.stats.bestEarnings;
    shiftOpen = true;
    applyTime();
    loadVehicle(save.data.selected);
    parkAtDepot();
    props.reset();
    particles.clear();
    skids.clear();
    input.releaseAll();
    traffic.clearAround(player.x, player.z, 35);
    missions.start(player, { freeRoam, capacity: player.stats.cargo, armor: player.stats.armor });
    rig.snap(player, save.data.settings.camera);
    ui.resetHud(freeRoam);
    ui.setDriving(true);
    refreshScreens();
    countdown = free ? 0 : 3;
    countdownShown = 0;
    route = null;
    routeTimer = 0;
    accumulator = 0;
    ui.toast(
      free
        ? 'No clock this time. Wander, deliver if you feel like it, look for stars.'
        : 'First parcel is waiting. Drive into the beam.',
      4,
    );
  }

  function pause() {
    if (mode !== 'playing') return;
    pausedFrom = 'playing';
    mode = 'paused';
    modals.length = 0;
    input.releaseAll();
    audio.drive(false);
    refreshScreens();
  }

  function resume() {
    if (mode !== 'paused') return;
    mode = pausedFrom;
    modals.length = 0;
    refreshScreens();
  }

  function commitShift() {
    if (!shiftOpen) return false;
    shiftOpen = false;
    const s = missions.state;
    const stats = save.data.stats;
    // Abandoning a shift before doing anything should not count as one
    if (!s.freeRoam && (s.deliveries || s.earnings || s.elapsed > 15)) stats.shifts++;
    const isBest = !s.freeRoam && s.earnings > bestAtStart;
    if (!s.freeRoam) {
      stats.bestEarnings = Math.max(stats.bestEarnings, s.earnings);
      stats.bestDeliveries = Math.max(stats.bestDeliveries, s.deliveries);
    }
    stats.bestCombo = Math.max(stats.bestCombo, s.bestCombo);
    save.write();
    return isBest;
  }

  function endShift(ended) {
    const isBest = commitShift();
    mode = 'results';
    modals.length = 0;
    input.releaseAll();
    audio.drive(false);
    missions.stop();
    ui.setDriving(false);
    ui.results(missions.state, { isBest, levelBefore: levelAtStart, ended });
    refreshScreens();
    if (!ended) audio.gameOver();
  }

  // ---------------- Rewards ----------------
  function earn(amount) {
    const before = levelFromXp(save.data.xp);
    save.data.money += amount;
    save.data.xp += amount;
    save.write();
    ui.bumpMoney();
    const after = levelFromXp(save.data.xp);
    if (after > before) {
      audio.levelUp();
      const unlocked = VEHICLES.find((v) => v.level === after);
      ui.toast(`You hit level ${after}.${unlocked ? ` The ${unlocked.name} is in the garage now.` : ''}`, 4);
    }
  }

  function onMissionEvent(type, data) {
    switch (type) {
      case 'pickup': {
        audio.pickup();
        particles.burst(player.x, 2, player.z, [JOB_TYPES[data.job.type].color, 0xffffff], 24, 0.6);
        player.setParcels(data.count);
        player.bumpVel += 1.6;
        ui.popup('Picked up', `Take it to ${data.job.drop.name}${freeRoam ? '' : `, +${PICKUP_BONUS}s`}`, true);
        routeTimer = 0;
        break;
      }
      case 'deliver': {
        save.data.stats.deliveries++;
        earn(data.total);
        audio.deliver(data.combo);
        particles.burst(data.job.drop.x, 1.5, data.job.drop.z, [0x47e27a, 0xffc93c, 0xff4fa3, 0x35d6ff], 80);
        player.setParcels(missions.state.carried.length);
        rig.addShake(0.3);
        const details = [];
        if (data.combo > 1) details.push(`Combo ×${data.multiplier.toFixed(2)}`);
        if (data.tip) details.push(`Speed tip ${money(data.tip)}`);
        if (data.condition < 0.75) details.push(`Damaged ${Math.round(data.condition * 100)}%`);
        if (data.bonusTime) details.push(`+${data.bonusTime}s`);
        ui.popup(`+${money(data.total)}`, details.join(', ') || 'Delivered');
        flashTimer();
        routeTimer = 0;
        break;
      }
      case 'token': {
        earn(data.value);
        audio.star();
        particles.burst(data.x, 1.6, data.z, [0xffd23f, 0xfff3b0], 45, 0.8);
        ui.popup(
          data.all ? 'Every star found!' : `Star ${data.found} of ${data.total}`,
          `+${money(data.value)}${freeRoam ? '' : ', +3s'}`, !data.all,
        );
        break;
      }
      case 'countdown':
        audio.tick();
        break;
      case 'comboLost':
        audio.comboLost();
        ui.popup('Combo lost', '', true);
        break;
      case 'timeup':
        endShift(false);
        break;
    }
  }

  function flashTimer() {
    const el = document.getElementById('hud-timer');
    el.classList.add('gain');
    setTimeout(() => el.classList.remove('gain'), 900);
  }

  function crash(impact) {
    audio.crash(impact.speed);
    particles.sparks(impact.x, 0.8, impact.z, Math.min(30, 6 + impact.speed));
    if (save.data.settings.shake) rig.addShake(clamp(impact.speed * 0.035, 0.1, 0.9));
    const loss = missions.damage(impact.speed);
    if (impact.speed > 10) ui.hurt();
    if (loss > 0.04) ui.popup('Careful!', `That parcel took a ${Math.round(loss * 100)}% knock`, true);
    if (impact.speed > 6) navigator.vibrate?.(Math.min(90, impact.speed * 4));
  }

  // ---------------- Input ----------------
  function onKey(code) {
    audio.unlock();
    if (code === 'KeyM') {
      const muted = audio.toggleMute();
      if (mode === 'playing') ui.toast(muted ? 'Sound off' : 'Sound on', 1.4);
    }
    if (code === 'Escape' || code === 'KeyP') {
      if (modals.length) closeModal();
      else if (mode === 'playing') pause();
      else if (mode === 'paused') resume();
      else if (code === 'Escape' && (mode === 'garage' || mode === 'results')) toMenu();
      return;
    }
    if (mode !== 'playing' || modals.length) return;
    if (code === 'KeyH') {
      audio.horn();
      // Honking makes nearby pedestrians step aside
      for (const w of traffic.walkers) {
        const dx = w.x - player.x;
        const dz = w.z - player.z;
        const d = Math.hypot(dx, dz);
        if (d < 12) {
          w.ox += (dx / (d || 1)) * 2;
          w.oz += (dz / (d || 1)) * 2;
          w.jump = 0.55;
        }
      }
    }
    if (code === 'KeyC') {
      const s = save.data.settings;
      s.camera = (s.camera + 1) % 3;
      save.write();
      ui.toast(['Chase camera', 'High camera', 'Top-down camera'][s.camera], 1.4);
    }
    if (code === 'KeyR' && countdown <= 0) {
      player.unstick();
      skids.clear();
      rig.snap(player, save.data.settings.camera);
    }
  }

  const actions = {
    start: () => startShift(false),
    freeroam: () => startShift(true),
    garage: toGarage,
    'garage-back': toMenu,
    menu: toMenu,
    howto: () => openModal('howto'),
    settings: () => openModal('settings'),
    'close-modal': closeModal,
    pause,
    resume,
    unstick() {
      resume();
      player.unstick();
      skids.clear();
      rig.snap(player, save.data.settings.camera);
    },
    restart: () => startShift(freeRoam),
    end: () => endShift(true),
    again: () => startShift(freeRoam),
    reset: () => openModal('confirm'),
    'confirm-no': closeModal,
    'confirm-yes'() {
      save.reset();
      missions.refreshTokens();
      toMenu();
    },
    'view-vehicle'(id) {
      garageView = id;
      loadVehicle(id);
      parkAtDepot();
      ui.renderGarage(id);
    },
    paint(index) {
      save.data.paint[garageView] = Number(index);
      save.write();
      loadVehicle(garageView);
      parkAtDepot();
      ui.renderGarage(garageView);
    },
    upgrade(id) {
      const vehicle = VEHICLES.find((v) => v.id === garageView);
      const upgrade = UPGRADES.find((u) => u.id === id);
      const level = save.data.upgrades[garageView][id];
      const cost = upgradeCost(vehicle, upgrade, level);
      if (!save.data.owned.includes(garageView) || level >= upgrade.max || save.data.money < cost) return audio.denied();
      save.data.money -= cost;
      save.data.upgrades[garageView][id] = level + 1;
      save.write();
      audio.coin();
      particles.burst(player.x, 2, player.z, [0x47e27a, 0xffc93c], 30, 0.5);
      loadVehicle(garageView);
      parkAtDepot();
      ui.renderGarage(garageView);
    },
    'vehicle-action'() {
      const d = save.data;
      const vehicle = VEHICLES.find((v) => v.id === garageView);
      if (!d.owned.includes(vehicle.id)) {
        if (levelFromXp(d.xp) < vehicle.level || d.money < vehicle.price) return audio.denied();
        d.money -= vehicle.price;
        d.owned.push(vehicle.id);
        audio.levelUp();
        particles.burst(player.x, 2, player.z, [0x47e27a, 0xffc93c, 0x35d6ff], 70, 0.7);
      }
      d.selected = vehicle.id;
      save.write();
      ui.renderGarage(garageView);
    },
  };

  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-action]');
    if (!button || button.disabled) return;
    audio.unlock();
    audio.click();
    actions[button.dataset.action]?.(button.dataset.id);
  });
  document.addEventListener('pointerover', (e) => {
    const button = e.target.closest('.btn, .tab');
    if (button && !button.contains(e.relatedTarget) && e.pointerType === 'mouse') audio.hover();
  });
  window.addEventListener('pointerdown', () => audio.unlock());
  window.addEventListener('contextmenu', (e) => e.preventDefault());

  const bindSetting = (id, key, read) => {
    document.getElementById(id).addEventListener('input', (e) => {
      save.data.settings[key] = read(e.target);
      save.write();
      audio.unlock();
      audio.setVolumes(save.data.settings.sfx, save.data.settings.music);
      if (key === 'sfx') audio.coin();
      if (key === 'quality') {
        autoTier = null;
        resize();
      }
      if (key === 'time') applyTime();
    });
  };
  bindSetting('s-sfx', 'sfx', (el) => Number(el.value));
  bindSetting('s-music', 'music', (el) => Number(el.value));
  bindSetting('s-quality', 'quality', (el) => el.value);
  bindSetting('s-time', 'time', (el) => el.value);
  bindSetting('s-camera', 'camera', (el) => Number(el.value));
  bindSetting('s-shake', 'shake', (el) => el.checked);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pause();
      audio.suspend();
      save.write();
    } else audio.resume();
  });
  window.addEventListener('blur', pause);
  window.addEventListener('resize', resize);
  window.addEventListener('pagehide', () => {
    if (shiftOpen) commitShift();
  });
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    pause();
    ui.toast('Graphics context lost. Reload the page if the view does not return.', 6);
  });

  // ---------------- Simulation ----------------
  const NO_INPUT = { throttle: 0, brake: 0, steer: 0, handbrake: true, boost: false };

  function drivingEffects(dt, controls) {
    const { model, vehicle } = player;
    const fx = Math.sin(player.heading);
    const fz = Math.cos(player.heading);
    const slip = Math.abs(player.lateralSpeed);
    const skidding = (player.drifting || (controls.handbrake && player.speed > 8) ||
      (player.braking && player.speed > 18)) && countdown <= 0;

    const rear = model.wheels.filter((w) => !w.front);
    rear.forEach((wheel, i) => {
      const x = player.x + Math.cos(player.heading) * wheel.x + fx * wheel.z;
      const z = player.z - Math.sin(player.heading) * wheel.x + fz * wheel.z;
      if (skidding) {
        skids.add(i, x, surfaceHeight(x, z), z);
        if (Math.random() < dt * 22) particles.smoke(x, 0.35, z);
      } else skids.lift(i);
    });

    const back = vehicle.length / 2;
    if (player.boosting) {
      for (let i = 0; i < 2; i++) {
        const side = vehicle.width * 0.28 * (i ? 1 : -1);
        particles.flame(
          player.x - fx * back + Math.cos(player.heading) * side, 0.65 + player.y,
          player.z - fz * back - Math.sin(player.heading) * side,
          player.vx * 0.7 - fx * 6, player.vz * 0.7 - fz * 6,
        );
      }
      if (!boostWas && save.data.settings.shake) rig.addShake(0.25);
    } else if (controls.throttle && player.speed < 10 && Math.random() < dt * 12) {
      particles.smoke(player.x - fx * back, 0.55, player.z - fz * back, 0xb9bccb, 0.55);
    }
    boostWas = player.boosting;
    return skidding ? clamp(slip / 9 + (player.braking ? 0.4 : 0.15), 0, 1) : 0;
  }

  function updatePlaying(dt) {
    let controls = input.read();

    if (countdown > 0) {
      const label = Math.ceil(countdown);
      if (label !== countdownShown) {
        countdownShown = label;
        ui.countdown(String(label));
        audio.countdown(false);
      }
      countdown -= dt;
      if (countdown <= 0) {
        countdown = 0;
        ui.countdown('GO!');
        audio.countdown(true);
        setTimeout(() => ui.countdown(''), 800);
      }
      controls = NO_INPUT;
    }

    // Fixed-step physics keeps handling identical at any frame rate
    accumulator = Math.min(accumulator + dt, 0.1);
    let wall = null;
    let car = null;
    let near = 0;
    const ox = player.x;
    const oz = player.z;
    while (accumulator >= STEP) {
      accumulator -= STEP;
      if (countdown > 0) continue;
      const hit = player.step(STEP, controls);
      if (hit && (!wall || hit.speed > wall.speed)) wall = hit;
      const result = traffic.collide(player, STEP);
      if (result.impact && (!car || result.impact.speed > car.speed)) car = result.impact;
      near += result.nearMisses;
    }

    scrapeCooldown -= dt;
    const impact = car && (!wall || car.speed > wall.speed) ? car : wall;
    if (impact && impact.speed > 3 && scrapeCooldown <= 0) {
      scrapeCooldown = 0.25;
      crash(impact);
    }
    if (near && countdown <= 0) {
      const amount = missions.nearMiss();
      earn(amount);
      audio.nearMiss();
      player.boost = Math.min(1, player.boost + 0.18);
      ui.popup('Close one!', `+${money(amount)} and some nitro`, true);
    }

    const knocked = props.collide(
      player.x + Math.sin(player.heading) * player.vehicle.length * 0.35,
      player.z + Math.cos(player.heading) * player.vehicle.length * 0.35,
      player.radius, player.vx, player.vz,
    ).concat(props.collide(player.x, player.z, player.radius, player.vx, player.vz));
    for (const item of knocked) {
      audio.thud();
      const tint = item.type === 'hydrant' ? 0x7fd4ff : item.type === 'crate' ? 0xd9a05b : 0xdfe2ea;
      particles.burst(item.x, 0.8, item.z, [tint], 14, 0.45);
      player.vx *= 0.94;
      player.vz *= 0.94;
    }

    save.data.stats.distance += Math.hypot(player.x - ox, player.z - oz);
    unsaved += dt;
    if (unsaved > 10) {
      unsaved = 0;
      save.write();
    }

    player.updateVisuals(dt, controls.steer);
    const skid = drivingEffects(dt, controls);
    // A zero step during the countdown animates markers without running the clock
    missions.update(countdown > 0 ? 0 : dt, player);
    if (mode !== 'playing') return; // the clock just ran out

    // Guidance
    target = missions.target(player);
    routeTimer -= dt;
    if (routeTimer <= 0 || !route) {
      routeTimer = 0.25;
      route = target ? findRoute(player, target.spot) : null;
    }

    audio.drive(true, {
      speed: player.forwardSpeed,
      top: player.stats.speed,
      throttle: countdown > 0 ? input.read().throttle : controls.throttle,
      drift: skid,
      boosting: player.boosting,
      pitch: player.vehicle.engine,
    });
    audio.setIntensity(!freeRoam && missions.state.timeLeft < 15 ? 1 : 0);
  }

  function updateArrow() {
    const show = mode === 'playing' && target && route && target.distance > 9;
    arrow.visible = Boolean(show);
    if (!show) return;
    const [x, z] = routeLookAhead(route, 16);
    const height = Math.max(4, player.vehicle.length * 0.55 + 2.2);
    pivot.position.set(player.x, height + 0.4 + Math.sin(time * 4) * 0.12, player.z);
    // The shape points along +Z once laid flat
    pivot.rotation.set(save.data.settings.camera === 2 ? 0 : -0.6, rig.heading, 0, 'YXZ');
    arrow.rotation.y = Math.atan2(x - player.x, z - player.z) - rig.heading;
    arrow.scale.setScalar(save.data.settings.camera === 2 ? 1.9 : 0.85);
    const color = target.drop ? 0x47e27a : JOB_TYPES[target.job.type].color;
    arrow.userData.material.color.setHex(color);
    arrow.userData.material.emissive.setHex(color).multiplyScalar(0.35);
  }

  // Keep an eye on frame rate and step quality down on slower machines
  function autoTune(dt) {
    if (save.data.settings.quality !== 'auto' || mode !== 'playing' || dt > 0.25) return;
    frameAvg += (dt - frameAvg) * 0.04;
    slowTime = frameAvg > 1 / 38 ? slowTime + dt : 0;
    const current = qualityName();
    if (slowTime > 4 && current !== 'low') {
      autoTier = current === 'high' ? 'medium' : 'low';
      slowTime = 0;
      frameAvg = 1 / 60;
      resize();
    }
  }

  function frame(dt) {
    time += dt;
    const settings = save.data.settings;
    const frozen = mode === 'paused' || mode === 'results';

    if (mode === 'playing' && !modals.length) updatePlaying(dt);
    else audio.drive(false);

    if (!frozen) {
      traffic.update(dt, mode === 'playing' ? player : null, rig.camera, (car) => {
        const d = Math.hypot(car.x - player.x, car.z - player.z);
        if (d < 30) audio.horn(0.5);
      });
      if (mode !== 'playing') missions.update(dt, player);
      props.update(dt, player.x, player.z);
      particles.update(dt, renderer.domElement.height);
      city.update(time);
    }

    if (mode === 'playing' || mode === 'paused') {
      if (mode === 'playing') rig.follow(dt, player, settings.camera);
    } else if (mode === 'garage') rig.garage(dt, time, player);
    else if (mode === 'menu') rig.menu(dt, time);

    if (mode === 'playing') {
      for (let i = 0; i < missions.state.carried.length; i++) {
        const { drop } = missions.state.carried[i].job;
        if (Math.random() < dt * 6) particles.sparkle(drop.x, 0.4, drop.z, 0x8dffb0);
      }
      ui.hud(missions.state, player, target);
      mapTimer -= dt;
      if (mapTimer <= 0) {
        mapTimer = 1 / 30;
        minimap.draw(player, missions.state, route, target, missions.tokens, traffic.cars, time);
      }
    }
    ui.speedLines(mode === 'playing' && player.boosting ? 0.8 : 0);
    updateArrow();

    if (headlight.visible) {
      const reach = player.vehicle.length / 2 + 6;
      headlight.position.set(
        player.x + Math.sin(player.heading) * reach, player.y + 0.09, player.z + Math.cos(player.heading) * reach,
      );
      headlight.rotation.y = player.heading;
    }

    environment.update(time, mode === 'menu' ? { x: 0, z: 0 } : player, rig.camera);
    renderer.render(scene, rig.camera);
    autoTune(dt);
  }

  // ---------------- Go ----------------
  audio.setVolumes(save.data.settings.sfx, save.data.settings.music);
  resize();
  toMenu();
  rig.resize();
  renderer.compile(scene, rig.camera);

  let last = performance.now();
  renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    frame(dt);
  });
  requestAnimationFrame(() => ui.loaded());

  // Inspection hooks for automated tests (only with ?debug in the URL)
  if (new URLSearchParams(location.search).has('debug')) {
    window.__game = {
      player, missions, traffic, city, save, renderer, scene, rig, props, environment,
      get route() { return route; },
      get mode() { return mode; },
      get countdown() { return countdown; },
      /** Advance the simulation without waiting for real time. */
      advance(seconds) {
        for (let t = 0; t < seconds; t += 1 / 60) frame(1 / 60);
      },
    };
  }
}

try {
  boot();
} catch (error) {
  console.error(error);
  const text = document.getElementById('loading-text');
  if (text) text.textContent = `Something went wrong while loading: ${error.message}`;
}
