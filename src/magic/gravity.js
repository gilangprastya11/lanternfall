// Gravity Well: a dark star that pulls enemies together and then bursts.
import { ringFX, burst, glowFX } from '../fx.js';
import { S, P, L } from '../core/state.js';
import { hasDuo, magicMul } from '../core/stats.js';
import { thickest, living, hitCircle } from '../combat/damage.js';
import { addZone } from '../combat/zones.js';
import { sfx } from '../ui/sound.js';
import { dropMeteor } from './meteor.js';
import { every } from './timer.js';

const LASTS = 1.8;

function pull(zone, dt) {
  for (const e of living()) {
    const dx = zone.x - e.x;
    const dz = zone.z - e.z;
    const d = Math.hypot(dx, dz);
    if (d > zone.r * 1.4 || d < 0.5 || e.boss) continue;
    const v = (9 / Math.sqrt(e.mass)) * dt;
    e.x += (dx / d) * v;
    e.z += (dz / d) * v;
    e.slow = Math.max(e.slow, 0.6);
  }
}

export function gravity(dt) {
  every(
    'gravity',
    dt,
    l => 8 - 0.7 * l,
    l => {
      const e = thickest(P.x, P.z, 13, 5);
      if (!e) return false;
      const r = 4 + 0.35 * l;
      const dmg = (50 + 18 * l) * magicMul();
      addZone({
        kind: 'gravity',
        x: e.x,
        z: e.z,
        r,
        dur: LASTS,
        dmg: dmg * 0.08,
        opts: { col: 'zap' },
        each: pull,
        end: z => {
          hitCircle(z.x, z.z, r, dmg, 12, { col: 'zap', stun: 0.5, pcol: [0xd8b0ff, 0xffffff] });
          ringFX(z.x, z.z, r * 1.2, 0xb070ff, 0.5);
          glowFX(z.x, 1, z.z, 0xb070ff, r * 2.2, 0.4);
          burst(z.x, 0.8, z.z, [0xb070ff, 0xe8d0ff], 22, 9, 0.18, 0.6, 5);
          S.shake = Math.max(S.shake, 0.25);
          if (hasDuo('comet')) dropMeteor(z.x, z.z, r, (80 + 24 * L('meteor')) * magicMul());
          sfx('boom', z.x, z.z, { rate: 0.7 });
        },
      });
      sfx('gravity', e.x, e.z);
    },
  );
}
