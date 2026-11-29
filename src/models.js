// Low-poly vehicle and pedestrian models. Everything faces +Z.
import * as THREE from 'three';
import { GeoBuilder } from './geo.js';

const DARK = 0x262b3d;
const GLASS = 0x5fb6dd;
const SCREEN = 0x9fdcf5;
const WHITE = 0xf7f6f0;
const CHROME = 0xc9d0dc;

let materials;
function mats() {
  materials ??= {
    paint: new THREE.MeshPhongMaterial({ vertexColors: true, flatShading: true, shininess: 55, specular: 0x444455 }),
    head: new THREE.MeshBasicMaterial({ color: 0xfff3c4 }),
  };
  return materials;
}

const SPECS = {
  hatch: { r: 0.46, wx: 0.98, front: 1.3, rear: -1.3 },
  scooter: { r: 0.42, wx: 0, front: 0.86, rear: -0.8 },
  pickup: { r: 0.56, wx: 1.04, front: 1.55, rear: -1.55 },
  truck: { r: 0.58, wx: 1.1, front: 1.95, rear: -1.75 },
  gt: { r: 0.46, wx: 1.04, front: 1.42, rear: -1.4 },
  comet: { r: 0.5, wx: 1.06, front: 1.45, rear: -1.45 },
  sedan: { r: 0.46, wx: 0.96, front: 1.3, rear: -1.3 },
  van: { r: 0.5, wx: 1.0, front: 1.45, rear: -1.45 },
  bus: { r: 0.58, wx: 1.15, front: 2.6, rear: -2.4 },
};

