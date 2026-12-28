// Models of the pets. The dragon is still in models.js.
import * as THREE from 'three';
import { lit, scene } from '../gfx.js';
import { glow } from '../fx.js';
import { geo, put, pivot, eyes } from '../models.js';

const sides = [-1, 1];

function shell() {
  const g = new THREE.Group();
  g.visible = false;
  scene.add(g);
  const body = new THREE.Group();
  g.add(body);
  return { g, body, mat: lit({ char: true }), x: 0, y: 0, z: 0, face: 0 };
}

export function buildFox() {
  const pet = shell();
  const { body, mat } = pet;
  const c = 0xe8762a;
  const pale = 0xfff0d8;
  put(
    body,
    geo('fox-b', K => {
      K.box(0.3, 0.3, 0.66, c, 0, 0.42, 0, { b: 0.1, top: 0xf89a48 });
      K.box(0.22, 0.18, 0.3, pale, 0, 0.36, 0.24, { b: 0.06 });
    }),
    mat,
  );
  pet.head = pivot(0, 0.62, 0.38, body);
  put(
    pet.head,
    geo('fox-h', K => {
      K.box(0.34, 0.28, 0.28, c, 0, 0.02, 0.02, { b: 0.08, top: 0xf89a48 });
      K.cone(0.11, 0.3, 5, pale, 0, -0.04, 0.27, { r: [1.57, 0, 0] });
      K.ball(0.035, 0x1c1418, 0, -0.03, 0.42, { d: 0 });
      for (const s of sides) {
        K.cone(0.085, 0.24, 4, c, s * 0.12, 0.25, 0, { r: [0, 0, -s * 0.18] });
        K.cone(0.045, 0.13, 4, 0x2a1a18, s * 0.12, 0.23, 0.035, { r: [0, 0, -s * 0.18] });
        K.ball(0.035, 0x1c1418, s * 0.1, 0.05, 0.17, { d: 0 });
      }
    }),
    mat,
  );
  pet.legs = [
    [-0.1, 0.24],
    [0.1, 0.24],
    [-0.1, -0.24],
    [0.1, -0.24],
  ].map(([x, z]) => {
    const p = pivot(x, 0.32, z, body);
    put(
      p,
      geo('fox-l', K => K.box(0.1, 0.22, 0.11, c, 0, -0.08, 0).box(0.1, 0.12, 0.12, 0x3a2420, 0, -0.24, 0.01)),
      mat,
    );
    return p;
  });
  pet.tail = pivot(0, 0.48, -0.32, body);
  put(
    pet.tail,
    geo('fox-t', K => {
      K.ball(0.17, c, 0, 0.06, -0.2, { s: [0.8, 0.8, 1.5] });
      K.cone(0.14, 0.34, 6, 0xffc040, 0, 0.12, -0.52, { r: [-1.4, 0, 0], em: 2.4, jit: 0.3 });
    }),
    mat,
  );
  const flame = glow(0xff8a2a, 1.2, 0.6);
  flame.position.set(0, 0.12, -0.5);
  pet.tail.add(flame);
  return pet;
}

export function buildOwl() {
  const pet = shell();
  const { body, mat } = pet;
  const c = 0xb8d8f0;
  const deep = 0x6f9ec8;
  put(
    body,
    geo('owl-b', K => {
      K.ball(0.3, c, 0, 0, 0, { d: 2, s: [0.95, 1.15, 0.9], top: 0xf0faff });
      for (let i = 0; i < 6; i++)
        K.box(0.07, 0.05, 0.03, deep, ((i % 3) - 1) * 0.12, 0.02 - Math.floor(i / 3) * 0.13, 0.27, { r: [0, 0, 0.78], b: 0 });
      K.ball(0.27, c, 0, 0.34, 0.03, { d: 2, top: 0xf0faff });
      for (const s of sides) {
        K.cyl(0.115, 0.115, 0.05, 12, 0xf8fdff, s * 0.115, 0.36, 0.25, { r: [1.57, 0, 0] });
        K.ball(0.065, 0x2a6ad0, s * 0.115, 0.36, 0.29, { em: 1.6, d: 1, s: [1, 1, 0.5] });
        K.cone(0.06, 0.2, 4, deep, s * 0.17, 0.6, 0.04, { r: [0, 0, -s * 0.35] });
        K.box(0.07, 0.05, 0.12, 0xf0b040, s * 0.1, -0.34, 0.08);
      }
      K.cone(0.045, 0.12, 4, 0xf0b040, 0, 0.28, 0.31, { r: [2.4, 0, 0] });
      K.plate(
        [
          [-0.12, 0],
          [-0.17, -0.3],
          [0, -0.38],
          [0.17, -0.3],
          [0.12, 0],
        ],
        0.04,
        deep,
        0,
        -0.18,
        -0.24,
        { r: [0.5, 0, 0] },
      );
    }),
    mat,
  );
  const wing = s => {
    const w = pivot(s * 0.24, 0.1, 0, body);
    put(
      w,
      geo('owl-w' + s, K => {
        K.plate(
          [
            [0, 0.14],
            [s * 0.42, 0.2],
            [s * 0.7, 0.02],
            [s * 0.6, -0.12],
            [s * 0.45, -0.18],
            [s * 0.25, -0.2],
            [0, -0.16],
          ],
          0.05,
          deep,
          0,
          0,
          0,
          { r: [-1.57, 0, 0], top: c },
        );
      }),
      mat,
    );
    return w;
  };
  pet.wl = wing(-1);
  pet.wr = wing(1);
  const cold = glow(0x9fdcff, 1.6, 0.35);
  body.add(cold);
  return pet;
}

