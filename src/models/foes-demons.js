// Models of the demon realm: the hellhound and the fiend, a horned guard with a burning cleaver.
import * as THREE from 'three';
import { glow } from '../fx.js';
import { rig, geo, put, pivot, eyes } from '../models.js';

const TAU = Math.PI * 2;
const HOT = 0xff6a22;
const HORN = 0x4a3a38;
const IRON = { metal: 0.65, rough: 0.42 };
const sides = [-1, 1];

function hound(e) {
  const fur = 0x2c2024;
  const pale = 0x55383a;
  const body = new THREE.Group();
  body.rotation.order = 'YXZ';
  e.g.add(body);
  put(
    body,
    geo('hound-b', K => {
      K.box(0.5, 0.48, 1.05, fur, 0, 0.8, -0.05, { b: 0.14, top: pale });
      K.box(0.68, 0.68, 0.6, fur, 0, 0.88, 0.36, { b: 0.18, top: pale });
      // the fire inside shows between the ribs
      for (const s of sides)
        for (let i = 0; i < 4; i++)
          K.box(0.03, 0.3, 0.05, HOT, s * 0.255, 0.8, -0.02 - i * 0.13, { r: [0.25, 0, 0], em: 2.2, b: 0 });
      for (let i = 0; i < 8; i++)
        K.cone(0.1 - i * 0.004, 0.46 - i * 0.03, 4, i % 2 ? HOT : HORN, 0, 1.24 - i * 0.03, 0.58 - i * 0.16, {
          r: [-0.7, 0, 0],
          em: i % 2 ? 1.8 : 0,
        });
    }),
    e.mat,
  );
  const head = pivot(0, 1.08, 0.7, body);
  put(
    head,
    geo('hound-h', K => {
      K.box(0.46, 0.4, 0.42, fur, 0, 0.04, 0.05, { b: 0.1, top: pale });
      K.box(0.28, 0.16, 0.42, pale, 0, 0.03, 0.4, { b: 0.05 });
      K.box(0.24, 0.09, 0.38, fur, 0, -0.15, 0.34, { r: [0.25, 0, 0], b: 0.03 });
      K.box(0.18, 0.06, 0.3, HOT, 0, -0.07, 0.36, { em: 2.6, b: 0 });
      for (const s of sides) {
        K.tube(
          [
            [s * 0.16, 0.2, -0.02],
            [s * 0.36, 0.36, -0.1],
            [s * 0.36, 0.6, 0.04],
          ],
          0.065,
          HORN,
          { a: 6, seg: 9 },
        );
        for (let i = 0; i < 3; i++) K.cone(0.025, 0.1, 4, 0xf4e8d0, s * 0.1, -0.05, 0.34 + i * 0.11, { r: [Math.PI, 0, 0] });
      }
      eyes(K, 0.13, 0.12, 0.26, 0.04, 0xffb03a, 4, 0.6);
    }),
    e.mat,
  );
  const leg = (x, z, i) => {
    const p = pivot(x, 0.68, z, body);
    put(
      p,
      geo('hound-l', K => {
        K.box(0.2, 0.42, 0.24, fur, 0, -0.15, 0)
          .box(0.13, 0.32, 0.15, fur, 0, -0.45, 0.02)
          .box(0.19, 0.1, 0.26, HORN, 0, -0.62, 0.06);
        for (const s of sides) K.cone(0.03, 0.12, 4, 0xf4e8d0, s * 0.05, -0.64, 0.22, { r: [1.7, 0, 0] });
      }),
      e.mat,
    );
    p.userData.i = i;
    return p;
  };
  const legs = [leg(-0.23, 0.4, 0), leg(0.23, 0.4, 1), leg(-0.19, -0.42, 1), leg(0.19, -0.42, 0)];
  const tail = pivot(0, 0.94, -0.56, body);
  put(
    tail,
    geo('hound-t', K => {
      K.tube(
        [
          [0, 0, 0],
          [0, 0.12, -0.3],
          [0, 0.4, -0.5],
        ],
        0.06,
        fur,
        { a: 6, seg: 9 },
      );
      K.cone(0.11, 0.34, 5, HOT, 0, 0.52, -0.54, { r: [-0.3, 0, 0], em: 2.4 });
    }),
    e.mat,
  );
  e.parts = { body, head, legs, tail, kind: 'beast' };
}

