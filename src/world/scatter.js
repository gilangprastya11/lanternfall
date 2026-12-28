// Small things on the ground that make it look lived in: ferns, pebbles, fallen leaves, mushrooms and twigs.
import * as THREE from 'three';
import { Kit, MAT, Q, TIERS, mulberry } from '../gfx.js';
import { heightAt, onRoad, POND } from './terrain.js';
import { fernGeo } from './trees.js';

const TAU = Math.PI * 2;
const NEAR = 8; // the square stays clean
const FAR = 84;

function pebbles() {
  const K = new Kit(101);
  for (let i = 0; i < 6; i++) {
    const a = K.rng() * TAU;
    const r = 0.05 + K.rng() * 0.32;
    const size = 0.04 + K.rng() * 0.08;
    K.rock(size, i % 2 ? 0xa29a8c : 0x8b857b, Math.sin(a) * r, size * 0.35, Math.cos(a) * r, { s: [1.2, 0.7, 1] });
  }
  return K.geo();
}
function leaves() {
  const K = new Kit(102);
  for (let i = 0; i < 9; i++) {
    const a = K.rng() * TAU;
    const r = Math.sqrt(K.rng()) * 0.7;
    const s = 0.07 + K.rng() * 0.05;
    const leaf = new THREE.BufferGeometry();
    const fold = s * 0.25;
    const v = [-s, fold, 0, 0, 0, s * 0.6, s * 1.2, fold, 0, -s, fold, 0, s * 1.2, fold, 0, 0, 0, -s * 0.6];
    leaf.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    const turn = [(K.rng() - 0.5) * 0.5, K.rng() * TAU, (K.rng() - 0.5) * 0.5];
    K.add(leaf, 0xffffff, Math.sin(a) * r, 0.035, Math.cos(a) * r, { r: turn, m: 'leaf', jit: 0.25, grad: 0 });
  }
  return K.geo();
}
function mushrooms() {
  const K = new Kit(103);
  for (const [x, z, h] of [
    [0, 0, 0.2],
    [0.16, 0.08, 0.13],
    [-0.1, 0.14, 0.1],
  ]) {
    K.cyl(0.025, 0.04, h, 7, 0xf0e6d0, x, h / 2, z, { m: 'plaster' });
    const cap = new THREE.SphereGeometry(h * 0.55, 9, 4, 0, TAU, 0, 1.6);
    K.add(cap, 0xffffff, x, h * 0.86, z, { s: [1, 0.75, 1], m: 'skin', rough: 0.4 });
    for (let i = 0; i < 4; i++)
      K.ball(h * 0.07, 0xfff6e4, x + Math.sin(i * 1.7) * h * 0.3, h * 1.17, z + Math.cos(i * 1.7) * h * 0.3, { d: 0 });
  }
  return K.geo();
}
function twigs() {
  const K = new Kit(104);
  for (let i = 0; i < 2; i++) {
    const a = K.rng() * TAU;
    const [s, c] = [Math.sin(a) * 0.2, Math.cos(a) * 0.2];
    const bend = (K.rng() - 0.5) * 0.2;
    const line = [
      [-s, 0.03, -c],
      [bend, 0.06, bend],
      [s, 0.03, c],
    ];
    K.tube(line, 0.012, 0x5a4030, { m: 'bark', seg: 4, a: 5 });
  }
  return K.geo();
}

/** place(model, list, material, shadow) puts copies into the world and gives back the meshes; free(x, z, pad) is true where nothing stands. */
export function scatter(place, free) {
  const rng = mulberry(500);
  const pick = list => list[Math.floor(rng() * list.length)];
  const spread = (count, pad, colors, size, ok) => {
    const list = [];
    for (let i = 0; i < count; i++) {
      const a = rng() * TAU;
      const r = Math.sqrt(NEAR * NEAR + rng() * (FAR * FAR - NEAR * NEAR));
      const [x, z] = [Math.sin(a) * r, Math.cos(a) * r];
      if (Math.hypot(x - POND[0], z - POND[1]) < 5.6 || !ok(x, z) || !free(x, z, pad)) continue;
      list.push({ x, y: heightAt(x, z), z, ry: rng() * TAU, s: size[0] + rng() * (size[1] - size[0]), c: pick(colors) });
    }
    return list;
  };
  const offRoad = (x, z) => !onRoad(x, z, 0.3);
  const anywhere = () => true;
  const greens = [0xffffff, 0xe4ffd4, 0xd0ecc4];
  const all = [
    place(fernGeo(), spread(1100, 0.2, greens, [0.7, 1.5], offRoad), MAT.foliage, false),
    place(pebbles(), spread(1900, 0, [0xffffff, 0xe8e0d4, 0xd4d8dc], [0.7, 1.6], anywhere), MAT.prop, false),
    place(leaves(), spread(1300, 0, [0xe08a3a, 0xc86030, 0xd8b040, 0x9a7a3a], [0.8, 1.5], anywhere), MAT.prop, false),
    place(mushrooms(), spread(420, 0.1, [0xd8433a, 0xb87a4a, 0xe8dcc8], [0.9, 1.9], offRoad), MAT.prop, false),
    place(twigs(), spread(380, 0, [0xffffff, 0xd8ccc0], [0.8, 1.6], anywhere), MAT.prop, false),
  ].flat();
  const show = T => all.forEach(m => (m.visible = T.scatter));
  Q.onChange.push(show);
  show(TIERS[Q.tier]);
}
