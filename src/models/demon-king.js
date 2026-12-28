// The model of the Demon King: black armour, a crown of horns, a burning chest, and three weapons of which he holds one.
import * as THREE from 'three';
import { glow } from '../fx.js';
import { rig, geo, put, pivot, eyes } from '../models.js';

const TAU = Math.PI * 2;
const BLACK = 0x2a2430;
const DARK = 0x3c3442;
const TRIM = 0xa8432c;
const SKIN = 0x8a2f2c;
const HORN = 0x54443e;
const HOT = 0xff5a22;
const PLATE = { metal: 0.6, rough: 0.38 };
const EDGE = { metal: 0.75, rough: 0.3 };
const sides = [-1, 1];

function torso(K) {
  K.add(new THREE.CylinderGeometry(1.22, 0.78, 1.7, 10), BLACK, 0, 3.15, 0, { s: [1, 1, 0.74], top: DARK, ...PLATE });
  for (const s of sides) {
    K.box(0.86, 0.72, 0.3, DARK, s * 0.45, 3.5, 0.72, { r: [-0.16, s * 0.26, 0], b: 0.12, ...PLATE });
    K.box(0.9, 0.09, 0.1, TRIM, s * 0.45, 3.14, 0.86, { r: [-0.16, s * 0.26, s * 0.12], ...EDGE });
  }
  // the fire in his chest
  for (const [x, y, a, l] of [
    [0, 3.5, 0, 0.8],
    [-0.2, 3.28, 0.75, 0.5],
    [0.2, 3.3, -0.75, 0.5],
    [-0.26, 3.72, -0.7, 0.42],
    [0.26, 3.72, 0.7, 0.42],
    [0, 2.85, 0.1, 0.5],
  ])
    K.box(0.1, l, 0.12, HOT, x, y, 0.9 - (3.5 - y) * 0.1, { r: [-0.12, 0, a], em: 2.8, b: 0, jit: 0 });
  for (let i = 0; i < 3; i++)
    K.box(1.3 - i * 0.1, 0.2, 0.9, i % 2 ? BLACK : DARK, 0, 2.62 - i * 0.17, 0.06, { b: 0.06, ...PLATE });
  K.box(1.62, 0.26, 1.16, 0x3a1c18, 0, 2.12, 0, { b: 0.08 });
  K.box(0.46, 0.46, 0.2, 0xd8c8a8, 0, 2.12, 0.62, { b: 0.12 }); // a skull for a buckle
  for (const s of sides) K.box(0.11, 0.12, 0.05, HOT, s * 0.1, 2.15, 0.73, { em: 2.6, b: 0 });
  for (let i = 0; i < 7; i++) {
    const a = (i - 3) * 0.42;
    K.box(0.4, 0.95 - Math.abs(i - 3) * 0.06, 0.1, i % 2 ? DARK : BLACK, Math.sin(a) * 0.86, 1.62, Math.cos(a) * 0.62, {
      r: [-0.1, a, 0],
      ...PLATE,
    });
    K.box(0.42, 0.08, 0.12, TRIM, Math.sin(a) * 0.92, 1.18 + Math.abs(i - 3) * 0.05, Math.cos(a) * 0.68, {
      r: [-0.1, a, 0],
      ...EDGE,
    });
  }
  // fur and bones around the neck
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    K.cone(0.24, 0.62, 5, i % 2 ? 0x2c1c1e : 0x452a28, Math.sin(a) * 0.72, 4.02, Math.cos(a) * 0.56 - 0.06, {
      r: [Math.cos(a) * 1.9, 0, -Math.sin(a) * 1.9],
      jit: 0.15,
    });
  }
  for (let i = 0; i < 5; i++) K.cone(0.13, 0.85 - i * 0.08, 5, HORN, 0, 3.9 - i * 0.4, -0.86, { r: [-1.0, 0, 0] });
}
function leg(K, s) {
  K.box(0.62, 0.8, 0.68, BLACK, 0, -0.35, 0, { b: 0.14, ...PLATE });
  K.box(0.5, 0.62, 0.56, DARK, 0, -0.95, 0.02, { b: 0.1, ...PLATE });
  K.cone(0.2, 0.52, 5, TRIM, 0, -0.62, 0.42, { r: [0.9, 0, 0], ...EDGE });
  K.box(0.56, 0.09, 0.62, TRIM, 0, -1.2, 0.02, EDGE);
  K.box(0.62, 0.34, 1.02, BLACK, s * 0.02, -1.5, 0.14, { b: 0.1, ...PLATE });
  for (const q of sides) K.cone(0.09, 0.34, 4, HORN, q * 0.16, -1.54, 0.72, { r: [1.6, 0, 0] });
}
function arm(K, s) {
  K.ball(0.5, BLACK, 0, -0.05, 0, { d: 2, ...PLATE });
  K.box(0.5, 0.75, 0.54, SKIN, 0, -0.62, 0, { b: 0.14 });
  K.box(0.62, 0.8, 0.68, BLACK, 0, -1.28, 0, { b: 0.14, ...PLATE });
  for (const y of [-0.92, -1.62]) K.box(0.68, 0.1, 0.74, TRIM, 0, y, 0, EDGE);
  for (let i = 0; i < 3; i++) K.cone(0.09, 0.42, 5, HORN, s * 0.38, -1.05 - i * 0.24, 0, { r: [0, 0, -s * 1.9] });
  K.box(0.52, 0.46, 0.54, DARK, 0, -1.9, 0.02, { b: 0.12, ...PLATE });
  // shoulders like the jaws of something
  K.add(new THREE.SphereGeometry(0.78, 10, 5, 0, TAU, 0, 1.45), BLACK, s * 0.12, 0.04, 0, { s: [1.05, 0.95, 1.05], ...PLATE });
  K.torus(0.78, 0.07, TRIM, s * 0.12, 0.08, 0, { r: [1.57, 0, 0], b2: 14, ...EDGE });
  for (let i = 0; i < 4; i++)
    K.cone(0.16 - i * 0.02, 0.95 - i * 0.15, 5, HORN, s * (0.05 + i * 0.24), 0.98 - i * 0.2, -0.05, {
      r: [-0.15, 0, -s * (0.1 + i * 0.36)],
    });
}
function head(K) {
  K.box(0.86, 0.86, 0.84, SKIN, 0, 0.4, 0.06, { b: 0.2, top: 0xa8443a });
  K.box(0.62, 0.36, 0.56, SKIN, 0, 0.04, 0.2, { b: 0.12 });
  K.box(0.84, 0.17, 0.24, BLACK, 0, 0.62, 0.42, { b: 0.05, ...PLATE });
  for (const s of sides) {
    K.box(0.18, 0.7, 0.62, BLACK, s * 0.42, 0.28, 0.14, { r: [0, s * 0.1, 0], b: 0.06, ...PLATE });
    K.box(0.07, 0.3, 0.05, 0x5a1a1a, s * 0.23, 0.2, 0.48, { r: [0, 0, s * 0.3], b: 0 });
    K.cone(0.06, 0.3, 5, 0xf4e8d0, s * 0.15, 0.08, 0.5, { r: [0.1, 0, 0] });
    K.tube(
      [
        [s * 0.38, 0.72, 0],
        [s * 0.95, 0.86, -0.12],
        [s * 1.28, 1.35, 0.02],
        [s * 1.02, 1.95, 0.34],
      ],
      0.17,
      HORN,
      { a: 8, seg: 20 },
    );
    K.tube(
      [
        [s * 0.42, 0.4, -0.1],
        [s * 0.78, 0.3, -0.06],
        [s * 0.86, 0.02, 0.24],
      ],
      0.1,
      HORN,
      { a: 7, seg: 12 },
    );
  }
  eyes(K, 0.21, 0.46, 0.49, 0.07, 0xffd05a, 5, 0.55);
  K.box(0.34, 0.06, 0.05, 0x2a0c0c, 0, 0.0, 0.49, { b: 0 });
  K.cyl(0.5, 0.47, 0.22, 10, TRIM, 0, 0.86, 0.02, EDGE);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU;
    K.cone(
      0.1,
      0.55 + (i % 2) * 0.3,
      4,
      i % 2 ? HOT : TRIM,
      Math.sin(a) * 0.45,
      1.2 + (i % 2) * 0.12,
      0.02 + Math.cos(a) * 0.45,
      i % 2 ? { em: 2.2 } : EDGE,
    );
  }
}

