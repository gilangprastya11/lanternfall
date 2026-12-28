// Models of the wild things: wolf, wraith, spider, imp and troll. v is a random number that picks a colour or a detail.
import * as THREE from 'three';
import { glow } from '../fx.js';
import { BUILD, rig, geo, put, pivot, eyes } from '../models.js';

const TAU = Math.PI * 2;
const BONE = 0xeae2cc;
const sides = [-1, 1];

// a hanging glow that belongs to a creature
function light(parent, color, size, o, x, y, z) {
  const g = glow(color, size, o);
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

function wolf(e, v) {
  const fur = v % 2 ? 0x4c5264 : 0x5e5148;
  const pale = v % 2 ? 0x8d95aa : 0xa08c78;
  const body = new THREE.Group();
  body.rotation.order = 'YXZ';
  e.g.add(body);
  put(
    body,
    geo('wolf-b' + (v % 2), K => {
      K.box(0.46, 0.46, 1.0, fur, 0, 0.74, 0, { b: 0.14, top: pale });
      K.box(0.56, 0.58, 0.5, fur, 0, 0.8, 0.34, { b: 0.16, top: pale });
      for (let i = 0; i < 7; i++)
        K.cone(0.12, 0.34, 4, i % 2 ? pale : fur, ((i % 3) - 1) * 0.12, 1.08 - i * 0.03, 0.5 - i * 0.16, {
          r: [-1, 0, ((i % 3) - 1) * 0.4],
        });
    }),
    e.mat,
  );
  const head = pivot(0, 0.98, 0.62, body);
  put(
    head,
    geo('wolf-h' + (v % 2), K => {
      K.box(0.4, 0.36, 0.38, fur, 0, 0.04, 0.05, { b: 0.1, top: pale });
      K.box(0.22, 0.18, 0.36, pale, 0, -0.03, 0.36, { b: 0.05 });
      K.box(0.09, 0.07, 0.06, 0x18141c, 0, 0.04, 0.55);
      for (const s of sides) {
        K.cone(0.09, 0.28, 4, fur, s * 0.14, 0.3, -0.04, { r: [-0.2, 0, -s * 0.15] });
        K.cone(0.025, 0.11, 4, 0xffffff, s * 0.07, -0.14, 0.46, { r: [Math.PI, 0, 0] });
      }
      eyes(K, 0.11, 0.1, 0.235, 0.036, 0xffc23d, 3, 0.7);
    }),
    e.mat,
  );
  const leg = (x, z, i) => {
    const p = pivot(x, 0.62, z, body);
    put(
      p,
      geo('wolf-l' + (v % 2), K =>
        K.box(0.17, 0.36, 0.2, fur, 0, -0.14, 0)
          .box(0.12, 0.3, 0.13, pale, 0, -0.42, 0.02)
          .box(0.15, 0.09, 0.22, fur, 0, -0.57, 0.05),
      ),
      e.mat,
    );
    p.userData.i = i;
    return p;
  };
  const legs = [leg(-0.19, 0.38, 0), leg(0.19, 0.38, 1), leg(-0.17, -0.38, 1), leg(0.17, -0.38, 0)];
  const tail = pivot(0, 0.86, -0.5, body);
  put(
    tail,
    geo('wolf-t' + (v % 2), K => K.cone(0.13, 0.62, 5, fur, 0, 0.05, -0.28, { r: [-1.9, 0, 0], top: pale })),
    e.mat,
  );
  e.parts = { body, head, legs, tail, kind: 'beast' };
}

function wraith(e) {
  const body = new THREE.Group();
  body.rotation.order = 'YXZ';
  e.g.add(body);
  put(
    body,
    geo('wraith-b', K => {
      K.add(new THREE.CylinderGeometry(0.3, 0.52, 1.25, 9), 0x1d3a3c, 0, 0.98, 0, { s: [1, 1, 0.8], top: 0x2f6660, jit: 0.12 });
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * TAU;
        K.cone(0.17, 0.62 + (i % 3) * 0.18, 4, i % 2 ? 0x1d3a3c : 0x28504e, Math.sin(a) * 0.38, 0.24, Math.cos(a) * 0.3, {
          r: [Math.PI, a, 0],
        });
      }
      K.add(new THREE.SphereGeometry(0.4, 9, 6), 0x2f6660, 0, 1.72, -0.04, { s: [0.95, 1.05, 1], jit: 0.08 });
      K.ball(0.3, 0x081214, 0, 1.7, 0.16, { s: [0.9, 1, 0.7], d: 1 });
      K.cone(0.2, 0.55, 6, 0x28504e, 0, 1.92, -0.36, { r: [-2.1, 0, 0] });
      eyes(K, 0.11, 1.74, 0.365, 0.045, 0x7affc4, 5, 0.7);
    }),
    e.mat,
  );
  const arm = s => {
    const a = pivot(s * 0.36, 1.42, 0.05, body);
    put(
      a,
      geo('wraith-a', K => {
        K.cone(0.19, 0.72, 5, 0x28504e, 0, -0.02, 0.28, { r: [-1.5, 0, 0], jit: 0.12 });
        for (let i = 0; i < 3; i++) K.cone(0.03, 0.3, 4, 0xc8ffe8, (i - 1) * 0.08, -0.05, 0.72, { r: [1.7, 0, 0], em: 1 });
      }),
      e.mat,
    );
    return a;
  };
  light(body, 0x5affc0, 2.2, 0.35, 0, 1.2, 0);
  e.parts = { body, head: null, wa: [arm(-1), arm(1)], kind: 'ghost' };
}

