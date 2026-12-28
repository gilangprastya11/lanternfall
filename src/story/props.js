// Things the scenes need: the mending stone, a lit window with a child behind it, and what the last fight leaves on the hero.
import * as THREE from 'three';
import { MAT } from '../gfx.js';
import { geo, put } from '../models.js';
import { glow, puff, setO } from '../fx.js';
import { rand } from '../core/util.js';

const TIMBER = 0x4a2f20;
const sides = [-1, 1];

/** A green stone that fits into a hand. */
export function mendingStone() {
  const g = new THREE.Group();
  put(
    g,
    geo('story-stone', K => {
      K.add(new THREE.OctahedronGeometry(0.11), 0x4affa8, 0, 0, 0, { em: 1.9, s: [1, 1.5, 0.85], jit: 0.2 });
      K.torus(0.1, 0.018, 0xe0b050, 0, 0, 0, { r: [1.57, 0, 0], b2: 10, metal: 0.8, rough: 0.3 });
    }),
    MAT.prop,
  );
  const light = glow(0x5affb0, 1.1, 0.7);
  g.add(light);
  g.userData.shine = (size, o) => {
    light.scale.setScalar(size * 0.5);
    setO(light, o);
  };
  return g;
}
export function purse() {
  const g = new THREE.Group();
  put(
    g,
    geo('story-purse', K =>
      K.ball(0.11, 0x7a4a2a, 0, 0, 0, { s: [1, 1.1, 0.9] })
        .cyl(0.05, 0.075, 0.08, 7, 0x8a5a34, 0, 0.12, 0)
        .torus(0.055, 0.015, 0xe0b050, 0, 0.1, 0, { r: [1.57, 0, 0], b2: 8 }),
    ),
    MAT.prop,
  );
  return g;
}

/** What a traveller carries: a pack with a rolled blanket, worn on the back. */
export function backpack() {
  const g = new THREE.Group();
  put(
    g,
    geo('story-pack', K => {
      K.box(0.56, 0.6, 0.3, 0x8a5e36, 0, 0, 0, { b: 0.09, m: 'cloth', jit: 0.05 });
      K.box(0.6, 0.26, 0.34, 0x6e4526, 0, 0.2, 0, { b: 0.08 });
      K.box(0.34, 0.24, 0.12, 0x7a5230, 0, -0.14, -0.19, { b: 0.04, m: 'cloth' });
      K.cyl(0.13, 0.13, 0.78, 12, 0x3f7a74, 0, 0.42, -0.02, { r: [0, 0, 1.57], m: 'cloth' });
      for (const s of sides) {
        K.torus(0.135, 0.022, 0x4a2f20, s * 0.22, 0.42, -0.02, { r: [0, 1.57, 0], b2: 10 });
        K.box(0.05, 0.4, 0.03, 0x4a2f20, s * 0.17, 0.08, -0.18);
        K.box(0.07, 0.07, 0.03, 0xd8b050, s * 0.17, 0.06, -0.2, { metal: 0.8, rough: 0.3 });
      }
      K.cyl(0.07, 0.07, 0.2, 9, 0xb8bcc4, 0.36, -0.12, 0, { metal: 0.7, rough: 0.35 }); // a tin cup
    }),
    MAT.prop,
  );
  return g;
}
export function broom() {
  const g = new THREE.Group();
  put(
    g,
    geo('story-broom', K => {
      K.cyl(0.025, 0.025, 1.5, 7, 0x9a6a3a, 0, -0.25, 0);
      K.cone(0.17, 0.42, 9, 0xd8b050, 0, -1.1, 0, { m: 'hair', jit: 0.12 });
      K.torus(0.07, 0.02, 0xb8402f, 0, -0.93, 0, { r: [1.57, 0, 0], b2: 8 });
    }),
    MAT.prop,
  );
  return g;
}
/** A flat basket full of fruit or bread, carried in front with both hands. */
export function basket(colors = [0xd8433a, 0xf2a53a, 0x8fbf3a]) {
  const g = new THREE.Group();
  put(
    g,
    geo('story-basket' + colors[0], K => {
      K.cyl(0.3, 0.23, 0.2, 14, 0xb98a4a, 0, 0, 0, { m: 'hair', jit: 0.1 });
      K.torus(0.3, 0.032, 0x9a6a34, 0, 0.1, 0, { r: [1.57, 0, 0], b2: 14 });
      for (let i = 0; i < 9; i++) {
        const [a, r] = [i * 2.4, i ? 0.17 : 0];
        K.ball(0.09, colors[i % colors.length], Math.sin(a) * r, 0.13 + (i ? 0 : 0.05), Math.cos(a) * r, { rough: 0.4 });
      }
    }),
    MAT.prop,
  );
  return g;
}
export function anvil() {
  const g = new THREE.Group();
  put(
    g,
    geo('story-anvil', K => {
      K.cyl(0.34, 0.4, 0.5, 12, 0x7a4c2c, 0, 0.25, 0);
      K.box(0.34, 0.14, 0.3, 0x4a4a54, 0, 0.56, 0, { metal: 0.6, rough: 0.4 });
      K.box(0.62, 0.17, 0.3, 0x5a5a66, 0, 0.72, 0, { metal: 0.6, rough: 0.4 });
      K.cone(0.11, 0.34, 8, 0x5a5a66, 0.44, 0.74, 0, { r: [0, 0, -1.57], metal: 0.6, rough: 0.4 });
      K.box(0.3, 0.035, 0.07, 0xff7a2a, -0.05, 0.825, 0, { em: 2.4 });
    }),
    MAT.prop,
  );
  return g;
}
export function hammer() {
  const g = new THREE.Group();
  put(
    g,
    geo('story-hammer', K => {
      K.cyl(0.028, 0.028, 0.5, 7, 0x8a5a34, 0, 0, 0.18, { r: [1.57, 0, 0] });
      K.box(0.12, 0.24, 0.13, 0x6a6a74, 0, 0, 0.42, { metal: 0.6, rough: 0.4 });
    }),
    MAT.prop,
  );
  return g;
}

