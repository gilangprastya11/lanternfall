// A timber-framed house: stone footing, plaster with patches of bare brick, a shingled roof with a small dormer window,
// gutters, ivy, a wood pile and a smoking chimney.
import * as THREE from 'three';
import { scene, MAT, Kit, lamps } from '../gfx.js';
import { heightAt } from './terrain.js';
import { obstacles, chimneys, barrel, crate, lantern, WOODL, IRON } from '../world.js';
import { leafy } from './trees.js';

const BEAM = 0x6a4226;
const STONE = 0x9a9184;
const BRICK = 0xa4604a;
const CREAM = 0xf2e6cf;
const LIT = 0xffc46a;
const METAL = { metal: 0.5, rough: 0.5 };
const [W, D, H] = [4, 4, 3]; // width, depth and height of the walls
const PITCH = 2.25; // height of the roof
const OVER = 0.42; // how far the roof reaches over the walls
const FRONT = D / 2 + 0.04;
const SLOPE = Math.atan2(PITCH, W / 2);
const LENGTH = Math.hypot(W / 2, PITCH) + OVER; // from the ridge down to the gutter
const sides = [-1, 1];

function walls(K, wall) {
  for (const s of [0, 1, 2, 3])
    for (let i = 0; i < 7; i++) {
      const a = -W / 2 + 0.28 + i * 0.573;
      const d = W / 2 + 0.03;
      const [x, z] = [
        [a, d],
        [d, a],
        [a, -d],
        [-d, a],
      ][s];
      const h = 0.32 + K.rng() * 0.2;
      K.box(s % 2 ? 0.26 : 0.55, h, s % 2 ? 0.55 : 0.26, STONE, x, h / 2, z, { jit: 0.16, m: 'stone' });
    }
  K.box(W, H, D, wall, 0, H / 2, 0, { grad: 0.3, jit: 0.02, b: 0.02, m: 'plaster' });
  const gable = [
    [-W / 2, 0],
    [W / 2, 0],
    [0, PITCH],
  ];
  K.plate(gable, D, wall, 0, H, 0, { bev: 0, grad: 0, jit: 0.02, m: 'plaster' });
  // the plaster has come off here and there
  for (const [x, y, z, turned] of [
    [-1.45, 0.62, FRONT - 0.03, false],
    [1.2, 2.72, -FRONT + 0.03, false],
    [W / 2 + 0.01, 0.62, -1.1, true],
    [-W / 2 - 0.01, 2.6, 1.0, true],
  ])
    for (let row = 0; row < 4; row++)
      for (let i = 0; i < 4 - (row > 2 ? 2 : row % 2); i++) {
        if (K.rng() < 0.06) continue;
        const along = (i - 1.4 + (row % 2) * 0.5) * 0.23;
        const size = turned ? [0.05, 0.112, 0.215] : [0.215, 0.112, 0.05];
        K.box(...size, BRICK, turned ? x : x + along, y + row * 0.125, turned ? z + along : z, {
          jit: 0.22,
          b: 0.015,
          m: 'stone',
        });
      }
}
function frame(K) {
  for (const e of sides) {
    for (const i of sides) {
      K.box(0.24, H, 0.24, BEAM, i * (W / 2 - 0.03), H / 2, e * (D / 2 - 0.03));
      K.box(0.14, 1.35, 0.1, BEAM, i * 0.98, H + 0.55, e * FRONT, { r: [0, 0, i * 0.62] });
      K.box(0.14, 1.75, 0.1, BEAM, e * FRONT, 2.15, i * 1.4, { r: [i * 0.55, 0, 0] });
      K.box(0.12, 0.5, 0.12, BEAM, i * (W / 2 - 0.12), H - 0.28, e * (FRONT + 0.14), { r: [e * 0.7, 0, 0] });
    }
    K.box(W + 0.1, 0.2, 0.14, BEAM, 0, H, e * FRONT);
    K.box(W, 0.16, 0.12, BEAM, 0, 1.32, e * FRONT);
    K.box(0.16, PITCH - 0.25, 0.12, BEAM, 0, H + PITCH / 2 - 0.1, e * FRONT);
    K.box(0.14, 0.2, D, BEAM, e * (W / 2 + 0.02), H, 0);
    K.box(0.12, 0.16, D, BEAM, e * (W / 2 + 0.04), 1.32, 0);
    // wooden pegs where the beams meet
    for (const x of [-1.86, 0, 1.86]) for (const y of [1.32, H]) K.ball(0.035, 0x3e2616, x, y, e * (FRONT + 0.08), { d: 0 });
  }
}
/** A point on the roof: side -1 or 1, down from the ridge, along the ridge, above the boards. */
const onRoof = (side, down, z, lift = 0) => [
  side * (Math.cos(SLOPE) * down + Math.sin(SLOPE) * lift),
  H + PITCH - Math.sin(SLOPE) * down + Math.cos(SLOPE) * lift,
  z,
];
function roofing(K, color) {
  const ROWS = 9;
  const COLS = 11;
  const wide = (D + OVER * 2) / COLS;
  const base = new THREE.Color(color);
  const tint = new THREE.Color();
  const moss = new THREE.Color(0x6f8f42);
  for (const side of sides) {
    K.box(LENGTH, 0.12, D + OVER * 2 - 0.1, 0x5a3622, ...onRoof(side, LENGTH / 2, 0), { r: [0, 0, -side * SLOPE] });
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS + (r % 2); c++) {
        const half = r % 2 && (c === 0 || c === COLS);
        const z = -D / 2 - OVER + (c + (r % 2 ? 0 : 0.5)) * wide + (half ? (c ? -0.25 : 0.25) * wide : 0);
        const down = ((r + 0.62) / ROWS) * LENGTH + (K.rng() - 0.5) * 0.05;
        tint.copy(base).multiplyScalar(0.78 + K.rng() * 0.42 - (r / ROWS) * 0.08);
        if (K.rng() < 0.07) tint.lerp(moss, 0.55);
        K.box(
          (LENGTH / ROWS) * 1.3,
          0.07,
          wide * (half ? 0.45 : 0.95),
          tint.getHex(),
          ...onRoof(side, down, z, 0.11 + K.rng() * 0.035),
          {
            r: [(K.rng() - 0.5) * 0.05, 0, -side * (SLOPE - 0.08)],
            b: 0.018,
            jit: 0.03,
            grad: 0.1,
            rough: 0.7,
            m: 'shingle',
          },
        );
      }
    gutter(K, side);
    for (let i = 0; i < 6; i++) {
      const at = onRoof(side, 0.5 + K.rng() * (LENGTH - 0.8), (K.rng() - 0.5) * 4, 0.16);
      K.ball(0.09 + K.rng() * 0.08, 0x5f7f3a, ...at, { s: [1.3, 0.45, 1.2], m: 'turf', top: 0x86a850, d: 0 });
    }
  }
  const ridge = 10;
  for (let i = 0; i < ridge; i++) {
    const z = -D / 2 - OVER + ((i + 0.5) / ridge) * (D + OVER * 2);
    K.cyl(0.2, 0.2, 0.52, 7, color, 0, H + PITCH + 0.09, z, { r: [Math.PI / 2, 0, 0], s: [1, 1, 0.72], jit: 0.12, m: 'shingle' });
  }
  for (const e of sides)
    for (const side of sides) {
      const [x, y] = onRoof(side, LENGTH / 2, 0, 0.03);
      K.box(LENGTH, 0.22, 0.12, BEAM, x, y, e * (D / 2 + OVER), { r: [0, 0, -side * SLOPE] });
    }
}
function gutter(K, side) {
  const [x, y] = onRoof(side, LENGTH, 0, 0.02);
  K.cyl(0.075, 0.075, D + OVER * 2, 7, IRON, x + side * 0.05, y - 0.05, 0, { r: [Math.PI / 2, 0, 0], ...METAL });
  const wall = side * (W / 2 + 0.12);
  const pipe = [
    [x + side * 0.05, y - 0.08, -D / 2 - 0.1],
    [wall, H - 0.35, -D / 2 + 0.1],
    [wall, 0.4, -D / 2 + 0.1],
    [wall + side * 0.2, 0.12, -D / 2 + 0.1],
  ];
  K.tube(pipe, 0.05, IRON, { seg: 14, ...METAL });
}
function chimney(K) {
  for (let i = 0; i < 9; i++) {
    const y = H + 0.7 + i * 0.2;
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2;
      const [x, z] = [1.05 + Math.sin(a) * 0.2, -0.9 + Math.cos(a) * 0.2];
      K.box(i % 2 ? 0.3 : 0.62, 0.17, 0.24, BRICK, x, y, z, { r: [0, a, 0], jit: 0.2, b: 0.02, m: 'stone' });
    }
  }
  K.box(0.84, 0.14, 0.84, STONE, 1.05, H + 2.52, -0.9, { m: 'stone' });
  K.cyl(0.17, 0.2, 0.34, 8, 0xb8704e, 1.05, H + 2.72, -0.9, { m: 'stone' });
}
function door(K, roof) {
  K.box(1.24, 2.0, 0.16, BEAM, 0, 1.0, FRONT);
  for (let i = 0; i < 4; i++) K.box(0.24, 1.76, 0.12, 0x3f7a6a, -0.375 + i * 0.25, 0.92, FRONT + 0.06, { jit: 0.1, m: 'wood' });
  for (const h of [0.45, 1.4]) {
    K.box(0.96, 0.09, 0.05, IRON, 0, h, FRONT + 0.13, METAL);
    for (const x of [-0.38, -0.12, 0.14, 0.4]) K.ball(0.03, IRON, x, h, FRONT + 0.16, { d: 0, ...METAL });
  }
  K.torus(0.075, 0.018, 0xf0c050, 0.32, 0.93, FRONT + 0.17, { metal: 0.8, rough: 0.3, b2: 10 });
  K.box(0.26, 0.26, 0.05, LIT, 0, 1.63, FRONT + 0.12, { em: -1.6, r: [0, 0, 0.785], b: 0.02 });
  K.box(1.7, 0.12, 0.95, STONE, 0, 0.06, FRONT + 0.45, { m: 'stone' });
  K.box(1.4, 0.14, 0.55, 0xaaa294, 0, 0.17, FRONT + 0.3, { m: 'stone' });
  // a small roof over the door
  for (let i = 0; i < 6; i++)
    K.box(0.3, 0.07, 0.9, roof, -0.75 + i * 0.3, 2.24 + (i % 2) * 0.015, FRONT + 0.34, {
      r: [0.38, 0, 0],
      jit: 0.12,
      m: 'shingle',
    });
  for (const s of sides) K.box(0.08, 0.5, 0.08, BEAM, s * 0.72, 2.0, FRONT + 0.22, { r: [0.8, 0, 0] });
}
/** A lit window with frame, shutters and a flower box. rot: which way it faces. */
function pane(K, x, y, z, rot, shutter) {
  const v = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const part = (w, h, d, color, dx, dy, dz, o = {}) => {
    v.set(dx, dy, dz).applyAxisAngle(up, rot);
    K.box(w, h, d, color, x + v.x, y + v.y, z + v.z, { ...o, r: [o.tip || 0, rot, 0] });
  };
  part(0.94, 1.0, 0.1, BEAM, 0, 0, 0);
  part(0.74, 0.8, 0.06, LIT, 0, 0, 0.05, { em: -2.4, rough: 0.15, b: 0, jit: 0, grad: 0 });
  for (const s of [-0.12, 0.12]) part(0.045, 0.8, 0.07, CREAM, s, 0, 0.07, { m: 'wood' });
  for (const s of [-0.13, 0.13]) part(0.74, 0.045, 0.07, CREAM, 0, s, 0.07, { m: 'wood' });
  part(1.12, 0.09, 0.2, BEAM, 0, 0.56, 0.08);
  for (const s of sides) {
    part(0.34, 0.96, 0.06, shutter, s * 0.67, 0, 0.05, { jit: 0.1, m: 'wood' });
    for (let i = 0; i < 5; i++)
      part(0.24, 0.05, 0.05, shutter, s * 0.67, -0.32 + i * 0.16, 0.09, { tip: 0.5, m: 'wood', jit: 0.12 });
  }
  part(1.0, 0.2, 0.26, WOODL, 0, -0.6, 0.15);
  for (let i = 0; i < 9; i++) {
    v.set(-0.42 + i * 0.105, -0.45 + (i % 3) * 0.03, 0.14 + (i % 2) * 0.09).applyAxisAngle(up, rot);
    const color = i % 2 ? 0x5a9a3a : [0xf0608c, 0xffc933, 0xffffff][i % 3];
    K.ball(i % 2 ? 0.1 : 0.065, color, x + v.x, y + v.y, z + v.z, { d: 0, m: 'leaf' });
  }
}
function dormer(K, wall, roof, side) {
  const at = side * 1.18;
  K.box(1.0, 0.95, 1.05, wall, at, H + 1.0, 0.75, { m: 'plaster', b: 0.02 });
  K.box(0.06, 0.62, 0.7, BEAM, at + side * 0.5, H + 1.05, 0.75);
  K.box(0.06, 0.48, 0.56, LIT, at + side * 0.53, H + 1.05, 0.75, { em: -2.4, b: 0, jit: 0, grad: 0 });
  K.box(0.07, 0.5, 0.05, CREAM, at + side * 0.55, H + 1.05, 0.75, { m: 'wood' });
  for (const s of sides)
    for (let i = 0; i < 4; i++)
      K.box(0.4, 0.07, 0.82, roof, side * (0.62 + i * 0.33), H + 1.66, 0.75 + s * 0.32, {
        r: [s * 0.62, 0, 0],
        jit: 0.14,
        m: 'shingle',
      });
}
function ivy(K, side) {
  const clumps = [];
  for (let i = 0; i < 9; i++) {
    const h = i * 0.3;
    clumps.push([side * (W / 2 + 0.02), 0.2 + h, 1.45 - Math.sin(i * 1.3) * 0.3 - h * 0.12, 0.34 - i * 0.02]);
  }
  leafy(K, clumps, 0x35702f, 0x7ab04c, 0, 0.13, 260);
}
function woodPile(K) {
  for (let row = 0; row < 4; row++)
    for (let i = 0; i < 6 - row; i++) {
      const y = 0.13 + row * 0.2;
      const x = -W / 2 - 0.42;
      const z = -1.2 + i * 0.235 + row * 0.117;
      K.cyl(0.115, 0.115, 0.62, 6, 0x6e4a2e, x, y, z, { r: [0, 0, Math.PI / 2], m: 'bark', jit: 0.15 });
      K.cyl(0.095, 0.095, 0.635, 6, 0xd8a868, x, y, z, { r: [0, 0, Math.PI / 2], m: 'wood', jit: 0.1 });
    }
}

