// AI traffic that follows lanes and obeys signals, plus strolling pedestrians.
import { BLOCKS, CELL, ROAD, LANE, CURB_H, HALF, roadCoord } from './config.js';
import { createTrafficModel, createPedestrianModel, TRAFFIC_LENGTHS } from './models.js';
import { clamp, damp, mulberry32, pick, range, wrapAngle, TAU } from './util.js';

const KINDS = ['sedan', 'sedan', 'hatch', 'hatch', 'van', 'pickup', 'bus'];
const COLORS = [0xe9564f, 0x4b8fe2, 0x5ac18e, 0xf2f2ee, 0x9b6bd3, 0xf7a440, 0x37b8af, 0x60687f, 0xf2c94c];
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const CYCLE = 20;

/** Signal state for traffic travelling along the given axis. */
export function signal(time, axis) {
  let t = time % CYCLE;
  if (axis === 'x') t = (t + CYCLE / 2) % CYCLE;
  return t < 8 ? 'green' : t < 10 ? 'yellow' : 'red';
}

const SIGNAL_COLORS = { green: 0x35f07a, yellow: 0xffc52e, red: 0xff3b47 };

function nextDirection(rng, node, dir) {
  const options = DIRS.filter(([dx, dz]) => {
    if (dx === -dir[0] && dz === -dir[1]) return false;
    const i = node[0] + dx;
    const j = node[1] + dz;
    return i >= 0 && j >= 0 && i <= BLOCKS && j <= BLOCKS;
  });
  const straight = options.find(([dx, dz]) => dx === dir[0] && dz === dir[1]);
  return straight && rng() < 0.55 ? straight : pick(rng, options);
}

const lanePoint = (node, dir, along) => [
  roadCoord(node[0]) + dir[0] * along - dir[1] * LANE,
  roadCoord(node[1]) + dir[1] * along + dir[0] * LANE,
];