/** Draws the body of a vehicle; returns head/tail light positions and cargo spot. */
function drawBody(type, b, head, tail, color) {
  const light = (x, y, z, w = 0.42, h = 0.2) => {
    head.box(-x, y, z, w, h, 0.08, 0xffffff);
    head.box(x, y, z, w, h, 0.08, 0xffffff);
  };
  const rear = (x, y, z, w = 0.4, h = 0.2) => {
    tail.box(-x, y, z, w, h, 0.08, 0xffffff);
    tail.box(x, y, z, w, h, 0.08, 0xffffff);
  };

  switch (type) {
    case 'hatch':
    case 'sedan': {
      const sedan = type === 'sedan';
      b.box(0, 0.78, 0, 2.05, 0.66, 3.95, color);
      b.box(0, 1.15, 1.35, 1.95, 0.18, 1.2, color, 0, 0.09);
      b.box(0, 1.47, sedan ? -0.2 : -0.45, 1.86, 0.72, sedan ? 1.9 : 2.25, GLASS);
      b.box(0, 1.88, sedan ? -0.25 : -0.5, 1.92, 0.14, sedan ? 1.75 : 2.15, color);
      for (const z of [0.6, -0.5, sedan ? -1.1 : -1.55]) b.box(0, 1.47, z, 1.92, 0.74, 0.13, color);
      b.box(0, 1.49, sedan ? 0.77 : 0.69, 1.68, 0.52, 0.04, SCREEN);
      b.box(0, 0.55, 2.02, 2.1, 0.32, 0.18, DARK);
      b.box(0, 0.55, -2.02, 2.1, 0.32, 0.18, DARK);
      b.box(0, 0.84, 2, 0.8, 0.22, 0.05, DARK);
      b.box(-1.1, 1.25, 0.75, 0.2, 0.18, 0.28, color);
      b.box(1.1, 1.25, 0.75, 0.2, 0.18, 0.28, color);
      const back = sedan ? -1.18 : -1.63;
      b.box(0, 1.52, back, 1.62, 0.48, 0.04, GLASS);
      b.box(0, 0.86, -1.995, 0.66, 0.24, 0.03, WHITE);
      b.box(0, 1.08, -1.99, 2.07, 0.06, 0.02, DARK);
      b.box(0, 1.95, back + 0.12, 1.2, 0.08, 0.3, DARK);
      light(0.7, 0.88, 1.99);
      rear(0.76, 0.9, -1.99);
      return { cargo: [0, 1.95, -0.6] };
    }
    case 'scooter': {
      b.box(0, 0.62, -0.15, 0.45, 0.24, 1.5, DARK);
      b.box(0, 0.86, -0.62, 0.66, 0.46, 0.95, color);
      b.box(0, 1.15, -0.48, 0.5, 0.13, 0.85, DARK);
      b.box(0, 0.9, 0.68, 0.66, 0.85, 0.22, color, 0, -0.22);
      b.box(0, 0.86, 0.86, 0.3, 0.16, 0.5, color);
      b.cyl(0, 1.43, 0.6, 0.06, 0.06, 0.55, CHROME, 6, -0.22);
      b.box(0, 1.69, 0.52, 0.95, 0.09, 0.09, DARK);
      // Rider
      b.box(0, 1.62, -0.22, 0.55, 0.75, 0.38, 0x2f6fd1, 0, 0.24);
      b.ball(0, 2.25, -0.08, 0.29, 0xf1c7a3, 1, 1);
      b.ball(0, 2.36, -0.1, 0.34, color, 0.75, 1);
      b.box(0, 2.27, 0.18, 0.42, 0.12, 0.08, GLASS);
      for (const x of [-0.33, 0.33]) {
        b.box(x, 1.7, 0.14, 0.13, 0.13, 0.75, 0x2f6fd1, 0, 0.12);
        b.box(x * 0.65, 1.2, 0.05, 0.17, 0.17, 0.62, DARK);
        b.box(x * 0.65, 0.92, 0.36, 0.16, 0.55, 0.17, DARK);
      }
      light(0.1, 1.22, 0.84, 0.18, 0.2);
      rear(0.2, 0.92, -1.12, 0.18, 0.14);
      return { cargo: [0, 1.1, -1.05], cargoScale: 0.65 };
    }
    case 'pickup': {
      b.box(0, 0.98, 0, 2.2, 0.62, 4.7, color);
      b.box(0, 1.33, 1.65, 2.12, 0.28, 1.35, color);
      b.box(0, 1.75, 0.35, 2.05, 0.85, 1.45, GLASS);
      b.box(0, 2.24, 0.3, 2.14, 0.16, 1.5, color);
      for (const z of [1.07, 0.3, -0.38]) b.box(0, 1.75, z, 2.11, 0.87, 0.13, color);
      b.box(0, 1.79, 1.15, 1.82, 0.62, 0.04, SCREEN);
      for (const x of [-1.02, 1.02]) b.box(x, 1.55, -1.45, 0.16, 0.55, 1.8, color);
      b.box(0, 1.55, -2.28, 2.2, 0.55, 0.16, color);
      b.box(0, 1.31, -1.42, 1.9, 0.05, 1.75, DARK);
      b.box(0, 0.72, 2.4, 2.3, 0.4, 0.24, CHROME);
      b.box(0, 0.72, -2.4, 2.3, 0.36, 0.2, DARK);
      b.box(0, 1.15, 2.36, 1.05, 0.34, 0.05, DARK);
      b.box(0, 2.42, 0.3, 1.2, 0.18, 0.3, 0xffb21e);
      b.box(0, 1.88, -0.46, 1.75, 0.5, 0.04, GLASS);
      b.box(0, 1.5, -2.37, 0.85, 0.12, 0.03, DARK);
      b.box(0, 0.98, -2.36, 0.66, 0.22, 0.03, WHITE);
      light(0.78, 1.18, 2.36);
      rear(0.9, 1.5, -2.37, 0.22, 0.38);
      return { cargo: [0, 1.4, -1.45] };
    }
    case 'truck': {
      b.box(0, 0.84, -0.1, 2.0, 0.34, 5.5, DARK);
      b.box(0, 1.75, 2.05, 2.35, 1.5, 1.65, color);
      b.box(0, 2.15, 2.6, 2.2, 0.66, 0.62, GLASS);
      b.box(0, 2.17, 1.95, 2.38, 0.6, 0.85, GLASS);
      b.box(0, 2.58, 2.03, 2.4, 0.18, 1.72, color);
      b.box(0, 2.35, -0.85, 2.45, 2.45, 3.9, WHITE);
      for (const x of [-1.24, 1.24]) {
        b.box(x, 1.85, -0.85, 0.03, 0.5, 3.9, color);
        b.box(x, 2.75, -0.85, 0.03, 0.9, 0.9, 0xc08a54);
        b.box(x * 1.003, 2.75, -0.85, 0.035, 0.9, 0.18, 0xfff1cf);
      }
      b.box(0, 3.62, -0.85, 2.5, 0.12, 3.95, color);
      b.box(0, 0.9, 2.92, 2.4, 0.42, 0.2, CHROME);
      b.box(0, 1.45, 2.89, 1.2, 0.46, 0.05, DARK);
      b.box(0, 2.35, -2.81, 0.06, 2.3, 0.02, CHROME);
      b.box(0, 1.3, -2.81, 2.3, 0.22, 0.02, color);
      for (const x of [-0.16, 0.16]) b.box(x, 2.2, -2.83, 0.07, 0.5, 0.03, DARK);
      light(0.82, 1.4, 2.89);
      rear(0.9, 0.86, -2.87, 0.36, 0.22);
      return { cargo: [0, 3.68, -1.1] };
    }
    case 'gt': {
      b.box(0, 0.66, 0, 2.15, 0.48, 4.35, color);
      b.box(0, 0.94, 1.3, 2.05, 0.18, 1.6, color, 0, 0.1);
      b.box(0, 1.0, -1.45, 2.12, 0.28, 1.35, color);
      b.box(0, 1.2, -0.25, 1.7, 0.5, 1.75, GLASS);
      b.box(0, 1.48, -0.42, 1.55, 0.13, 1.15, color);
      b.box(0, 1.2, 0.6, 1.76, 0.12, 0.18, color);
      b.box(0, 1.25, 0.7, 1.5, 0.36, 0.04, SCREEN);
      b.box(0, 1.2, -1.02, 1.76, 0.5, 0.2, color);
      b.box(0, 1.5, -2.02, 2.2, 0.09, 0.5, DARK);
      for (const x of [-0.7, 0.7]) b.box(x, 1.28, -1.98, 0.12, 0.38, 0.2, DARK);
      for (const x of [-0.32, 0.32]) b.box(x, 0.912, 0.35, 0.24, 0.02, 4, WHITE);
      for (const x of [-0.32, 0.32]) b.box(x, 1.56, -0.42, 0.24, 0.02, 1.16, WHITE);
      b.box(0, 0.45, 2.2, 2.2, 0.22, 0.3, DARK);
      b.box(0, 0.48, -2.2, 2.1, 0.26, 0.2, DARK);
      light(0.72, 0.76, 2.18, 0.55, 0.13);
      rear(0.66, 0.92, -2.19, 0.66, 0.12);
      return { cargo: [0, 1.58, -0.45], cargoScale: 0.8 };
    }
    case 'comet': {
      b.box(0, 0.82, 0, 2.2, 0.68, 4.3, WHITE);
      b.box(0, 0.6, 0, 2.26, 0.26, 3.2, color);
      b.box(0, 1.22, 1.55, 2.05, 0.28, 1.2, WHITE, 0, 0.24);
      b.box(0, 1.53, -0.2, 2.0, 0.76, 2.5, 0x253a63);
      b.box(0, 1.98, -0.4, 1.86, 0.17, 2.15, WHITE);
      b.box(0, 1.53, -1.55, 2.08, 0.8, 0.35, color);
      for (const x of [-1.12, 1.12]) b.box(x, 1.12, -0.1, 0.05, 0.12, 3.9, color);
      b.box(0, 2.13, -1.3, 1.5, 0.12, 0.34, color);
      b.box(0, 0.5, 2.18, 2.0, 0.24, 0.14, DARK);
      head.box(0, 0.98, 2.17, 1.9, 0.11, 0.06, 0xffffff);
      tail.box(0, 1.06, -2.17, 2.0, 0.11, 0.06, 0xffffff);
      return { cargo: [0, 2.08, -0.2], cargoScale: 0.85 };
    }
    case 'van': {
      b.box(0, 1.45, -0.35, 2.15, 1.9, 3.5, color);
      b.box(0, 1.05, 1.8, 2.1, 1.1, 0.95, color);
      b.box(0, 1.9, 1.55, 2.0, 0.65, 0.65, GLASS);
      b.box(0, 1.75, -0.35, 2.18, 0.22, 3.5, WHITE);
      b.box(0, 0.62, 2.32, 2.18, 0.34, 0.16, DARK);
      b.box(0, 0.62, -2.14, 2.18, 0.34, 0.16, DARK);
      light(0.72, 1.15, 2.3);
      rear(0.85, 1.0, -2.12, 0.24, 0.5);
      return { cargo: [0, 2.45, -0.4] };
    }
    case 'bus': {
      b.box(0, 1.85, 0, 2.5, 2.4, 7.6, color);
      b.box(0, 2.25, 0, 2.53, 0.85, 7, GLASS);
      for (let z = -2.6; z <= 2.7; z += 1.3) b.box(0, 2.25, z, 2.56, 0.88, 0.14, color);
      b.box(0, 2.15, 3.79, 2.3, 1.15, 0.08, GLASS);
      b.box(0, 3.12, 0, 2.35, 0.2, 7.3, WHITE);
      b.box(0, 1.2, 0, 2.54, 0.2, 7.6, WHITE);
      light(0.85, 1.05, 3.82);
      rear(0.95, 1.2, -3.82, 0.24, 0.5);
      return { cargo: [0, 3.2, 0] };
    }
    default:
      throw new Error(`Unknown vehicle ${type}`);
  }
}

