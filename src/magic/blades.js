// Spirit Blades: ghost swords that hunt.
import { ringFX } from '../fx.js';
import { TAU } from '../core/util.js';
import { P, later } from '../core/state.js';
import { magicMul } from '../core/stats.js';
import { nearest } from '../combat/damage.js';
import { fireSpirit } from '../combat/shots.js';
import { sfx } from '../ui/sound.js';
import { every } from './timer.js';

export function blades(dt) {
  every(
    'blades',
    dt,
    l => 4 - 0.4 * l,
    l => {
      if (!nearest(P.x, P.z, 13)) return false;
      const n = l + 1;
      ringFX(P.x, P.z, 2.2, 0x9ab0ff, 0.4);
      for (let i = 0; i < n; i++)
        later(i * 0.06, () => {
          const a = (i / n) * TAU;
          fireSpirit(P.x + Math.sin(a) * 1.2, P.z + Math.cos(a) * 1.2, a, (18 + 5 * l) * magicMul(), 1 + Math.floor(l / 2));
        });
      sfx('swingSpear', undefined, 0, { rate: 1.5, vol: 0.8 });
    },
  );
}
