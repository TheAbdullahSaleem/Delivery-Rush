// Chase, high and top-down driving cameras plus the menu and garage shots.
import * as THREE from 'three';
import { clamp, damp, lerp, wrapAngle } from './util.js';

const MODES = [
  { distance: 10.5, height: 5.4, look: 1.6, ahead: 3.5 },
  { distance: 15, height: 11, look: 1, ahead: 5 },
  { distance: 9, height: 42, look: 0, ahead: 7 },
];

export function createCameraRig(colliders) {
  const camera = new THREE.PerspectiveCamera(60, 1, 0.5, 1600);
  const position = new THREE.Vector3(0, 60, 120);
  const look = new THREE.Vector3();
  const wantPos = new THREE.Vector3();
  const wantLook = new THREE.Vector3();
  let heading = 0;
  let shake = 0;
  let fov = 60;
  let pull = 1;
  let offsetKey = '';

  const portraitBoost = () => (camera.aspect < 1 ? (1 - camera.aspect) * 26 : 0);

  const setOffset = (x, y) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const key = `${x},${y},${w},${h}`;
    if (key === offsetKey) return;
    offsetKey = key;
    if (x || y) camera.setViewOffset(w, h, x * w, y * h, w, h);
    else camera.clearViewOffset();
  };

  /** How far toward the ideal spot the camera can go before a building blocks it. */
  const clearance = (px, pz, tx, tz, height) => {
    for (let i = 3; i <= 10; i++) {
      const t = i / 10;
      const x = lerp(px, tx, t);
      const z = lerp(pz, tz, t);
      const y = lerp(1.5, height, t);
      for (const c of colliders.query(x, z, 0.6)) {
        if (c.box && c.h > y && x > c.minX - 0.5 && x < c.maxX + 0.5 && z > c.minZ - 0.5 && z < c.maxZ + 0.5) {
          return Math.max(0.3, (i - 1) / 10);
        }
      }
    }
    return 1;
  };

  const apply = (dt) => {
    camera.position.copy(position);
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      camera.position.z += (Math.random() - 0.5) * shake;
      shake *= Math.exp(-7 * dt);
    }
    camera.lookAt(look);
    const target = fov + portraitBoost();
    if (Math.abs(camera.fov - target) > 0.05) {
      camera.fov = target;
      camera.updateProjectionMatrix();
    }
  };

  return {
    camera,

    get heading() {
      return heading;
    },

    addShake(amount) {
      shake = Math.min(1.4, shake + amount);
    },

    snap(player, mode) {
      heading = player.heading;
      pull = 1;
      this.follow(1, player, mode, true);
    },

    follow(dt, player, mode, instant = false) {
      setOffset(0, 0);
      const m = MODES[mode];
      const speed = player.speed;
      // Ease toward the direction of travel so drifts stay readable
      let target = player.heading;
      if (player.forwardSpeed > 6) {
        target += wrapAngle(Math.atan2(player.vx, player.vz) - player.heading) * 0.35;
      }
      heading = wrapAngle(heading + wrapAngle(target - heading) * (instant ? 1 : damp(mode === 2 ? 3 : 5, dt)));
      const fx = Math.sin(heading);
      const fz = Math.cos(heading);
      const size = Math.max(0, player.vehicle.length - 4) * 1.1;
      const distance = m.distance + size + speed * 0.045;
      const height = m.height + size * 0.6;
      let tx = player.x - fx * distance;
      let tz = player.z - fz * distance;
      const free = mode === 2 ? 1 : clearance(player.x, player.z, tx, tz, height);
      pull = instant ? free : pull + (free - pull) * damp(free < pull ? 14 : 2.5, dt);
      tx = lerp(player.x, tx, pull);
      tz = lerp(player.z, tz, pull);
      // Rise as the camera is pushed in, so the car stays in view
      wantPos.set(tx, height + (1 - pull) * 3.5 + player.y, tz);
      wantLook.set(player.x + fx * m.ahead, m.look + player.y, player.z + fz * m.ahead);
      const k = instant ? 1 : damp(11, dt);
      position.lerp(wantPos, k);
      look.lerp(wantLook, instant ? 1 : damp(18, dt));
      const wantFov = (mode === 2 ? 52 : 60) + clamp(speed / 40, 0, 1.2) * 11 + (player.boosting ? 6 : 0);
      fov = instant ? wantFov : fov + (wantFov - fov) * damp(5, dt);
      apply(dt);
    },

    menu(dt, time) {
      setOffset(window.innerWidth > window.innerHeight ? -0.12 : 0, 0);
      const a = time * 0.045 + 0.6;
      wantPos.set(Math.sin(a) * 112, 48 + Math.sin(time * 0.09) * 9, Math.cos(a) * 112);
      position.lerp(wantPos, damp(2, dt));
      look.lerp(wantLook.set(0, 4, 0), damp(3, dt));
      fov += (52 - fov) * damp(4, dt);
      shake = 0;
      apply(dt);
    },

    garage(dt, time, player) {
      const portrait = window.innerWidth <= 700 && window.innerHeight > window.innerWidth;
      const panel = Math.min(400, window.innerWidth * 0.46) / window.innerWidth;
      setOffset(portrait ? 0 : panel / 2, portrait ? 0.3 : 0);
      // Sweep across the front of the car, clear of the depot wall behind it
      const a = player.heading + Math.sin(time * 0.25) * 1.15;
      const distance = 5.5 + player.vehicle.length * 1.15 + (portrait ? 3 : 0);
      wantPos.set(player.x + Math.sin(a) * distance, 3.6 + player.vehicle.length * 0.2, player.z + Math.cos(a) * distance);
      position.lerp(wantPos, damp(4, dt));
      look.lerp(wantLook.set(player.x, 1.2, player.z), damp(5, dt));
      fov += (46 - fov) * damp(5, dt);
      shake = 0;
      apply(dt);
    },

    resize() {
      offsetKey = '';
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    },
  };
}