export function createTraffic(scene, lightMats) {
  const rng = mulberry32(991);
  const cars = [];
  let time = 0;

  const buildPath = (car) => {
    const to = [car.from[0] + car.dir[0], car.from[1] + car.dir[1]];
    car.to = to;
    car.next = nextDirection(rng, to, car.dir);
    car.p0 = lanePoint(car.from, car.dir, ROAD / 2);
    car.p1 = lanePoint(to, car.dir, -ROAD / 2);
    car.q2 = lanePoint(to, car.next, ROAD / 2);
    const straight = car.next[0] === car.dir[0] && car.next[1] === car.dir[1];
    car.q1 = straight
      ? [(car.p1[0] + car.q2[0]) / 2, (car.p1[1] + car.q2[1]) / 2]
      : [
          roadCoord(to[0]) - (car.dir[1] + car.next[1]) * LANE,
          roadCoord(to[1]) + (car.dir[0] + car.next[0]) * LANE,
        ];
    car.turnLength =
      Math.hypot(car.q1[0] - car.p1[0], car.q1[1] - car.p1[1]) +
      Math.hypot(car.q2[0] - car.q1[0], car.q2[1] - car.q1[1]);
  };

  const pose = (car) => {
    if (car.phase === 'road') {
      const t = car.s / (CELL - ROAD);
      car.bx = car.p0[0] + (car.p1[0] - car.p0[0]) * t;
      car.bz = car.p0[1] + (car.p1[1] - car.p0[1]) * t;
      car.bh = Math.atan2(car.dir[0], car.dir[1]);
    } else {
      const t = clamp(car.s / car.turnLength, 0, 1);
      const u = 1 - t;
      car.bx = u * u * car.p1[0] + 2 * u * t * car.q1[0] + t * t * car.q2[0];
      car.bz = u * u * car.p1[1] + 2 * u * t * car.q1[1] + t * t * car.q2[1];
      const tx = u * (car.q1[0] - car.p1[0]) + t * (car.q2[0] - car.q1[0]);
      const tz = u * (car.q1[1] - car.p1[1]) + t * (car.q2[1] - car.q1[1]);
      car.bh = Math.atan2(tx, tz);
    }
    car.x = car.bx + car.ox;
    car.z = car.bz + car.oz;
    car.heading = car.bh + car.spin;
  };

  // ---- Spawn cars, spaced out and away from the start --------------------
  const used = new Set();
  while (cars.length < 30) {
    const from = [Math.floor(rng() * (BLOCKS + 1)), Math.floor(rng() * (BLOCKS + 1))];
    const dir = pick(rng, DIRS);
    const to = [from[0] + dir[0], from[1] + dir[1]];
    if (to[0] < 0 || to[1] < 0 || to[0] > BLOCKS || to[1] > BLOCKS) continue;
    const key = `${from}|${dir}`;
    if (used.has(key)) continue;
    used.add(key);
    const kind = cars.length < 3 ? 'bus' : pick(rng, KINDS);
    const model = createTrafficModel(kind, kind === 'bus' ? 0xf5b82e : pick(rng, COLORS));
    scene.add(model.root);
    const car = {
      kind, model, from, dir, length: TRAFFIC_LENGTHS[kind], phase: 'road',
      s: range(rng, 4, 30), speed: 6, cruise: range(rng, 8.5, 12.5) * (kind === 'bus' ? 0.8 : 1),
      ox: 0, oz: 0, ovx: 0, ovz: 0, spin: 0, vspin: 0, stun: 0, waiting: 0, ghost: 0,
      near: false, wasHit: false, cooldown: 0, honk: 0, active: true,
    };
    buildPath(car);
    pose(car);
    cars.push(car);
  }

  // ---- Pedestrians walk a loop around their block ------------------------
  const walkers = [];
  const R = (CELL - ROAD) / 2 - 3.3;
  const shirts = [0xff6f61, 0x4fa8ff, 0x52c98b, 0xffcc45, 0xb782ff, 0xffffff, 0xff8fc1];
  for (let i = 0; i < 56; i++) {
    const mesh = createPedestrianModel(
      pick(rng, shirts), pick(rng, [0x33415c, 0x5c4a3d, 0x2b2d42, 0x4a6fa5]),
      pick(rng, [0xf3cdab, 0xd9a074, 0xa86f47, 0x6f4630]), pick(rng, [0x2b2017, 0x6b4226, 0xd9a441, 0x8c2f2f]),
    );
    scene.add(mesh);
    const bx = Math.floor(rng() * BLOCKS);
    const bz = Math.floor(rng() * BLOCKS);
    walkers.push({
      mesh, cx: roadCoord(bx) + CELL / 2, cz: roadCoord(bz) + CELL / 2,
      s: rng() * R * 8, dir: rng() < 0.5 ? 1 : -1, speed: range(rng, 1.2, 2.2),
      ox: 0, oz: 0, jump: 0, phase: rng() * TAU, x: 0, z: 0,
    });
  }

  const walkerPoint = (s) => {
    const side = 2 * R;
    const p = ((s % (4 * side)) + 4 * side) % (4 * side);
    if (p < side) return [-R + p, -R, 1, 0];
    if (p < 2 * side) return [R, -R + (p - side), 0, 1];
    if (p < 3 * side) return [R - (p - 2 * side), R, -1, 0];
    return [-R, R - (p - 3 * side), 0, -1];
  };

  const moveCar = (car, dt, players, onHonk) => {
    car.cooldown -= dt;
    car.honk -= dt;
    car.ghost -= dt;
    // Recover from being bumped
    if (car.ox || car.oz || car.spin || car.ovx || car.ovz) {
      car.ovx += (-car.ox * 5 - car.ovx * 3.5) * dt;
      car.ovz += (-car.oz * 5 - car.ovz * 3.5) * dt;
      car.ox += car.ovx * dt;
      car.oz += car.ovz * dt;
      car.vspin += (-car.spin * 9 - car.vspin * 4) * dt;
      car.spin += car.vspin * dt;
      if (Math.abs(car.ox) + Math.abs(car.oz) + Math.abs(car.ovx) + Math.abs(car.ovz) < 0.02 &&
          Math.abs(car.spin) < 0.005) {
        car.ox = car.oz = car.ovx = car.ovz = car.spin = car.vspin = 0;
      }
    }

    let target = car.phase === 'turn' ? car.cruise * 0.7 : car.cruise;
    let blockedByCar = false;
    if (car.stun > 0) {
      car.stun -= dt;
      target = 0;
    }

    // Red and amber lights
    const node = car.to;
    const signalled = node[0] > 0 && node[1] > 0 && node[0] < BLOCKS && node[1] < BLOCKS;
    if (car.phase === 'road' && signalled) {
      const stopAt = CELL - ROAD - 3 - car.length / 2;
      const distance = stopAt - car.s;
      if (distance > -0.8 && signal(time, car.dir[0] ? 'x' : 'z') !== 'green') {
        target = Math.min(target, distance < 0.3 ? 0 : distance * 1.2);
      }
    }

    // Anything ahead
    const fx = Math.sin(car.bh);
    const fz = Math.cos(car.bh);
    const look = (x, z, halfLength) => {
      const dx = x - car.x;
      const dz = z - car.z;
      const ahead = dx * fx + dz * fz;
      if (ahead <= 0 || ahead > 16) return Infinity;
      if (Math.abs(dx * fz - dz * fx) > 2.3) return Infinity;
      return ahead - car.length / 2 - halfLength;
    };
    if (car.ghost <= 0) {
      for (const other of cars) {
        if (other === car || !other.active) continue;
        const gap = look(other.x, other.z, other.length / 2);
        if (gap < 6) {
          target = Math.min(target, Math.max(0, (gap - 1.6) * 2));
          blockedByCar = target < 0.5;
        }
      }
    }
    for (const player of players) {
      const gap = look(player.x, player.z, player.vehicle.length / 2);
      if (gap < 7) {
        target = Math.min(target, Math.max(0, (gap - 1.8) * 2));
        if (target < 1 && car.honk <= 0) {
          car.honk = 5 + rng() * 4;
          onHonk(car);
        }
      }
    }
    // Break rare gridlocks
    car.waiting = blockedByCar ? car.waiting + dt : 0;
    if (car.waiting > 4) {
      car.ghost = 2.5;
      car.waiting = 0;
    }

    car.speed += clamp(target - car.speed, -22 * dt, 6 * dt);
    car.s += car.speed * dt;
    if (car.phase === 'road' && car.s >= CELL - ROAD) {
      car.s -= CELL - ROAD;
      car.phase = 'turn';
    } else if (car.phase === 'turn' && car.s >= car.turnLength) {
      car.s -= car.turnLength;
      car.phase = 'road';
      car.from = car.to;
      car.dir = car.next;
      buildPath(car);
    }
    pose(car);
    const { root, axles, spec } = car.model;
    root.position.set(car.x, 0, car.z);
    root.rotation.y = car.heading;
    for (const axle of axles) axle.rotation.x += (car.speed / spec.r) * dt;
  };

  return {
    cars,
    walkers,
    get time() {
      return time;
    },

    setDensity(count) {
      cars.forEach((car, i) => {
        car.active = i < count;
        car.model.root.visible = car.active;
      });
    },

    /** `player` and `camera` may each be one or a list (split screen). */
    update(dt, player, camera, onHonk) {
      time += dt;
      const players = Array.isArray(player) ? player : player ? [player] : [];
      const cameras = Array.isArray(camera) ? camera : [camera];
      const near = (x, z, range) => cameras.some((c) => Math.abs(x - c.position.x) < range && Math.abs(z - c.position.z) < range);
      lightMats.z.color.setHex(SIGNAL_COLORS[signal(time, 'z')]);
      lightMats.x.color.setHex(SIGNAL_COLORS[signal(time, 'x')]);
      for (const car of cars) {
        if (!car.active) continue;
        moveCar(car, dt, players, onHonk);
        car.model.root.visible = cameras.some((c) => Math.hypot(car.x - c.position.x, car.z - c.position.z) < 260);
      }
      for (const w of walkers) {
        w.s += w.speed * w.dir * dt;
        const [lx, lz, tx, tz] = walkerPoint(w.s);
        let x = w.cx + lx + w.ox;
        let z = w.cz + lz + w.oz;
        let dodged = false;
        for (const player of players) {
          const dx = x - player.x;
          const dz = z - player.z;
          const d = Math.hypot(dx, dz);
          if (d < 7 && player.speed > 4) {
            // Leap clear: pedestrians can never be run over
            const push = (7 - d) * damp(14, dt) * 1.4 + 6 * dt;
            w.ox += (dx / (d || 1)) * push;
            w.oz += (dz / (d || 1)) * push;
            if (w.jump <= 0) w.jump = 0.55;
            dodged = true;
          }
        }
        if (players.length && !dodged) {
          w.ox *= Math.exp(-0.8 * dt);
          w.oz *= Math.exp(-0.8 * dt);
        }
        x = w.cx + lx + w.ox;
        z = w.cz + lz + w.oz;
        w.x = x;
        w.z = z;
        w.jump -= dt;
        w.phase += w.speed * dt * 5;
        const hop = w.jump > 0 ? Math.sin((w.jump / 0.55) * Math.PI) * 1.1 : Math.abs(Math.sin(w.phase)) * 0.09;
        w.mesh.visible = near(x, z, 150);
        w.mesh.position.set(x, CURB_H + hop, z);
        w.mesh.rotation.set(0, Math.atan2(tx * w.dir, tz * w.dir), w.jump > 0 ? 0 : Math.sin(w.phase) * 0.05);
      }
    },

    /** Resolve the player against traffic. Returns impact info and near misses. */
    collide(player, dt) {
      if (player.air && player.height > 2.2) return { impact: null, nearMisses: 0 };
      let impact = null;
      let nearMisses = 0;
      const mine = player.circles();
      for (const car of cars) {
        if (!car.active) continue;
        if (Math.abs(car.x - player.x) > 14 || Math.abs(car.z - player.z) > 14) {
          car.near = car.wasHit = false;
          continue;
        }
        const r = car.kind === 'bus' ? 1.25 : 1.05;
        const reach = car.length / 2 - r;
        const fx = Math.sin(car.heading);
        const fz = Math.cos(car.heading);
        const n = car.kind === 'bus' ? 4 : 2;
        let gap = Infinity;
        let best = null;
        for (const a of mine) {
          for (let i = 0; i < n; i++) {
            const o = -reach + (2 * reach * i) / (n - 1);
            const bx = car.x + fx * o;
            const bz = car.z + fz * o;
            const d = Math.hypot(a.x - bx, a.z - bz);
            const g = d - a.r - r;
            if (g < gap) {
              gap = g;
              best = { nx: (a.x - bx) / (d || 1), nz: (a.z - bz) / (d || 1), x: (a.x + bx) / 2, z: (a.z + bz) / 2 };
            }
          }
        }
        if (gap < 0) {
          car.wasHit = true;
          const { nx, nz } = best;
          player.x += nx * -gap * 0.85;
          player.z += nz * -gap * 0.85;
          car.ox -= nx * -gap * 0.15;
          car.oz -= nz * -gap * 0.15;
          const cvx = fx * car.speed + car.ovx;
          const cvz = fz * car.speed + car.ovz;
          const closing = (player.vx - cvx) * nx + (player.vz - cvz) * nz;
          if (closing < 0) {
            const mass = car.kind === 'bus' ? 3.5 : 1.2;
            const mine2 = player.vehicle.length / 4.2;
            const j = (-closing * 1.25) / (1 / mine2 + 1 / mass);
            player.vx += (nx * j) / mine2;
            player.vz += (nz * j) / mine2;
            car.ovx -= (nx * j) / mass;
            car.ovz -= (nz * j) / mass;
            car.vspin += clamp(wrapAngle(Math.atan2(nx, nz) - car.heading), -1, 1) * Math.min(3, -closing * 0.15);
            if (-closing > 3) {
              car.stun = 1.4;
              car.speed *= 0.3;
              if (!impact || -closing > impact.speed) impact = { speed: -closing, x: best.x, z: best.z };
            }
          }
        } else if (gap < 1.5 && player.speed > 12) {
          car.near = true;
        } else if (gap > 2.5) {
          if (car.near && !car.wasHit && car.cooldown <= 0) {
            nearMisses++;
            car.cooldown = 4;
          }
          car.near = car.wasHit = false;
        }
      }
      return { impact, nearMisses };
    },

    /** Move any car sitting on top of a point (used when a shift starts). */
    clearAround(x, z, radius) {
      for (const car of cars) {
        let guard = 0;
        while (Math.hypot(car.x - x, car.z - z) < radius && guard++ < 20) {
          car.from = [Math.floor(rng() * BLOCKS), Math.floor(rng() * 3)];
          car.dir = [1, 0];
          car.phase = 'road';
          car.s = rng() * 30;
          buildPath(car);
          pose(car);
        }
        car.ox = car.oz = car.ovx = car.ovz = car.spin = car.vspin = car.stun = 0;
      }
    },

    limit: HALF,
  };
}