function drawWheel(b, x, y, z, r, width) {
  b.cyl(x, y, z, r, r, width, DARK, 12, 0, 0, Math.PI / 2);
  b.cyl(x, y, z, r * 0.56, r * 0.56, width + 0.04, CHROME, 8, 0, 0, Math.PI / 2);
  b.box(x, y, z, width + 0.07, r * 0.9, r * 0.17, 0x8991a3);
}

/** The player's vehicle: steerable wheels, tilting body, working lights and cargo. */
export function createVehicleModel(type, color) {
  const spec = SPECS[type];
  const { paint, head: headMat } = mats();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const b = new GeoBuilder();
  const head = new GeoBuilder();
  const tail = new GeoBuilder();
  const info = drawBody(type, b, head, tail, color);
  body.add(b.mesh(paint, { cast: true, receive: true }));
  body.add(head.mesh(headMat));
  const tailMat = new THREE.MeshBasicMaterial({ color: 0x991b22 });
  body.add(tail.mesh(tailMat));

  const wheels = [];
  const wheelBuilder = new GeoBuilder();
  const width = type === 'scooter' ? 0.24 : 0.36;
  drawWheel(wheelBuilder, 0, 0, 0, spec.r, width);
  const wheelGeo = wheelBuilder.build();
  for (const [z, front] of [[spec.front, true], [spec.rear, false]]) {
    for (const x of spec.wx ? [-spec.wx, spec.wx] : [0]) {
      const pivot = new THREE.Group();
      pivot.position.set(x, spec.r, z);
      const mesh = new THREE.Mesh(wheelGeo, paint);
      mesh.castShadow = true;
      pivot.add(mesh);
      root.add(pivot);
      wheels.push({ pivot, mesh, front, x, z });
    }
  }

  // Parcels that appear as orders are collected
  const parcel = new THREE.Mesh(
    new GeoBuilder()
      .box(0, 0.34, 0, 0.82, 0.66, 0.82, 0xd39a5c)
      .box(0, 0.675, 0, 0.16, 0.02, 0.84, 0xfff1cf)
      .box(0, 0.34, 0.412, 0.16, 0.66, 0.01, 0xfff1cf)
      .build(),
    paint,
  );
  const scale = info.cargoScale ?? 1;
  const parcels = [];
  for (let i = 0; i < 5; i++) {
    const p = parcel.clone();
    const [x, y, z] = info.cargo;
    const stacked = i >= 3;
    const slot = stacked ? i - 3 : i;
    const offsets = type === 'scooter' ? [[0, 0], [0, 0], [0, 0]] : [[0, 0.1], [-0.42, -0.75], [0.42, -0.75]];
    p.position.set(
      x + offsets[slot][0],
      y + (stacked ? 0.68 * scale : 0) + (type === 'scooter' ? i * 0.66 * scale : 0),
      z + offsets[slot][1],
    );
    p.scale.setScalar(scale);
    p.rotation.y = (i % 2 ? 1 : -1) * 0.12;
    p.castShadow = true;
    p.visible = false;
    body.add(p);
    parcels.push(p);
  }

  return { root, body, wheels, parcels, tailMat, spec };
}

