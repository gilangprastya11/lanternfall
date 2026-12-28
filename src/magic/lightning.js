// Thunder Call: lightning out of a clear sky.
import { boltFX, ringFX, burst } from '../fx.js';
import { shuffle } from '../core/util.js';
import { P, later } from '../core/state.js';
import { magicMul } from '../core/stats.js';
import { living, dmgEnemy } from '../combat/damage.js';
import { sfx } from '../ui/sound.js';
import { every } from './timer.js';

const REACH = 14;

function strike(e, l) {
  if (e.dying) return;
  boltFX(e.x, e.z, 0x8fd8ff);
  ringFX(e.x, e.z, 1.9, 0x9fe4ff, 0.35);
  burst(e.x, 0.5, e.z, [0x9fe4ff, 0xffffff], 10, 6, 0.12, 0.35, 5);
  dmgEnemy(e, (30 + 8 * l) * magicMul(), 2, e.x - P.x, e.z - P.z, { stun: 0.35, col: 'zap' });
  sfx('zap', e.x, e.z);
}

export function lightning(dt) {
  every(
    'lightning',
    dt,
    l => 3.4 - 0.4 * l,
    l => {
      const near = living().filter(e => Math.hypot(e.x - P.x, e.z - P.z) < REACH);
      if (!near.length) return false;
      shuffle(near)
        .slice(0, l)
        .forEach((e, i) => later(i * 0.07, () => strike(e, l)));
    },
  );
}