function spider(e, v) {
  const dark = v % 2 ? 0x2e2438 : 0x3a2c22;
  const mark = v % 2 ? 0xc05af0 : 0xff7a3a;
  const body = new THREE.Group();
  body.rotation.order = 'YXZ';
  e.g.add(body);
  put(
    body,
    geo('spider-b' + (v % 2), K => {
      K.ball(0.5, dark, 0, 0.74, -0.42, { d: 2, s: [1, 0.86, 1.1], jit: 0.14 });
      for (let i = 0; i < 3; i++)
        K.box(0.24 - i * 0.05, 0.07, 0.12, mark, 0, 1.14 - i * 0.05, -0.3 - i * 0.2, {
          r: [-0.2 - i * 0.15, 0, 0],
          em: 1.8,
          b: 0.01,
        });
      K.ball(0.3, dark, 0, 0.6, 0.18, { d: 1 });
      K.box(0.36, 0.28, 0.26, dark, 0, 0.6, 0.42, { b: 0.08 });
      for (const [x, y, r] of [
        [0.07, 0.66, 0.05],
        [0.16, 0.62, 0.035],
        [0.06, 0.55, 0.03],
      ])
        for (const s of sides) K.ball(r, 0xff4a4a, s * x, y, 0.55, { em: 4, d: 0 });
      for (const s of sides) K.cone(0.045, 0.22, 4, BONE, s * 0.08, 0.42, 0.54, { r: [Math.PI - 0.2, 0, 0] });
    }),
    e.mat,
  );
  const legs = [];
  for (const s of sides)
    for (let i = 0; i < 4; i++) {
      const p = pivot(s * 0.2, 0.62, 0.28 - i * 0.16, body);
      p.rotation.y = s * (0.75 - i * 0.5) * -1;
      put(
        p,
        geo('spider-l' + s, K => {
          K.tube(
            [
              [0, 0, 0],
              [s * 0.42, 0.34, 0],
              [s * 0.78, 0.06, 0],
              [s * 0.98, -0.6, 0],
            ],
            0.045,
            dark,
            { a: 5, seg: 9, jit: 0.1 },
          );
          K.cone(0.04, 0.16, 4, mark, s * 0.8, 0.08, 0, { r: [0, 0, -s * 0.6], em: 0.8 });
        }),
        e.mat,
      );
      p.userData.i = i + (s > 0 ? 1 : 0);
      p.userData.s = s;
      legs.push(p);
    }
  e.parts = { body, head: null, legs, kind: 'spider' };
}

