// The fairground in the north, behind the big wheel: striped tents, a turning carousel and strings of lights.
import * as THREE from 'three';
import { scene, lit } from '../gfx.js';
import { tent, strings, barrel, crate, lantern, WOOD } from '../world.js';
import { yard, TAU } from './yard.js';

const CREAM = 0xf6ecd8;
const RED = 0xd8433a;
const GOLD = 0xf2c14e;

function horse(K, x, z, turn, color) {
  const c = Math.cos(turn);
  const s = Math.sin(turn);
  const part = (w, h, d, col, dx, dy, dz, o = {}) =>
    K.box(w, h, d, col, x + dx * c + dz * s, dy, z - dx * s + dz * c, { ...o, r: [o.tip || 0, turn, 0] });
  part(0.4, 0.42, 0.95, color, 0, 1.35, 0, { b: 0.1 });
  part(0.26, 0.6, 0.3, color, 0, 1.75, 0.5, { tip: 0.5, b: 0.06 });
  part(0.24, 0.26, 0.5, color, 0, 2.02, 0.75, { b: 0.06 });
  part(0.44, 0.12, 0.4, RED, 0, 1.6, 0);
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) part(0.12, 0.55, 0.12, color, sx * 0.13, 0.95, sz * 0.36, { tip: sz * 0.5 });
  K.cyl(0.04, 0.04, 3.2, 6, GOLD, x, 1.9, z, { metal: 0.7, rough: 0.3 });
}
function carousel(y, dx, dz) {
  const base = y.kit(61, dx, dz);
  base.cyl(3.5, 3.7, 0.4, 20, WOOD, 0, 0.2, 0, { jit: 0.08 });
  y.show(base);
  const K = y.kit(62);
  K.base = null;
  K.cyl(0.45, 0.55, 3.4, 10, CREAM, 0, 2.1, 0);
  for (let i = 0; i < 16; i++) {
    // striped roof, one slice at a time
    const a0 = (i / 16) * TAU;
    const a1 = ((i + 1) / 16) * TAU;
    const p = (a, r, h) => [Math.sin(a) * r, h, Math.cos(a) * r];
    const g = new THREE.BufferGeometry();
    const v = [
      ...p(a0, 3.6, 3.7),
      ...p(a1, 3.6, 3.7),
      0,
      5.3,
      0,
      ...p(a0, 3.6, 3.3),
      ...p(a1, 3.6, 3.3),
      ...p(a1, 3.6, 3.7),
      ...p(a0, 3.6, 3.3),
      ...p(a1, 3.6, 3.7),
      ...p(a0, 3.6, 3.7),
    ];
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    K.add(g, i % 2 ? CREAM : RED, 0, 0, 0, { jit: 0.03, grad: 0.1 });
    K.ball(0.09, 0xffd070, ...p(a0, 3.62, 3.3), { em: 2.2, d: 0 });
  }
  K.ball(0.25, GOLD, 0, 5.4, 0, { metal: 0.7, rough: 0.3 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    horse(K, Math.sin(a) * 2.5, Math.cos(a) * 2.5, a + Math.PI / 2, [0xffffff, 0x8a6a4a, 0xe8d8c0][i % 3]);
  }
  const top = K.mesh(lit({ fade: true, side: THREE.DoubleSide }));
  top.position.set(y.x + dx, 0.4, y.z + dz);
  scene.add(top);
  y.animate(dt => (top.rotation.y += dt * 0.35));
  y.block(dx, dz, 3.8);
  y.lamp(dx, 2.8, dz + 3.6);
}

export function fairground() {
  const y = yard(2.8, 65, 14);
  carousel(y, 0, 0);
  tent(y.x - 9, y.z + 3, 0x3f8f8a, 5);
  tent(y.x + 8.5, y.z + 4, 0xc8402f, 6);
  tent(y.x + 6.5, y.z - 8, 0x6f4794, 7);
  tent(y.x - 6.5, y.z - 8.5, 0xd9822e, 8);
  const K = y.kit(60);
  const poles = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * TAU + 0.3;
    return [Math.sin(a) * 11, Math.cos(a) * 11];
  });
  for (const [x, z] of poles) {
    K.cyl(0.07, 0.1, 4, 7, CREAM, x, 2, z);
    lantern(K, x, 4.2, z, 0.8);
    y.block(x, z, 0.25);
    y.lamp(x, 3.8, z);
  }
  crate(K, 3.5, 0, 6.5, 0.9, 0.4);
  crate(K, 3.7, 0.9, 6.5, 0.55, 0.9);
  barrel(K, 4.7, 0, 6.8, 1);
  y.block(4, 6.6, 1);
  y.show(K);
  const point = ([x, z]) => [y.x + x, 3.9, y.z + z];
  strings(poles.map((p, i) => [point(p), point(poles[(i + 1) % poles.length]), 0.9, true]));
}
