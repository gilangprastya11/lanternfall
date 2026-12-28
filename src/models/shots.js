// Models of the newer projectiles. The first ones are still in models.js (projMesh).
import * as THREE from 'three';
import { MAT } from '../gfx.js';
import { K as KIND, fxMesh, glow } from '../fx.js';
import { geo, put, projMesh } from '../models.js';
import { chakramRing } from './weapons-new.js';

const add = (g, name, build) => put(g, geo('shot-' + name, build), MAT.prop, false);
const flat = { r: [1.57, 0, 0] };

const NEW = {
  heavy(g, col) {
    const t = col === 0xffc04d ? 2 : col === 0x8fdcff ? 1 : 0;
    add(g, 'heavy' + t, K => {
      K.cyl(0.045, 0.045, 1.15, 6, 0x6a4a34, 0, 0, 0, flat);
      K.cone(0.13, 0.42, 4, [0xe6eef6, 0x9fe0ff, 0xffd166][t], 0, 0, 0.72, { ...flat, em: t ? 2.2 : 0.6 });
      for (const a of [0, 1.57, 3.14, 4.71])
        K.box(0.015, 0.16, 0.3, 0xd8433a, Math.sin(a) * 0.08, Math.cos(a) * 0.08, -0.45, { r: [0, 0, -a], b: 0 });
    });
    g.add(glow(0xffe2b0, 1.5, 0.6));
  },
  shard(g) {
    add(g, 'shard', K => K.add(new THREE.OctahedronGeometry(0.16), 0xaeeaff, 0, 0, 0, { em: 2.2, s: [0.8, 0.8, 2.1], jit: 0.2 }));
    g.add(glow(0x7fd8ff, 1.5, 0.8));
  },
  chakram(g) {
    add(g, 'chakram', K =>
      chakramRing(K, { tier: 1, em: 2, blade: 0xe6eef8, trim: 0xc9d6e6, glowC: 0xaabfff }, 0, 0, 0, {}),
    ).rotation.x = 1.57;
    g.children[0].scale.setScalar(1.35);
    g.add(glow(0xaabfff, 2.2, 0.55));
  },
  wind(g) {
    const m = fxMesh(KIND.SLASH, 0xa8ffe0, 1);
    m.userData.u.uA.value.set(2.1, 0.4, 0.2, 0);
    m.userData.u.uP.value = 0.62;
    m.scale.setScalar(1.7);
    m.position.z = -0.9;
    g.add(m, glow(0x9fffdc, 1.8, 0.5));
  },
  // the Demon King's sword throws these
  crescent(g) {
    for (const [size, o] of [
      [2.6, 1],
      [2.1, 0.7],
    ]) {
      const m = fxMesh(KIND.SLASH, 0xff3a4a, o);
      m.userData.u.uA.value.set(1.9, 0.4, 0.2, 0);
      m.userData.u.uP.value = 0.6;
      m.scale.setScalar(size);
      m.position.z = -size * 0.55;
      g.add(m);
    }
    g.add(glow(0xff3a4a, 2.6, 0.55));
  },
  spirit(g) {
    add(g, 'spirit', K => {
      K.plate(
        [
          [-0.09, 0],
          [-0.1, 0.8],
          [0, 1.15],
          [0.1, 0.8],
          [0.09, 0],
        ],
        0.05,
        0xc8d8ff,
        0,
        0,
        -0.4,
        { ...flat, em: 1.8 },
      );
      K.box(0.4, 0.07, 0.07, 0x8aa0ff, 0, 0, -0.42, { em: 1.6 });
      K.box(0.06, 0.06, 0.3, 0x8aa0ff, 0, 0, -0.6, { em: 1.2 });
    });
    g.add(glow(0x9ab0ff, 2, 0.6));
  },
  hex(g) {
    add(g, 'hex', K => K.ball(0.2, 0xa8ff6a, 0, 0, 0, { em: 2.6, jit: 0.3 }));
    g.add(glow(0x8aff5a, 1.8, 0.8));
  },
  flame(g) {
    add(g, 'flame', K =>
      K.ball(0.22, 0xff7a2a, 0, 0, 0, { em: 3, jit: 0.4 }).cone(0.14, 0.5, 5, 0xff4a1a, 0, 0, -0.3, {
        r: [-1.57, 0, 0],
        em: 2.4,
      }),
    );
    g.add(glow(0xff5a1a, 2, 0.8));
  },
  web(g) {
    add(g, 'web', K => {
      K.ball(0.14, 0xf2f2ff, 0, 0, 0, { em: 0.8 });
      for (let i = 0; i < 6; i++) K.box(0.5, 0.025, 0.025, 0xe8e8ff, 0, 0, 0, { r: [i, i * 1.3, i * 0.52], b: 0, em: 0.7 });
    });
    g.add(glow(0xe8e8ff, 1.2, 0.4));
  },
  skull(g) {
    add(g, 'skull', K => {
      K.box(0.42, 0.36, 0.4, 0xe8f0dc, 0, 0.05, 0, { b: 0.1, em: 0.4 });
      K.box(0.28, 0.14, 0.26, 0xd8e0cc, 0, -0.16, 0.06, { em: 0.3 });
      for (const s of [-1, 1]) K.box(0.11, 0.11, 0.05, 0x4aff8a, s * 0.1, 0.06, 0.2, { em: 5, b: 0 });
    });
    g.add(glow(0x5aff9a, 2.1, 0.8));
  },
  snow(g) {
    add(g, 'snow', K => K.rock(0.4, 0xdaf2ff, 0, 0, 0, { em: 0.4 }));
    g.add(glow(0x9fdcff, 1.6, 0.5));
  },
};

export function shotMesh(kind, col) {
  if (!NEW[kind]) return projMesh(kind, col);
  const g = new THREE.Group();
  NEW[kind](g, col);
  return g;
}
