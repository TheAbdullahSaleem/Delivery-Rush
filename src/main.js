// Delivery Rush 3D: boot, game states and the main loop.
import * as THREE from 'three';
import {
  VEHICLES, PAINTS, UPGRADES, JOB_TYPES, PICKUP_BONUS, OVERTIME_SECONDS, vehicleStats, upgradeCost, levelFromXp,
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
import { createMinimap, findRoute } from './minimap.js';
import { createParticles, createSkidMarks } from './effects.js';
import { createCameraRig } from './camera.js';
import { createGuide } from './guide.js';
import { createVersus } from './versus.js';
import { createOnline, randomName } from './online.js';
import { createLeaderboard } from './leaderboard.js';
import { cloud } from './cloud.js';
import { buildRamps } from './ramps.js';
import { createDaily } from './daily.js';
import { platform } from './platform.js';
import { clamp, money } from './util.js';

const STEP = 1 / 120;
const QUALITY = {
  low: { ratio: 1, pixels: 1.0e6, shadows: 0, cars: 16 },
  medium: { ratio: 1.5, pixels: 2.1e6, shadows: 1024, cars: 23 },
  high: { ratio: 2, pixels: 4.2e6, shadows: 2048, cars: 30 },
};
const TIMES = ['day', 'sunset', 'night'];

function supportsFlexGap() {
  const box = document.createElement('div');
  box.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';
  box.append(document.createElement('div'), document.createElement('div'));
  document.body.append(box);
  const supported = box.scrollHeight === 1;
  box.remove();
  return supported;
}

async function boot() {
  document.body.classList.toggle('no-flexgap', !supportsFlexGap());
  await platform.init();
  platform.loadingStart();
  save.reload();
  const ui = createUI();
  const canvas = document.getElementById('game');
  let renderer;
  try {
    // Phones save a lot of memory without multisampling; their screens are dense anyway
    const smallScreen = Math.min(window.screen.width, window.screen.height) < 820 && window.devicePixelRatio > 1.5;
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !smallScreen, powerPreference: 'high-performance' });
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
  const ramps = buildRamps(scene, city);
  const environment = createEnvironment(scene, city);
  const props = createProps(scene, city.knockables);
  const player = new Player(scene, city.colliders);
  const traffic = createTraffic(scene, city.lightMats);
  const particles = createParticles(scene);
  const skids = createSkidMarks(scene);
  const rig = createCameraRig(city.colliders);
  const minimap = createMinimap(document.getElementById('minimap'), city);
  const missions = createMissions(scene, city, onMissionEvent);
  const board = createLeaderboard(save, (id) => VEHICLES.find((v) => v.id === id)?.name ?? '', () => {
    // The same word-list name players use online: nothing to moderate
    if (!save.data.onlineName) {
      save.data.onlineName = randomName();
      save.write();
    }
    return save.data.onlineName;
  });
  let boardTab = 'city';
  let lastPlace = null;
  const daily = createDaily(save, { allStarsFound: () => save.data.tokens.length >= missions.tokens.length });

  const guide = createGuide(scene);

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
  let hintTime = 0;
  let pendingStart = null;
  let tutorial = false;

  // Prefer the site's device information; otherwise ask about the main pointer
  const coarse = platform.device
    ? platform.device !== 'desktop'
    : matchMedia('(pointer: coarse)').matches;
  if (coarse) document.body.classList.add('touch');
  window.addEventListener('touchstart', () => document.body.classList.add('touch'), { passive: true });

  const input = createInput({
    isDriving: () => (mode === 'playing' || mode === 'versus') && !modals.length,
    press: onKey,
  });

  // Split-screen two-player races
  const versus = createVersus({
    scene, city, renderer, traffic, props, particles, environment, audio, input, save,
    firstPlayer: player,
    onFinish: (result) => endVersus(result),
  });
  let splitActive = false;

  // Online rooms (player-to-player, the host's game referees)
  const online = createOnline({
    scene, city, renderer, traffic, props, particles, environment, audio, input, save, player,
    onRaceStart() {
      if (shiftOpen) commitShift();
      mode = 'online';
      modals.length = 0;
      input.releaseAll();
      missions.stop();
      ui.setDriving(false);
      refreshScreens();
    },
    onRaceEnd() {
      mode = 'onresults';
      modals.length = 0;
      audio.drive(false);
      refreshScreens();
    },
    onResult: (won, earned) => board.recordOnline(won, earned),
    onClosed(reason) {
      online.leave();
      openOnline();
      online.status(reason, true);
    },
  });

  function openOnline() {
    if (shiftOpen) commitShift();
    leaveSplit();
    missions.stop();
    mode = 'lobby';
    modals.length = 0;
    ui.setDriving(false);
    loadVehicle(save.data.selected);
    parkAtDepot();
    online.openLobby();
    refreshScreens();
  }

  function leaveOnline() {
    online.leave();
    toMenu();
  }

  // ---------------- Settings ----------------
  function qualityName() {
    const q = save.data.settings.quality;
    if (q !== 'auto') return q;
    // Phones with little memory start on Low: smooth beats pretty on a cheap phone
    if (!autoTier && coarse && (navigator.deviceMemory || 8) <= 3) return 'low';
    return autoTier ?? (coarse || (navigator.hardwareConcurrency || 4) <= 4 ? 'medium' : 'high');
  }

  function applyQuality() {
    const q = QUALITY[qualityName()];
    // Cap the total pixels drawn, so a big monitor cannot overwhelm a weak GPU
    // Split screen draws the city twice, so it gets a smaller pixel budget
    const area = Math.max(1, window.innerWidth * window.innerHeight) / (splitActive ? 0.7 : 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.ratio, Math.sqrt(q.pixels / area)));
    renderer.setSize(Math.max(1, window.innerWidth), Math.max(1, window.innerHeight), false);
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
    return { menu: 'menu', garage: 'garage', paused: 'pause', results: 'results', vsresults: 'vs-results', overtime: 'overtime', lobby: 'online', onresults: 'online-results' }[mode];
  }

  function refreshScreens() {
    const racing = mode === 'playing' || mode === 'versus' || mode === 'online';
    platform.setPlaying(racing && !modals.length);
    audio.setScene(racing ? 'drive' : mode === 'paused' ? 'paused' : 'menu');
    document.body.classList.toggle('versus', mode === 'versus' || (mode === 'paused' && pausedFrom === 'versus'));
    document.body.classList.toggle('online', mode === 'online');
    if (mode === 'online') document.body.classList.add('driving'); // shows the touch controls
    ui.show(...[baseScreen(), ...modals].filter(Boolean));
  }

  /** Body classes and input options for the chosen touch controls. */
  function applyControls() {
    const s = save.data.settings;
    const body = document.body.classList;
    body.toggle('ctl-wheel', s.steer === 'wheel');
    body.toggle('ctl-tilt', s.steer === 'tilt');
    body.toggle('ctl-small', s.touchSize === 'small');
    body.toggle('ctl-large', s.touchSize === 'large');
    body.toggle('ctl-swap', s.swap);
    input.setOptions({ mode: s.steer, autoGas: s.autoGas ?? true });
  }

  /** Turns tilt on, or falls back to the wheel where the sensor is unavailable. */
  function startTilt() {
    input.enableTilt().then((working) => {
      if (working || save.data.settings.steer !== 'tilt') return;
      save.data.settings.steer = 'wheel';
      save.write();
      applyControls();
      showControls();
      ui.toast("Tilt steering isn't available here, so the steering wheel is on instead.", 4);
    });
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
    if (id === 'controls') {
      const s = save.data.settings;
      document.getElementById('s-size').value = s.touchSize;
      document.getElementById('s-autogas').checked = s.autoGas ?? true;
      document.getElementById('s-swap').checked = s.swap;
      document.getElementById('controls-done').textContent = pendingStart ? "Let's drive" : 'Done';
      showControls();
    }
    modals.push(id);
    refreshScreens();
  }

  /** Highlights the chosen steering style in the picker. */
  function showControls() {
    for (const card of document.querySelectorAll('.steer-card')) {
      card.classList.toggle('active', card.dataset.id === save.data.settings.steer);
    }
  }

  /** On a phone's first Play, ask how they want to steer before driving. */
  function play(free) {
    if (save.data.settings.steer === 'tilt') startTilt();
    startShift(free);
  }

  function closeModal() {
    const closed = modals.pop();
    if (closed === 'daily') collectDaily();
    refreshScreens();
    if (closed === 'daily' && driveAfterDaily) {
      driveAfterDaily = false;
      play(false);
    }
  }

  function leaveSplit() {
    if (!splitActive) return;
    versus.stop();
    splitActive = false;
    applyQuality();
  }

  function startVersus() {
    if (shiftOpen) commitShift();
    mode = 'versus';
    modals.length = 0;
    missions.stop();
    input.releaseAll();
    applyTime();
    splitActive = true;
    applyQuality();
    ui.setDriving(false);
    versus.start();
    refreshScreens();
  }

  function endVersus(result) {
    mode = 'vsresults';
    modals.length = 0;
    input.releaseAll();
    audio.drive(false);
    const [a, b] = result;
    const winner = a.money === b.money ? -1 : a.money > b.money ? 0 : 1;
    document.getElementById('vs-winner').textContent = winner < 0 ? "It's a draw!" : `${result[winner].name} wins!`;
    result.forEach((r, i) => {
      document.getElementById(`vs-r-money-${i}`).textContent = money(r.money);
      document.getElementById(`vs-r-count-${i}`).textContent = `${r.deliveries} delivered`;
      document.getElementById(`vs-r-card-${i}`).classList.toggle('won', winner === i);
    });
    if (winner < 0) audio.gameOver();
    else audio.levelUp();
    refreshScreens();
  }

  function toMenu() {
    leaveSplit();
    mode = 'menu';
    modals.length = 0;
    missions.stop();
    loadVehicle(save.data.selected);
    parkAtDepot();
    applyTime();
    ui.setDriving(false);
    ui.refreshCareer();
    ui.renderDaily(daily);
    refreshScreens();
    // After a new player's first shift: their day-one bonus and the daily rewards
    const welcome = daily.takeDeferred();
    if (welcome) showDailyBonus(welcome);
  }

  // Today's bonus waits in the daily window until the player collects it
  let pendingBonus = null;
  let driveAfterDaily = false;
  const dailyButton = (text) => (document.getElementById('daily-go').textContent = text);

  function showDailyBonus(bonus, { drive = false } = {}) {
    pendingBonus = bonus;
    driveAfterDaily = drive;
    daily.collected = false;
    ui.showBonus(bonus);
    ui.renderDaily(daily);
    dailyButton(drive ? `Collect ${money(bonus.amount)} & drive` : `Collect ${money(bonus.amount)}`);
    openModal('daily');
  }

  function collectDaily() {
    if (!pendingBonus) return;
    const bonus = pendingBonus;
    pendingBonus = null;
    daily.collected = true;
    earn(bonus.amount);
    audio.coin();
    ui.refreshCareer(); // the money counter shows the bonus straight away
    ui.renderDaily(daily);
    dailyButton("Let's drive");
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
    input.calibrate();
    traffic.clearAround(player.x, player.z, 35);
    tutorial = !free && save.data.stats.deliveries === 0;
    missions.start(player, { freeRoam, capacity: player.stats.cargo, armor: player.stats.armor, tutorial });
    rig.snap(player, save.data.settings.camera);
    ui.resetHud(freeRoam);
    ui.setDriving(true);
    refreshScreens();
    countdown = free ? 0 : 3;
    hintTime = !coarse && save.data.stats.shifts < 2 ? 11 : 0;
    ui.keyHint(hintTime > 0);
    countdownShown = 0;
    route = null;
    routeTimer = 0;
    accumulator = 0;
    ui.toast(
      free
        ? 'Free drive: no timer. Explore and find the stars.'
        : tutorial
          ? coarse
            ? 'Steer toward the arrow: your car drives itself. Grab the parcel in the beam!'
            : 'Follow the arrow to the glowing beam to pick up your first parcel.'
          : 'Drive into a beam to pick up a parcel.',
      tutorial ? 6 : 4,
    );
  }

  function pause() {
    if (mode !== 'playing' && mode !== 'versus') return;
    pausedFrom = mode;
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
    lastPlace = s.freeRoam ? null : board.record(s, save.data.selected);
    if (!s.freeRoam) board.submitWorld(s, save.data.selected);
    return isBest;
  }

  /** Time's up: one chance per shift to keep driving. */
  function offerOvertime() {
    mode = 'overtime';
    modals.length = 0;
    input.releaseAll();
    audio.drive(false);
    audio.tick();
    document.getElementById('ot-earned').textContent = money(missions.state.earnings);
    document.getElementById('ot-count').textContent = String(missions.state.deliveries);
    refreshScreens();
  }

  function endShift(ended) {
    const isBest = commitShift();
    if (isBest && missions.state.deliveries >= 3) platform.happytime();
    if (!missions.state.freeRoam && missions.state.earnings > 0) platform.submitScore(Math.round(missions.state.earnings));
    mode = 'results';
    modals.length = 0;
    input.releaseAll();
    audio.drive(false);
    missions.stop();
    ui.setDriving(false);
    ui.results(missions.state, { isBest, levelBefore: levelAtStart, ended });
    const rank = document.getElementById('r-rank');
    rank.textContent = board.describe(lastPlace);
    rank.hidden = !lastPlace;
    ui.renderDaily(daily);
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
      platform.happytime();
      const unlocked = VEHICLES.find((v) => v.level === after);
      ui.toast(`Level ${after}!${unlocked ? ` ${unlocked.name} unlocked in the garage.` : ''}`, 4);
    }
  }

  /** Pays out daily challenges finished just now. */
  function challengeProgress(id, value, how) {
    for (const done of daily.progress(id, value, how)) {
      earn(done.reward);
      audio.star();
      ui.toast(`Daily challenge complete: ${done.text}! +${money(done.reward)}`, 4);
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
        if (tutorial && missions.state.deliveries === 0) ui.toast('Got it! Now follow the arrow to the green beam.', 5);
        routeTimer = 0;
        break;
      }
      case 'deliver': {
        save.data.stats.deliveries++;
        earn(data.total);
        audio.deliver(data.combo);
        ui.coins(Math.min(10, 3 + data.combo));
        particles.burst(data.job.drop.x, 1.5, data.job.drop.z, [0x47e27a, 0xffc93c, 0xff4fa3, 0x35d6ff], 80);
        player.setParcels(missions.state.carried.length);
        rig.addShake(0.3);
        const details = [];
        if (data.combo > 1) details.push(`Combo ×${data.multiplier.toFixed(2)}`);
        if (data.tip) details.push(`Speed tip ${money(data.tip)}`);
        if (data.condition < 0.75) details.push(`Damaged ${Math.round(data.condition * 100)}%`);
        if (data.bonusTime) details.push(`+${data.bonusTime}s`);
        ui.popup(`+${money(data.total)}`, details.join(' · ') || 'Delivered!');
        challengeProgress('deliveries', 1);
        if (data.job.type === 'express') challengeProgress('express', 1);
        challengeProgress('combo', data.combo, 'max');
        if (!freeRoam) challengeProgress('shift', missions.state.earnings, 'max');
        if (tutorial && missions.state.deliveries === 1) {
          ui.toast('Delivered! Every drop adds time, so grab the next parcel.', 5);
        } else if (tutorial && missions.state.deliveries === 2 && coarse) {
          ui.toast('Tip: pause to switch to a steering wheel or tilt steering.', 5);
        }
        flashTimer();
        routeTimer = 0;
        break;
      }
      case 'token': {
        earn(data.value);
        audio.star();
        particles.burst(data.x, 1.6, data.z, [0xffd23f, 0xfff3b0], 45, 0.8);
        challengeProgress('star', 1);
        ui.popup(
          data.all ? 'All stars found!' : `Star ${data.found} of ${data.total}`,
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
        if (!freeRoam && !missions.state.overtimeUsed) offerOvertime();
        else endShift(false);
        break;
      case 'gold':
        audio.star();
        ui.toast(`Golden parcel at ${data.job.pickup.name}! Grab it within 30 seconds for big pay.`, 4);
        break;
      case 'goldGone':
        ui.popup('Golden parcel gone', 'Another will turn up soon', true);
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
    if (loss > 0.04) ui.popup('Careful!', `Parcel damaged ${Math.round(loss * 100)}%`, true);
    if (impact.speed > 6) navigator.vibrate?.(Math.min(90, impact.speed * 4));
  }

  // ---------------- Input ----------------
  function setSound(muted) {
    save.data.settings.muted = muted;
    save.write();
    audio.setMuted(muted);
    ui.setSound(muted);
  }

  function onKey(code, event) {
    audio.unlock();
    if (!coarse && event?.type === 'keydown') document.body.classList.remove('touch');
    if (code === 'KeyM') {
      setSound(!save.data.settings.muted);
      if (mode === 'playing') ui.toast(save.data.settings.muted ? 'Sound off' : 'Sound on', 1.4);
    }
    if (code === 'Escape' || code === 'KeyP') {
      pendingStart = null;
      if (modals.length) closeModal();
      else if (mode === 'online') openModal('online-menu');
      else if (code === 'Escape' && (mode === 'lobby' || mode === 'onresults')) leaveOnline();
      else if (mode === 'playing' || mode === 'versus') pause();
      else if (mode === 'paused') resume();
      else if (code === 'Escape' && mode === 'overtime') endShift(false);
      else if (code === 'Escape' && (mode === 'garage' || mode === 'results' || mode === 'vsresults')) toMenu();
      return;
    }
    if ((mode !== 'playing' && mode !== 'versus' && mode !== 'online') || modals.length) return;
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
    sound: () => setSound(!save.data.settings.muted),
    start: () => play(false),
    freeroam: () => play(true),
    controls: () => openModal('controls'),
    daily() {
      ui.clearBonus();
      ui.renderDaily(daily);
      openModal('daily');
    },
    'pick-steer'(id) {
      save.data.settings.steer = id;
      save.write();
      applyControls();
      showControls();
      if (id === 'tilt') startTilt();
    },
    'controls-done'() {
      closeModal();
      const start = pendingStart;
      pendingStart = null;
      if (start) play(start.free);
    },
    garage: toGarage,
    'garage-back': toMenu,
    menu: toMenu,
    howto: () => openModal('howto'),
    board(tab) {
      boardTab = tab || 'world';
      board.render(boardTab);
      openModal('board');
    },
    'board-tab'(tab) {
      boardTab = tab;
      board.render(boardTab);
    },
    settings: () => openModal('settings'),
    'close-modal'() {
      pendingStart = null;
      closeModal();
    },
    pause,
    resume,
    versus: startVersus,
    online: openOnline,
    'on-shuffle': () => online.shuffleName(),
    'on-create': () => online.create(),
    'on-join': () => online.join(document.getElementById('on-code-input').value),
    'on-begin': () => online.start(),
    'on-again': () => online.again(),
    'on-leave': leaveOnline,
    'on-menu': () => openModal('online-menu'),
    'on-copy'() {
      const code = online.code;
      const link = platform.inviteLink(code)
        || (location.protocol.startsWith('http') ? `${location.origin}${location.pathname}?room=${code}` : null);
      const copied = () => online.status(link ? 'Invite link copied! Send it to your friends.' : `Code ${code} copied!`);
      const failed = () => online.status(`Your room code is ${code}. Friends tap Online, then Join.`);
      try {
        navigator.clipboard.writeText(link || code).then(copied, failed);
      } catch {
        failed();
      }
    },
    'overtime-yes'() {
      if (mode !== 'overtime') return;
      missions.resume(OVERTIME_SECONDS);
      mode = 'playing';
      refreshScreens();
      audio.countdown(true);
      ui.toast(`Overtime! ${OVERTIME_SECONDS} more seconds.`, 2.5);
    },
    'overtime-no'() {
      if (mode === 'overtime') endShift(false);
    },
    'vs-again': startVersus,
    unstick() {
      if (pausedFrom === 'versus') {
        resume();
        versus.unstickAll();
        return;
      }
      resume();
      player.unstick();
      skids.clear();
      rig.snap(player, save.data.settings.camera);
    },
    restart() {
      if (pausedFrom === 'versus') return startVersus();
      if (save.data.settings.steer === 'tilt') startTilt();
      startShift(freeRoam);
    },
    end: () => (pausedFrom === 'versus' && mode === 'paused' ? versus.finish() : endShift(true)),
    again() {
      if (save.data.settings.steer === 'tilt') startTilt();
      startShift(freeRoam);
    },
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
  for (const type of ['pointerdown', 'touchend']) window.addEventListener(type, () => audio.unlock());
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
      if (['steer', 'touchSize', 'autoGas', 'swap'].includes(key)) applyControls();
    });
  };
  bindSetting('s-sfx', 'sfx', (el) => Number(el.value));
  bindSetting('s-music', 'music', (el) => Number(el.value));
  bindSetting('s-quality', 'quality', (el) => el.value);
  bindSetting('s-time', 'time', (el) => el.value);
  bindSetting('s-camera', 'camera', (el) => Number(el.value));
  bindSetting('s-shake', 'shake', (el) => el.checked);
  bindSetting('s-size', 'touchSize', (el) => el.value);
  bindSetting('s-autogas', 'autoGas', (el) => el.checked);
  bindSetting('s-swap', 'swap', (el) => el.checked);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pause();
      audio.suspend();
      save.write();
    } else audio.resume();
  });
  window.addEventListener('blur', pause);
  // Mobile browsers report the new size late after rotating or hiding the address bar
  let resizeTimer = 0;
  const resizeSoon = () => {
    resize();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 350);
  };
  window.addEventListener('resize', resizeSoon);
  window.addEventListener('orientationchange', resizeSoon);
  window.visualViewport?.addEventListener('resize', resizeSoon);
  // iOS ignores the viewport tag, so stop pinch and double-tap zoom here
  for (const type of ['gesturestart', 'gesturechange', 'dblclick']) {
    document.addEventListener(type, (e) => e.preventDefault(), { passive: false });
  }
  window.addEventListener('pagehide', () => {
    if (shiftOpen) commitShift();
  });
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    pause();
    save.write();
    document.body.classList.add('context-lost');
  });
  canvas.addEventListener('webglcontextrestored', () => {
    document.body.classList.remove('context-lost');
    resize();
  });

  // ---------------- Simulation ----------------
  const NO_INPUT = { throttle: 0, brake: 0, steer: 0, handbrake: true, boost: false };

  function drivingEffects(dt, controls) {
    const { model, vehicle } = player;
    const fx = Math.sin(player.heading);
    const fz = Math.cos(player.heading);
    const slip = Math.abs(player.lateralSpeed);
    const skidding = (player.drifting || (controls.handbrake && player.speed > 8) ||
      (player.braking && player.speed > 13)) && countdown <= 0;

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
        input.calibrate();
        audio.countdown(true);
        setTimeout(() => ui.countdown(''), 800);
      }
      controls = NO_INPUT;
    }

    if (hintTime > 0) {
      hintTime -= dt;
      if (hintTime <= 0) ui.keyHint(false);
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

    if (player.landing) {
      const hard = player.landing;
      const airTime = player.lastAirTime;
      player.landing = 0;
      audio.thud();
      particles.burst(player.x, 0.3, player.z, [0xd9d4cc, 0xbfb6a8], 18, 0.5);
      if (save.data.settings.shake) rig.addShake(clamp(hard * 0.04, 0.1, 0.5));
      if (airTime > 0.6 && countdown <= 0) {
        const amount = Math.round(airTime * 15);
        missions.state.earnings += amount;
        earn(amount);
        player.boost = Math.min(1, player.boost + 0.3);
        ui.popup('Big air!', `+${money(amount)} · ${airTime.toFixed(1)}s`, true);
        challengeProgress('air', 1);
      }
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
      ui.popup('Near miss', `+${money(amount)}`, true);
      challengeProgress('near', 1);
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

  function updateGuide(dt) {
    if (mode !== 'playing' && mode !== 'paused') return guide.hide();
    if (mode === 'paused') return;
    guide.update(dt, {
      player,
      target,
      tint: target?.drop ? 0x47e27a : JOB_TYPES[target?.job.type]?.color ?? 0xffc531,
      cameraHeading: rig.heading,
      topDown: save.data.settings.camera === 2,
      time,
    });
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

  function frame(dt, draw = true) {
    time += dt;
    const settings = save.data.settings;
    const frozen = mode === 'paused' || mode === 'results' || mode === 'vsresults' || mode === 'overtime';

    if (mode === 'playing' && !modals.length) updatePlaying(dt);
    else if (mode === 'versus' && !modals.length) versus.update(dt);
    // Online races keep going while a menu is open: nobody else is paused
    else if (mode === 'online' || mode === 'onresults') online.update(dt, modals.length > 0 || mode === 'onresults');
    else audio.drive(false);

    if (!frozen) {
      const split = mode === 'versus';
      const net = mode === 'online' || mode === 'onresults';
      traffic.update(dt, mode === 'playing' || net ? player : split ? versus.players : null,
        split ? versus.cameras : net ? online.camera : rig.camera, (car) => {
        const d = Math.hypot(car.x - player.x, car.z - player.z);
        if (d < 30) audio.horn(0.5);
      });
      if (mode !== 'playing') missions.update(dt, player);
      props.update(dt, player.x, player.z);
      particles.update(dt, renderer.domElement.height);
      city.update(time);
    }

    if (mode === 'playing' || mode === 'paused' || mode === 'overtime') {
      if (mode === 'playing') rig.follow(dt, player, settings.camera);
    } else if (mode === 'garage') rig.garage(dt, time, player);
    else if (mode === 'menu' || mode === 'lobby') rig.menu(dt, time);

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
    updateGuide(dt);

    if (headlight.visible) {
      const reach = player.vehicle.length / 2 + 6;
      headlight.position.set(
        player.x + Math.sin(player.heading) * reach, player.y + 0.09, player.z + Math.cos(player.heading) * reach,
      );
      headlight.rotation.y = player.heading;
    }

    if (splitActive) {
      if (draw) versus.render();
    } else if (mode === 'online' || mode === 'onresults') {
      if (draw) online.render();
    } else {
      environment.update(time, mode === 'menu' ? { x: 0, z: 0 } : player, rig.camera);
      if (draw) renderer.render(scene, rig.camera);
    }
    autoTune(dt);
  }

  // ---------------- Go ----------------
  audio.setVolumes(save.data.settings.sfx, save.data.settings.music);
  audio.setMuted(save.data.settings.muted);
  ui.setSound(save.data.settings.muted);
  applyControls();
  resize();
  toMenu();
  {
    // A brand-new player starts driving straight away; everyone else sees the menu
    const params = new URLSearchParams(location.search);
    const firstVisit = save.data.stats.deliveries === 0 && save.data.stats.shifts === 0;
    const real = !params.has('debug') || params.has('autostart');
    const invite = platform.invitedRoom() || params.get('room');
    const bonus = daily.checkIn(firstVisit, { welcome: real });
    // A brand-new player collects the day-one bonus and lands straight in a shift
    if (bonus) showDailyBonus(bonus, { drive: firstVisit && !invite });
    // Arriving through an invite link goes straight to that room
    if (invite) {
      openOnline();
      online.join(invite);
    } else if (firstVisit && real && !bonus) play(false);
  }
  rig.resize();
  renderer.compile(scene, rig.camera);

  let last = performance.now();
  let frozen = false;
  let reported = false;
  renderer.setAnimationLoop((now) => {
    if (frozen) return;
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    try {
      frame(dt);
    } catch (error) {
      if (!reported) console.error(error);
      reported = true;
    }
  });
  platform.watchMute((value) => audio.setPlatformMute(value));
  requestAnimationFrame(() => {
    ui.loaded();
    platform.loadingStop();
  });

  // Inspection hooks for automated tests (only with ?debug in the URL)
  if (new URLSearchParams(location.search).has('debug')) {
    window.__game = {
      player, missions, traffic, city, save, renderer, scene, rig, props, environment, particles, guide, audio, versus, ramps, daily, online, board, platform, cloud,
      get target() { return target; },
      freeze(value) { frozen = value; },
      step(dt) { frame(dt); },
      get route() { return route; },
      get mode() { return mode; },
      get countdown() { return countdown; },
      /** Advance the simulation without waiting for real time. */
      advance(seconds) {
        // Only the final frame is drawn, so long simulations stay quick
        for (let t = 0; t < seconds; t += 1 / 60) frame(1 / 60, t + 1 / 60 >= seconds);
      },
    };
  }
}

boot().catch((error) => {
  console.error(error);
  const text = document.getElementById('loading-text');
  if (text) text.textContent = `Something went wrong while loading: ${error.message}`;
});
