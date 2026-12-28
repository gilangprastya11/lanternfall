// Small life around a scene: hens that peck in the grass, and birds that cross the sky.
import * as THREE from 'three';
import { MAT } from '../gfx.js';
import { geo, put, pivot } from '../models.js';
import { puff } from '../fx.js';
import { angLerp, angTo, rand, TAU } from '../core/util.js';
import { place } from './stage.js';

function henModel(color) {
  const g = new THREE.Group();
  put(
    g,
    geo('hen-body' + color, K => {
      K.ball(0.17, color, 0, 0.27, 0, { s: [0.85, 0.85, 1.15], m: 'cloth', jit: 0.05 });
      for (let i = -1; i <= 1; i++)
        K.ball(0.07, color, i * 0.05, 0.38, -0.2, { s: [0.5, 1.6, 0.8], r: [-0.5, 0, 0], m: 'cloth' });
      for (const s of [-1, 1]) {
        K.ball(0.1, color, s * 0.13, 0.28, -0.02, { s: [0.4, 0.8, 1.2], m: 'cloth' });
        K.box(0.02, 0.16, 0.02, 0xe89a2a, s * 0.06, 0.08, 0.01);
        K.box(0.07, 0.015, 0.1, 0xe89a2a, s * 0.06, 0.01, 0.03);
      }
    }),
    MAT.prop,
  );
  const neck = pivot(0, 0.33, 0.12, g);
  put(
    neck,
    geo('hen-head' + color, K => {
      K.ball(0.085, color, 0, 0.1, 0.03, { s: [0.85, 1.4, 0.9], m: 'cloth' });
      K.cone(0.03, 0.09, 5, 0xe89a2a, 0, 0.13, 0.13, { r: [1.57, 0, 0] });
      K.ball(0.035, 0xd03a2e, 0, 0.23, 0.03, { s: [0.5, 1, 1.4] });
      for (const s of [-1, 1]) K.ball(0.014, 0x1c1410, s * 0.06, 0.14, 0.07, { d: 1 });
    }),
    MAT.prop,
  );
  g.userData.neck = neck;
  return g;
}
/** Hens around a place. `scare()` makes them run. */
export function hens(x, z, n = 4) {
  const list = Array.from({ length: n }, (_, i) => {
    const g = henModel([0xf4ead8, 0xb8683a, 0x8a4a2c][i % 3]);
    const h = {
      g,
      x: x + rand(-1.6, 1.6),
      z: z + rand(-1.6, 1.6),
      face: rand(0, TAU),
      goal: null,
      rest: rand(0, 2),
      t: rand(0, 9),
    };
    place(g, dt => step(h, dt));
    return h;
  });
  let fast = false;
  function step(h, dt) {
    h.t += dt;
    h.rest -= dt;
    if (!h.goal && h.rest <= 0) h.goal = [x + rand(-2, 2), z + rand(-2, 2)];
    const walking = !!h.goal;
    if (h.goal) {
      const [dx, dz] = [h.goal[0] - h.x, h.goal[1] - h.z];
      const d = Math.hypot(dx, dz);
      const v = (fast ? 4.5 : 0.7) * dt;
      if (d <= v) {
        h.goal = null;
        h.rest = rand(1, 3);
      } else {
        h.face = angLerp(h.face, angTo(dx, dz), 1 - Math.exp(-9 * dt));
        h.x += (dx / d) * v;
        h.z += (dz / d) * v;
      }
    }
    h.g.position.set(h.x, walking ? Math.abs(Math.sin(h.t * (fast ? 22 : 9))) * 0.04 : 0, h.z);
    h.g.rotation.y = h.face;
    // peck, look up, peck
    const peck = walking ? 0.1 + Math.sin(h.t * 9) * 0.12 : Math.max(0, Math.sin(h.t * 2.1)) * 1.9 + Math.sin(h.t * 13) * 0.08;
    h.g.userData.neck.rotation.x = peck;
  }
  return {
    scare() {
      fast = true;
      for (const h of list) {
        h.goal = [h.x + rand(5, 9), h.z + rand(2, 6)];
        puff('smoke', h.x, 0.3, h.z, 0xf4ead8, 5, 1.4, 0.25, 0.7, 1.2);
      }
    },
  };
}

function birdModel() {
  const g = new THREE.Group();
  const dark = 0x3a3444;
  put(
    g,
    geo('sky-bird', K =>
      K.ball(0.12, dark, 0, 0, 0, { s: [0.7, 0.6, 1.9] }).cone(0.05, 0.2, 5, dark, 0, 0, -0.26, { r: [-1.57, 0, 0] }),
    ),
    MAT.prop,
    false,
  );
  g.userData.wings = [-1, 1].map(s => {
    const w = pivot(s * 0.05, 0.03, 0, g);
    put(
      w,
      geo('sky-wing' + s, K => K.box(0.46, 0.02, 0.19, dark, s * 0.23, 0, 0).box(0.32, 0.018, 0.12, dark, s * 0.58, 0, -0.05)),
      MAT.prop,
      false,
    );
    return w;
  });
  return g;
}
/** A flock that flies from one place to another. from, to: [x, y, z] */
export function flock(from, to, secs, { n = 9, spread = 1.5, wild = false } = {}) {
  const dir = angTo(to[0] - from[0], to[2] - from[2]);
  for (let i = 0; i < n; i++) {
    const g = birdModel();
    const row = Math.ceil(i / 2);
    const side = (i % 2 ? 1 : -1) * row * spread;
    const behind = row * spread * 0.9;
    const off = wild ? [rand(-3, 3), rand(-1, 1.5), rand(-3, 3)] : [0, Math.sin(i * 3) * 0.25, 0];
    const dx = Math.cos(dir) * side - Math.sin(dir) * behind + off[0];
    const dz = -Math.sin(dir) * side - Math.cos(dir) * behind + off[2];
    const beat = rand(8, 10) * (wild ? 1.5 : 1);
    let t = -(wild ? rand(0, 0.5) : 0);
    place(g, dt => {
      t += dt;
      const q = Math.max(0, t / secs);
      g.visible = q > 0 && q < 1.4;
      g.position.set(...[0, 1, 2].map(k => from[k] + (to[k] - from[k]) * q + [dx, off[1], dz][k]));
      g.rotation.y = dir;
      const glide = !wild && Math.sin(t * 0.9 + i) > 0.3 ? 0.25 : 1;
      g.userData.wings.forEach((w, k) => (w.rotation.z = (k ? 1 : -1) * (0.12 + Math.sin(t * beat + i) * 0.75 * glide)));
    });
  }
}
