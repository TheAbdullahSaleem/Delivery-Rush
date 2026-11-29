// Arcade vehicle physics for the player.
import { CITY_MAP, CELL, ROAD, HALF, CURB_H, WORLD_EDGE, BLOCKS, roadCoord } from './config.js';
import { createVehicleModel, disposeVehicleModel } from './models.js';
import { clamp, damp, wrapAngle } from './util.js';

export function surfaceHeight(x, z) {
  const bx = Math.floor((x + HALF) / CELL);
  const bz = Math.floor((z + HALF) / CELL);
  if (bx < 0 || bz < 0 || bx >= BLOCKS || bz >= BLOCKS) {
    return Math.max(Math.abs(x), Math.abs(z)) > HALF + ROAD / 2 ? 0.12 : 0;
  }
  const lx = x + HALF - bx * CELL;
  const lz = z + HALF - bz * CELL;
  const inside = lx > ROAD / 2 && lx < CELL - ROAD / 2 && lz > ROAD / 2 && lz < CELL - ROAD / 2;
  return inside ? CURB_H : 0;
}

export function isOnGrass(x, z) {
  if (surfaceHeight(x, z) === 0) return false;
  const bx = Math.floor((x + HALF) / CELL);
  const bz = Math.floor((z + HALF) / CELL);
  const t = CITY_MAP[bz]?.[bx];
  return t === 'P' || t === 'R';
}

export class Player {
  constructor(scene, colliders) {
    this.scene = scene;
    this.colliders = colliders;
    this.model = null;
    this.stats = null;
    this.vehicle = null;
    this.x = 0;
    this.z = 0;
    this.y = 0;
    this.heading = 0;
    this.vx = 0;
    this.vz = 0;
    this.yawRate = 0;
    this.boost = 1;
    this.roll = 0;
    this.pitch = 0;
    this.bump = 0;
    this.bumpVel = 0;
    this.steerVisual = 0;
    this.forwardSpeed = 0;
    this.lateralSpeed = 0;
    this.boosting = false;
    this.drifting = false;
    this.braking = false;
  }

  setVehicle(vehicle, stats, color) {
    if (this.model) {
      this.scene.remove(this.model.root);
      disposeVehicleModel(this.model);
    }
    this.vehicle = vehicle;
    this.stats = stats;
    this.model = createVehicleModel(vehicle.id, color);
    this.scene.add(this.model.root);
    this.syncModel(0);
  }

  place(x, z, heading) {
    Object.assign(this, { x, z, heading, vx: 0, vz: 0, yawRate: 0, roll: 0, pitch: 0, bump: 0, bumpVel: 0 });
    this.forwardSpeed = this.lateralSpeed = this.steerVisual = 0;
    this.boosting = this.drifting = this.braking = false;
    this.y = surfaceHeight(x, z);
    this.syncModel(0);
  }

  get speed() {
    return Math.hypot(this.vx, this.vz);
  }

  get radius() {
    return this.vehicle.width / 2;
  }

