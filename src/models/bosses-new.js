// The model of the Hollow Lich. The dragon has its own folder, src/dragon.
import * as THREE from 'three';
import { glow } from '../fx.js';
import { rig, geo, put, pivot, eyes } from '../models.js';

const TAU = Math.PI * 2;
const GOLD = { metal: 0.8, rough: 0.3 };
const STEEL = { metal: 0.7, rough: 0.4 };
const BONE = 0xe6e2cc;
const sides = [-1, 1];

function lich(e) {
  const robe = 0x23303c;
  const robe2 = 0x344a58;
  const cold = 0x5aff9a;
  const p = rig(
    e,
    'lich',
    { hip: 1.2, lx: 0.3, neck: 3.6, nz: 0.12, ax: 0.95, sh: 3.3, bob: 0.05 },
    {
      torso: K => {
        K.add(new THREE.CylinderGeometry(0.62, 1.25, 2.6, 11), robe, 0, 1.75, 0, { s: [1, 1, 0.82], top: robe2, jit: 0.1 });
        for (let i = 0; i < 13; i++) {
          const a = (i / 13) * TAU;
          K.cone(0.3, 1.0 + (i % 3) * 0.3, 4, i % 2 ? robe : robe2, Math.sin(a) * 1.02, 0.55, Math.cos(a) * 0.84, {
            r: [Math.PI, a, 0],
            jit: 0.12,
          });
        }
        // ribs glowing from within
        for (let i = 0; i < 5; i++)
          K.torus(0.5 - i * 0.05, 0.06, BONE, 0, 3.05 - i * 0.2, 0.12, { r: [1.5, 0, 0], s: [1, 0.75, 1], a: 5, b2: 12 });
        K.ball(0.26, cold, 0, 2.7, 0.16, { em: 2.6, jit: 0.3 });
        K.box(0.3, 2.0, 0.08, 0xb08a40, 0, 1.55, 0.86, { r: [-0.16, 0, 0], ...GOLD });
        for (let i = 0; i < 4; i++)
          K.box(0.14, 0.14, 0.1, cold, 0, 2.2 - i * 0.42, 0.82 + i * 0.07, { em: 1.6, r: [0, 0, 0.78] });
        for (const s of sides)
          for (let i = 0; i < 4; i++)
            K.cone(0.17 - i * 0.02, 0.95 - i * 0.14, 5, BONE, s * (0.62 + i * 0.2), 3.55 - i * 0.12, -0.1, {
              r: [-0.2, 0, -s * (0.35 + i * 0.28)],
            });
        K.box(1.7, 2.6, 0.1, 0x182028, 0, 2.1, -0.75, { r: [0.14, 0, 0], jit: 0.1 });
      },
      leg: K => K.box(0.2, 0.5, 0.2, robe, 0, -0.3, 0),
      arm: (K, s) => {
        K.cone(0.42, 1.3, 7, robe2, 0, -0.45, 0, { jit: 0.1 });
        K.cyl(0.07, 0.08, 0.7, 6, BONE, 0, -1.2, 0);
        K.box(0.24, 0.24, 0.2, BONE, 0, -1.62, 0.02);
        for (let i = 0; i < 4; i++) K.cone(0.04, 0.34, 4, BONE, (i - 1.5) * 0.08, -1.88, 0.06, { r: [Math.PI - 0.3, 0, 0] });
        if (s < 0) return;
        K.tube(
          [
            [0, -3.6, 0.2],
            [0.05, -2, 0.18],
            [-0.04, -0.4, 0.2],
            [0, 1.0, 0.2],
          ],
          0.075,
          0x3a2a30,
          { a: 6, seg: 16, jit: 0.1 },
        );
        K.tube(
          [
            [0, 0.9, 0.2],
            [0.42, 1.2, 0.2],
            [0.44, 1.7, 0.2],
            [0.05, 2.0, 0.2],
          ],
          0.075,
          BONE,
          { a: 6, seg: 12 },
        );
        K.tube(
          [
            [0, 0.9, 0.2],
            [-0.42, 1.2, 0.2],
            [-0.44, 1.7, 0.2],
            [-0.05, 2.0, 0.2],
          ],
          0.075,
          BONE,
          { a: 6, seg: 12 },
        );
        K.add(new THREE.OctahedronGeometry(0.3), cold, 0, 1.45, 0.2, { em: 3, jit: 0.2, s: [1, 1.4, 1] });
      },
      head: K => {
        K.box(0.86, 0.78, 0.8, BONE, 0, 0.42, 0.04, { b: 0.2 });
        K.box(0.56, 0.3, 0.5, BONE, 0, -0.02, 0.16, { b: 0.08 });
        for (let i = 0; i < 6; i++) K.box(0.075, 0.12, 0.05, 0xffffff, (i - 2.5) * 0.09, 0.04, 0.42, { b: 0 });
        for (const s of sides) K.box(0.25, 0.25, 0.08, 0x0c1410, s * 0.2, 0.42, 0.42, { b: 0.04 });
        eyes(K, 0.2, 0.42, 0.45, 0.065, cold, 5);
        K.box(0.1, 0.14, 0.05, 0x0c1410, 0, 0.24, 0.44, { b: 0 });
        K.cyl(0.5, 0.46, 0.2, 10, 0xb08a40, 0, 0.82, 0.02, GOLD);
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * TAU;
          K.cone(
            0.09,
            0.62 + (i % 2) * 0.3,
            4,
            i % 2 ? 0xd0a850 : 0xb08a40,
            Math.sin(a) * 0.46,
            1.14 + (i % 2) * 0.12,
            0.02 + Math.cos(a) * 0.46,
            GOLD,
          );
        }
      },
    },
  );
  p.legL.visible = p.legR.visible = false; // it floats
  p.floats = true;
  const orb = glow(cold, 3.2, 0.6);
  orb.position.set(0, 1.45, 0.2);
  p.armR.add(orb);
  // skulls circling it
  const orbit = pivot(0, 2.4, 0, p.body);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU;
    const m = put(
      orbit,
      geo('lich-skull', K => {
        K.box(0.4, 0.36, 0.38, BONE, 0, 0, 0, { b: 0.1 }).box(0.26, 0.14, 0.24, BONE, 0, -0.2, 0.06);
        eyes(K, 0.09, 0.02, 0.2, 0.045, cold, 5);
      }),
      e.mat,
    );
    m.position.set(Math.sin(a) * 2.2, 0, Math.cos(a) * 2.2);
    m.rotation.y = a;
  }
  p.orbit = orbit;
  p.glowCol = cold;
}

export const NEW_BOSSES = { lich };