export function buildWisp() {
  const pet = shell();
  const { body, mat } = pet;
  put(
    body,
    geo('wisp-b', K => {
      K.ball(0.15, 0xfff2b8, 0, 0, 0, { em: 3.5, d: 2 });
      K.torus(0.24, 0.02, 0xffd98a, 0, 0, 0, { em: 1.5, b2: 20, r: [1.2, 0, 0] });
    }),
    mat,
    false,
  );
  const wing = s => {
    const w = pivot(s * 0.08, 0.04, -0.04, body);
    put(
      w,
      geo('wisp-w' + s, K =>
        K.plate(
          [
            [0, 0],
            [s * 0.2, 0.28],
            [s * 0.38, 0.24],
            [s * 0.3, 0.02],
            [s * 0.18, -0.16],
          ],
          0.02,
          0xfff6d8,
          0,
          0,
          0,
          { em: 1.2, bev: 0 },
        ),
      ),
      mat,
      false,
    );
    return w;
  };
  pet.wl = wing(-1);
  pet.wr = wing(1);
  body.add(glow(0xffe08a, 2.1, 0.9));
  return pet;
}

export function buildPebble() {
  const pet = shell();
  const { body, mat } = pet;
  const stone = 0x9aa2b8;
  put(
    body,
    geo('pebble-b', K => {
      K.rock(0.42, stone, 0, 0.66, 0, { s: [1.1, 0.95, 0.9], top: 0xb8c0d0 });
      K.box(0.4, 0.28, 0.34, stone, 0, 1.08, 0.05, { b: 0.09, top: 0xc4ccda });
      eyes(K, 0.1, 1.1, 0.23, 0.045, 0x7fe8ff, 3.5);
      K.ball(0.24, 0x7ab04a, -0.05, 1.26, 0, { s: [1, 0.4, 0.9] });
      K.tube(
        [
          [0, 1.3, 0],
          [0.02, 1.44, 0],
          [0.09, 1.52, 0],
        ],
        0.02,
        0x4a7a2a,
        { a: 4 },
      );
      K.ball(0.06, 0xff8fb1, 0.09, 1.54, 0, { d: 0, em: 0.4 });
      K.box(0.08, 0.3, 0.06, 0x6fe8ff, 0, 0.68, 0.38, { r: [0, 0, 0.5], em: 1.6, b: 0 });
    }),
    mat,
  );
  const limb = (x, y, name, build) => {
    const p = pivot(x, y, 0, body);
    put(p, geo(name, build), mat);
    return p;
  };
  const arm = K => K.rock(0.16, stone, 0, -0.08, 0).rock(0.22, 0x848ca4, 0, -0.38, 0.03);
  const leg = K => K.rock(0.18, 0x848ca4, 0, -0.14, 0.02);
  pet.armL = limb(-0.5, 0.84, 'pebble-a', arm);
  pet.armR = limb(0.5, 0.84, 'pebble-a', arm);
  pet.legs = [limb(-0.2, 0.34, 'pebble-l', leg), limb(0.2, 0.34, 'pebble-l', leg)];
  return pet;
}