  /** Collision circles along the length of the body. */
  circles() {
    const r = this.vehicle.width / 2;
    const reach = Math.max(0, this.vehicle.length / 2 - r);
    const fx = Math.sin(this.heading);
    const fz = Math.cos(this.heading);
    const out = [];
    const n = reach > 1.4 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const o = -reach + (2 * reach * i) / (n - 1);
      out.push({ x: this.x + fx * o, z: this.z + fz * o, o, r });
    }
    return out;
  }

  /** Advance one fixed step. Returns the hardest impact speed this step. */
  step(dt, input) {
    const s = this.stats;
    const fx = Math.sin(this.heading);
    const fz = Math.cos(this.heading);
    const rx = -fz;
    const rz = fx;
    let vf = this.vx * fx + this.vz * fz;
    let vr = this.vx * rx + this.vz * rz;

    const grass = isOnGrass(this.x, this.z);
    this.boosting = input.boost && this.boost > 0.02 && vf > -1;
    const topSpeed = s.speed * (this.boosting ? 1.38 : 1) * (grass ? 0.82 : 1);

    this.braking = false;
    if (input.throttle) {
      if (vf < -0.5) {
        vf += 32 * dt;
        this.braking = true;
      } else if (vf < topSpeed) {
        vf += s.accel * (1 - 0.65 * clamp(vf / topSpeed, 0, 1) ** 2) * dt;
      }
    }
    if (input.brake) {
      if (vf > 0.6) {
        vf -= 30 * dt;
        this.braking = true;
      } else if (vf > -10) {
        vf -= s.accel * 0.65 * dt;
      }
    }
    if (this.boosting) {
      if (vf < topSpeed) vf += 20 * dt;
      this.boost = Math.max(0, this.boost - dt / s.boostTime);
    } else {
      this.boost = Math.min(1, this.boost + s.boostRegen * dt);
    }
    if (vf > topSpeed) vf -= (vf - topSpeed) * damp(1.6, dt);
    if (!input.throttle && !input.brake) {
      vf *= Math.exp(-0.45 * dt);
      if (Math.abs(vf) < 2) vf -= clamp(vf, -3 * dt, 3 * dt);
    }

    // Grip removes sideways velocity; the handbrake lets the rear slide
    const grip = input.handbrake ? 1.7 : s.grip * (grass ? 0.75 : 1);
    const before = Math.abs(vr);
    vr *= Math.exp(-grip * dt);
    if (!input.handbrake) {
      // Feed part of the cancelled slide back into forward motion so corners keep pace
      vf += Math.sign(vf) * (before - Math.abs(vr)) * 0.35;
    } else {
      vf *= Math.exp(-0.5 * dt);
    }

    const speedFactor = clamp(Math.abs(vf) / 8, 0, 1);
    const highSpeed = 1 - 0.32 * clamp(Math.abs(vf) / s.speed, 0, 1);
    const target = -input.steer * s.turn * speedFactor * highSpeed * Math.sign(vf || 1) *
      (input.handbrake ? 1.45 : 1);
    this.yawRate += (target - this.yawRate) * damp(input.handbrake ? 7 : 12, dt);
    this.heading = wrapAngle(this.heading + this.yawRate * dt);

    this.vx = fx * vf + rx * vr;
    this.vz = fz * vf + rz * vr;
    this.x += this.vx * dt;
    this.z += this.vz * dt;

    const nf = this.vx * Math.sin(this.heading) + this.vz * Math.cos(this.heading);
    const nr = -this.vx * Math.cos(this.heading) + this.vz * Math.sin(this.heading);
    this.forwardSpeed = nf;
    this.lateralSpeed = nr;
    this.drifting = Math.abs(nr) > 3.2 && Math.abs(nf) > 6;
    if (this.drifting) this.boost = Math.min(1, this.boost + 0.16 * dt);

    return this.collide();
  }

  collide() {
    let impact = 0;
    let hit = null;
    for (let pass = 0; pass < 2; pass++) {
      for (const c of this.circles()) {
        for (const item of this.colliders.query(c.x, c.z, c.r)) {
          let nx;
          let nz;
          let depth;
          if (item.box) {
            const px = clamp(c.x, item.minX, item.maxX);
            const pz = clamp(c.z, item.minZ, item.maxZ);
            const dx = c.x - px;
            const dz = c.z - pz;
            const d2 = dx * dx + dz * dz;
            if (d2 >= c.r * c.r) continue;
            if (d2 > 1e-8) {
              const d = Math.sqrt(d2);
              nx = dx / d;
              nz = dz / d;
              depth = c.r - d;
            } else {
              // Centre is inside the box: leave through the nearest face
              const options = [
                [c.x - item.minX, -1, 0], [item.maxX - c.x, 1, 0],
                [c.z - item.minZ, 0, -1], [item.maxZ - c.z, 0, 1],
              ].sort((a, b) => a[0] - b[0]);
              [depth, nx, nz] = options[0];
              depth += c.r;
            }
          } else {
            const dx = c.x - item.x;
            const dz = c.z - item.z;
            const reach = c.r + item.r;
            const d2 = dx * dx + dz * dz;
            if (d2 >= reach * reach) continue;
            const d = Math.sqrt(d2) || 1e-4;
            nx = dx / d;
            nz = dz / d;
            depth = reach - d;
          }
          const v = this.push(c, nx, nz, depth);
          if (v > impact) {
            impact = v;
            hit = { x: c.x - nx * c.r, z: c.z - nz * c.r };
          }
        }
        // Sea wall
        const edge = WORLD_EDGE - c.r;
        for (const [value, nx, nz] of [[c.x, -1, 0], [-c.x, 1, 0], [c.z, 0, -1], [-c.z, 0, 1]]) {
          if (value <= edge) continue;
          const v = this.push(c, nx, nz, value - edge);
          if (v > impact) {
            impact = v;
            hit = { x: c.x - nx * c.r, z: c.z - nz * c.r };
          }
        }
      }
    }
    return impact ? { speed: impact, ...hit } : null;
  }

  push(circle, nx, nz, depth) {
    this.x += nx * depth;
    this.z += nz * depth;
    circle.x += nx * depth;
    circle.z += nz * depth;
    const vn = this.vx * nx + this.vz * nz;
    if (vn >= 0) return 0;
    const bounce = vn < -8 ? 0.35 : 0.05;
    this.vx -= (1 + bounce) * vn * nx;
    this.vz -= (1 + bounce) * vn * nz;
    // Glancing hits scrub a little speed and nudge the nose away
    this.vx *= 0.992;
    this.vz *= 0.992;
    const fx = Math.sin(this.heading);
    const fz = Math.cos(this.heading);
    this.heading += clamp((fz * nx - fx * nz) * circle.o * -vn * 0.004, -0.05, 0.05);
    return -vn;
  }

  syncModel(dt) {
    const m = this.model;
    if (!m) return;
    const ground = surfaceHeight(this.x, this.z);
    if (dt) {
      if (Math.abs(ground - this.y) > 0.05 && this.speed > 6) this.bumpVel += 0.9;
      this.y += (ground - this.y) * damp(25, dt);
      this.bumpVel += (-this.bump * 180 - this.bumpVel * 12) * dt;
      this.bump = clamp(this.bump + this.bumpVel * dt, -0.2, 0.25);
      const accel = (this.forwardSpeed - (this.lastForward ?? this.forwardSpeed)) / dt;
      this.lastForward = this.forwardSpeed;
      const scooter = this.vehicle.id === 'scooter';
      const lean = scooter ? 0.42 : -0.075;
      const turnForce = clamp((this.yawRate * this.forwardSpeed) / 50, -1, 1);
      this.roll += (turnForce * lean - this.roll) * damp(8, dt);
      this.pitch += (clamp(-accel * 0.0022, -0.07, 0.07) - this.pitch) * damp(7, dt);
    } else {
      this.y = ground;
      this.lastForward = this.forwardSpeed;
    }
    m.root.position.set(this.x, this.y, this.z);
    m.root.rotation.y = this.heading;
    m.body.position.y = this.bump * 0.5;
    m.body.rotation.set(this.pitch, 0, this.roll);
  }

  updateVisuals(dt, steer) {
    const m = this.model;
    this.steerVisual += (-steer * 0.5 - this.steerVisual) * damp(12, dt);
    const spin = (this.forwardSpeed / m.spec.r) * dt;
    for (const w of m.wheels) {
      w.mesh.rotation.x += spin;
      w.pivot.rotation.y = w.front ? this.steerVisual : 0;
      w.pivot.rotation.z = this.vehicle.id === 'scooter' ? this.roll : 0;
    }
    m.tailMat.color.setHex(this.braking ? 0xff3b30 : 0x991b22);
    this.syncModel(dt);
  }

  setParcels(count) {
    this.model.parcels.forEach((p, i) => (p.visible = i < count));
  }

  /** Move to the nearest road, facing along it. */
  unstick() {
    const nearest = (v) => roadCoord(clamp(Math.round((v + HALF) / CELL), 0, BLOCKS));
    const cx = nearest(this.x);
    const cz = nearest(this.z);
    const limit = HALF;
    if (Math.abs(this.x - cx) < Math.abs(this.z - cz)) {
      const north = Math.cos(this.heading) >= 0;
      this.place(cx + (north ? -3.4 : 3.4), clamp(this.z, -limit, limit), north ? 0 : Math.PI);
    } else {
      const east = Math.sin(this.heading) >= 0;
      this.place(clamp(this.x, -limit, limit), cz + (east ? 3.4 : -3.4), east ? Math.PI / 2 : -Math.PI / 2);
    }
  }
}