/** The front of a house with one lit window. The window is at 0, 1.6 and looks towards +z. */
export function windowWall() {
  const g = new THREE.Group();
  put(
    g,
    geo('story-wall', K => {
      const wall = (w, h, x, y) => K.box(w, h, 0.3, 0xd8c4a0, x, y, -0.15, { jit: 0.05, b: 0.02, m: 'plaster' });
      wall(4, 4.6, -2.75, 1.9);
      wall(4, 4.6, 2.75, 1.9);
      wall(1.5, 1.35, 0, 0.27);
      wall(1.5, 1.8, 0, 3.3);
      for (const x of [-4.4, -2.1, 2.1, 4.4]) K.box(0.26, 4.6, 0.4, TIMBER, x, 1.9, -0.12);
      for (const y of [-0.3, 3.05]) K.box(9.4, 0.26, 0.42, TIMBER, 0, y, -0.12);
      for (const s of sides) {
        K.box(0.17, 1.62, 0.44, TIMBER, s * 0.8, 1.68, -0.1);
        // shutters, wide open
        K.box(0.72, 1.44, 0.09, 0x3f7a74, s * 1.28, 1.68, 0.12, { r: [0, s * 0.22, 0], jit: 0.08 });
        for (let i = 0; i < 5; i++) K.box(0.6, 0.05, 0.12, 0x2f5f5a, s * 1.28, 1.16 + i * 0.26, 0.13, { r: [0, s * 0.22, 0] });
        K.box(0.3, 1.25, 0.04, 0xc8503a, s * 0.58, 1.72, -0.34, { r: [0, 0, s * 0.07], m: 'cloth', jit: 0.08 });
      }
      K.box(1.82, 0.16, 0.5, TIMBER, 0, 2.44, -0.08);
      K.box(1.95, 0.14, 0.62, TIMBER, 0, 0.94, 0.0);
      K.box(0.055, 0.4, 0.06, TIMBER, 0, 2.2, -0.02);
      K.box(1.5, 0.05, 0.06, TIMBER, 0, 2.02, -0.02);
      // the room behind
      K.box(3.4, 3, 0.1, 0xc88848, 0, 1.7, -2.4, { em: 0.35, m: 'plaster' });
      K.box(0.34, 0.42, 0.34, 0xffd890, 0.95, 2.2, -1.7, { em: 3 });
      K.box(1.3, 0.09, 0.3, TIMBER, -0.55, 2.05, -2.2);
      for (let i = 0; i < 5; i++) K.box(0.13, 0.32, 0.2, [0x8a3a30, 0x3a6a5a, 0xc8a040][i % 3], -1 + i * 0.2, 2.26, -2.2);
      // a flower box, trampled by nobody yet
      K.box(1.5, 0.24, 0.3, 0x7a4c2c, 0, 0.72, 0.34);
      for (let i = 0; i < 9; i++)
        K.ball(0.09, [0xe85a5a, 0xf2c84a, 0xe88ab8][i % 3], -0.64 + i * 0.16, 0.92 + (i % 2) * 0.05, 0.36, { d: 1 });
    }),
    MAT.solid,
  );
  const lamp = glow(0xffb860, 3.4, 0.5);
  lamp.position.set(0.95, 2.2, -1.5);
  g.add(lamp);
  return g;
}

