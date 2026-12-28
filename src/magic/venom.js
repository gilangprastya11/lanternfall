// Venom Cloud: poison that hangs over a crowd.
import { P } from '../core/state.js';
import { magicMul } from '../core/stats.js';
import { thickest } from '../combat/damage.js';
import { addZone } from '../combat/zones.js';
import { sfx } from '../ui/sound.js';
import { tempest } from './duos/index.js';
import { every } from './timer.js';

const LASTS = 4;

export function venom(dt) {
  every(
    'venom',
    dt,
    l => 5 - 0.4 * l,
    l => {
      const e = thickest(P.x, P.z, 12);
      if (!e) return false;
      addZone({
        kind: 'venom',
        x: e.x,
        z: e.z,
        r: 2.6 + 0.3 * l,
        dur: LASTS,
        dmg: 7 * l * magicMul(),
        opts: { col: 'venom' },
        each: tempest,
      });
      sfx('dieSlime', e.x, e.z, { rate: 0.6 });
    },
  );
}
