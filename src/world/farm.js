// The farm in the east: a red barn, rows of wheat and corn, pumpkins and a scarecrow.
import { MAT, Kit } from '../gfx.js';
import { house, hay, pumpkin, crate, barrel, inst, WOOD } from '../world.js';
import { yard } from './yard.js';

const FENCE = 0xa87444;

function crop(y, geo, x0, z0, cols, rows, gapX, gapZ, colors) {
  const list = [];
  const rng = new Kit(cols * rows).rng;
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      if (rng() < 0.08) continue;
      const jitter = () => (rng() - 0.5) * 0.24;
      list.push({
        x: y.x + x0 + i * gapX + jitter(),
        z: y.z + z0 + j * gapZ + jitter(),
        ry: rng() * 6,
        s: 0.8 + rng() * 0.45,
        c: colors[Math.floor(rng() * colors.length)],
      });
    }
  inst(geo, list, MAT.foliage);
}
function wheatGeo() {
  const K = new Kit(5);
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9;
    const x = Math.sin(a) * 0.12;
    const z = Math.cos(a) * 0.12;
    K.cone(0.022, 0.85, 3, 0xb8923a, x, 0.42, z, { r: [z, 0, -x], top: 0xe8c860, sway: v => v * 0.5 });
    K.cone(0.05, 0.26, 4, 0xe6bc4e, x * 1.5, 0.88, z * 1.5, { sway: 0.45, top: 0xffe08a });
  }
  return K.geo();
}
function cornGeo() {
  const K = new Kit(6);
  const bend = v => v * 0.25;
  K.cyl(0.03, 0.05, 1.7, 5, 0x5c8a34, 0, 0.85, 0, { sway: bend });
  for (let i = 0; i < 6; i++) {
    const a = i * 2.4;
    K.plate(
      [
        [0, 0],
        [0.32, 0.28],
        [0.62, 0.1],
        [0.32, 0.12],
      ],
      0.03,
      0x5f9a3a,
      0,
      0.35 + i * 0.2,
      0,
      { r: [0, a, 0], bev: 0, top: 0x8cc858, sway: bend },
    );
  }
  K.cone(0.09, 0.34, 6, 0xf2c14e, 0.08, 1.1, 0.06, { r: [0.2, 0, -0.3], sway: 0.25 });
  return K.geo();
}
function fence(K, x0, z0, x1, z1) {
  const len = Math.hypot(x1 - x0, z1 - z0);
  const n = Math.round(len / 2);
  const turn = Math.atan2(x1 - x0, z1 - z0) + Math.PI / 2;
  for (let i = 0; i <= n; i++)
    K.box(0.2, 1.1, 0.2, 0x8a5a34, x0 + ((x1 - x0) * i) / n, 0.55, z0 + ((z1 - z0) * i) / n, { jit: 0.1 });
  for (const h of [0.42, 0.84]) K.box(len, 0.13, 0.08, FENCE, (x0 + x1) / 2, h, (z0 + z1) / 2, { r: [0, turn, 0], jit: 0.1 });
}
function scarecrow(y, dx, dz) {
  const K = y.kit(31, dx, dz, 0.4);
  K.cyl(0.06, 0.08, 2.2, 6, WOOD, 0, 1.1, 0);
  K.box(1.9, 0.1, 0.1, WOOD, 0, 1.55, 0);
  K.box(0.62, 0.8, 0.36, 0x8a4a3a, 0, 1.35, 0, { jit: 0.12 });
  for (const s of [-1, 1]) {
    K.box(0.6, 0.26, 0.26, 0x8a4a3a, s * 0.55, 1.55, 0, { jit: 0.1 });
    for (let i = 0; i < 4; i++)
      K.cone(0.03, 0.3, 3, 0xe6bc4e, s * 0.95, 1.5 + i * 0.03, (i - 1.5) * 0.05, { r: [0, 0, s * -1.5] });
  }
  K.ball(0.3, 0xe0c080, 0, 2.05, 0, { d: 1 });
  K.cone(0.42, 0.55, 7, 0x6a4a2a, 0, 2.45, 0, { r: [0.1, 0, 0.12] });
  K.cyl(0.55, 0.58, 0.05, 9, 0x6a4a2a, 0, 2.22, 0);
  for (const s of [-1, 1]) K.box(0.07, 0.07, 0.04, 0xffb040, s * 0.11, 2.08, 0.28, { em: -3, b: 0 });
  y.show(K);
  y.block(dx, dz, 0.35);
}

export function farm() {
  const y = yard(1.12, 65.5, 13.5);
  house(y.x + 5, y.z - 8.5, -2.0, 0xb8402f, 0x5a4a44, 1.35, true, 91);
  crop(y, wheatGeo(), -11, -4, 15, 9, 0.62, 0.75, [0xffffff, 0xfff0d0, 0xf0e0c0]);
  crop(y, cornGeo(), -10, 5.5, 12, 6, 0.9, 1.05, [0xffffff, 0xe8ffd8]);
  const K = y.kit(30);
  for (let i = 0; i < 26; i++)
    pumpkin(K, 3 + (i % 6) * 1.35 + K.rng() * 0.5, 0, 3.5 + Math.floor(i / 6) * 1.5 + K.rng() * 0.5, 0.7 + K.rng() * 0.8);
  fence(K, -12, -5.2, -1.6, -5.2);
  fence(K, -12, -5.2, -12, 11.5);
  hay(K, 0.6, -2.2);
  hay(K, 1.7, -2.4);
  crate(K, 0.4, 0, -9.6, 0.95, 0.3);
  barrel(K, -0.7, 0, -9.3, 1);
  y.show(K);
  y.block(1.15, -2.3, 1.05);
  y.block(-0.1, -9.4, 1);
  scarecrow(y, -3.2, 3.6);
}
