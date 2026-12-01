// Procedurally builds the island city: roads, districts, props, colliders,
// delivery addresses and the collectible star locations.
import * as THREE from 'three';
import {
  BLOCKS, CELL, ROAD, HALF, SIDEWALK, CURB_H, CITY_MAP, WORLD_EDGE, TOKEN_COUNT, roadCoord,
} from './config.js';
import { GeoBuilder } from './geo.js';
import { mulberry32, pick, range, TAU } from './util.js';

const BH = (CELL - ROAD) / 2; // half width of a block
const LOT_Y = CURB_H + 0.012;

const C = {
  asphalt: 0x4a4f63, line: 0xf4f1e6, yellow: 0xffc93c, sidewalk: 0xd9d4cc, curb: 0xb9b2a8,
  grass: 0x7cc65a, grassDark: 0x63ad49, path: 0xe9d3a5, paving: 0xe8c9a6, concrete: 0xbfc3cc,
  sand: 0xf2d999, water: 0x35b4d8, trunk: 0x8a5a3b, pole: 0x4b5166, white: 0xfbfaf5,
  glass: 0x3e6f9e, door: 0x5a3b33, wood: 0xc08a54,
};

const TOWER_COLORS = [0x8fb8de, 0xf2b5a0, 0xa8d5ba, 0xf6d186, 0xc3b1e1, 0x9fd3d6, 0xe8e2d6, 0xf09e8c];
const SHOP_COLORS = [0xff8a65, 0xffd166, 0x7bdcb5, 0x82b1ff, 0xf48fb1, 0xb39ddb, 0xfff1d0, 0x80cbc4];
const AWNINGS = [0xe53950, 0x1e88e5, 0x2e9e5b, 0xf57c00, 0x8e44ad, 0x00897b];
const HOUSE_COLORS = [0xfff3e0, 0xffd7c2, 0xcfe8ff, 0xd9f2d0, 0xffefa8, 0xe9d8fd];
const ROOFS = [0xc75146, 0x8a4f7d, 0x3d6f8e, 0x5b6b57, 0xb5652f];
const LEAVES = [0x58a944, 0x6fbf4a, 0x3f9455, 0x8cc63f, 0xff9e6d];

const SHOP_NAMES = [
  'Bean Machine', 'Pixel Pizza', 'Noodle Nest', 'Book Burrow', 'Petal Pushers', 'Sushi Sprint',
  'Toy Rocket', 'Daily Crumb', 'Vinyl Vault', 'Gadget Garage', 'Taco Orbit', 'Scoop City',
  'Fresh Basket', 'Paws & Co', 'Thread Theory', 'Burger Bloom', 'Clockwork Cafe', 'Kite Shop',
  'Sunny Pharmacy', 'Donut Den', 'Paint Parlour', 'Cycle Works', 'Cheese Wheel', 'Mango Juice Bar',
];
const TOWER_NAMES = [
  'Apex Tower', 'Meridian Plaza', 'Orchid Offices', 'Summit House', 'Lumen Building', 'Harbor Exchange',
  'Cobalt Center', 'Atlas Suites', 'Nimbus Tower', 'Quartz Court', 'Beacon Hall', 'Vertex Labs',
  'Juniper Heights', 'Solstice One', 'Keystone Bank', 'Halcyon Hotel',
];
const STREETS = ['Maple Lane', 'Willow Way', 'Clover Close', 'Birch Avenue', 'Poppy Row', 'Cedar Walk'];

// Each side of a block: outward rotation and mapping from (along, depth) to world offsets.
const SIDES = [
  { ry: Math.PI, at: (u, v) => [u, -BH + v], out: [0, -1] },
  { ry: Math.PI / 2, at: (u, v) => [BH - v, u], out: [1, 0] },
  { ry: 0, at: (u, v) => [-u, BH - v], out: [0, 1] },
  { ry: -Math.PI / 2, at: (u, v) => [-BH + v, -u], out: [-1, 0] },
];

function makeSignAtlas() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  const rows = 12;
  const draw = () => {
    SHOP_NAMES.forEach((name, i) => {
      const x = (i % 2) * 512;
      const y = Math.floor(i / 2) * (1024 / rows);
      const h = 1024 / rows;
      const bg = ['#23284a', '#8f2346', '#0f6b62', '#5b2a86', '#b4531a', '#1d4f8c'][i % 6];
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, 512, h);
      ctx.strokeStyle = '#ffe9a8';
      ctx.lineWidth = 5;
      ctx.strokeRect(x + 7, y + 7, 498, h - 14);
      ctx.fillStyle = '#fffaf0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '50px "Lilita One", "Trebuchet MS", sans-serif';
      ctx.fillText(name.toUpperCase(), x + 256, y + h / 2 + 3, 470);
    });
  };
  draw();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  // Redraw once the web font has arrived.
  document.fonts?.load('50px "Lilita One"').then(() => {
    draw();
    texture.needsUpdate = true;
  }, () => {});
  return { texture, rows };
}

export function radialTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

/** Spatial hash of static colliders (axis-aligned boxes and circles). */
class Colliders {
  constructor(size = 20) {
    this.size = size;
    this.cells = new Map();
    this.stamp = 0;
    this.result = [];
  }

