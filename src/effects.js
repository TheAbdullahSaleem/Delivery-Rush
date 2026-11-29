// Pooled point particles and tyre skid marks.
import * as THREE from 'three';
import { TAU } from './util.js';

const MAX = 700;

export function createParticles(scene) {
  const position = new Float32Array(MAX * 3);
  const color = new Float32Array(MAX * 3);
  const size = new Float32Array(MAX);
  const alpha = new Float32Array(MAX);
  const geometry = new THREE.BufferGeometry();
  const attr = (name, array, n) => {
    const a = new THREE.BufferAttribute(array, n);
    a.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute(name, a);
    return a;
  };
  const attributes = [
    attr('position', position, 3), attr('pColor', color, 3), attr('pSize', size, 1), attr('pAlpha', alpha, 1),
  ];
  const material = new THREE.ShaderMaterial({
    uniforms: { uScale: { value: 400 } },
    vertexShader: `
      attribute vec3 pColor; attribute float pSize; attribute float pAlpha;
      uniform float uScale;
      varying vec3 vColor; varying float vAlpha;
      void main() {
        vColor = pColor; vAlpha = pAlpha;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = pAlpha > 0.0 ? min(128.0, pSize * uScale / -mv.z) : 0.0;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vColor; varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        gl_FragColor = vec4(vColor, vAlpha * smoothstep(0.5, 0.3, d));
        #include <colorspace_fragment>
      }`,
    transparent: true,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  const pool = Array.from({ length: MAX }, () => ({ life: 0 }));
  let cursor = 0;
  const tmp = new THREE.Color();

  const spawn = (x, y, z, o) => {
    const i = cursor;
    cursor = (cursor + 1) % MAX;
    const p = pool[i];
    Object.assign(p, {
      x, y, z, vx: o.vx ?? 0, vy: o.vy ?? 0, vz: o.vz ?? 0, life: o.life, max: o.life,
      size: o.size, grow: o.grow ?? 0, gravity: o.gravity ?? 0, drag: o.drag ?? 0, alpha: o.alpha ?? 1,
    });
    tmp.set(o.color);
    color.set([tmp.r, tmp.g, tmp.b], i * 3);
  };

  const rnd = (s) => (Math.random() - 0.5) * s;

  return {
    smoke(x, y, z, tint = 0xe8e8ee, scale = 1) {
      spawn(x + rnd(0.4), y, z + rnd(0.4), {
        color: tint, size: 0.7 * scale, grow: 2.4 * scale, life: 0.75, alpha: 0.5,
        vx: rnd(1.5), vy: 0.6 + Math.random(), vz: rnd(1.5), drag: 1.5,
      });
    },
    flame(x, y, z, vx, vz) {
      spawn(x + rnd(0.15), y + rnd(0.1), z + rnd(0.15), {
        color: Math.random() < 0.5 ? 0x4fd8ff : 0xffa21e, size: 0.75, grow: -1.8, life: 0.25,
        vx: vx + rnd(2), vy: rnd(1), vz: vz + rnd(2),
      });
    },
    sparks(x, y, z, count = 18) {
      for (let i = 0; i < count; i++) {
        spawn(x, y, z, {
          color: Math.random() < 0.5 ? 0xffd23f : 0xff7a1a, size: 0.25, life: 0.3 + Math.random() * 0.4,
          vx: rnd(14), vy: 2 + Math.random() * 7, vz: rnd(14), gravity: 22,
        });
      }
    },
    burst(x, y, z, colors, count = 50, power = 1) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * TAU;
        const r = (2 + Math.random() * 7) * power;
        spawn(x, y, z, {
          color: colors[i % colors.length], size: 0.28 + Math.random() * 0.25, life: 0.8 + Math.random() * 0.8,
          vx: Math.cos(a) * r, vy: (5 + Math.random() * 10) * power, vz: Math.sin(a) * r,
          gravity: 17, drag: 1.1,
        });
      }
    },
    sparkle(x, y, z, tint) {
      spawn(x + rnd(5), y + Math.random() * 2, z + rnd(5), {
        color: tint, size: 0.3, life: 1, vy: 2 + Math.random() * 2, alpha: 0.9,
      });
    },

    update(dt, viewportHeight) {
      material.uniforms.uScale.value = viewportHeight * 0.85;
      for (let i = 0; i < MAX; i++) {
        const p = pool[i];
        if (p.life <= 0) {
          alpha[i] = 0;
          continue;
        }
        p.life -= dt;
        const k = Math.exp(-p.drag * dt);
        p.vx *= k;
        p.vz *= k;
        p.vy = p.vy * k - p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        if (p.y < 0.1 && p.gravity) {
          p.y = 0.1;
          p.vy *= -0.35;
          p.vx *= 0.7;
          p.vz *= 0.7;
        }
        position[i * 3] = p.x;
        position[i * 3 + 1] = p.y;
        position[i * 3 + 2] = p.z;
        size[i] = Math.max(0.05, p.size + p.grow * (p.max - p.life));
        alpha[i] = Math.max(0, p.alpha * Math.min(1, (p.life / p.max) * 1.8));
      }
      for (const a of attributes) a.needsUpdate = true;
    },

    clear() {
      for (const p of pool) p.life = 0;
    },
  };
}

const SEGMENTS = 500;

export function createSkidMarks(scene) {
  const position = new Float32Array(SEGMENTS * 18);
  const geometry = new THREE.BufferGeometry();
  const attribute = new THREE.BufferAttribute(position, 3);
  attribute.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', attribute);
  const material = new THREE.MeshBasicMaterial({
    color: 0x161824, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);

  let cursor = 0;
  const last = [null, null];

  return {
    /** Extend the mark for one rear wheel (index 0 or 1). */
    add(wheel, x, y, z) {
      const prev = last[wheel];
      const now = { x, y: y + 0.045, z };
      if (prev) {
        const dx = x - prev.x;
        const dz = z - prev.z;
        const len = Math.hypot(dx, dz);
        if (len < 0.35) return;
        if (len < 3) {
          const nx = (-dz / len) * 0.17;
          const nz = (dx / len) * 0.17;
          const a = [prev.x + nx, prev.y, prev.z + nz];
          const b = [prev.x - nx, prev.y, prev.z - nz];
          const c = [x + nx, now.y, z + nz];
          const d = [x - nx, now.y, z - nz];
          position.set([...a, ...b, ...c, ...b, ...d, ...c], cursor * 18);
          cursor = (cursor + 1) % SEGMENTS;
          attribute.needsUpdate = true;
        }
      }
      last[wheel] = now;
    },
    lift(wheel) {
      last[wheel] = null;
    },
    clear() {
      position.fill(0);
      attribute.needsUpdate = true;
      last[0] = last[1] = null;
    },
  };
}
