// The ring of standing stones in the south, older than the village. The runes glow at night.
import * as THREE from 'three';
import { yard, TAU } from './yard.js';

const STONE = 0x9a968c;
const DARK = 0x6f6c68;
const MOSS = 0x6c8f48;
const RUNE = 0x7fd8ff;
const RING = 8;
const N = 11;

function standingStone(K, a, h, fallen) {
  const x = Math.sin(a) * RING;
  const z = Math.cos(a) * RING;
  if (fallen) {
    K.box(0.9, 0.8, h, STONE, x, 0.35, z, { r: [0.08, a + 0.9, 0.1], b: 0.16, jit: 0.1, top: MOSS });
    return;
  }
  const lean = [(K.rng() - 0.5) * 0.12, a, (K.rng() - 0.5) * 0.12];
  K.box(1.25, h, 0.75, STONE, x, h / 2, z, { r: lean, b: 0.18, jit: 0.1, top: MOSS });
  // runes on the side that faces the middle
  for (let i = 0; i < 3; i++) {
    const inner = RING - 0.42;
    K.box(0.34, 0.09, 0.06, RUNE, Math.sin(a) * inner, h * 0.4 + i * 0.32, Math.cos(a) * inner, {
      r: [0, a, (i - 1) * 0.7],
      em: 1.5,
      b: 0,
    });
  }
}
function arch(K, x, z, turn) {
  const c = Math.cos(turn);
  const s = Math.sin(turn);
  const at = d => [x + c * d, z - s * d];
  for (const side of [-1, 1]) {
    const [px, pz] = at(side * 1.7);
    for (let i = 0; i < 5; i++)
      K.box(0.86 - (i % 2) * 0.08, 0.72, 0.86, i % 2 ? DARK : STONE, px, 0.36 + i * 0.7, pz, {
        r: [0, turn + (K.rng() - 0.5) * 0.12, 0],
        jit: 0.12,
      });
  }
  for (let i = 0; i < 4; i++) {
    const t = -1 + (i / 3) * 1.5; // the last stones have fallen out
    const [px, pz] = at(t * 1.7);
    K.box(0.95, 0.6, 0.8, STONE, px, 3.75 + (1 - t * t) * 0.7, pz, { r: [0, turn, t * 0.5], jit: 0.12, top: MOSS });
  }
}

export function ruins() {
  const y = yard(5.87, 65, 13);
  const K = y.kit(50);
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU;
    const fallen = i === 4 || i === 8;
    standingStone(K, a, fallen ? 2.8 : 2.6 + K.rng() * 1.3, fallen);
    y.block(Math.sin(a) * RING, Math.cos(a) * RING, fallen ? 1.05 : 0.75);
  }
  // paving and the altar
  for (let i = 0; i < 70; i++) {
    const a = K.rng() * TAU;
    const r = Math.sqrt(K.rng()) * 6.8;
    K.box(0.7 + K.rng() * 0.5, 0.1, 0.6 + K.rng() * 0.4, i % 3 ? DARK : STONE, Math.sin(a) * r, 0.03, Math.cos(a) * r, {
      r: [0, K.rng() * 3, 0],
      jit: 0.1,
    });
  }
  K.cyl(1.5, 1.7, 0.4, 9, DARK, 0, 0.2, 0, { jit: 0.1 });
  K.cyl(1.05, 1.2, 0.6, 9, STONE, 0, 0.65, 0, { jit: 0.1 });
  y.block(0, 0, 1.6);
  arch(K, -10, -7, 0.7);
  y.block(-10 - Math.cos(0.7) * 1.7, -7 + Math.sin(0.7) * 1.7, 0.6);
  y.block(-10 + Math.cos(0.7) * 1.7, -7 - Math.sin(0.7) * 1.7, 0.6);
  y.show(K);
  // a crystal that hovers over the altar
  const C = y.kit(51);
  C.base = null;
  C.add(new THREE.OctahedronGeometry(0.55), RUNE, 0, 0, 0, { em: 2, s: [1, 1.8, 1], jit: 0.2 });
  const crystal = y.show(C);
  y.lamp(0, 2.6, 0);
  y.animate((dt, t) => {
    crystal.position.set(y.x, 2.4 + Math.sin(t * 1.3) * 0.18, y.z);
    crystal.rotation.y = t * 0.8;
  });
}
