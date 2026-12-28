// The old graveyard in the west: crooked stones, a mausoleum with a green light, bare trees and candles.
import { lantern } from '../world.js';
import { yard, TAU } from './yard.js';

const STONE = 0x8c9096;
const DARK = 0x5c6068;
const MOSS = 0x5f7a4a;
const GREEN = 0x5aff9a;

function grave(K, x, z, kind, rng) {
  const lean = [(rng() - 0.5) * 0.22, (rng() - 0.5) * 0.3, (rng() - 0.5) * 0.2];
  const o = { r: lean, jit: 0.12, top: rng() < 0.4 ? MOSS : undefined };
  if (kind === 0) {
    K.box(0.78, 1.0, 0.2, STONE, x, 0.5, z, o);
    K.cyl(0.39, 0.39, 0.2, 10, STONE, x, 1.0, z, { r: [Math.PI / 2 + lean[0], 0, lean[2]], jit: 0.1 });
  } else if (kind === 1) {
    K.box(0.2, 1.5, 0.2, STONE, x, 0.75, z, o);
    K.box(0.86, 0.2, 0.2, STONE, x, 1.12, z, o);
  } else {
    K.box(0.5, 1.3, 0.5, STONE, x, 0.65, z, o);
    K.cone(0.42, 0.6, 4, DARK, x, 1.55, z, { r: [0, Math.PI / 4, 0] });
  }
  K.box(0.95, 0.14, 0.4, DARK, x, 0.07, z);
  K.ball(0.5, 0x5a4630, x, 0.02, z + 0.95, { s: [0.9, 0.35, 1.6], jit: 0.15, top: MOSS });
}
function bareTree(K, x, z, size) {
  const wood = 0x4a4048;
  const branch = (from, a, lean, len, thick, depth) => {
    const to = [
      from[0] + Math.sin(a) * Math.sin(lean) * len,
      from[1] + Math.cos(lean) * len,
      from[2] + Math.cos(a) * Math.sin(lean) * len,
    ];
    const mid = from.map((v, i) => (v + to[i]) / 2 + (i === 1 ? 0 : (K.rng() - 0.5) * 0.25));
    K.tube([from, mid, to], thick, wood, { a: 5, seg: 5, jit: 0.12 });
    if (!depth) return;
    for (let i = 0; i < 3; i++)
      branch(to, a + (i - 1) * 1.5 + K.rng() * 0.6, lean + 0.25 + K.rng() * 0.45, len * 0.66, thick * 0.58, depth - 1);
  };
  branch([x, 0, z], K.rng() * TAU, 0.1, 1.9 * size, 0.2 * size, 2);
}
function mausoleum(y, dx, dz) {
  const K = y.kit(41, dx, dz, 0.9);
  for (let i = 0; i < 3; i++) K.box(5.0 - i * 0.4, 0.22, 4.4 - i * 0.4, DARK, 0, 0.11 + i * 0.22, 0, { jit: 0.1 });
  K.box(3.6, 2.6, 3.0, STONE, 0, 1.95, -0.1, { jit: 0.05 });
  for (const s of [-1, 1]) for (const z of [1.55, -1.6]) K.cyl(0.2, 0.24, 2.6, 9, 0xa8acb0, s * 1.7, 1.95, z);
  K.box(4.4, 0.3, 3.9, DARK, 0, 3.4, 0);
  K.plate(
    [
      [-2.2, 0],
      [2.2, 0],
      [0, 1.2],
    ],
    3.8,
    STONE,
    0,
    3.55,
    0,
    { jit: 0.08 },
  );
  K.box(1.2, 1.9, 0.16, 0x2a2e34, 0, 1.6, 1.44);
  K.box(0.12, 1.7, 0.1, GREEN, 0, 1.6, 1.52, { em: 1.6, b: 0 });
  K.ball(0.24, GREEN, 0, 4.1, 1.95, { em: 2.2 });
  y.show(K);
  y.block(dx, dz, 2.7);
}

export function graveyard() {
  const y = yard(4.35, 65, 13.5);
  const K = y.kit(40);
  let i = 0;
  for (let row = 0; row < 4; row++)
    for (let col = 0; col < 6; col++) {
      if (K.rng() < 0.16) continue;
      const x = -8 + col * 3.1 + K.rng() * 0.7;
      const z = -6.5 + row * 4 + K.rng() * 0.7;
      if (x > 3 && z < -1) continue; // the mausoleum stands here
      grave(K, x, z, i++ % 3, K.rng);
      y.block(x, z, 0.5);
    }
  for (const [x, z, size] of [
    [-10.5, 1, 1.25],
    [10, 6.5, 1.1],
    [0.5, -10, 1.3],
    [-6, 10.5, 1],
  ]) {
    bareTree(K, x, z, size);
    y.block(x, z, 0.4);
  }
  for (const [x, z] of [
    [-3.4, -2.4],
    [2.6, 5.5],
    [-8.8, 6],
  ]) {
    K.box(0.12, 1.5, 0.12, 0x3a3742, x, 0.75, z);
    lantern(K, x, 1.8, z, 0.8);
    y.lamp(x, 1.7, z);
  }
  for (let c = 0; c < 22; c++)
    K.cyl(0.05, 0.06, 0.2, 5, 0xf0e8d0, 5.4 + K.rng() * 3.6, 0.1, -2 + K.rng() * 1.8, { top: 0xffd070, em: 0.7 });
  y.show(K);
  mausoleum(y, 6.5, -6);
}
