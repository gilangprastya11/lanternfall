// Armour as it looks on the hero. Each set has its own shapes; the trim glows in the colour of the rarity.
import * as THREE from 'three';
import { geo, put } from '../models.js';
import { SETS } from '../data/armor.js';
import { RARITY } from '../data/rarity.js';

const STEEL = { metal: 0.7, rough: 0.34 };
const TAU = Math.PI * 2;
const sides = [-1, 1];
const DARK = { guardian: 0x55708c, ranger: 0x466f33, arcane: 0x5a3a94 };
const gem = r => ({ em: 0.6 + r * 0.6, b: 0.01 });

const HELM = {
  guardian(K, main, dark, trim, r) {
    K.add(new THREE.SphereGeometry(0.42, 9, 6, 0, TAU, 0, 1.7), main, 0, 0.4, -0.03, { s: [0.98, 1.08, 0.98], ...STEEL });
    K.box(0.09, 0.2, 0.66, trim, 0, 0.82, -0.04, gem(r));
    K.box(0.11, 0.3, 0.06, main, 0, 0.36, 0.33, STEEL);
    for (const s of sides) K.box(0.08, 0.34, 0.34, dark, s * 0.38, 0.26, 0.04, STEEL);
  },
  ranger(K, main, dark, trim, r) {
    K.add(new THREE.SphereGeometry(0.44, 8, 6, 0, TAU, 0, 1.75), main, 0, 0.38, -0.2, { s: [0.98, 1.1, 0.92], jit: 0.08 });
    K.cone(0.22, 0.6, 5, dark, 0, 0.72, -0.44, { r: [-2.0, 0, 0] });
    K.box(0.72, 0.07, 0.1, trim, 0, 0.6, 0.27, gem(r));
    K.box(0.66, 0.2, 0.2, main, 0, 0.7, 0.16, { r: [-0.35, 0, 0], jit: 0.08 });
    for (let i = 0; i < 3; i++)
      K.box(0.05, 0.36, 0.1, i % 2 ? 0xf2e4c6 : trim, -0.4, 0.72 - i * 0.05, -0.1 - i * 0.12, { r: [-0.7, 0, 0.3] });
  },
  arcane(K, main, dark, trim, r) {
    K.torus(0.37, 0.05, main, 0, 0.7, 0, { r: [1.5, 0, 0], b2: 14, ...STEEL });
    K.cone(0.42, 1.0, 8, main, 0, 1.2, -0.1, { r: [-0.2, 0, 0], jit: 0.06 });
    K.cyl(0.62, 0.66, 0.06, 12, dark, 0, 0.72, -0.02);
    K.add(new THREE.OctahedronGeometry(0.1), trim, 0, 0.84, 0.36, { em: 1.2 + r * 0.6 });
  },
};
const CHEST = {
  guardian(K, main, dark, trim, r) {
    K.add(new THREE.CylinderGeometry(0.46, 0.38, 0.66, 8), main, 0, 1.29, 0, { s: [1, 1, 0.8], ...STEEL });
    K.plate(
      [
        [-0.26, 0.22],
        [-0.2, -0.24],
        [0, -0.32],
        [0.2, -0.24],
        [0.26, 0.22],
      ],
      0.1,
      dark,
      0,
      1.34,
      0.34,
      STEEL,
    );
    K.box(0.08, 0.42, 0.06, trim, 0, 1.31, 0.42, gem(r));
    K.box(0.32, 0.08, 0.06, trim, 0, 1.38, 0.42, gem(r));
    for (const s of sides) K.ball(0.27, main, s * 0.5, 1.56, 0, { d: 1, s: [1, 0.75, 1.1], ...STEEL });
  },
  ranger(K, main, dark, trim, r) {
    K.add(new THREE.CylinderGeometry(0.44, 0.37, 0.68, 8), main, 0, 1.28, 0, { s: [1.1, 1.02, 1.08], jit: 0.08 });
    K.box(0.1, 0.94, 0.06, dark, 0.02, 1.29, 0.46, { r: [0, 0, 0.72] });
    K.box(0.14, 0.14, 0.07, trim, 0.02, 1.31, 0.52, gem(r));
    for (let i = 0; i < 8; i++)
      K.box(0.2, 0.34, 0.06, i % 2 ? main : dark, Math.sin((i / 8) * TAU) * 0.4, 0.82, Math.cos((i / 8) * TAU) * 0.32, {
        r: [Math.cos((i / 8) * TAU) * -0.2, (i / 8) * TAU, 0],
      });
  },
  arcane(K, main, dark, trim, r) {
    K.add(new THREE.CylinderGeometry(0.43, 0.4, 0.66, 9), main, 0, 1.29, 0, { s: [1.1, 1.02, 1.08], jit: 0.06 });
    K.add(new THREE.CylinderGeometry(0.4, 0.62, 0.5, 9, 1, true), dark, 0, 0.76, 0, { s: [1, 1, 0.85], jit: 0.08 });
    K.box(0.12, 0.96, 0.05, trim, 0, 1.12, 0.49, gem(r));
    for (const s of sides) K.box(0.36, 0.1, 0.46, trim, s * 0.42, 1.62, 0, { r: [0, 0, -s * 0.3], ...gem(r) });
  },
};
const GLOVES = (K, main, dark, trim, r) => {
  K.box(0.29, 0.28, 0.31, main, 0, -0.13, 0, { b: 0.06, ...STEEL });
  K.box(0.33, 0.07, 0.35, trim, 0, 0.01, 0, gem(r));
  K.box(0.26, 0.12, 0.28, dark, 0, -0.29, 0.02);
};
const BOOTS = (K, main, dark, trim, r) => {
  K.box(0.32, 0.36, 0.35, main, 0, -0.13, 0.01, { b: 0.06, ...STEEL });
  K.box(0.35, 0.2, 0.52, main, 0, -0.35, 0.08, { b: 0.06, ...STEEL });
  K.box(0.36, 0.06, 0.39, trim, 0, 0.05, 0.01, gem(r));
  K.box(0.36, 0.06, 0.54, dark, 0, -0.42, 0.08);
};
// where each slot goes on the hero, and what it draws there
const PLACES = {
  helm: h => [h.head],
  chest: h => [h.body],
  gloves: h => [h.armL.userData.el, h.armR.userData.el],
  boots: h => [h.legL.userData.kn, h.legR.userData.kn],
};
const shape = (slot, set) => (slot === 'helm' ? HELM[set] : slot === 'chest' ? CHEST[set] : slot === 'gloves' ? GLOVES : BOOTS);

/** Dresses the hero. Returns the meshes, so they can be taken off again. */
export function dress(hero, gear) {
  const worn = [];
  for (const [slot, item] of Object.entries(gear)) {
    if (!item) continue;
    const { set, rarity } = item;
    const g = geo(`worn-${slot}-${set}-${rarity}`, K =>
      shape(slot, set)(K, SETS[set].color, DARK[set], RARITY[rarity].hex, rarity),
    );
    for (const place of PLACES[slot](hero)) worn.push(put(place, g, hero.mat));
  }
  return worn;
}
