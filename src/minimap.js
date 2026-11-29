// Rotating mini-map with a road-following GPS route.
import { BLOCKS, CELL, ROAD, HALF, WORLD_EDGE, LANE, roadCoord, JOB_TYPES } from './config.js';
import { clamp } from './util.js';

const N = BLOCKS + 1;

/** Nearest point on the road network, with the two intersections it lies between. */
function snap(x, z) {
  const index = (v) => clamp(Math.round((v + HALF) / CELL), 0, BLOCKS);
  const segment = (v) => clamp(Math.floor((v + HALF) / CELL), 0, BLOCKS - 1);
  const ci = index(x);
  const cj = index(z);
  if (Math.abs(x - roadCoord(ci)) < Math.abs(z - roadCoord(cj))) {
    const pz = clamp(z, -HALF, HALF);
    const j = segment(pz);
    return { x: roadCoord(ci), z: pz, ends: [j * N + ci, (j + 1) * N + ci] };
  }
  const px = clamp(x, -HALF, HALF);
  const i = segment(px);
  return { x: px, z: roadCoord(cj), ends: [cj * N + i, cj * N + i + 1] };
}

const nodePos = (n) => [roadCoord(n % N), roadCoord(Math.floor(n / N))];

/** Shortest road route between two world points, as a list of [x, z]. */
export function findRoute(from, to) {
  const a = snap(from.x, from.z);
  const b = snap(to.x, to.z);
  const same = a.ends[0] === b.ends[0] && a.ends[1] === b.ends[1];
  if (same) return [[from.x, from.z], [a.x, a.z], [b.x, b.z], [to.x, to.z]];

  const dist = new Float64Array(N * N).fill(Infinity);
  const prev = new Int16Array(N * N).fill(-1);
  const done = new Uint8Array(N * N);
  for (const n of a.ends) {
    const [x, z] = nodePos(n);
    dist[n] = Math.abs(x - a.x) + Math.abs(z - a.z);
  }
  for (;;) {
    let best = -1;
    for (let n = 0; n < N * N; n++) {
      if (!done[n] && (best < 0 || dist[n] < dist[best])) best = n;
    }
    if (best < 0 || dist[best] === Infinity) break;
    done[best] = 1;
    const i = best % N;
    const j = Math.floor(best / N);
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const ni = i + di;
      const nj = j + dj;
      if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue;
      const m = nj * N + ni;
      // A tiny turn penalty favours routes with fewer corners
      const p = prev[best];
      const turn = p >= 0 && m - best !== best - p ? 2 : 0;
      if (dist[best] + CELL + turn < dist[m]) {
        dist[m] = dist[best] + CELL + turn;
        prev[m] = best;
      }
    }
  }
  const tail = (n) => {
    const [x, z] = nodePos(n);
    return dist[n] + Math.abs(x - b.x) + Math.abs(z - b.z);
  };
  let node = tail(b.ends[0]) <= tail(b.ends[1]) ? b.ends[0] : b.ends[1];
  const path = [];
  for (let guard = 0; node >= 0 && guard < N * N; guard++) {
    path.push(nodePos(node));
    node = prev[node];
  }
  path.reverse();
  return [[from.x, from.z], [a.x, a.z], ...path, [b.x, b.z], [to.x, to.z]];
}

/** A point a fixed distance along the route, for the guidance arrow. */
export function routeLookAhead(route, distance) {
  let left = distance;
  for (let i = 1; i < route.length; i++) {
    const [ax, az] = route[i - 1];
    const [bx, bz] = route[i];
    const len = Math.hypot(bx - ax, bz - az);
    // Skip the short hop from the vehicle to the road centre line
    if (i === 1 && len < LANE * 2.2) continue;
    if (len >= left) return [ax + ((bx - ax) * left) / len, az + ((bz - az) * left) / len];
    left -= len;
  }
  return route[route.length - 1];
}