export function disposeVehicleModel(model) {
  const shared = new Set();
  model.root.traverse((o) => {
    if (o.isMesh) shared.add(o.geometry);
  });
  for (const g of shared) g.dispose();
  model.tailMat.dispose();
}

/** Cheaper model for AI traffic: one body, one lights mesh, two axles. */
export function createTrafficModel(type, color) {
  const spec = SPECS[type];
  const { paint, head: headMat } = mats();
  const root = new THREE.Group();
  const b = new GeoBuilder();
  const head = new GeoBuilder();
  const tail = new GeoBuilder();
  drawBody(type, b, head, tail, color);
  // Tail lights share the paint material so each car stays cheap to draw
  const tailGeo = tail.build();
  const red = new THREE.Color(0xd92c34);
  const colors = tailGeo.attributes.color;
  for (let i = 0; i < colors.count; i++) colors.setXYZ(i, red.r, red.g, red.b);
  b.add(tailGeo, 0, 0, 0, 1, 1, 1, 0xd92c34);
  tailGeo.dispose();
  root.add(b.mesh(paint, { cast: true }));
  root.add(head.mesh(headMat));

  const axles = [];
  for (const z of [spec.front, spec.rear]) {
    const wb = new GeoBuilder();
    for (const x of [-spec.wx, spec.wx]) drawWheel(wb, x, 0, 0, spec.r, 0.34);
    const axle = wb.mesh(paint);
    axle.position.set(0, spec.r, z);
    root.add(axle);
    axles.push(axle);
  }
  return { root, axles, spec };
}

export function createPedestrianModel(shirt, pants, skin, hair) {
  const { paint } = mats();
  const b = new GeoBuilder();
  b.box(-0.17, 0.34, 0, 0.22, 0.68, 0.26, pants);
  b.box(0.17, 0.34, 0, 0.22, 0.68, 0.26, pants);
  b.box(0, 1.02, 0, 0.66, 0.72, 0.4, shirt);
  b.box(-0.43, 1.06, 0, 0.16, 0.6, 0.2, shirt);
  b.box(0.43, 1.06, 0, 0.16, 0.6, 0.2, shirt);
  b.ball(0, 1.68, 0, 0.29, skin, 1, 1);
  b.ball(0, 1.82, -0.04, 0.31, hair, 0.65, 1);
  return b.mesh(paint, { cast: true });
}

export const TRAFFIC_LENGTHS = { sedan: 4.0, hatch: 4.0, van: 4.4, pickup: 4.8, bus: 7.7 };
