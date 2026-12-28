// Models of things on the ground: bombs, power-ups, relics, armour and treasure chests.
import * as THREE from 'three';
import { MAT } from '../gfx.js';
import { glow } from '../fx.js';
import { geo, put, pivot } from '../models.js';

const TAU = Math.PI * 2;
const GOLD = { metal: 0.8, rough: 0.3 };
const STEEL = { metal: 0.75, rough: 0.34 };
const sides = [-1, 1];

const piece = (name, build) => {
  const g = new THREE.Group();
  put(g, geo('item-' + name, build), MAT.prop);
  return g;
};

export const bombMesh = () =>
  piece('bomb', K => {
    K.ball(0.3, 0x24222c, 0, 0, 0, { d: 2, rough: 0.3 });
    K.cyl(0.09, 0.11, 0.1, 7, 0x5a5662, 0, 0.29, 0, STEEL);
    K.cyl(0.025, 0.025, 0.24, 5, 0xc8a060, 0.04, 0.42, 0, { r: [0, 0, -0.4] });
    K.ball(0.08, 0xffc040, 0.1, 0.55, 0, { em: 4, d: 0 });
  });

const POWERUP_MODELS = {
  fury: K => {
    K.cyl(0.1, 0.1, 0.22, 8, 0xe8e0d0, 0, 0.3, 0);
    K.ball(0.29, 0xff4a2a, 0, 0, 0, { d: 2, em: 1.5, rough: 0.1 });
    K.torus(0.12, 0.03, 0xf0c050, 0, 0.24, 0, { r: [1.57, 0, 0], ...GOLD });
    K.cyl(0.08, 0.08, 0.1, 7, 0x8a5a34, 0, 0.45, 0);
  },
  freeze: K => {
    for (const s of sides) {
      K.cyl(0.28, 0.28, 0.07, 9, 0xd8a840, 0, s * 0.36, 0, GOLD);
      K.cone(0.22, 0.34, 9, 0x9fe8ff, 0, s * 0.16, 0, { r: [s > 0 ? Math.PI : 0, 0, 0], em: 1.4, rough: 0.1 });
    }
    for (let i = 0; i < 3; i++)
      K.cyl(0.025, 0.025, 0.7, 5, 0xd8a840, Math.sin((i / 3) * TAU) * 0.24, 0, Math.cos((i / 3) * TAU) * 0.24, GOLD);
  },
  barrier: K => {
    K.plate(
      [
        [-0.32, 0.3],
        [-0.34, -0.04],
        [-0.18, -0.32],
        [0, -0.44],
        [0.18, -0.32],
        [0.34, -0.04],
        [0.32, 0.3],
        [0, 0.38],
      ],
      0.14,
      0xb8a080,
      0,
      0,
      0,
      { jit: 0.12 },
    );
    K.plate(
      [
        [-0.18, 0.18],
        [-0.2, -0.04],
        [0, -0.26],
        [0.2, -0.04],
        [0.18, 0.18],
      ],
      0.2,
      0xffe0a0,
      0,
      0,
      0,
      { em: 0.8 },
    );
  },
  keg: K => {
    K.cyl(0.24, 0.24, 0.56, 10, 0x8a4a26, 0, 0, 0, { jit: 0.12 });
    for (const y of [-0.18, 0.18]) K.torus(0.25, 0.03, 0x4a4650, 0, y, 0, { r: [1.57, 0, 0], ...STEEL });
    K.cyl(0.02, 0.02, 0.24, 5, 0xc8a060, 0, 0.38, 0);
    K.ball(0.08, 0xffb030, 0, 0.52, 0, { em: 4, d: 0 });
  },
  lure: K => {
    K.torus(0.24, 0.09, 0xd8433a, 0, 0.02, 0, { arc: Math.PI, a: 6, b2: 12, r: [0, 0, Math.PI] });
    for (const s of sides) K.box(0.18, 0.2, 0.18, 0xe8eef6, s * 0.24, 0.12, 0, { em: 0.6, ...STEEL });
  },
};
export function powerupMesh(key, hex) {
  const g = piece('p-' + key, POWERUP_MODELS[key]);
  g.add(glow(hex, 2, 0.7));
  return g;
}

