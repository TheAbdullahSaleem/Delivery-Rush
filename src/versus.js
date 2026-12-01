// Two-player split screen: same city, same parcels, three minutes, most money wins.
import { VEHICLES, vehicleStats } from './config.js';
import { Player, surfaceHeight } from './player.js';
import { createCameraRig } from './camera.js';
import { createGuide } from './guide.js';
import { createMinimap, findRoute } from './minimap.js';
import { createMarkerFactory } from './missions.js';
import { createSkidMarks } from './effects.js';
import { clamp, clock, money } from './util.js';

const MATCH_SECONDS = 180;
const STEP = 1 / 120;
const REACH = 5.2;
const PICKUP_COLOR = 0xffc531;
export const RACERS = [
  { name: 'Player 1', paint: 0xff5a3c },
  { name: 'Player 2', paint: 0x2d9cff },
];
const IDLE = { throttle: 0, brake: 0, steer: 0, handbrake: true, boost: false };
const NO_UPGRADES = { engine: 0, handling: 0, armor: 0, boost: 0, cargo: 0 };
const manhattan = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.z - b.z);
const $ = (id) => document.getElementById(id);

/** Pushes two cars apart and trades their momentum. Returns the impact speed. */
function bump(a, b) {
  let impact = 0;
  for (const ca of a.circles()) {
    for (const cb of b.circles()) {
      const dx = ca.x - cb.x;
      const dz = ca.z - cb.z;
      const d = Math.hypot(dx, dz);
      const reach = ca.r + cb.r;
      if (d >= reach || d < 1e-4) continue;
      const nx = dx / d;
      const nz = dz / d;
      const push = (reach - d) / 2;
      a.x += nx * push;
      a.z += nz * push;
      b.x -= nx * push;
      b.z -= nz * push;
      const closing = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz;
      if (closing < 0) {
        const j = (-closing * 1.3) / 2; // equal masses, a little bounce
        a.vx += nx * j;
        a.vz += nz * j;
        b.vx -= nx * j;
        b.vz -= nz * j;
        impact = Math.max(impact, -closing);
      }
    }
  }
  return impact;
}

