// Trees, bushes and ferns.
import * as THREE from 'three';
import { Kit } from '../gfx.js';

const TAU = Math.PI * 2;
const BARK = 0x73492b;
const geometry = (pos, nor) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return g;
};
/** A trunk that widens into roots at the foot. */
function trunk(K, r, h, color) {
  K.cyl(r * 0.55, r, h, 9, color, 0, h / 2 - 0.05, 0, { m: 'bark', jit: 0.05, round: [r * 5, h] });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU + K.rng();
    const [s, c] = [Math.sin(a) * r, Math.cos(a) * r];
    const root = [
      [s * 0.4, 0.5, c * 0.4],
      [s * 1.1, 0.16, c * 1.1],
      [s * 2.3, -0.06, c * 2.3],
    ];
    K.tube(root, r * 0.34, color, { m: 'bark', seg: 5, a: 6 });
  }
}

/** Fir: tiers of boughs that droop towards the tip, each with a jagged edge of needles. */
export function pineGeo(seed) {
  const K = new Kit(seed);
  const TIERS = 9;
  trunk(K, 0.22, 1.5, 0x5e3f28);
  const pos = [];
  const nor = [];
  const n = new THREE.Vector3();
  for (let l = 0; l < TIERS; l++) {
    const reach = 1.46 * (1 - l / (TIERS + 0.7));
    const y = 0.92 + l * 0.37;
    const boughs = Math.max(5, 12 - l);
    for (let i = 0; i < boughs; i++) {
      const a = ((i + (l % 2) * 0.5 + (K.rng() - 0.5) * 0.35) / boughs) * TAU;
      const len = reach * (0.86 + K.rng() * 0.26);
      const wide = (len * 3.3) / boughs;
      const [s, c] = [Math.sin(a), Math.cos(a)];
      // out: along the bough, side: across it, up: above the line it hangs along
      const point = (out, side, up) => {
        const droop = -0.4 * out * out * len + 0.16 * out * len + 0.1 * (TIERS - l) * 0.1;
        return [s * out * len + c * side * wide, y + droop + up * len, c * out * len - s * side * wide];
      };
      const add = (p, side, out) => {
        pos.push(...p);
        n.set(s * (0.5 + out) + c * side, 0.85, c * (0.5 + out) - s * side).normalize();
        nor.push(n.x, n.y, n.z);
      };
      const spine = [0.0, 0.34, 0.66, 1].map(t => point(t, 0, 0.16 * (1 - t * 0.7)));
      const edge = [0.12, 0.52, 0.34, 0.4, 0.2, 0]; // in and out: needles
      const along = [0.05, 0.42, 0.5, 0.74, 0.82, 1.04];
      for (const side of [-1, 1])
        for (let k = 0; k < 5; k++) {
          const top = spine[Math.min(3, Math.round((k / 5) * 3))];
          const next = spine[Math.min(3, Math.round(((k + 1) / 5) * 3))];
          add(top, 0, 0);
          add(point(along[k], side * edge[k], -0.03), side, along[k]);
          add(point(along[k + 1], side * edge[k + 1], -0.03), side, along[k + 1]);
          if (next === top) continue;
          add(top, 0, 0);
          add(point(along[k + 1], side * edge[k + 1], -0.03), side, along[k + 1]);
          add(next, 0, along[k + 1]);
        }
    }
  }
  const look = { m: 'leaf', top: 0x5aa84e, jit: 0.13, leafy: true, grad: 0.35 };
  K.add(geometry(pos, nor), 0x1d5a36, 0, 0, 0, { ...look, sway: h => h * h * 0.05 });
  K.cone(0.1, 0.55, 7, 0x2c7040, 0, 4.12, 0, { ...look, sway: 0.8 });
  return K.geo();
}

/** Broad tree: forked trunk and a full crown. Drawn pale, every copy gets its own leaf colour. */
export function roundGeo(seed) {
  const K = new Kit(seed);
  const sway = y => Math.max(0, y - 0.8) * 0.3;
  trunk(K, 0.24, 2.0, BARK);
  for (const [x, y, z] of [
    [-0.62, 2.35, 0.1],
    [0.66, 2.3, 0.12],
    [0.1, 2.5, -0.6],
    [0.05, 2.3, 0.62],
  ])
    K.tube(
      [
        [0, 1.2, 0],
        [x * 0.4, 1.7, z * 0.4],
        [x, y, z],
      ],
      0.075,
      BARK,
      { m: 'bark', seg: 6, a: 6 },
    );
  const crown = [
    [0, 2.55, 0, 1.0],
    [0.75, 2.2, 0.2, 0.68],
    [-0.72, 2.3, -0.1, 0.7],
    [0.1, 2.15, 0.75, 0.66],
    [-0.1, 2.3, -0.75, 0.68],
    [0.32, 3.15, 0.12, 0.66],
    [-0.4, 3.0, 0.25, 0.56],
  ];
  leafy(K, crown, 0x8a9a80, 0xffffff, sway, 0.2, 125);
  return K.geo();
}

