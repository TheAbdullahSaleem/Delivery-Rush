// Knockable street furniture: instanced, launched on impact, respawns later.
import * as THREE from 'three';
import { GeoBuilder } from './geo.js';

function models() {
  const cone = new GeoBuilder()
    .box(0, 0.06, 0, 0.75, 0.12, 0.75, 0x2b3042)
    .cyl(0, 0.62, 0, 0.07, 0.3, 1, 0xff7a1a, 8)
    .cyl(0, 0.66, 0, 0.16, 0.21, 0.2, 0xffffff, 8);
  const hydrant = new GeoBuilder()
    .cyl(0, 0.45, 0, 0.24, 0.28, 0.9, 0xe8423f, 8)
    .ball(0, 0.92, 0, 0.26, 0xe8423f)
    .box(0, 0.55, 0, 0.75, 0.2, 0.2, 0xc4302e)
    .cyl(0, 0.07, 0, 0.36, 0.36, 0.14, 0xc4302e, 8);
  const bin = new GeoBuilder()
    .cyl(0, 0.55, 0, 0.42, 0.34, 1.1, 0x3d8f6b, 9)
    .cyl(0, 1.16, 0, 0.47, 0.47, 0.13, 0x2c6a4f, 9);
  const crate = new GeoBuilder()
    .box(0, 0.6, 0, 1.15, 1.15, 1.15, 0xc98f52)
    .box(0, 1.19, 0, 0.22, 0.03, 1.16, 0xf6e7c1)
    .box(0, 0.6, 0.585, 1.16, 0.18, 0.02, 0x9c6a38)
    .box(0, 0.6, -0.585, 1.16, 0.18, 0.02, 0x9c6a38);
  const mailbox = new GeoBuilder()
    .box(0, 0.45, 0, 0.12, 0.9, 0.12, 0x6b4a36)
    .box(0, 1.05, 0, 0.5, 0.42, 0.75, 0x2f6fd1)
    .box(0.28, 1.25, 0.1, 0.05, 0.34, 0.12, 0xe8423f);
  return { cone, hydrant, bin, crate, mailbox };
}

export function createProps(scene, list) {
  const shapes = models();
  const material = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const meshes = {};
  const counts = {};
  const items = list.map((p) => {
    const index = (counts[p.type] = (counts[p.type] ?? -1) + 1);
    return {
      ...p, index, hx: p.x, hy: p.y, hz: p.z, vx: 0, vy: 0, vz: 0,
      rx: 0, ry: (p.x * 7.3 + p.z) % 6.28, rz: 0, wx: 0, wz: 0, state: 0, t: 0,
    };
  });

  for (const [type, last] of Object.entries(counts)) {
    const mesh = new THREE.InstancedMesh(shapes[type].build(), material, last + 1);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.castShadow = true;
    mesh.frustumCulled = false;
    meshes[type] = mesh;
    scene.add(mesh);
  }

  const dummy = new THREE.Object3D();
  const apply = (it) => {
    dummy.position.set(it.x, it.y, it.z);
    dummy.rotation.set(it.rx, it.ry, it.rz);
    dummy.scale.setScalar(it.state === 2 ? 0 : 1);
    dummy.updateMatrix();
    meshes[it.type].setMatrixAt(it.index, dummy.matrix);
    meshes[it.type].instanceMatrix.needsUpdate = true;
  };
  items.forEach(apply);

  return {
    items,

    /** Launch any standing prop touched by the vehicle; returns hit items. */
    collide(x, z, radius, vx, vz) {
      const hits = [];
      for (const it of items) {
        if (it.state !== 0) continue;
        const dx = it.x - x;
        const dz = it.z - z;
        const reach = radius + 0.45;
        if (dx * dx + dz * dz > reach * reach) continue;
        const speed = Math.hypot(vx, vz);
        const len = Math.hypot(dx, dz) || 1;
        it.state = 1;
        it.t = 0;
        it.vx = vx * 0.75 + (dx / len) * 4;
        it.vz = vz * 0.75 + (dz / len) * 4;
        it.vy = 3 + speed * 0.22;
        it.wx = (Math.random() - 0.5) * 14;
        it.wz = (Math.random() - 0.5) * 14;
        hits.push(it);
      }
      return hits;
    },

    update(dt, px, pz) {
      for (const it of items) {
        if (it.state === 0) continue;
        it.t += dt;
        if (it.state === 1) {
          it.vy -= 22 * dt;
          it.x += it.vx * dt;
          it.y += it.vy * dt;
          it.z += it.vz * dt;
          it.rx += it.wx * dt;
          it.rz += it.wz * dt;
          if (it.y < 0.25) {
            it.y = 0.25;
            it.vy = Math.abs(it.vy) * 0.35;
            it.vx *= 0.65;
            it.vz *= 0.65;
            it.wx *= 0.6;
            it.wz *= 0.6;
          }
          if (it.t > 3.5) it.state = 2;
          apply(it);
        } else if (it.t > 25 && Math.hypot(it.hx - px, it.hz - pz) > 60) {
          Object.assign(it, { x: it.hx, y: it.hy, z: it.hz, rx: 0, rz: 0, state: 0 });
          apply(it);
        }
      }
    },

    reset() {
      for (const it of items) {
        Object.assign(it, { x: it.hx, y: it.hy, z: it.hz, rx: 0, rz: 0, state: 0, t: 0 });
        apply(it);
      }
    },
  };
}
