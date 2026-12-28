// The people of the village and the stranger. They have the same limbs as the hero, so the same movements fit all of them.
import * as THREE from 'three';
import { geo, put, pivot, takeMat } from '../models.js';
import { glow } from '../fx.js';
import { hairdo } from './hair.js';
import { face } from './face.js';
import { lantern } from '../world.js';

const TAU = Math.PI * 2;
const sides = [-1, 1];

const tones = c => {
  const base = new THREE.Color(c);
  const to = (other, k) => base.clone().lerp(new THREE.Color(other), k).getHex();
  return { dark: to(0x000000, 0.22), mid: c, light: to(0xffe0b0, 0.2) };
};
const HAIR = {
  short: (K, c) => hairdo(K, { ...tones(c), front: 0.15, side: 0.26, back: 0.36, n: 12 }),
  long: (K, c) => {
    hairdo(K, { ...tones(c), front: 0.13, side: 0.72, back: 0.95, n: 17, wide: 0.125 });
  },
  bun: (K, c) => {
    const t = tones(c);
    hairdo(K, { ...t, front: 0.12, side: 0.3, back: 0.3, n: 14, top: false });
    K.ball(0.19, c, 0, 0.76, -0.16, { s: [1, 0.88, 1], m: 'hair', top: t.light });
    K.torus(0.12, 0.035, 0xc8503a, 0, 0.66, -0.13, { r: [1.35, 0, 0], m: 'cloth' });
  },
  tails: (K, c) => {
    const t = tones(c);
    hairdo(K, { ...t, front: 0.15, side: 0.16, back: 0.26, n: 13 });
    for (const s of sides) {
      K.ball(0.055, 0xe8607a, s * 0.36, 0.44, -0.06, { m: 'cloth' });
      K.ball(0.12, c, s * 0.45, 0.36, -0.06, { s: [0.9, 1.2, 0.9], m: 'hair', top: t.light });
      K.cone(0.1, 0.3, 7, c, s * 0.49, 0.16, -0.05, { r: [Math.PI, 0, s * 0.2], m: 'hair' });
    }
  },
  bald: (K, c) => {
    for (const s of sides)
      for (let i = 0; i < 4; i++)
        K.ball(0.1, c, s * (0.3 - (i > 2) * 0.1), 0.34 - (i % 2) * 0.08, 0.02 - i * 0.1, { s: [0.7, 1, 1], m: 'hair', jit: 0.1 });
    K.ball(0.14, c, 0, 0.3, -0.24, { s: [1.5, 0.9, 0.6], m: 'hair', jit: 0.08 });
  },
};
function beard(K, c, long) {
  const { light } = tones(c);
  for (const s of sides) {
    K.ball(0.13, c, s * 0.19, 0.12, 0.17, { s: [0.9, 1, 0.8], m: 'hair', jit: 0.08 });
    K.ball(0.085, c, s * 0.075, 0.185, 0.29, { s: [1.2, 0.5, 0.6], m: 'hair', top: light, r: [0, 0, -s * 0.25] }); // moustache
  }
  const [n, deep] = long ? [6, 0.62] : [3, 0.3];
  for (let i = 0; i < n; i++) {
    const q = i / (n - 1);
    K.ball(0.2 - 0.13 * q, c, Math.sin(i * 2) * 0.012, 0.07 - q * deep, 0.22 + q * 0.05, {
      s: [1.05, 1, 0.7],
      m: 'hair',
      jit: 0.06,
      top: light,
    });
  }
}
const HATS = {
  straw: K => {
    K.cyl(0.6, 0.62, 0.05, 14, 0xe0b85a, 0, 0.55, 0, { m: 'hair', jit: 0.08 });
    K.cyl(0.3, 0.36, 0.26, 12, 0xd8ab4a, 0, 0.68, 0, { m: 'hair', jit: 0.08 });
    K.cyl(0.365, 0.37, 0.07, 12, 0xb8402f, 0, 0.6, 0, { m: 'cloth' });
  },
  scarf: K => {
    K.add(new THREE.SphereGeometry(0.425, 20, 10, 0, TAU, 0, 1.3), 0xc8503a, 0, 0.37, -0.05, {
      r: [-0.55, 0, 0],
      m: 'cloth',
      jit: 0.03,
    });
    K.ball(0.08, 0xc8503a, 0, 0.08, -0.36, { s: [1.3, 0.8, 0.8], m: 'cloth' });
    for (const s of sides) K.cone(0.08, 0.26, 6, 0xb84432, s * 0.08, -0.06, -0.37, { r: [0, 0, s * 0.35], m: 'cloth' });
  },
};

