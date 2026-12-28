// Fire Orbs: fireballs that circle the hero.
import * as THREE from 'three';
import { scene } from '../gfx.js';
import { orbMesh } from '../models.js';
import { puff, releaseAll } from '../fx.js';
import { TAU } from '../core/util.js';
import { S, P, G, L } from '../core/state.js';
import { magicMul } from '../core/stats.js';
import { dmgEnemy } from '../combat/damage.js';
import { setOnFire } from '../combat/status.js';
import { steam } from './duos/index.js';

const SPEED = 2.7;
const HIT_AGAIN = 0.45; // seconds before the same enemy is hit again
const group = new THREE.Group();
scene.add(group);
const meshes = [];
let angle = 0;

export function syncOrbs() {
  const n = L('orbs') ? L('orbs') + 1 : 0;
  while (meshes.length < n) {
    const g = orbMesh();
    g.position.set(P.x, 1, P.z);
    group.add(g);
    meshes.push(g);
  }
  while (meshes.length > n) {
    const g = meshes.pop();
    group.remove(g);
    releaseAll(g);
  }
}

export function orbs(dt, t) {
  const l = L('orbs');
  if (!l) return;
  angle += dt * SPEED;
  const R = 2.3 + 0.12 * l;
  const dmg = 12 * (1 + 0.25 * (l - 1)) * magicMul();
  meshes.forEach((m, i) => {
    const a = angle + (i / meshes.length) * TAU;
    const x = P.x + Math.sin(a) * R;
    const z = P.z + Math.cos(a) * R;
    m.position.set(x, 1 + Math.sin(t * 3 + i) * 0.12, z);
    for (const e of [...G.enemies]) {
      if (e.dying || e.orbCd > 0 || Math.hypot(e.x - x, e.z - z) >= e.r + 0.45) continue;
      e.orbCd = HIT_AGAIN;
      dmgEnemy(e, dmg, 3, e.x - P.x, e.z - P.z, { col: 'fire', pcol: [0xff7a2a, 0xffd166] });
      if (l >= 4) setOnFire(e, dmg * 0.6, 2);
      steam(e, dmg);
    }
    if (S.sim) return;
    m.children[0].rotation.z += dt * 9;
    if (Math.random() < dt * 24) puff('fire', x, m.position.y, z, 0xff7a22, 1, 0.3, 0.42, 0.34, 0.7, -1);
  });
}