function imp(e) {
  BUILD.bat(e);
  const p = e.parts;
  p.body.children[0].visible = false; // keeps the bat's wings, with a new body
  put(
    p.body,
    geo('imp-b', K => {
      const skin = 0xb8341e;
      K.box(0.42, 0.44, 0.32, skin, 0, -0.1, 0, { b: 0.1, top: 0xe85a2a });
      K.box(0.44, 0.38, 0.38, skin, 0, 0.32, 0.06, { b: 0.1, top: 0xf07a34 });
      K.box(0.26, 0.04, 0.03, 0xffd060, 0, 0.21, 0.26, { em: 3, b: 0 });
      eyes(K, 0.11, 0.36, 0.26, 0.045, 0xffe060, 5, 0.6);
      for (const s of sides) {
        K.tube(
          [
            [s * 0.14, 0.48, 0.04],
            [s * 0.28, 0.66, 0.04],
            [s * 0.2, 0.86, 0.1],
          ],
          0.045,
          0x2a1614,
          { a: 5 },
        );
        K.box(0.11, 0.32, 0.12, skin, s * 0.3, -0.14, 0.12, { r: [-0.7, 0, s * 0.2] });
        K.box(0.13, 0.26, 0.14, 0x8a2416, s * 0.12, -0.4, 0.02, { r: [0.3, 0, 0] });
        K.cone(0.04, 0.12, 4, 0x2a1614, s * 0.12, -0.55, 0.08, { r: [2, 0, 0] });
      }
      K.tube(
        [
          [0, -0.26, -0.14],
          [0, -0.42, -0.4],
          [0.05, -0.2, -0.62],
        ],
        0.035,
        skin,
        { a: 5 },
      );
      K.cone(0.09, 0.18, 4, 0xffa030, 0.05, -0.1, -0.64, { em: 2.2 });
    }),
    e.mat,
  );
  light(p.body, 0xff6a1a, 1.7, 0.5, 0, 0, 0);
}

function troll(e) {
  const hide = 0x7fa8c0;
  const deep = 0x567e98;
  const ice = 0xc8f0ff;
  rig(
    e,
    'troll',
    { hip: 0.95, lx: 0.4, neck: 2.35, nz: 0.35, ax: 0.98, sh: 2.2, bob: 0.1 },
    {
      torso: K => {
        K.add(new THREE.CylinderGeometry(0.9, 0.6, 1.4, 9), hide, 0, 1.68, 0, { s: [1, 1, 0.78], top: 0xa8cce0 });
        K.ball(0.62, 0xb8d4e2, 0, 1.4, 0.2, { s: [1, 0.95, 0.8] });
        K.box(1.3, 0.3, 0.95, 0x5a4434, 0, 1.0, 0);
        for (let i = 0; i < 6; i++)
          K.box(0.26, 0.5, 0.08, i % 2 ? 0x74583f : 0x64482f, (i - 2.5) * 0.23, 0.74, 0.42 - Math.abs(i - 2.5) * 0.04, {
            r: [-0.08, 0, 0],
          });
        for (let i = 0; i < 9; i++)
          K.cone(0.15, 0.62 + (i % 3) * 0.22, 5, ice, (i - 4) * 0.2, 2.42 - Math.abs(i - 4) * 0.08, -0.42, {
            r: [-0.6, 0, -(i - 4) * 0.12],
            em: 0.5,
            rough: 0.15,
          });
        for (let i = 0; i < 11; i++) {
          const a = (i / 11) * TAU;
          K.cone(0.2, 0.42, 5, 0xe8f4fa, Math.sin(a) * 0.72, 2.28, Math.cos(a) * 0.54, {
            r: [2.6 * Math.cos(a), 0, -2.6 * Math.sin(a)],
            jit: 0.1,
          });
        }
      },
      leg: K =>
        K.box(0.5, 0.56, 0.54, hide, 0, -0.22, 0, { b: 0.12 })
          .box(0.46, 0.34, 0.5, deep, 0, -0.56, 0)
          .box(0.56, 0.26, 0.76, hide, 0, -0.82, 0.1, { b: 0.08 }),
      arm: (K, s) => {
        K.ball(0.46, hide, 0, -0.05, 0, { top: 0xa8cce0 });
        K.box(0.46, 0.72, 0.5, hide, 0, -0.55, 0, { b: 0.12 });
        K.box(0.56, 0.7, 0.58, deep, 0, -1.2, 0.03, { b: 0.14 });
        K.box(0.56, 0.42, 0.6, hide, 0, -1.65, 0.06, { b: 0.12 });
        for (let i = 0; i < 3; i++)
          K.cone(0.13, 0.5 - i * 0.08, 5, ice, s * (0.24 + i * 0.12), 0.34 - i * 0.24, 0, {
            r: [0, 0, -s * (0.5 + i * 0.3)],
            em: 0.5,
            rough: 0.15,
          });
      },
      head: K => {
        K.box(0.72, 0.58, 0.64, hide, 0, 0.16, 0.12, { b: 0.14, top: 0xa8cce0 });
        K.box(0.66, 0.26, 0.56, deep, 0, -0.06, 0.24, { b: 0.08 });
        K.cone(0.16, 0.42, 5, deep, 0, 0.1, 0.52, { r: [1.9, 0, 0] });
        K.box(0.62, 0.12, 0.16, 0xe8f4fa, 0, 0.32, 0.42);
        eyes(K, 0.16, 0.22, 0.45, 0.05, 0x7fe8ff, 4, 0.7);
        for (const s of sides) {
          K.cone(0.075, 0.36, 5, BONE, s * 0.2, 0.1, 0.52, { r: [0.12, 0, -s * 0.14] });
          K.plate(
            [
              [0, -0.1],
              [s * 0.36, 0.14],
              [0, 0.12],
            ],
            0.07,
            hide,
            s * 0.34,
            0.2,
            0.05,
          );
        }
        for (let i = 0; i < 6; i++)
          K.cone(0.07, 0.34 - Math.abs(i - 2.5) * 0.04, 4, 0xe8f4fa, (i - 2.5) * 0.09, -0.26, 0.4, { r: [Math.PI, 0, 0] });
      },
    },
  );
}