  insert(item, minX, maxX, minZ, maxZ) {
    const s = this.size;
    for (let i = Math.floor(minX / s); i <= Math.floor(maxX / s); i++) {
      for (let j = Math.floor(minZ / s); j <= Math.floor(maxZ / s); j++) {
        const k = i * 1000 + j;
        if (!this.cells.has(k)) this.cells.set(k, []);
        this.cells.get(k).push(item);
      }
    }
  }

  box(x, z, w, d, h = 10) {
    const item = { box: true, minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, h };
    this.insert(item, item.minX, item.maxX, item.minZ, item.maxZ);
  }

  circle(x, z, r, h) {
    this.insert({ box: false, x, z, r, h }, x - r, x + r, z - r, z + r);
  }

  /** Returns a shared array of colliders near (x, z); consume before the next call. */
  query(x, z, r) {
    const s = this.size;
    const out = this.result;
    out.length = 0;
    const stamp = ++this.stamp;
    for (let i = Math.floor((x - r) / s); i <= Math.floor((x + r) / s); i++) {
      for (let j = Math.floor((z - r) / s); j <= Math.floor((z + r) / s); j++) {
        const list = this.cells.get(i * 1000 + j);
        if (!list) continue;
        for (const item of list) {
          if (item.stamp !== stamp) {
            item.stamp = stamp;
            out.push(item);
          }
        }
      }
    }
    return out;
  }

  blocked(x, z, r) {
    return this.query(x, z, r).some((c) => {
      if (!c.box) return Math.hypot(x - c.x, z - c.z) < r + c.r;
      const dx = x - Math.max(c.minX, Math.min(x, c.maxX));
      const dz = z - Math.max(c.minZ, Math.min(z, c.maxZ));
      return dx * dx + dz * dz < r * r;
    });
  }
}