// weapons point forward from the hand
const ahead = { r: [Math.PI / 2, 0, 0] };
const WEAPONS = {
  sword: [
    0xff3a4a,
    K => {
      K.cyl(0.075, 0.085, 1.05, 8, 0x3a1c18, 0, 0, -0.1, ahead);
      K.ball(0.16, HOT, 0, 0, -0.68, { em: 2 });
      K.plate(
        [
          [-0.85, 0.32],
          [-0.62, 0],
          [0.62, 0],
          [0.85, 0.32],
          [0.3, 0.2],
          [-0.3, 0.2],
        ],
        0.2,
        TRIM,
        0,
        0,
        0.4,
        { ...ahead, ...EDGE },
      );
      K.plate(
        [
          [-0.34, 0],
          [-0.42, 0.9],
          [-0.3, 1.1],
          [-0.36, 3.3],
          [0, 4.1],
          [0.36, 3.3],
          [0.3, 1.1],
          [0.42, 0.9],
          [0.34, 0],
        ],
        0.12,
        0x6a6070,
        0,
        0,
        0.5,
        { ...ahead, ...EDGE, bs: 0.05 },
      );
      K.box(0.14, 0.17, 3.0, 0xff3a4a, 0, 0, 2.2, { em: 2.6, b: 0 });
    },
  ],
  spear: [
    0xa45aff,
    K => {
      K.cyl(0.07, 0.07, 6.2, 8, 0x2c2030, 0, 0, 0.9, ahead);
      for (const z of [-1.6, 0.4, 2.6, 3.7]) K.cyl(0.11, 0.11, 0.18, 8, TRIM, 0, 0, z, { ...ahead, ...EDGE });
      K.cone(0.11, 0.5, 5, TRIM, 0, 0, -2.4, { r: [-Math.PI / 2, 0, 0], ...EDGE });
      K.plate(
        [
          [-0.1, 0],
          [-0.42, 0.42],
          [-0.2, 0.62],
          [0, 1.9],
          [0.2, 0.62],
          [0.42, 0.42],
          [0.1, 0],
        ],
        0.13,
        0x8a80a0,
        0,
        0,
        3.95,
        { ...ahead, ...EDGE, bs: 0.04 },
      );
      K.box(0.09, 0.17, 1.2, 0xa45aff, 0, 0, 4.7, { em: 3, b: 0 });
      for (const s of sides)
        K.tube(
          [
            [s * 0.1, 0, 3.9],
            [s * 0.6, 0, 4.2],
            [s * 0.55, 0, 4.7],
          ],
          0.06,
          0x8a80a0,
          { a: 5, seg: 9, ...EDGE },
        );
    },
  ],
  hammer: [
    0xff8a2a,
    K => {
      K.cyl(0.09, 0.1, 4.0, 8, 0x2c2020, 0, 0, 0.8, ahead);
      for (const z of [-1.1, 0.5, 1.7]) K.cyl(0.14, 0.14, 0.2, 8, TRIM, 0, 0, z, { ...ahead, ...EDGE });
      K.box(1.0, 1.7, 1.0, 0x4a4450, 0, 0, 2.9, { b: 0.14, ...PLATE });
      for (const s of sides) {
        K.box(1.16, 0.34, 1.16, TRIM, 0, s * 0.8, 2.9, { b: 0.08, ...EDGE });
        K.cone(0.3, 0.55, 4, 0x4a4450, 0, s * 1.22, 2.9, { r: [s < 0 ? Math.PI : 0, 0.78, 0], ...PLATE });
        K.box(0.12, 0.9, 0.5, 0xff8a2a, s * 0.5, 0, 2.9, { em: 2.6, b: 0 });
      }
      K.box(0.5, 0.9, 0.12, 0xff8a2a, 0, 0, 3.4, { em: 2.6, b: 0 });
    },
  ],
};
export const WEAPON_COLOR = Object.fromEntries(Object.entries(WEAPONS).map(([k, [color]]) => [k, color]));