function head(K, o) {
  if (o.hood) {
    // nothing to see under the hood but two faint lights
    K.add(new THREE.SphereGeometry(0.44, 14, 9, 0, TAU, 0, 2.2), o.top, 0, 0.32, -0.05, {
      s: [0.95, 1.08, 1.05],
      m: 'cloth',
      jit: 0.04,
    });
    K.cone(0.28, 0.5, 7, o.top, 0, 0.6, -0.34, { r: [-1.9, 0, 0], m: 'cloth' });
    K.torus(0.31, 0.075, o.trim, 0, 0.3, 0.27, { r: [0.12, 0, 0], a: 6, b2: 16, s: [0.92, 1.12, 1], m: 'cloth' });
    K.ball(0.3, 0x07060a, 0, 0.3, 0.12, { s: [0.95, 1.1, 0.8], d: 2, jit: 0 });
    for (const s of sides) K.box(0.075, 0.035, 0.03, 0x9fe8ff, s * 0.1, 0.34, 0.37, { em: 2.6, b: 0 });
    return;
  }
  const { skin, old, child } = o;
  face(K, { skin, old, child, brow: old ? 0xd8d4cc : tones(o.hair).dark, ears: o.style !== 'long', mouth: !o.beard });
  if (o.beard) beard(K, o.hair, old);
  HAIR[o.style](K, o.hair);
  if (o.hat) HATS[o.hat](K);
}

// from the hips up to the neck: how wide, and how high
const FIGURE = {
  slim: [
    [0.3, 0.9],
    [0.255, 1.04],
    [0.27, 1.18],
    [0.315, 1.36],
    [0.31, 1.47],
    [0.24, 1.57],
    [0.13, 1.64],
  ],
  broad: [
    [0.31, 0.9],
    [0.3, 1.04],
    [0.32, 1.2],
    [0.36, 1.38],
    [0.355, 1.48],
    [0.27, 1.58],
    [0.13, 1.65],
  ],
};
function torso(K, o) {
  const wide = o.wide || 1;
  const figure = FIGURE[o.skirt && !o.beard ? 'slim' : 'broad'];
  K.add(
    new THREE.LatheGeometry(
      figure.map(([r, y]) => new THREE.Vector2(r * wide, y)),
      28,
    ),
    o.top,
    0,
    0,
    0,
    {
      s: [1, 1, 0.76],
      m: 'cloth',
      jit: 0.01,
    },
  );
  K.torus(0.2, 0.06, o.trim, 0, 1.61, 0.01, { r: [1.5, 0, 0], a: 6, b2: 12, m: 'cloth' });
  if (o.cloak || o.skirt) {
    const [r, low, c] = o.cloak ? [0.62, 0.05, o.top] : [0.52, 0.26, o.skirt];
    const h = (o.cloak ? 1.62 : 0.96) - low;
    K.add(new THREE.CylinderGeometry(o.cloak ? 0.3 : 0.3 * wide, r, h, 13, 3, true), c, 0, low + h / 2, 0, {
      s: [1, 1, 0.84],
      m: 'cloth',
      jit: 0.02,
    });
    K.torus(r, 0.035, o.trim, 0, low + 0.03, 0, { r: [1.57, 0, 0], b2: 16, s: [1, 0.84, 1], m: 'cloth' });
  } else
    K.add(new THREE.CylinderGeometry(0.31 * wide, 0.385 * wide, 0.32, 22, 1, true), o.top, 0, 0.81, 0, {
      s: [1, 1, 0.8],
      m: 'cloth',
      jit: 0.01,
    });
  if (!o.cloak) {
    K.cyl(0.318 * wide, 0.33 * wide, 0.09, 14, 0x5c3a24, 0, 0.95, 0, { s: [1, 1, 0.8] });
    K.box(0.12, 0.12, 0.05, 0xd8b050, 0, 0.95, 0.262 * wide, { metal: 0.8, rough: 0.3 });
  }
  if (o.apron) {
    K.box(0.44, 0.46, 0.05, o.apron, 0, 1.26, 0.28, { r: [-0.05, 0, 0], m: 'cloth' });
    K.box(0.58, 0.62, 0.05, o.apron, 0, 0.66, 0.4, { r: [-0.18, 0, 0], m: 'cloth' });
    K.box(0.3, 0.16, 0.03, o.trim, 0, 0.72, 0.43, { r: [-0.18, 0, 0], m: 'cloth' });
  }
}
function arm(K, o) {
  K.ball(0.135, o.top, 0, -0.01, 0, { s: [1, 1.05, 1.05], m: 'cloth', jit: 0.01 });
  K.cyl(0.125, 0.1, 0.34, 9, o.top, 0, -0.17, 0, { m: 'cloth', jit: 0.01 });
}
function forearm(K, o) {
  const sleeve = o.bare ? o.skin : o.top;
  K.ball(0.1, sleeve, 0, 0, 0, { m: o.bare ? undefined : 'cloth', jit: 0.01 });
  K.cyl(0.1, o.bare ? 0.08 : 0.112, 0.25, 9, sleeve, 0, -0.12, 0, { m: o.bare ? undefined : 'cloth', jit: 0.01 });
  K.torus(o.bare ? 0.085 : 0.108, 0.026, o.trim, 0, -0.235, 0, { r: [1.57, 0, 0], b2: 10, m: 'cloth' });
  const hand = o.hood ? 0x2a2630 : o.skin;
  K.ball(0.1, hand, 0, -0.32, 0.01, { s: [0.85, 1.05, 1], jit: 0.01 });
  K.ball(0.05, hand, 0, -0.29, 0.1, { s: [0.7, 1.1, 0.8], jit: 0.01 }); // thumb
}

