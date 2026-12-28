// Models of the raiders that joined later: slime mother, bomber, shaman and skeleton knight.
import * as THREE from 'three';
import { glow } from '../fx.js';
import { BUILD, rig, geo, put, pivot, eyes } from '../models.js';

const TAU = Math.PI * 2;
const STEEL = { metal: 0.75, rough: 0.36 };
const GOLD = { metal: 0.8, rough: 0.3 };
const BONE = 0xeae2cc;
const sides = [-1, 1];

// a hanging glow that belongs to a creature
function light(parent, color, size, o, x, y, z) {
  const g = glow(color, size, o);
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

function mother(e) {
  BUILD.slime(e, 2);
  // sits at twice the size of a normal slime, with a crown and babies inside
  e.parts.body.children[0].scale.setScalar(2.05);
  put(
    e.parts.body,
    geo('mother', K => {
      K.cyl(0.42, 0.36, 0.2, 9, 0xf0c050, 0, 2.02, 0, GOLD);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * TAU;
        K.cone(0.1, 0.3, 4, 0xf6d468, Math.sin(a) * 0.38, 2.22, Math.cos(a) * 0.38, GOLD);
      }
      for (const [x, y, z, r] of [
        [0.75, 0.95, 0.75, 0.2],
        [-0.85, 0.7, 0.68, 0.17],
        [0.2, 1.35, 0.98, 0.14],
        [-0.4, 1.4, 0.85, 0.12],
      ]) {
        K.ball(r, 0xffb0e4, x, y, z, { em: 0.7, d: 2, smooth: true });
      }
    }),
    e.mat,
  );
}

function bomber(e) {
  BUILD.goblin(e, 1);
  const p = e.parts;
  // a sack of bombs on the back and one in the hand
  const bomb = (K, x, y, z, r) => {
    K.ball(r, 0x24222c, x, y, z, { rough: 0.3 });
    K.cyl(0.03, 0.03, r * 0.9, 5, 0xc8a060, x, y + r, z, { r: [0.3, 0, 0.3] });
    K.ball(r * 0.22, 0xffc040, x - r * 0.25, y + r * 1.5, z + r * 0.25, { em: 4, d: 0 });
  };
  put(
    p.body,
    geo('bomber-b', K => {
      K.ball(0.36, 0x7a5230, 0, 0.86, -0.36, { s: [1, 1.1, 0.8], jit: 0.14 });
      bomb(K, -0.14, 1.2, -0.36, 0.15);
      bomb(K, 0.15, 1.24, -0.32, 0.13);
      K.box(0.07, 0.7, 0.04, 0x4a2f1c, 0.16, 0.86, 0.26, { r: [0, 0, 0.5] });
    }),
    e.mat,
  );
  put(
    p.head,
    geo('bomber-h', K => {
      K.box(0.5, 0.13, 0.1, 0x4a2f1c, 0, 0.27, 0.27);
      for (const s of sides) K.cyl(0.1, 0.1, 0.08, 9, 0xff9a3d, s * 0.13, 0.27, 0.32, { r: [1.57, 0, 0], em: 0.8 });
    }),
    e.mat,
  );
  put(
    p.armL,
    geo('bomber-a', K => bomb(K, 0, -0.62, 0.14, 0.17)),
    e.mat,
  );
}

function shaman(e) {
  BUILD.goblin(e, 0);
  const p = e.parts;
  put(
    p.body,
    geo('shaman-b', K => {
      K.add(new THREE.CylinderGeometry(0.32, 0.5, 0.78, 9), 0x5a3a86, 0, 0.6, 0, { s: [1, 1, 0.85], jit: 0.12 });
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * TAU;
        K.cone(0.05, 0.16, 4, BONE, Math.sin(a) * 0.36, 0.98, Math.cos(a) * 0.3, { r: [Math.PI, 0, 0] });
      }
    }),
    e.mat,
  );
  put(
    p.head,
    geo('shaman-h', K => {
      K.box(0.54, 0.4, 0.1, 0xe4d8bc, 0, 0.26, 0.3, { b: 0.04 });
      for (const s of sides) {
        K.box(0.12, 0.13, 0.04, 0x8aff5a, s * 0.13, 0.28, 0.36, { em: 2.6, b: 0.01 });
        K.box(0.05, 0.28, 0.03, 0xc0402c, s * 0.23, 0.24, 0.36, { b: 0 });
        K.tube(
          [
            [s * 0.2, 0.44, 0],
            [s * 0.42, 0.64, 0],
            [s * 0.36, 0.92, 0.04],
          ],
          0.045,
          0xd8cdb0,
          { a: 5 },
        );
      }
      for (let i = 0; i < 5; i++)
        K.cone(0.06, 0.5, 4, [0xc0402c, 0x4aa04a, 0xe0a030][i % 3], (i - 2) * 0.1, 0.66, -0.1, { r: [-0.3, 0, -(i - 2) * 0.25] });
    }),
    e.mat,
  );
  put(
    p.armL,
    geo('shaman-a', K => {
      K.cyl(0.035, 0.04, 1.7, 6, 0x6a4226, 0, -0.42, 0.22, { r: [0.12, 0, 0], jit: 0.12 });
      K.box(0.24, 0.22, 0.24, BONE, 0, 0.46, 0.33, { b: 0.06 });
      for (const s of sides) K.box(0.06, 0.07, 0.04, 0x8aff5a, s * 0.06, 0.47, 0.46, { em: 4, b: 0 });
    }),
    e.mat,
  );
  light(p.armL, 0x8aff5a, 1.3, 0.6, 0, 0.46, 0.33);
}