const ARMOR_MODELS = {
  helm: (K, c) => {
    K.add(new THREE.SphereGeometry(0.34, 10, 6, 0, TAU, 0, 1.8), c, 0, 0, 0, STEEL);
    K.box(0.08, 0.36, 0.1, 0xf0c050, 0, -0.02, 0.32, GOLD);
    K.torus(0.33, 0.04, 0xf0c050, 0, -0.06, 0, { r: [1.57, 0, 0], b2: 12, ...GOLD });
  },
  chest: (K, c) => {
    K.plate(
      [
        [-0.3, 0.34],
        [-0.36, 0.05],
        [-0.26, -0.34],
        [0.26, -0.34],
        [0.36, 0.05],
        [0.3, 0.34],
        [0.12, 0.24],
        [-0.12, 0.24],
      ],
      0.3,
      c,
      0,
      0,
      0,
      STEEL,
    );
    K.add(new THREE.OctahedronGeometry(0.1), 0xffd070, 0, 0.06, 0.2, { em: 1.6 });
    for (const s of sides) K.ball(0.16, c, s * 0.38, 0.28, 0, { ...STEEL, top: 0xf0c050 });
  },
  gloves: (K, c) => {
    for (const s of sides) {
      K.box(0.2, 0.3, 0.22, c, s * 0.2, -0.04, 0, STEEL);
      K.box(0.26, 0.12, 0.28, 0xf0c050, s * 0.2, 0.16, 0, GOLD);
      K.box(0.2, 0.16, 0.24, 0x5a3a26, s * 0.2, -0.24, 0.02);
    }
  },
  boots: (K, c) => {
    for (const s of sides) {
      K.box(0.2, 0.42, 0.24, c, s * 0.18, 0.04, 0, STEEL);
      K.box(0.22, 0.16, 0.42, 0x5a3a26, s * 0.18, -0.24, 0.08);
      K.box(0.24, 0.08, 0.28, 0xf0c050, s * 0.18, 0.24, 0, GOLD);
    }
  },
};
/** The health flask: on the ground, and in the hero's hand. */
export function flaskMesh(light = true) {
  const g = piece('flask', K => {
    K.ball(0.27, 0x58e08a, 0, -0.04, 0, { d: 2, em: 0.5, rough: 0.08 });
    K.torus(0.275, 0.03, 0xf0c050, 0, -0.04, 0, { r: [1.57, 0, 0], b2: 14, ...GOLD });
    K.cyl(0.1, 0.13, 0.2, 8, 0xd8f0e0, 0, 0.27, 0, { rough: 0.1 });
    K.torus(0.12, 0.03, 0xf0c050, 0, 0.36, 0, { r: [1.57, 0, 0], ...GOLD });
    K.cyl(0.085, 0.085, 0.12, 7, 0x8a5a34, 0, 0.42, 0);
  });
  if (light) g.add(glow(0x4cc07a, 1.6, 0.35));
  return g;
}
export function cellMesh() {
  const g = piece('cell', K => K.add(new THREE.OctahedronGeometry(0.13), 0x6fd8ff, 0, 0, 0, { em: 0.9, rough: 0.1 }));
  g.add(glow(0x3fa8ff, 1, 0.4));
  return g;
}

export const armorMesh = (slot, color) => piece('a-' + slot + color, K => ARMOR_MODELS[slot](K, color));

export function relicMesh(hex) {
  const g = piece('r-' + hex, K => {
    K.add(new THREE.IcosahedronGeometry(0.27, 0), hex, 0, 0, 0, { em: 1.8, jit: 0.3, rough: 0.1 });
    for (const r of [0, 1.05, 2.1]) K.torus(0.44, 0.03, 0xffdc90, 0, 0, 0, { ...GOLD, em: 0.5, b2: 24, r: [r, 0.5, 0] });
  });
  g.add(glow(hex, 3, 0.9));
  return g;
}

/** A treasure chest. open(t) lifts the lid, t from 0 to 1. The cursed one is black iron with a skull on the lock. */
export function chestMesh(cursed = false) {
  const wood = cursed ? 0x2c2030 : 0x7a4a28;
  const metal = cursed ? 0x6a5a72 : 0xd8a840;
  const shine = cursed ? 0xe0489a : 0xffd060;
  const name = cursed ? 'cursed' : '';
  const g = piece('chest' + name, K => {
    K.box(1.3, 0.62, 0.85, wood, 0, 0.32, 0, { jit: 0.1 });
    for (const x of [-0.52, 0.52]) K.box(0.14, 0.68, 0.91, metal, x, 0.32, 0, GOLD);
    K.box(1.36, 0.1, 0.91, metal, 0, 0.6, 0, GOLD);
    K.box(1.1, 0.06, 0.66, shine, 0, 0.6, 0, { em: 1.8 });
  });
  const lid = pivot(0, 0.64, -0.42, g);
  put(
    lid,
    geo('item-lid' + name, K => {
      K.box(1.3, 0.32, 0.85, cursed ? 0x3a2a40 : 0x8a5630, 0, 0.16, 0.42, { b: 0.12, jit: 0.1 });
      for (const x of [-0.52, 0.52]) K.box(0.14, 0.37, 0.91, metal, x, 0.16, 0.42, { b: 0.1, ...GOLD });
      if (!cursed) return K.box(0.24, 0.28, 0.1, 0xf0c050, 0, 0.02, 0.87, GOLD);
      K.ball(0.17, 0xe8e0d0, 0, 0.08, 0.88, { d: 1 });
      K.box(0.18, 0.12, 0.16, 0xe8e0d0, 0, -0.07, 0.92);
      for (const s of sides) K.ball(0.045, 0xff3a8a, s * 0.065, 0.08, 1.04, { d: 0, em: 3 });
      for (const s of sides) K.cone(0.07, 0.3, 5, 0x6a5a72, s * 0.52, 0.42, 0.42, STEEL);
    }),
    MAT.prop,
  );
  const light = glow(cursed ? 0xe0489a : 0xffd070, 3, 0.5);
  light.position.y = 0.9;
  g.add(light);
  g.userData.open = t => (lid.rotation.x = -1.9 * t);
  return g;
}
