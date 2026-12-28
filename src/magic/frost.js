// Frost Aura: a cold field around the hero.
import { scene } from '../gfx.js';
import { K, fxMesh, puff } from '../fx.js';
import { TAU } from '../core/util.js';
import { S, P, G, L } from '../core/state.js';
import { magicMul } from '../core/stats.js';
import { dmgEnemy } from '../combat/damage.js';

const TICK = 0.5;
const field = fxMesh(K.FROST, 0x6fc4f0, 0.5);
field.visible = false;
scene.add(field);
let left = 0;

export function frost(dt) {
  const l = L('frost');
  field.visible = l > 0 && !S.sim;
  if (!l) return;
  const R = 2.4 + 0.45 * l;
  field.position.set(P.x, 0.08, P.z);
  field.scale.setScalar(R);
  field.userData.u.uA.value.x = R;
  left -= dt;
  const tick = left <= 0;
  if (tick) left = TICK;
  for (const e of [...G.enemies]) {
    if (e.dying || Math.hypot(e.x - P.x, e.z - P.z) >= R + e.r) continue;
    e.slow = Math.max(e.slow, (0.3 + 0.05 * l) * (e.boss ? 0.5 : 1));
    e.frosted = S.time + 0.1;
    if (tick) dmgEnemy(e, 4 * l * magicMul(), 0, 0, 0, { col: 'ice', crit: 0, pcol: [0xa8ecff, 0xffffff] });
  }
  if (S.sim || Math.random() > 0.3) return;
  const a = Math.random() * TAU;
  const r = Math.random() * R;
  puff('spark', P.x + Math.sin(a) * r, 0.2, P.z + Math.cos(a) * r, 0xbfeeff, 1, 0.3, 0.1, 1, 1.2, 0.4);
}