function knight(e) {
  const iron = 0x747c8c;
  rig(
    e,
    'knight',
    { hip: 0.68, lx: 0.17, neck: 1.34, ax: 0.42, sh: 1.24 },
    {
      torso: K => {
        K.add(new THREE.CylinderGeometry(0.36, 0.28, 0.64, 8), iron, 0, 1.0, 0, { s: [1, 1, 0.76], ...STEEL });
        K.box(0.09, 0.56, 0.08, 0x9aa4b6, 0, 1.02, 0.26, STEEL);
        K.box(0.6, 0.12, 0.44, 0x3a2a24, 0, 0.7, 0);
        for (let i = 0; i < 5; i++)
          K.box(0.16, 0.34, 0.05, i % 2 ? 0x5a2430 : 0x74303c, (i - 2) * 0.14, 0.5, 0.17 - Math.abs(i - 2) * 0.02);
        K.box(0.6, 0.9, 0.05, 0x5a2430, 0, 0.92, -0.27, { r: [0.12, 0, 0], jit: 0.1 });
        K.torus(0.24, 0.07, 0x9aa4b6, 0, 1.3, 0, { r: [1.5, 0, 0], b2: 10, ...STEEL });
      },
      leg: K =>
        K.box(0.19, 0.36, 0.2, iron, 0, -0.14, 0, STEEL)
          .box(0.22, 0.12, 0.25, 0x9aa4b6, 0, -0.32, 0.02, STEEL)
          .box(0.17, 0.28, 0.18, iron, 0, -0.48, 0, STEEL)
          .box(0.19, 0.1, 0.32, 0x4a5262, 0, -0.63, 0.05, STEEL),
      arm: (K, s) => {
        K.add(new THREE.SphereGeometry(0.23, 8, 4, 0, TAU, 0, 1.5), 0x9aa4b6, 0, 0, 0, STEEL);
        K.cyl(0.05, 0.055, 0.3, 6, BONE, 0, -0.17, 0);
        K.box(0.18, 0.26, 0.19, iron, 0, -0.42, 0, STEEL);
        K.box(0.13, 0.13, 0.14, BONE, 0, -0.6, 0);
        if (s < 0) return;
        K.cyl(0.035, 0.04, 0.26, 6, 0x3a2a24, 0, -0.6, 0.1, { r: [1.3, 0, 0] });
        K.box(0.3, 0.06, 0.08, 0xb08a40, 0, -0.57, 0.24, { r: [1.3, 0, 0], ...GOLD });
        K.plate(
          [
            [-0.07, 0],
            [-0.08, 0.7],
            [0, 0.92],
            [0.08, 0.7],
            [0.07, 0],
          ],
          0.05,
          0xb8c4d4,
          0,
          -0.56,
          0.26,
          { r: [1.3, 0, 0], ...STEEL },
        );
      },
      head: K => {
        K.box(0.42, 0.34, 0.4, BONE, 0, 0.22, 0.02, { b: 0.1 });
        K.box(0.27, 0.12, 0.26, BONE, 0, 0.04, 0.07);
        eyes(K, 0.1, 0.22, 0.225, 0.04, 0xff5a4a, 4);
        K.add(new THREE.SphereGeometry(0.31, 9, 5, 0, TAU, 0, 1.6), iron, 0, 0.26, 0, { ...STEEL });
        K.box(0.07, 0.34, 0.07, 0x9aa4b6, 0, 0.2, 0.27, STEEL);
        for (let i = 0; i < 4; i++)
          K.box(0.07, 0.24 - i * 0.03, 0.12, 0xa8323c, 0, 0.62 - i * 0.05, 0.12 - i * 0.12, { r: [-0.2 - i * 0.25, 0, 0] });
      },
    },
  );
  const shield = pivot(-0.05, -0.5, 0.2, e.parts.armL);
  put(
    shield,
    geo('knight-s', K => {
      K.plate(
        [
          [-0.38, 0.42],
          [-0.42, -0.05],
          [-0.24, -0.46],
          [0, -0.64],
          [0.24, -0.46],
          [0.42, -0.05],
          [0.38, 0.42],
          [0, 0.5],
        ],
        0.1,
        0x5a2430,
        0,
        0,
        0,
        { jit: 0.05 },
      );
      K.plate(
        [
          [-0.06, 0.4],
          [-0.06, -0.5],
          [0.06, -0.5],
          [0.06, 0.4],
        ],
        0.14,
        0xb8c0ca,
        0,
        0,
        0,
        STEEL,
      );
      K.box(0.72, 0.1, 0.14, 0xb8c0ca, 0, 0.08, 0, STEEL);
      K.ball(0.13, 0xd8a840, 0, 0.08, 0.08, { d: 1, ...GOLD });
    }),
    e.mat,
  );
  e.parts.shield = shield;
}

export { mother, bomber, shaman, knight };