/**
 * look: key (unique name), skin, hair, style (see HAIR), top, trim, legs, skirt, apron, beard, hat, size, wide,
 * old, child, bare (arms), hood and cloak (the stranger), lantern (carries one in the left hand)
 */
export function buildPerson(look) {
  const o = { skin: 0xf0c49c, hair: 0x5a3820, style: 'short', trim: 0xe8d8b0, legs: 0x5a4a3c, ...look };
  const mat = takeMat();
  const root = new THREE.Group();
  root.rotation.order = 'YXZ';
  root.scale.setScalar(o.size || 1);
  const body = new THREE.Group();
  body.rotation.order = 'YXZ';
  root.add(body);
  const part = (parent, name, build) =>
    put(
      parent,
      geo(`man-${o.key}-${name}`, K => build(K, o)),
      mat,
    );
  const leg = s => {
    const p = pivot(s * 0.17, 0.84, 0, body);
    part(p, 'thigh', K => K.box(0.25, 0.46, 0.28, o.legs, 0, -0.18, 0, { m: 'cloth' }));
    const kn = pivot(0, -0.4, 0, p);
    part(kn, 'shin', K =>
      K.box(0.21, 0.34, 0.24, o.legs, 0, -0.12, 0, { m: 'cloth' }).box(0.25, 0.2, 0.42, 0x4a3222, 0, -0.34, 0.06, { b: 0.05 }),
    );
    p.userData.kn = kn;
    return p;
  };
  const limb = s => {
    const a = pivot(s * 0.42 * (o.wide || 1), 1.5, 0, body);
    part(a, 'arm', arm);
    const f = pivot(0, -0.34, 0, a);
    part(f, 'fore', forearm);
    a.userData.el = f;
    a.userData.hand = pivot(0, -0.33, 0, f);
    return a;
  };
  const legL = leg(-1);
  const legR = leg(1);
  part(body, 'torso', torso);
  const top = pivot(0, 1.63, 0, body);
  part(top, 'head', head);
  const armL = limb(-1);
  const armR = limb(1);
  if (o.child) top.scale.setScalar(1.22);
  const p = { root, body, legL, legR, armL, armR, head: top, handL: armL.userData.hand, handR: armR.userData.hand, mat };
  if (o.lantern) {
    p.lan = pivot(0, -0.05, 0.02, p.handL);
    put(
      p.lan,
      geo('man-lantern', K => lantern(K, 0, -0.42, 0, 0.72)),
      mat,
    );
    const light = glow(0xffc060, 2.6, 0.75);
    light.position.y = -0.42;
    p.lan.add(light);
  }
  return p;
}