// a hedgehog as big as a dog, with a back full of spikes
function thornback(e, v) {
  const hide = v % 2 ? 0x7a5a3e : 0x6a5a50;
  const body = new THREE.Group();
  body.rotation.order = 'YXZ';
  body.position.y = 0.62;
  e.g.add(body);
  put(
    body,
    geo('thorn-b' + (v % 2), K => {
      K.ball(0.6, hide, 0, 0, 0, { d: 2, s: [0.95, 0.9, 1.1], jit: 0.1 });
      K.ball(0.42, 0xc8a27a, 0, -0.24, 0.14, { d: 2, s: [0.95, 0.75, 1.1] });
      // rows of spikes over the back
      for (let row = 0; row < 7; row++) {
        const lean = -1.0 + row * 0.42; // from the forehead to the tail
        const n = 5 + (row % 2);
        for (let i = 0; i < n; i++) {
          const side = ((i - (n - 1) / 2) / n) * 2.5;
          const [x, y, z] = [Math.sin(side), Math.cos(side) * Math.cos(lean), -Math.cos(side) * Math.sin(lean)];
          K.cone(0.085, 0.52 + ((i + row) % 3) * 0.1, 5, row % 2 ? 0x4a3428 : 0x5a4030, x * 0.72, y * 0.7, z * 0.82, {
            r: [Math.atan2(z, Math.hypot(y, 0.001)), 0, -Math.asin(Math.max(-1, Math.min(1, x)))],
            top: 0xf4e8c8,
            rough: 0.35,
          });
        }
      }
    }),
    e.mat,
  );
  const head = pivot(0, -0.06, 0.62, body);
  put(
    head,
    geo('thorn-h', K => {
      K.ball(0.3, 0xc8a27a, 0, 0, 0, { d: 2, s: [1, 0.9, 1] });
      K.cone(0.17, 0.42, 7, 0xb08a64, 0, -0.05, 0.3, { r: [1.57, 0, 0] });
      K.ball(0.07, 0x18141c, 0, -0.04, 0.52, { d: 1, rough: 0.2 });
      eyes(K, 0.13, 0.09, 0.23, 0.04, 0xff6a3a, 3, 0.8);
      for (const s of sides) K.ball(0.09, 0x8a6a48, s * 0.24, 0.2, 0, { d: 1, s: [1, 1, 0.5] });
    }),
    e.mat,
  );
  const legs = [
    [-0.32, 0.34, 0],
    [0.32, 0.34, 1],
    [-0.32, -0.36, 1],
    [0.32, -0.36, 0],
  ].map(([x, z, i]) => {
    const p = pivot(x, -0.3, z, body);
    put(
      p,
      geo('thorn-l', K =>
        K.box(0.18, 0.3, 0.2, 0x8a6a4c, 0, -0.1, 0, { b: 0.05 }).box(0.2, 0.08, 0.28, 0x5a4030, 0, -0.27, 0.05),
      ),
      e.mat,
    );
    p.userData.i = i;
    return p;
  });
  e.parts = { body, head, legs, kind: 'hedgehog' };
}

export { wolf, wraith, spider, imp, troll, thornback };