/** Scratches, blood and sweat after the last fight. Returns what to remove again. */
export function wounds(hero) {
  const add = (parent, name, build) => put(parent, geo('hurt-' + name, build), MAT.prop, false);
  const RED = 0x9a1f1c;
  const flat = { b: 0, jit: 0.05, grad: 0, rough: 0.35 };
  const list = [
    add(hero.head, 'face', K => {
      K.box(0.022, 0.25, 0.02, RED, -0.2, 0.32, 0.29, { ...flat, r: [0, 0, 0.35] });
      K.box(0.018, 0.16, 0.02, RED, 0.24, 0.24, 0.285, { ...flat, r: [0, 0, -0.6] });
      K.box(0.05, 0.13, 0.02, 0x7c1614, 0.1, 0.52, 0.285, flat);
      K.box(0.026, 0.15, 0.02, 0x7c1614, 0.115, 0.42, 0.292, flat);
      K.box(0.03, 0.07, 0.02, 0x8a1a18, 0.04, 0.12, 0.29, flat);
      for (const [x, y] of [
        [-0.07, 0.5],
        [0.2, 0.4],
        [-0.25, 0.18],
        [0.02, 0.05],
      ])
        K.ball(0.017, 0xe8f6ff, x, y, 0.295, { em: 0.5, rough: 0.05, d: 1 });
    }),
    add(hero.body, 'chest', K => {
      for (const [x, y, a, l] of [
        [-0.14, 1.36, 0.5, 0.34],
        [0.16, 1.14, -0.7, 0.28],
        [-0.2, 1.08, 0.2, 0.2],
      ])
        K.box(0.045, l, 0.02, 0x7c1614, x, y, 0.35, { ...flat, r: [0, 0, a] });
    }),
    ...['armL', 'armR'].map(k =>
      add(hero[k].userData.el, 'arm', K =>
        K.box(0.04, 0.2, 0.02, RED, 0.03, -0.16, 0.135, { ...flat, r: [0, 0, 0.5] }).box(
          0.05,
          0.1,
          0.02,
          0x7c1614,
          -0.05,
          -0.29,
          0.13,
          flat,
        ),
      ),
    ),
  ];
  return list;
}
/** Skin over the eyes. */
export function closedEyes(hero) {
  return put(
    hero.head,
    geo('hurt-lids', K => {
      for (const s of sides) {
        K.box(0.125, 0.165, 0.045, 0xeebf98, s * 0.145, 0.34, 0.281, { b: 0.02 });
        K.box(0.11, 0.022, 0.02, 0x5a3020, s * 0.145, 0.285, 0.306, { b: 0 });
      }
    }),
    MAT.prop,
    false,
  );
}
/** Warm air from somebody who is out of breath. */
export function breathe(a, dt) {
  if (Math.random() > dt * 5) return;
  puff(
    'smoke',
    a.x + Math.sin(a.face) * 0.4,
    1.75,
    a.z + Math.cos(a.face) * 0.4,
    0xb8a8b0,
    1,
    0.12,
    0.35,
    0.9,
    0.25,
    0,
    0,
    Math.sin(a.face) * 0.5,
    Math.cos(a.face) * 0.5,
  );
}
export const sparksAround = (a, color, n = 1) => {
  for (let i = 0; i < n; i++)
    puff('spark', a.x + rand(-0.8, 0.8), rand(0.1, 0.5), a.z + rand(-0.8, 0.8), color, 1, 0.2, 0.15, 1.1, 2, -0.6);
};
