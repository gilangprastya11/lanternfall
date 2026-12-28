// Arcane Nova: a ring of force around the hero.
import { flashLight } from '../gfx.js';
import { ringFX, puff } from '../fx.js';
import { P } from '../core/state.js';
import { magicMul } from '../core/stats.js';
import { nearest, hitCircle } from '../combat/damage.js';
import { sfx } from '../ui/sound.js';
import { bladeStorm } from './duos/index.js';
import { every } from './timer.js';

export function nova(dt) {
  every(
    'nova',
    dt,
    l => 5 - 0.5 * l,
    l => {
      const r = 4.5 + 0.5 * l;
      if (!nearest(P.x, P.z, r)) return false;
      ringFX(P.x, P.z, r, 0xff8ae0, 0.5);
      ringFX(P.x, P.z, r * 0.7, 0xffffff, 0.35);
      flashLight(P.x, 1.6, P.z, 0xff8ae0, 90, 0.35);
      puff('spark', P.x, 0.8, P.z, 0xffa8ea, 26, 9, 0.18, 0.5, 1.5);
      hitCircle(P.x, P.z, r, (26 + 10 * l) * magicMul(), 13, { col: 'zap', pcol: [0xff8ae0, 0xffffff] });
      bladeStorm();
      sfx('castFire', undefined, 0, { rate: 0.7, vol: 1.2 });
    },
  );
}