function cape(e, body) {
  const parts = [];
  let parent = pivot(0, 3.85, -0.72, body);
  for (let i = 0; i < 4; i++) {
    parts.push(parent);
    put(
      parent,
      geo('king-c' + i, K => {
        const w = 1.7 + i * 0.22;
        K.box(w, 0.92, 0.09, [0x6a1a1c, 0x5c1618, 0x4c1214, 0x3a0e10][i], 0, -0.44, 0, { jit: 0.05 });
        if (i === 3)
          for (let k = 0; k < 7; k++)
            K.cone(0.17, 0.35 + (k % 3) * 0.16, 4, k % 2 ? 0x3a0e10 : HOT, ((k - 3) * w) / 7, -1.02, 0, {
              r: [Math.PI, 0, 0],
              s: [1, 1, 0.3],
              em: k % 2 ? 0 : 1.2,
            });
      }),
      e.mat,
    );
    parent = pivot(0, -0.88, 0, parent);
  }
  return parts;
}

export function demonKing(e) {
  const p = rig(
    e,
    'king',
    { hip: 1.72, lx: 0.44, neck: 4.12, nz: 0.12, ax: 1.32, sh: 3.72, k: 2.4, bob: 0.08 },
    { torso, leg, arm, head },
  );
  const heart = glow(HOT, 3, 0.45);
  heart.position.set(0, 3.45, 1);
  p.body.add(heart);
  p.cape = cape(e, p.body);
  p.hand = pivot(0, -1.95, 0.05, p.armR);
  p.weapons = {};
  for (const [name, [color, build]] of Object.entries(WEAPONS)) {
    const w = put(p.hand, geo('king-' + name, build), e.mat);
    const shine = glow(color, name === 'hammer' ? 3.4 : 2.4, 0.4);
    shine.position.z = { sword: 2.4, spear: 4.7, hammer: 2.9 }[name];
    w.add(shine);
    w.visible = name === 'sword';
    p.weapons[name] = w;
  }
}
