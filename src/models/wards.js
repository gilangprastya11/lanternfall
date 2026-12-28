// What protects a boss until it is broken: the crystals of the Golem King and the soul lanterns of the Lich.
import * as THREE from 'three';
import { glow } from '../fx.js';
import { geo, put } from '../models.js';

const STEEL = { metal: 0.75, rough: 0.36 };

function hover(e, name, build, color, y) {
  const body = new THREE.Group();
  e.g.add(body);
  put(body, geo(name, build), e.mat);
  const g = glow(color, 3.4, 0.6);
  g.position.y = y;
  body.add(g);
  e.parts = { body, head: null, kind: 'still' };
}

const crystal = e =>
  hover(
    e,
    'ward-crystal',
    K => {
      const ice = { em: 0.8, rough: 0.1, jit: 0.08, top: 0xc8f8ff };
      K.cone(0.55, 1.5, 6, 0x4ab8e0, 0, 1.75, 0, ice);
      K.cone(0.55, 0.9, 6, 0x4ab8e0, 0, 0.56, 0, { ...ice, r: [Math.PI, 0, 0] });
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        K.cone(0.16, 0.7, 5, 0x6fe8ff, Math.sin(a) * 0.55, 0.8 + (i % 2) * 0.35, Math.cos(a) * 0.55, {
          ...ice,
          r: [Math.cos(a) * 0.5, 0, -Math.sin(a) * 0.5],
        });
      }
    },
    0x6ff0ff,
    1.3,
  );

const lantern = e =>
  hover(
    e,
    'ward-lantern',
    K => {
      K.box(0.5, 0.75, 0.5, 0x5aff9a, 0, 1.4, 0, { em: 2.4, b: 0.08 });
      K.box(0.72, 0.1, 0.72, 0x2a2e38, 0, 0.96, 0, STEEL);
      K.cone(0.6, 0.45, 4, 0x2a2e38, 0, 2.02, 0, { r: [0, Math.PI / 4, 0], ...STEEL });
      for (const x of [-0.29, 0.29]) for (const z of [-0.29, 0.29]) K.box(0.07, 0.85, 0.07, 0x3a4048, x, 1.4, z, STEEL);
      K.torus(0.15, 0.035, 0x3a4048, 0, 2.36, 0, STEEL);
      K.ball(0.19, 0xe6e2cc, 0, 0.62, 0, { d: 2 });
      for (const s of [-1, 1]) K.ball(0.05, 0x0a1210, s * 0.07, 0.64, 0.16);
    },
    0x5aff9a,
    1.4,
  );

export const WARDS = { crystal, lantern };