function fiend(e, v) {
  const skin = v % 2 ? 0x7a2a26 : 0x5c2836;
  const pale = v % 2 ? 0xa8483a : 0x884054;
  const plate = 0x3a343e;
  const p = rig(
    e,
    'fiend' + (v % 2),
    { hip: 0.98, lx: 0.3, neck: 2.18, nz: 0.1, ax: 0.72, sh: 2.0, k: 1.3, bob: 0.08 },
    {
      torso: K => {
        K.add(new THREE.CylinderGeometry(0.66, 0.42, 1.05, 9), skin, 0, 1.62, 0, { s: [1, 1, 0.72], top: pale });
        for (const s of sides) K.box(0.42, 0.34, 0.16, pale, s * 0.22, 1.86, 0.38, { r: [-0.12, s * 0.2, 0], b: 0.07 });
        for (const [x, y, a] of [
          [0, 1.5, 0],
          [-0.12, 1.66, 0.6],
          [0.13, 1.7, -0.6],
          [0.05, 1.32, -0.25],
        ])
          K.box(0.06, 0.3, 0.06, HOT, x, y, 0.44, { r: [-0.1, 0, a], em: 2.6, b: 0 });
        K.box(0.98, 0.2, 0.74, 0x2a1c1c, 0, 1.1, 0, { b: 0.06 });
        K.cyl(0.17, 0.17, 0.1, 6, 0xb08a40, 0, 1.1, 0.4, { r: [1.57, 0, 0], metal: 0.8, rough: 0.3 });
        for (let i = 0; i < 5; i++)
          K.box(0.21, 0.52, 0.07, i % 2 ? plate : 0x4a3a40, (i - 2) * 0.2, 0.82, 0.34 - Math.abs(i - 2) * 0.05, {
            ...IRON,
            r: [-0.08, 0, 0],
          });
        K.box(0.8, 0.6, 0.08, 0x3a1a20, 0, 0.8, -0.36, { r: [0.1, 0, 0] });
        for (const s of sides) {
          // small wings, too torn to fly
          K.tube(
            [
              [s * 0.2, 2.0, -0.36],
              [s * 0.8, 2.6, -0.6],
              [s * 1.25, 2.3, -0.7],
            ],
            0.06,
            HORN,
            { a: 6, seg: 10 },
          );
          K.plate(
            [
              [0, 0],
              [s * 0.6, 0.62],
              [s * 1.05, 0.32],
              [s * 0.86, -0.1],
              [s * 0.6, 0.1],
              [s * 0.42, -0.36],
              [s * 0.2, -0.1],
            ],
            0.03,
            0x4a1a22,
            s * 0.2,
            1.95,
            -0.5,
            { r: [0, s * 0.35, 0], bev: 0 },
          );
        }
      },
      leg: K => {
        K.box(0.36, 0.5, 0.42, skin, 0, -0.18, 0.02, { b: 0.1 });
        K.box(0.28, 0.44, 0.3, skin, 0, -0.55, -0.04, { r: [0.25, 0, 0], b: 0.07 });
        K.box(0.32, 0.26, 0.12, plate, 0, -0.38, 0.2, IRON);
        K.box(0.32, 0.2, 0.46, 0x1c1416, 0, -0.88, 0.05, { b: 0.05 });
      },
      arm: (K, q) => {
        K.ball(0.33, skin, 0, -0.04, 0);
        K.box(0.32, 0.55, 0.36, skin, 0, -0.38, 0, { b: 0.1, top: pale });
        K.box(0.38, 0.46, 0.42, plate, 0, -0.8, 0, { b: 0.08, ...IRON });
        K.box(0.32, 0.28, 0.34, skin, 0, -1.12, 0.02, { b: 0.09 });
        if (q > 0) {
          K.add(new THREE.SphereGeometry(0.44, 8, 4, 0, TAU, 0, 1.4), plate, 0.06, 0.04, 0, IRON);
          for (let i = 0; i < 3; i++)
            K.cone(0.08, 0.36, 5, HORN, 0.1 + i * 0.14, 0.5 - i * 0.13, 0, { r: [0, 0, -0.2 - i * 0.35] });
          const tilt = { r: [1.35, 0, 0] };
          K.cyl(0.05, 0.06, 0.9, 7, 0x3a2420, 0, -1.1, 0.24, tilt);
          K.plate(
            [
              [-0.1, 0],
              [-0.3, 0.3],
              [-0.36, 1.25],
              [0.1, 1.5],
              [0.24, 1.2],
              [0.14, 0],
            ],
            0.09,
            0x8a8894,
            0,
            -1.04,
            0.6,
            { ...tilt, ...IRON, bs: 0.04 },
          );
          K.box(0.05, 1.1, 0.12, HOT, -0.08, -0.9, 1.3, { ...tilt, em: 2.4, b: 0 });
        } else
          for (let i = 0; i < 4; i++)
            K.cone(0.045, 0.24, 4, 0xf0e0c8, (i - 1.5) * 0.09, -1.34, 0.08, { r: [Math.PI - 0.3, 0, 0] });
      },
      head: K => {
        K.box(0.5, 0.48, 0.48, skin, 0, 0.22, 0.08, { b: 0.12, top: pale });
        K.box(0.38, 0.2, 0.34, pale, 0, 0.02, 0.18, { b: 0.07 });
        K.box(0.48, 0.1, 0.14, skin, 0, 0.36, 0.3, { b: 0.03 });
        eyes(K, 0.13, 0.27, 0.32, 0.045, 0xffc04a, 4, 0.6);
        K.box(0.26, 0.05, 0.05, HOT, 0, 0.02, 0.35, { em: 1.8, b: 0 });
        for (const s of sides) {
          K.tube(
            [
              [s * 0.2, 0.4, 0.04],
              [s * 0.52, 0.5, 0],
              [s * 0.66, 0.84, 0.1],
              [s * 0.5, 1.12, 0.22],
            ],
            0.085,
            HORN,
            { a: 7, seg: 14 },
          );
          K.cone(0.04, 0.16, 4, 0xf4e8d0, s * 0.1, 0.08, 0.36);
        }
      },
    },
  );
  const heart = glow(HOT, 1.7, 0.4);
  heart.position.set(0, 1.58, 0.5);
  p.body.add(heart);
}

export const DEMONS = { hound, fiend };