export function createVersus({ scene, city, renderer, traffic, props, particles, environment, audio, input, save, firstPlayer, onFinish }) {
  const makeMarker = createMarkerFactory(scene);
  const pickupMarkers = Array.from({ length: 4 }, makeMarker);
  const dropMarkers = [makeMarker(), makeMarker()];
  const rigs = [createCameraRig(city.colliders), createCameraRig(city.colliders)];
  // Each player's arrow is drawn only in their own half of the screen
  rigs.forEach((rig, i) => rig.camera.layers.enable(i + 1));
  const guides = [createGuide(scene, 1), createGuide(scene, 2)];
  const skids = [createSkidMarks(scene), createSkidMarks(scene)];
  const maps = [createMinimap($('vs-map-0'), city), createMinimap($('vs-map-1'), city)];

  let second = null;
  let players = [];
  let racers = [];
  let jobs = [];
  let active = false;
  let timeLeft = 0;
  let countdown = 0;
  let countdownShown = 0;
  let accumulator = 0;
  let crashCooldown = 0;
  let mapTimer = 0;
  let time = 0;
  const shown = new Map();

  const text = (id, value) => {
    if (shown.get(id) === value) return;
    shown.set(id, value);
    $(id).textContent = value;
  };

  const choose = (filter) => {
    const options = city.addresses.filter(filter);
    return options[Math.floor(Math.random() * options.length)];
  };

  /** Keep four parcels waiting, spread out and away from both cars. */
  function fill() {
    for (let guard = 0; jobs.length < 4 && guard < 20; guard++) {
      const pickup = choose((a) => a.kind !== 'home'
        && players.every((p) => manhattan(a, p) > 40)
        && jobs.every((j) => manhattan(j.pickup, a) > 60)
        && racers.every((r) => !r.carried || manhattan(r.carried.drop, a) > 30))
        || choose((a) => players.every((p) => manhattan(a, p) > 25) && jobs.every((j) => j.pickup !== a));
      if (!pickup) break;
      const drop = choose((a) => a !== pickup && manhattan(a, pickup) > 110 && manhattan(a, pickup) < 260)
        || choose((a) => a !== pickup && manhattan(a, pickup) > 70);
      const distance = manhattan(pickup, drop);
      jobs.push({ pickup, drop, distance, type: 'standard', pay: Math.round(30 + distance * 0.25) });
    }
  }

  function syncMarkers() {
    pickupMarkers.forEach((m, i) => (active && jobs[i] ? m.show(jobs[i].pickup, PICKUP_COLOR, false) : m.hide()));
    dropMarkers.forEach((m, i) => {
      const carried = active && racers[i]?.carried;
      if (carried) m.show(carried.drop, RACERS[i].paint, true);
      else m.hide();
    });
  }

  function showCountdown(value) {
    const el = $('vs-countdown');
    el.textContent = value;
    el.classList.remove('tick');
    if (value) {
      void el.offsetWidth;
      el.classList.add('tick');
    }
  }

  function popup(i, title, subtitle) {
    const host = $(`vs-pop-${i}`);
    host.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'popup';
    const b = document.createElement('b');
    b.textContent = title;
    const span = document.createElement('span');
    span.textContent = subtitle;
    el.append(b, span);
    host.append(el);
    el.addEventListener('animationend', () => el.remove());
  }

  /** Skid marks, tyre smoke and nitro flames for one car. Returns how loud the skid is. */
  function effects(p, i, controls, dt) {
    const fx = Math.sin(p.heading);
    const fz = Math.cos(p.heading);
    const skidding = countdown <= 0
      && (p.drifting || (controls.handbrake && p.speed > 8) || (p.braking && p.speed > 13));
    p.model.wheels.filter((w) => !w.front).forEach((wheel, k) => {
      const x = p.x + Math.cos(p.heading) * wheel.x + fx * wheel.z;
      const z = p.z - Math.sin(p.heading) * wheel.x + fz * wheel.z;
      if (skidding) {
        skids[i].add(k, x, surfaceHeight(x, z), z);
        if (Math.random() < dt * 22) particles.smoke(x, 0.35, z);
      } else skids[i].lift(k);
    });
    if (p.boosting) {
      const back = p.vehicle.length / 2;
      particles.flame(p.x - fx * back, 0.65 + p.y, p.z - fz * back, p.vx * 0.7 - fx * 6, p.vz * 0.7 - fz * 6);
    }
    return skidding ? clamp(Math.abs(p.lateralSpeed) / 9 + 0.15, 0, 1) : 0;
  }

  function result() {
    return racers.map((r, i) => ({ ...RACERS[i], money: r.money, deliveries: r.deliveries }));
  }

  function finish() {
    active = false;
    syncMarkers();
    guides.forEach((g) => g.hide());
    onFinish(result());
  }

  return {
    get players() {
      return players;
    },
    get cameras() {
      return rigs.map((r) => r.camera);
    },
    get state() {
      return { active, timeLeft, countdown, jobs, racers };
    },

    start() {
      const vehicle = VEHICLES.find((v) => v.id === save.data.selected) || VEHICLES[0];
      // Same car and no upgrades for both: a fair race
      const stats = vehicleStats(vehicle, NO_UPGRADES);
      second ??= new Player(scene, city.colliders);
      firstPlayer.setVehicle(vehicle, stats, RACERS[0].paint);
      second.setVehicle(vehicle, stats, RACERS[1].paint);
      players = [firstPlayer, second];
      const { x, z, heading } = city.spawn;
      players.forEach((p, i) => {
        p.place(x + (i ? 3.2 : -3.2), z, heading);
        p.boost = 1;
        p.setParcels(0);
        p.updateVisuals(0, 0);
      });
      racers = players.map((player) => ({
        player, carried: null, age: 0, money: 0, deliveries: 0, route: null, routeTimer: 0, target: null,
      }));
      jobs = [];
      fill();
      active = true;
      timeLeft = MATCH_SECONDS;
      countdown = 3;
      countdownShown = 0;
      accumulator = 0;
      shown.clear();
      rigs.forEach((rig, i) => rig.snap(players[i], save.data.settings.camera));
      skids.forEach((s) => s.clear());
      traffic.clearAround(x, z, 35);
      props.reset();
      particles.clear();
      for (const i of [0, 1]) $(`vs-pop-${i}`).innerHTML = '';
      showCountdown('');
      syncMarkers();
    },

    /** Leave split screen; the caller reloads the single-player car. */
    stop() {
      active = false;
      syncMarkers();
      guides.forEach((g) => g.hide());
      skids.forEach((s) => s.clear());
      if (second?.model) second.model.root.visible = false;
      document.body.classList.remove('vs-wide', 'vs-tall');
    },

    finish,

    unstickAll() {
      players.forEach((p, i) => {
        p.unstick();
        skids[i].clear();
        rigs[i].snap(p, save.data.settings.camera);
      });
    },

    update(dt) {
      time += dt;
      const settings = save.data.settings;
      const controls = countdown > 0 ? [IDLE, IDLE] : [input.readPlayer(0), input.readPlayer(1)];

      if (countdown > 0) {
        const label = Math.ceil(countdown);
        if (label !== countdownShown) {
          countdownShown = label;
          showCountdown(String(label));
          audio.countdown(false);
        }
        countdown -= dt;
        if (countdown <= 0) {
          countdown = 0;
          showCountdown('GO!');
          audio.countdown(true);
          setTimeout(() => showCountdown(''), 800);
        }
      }

      // Fixed-step physics for both cars, plus traffic and each other
      accumulator = Math.min(accumulator + dt, 0.1);
      let impact = 0;
      while (accumulator >= STEP) {
        accumulator -= STEP;
        if (countdown > 0) continue;
        players.forEach((p, i) => {
          const hit = p.step(STEP, controls[i]);
          if (hit) impact = Math.max(impact, hit.speed);
          const traffic_ = traffic.collide(p, STEP);
          if (traffic_.impact) impact = Math.max(impact, traffic_.impact.speed);
        });
        impact = Math.max(impact, bump(players[0], players[1]));
      }
      crashCooldown -= dt;
      if (impact > 4 && crashCooldown <= 0) {
        crashCooldown = 0.25;
        audio.crash(impact);
      }

      let skid = 0;
      players.forEach((p, i) => {
        const fx = Math.sin(p.heading) * p.vehicle.length * 0.35;
        const fz = Math.cos(p.heading) * p.vehicle.length * 0.35;
        const knocked = props.collide(p.x + fx, p.z + fz, p.radius, p.vx, p.vz)
          .concat(props.collide(p.x, p.z, p.radius, p.vx, p.vz));
        for (const item of knocked) {
          audio.thud();
          particles.burst(item.x, 0.8, item.z, [0xdfe2ea], 14, 0.45);
          p.vx *= 0.94;
          p.vz *= 0.94;
        }
        if (p.landing) {
          p.landing = 0;
          audio.thud();
          particles.burst(p.x, 0.3, p.z, [0xd9d4cc, 0xbfb6a8], 18, 0.5);
          if (p.lastAirTime > 0.6) {
            p.boost = Math.min(1, p.boost + 0.3);
            popup(i, 'Big air!', `${p.lastAirTime.toFixed(1)}s · nitro`);
          }
        }
        p.updateVisuals(dt, controls[i].steer);
        skid = Math.max(skid, effects(p, i, controls[i], dt));
      });

      // Pickups and drop-offs
      if (active && countdown <= 0) {
        let changed = false;
        racers.forEach((r, i) => {
          const p = r.player;
          if (r.carried) {
            r.age += dt;
            const { drop } = r.carried;
            if (r.age > 0.5 && Math.hypot(drop.x - p.x, drop.z - p.z) < REACH) {
              const fast = r.age <= r.carried.distance / 11 + 10;
              const pay = r.carried.pay + (fast ? Math.round(r.carried.pay * 0.25) : 0);
              r.money += pay;
              r.deliveries++;
              r.carried = null;
              p.setParcels(0);
              audio.deliver(1);
              particles.burst(drop.x, 1.5, drop.z, [RACERS[i].paint, 0xffc93c, 0xffffff], 70);
              popup(i, `+${money(pay)}`, fast ? 'Speed tip!' : 'Delivered');
              changed = true;
            }
          } else {
            const job = jobs.find((j) => Math.hypot(j.pickup.x - p.x, j.pickup.z - p.z) < REACH);
            if (job) {
              jobs.splice(jobs.indexOf(job), 1);
              r.carried = job;
              r.age = 0;
              p.setParcels(1);
              audio.pickup();
              particles.burst(p.x, 2, p.z, [PICKUP_COLOR, 0xffffff], 24, 0.6);
              popup(i, 'Picked up', `Take it to ${job.drop.name}`);
              changed = true;
            }
          }
        });
        if (changed) {
          fill();
          syncMarkers();
        }

        const before = Math.ceil(timeLeft);
        timeLeft -= dt;
        if (Math.ceil(timeLeft) !== before && before <= 10 && timeLeft > 0) audio.tick();
        if (timeLeft <= 0) {
          timeLeft = 0;
          finish();
          return;
        }
      }

      // Guidance, cameras and HUD for each half
      racers.forEach((r, i) => {
        const p = r.player;
        let spot = null;
        let job = r.carried;
        if (job) spot = job.drop;
        else {
          let best = Infinity;
          for (const j of jobs) {
            const d = Math.hypot(j.pickup.x - p.x, j.pickup.z - p.z);
            if (d < best) {
              best = d;
              spot = j.pickup;
              job = j;
            }
          }
        }
        r.target = spot ? { spot, job, drop: Boolean(r.carried), distance: Math.hypot(spot.x - p.x, spot.z - p.z) } : null;
        r.routeTimer -= dt;
        if (r.routeTimer <= 0) {
          r.routeTimer = 0.25;
          r.route = r.target ? findRoute(p, r.target.spot) : null;
        }
        guides[i].update(dt, {
          player: p,
          target: r.target,
          tint: r.target?.drop ? RACERS[i].paint : PICKUP_COLOR,
          cameraHeading: rigs[i].heading,
          topDown: settings.camera === 2,
          time,
        });
        rigs[i].follow(dt, p, settings.camera);

        text(`vs-money-${i}`, money(r.money));
        text(`vs-count-${i}`, `${r.deliveries} delivered`);
        text(`vs-target-${i}`, r.target
          ? `${r.target.drop ? 'Deliver to' : 'Pick up at'} ${r.target.spot.name} · ${Math.round(r.target.distance)} m`
          : '');
        text(`vs-speed-${i}`, String(Math.round(p.speed * 4.2)));
        $(`vs-nitro-${i}`).style.width = `${Math.round(p.boost * 100)}%`;
      });
      const leader = racers[0].money === racers[1].money ? -1 : racers[0].money > racers[1].money ? 0 : 1;
      for (const i of [0, 1]) $(`vs-panel-${i}`).classList.toggle('leading', leader === i);
      text('vs-time', clock(timeLeft));
      $('vs-timer').classList.toggle('low', timeLeft < 11);

      mapTimer -= dt;
      if (mapTimer <= 0) {
        mapTimer = 1 / 20;
        racers.forEach((r, i) => {
          const state = { jobs, carried: r.carried ? [{ job: r.carried }] : [], capacity: 1 };
          maps[i].draw(r.player, state, r.route, r.target, [], traffic.cars, time);
        });
      }

      // One engine sound, following whichever car is louder
      const loud = players[0].speed >= players[1].speed ? 0 : 1;
      audio.drive(true, {
        speed: players[loud].forwardSpeed,
        top: players[loud].stats.speed,
        throttle: controls[loud].throttle,
        drift: skid,
        boosting: players.some((p) => p.boosting),
        pitch: players[loud].vehicle.engine,
      });
      audio.setIntensity(timeLeft < 15 ? 1 : 0);
      const markers = [...pickupMarkers, ...dropMarkers];
      for (const m of markers) {
        const d = Math.min(...players.map((p) => Math.hypot(m.group.position.x - p.x, m.group.position.z - p.z)));
        m.update(time, d);
      }
    },

    /** Draws both halves: side by side on wide screens, stacked on tall ones. */
    render() {
      if (!players.length) return;
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      const wide = w / h >= 1.1;
      document.body.classList.toggle('vs-wide', wide);
      document.body.classList.toggle('vs-tall', !wide);
      renderer.setScissorTest(true);
      for (const i of [0, 1]) {
        // Viewports are measured from the bottom-left corner
        const rect = wide ? [i * (w / 2), 0, w / 2, h] : [0, i === 0 ? h / 2 : 0, w, h / 2];
        renderer.setViewport(...rect);
        renderer.setScissor(...rect);
        const camera = rigs[i].camera;
        camera.aspect = rect[2] / rect[3];
        camera.updateProjectionMatrix();
        environment.update(time, players[i], camera);
        renderer.render(scene, camera);
      }
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, w, h);
    },
  };
}
