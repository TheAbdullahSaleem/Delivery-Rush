// Merges many coloured primitives into a single BufferGeometry, which keeps
// draw calls low even with thousands of city details.
import * as THREE from 'three';

const cache = new Map();

function primitive(key, make) {
  let g = cache.get(key);
  if (!g) {
    const source = make();
    g = source.index ? source.toNonIndexed() : source;
    g.computeVertexNormals();
    cache.set(key, g);
  }
  return g;
}

const unitBox = () => primitive('box', () => new THREE.BoxGeometry(1, 1, 1));

const _m = new THREE.Matrix4();
const _n = new THREE.Matrix3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const _v = new THREE.Vector3();
const _c = new THREE.Color();

export class GeoBuilder {
  constructor() {
    this.pos = [];
    this.norm = [];
    this.col = [];
    /** Optional matrix applied after each primitive's own transform. */
    this.base = null;
  }

  add(geometry, x, y, z, sx, sy, sz, color, rx = 0, ry = 0, rz = 0) {
    _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(sx, sy, sz));
    if (this.base) _m.premultiply(this.base);
    _n.getNormalMatrix(_m);
    _c.set(color);
    const p = geometry.attributes.position;
    const n = geometry.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      _v.fromBufferAttribute(p, i).applyMatrix4(_m);
      this.pos.push(_v.x, _v.y, _v.z);
      _v.fromBufferAttribute(n, i).applyMatrix3(_n).normalize();
      this.norm.push(_v.x, _v.y, _v.z);
      this.col.push(_c.r, _c.g, _c.b);
    }
    return this;
  }

  box(x, y, z, w, h, d, color, ry = 0, rx = 0, rz = 0) {
    return this.add(unitBox(), x, y, z, w, h, d, color, rx, ry, rz);
  }

  cyl(x, y, z, rTop, rBottom, h, color, seg = 8, rx = 0, ry = 0, rz = 0) {
    const ratio = rTop / rBottom;
    const g = primitive(`cyl${ratio.toFixed(2)}_${seg}`, () => new THREE.CylinderGeometry(ratio, 1, 1, seg));
    return this.add(g, x, y, z, rBottom, h, rBottom, color, rx, ry, rz);
  }

  ball(x, y, z, r, color, sy = 1, detail = 0) {
    const g = primitive(`ico${detail}`, () => new THREE.IcosahedronGeometry(1, detail));
    return this.add(g, x, y, z, r, r * sy, r, color, 0, x * 1.7 + z, 0);
  }

  /** Flat horizontal quad (facing up). */
  plane(x, y, z, w, d, color, ry = 0) {
    const g = primitive('plane', () => new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2));
    return this.add(g, x, y, z, w, 1, d, color, 0, ry, 0);
  }

  /** Vertical quad facing +Z before rotation. */
  quad(x, y, z, w, h, color, ry = 0) {
    const g = primitive('quad', () => new THREE.PlaneGeometry(1, 1));
    return this.add(g, x, y, z, w, h, 1, color, 0, ry, 0);
  }

  /** Triangular-prism roof with the ridge running along local X. */
  roof(x, y, z, w, h, d, color, ry = 0) {
    const g = primitive('roof', () => {
      const a = [-0.5, 0, 0.5], b = [0.5, 0, 0.5], c = [0.5, 0, -0.5], e = [-0.5, 0, -0.5];
      const r1 = [-0.5, 1, 0], r2 = [0.5, 1, 0];
      const tris = [a, b, r2, a, r2, r1, c, e, r1, c, r1, r2, b, c, r2, e, a, r1];
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(tris.flat(), 3));
      return geo;
    });
    return this.add(g, x, y, z, w, h, d, color, 0, ry, 0);
  }

  /** True until something has been added (check before building). */
  get empty() {
    return this.pos.length === 0;
  }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    // Bytes are plenty for flat-shaded normals and colours, and halve the memory
    // a phone has to hold for the city
    const normals = new Int8Array(this.norm.length);
    for (let i = 0; i < normals.length; i++) normals[i] = Math.round(this.norm[i] * 127);
    const colors = new Uint8Array(this.col.length);
    for (let i = 0; i < colors.length; i++) colors[i] = Math.round(Math.min(1, this.col[i]) * 255);
    g.setAttribute('normal', new THREE.BufferAttribute(normals, 3, true));
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3, true));
    g.computeBoundingSphere();
    // Release the build buffers
    this.pos = [];
    this.norm = [];
    this.col = [];
    return g;
  }

  mesh(material, { cast = false, receive = false } = {}) {
    const m = new THREE.Mesh(this.build(), material);
    m.castShadow = cast;
    m.receiveShadow = receive;
    return m;
  }
}
