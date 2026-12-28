// Path finding: a flow field spreading out from the hero. The grid moves along with the hero, so the map can be any size.
import { obstacles } from '../world.js';
import { arena } from '../core/arena.js';
import { P } from '../core/state.js';

const N = 80; // cells of one metre
const HALF = N / 2;
const FAR = 48; // walls further from the hero than this are ignored
export const FF = { t: 0 };

const dist = new Int32Array(N * N);
const block = new Uint8Array(N * N);
const queue = new Int32Array(N * N);
let x0 = -HALF; // world position of the grid's corner
let z0 = -HALF;
let near = []; // walls around the hero

const NB = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];

function cell(x, z) {
  const i = Math.floor(x - x0);
  const j = Math.floor(z - z0);
  return i < 0 || j < 0 || i >= N || j >= N ? -1 : j * N + i;
}

function markWalls() {
  near = obstacles.filter(o => Math.hypot(o.x - P.x, o.z - P.z) < FAR);
  const lim = (arena.r - 0.4) ** 2;
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) block[j * N + i] = (x0 + i + 0.5) ** 2 + (z0 + j + 0.5) ** 2 > lim ? 1 : 0;
  for (const o of near) {
    const r = o.r + 0.45;
    for (let j = Math.max(0, Math.floor(o.z - r - z0)); j <= Math.min(N - 1, Math.floor(o.z + r - z0)); j++)
      for (let i = Math.max(0, Math.floor(o.x - r - x0)); i <= Math.min(N - 1, Math.floor(o.x + r - x0)); i++)
        if (Math.hypot(x0 + i + 0.5 - o.x, z0 + j + 0.5 - o.z) < r) block[j * N + i] = 1;
  }
}

export function ffCompute() {
  x0 = Math.floor(P.x) - HALF;
  z0 = Math.floor(P.z) - HALF;
  markWalls();
  dist.fill(-1);
  const start = cell(P.x, P.z);
  let head = 0;
  let tail = 0;
  dist[start] = 0;
  queue[tail++] = start;
  while (head < tail) {
    const c = queue[head++];
    const ci = c % N;
    const cj = (c / N) | 0;
    for (let k = 0; k < 8; k++) {
      const ni = ci + NB[k][0];
      const nj = cj + NB[k][1];
      if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue;
      const n = nj * N + ni;
      if (dist[n] !== -1 || block[n]) continue;
      if (k >= 4 && (block[cj * N + ni] || block[nj * N + ci])) continue; // no corner cutting
      dist[n] = dist[c] + 1;
      queue[tail++] = n;
    }
  }
}

function neighbours(c) {
  const ci = c % N;
  const cj = (c / N) | 0;
  return NB.map(([i, j]) => [ci + i, cj + j]).filter(([i, j]) => i >= 0 && j >= 0 && i < N && j < N);
}
function towards(i, j, x, z) {
  const dx = x0 + i + 0.5 - x;
  const dz = z0 + j + 0.5 - z;
  const l = Math.hypot(dx, dz) || 1;
  return [dx / l, dz / l];
}

/** Direction [dx, dz] towards the hero along the field, or null to go straight. */
export function ffDir(x, z) {
  const c = cell(x, z);
  if (c < 0) return null;
  let best = dist[c] >= 0 ? dist[c] : 1e9;
  let to = null;
  for (const [i, j] of neighbours(c)) {
    const d = dist[j * N + i];
    if (d >= 0 && d < best) {
      best = d;
      to = [i, j];
    }
  }
  return to && towards(...to, x, z);
}

/** For the autopilot: the hero's next step along the way to (tx, tz). */
export function ffDirFrom(tx, tz) {
  const t = cell(tx, tz);
  if (t < 0 || dist[t] < 0) return null;
  let best = 1e9;
  let to = null;
  for (const [i, j] of neighbours(cell(P.x, P.z))) {
    const d = dist[j * N + i];
    if (d < 0 || d > dist[t]) continue;
    const away = Math.hypot(x0 + i + 0.5 - tx, z0 + j + 0.5 - tz);
    if (away < best) {
      best = away;
      to = [i, j];
    }
  }
  return to && towards(...to, P.x, P.z);
}

/** Can you walk or shoot straight from one point to the other? */
export function clearLine(ax, az, bx, bz, pad) {
  const dx = bx - ax;
  const dz = bz - az;
  const len2 = dx * dx + dz * dz || 1;
  for (const o of near) {
    let t = ((o.x - ax) * dx + (o.z - az) * dz) / len2;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const px = ax + dx * t - o.x;
    const pz = az + dz * t - o.z;
    if (px * px + pz * pz < (o.r + pad) ** 2) return false;
  }
  return true;
}