/** Fills round clumps [x, y, z, radius] with leaves that are lit as one soft volume. */
export function leafy(K, clumps, low, high, sway, size = 0.2, density = 120) {
  const rng = K.rng;
  const pos = [];
  const nor = [];
  const mid = [0, 1, 2].map(i => clumps.reduce((sum, c) => sum + c[i], 0) / clumps.length);
  const [n, t, b, q] = Array.from({ length: 4 }, () => new THREE.Vector3());
  for (const [x, y, z, r] of clumps) {
    K.ball(r * 0.86, low, x, y, z, { m: 'leaf', jit: 0, grad: 0.5, sway, d: 1 });
    const count = Math.round(density * r * r * 1.7) + 8;
    for (let i = 0; i < count; i++) {
      const u = 1 - (2 * (i + 0.5)) / count;
      const a = i * 2.39996 + rng() * 0.5;
      const h = Math.sqrt(1 - u * u);
      n.set(Math.sin(a) * h, u, Math.cos(a) * h);
      const out = r * (0.86 + rng() * 0.16);
      const at = [x + n.x * out, y + n.y * out * 0.93, z + n.z * out];
      if (clumps.some(c => c[3] !== r && Math.hypot(at[0] - c[0], at[1] - c[1], at[2] - c[2]) < c[3] * 0.8)) continue;
      t.set(rng() - 0.5, rng() - 0.5, rng() - 0.5)
        .cross(n)
        .normalize();
      b.copy(n).cross(t).addScaledVector(n, 0.5).normalize();
      const s = size * (0.7 + rng() * 0.65);
      const p = (l, w, o) => ['x', 'y', 'z'].map((k, j) => at[j] + (b[k] * l + t[k] * w + n[k] * o) * s);
      const [A, B, C, D, M] = [p(-0.9, 0, 0), p(0, 0.55, 0.05), p(1.1, 0, 0.3), p(0, -0.55, 0.05), p(0, 0, 0.26)];
      pos.push(...A, ...B, ...M, ...B, ...C, ...M, ...C, ...D, ...M, ...D, ...A, ...M);
      q.set(at[0] - mid[0], (at[1] - mid[1]) * 1.1 + 0.25, at[2] - mid[2])
        .normalize()
        .lerp(n, 0.45)
        .normalize();
      for (let k = 0; k < 12; k++) nor.push(q.x, q.y, q.z);
    }
  }
  K.add(geometry(pos, nor), low, 0, 0, 0, { m: 'leaf', top: high, jit: 0.13, leafy: true, grad: 0.1, sway });
}
export function bushGeo() {
  const K = new Kit(8);
  const clumps = [
    [0, 0.35, 0, 0.5],
    [0.42, 0.27, 0.1, 0.36],
    [-0.38, 0.28, -0.1, 0.38],
    [0.05, 0.25, 0.4, 0.34],
  ];
  leafy(K, clumps, 0x4a8a38, 0x8cc858, 0.08, 0.15, 130);
  return K.geo();
}
/** Fern: arching fronds with pairs of small leaves. */
export function fernGeo() {
  const K = new Kit(9);
  const pos = [];
  const nor = [];
  for (let f = 0; f < 9; f++) {
    const a = (f / 9) * TAU + K.rng() * 0.4;
    const len = 0.5 + K.rng() * 0.25;
    const [s, c] = [Math.sin(a), Math.cos(a)];
    const at = (t, side) => {
      const out = t * len;
      return [s * out + c * side, 0.04 + Math.sin(t * 2.3) * len * 0.62, c * out - s * side];
    };
    for (let k = 1; k < 9; k++)
      for (const side of [-1, 1]) {
        const t = k / 9;
        pos.push(...at(t - 0.05, 0), ...at(t + 0.12, side * 0.17 * Math.sin(t * 2.8 + 0.2)), ...at(t + 0.06, 0));
        for (let i = 0; i < 3; i++) nor.push(s * 0.4 + c * side * 0.3, 0.9, c * 0.4 - s * side * 0.3);
      }
  }
  K.add(geometry(pos, nor), 0x2f6a30, 0, 0, 0, { m: 'leaf', top: 0x86c45a, jit: 0.12, leafy: true, sway: 0.25 });
  return K.geo();
}