export function buildCity(scene) {
  const rng = mulberry32(20240517);
  const colliders = new Colliders();
  const footprints = []; // for the minimap
  const greens = [];
  const addresses = [];
  const tokenCandidates = [];
  const knockables = [];

  const materials = {
    solid: new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }),
    ground: new THREE.MeshLambertMaterial({ vertexColors: true }),
    glass: new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 90, specular: 0x8899bb }),
    lit: new THREE.MeshBasicMaterial({ color: 0x4c7fae }),
    lamp: new THREE.MeshBasicMaterial({ color: 0xfff6d5 }),
  };

  // Static geometry is split into a 3x3 grid of chunks for frustum culling.
  const chunks = Array.from({ length: 9 }, () => ({
    solid: new GeoBuilder(), glass: new GeoBuilder(), lit: new GeoBuilder(),
  }));
  const chunkAt = (x, z) => {
    const i = Math.min(2, Math.max(0, Math.floor(((x + HALF) / (2 * HALF)) * 3)));
    const j = Math.min(2, Math.max(0, Math.floor(((z + HALF) / (2 * HALF)) * 3)));
    return chunks[j * 3 + i];
  };
  const ground = new GeoBuilder();
  const marks = new GeoBuilder();
  const lampHeads = new GeoBuilder();
  const lampSpots = [];

  // ---- Sign atlas -------------------------------------------------------
  const atlas = makeSignAtlas();
  const signPos = [];
  const signUv = [];
  const addSign = (matrix, name, y, w, h, z) => {
    const i = SHOP_NAMES.indexOf(name);
    const u0 = (i % 2) * 0.5;
    const v1 = 1 - Math.floor(i / 2) / atlas.rows;
    const v0 = v1 - 1 / atlas.rows;
    const corners = [
      [-w / 2, y - h / 2, u0, v0], [w / 2, y - h / 2, u0 + 0.5, v0], [w / 2, y + h / 2, u0 + 0.5, v1],
      [-w / 2, y - h / 2, u0, v0], [w / 2, y + h / 2, u0 + 0.5, v1], [-w / 2, y + h / 2, u0, v1],
    ];
    const p = new THREE.Vector3();
    for (const [x, cy, u, v] of corners) {
      p.set(x, cy, z).applyMatrix4(matrix);
      signPos.push(p.x, p.y, p.z);
      signUv.push(u, v);
    }
  };

  // ---- Small reusable props --------------------------------------------
  const tree = (x, z, scale = 1, solid = true) => {
    const b = chunkAt(x, z).solid;
    const color = pick(rng, LEAVES);
    b.cyl(x, 1.1 * scale, z, 0.22 * scale, 0.32 * scale, 2.2 * scale, C.trunk, 6);
    if (rng() < 0.35) {
      b.cyl(x, 2.8 * scale, z, 0.05, 1.7 * scale, 2.2 * scale, color, 7);
      b.cyl(x, 3.9 * scale, z, 0.05, 1.3 * scale, 1.9 * scale, color, 7);
    } else {
      b.ball(x, 3.1 * scale, z, 1.65 * scale, color, 0.9);
      b.ball(x + 0.6 * scale, 3.9 * scale, z - 0.3 * scale, 1.05 * scale, color);
    }
    if (solid) colliders.circle(x, z, 0.42 * scale);
  };

  const palm = (x, z) => {
    const b = chunkAt(x, z).solid;
    const lean = range(rng, -0.15, 0.15);
    b.cyl(x, 2.4, z, 0.18, 0.3, 4.8, C.wood, 6, 0, 0, lean);
    const tx = x - Math.sin(lean) * 2.4;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      b.box(tx + Math.cos(a) * 1.1, 4.75, z + Math.sin(a) * 1.1, 2.3, 0.1, 0.6, 0x3fa85a, -a, 0, -0.28);
    }
  };

  const bush = (x, z, r = 0.7) => chunkAt(x, z).solid.ball(x, r * 0.6, z, r, pick(rng, LEAVES), 0.75);

  const bench = (x, z, ry) => {
    const b = chunkAt(x, z).solid;
    b.box(x, 0.65, z, 2, 0.12, 0.6, C.wood, ry);
    b.box(x - Math.sin(ry) * 0.3, 1.05, z - Math.cos(ry) * 0.3, 2, 0.5, 0.1, C.wood, ry);
    b.box(x, 0.4, z, 1.8, 0.4, 0.1, C.pole, ry);
    colliders.circle(x, z, 0.7);
  };

  const umbrella = (x, z, color) => {
    const b = chunkAt(x, z).solid;
    b.cyl(x, 1.3, z, 0.06, 0.06, 2.6, C.white, 5);
    b.cyl(x, 2.75, z, 0.05, 1.7, 0.7, color, 8);
    b.cyl(x, 0.85, z, 0.75, 0.75, 0.1, C.white, 8);
    colliders.circle(x, z, 0.5);
  };

  const knock = (type, x, z, y = CURB_H) => knockables.push({ type, x, z, y });

  const lamp = (x, z, dx, dz) => {
    const b = chunkAt(x, z).solid;
    b.cyl(x, 2.9, z, 0.1, 0.16, 5.8, C.pole, 6);
    const hx = x + dx * 1.2;
    const hz = z + dz * 1.2;
    b.box(x + dx * 0.6, 5.75, z + dz * 0.6, dx ? 1.3 : 0.12, 0.12, dz ? 1.3 : 0.12, C.pole);
    b.box(hx, 5.66, hz, 0.7, 0.22, 0.7, C.pole);
    lampHeads.box(hx, 5.52, hz, 0.52, 0.12, 0.52, 0xffffff);
    lampSpots.push([hx, hz]);
    colliders.circle(x, z, 0.22);
  };

  // ---- Buildings ---------------------------------------------------------
  const windows = (chunk, x, z, w, d, y0, floors, floorH, perW = 2.6) => {
    const faces = [
      [0, d / 2 + 0.03, w, 0], [0, -d / 2 - 0.03, w, Math.PI],
      [w / 2 + 0.03, 0, d, Math.PI / 2], [-w / 2 - 0.03, 0, d, -Math.PI / 2],
    ];
    for (const [ox, oz, width, ry] of faces) {
      const n = Math.max(1, Math.floor(width / perW));
      const step = width / n;
      for (let f = 0; f < floors; f++) {
        for (let i = 0; i < n; i++) {
          const along = -width / 2 + step * (i + 0.5);
          const qx = x + ox + Math.cos(ry) * along;
          const qz = z + oz - Math.sin(ry) * along;
          const target = rng() < 0.42 ? chunk.lit : chunk.glass;
          target.quad(qx, y0 + f * floorH, qz, step * 0.62, floorH * 0.55, C.glass, ry);
        }
      }
    }
  };

  const tower = (x, z, w, d) => {
    const chunk = chunkAt(x, z);
    const b = chunk.solid;
    const color = pick(rng, TOWER_COLORS);
    const floors = 4 + Math.floor(rng() * 8);
    const h = 3.6 + floors * 2.8;
    b.box(x, CURB_H + 1.7, z, w + 0.4, 3.4, d + 0.4, 0x5c637c);
    b.box(x, CURB_H + 3.4 + (h - 3.4) / 2, z, w, h - 3.4, d, color);
    windows(chunk, x, z, w + 0.4, d + 0.4, 1.8, 1, 3, 3.4);
    windows(chunk, x, z, w, d, 5.4, floors - 1, 2.8);
    b.box(x, h + 0.35, z, w + 0.5, 0.5, d + 0.5, C.white);
    if (rng() < 0.6) {
      const tw = w * 0.55;
      const th = range(rng, 2, 6);
      b.box(x, h + 0.6 + th / 2, z, tw, th, d * 0.55, color);
      windows(chunk, x, z, tw, d * 0.55, h + 0.6 + th / 2, 1, 2.6);
      b.cyl(x, h + th + 2.2, z, 0.06, 0.12, 3, C.pole, 5);
      lampHeads.box(x, h + th + 3.8, z, 0.3, 0.3, 0.3, 0xffffff);
    } else {
      b.box(x - w * 0.22, h + 1.2, z + d * 0.18, 2.4, 1.2, 2.4, C.concrete);
      b.cyl(x + w * 0.22, h + 1.6, z - d * 0.2, 1.1, 1.1, 2, 0xb5652f, 8);
    }
    colliders.box(x, z, w + 0.4, d + 0.4, h);
    footprints.push({ x, z, w, d, color });
    return h;
  };

  /** Builds geometry in a local frame where +Z faces the street. */
  const inFrame = (chunk, x, z, ry, fn) => {
    const matrix = new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0, z);
    chunk.solid.base = chunk.glass.base = chunk.lit.base = matrix;
    fn(chunk.solid, matrix);
    chunk.solid.base = chunk.glass.base = chunk.lit.base = null;
  };

  let shopIndex = 0;
  const shop = (cx, cz, side, u) => {
    const s = SIDES[side];
    const depth = 9;
    const width = 8;
    const [ox, oz] = s.at(u, 5 + depth / 2);
    const x = cx + ox;
    const z = cz + oz;
    const chunk = chunkAt(x, z);
    const color = pick(rng, SHOP_COLORS);
    const awning = pick(rng, AWNINGS);
    const name = SHOP_NAMES[shopIndex++ % SHOP_NAMES.length];
    const h = range(rng, 5.4, 8.6);
    inFrame(chunk, x, z, s.ry, (b, matrix) => {
      const f = depth / 2;
      b.box(0, CURB_H + h / 2, 0, width, h, depth, color);
      b.box(0, h + 0.4, 0, width + 0.3, 0.45, depth + 0.3, C.white);
      b.box(0, h + 0.85, -1, 2.2, 0.6, 1.6, C.concrete);
      // Display windows and door
      chunk.lit.quad(-2.2, 1.6, f + 0.03, 2.8, 2.2, 0xffffff);
      chunk.lit.quad(2.2, 1.6, f + 0.03, 2.8, 2.2, 0xffffff);
      b.box(0, 1.3, f + 0.02, 1.2, 2.4, 0.12, C.door);
      b.box(-2.2, 0.36, f + 0.1, 3.1, 0.36, 0.25, C.white);
      b.box(2.2, 0.36, f + 0.1, 3.1, 0.36, 0.25, C.white);
      // Striped awning
      for (let i = 0; i < 8; i++) {
        b.box(-3.5 + i, 3.15, f + 0.65, 1, 0.14, 1.45, i % 2 ? C.white : awning, 0, 0.32);
      }
      if (h > 6.2) {
        for (const wx of [-2.4, 0, 2.4]) {
          (rng() < 0.5 ? chunk.lit : chunk.glass).quad(wx, h - 1.1, f + 0.03, 1.4, 1.2, C.glass);
        }
      }
      addSign(matrix, name, 4.15, 6.6, 1.15, f + 0.12);
    });
    const swap = side % 2 === 1;
    colliders.box(x, z, swap ? depth : width, swap ? width : depth, h);
    footprints.push({ x, z, w: swap ? depth : width, d: swap ? width : depth, color });
    const [ax, az] = s.at(u, -3.4);
    addresses.push({ name, x: cx + ax, z: cz + az, kind: 'shop' });
  };

  let houseNumber = 3;
  const house = (cx, cz, side, u, street) => {
    const s = SIDES[side];
    const [ox, oz] = s.at(u, 10.5);
    const x = cx + ox;
    const z = cz + oz;
    const chunk = chunkAt(x, z);
    const color = pick(rng, HOUSE_COLORS);
    const roofColor = pick(rng, ROOFS);
    const width = 8.4;
    const depth = 7.4;
    const h = range(rng, 3.6, 4.8);
    inFrame(chunk, x, z, s.ry, (b) => {
      const f = depth / 2;
      b.box(0, CURB_H + h / 2, 0, width, h, depth, color);
      b.roof(0, h + CURB_H, 0, width + 0.9, 2.6, depth + 0.9, roofColor);
      b.box(2.2, h + 1.9, -1, 0.8, 1.8, 0.8, 0xa65a48);
      b.box(0, 1.3, f + 0.02, 1.2, 2.3, 0.14, roofColor);
      b.box(0, 2.65, f + 0.45, 2, 0.14, 1.1, C.white);
      for (const wx of [-2.6, 2.6]) {
        b.box(wx, 1.9, f + 0.02, 1.75, 1.55, 0.08, C.white);
        (rng() < 0.55 ? chunk.lit : chunk.glass).quad(wx, 1.9, f + 0.08, 1.45, 1.25, C.glass);
        b.box(wx, 0.95, f + 0.25, 1.8, 0.3, 0.4, C.wood);
        b.ball(wx - 0.4, 1.2, f + 0.25, 0.26, 0xff6f91);
        b.ball(wx + 0.4, 1.2, f + 0.25, 0.26, 0xffd23f);
      }
      for (const side2 of [-1, 1]) {
        (rng() < 0.4 ? chunk.lit : chunk.glass).quad(
          side2 * (width / 2 + 0.03), 1.9, 0, 1.6, 1.3, C.glass, side2 * Math.PI / 2,
        );
      }
    });
    const swap = side % 2 === 1;
    colliders.box(x, z, swap ? depth : width, swap ? width : depth, h + 2);
    footprints.push({ x, z, w: swap ? depth : width, d: swap ? width : depth, color: roofColor });
    // Front garden: path, picket fence and bushes
    for (let v = 4.4; v < 6.9; v += 0.8) {
      const [px, pz] = s.at(u, v);
      chunkAt(x, z).solid.box(cx + px, LOT_Y + 0.02, cz + pz, swap ? 0.6 : 1.2, 0.05, swap ? 1.2 : 0.6, C.path);
    }
    for (let i = -4; i <= 4; i++) {
      if (Math.abs(i) < 2) continue;
      const [px, pz] = s.at(u + i, 4.3);
      chunkAt(x, z).solid.box(cx + px, 0.55, cz + pz, swap ? 0.1 : 0.22, 0.8, swap ? 0.22 : 0.1, C.white);
    }
    for (const du of [-3.4, 3.4]) {
      const [px, pz] = s.at(u + du, 5.6);
      bush(cx + px, cz + pz, 0.6);
    }
    const [mx, mz] = s.at(u + 1.8, 3);
    knock('mailbox', cx + mx, cz + mz);
    const [ax, az] = s.at(u, -3.4);
    addresses.push({ name: `${(houseNumber += 4)} ${street}`, x: cx + ax, z: cz + az, kind: 'home' });
  };

  // ---- Districts ---------------------------------------------------------
  const lotColor = { R: C.grass, P: C.grass, C: C.paving, D: C.concrete, Z: C.paving, W: 0x8d92a3 };
  let towerIndex = 0;
  let streetIndex = 0;

  for (let bz = 0; bz < BLOCKS; bz++) {
    for (let bx = 0; bx < BLOCKS; bx++) {
      const type = CITY_MAP[bz][bx];
      const cx = roadCoord(bx) + CELL / 2;
      const cz = roadCoord(bz) + CELL / 2;
      const chunk = chunkAt(cx, cz);
      const b = chunk.solid;

      ground.box(cx, CURB_H / 2, cz, BH * 2, CURB_H, BH * 2, C.sidewalk);
      ground.plane(cx, LOT_Y, cz, (BH - SIDEWALK) * 2, (BH - SIDEWALK) * 2, lotColor[type]);
      for (const k of [-1, 1]) {
        ground.box(cx, CURB_H / 2 + 0.005, cz + k * (BH - 0.15), BH * 2, CURB_H, 0.3, C.curb);
        ground.box(cx + k * (BH - 0.15), CURB_H / 2 + 0.006, cz, 0.3, CURB_H, BH * 2, C.curb);
      }

      // Street furniture shared by all blocks
      SIDES.forEach((s, side) => {
        for (const u of [-11.5, 11.5]) {
          const [x, z] = s.at(u, 0.8);
          lamp(cx + x, cz + z, s.out[0], s.out[1]);
        }
        if (rng() < 0.5) {
          const [x, z] = s.at(range(rng, -7, 7), 1.1);
          knock('hydrant', cx + x, cz + z);
        }
        if (rng() < 0.45) {
          const [x, z] = s.at(range(rng, -17, -14), 2.6);
          knock('bin', cx + x, cz + z);
        }
        if (type === 'D' || type === 'C') {
          if (side % 2 === 0) {
            for (const u of [-5, 5]) {
              const [x, z] = s.at(u, 1.8);
              b.box(cx + x, 0.45, cz + z, 1.3, 0.6, 1.3, C.concrete);
              tree(cx + x, cz + z, 0.75);
            }
          }
        }
      });

      if (type === 'D') {
        if (rng() < 0.22) {
          tower(cx, cz, 24, 24);
          addresses.push({ name: TOWER_NAMES[towerIndex++ % TOWER_NAMES.length], x: cx, z: cz + BH + 3.4, kind: 'office' });
          for (const [x, z] of [[-16, -16], [16, 16], [-16, 16], [16, -16]]) tree(cx + x, cz + z, 0.9);
          tokenCandidates.push([cx + 15.5, cz]);
        } else {
          for (const qx of [-1, 1]) {
            for (const qz of [-1, 1]) {
              tower(cx + qx * 10.6, cz + qz * 10.6, range(rng, 11, 13.5), range(rng, 11, 13.5));
              if (qx === qz) {
                addresses.push({
                  name: TOWER_NAMES[towerIndex++ % TOWER_NAMES.length],
                  x: cx + qx * 10.6, z: cz + qz * (BH + 3.4), kind: 'office',
                });
              }
            }
          }
          knock('crate', cx + 2, cz + 6);
          knock('crate', cx - 2.2, cz - 7);
          knock('bin', cx + 7, cz + 2);
          tokenCandidates.push([cx, cz]);
        }
      } else if (type === 'C') {
        const opening = Math.floor(rng() * 4);
        for (let side = 0; side < 4; side++) {
          if (side === opening) shop(cx, cz, side, 0);
          else {
            shop(cx, cz, side, -4.2);
            shop(cx, cz, side, 4.2);
          }
        }
        for (const [qx, qz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
          if (rng() < 0.5) umbrella(cx + qx * 13.5, cz + qz * 13.5, pick(rng, AWNINGS));
          else tree(cx + qx * 14, cz + qz * 14, 1);
          bush(cx + qx * 11, cz + qz * 17, 0.8);
        }
        knock('crate', cx - 4, cz + 3);
        knock('crate', cx - 4, cz + 4.4);
        knock('crate', cx + 4, cz - 4);
        tokenCandidates.push([cx, cz]);
      } else if (type === 'R') {
        const street = STREETS[streetIndex++ % STREETS.length];
        for (const side of [0, 2]) for (const u of [-9.6, 9.6]) house(cx, cz, side, u, street);
        for (const side of [1, 3]) house(cx, cz, side, 0, street);
        greens.push({ x: cx, z: cz, w: 38, d: 38 });
        tree(cx, cz, 1.25);
        for (let i = 0; i < 5; i++) bush(cx + range(rng, -5, 5), cz + range(rng, -5, 5), range(rng, 0.5, 0.9));
        tokenCandidates.push([cx + 3.5, cz - 3.5]);
      } else if (type === 'P') {
        greens.push({ x: cx, z: cz, w: 38, d: 38 });
        ground.plane(cx, LOT_Y + 0.008, cz, 38, 6, C.path);
        ground.plane(cx, LOT_Y + 0.012, cz, 6, 38, C.path);
        const px = cx + 10;
        const pz = cz - 10;
        ground.add(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2).toNonIndexed(),
          px, LOT_Y + 0.016, pz, 6.4, 1, 6.4, C.water);
        for (let i = 0; i < 18; i++) {
          const a = (i / 18) * TAU;
          b.ball(px + Math.cos(a) * 6.5, 0.3, pz + Math.sin(a) * 6.5, 0.55, 0xa9adb8, 0.7);
        }
        colliders.circle(px, pz, 6.6, 0.5);
        for (const [x, z] of [
          [-15, -15], [-8, -13], [-14, -7], [-16, 12], [-9, 16], [-8, 8], [8, 9], [15, 15], [16, 7],
          [7, 16], [17, -17], [-17, -1.5 - 3],
        ]) tree(cx + x, cz + z, range(rng, 0.9, 1.35));
        bench(cx - 4.2, cz + 9, Math.PI / 2);
        bench(cx + 9, cz + 4.2, Math.PI);
        bench(cx - 10, cz - 4.2, 0);
        for (let i = 0; i < 40; i++) {
          const x = range(rng, 4, 18) * (rng() < 0.5 ? -1 : 1);
          const z = range(rng, 4, 18);
          b.ball(cx + x, 0.3, cz + z, 0.16, pick(rng, [0xff6f91, 0xffd23f, 0xffffff, 0xb388ff]));
        }
        tokenCandidates.push([cx - 13, cz + 3.5], [cx + 3.5, cz - 16]);
        addresses.push({ name: 'Greenleaf Park', x: cx, z: cz + BH + 3.4, kind: 'park' });
      } else if (type === 'Z') {
        for (let i = -3; i <= 3; i++) {
          for (let j = -3; j <= 3; j++) {
            if ((i + j) % 2) ground.plane(cx + i * 5.4, LOT_Y + 0.006, cz + j * 5.4, 5.4, 5.4, 0xf3ddbd);
          }
        }
        b.cyl(cx, 0.6, cz, 5.4, 5.8, 1, C.white, 12);
        b.cyl(cx, 1.12, cz, 4.8, 4.8, 0.12, C.water, 12);
        b.cyl(cx, 2.4, cz, 0.7, 1, 2.6, C.white, 8);
        b.cyl(cx, 3.8, cz, 2.2, 1, 0.55, C.white, 10);
        b.cyl(cx, 4.12, cz, 1.9, 1.9, 0.1, C.water, 10);
        b.cyl(cx, 4.9, cz, 0.25, 0.4, 1.5, C.white, 6);
        b.ball(cx, 5.9, cz, 0.55, C.yellow, 1, 1);
        colliders.circle(cx, cz, 5.8);
        footprints.push({ x: cx, z: cz, w: 9, d: 9, color: C.water });
        for (const [qx, qz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
          tree(cx + qx * 16, cz + qz * 16, 1.2);
          umbrella(cx + qx * 12, cz + qz * 14.5, pick(rng, AWNINGS));
          bench(cx + qx * 10, cz + qz * 4, (qx * Math.PI) / -2);
        }
        tokenCandidates.push([cx + 9, cz], [cx - 9, cz]);
        addresses.push({ name: 'Fountain Plaza', x: cx, z: cz - BH - 3.4, kind: 'park' });
      } else if (type === 'W') {
        // Depot warehouse at the back, open courier yard at the front.
        const wz = cz - 10.5;
        b.box(cx, 4.2, wz, 30, 8.4, 13, 0x5867a6);
        b.roof(cx, 8.4, wz, 31, 2.4, 14, 0x353d66);
        for (const x of [-9, 0, 9]) {
          b.box(cx + x, 2.4, wz + 6.55, 6, 4.6, 0.15, 0xd7dbe6);
          for (let i = 0; i < 6; i++) b.box(cx + x, 0.8 + i * 0.75, wz + 6.65, 6, 0.08, 0.06, 0x9aa1b5);
          lampHeads.box(cx + x, 5.2, wz + 6.75, 1.4, 0.22, 0.2, 0xffffff);
        }
        b.box(cx, 6.6, wz + 6.6, 15, 1.9, 0.2, C.yellow);
        // Parcel logo built from blocks, so no texture is needed
        b.box(cx, 6.6, wz + 6.75, 1.35, 1.35, 0.15, C.wood);
        b.box(cx, 6.6, wz + 6.84, 0.24, 1.35, 0.05, C.white);
        for (const k of [-1, 1]) {
          for (let i = 0; i < 3; i++) b.box(cx + k * (2.2 + i * 1.5), 6.6, wz + 6.75, 1, 0.35, 0.1, 0x353d66);
        }
        colliders.box(cx, wz, 30, 13, 11);
        footprints.push({ x: cx, z: wz, w: 30, d: 13, color: 0x5867a6 });
        for (let i = -2; i <= 2; i++) {
          ground.plane(cx + i * 5.2 - 2.6, LOT_Y + 0.008, cz + 3.5, 0.18, 7, C.line);
        }
        for (let i = 0; i < 9; i++) {
          const x = cx + 14 + (i % 3) * 1.6 - 1;
          const z = cz - 1 + Math.floor(i / 3) * 1.7;
          b.box(x, 0.85, z, 1.35, 1.35, 1.35, C.wood);
          b.box(x, 1.54, z, 0.25, 0.04, 1.36, C.white);
        }
        colliders.box(cx + 14.6, cz + 0.7, 4.8, 5);
        knock('cone', cx - 12, cz + 6);
        knock('cone', cx - 12, cz + 9);
        knock('cone', cx - 12, cz + 12);
        knock('crate', cx - 15, cz);
        tree(cx - 17, cz + 17, 1);
        tree(cx + 17, cz + 17, 1);
        addresses.push({ name: 'Rush Depot', x: cx, z: cz + BH + 3.4, kind: 'depot' });
      }
    }
  }

  // ---- Roads ---------------------------------------------------------------
  const roadSpan = HALF * 2 + ROAD;
  ground.plane(0, 0, 0, roadSpan, roadSpan, C.asphalt);
  for (let i = 0; i <= BLOCKS; i++) {
    const c = roadCoord(i);
    for (let j = 0; j < BLOCKS; j++) {
      const a = roadCoord(j) + ROAD / 2;
      const len = CELL - ROAD;
      // Dashed centre line plus solid edge lines, along both axes
      for (let s = 5; s < len - 4; s += 4) {
        marks.plane(c, 0.025, a + s + 0.5, 0.28, 2.2, C.yellow);
        marks.plane(a + s + 0.5, 0.025, c, 2.2, 0.28, C.yellow);
      }
      for (const k of [-6.4, 6.4]) {
        marks.plane(c + k, 0.024, a + len / 2, 0.16, len, C.line);
        marks.plane(a + len / 2, 0.024, c + k, len, 0.16, C.line);
      }
      // Crosswalks and stop lines at both ends
      for (const [end, dir] of [[a, 1], [a + len, -1]]) {
        for (let k = -5.2; k <= 5.3; k += 1.3) {
          marks.plane(c + k, 0.027, end + dir * 1.7, 0.7, 2.6, C.line);
          marks.plane(end + dir * 1.7, 0.027, c + k, 2.6, 0.7, C.line);
        }
        marks.plane(c + dir * 3.4, 0.028, end + dir * 4, 6, 0.4, C.line);
        marks.plane(end + dir * 4, 0.028, c - dir * 3.4, 0.4, 6, C.line);
      }
    }
  }

  // ---- Traffic lights --------------------------------------------------
  const lightMats = {
    z: new THREE.MeshBasicMaterial({ color: 0x33ff77 }),
    x: new THREE.MeshBasicMaterial({ color: 0xff3b3b }),
  };
  const lampZ = new GeoBuilder();
  const lampX = new GeoBuilder();
  for (let i = 1; i < BLOCKS; i++) {
    for (let j = 1; j < BLOCKS; j++) {
      for (const k of [-1, 1]) {
        const x = roadCoord(i) + k * 7.6;
        const z = roadCoord(j) + k * 7.6;
        const b = chunkAt(x, z).solid;
        b.cyl(x, 2.2, z, 0.12, 0.16, 4.4, C.pole, 6);
        b.box(x, 4.7, z, 0.7, 0.95, 0.7, 0x23263a);
        for (const f of [-1, 1]) {
          lampZ.box(x, 4.7, z + f * 0.37, 0.34, 0.34, 0.08, 0xffffff);
          lampX.box(x + f * 0.37, 4.7, z, 0.08, 0.34, 0.34, 0xffffff);
        }
        colliders.circle(x, z, 0.2);
      }
    }
  }

  // ---- Shore -------------------------------------------------------------
  const inner = HALF + ROAD / 2;
  for (const k of [-1, 1]) {
    ground.box(0, 0.06, k * (inner + 3.5), (inner + 7) * 2, 0.12, 7, C.sidewalk);
    ground.box(k * (inner + 3.5), 0.061, 0, 7, 0.12, inner * 2, C.sidewalk);
    // Sea wall with alternating stripes
    for (let s = -WORLD_EDGE; s < WORLD_EDGE; s += 4) {
      const color = Math.round((s + WORLD_EDGE) / 4) % 2 ? C.white : 0xe8524a;
      const chunkA = chunkAt(s, k * WORLD_EDGE);
      chunkA.solid.box(s + 2, 0.55, k * (WORLD_EDGE + 0.4), 3.96, 0.9, 0.8, color);
      chunkAt(k * WORLD_EDGE, s).solid.box(k * (WORLD_EDGE + 0.4), 0.55, s + 2, 0.8, 0.9, 3.96, color);
    }
    ground.box(0, -0.4, k * (WORLD_EDGE + 12), (WORLD_EDGE + 24) * 2, 0.6, 22, C.sand);
    ground.box(k * (WORLD_EDGE + 12), -0.401, 0, 22, 0.6, (WORLD_EDGE + 1) * 2, C.sand);
    for (let s = -200; s <= 200; s += 27) {
      palm(s + range(rng, -6, 6), k * (WORLD_EDGE + range(rng, 6, 16)));
      palm(k * (WORLD_EDGE + range(rng, 6, 16)), s + range(rng, -6, 6));
    }
  }
  // Promenade stars reward driving to the edges of the map
  tokenCandidates.push(
    [inner + 3, inner + 3], [-inner - 3, inner + 3], [inner + 3, -inner - 3], [-inner - 3, -inner - 3],
    [0, -inner - 3.5], [inner + 3.5, 30], [-inner - 3.5, -30],
  );

  // Distant islands and boats
  const horizon = new GeoBuilder();
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * TAU + range(rng, -0.1, 0.1);
    const r = range(rng, 430, 560);
    const h = range(rng, 14, 36);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    horizon.cyl(x, h / 2 - 3, z, h * 0.7, h * 2.4, h, 0x5f9178, 9);
    horizon.ball(x, h - 5, z, h * 0.75, 0x6aa36f, 0.55, 1);
    horizon.ball(x + h * 1.1, h * 0.3, z - h * 0.6, h * 0.9, 0x55855f, 0.6, 1);
  }
  for (let i = 0; i < 12; i++) {
    const a = range(rng, 0, TAU);
    const r = range(rng, 285, 360);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    horizon.box(x, 0, z, 7, 1.6, 2.8, pick(rng, AWNINGS), a);
    horizon.cyl(x, 3.6, z, 0.12, 0.12, 6, C.white, 5);
    horizon.cyl(x + Math.cos(a), 4, z - Math.sin(a), 0.05, 1.9, 4.6, C.white, 3);
  }

  // ---- Assemble meshes ---------------------------------------------------
  const group = new THREE.Group();
  for (const chunk of chunks) {
    if (!chunk.solid.empty) group.add(chunk.solid.mesh(materials.solid, { cast: true, receive: true }));
    if (!chunk.glass.empty) group.add(chunk.glass.mesh(materials.glass));
    if (!chunk.lit.empty) group.add(chunk.lit.mesh(materials.lit));
  }
  group.add(ground.mesh(materials.ground, { receive: true }));
  const markMaterial = new THREE.MeshLambertMaterial({
    vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  group.add(marks.mesh(markMaterial, { receive: true }));
  group.add(horizon.mesh(materials.solid));
  group.add(lampHeads.mesh(materials.lamp));
  group.add(lampZ.mesh(lightMats.z));
  group.add(lampX.mesh(lightMats.x));

  const signGeo = new THREE.BufferGeometry();
  signGeo.setAttribute('position', new THREE.Float32BufferAttribute(signPos, 3));
  signGeo.setAttribute('uv', new THREE.Float32BufferAttribute(signUv, 2));
  signGeo.computeVertexNormals();
  const signMaterial = new THREE.MeshBasicMaterial({ map: atlas.texture });
  group.add(new THREE.Mesh(signGeo, signMaterial));

  // Fake light pools under street lamps, faded in at dusk
  const poolMaterial = new THREE.MeshBasicMaterial({
    map: radialTexture('rgba(255,214,140,0.85)'), transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const pools = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(11, 11).rotateX(-Math.PI / 2), poolMaterial, lampSpots.length,
  );
  const m = new THREE.Matrix4();
  lampSpots.forEach(([x, z], i) => pools.setMatrixAt(i, m.makeTranslation(x, CURB_H + 0.06, z)));
  pools.visible = false;
  group.add(pools);
  group.matrixAutoUpdate = false;
  group.traverse((o) => {
    o.updateMatrix();
    o.matrixAutoUpdate = false;
  });
  scene.add(group);

  // ---- Water ---------------------------------------------------------------
  const waterTime = { value: 0 };
  const waterMaterial = new THREE.MeshPhongMaterial({
    color: C.water, flatShading: true, shininess: 70, specular: 0x557799,
  });
  waterMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = waterTime;
    shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       transformed.y += sin(position.x * 0.09 + uTime * 1.3) * 0.28 + cos(position.z * 0.11 + uTime) * 0.28;`,
    );
  };
  const water = new THREE.Mesh(new THREE.PlaneGeometry(1800, 1800, 130, 130).rotateX(-Math.PI / 2), waterMaterial);
  water.position.y = -1.15;
  scene.add(water);

  // ---- Token spots: deterministic, reachable, spread out -------------------
  const open = tokenCandidates.filter(([x, z]) => !colliders.blocked(x, z, 1.2));
  for (let i = open.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [open[i], open[j]] = [open[j], open[i]];
  }
  const tokenSpots = open.slice(0, TOKEN_COUNT);

  return {
    group,
    colliders,
    footprints,
    greens,
    addresses,
    tokenSpots,
    knockables,
    lightMats,
    materials,
    pools,
    signMaterial,
    spawn: { x: 0, z: roadCoord(5) + CELL / 2 + 9, heading: 0 },
    update(time) {
      waterTime.value = time;
    },
  };
}