export function house(x, z, ry, wall, roof, s = 1, collide = true, seed = 1) {
  const K = new Kit(seed);
  K.at(x, heightAt(x, z), z, ry, s);
  walls(K, wall);
  frame(K);
  roofing(K, roof);
  chimney(K);
  door(K, roof);
  for (const i of sides) pane(K, i * 1.32, 2.08, FRONT, 0, roof);
  pane(K, W / 2 + 0.05, 2.08, 0, Math.PI / 2, roof);
  pane(K, -W / 2 - 0.05, 2.08, 0, -Math.PI / 2, roof);
  pane(K, 0, 2.08, -FRONT, Math.PI, roof);
  dormer(K, wall, roof, seed % 2 ? 1 : -1);
  if (seed % 3) ivy(K, seed % 2 ? -1 : 1);
  woodPile(K);
  barrel(K, 1.7, 0, 2.45, 0.8);
  crate(K, -1.75, 0, 2.45, 0.6, 0.3);
  lantern(K, 0.92, 1.75, FRONT + 0.22, 0.6);
  scene.add(K.mesh(MAT.solid));

  const [c, n] = [Math.cos(ry), Math.sin(ry)];
  chimneys.push({ x: x + (1.05 * c - 0.9 * n) * s, y: (H + 2.9) * s, z: z + (-1.05 * n - 0.9 * c) * s });
  if (!collide) return;
  obstacles.push({ x, z, r: 2.85 * s });
  lamps.push({ x: x + (n * 2.7 + c * 0.9) * s, y: 1.8, z: z + (c * 2.7 - n * 0.9) * s });
}