export function createMinimap(canvas, city) {
  const ctx = canvas.getContext('2d');
  const extent = WORLD_EDGE + 22;
  const RES = 2;
  const base = document.createElement('canvas');
  base.width = base.height = extent * 2 * RES;
  const b = base.getContext('2d');
  b.scale(RES, RES);
  b.translate(extent, extent);

  const rect = (x, z, w, d, color) => {
    b.fillStyle = color;
    b.fillRect(x - w / 2, z - d / 2, w, d);
  };
  rect(0, 0, extent * 2, extent * 2, '#e8d29a');
  rect(0, 0, WORLD_EDGE * 2, WORLD_EDGE * 2, '#9aa0b4');
  rect(0, 0, HALF * 2 + ROAD, HALF * 2 + ROAD, '#3d4259');
  for (let i = 0; i < BLOCKS; i++) {
    for (let j = 0; j < BLOCKS; j++) {
      rect(roadCoord(i) + CELL / 2, roadCoord(j) + CELL / 2, CELL - ROAD, CELL - ROAD, '#b9bfd0');
    }
  }
  for (const g of city.greens) rect(g.x, g.z, g.w, g.d, '#8ccf74');
  for (const f of city.footprints) rect(f.x, f.z, f.w, f.d, `#${f.color.toString(16).padStart(6, '0')}`);

  let size = 0;
  const resize = () => {
    const px = Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio || 1));
    if (px && px !== size) {
      size = px;
      canvas.width = canvas.height = px;
    }
  };

  return {
    draw(player, state, route, target, tokens, cars, time) {
      resize();
      if (!size) return;
      const c = size / 2;
      const scale = size / 190;
      const cos = Math.cos(player.heading);
      const sin = Math.sin(player.heading);
      const project = (x, z) => {
        const dx = x - player.x;
        const dz = z - player.z;
        return [c + scale * (-cos * dx + sin * dz), c - scale * (sin * dx + cos * dz)];
      };

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#4fbfe0';
      ctx.fillRect(0, 0, size, size);
      ctx.setTransform(-scale * cos, -scale * sin, scale * sin, -scale * cos, c, c);
      ctx.drawImage(base, -extent - player.x, -extent - player.z, extent * 2, extent * 2);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const u = size / 190;
      if (route) {
        ctx.beginPath();
        route.forEach(([x, z], i) => ctx[i ? 'lineTo' : 'moveTo'](...project(x, z)));
        ctx.lineJoin = ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(20,24,48,0.75)';
        ctx.lineWidth = 7 * u;
        ctx.stroke();
        ctx.strokeStyle = target?.drop ? '#47e27a' : JOB_TYPES[target?.job.type]?.css ?? '#ffd23f';
        ctx.lineWidth = 3.8 * u;
        ctx.stroke();
      }

      ctx.fillStyle = '#ffffff';
      for (const car of cars) {
        if (!car.active) continue;
        const [x, y] = project(car.x, car.z);
        if (x < 0 || y < 0 || x > size || y > size) continue;
        ctx.globalAlpha = 0.8;
        ctx.fillRect(x - 1.6 * u, y - 1.6 * u, 3.2 * u, 3.2 * u);
      }
      ctx.globalAlpha = 1;

      for (const t of tokens) {
        if (!t.mesh.visible) continue;
        const [x, y] = project(t.x, t.z);
        if (Math.hypot(x - c, y - c) > c - 8 * u) continue;
        ctx.fillStyle = '#ffd23f';
        ctx.strokeStyle = '#7a5200';
        ctx.lineWidth = u;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = (i % 2 ? 2.4 : 5.4) * u;
          const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
          ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Job pins, clamped to the rim when off-map
      const pin = (spot, color, square) => {
        let [x, y] = project(spot.x, spot.z);
        const dx = x - c;
        const dy = y - c;
        const d = Math.hypot(dx, dy);
        const limit = c - 9 * u;
        if (d > limit) {
          x = c + (dx / d) * limit;
          y = c + (dy / d) * limit;
        }
        const isTarget = target && target.spot === spot;
        const r = (isTarget ? 7 + Math.sin(time * 7) * 1.2 : 5.5) * u;
        ctx.fillStyle = color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2 * u;
        ctx.beginPath();
        if (square) ctx.rect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
        else ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      };
      if (state.carried.length < state.capacity) {
        for (const job of state.jobs) pin(job.pickup, JOB_TYPES[job.type].css, false);
      }
      for (const entry of state.carried) pin(entry.job.drop, '#2fc45f', true);

      // Player arrow
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#1a1f3d';
      ctx.lineWidth = 2.2 * u;
      ctx.beginPath();
      ctx.moveTo(c, c - 9 * u);
      ctx.lineTo(c + 6.5 * u, c + 7 * u);
      ctx.lineTo(c, c + 3.5 * u);
      ctx.lineTo(c - 6.5 * u, c + 7 * u);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // North marker
      const nx = c - sin * (c - 11 * u);
      const ny = c + cos * (c - 11 * u);
      ctx.fillStyle = '#1a1f3d';
      ctx.beginPath();
      ctx.arc(nx, ny, 8 * u, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = `${11 * u}px "Lilita One", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('N', nx, ny + u * 0.5);
    },
  };
}
