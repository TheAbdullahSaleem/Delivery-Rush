// Jump ramps in the parks and the plaza: open ground, away from traffic lanes.
import * as THREE from 'three';
import { CITY_MAP, CELL, CURB_H, roadCoord } from './config.js';
import { GeoBuilder } from './geo.js';

const LENGTH = 7.5;
const HEIGHT = 2;
const WIDTH = 4.6;
const ramps = [];

/**
 * The ramp under (x, z), if any: its surface height, how far up it the point
 * is (0 at the low edge, 1 at the lip) and its slope and direction.
 */
export function rampAt(x, z) {
  for (const r of ramps) {
    const dx = x - r.x;
    const dz = z - r.z;
    const along = dx * r.dx + dz * r.dz;
    if (along < 0 || along > LENGTH) continue;
    if (Math.abs(dz * r.dx - dx * r.dz) > WIDTH / 2) continue;
    const t = along / LENGTH;
    return { h: CURB_H + HEIGHT * t, t, slope: HEIGHT / LENGTH, dx: r.dx, dz: r.dz };
  }
  return null;
}

/** Low edge at (x, z), rising toward (dx, dz). */
function spots() {
  const list = [];
  CITY_MAP.forEach((row, bz) => [...row].forEach((type, bx) => {
    const cx = roadCoord(bx) + CELL / 2;
    const cz = roadCoord(bz) + CELL / 2;
    if (type === 'P') {
      // Along both footpaths, launching toward the middle of the park
      list.push([cx - 15.5, cz, 1, 0], [cx, cz - 15.5, 0, 1]);
    } else if (type === 'Z') {
      // Either side of the fountain, clear of the benches and umbrellas
      list.push([cx - 17.5, cz + 9.5, 1, 0], [cx + 17.5, cz - 9.5, -1, 0]);
    }
  }));
  return list;
}

export function buildRamps(scene, city) {
  const b = new GeoBuilder();
  const hyp = Math.hypot(LENGTH, HEIGHT);
  const tilt = -Math.atan2(HEIGHT, LENGTH);
  for (const [x, z, dx, dz] of spots()) {
    ramps.push({ x, z, dx, dz });
    b.base = new THREE.Matrix4().makeRotationY(Math.atan2(dx, dz)).setPosition(x, CURB_H, z);
    // Deck, hazard stripes, back panel and posts
    b.box(0, HEIGHT / 2 - 0.08, LENGTH / 2, WIDTH, 0.22, hyp, 0xffc531, 0, tilt);
    for (const t of [0.2, 0.45, 0.7, 0.92]) {
      b.box(0, HEIGHT * t + 0.05, LENGTH * t, WIDTH * 0.92, 0.04, 0.34, 0x1d2733, 0, tilt);
    }
    b.box(0, HEIGHT / 2 - 0.1, LENGTH - 0.12, WIDTH, HEIGHT - 0.1, 0.18, 0x3b4a5e);
    for (const side of [-1, 1]) {
      b.box(side * (WIDTH / 2 - 0.15), HEIGHT / 4, LENGTH * 0.5, 0.25, HEIGHT / 2, 0.25, 0x3b4a5e);
      b.box(side * (WIDTH / 2 + 0.05), HEIGHT * 0.45, LENGTH * 0.55, 0.12, 0.12, hyp * 0.9, 0xe8e2d6, 0, tilt);
    }
    b.base = null;
    // Shows on the mini-map
    const midX = x + dx * LENGTH / 2;
    const midZ = z + dz * LENGTH / 2;
    city.footprints.push({
      x: midX, z: midZ, w: dx ? LENGTH : WIDTH, d: dx ? WIDTH : LENGTH, color: 0xffc531,
    });
  }
  const mesh = b.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { cast: true, receive: true });
  mesh.matrixAutoUpdate = false;
  scene.add(mesh);
  return { list: ramps, mesh };
}
