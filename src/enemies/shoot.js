// Enemy shots and thrown bombs.
import * as THREE from 'three';
import { boomFX, burst, addFx } from '../fx.js';
import { angTo } from '../core/util.js';
import { S, P, G } from '../core/state.js';
import { makeProj } from '../combat/projectiles.js';
import { telegraph } from '../combat/telegraph.js';
import { hurtPlayer } from '../hero/player.js';
import { bombMesh } from '../models/items.js';
import { sfx } from '../ui/sound.js';

const BOMB_AIR = 0.95; // seconds a bomb is in the air
const BOMB_R = 2.3;

/** Shoots a little ahead of the hero. o: spread, r, life, turn, slow, aoe, y (height). */
export function shootAt(e, kind, speed, dmg, o = {}) {
  const lead = (Math.hypot(P.x - e.x, P.z - e.z) / speed) * 0.6;
  const a = angTo(P.x + P.vx * lead - e.x, P.z + P.vz * lead - e.z) + (o.spread || 0);
  shootAngle(e, kind, a, speed, dmg, o);
}
export function shootAngle(e, kind, a, speed, dmg, o = {}) {
  const y = o.y ?? (e.boss ? 2 : 1.3);
  G.eproj.push(makeProj(kind, e.x + Math.sin(a) * e.r, y, e.z + Math.cos(a) * e.r, a, speed, { dmg, life: 3, r: 0.3, ...o }));
}

// a mesh that flies in an arc and lands after `secs`
export function arcTo(mesh, x0, y0, z0, x1, z1, secs, height = 5) {
  if (S.sim) return;
  const g = new THREE.Group();
  g.add(mesh);
  addFx(g, secs, (o, p) => {
    o.position.set(x0 + (x1 - x0) * p, y0 * (1 - p) + Math.sin(p * Math.PI) * height, z0 + (z1 - z0) * p);
    o.rotation.set(p * 9, p * 5, 0);
  });
}

export function lobBomb(e, x, z, r = BOMB_R) {
  arcTo(bombMesh(), e.x, 1.6, e.z, x, z, BOMB_AIR);
  sfx('foeSwing', e.x, e.z);
  telegraph(x, z, r, BOMB_AIR, () => {
    boomFX(x, z, r);
    burst(x, 0.5, z, [0x3a3230, 0xffb04a], 8, 6, 0.18, 0.5, 5);
    sfx('boom', x, z);
    if (Math.hypot(P.x - x, P.z - z) < r + 0.3) hurtPlayer(e.dmg, x, z);
  });
}
