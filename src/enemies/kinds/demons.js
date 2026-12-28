// The demon realm: hellhound and fiend.
import { puff } from '../../fx.js';
import { rand } from '../../core/util.js';
import { S, P } from '../../core/state.js';
import { ATTACKS } from '../../data/attacks.js';
import { hurtPlayer } from '../../hero/player.js';
import { addZone } from '../../combat/zones.js';
import { sfx } from '../../ui/sound.js';
import { attack } from '../attack.js';
import { holdOff } from '../steps.js';

const burning = (e, x, z, r, dur) => addZone({ kind: 'fire', x, z, r, dur, hurts: Math.round(e.dmg * 0.35) });

export const HELL = {
  breath: {
    strike: e => sfx('dragonFire', e.x, e.z, { rate: 0.9 }),
    during: (e, a) => {
      if (S.sim) return;
      for (let i = 0; i < 3; i++) {
        const q = a.a + rand(-a.shape.half, a.shape.half) * 0.8;
        puff(
          'fire',
          e.x + Math.sin(a.a) * 0.9,
          0.9,
          e.z + Math.cos(a.a) * 0.9,
          0xff7a22,
          1,
          0.5,
          0.7,
          0.4,
          0,
          0,
          0.1,
          Math.sin(q) * 14,
          Math.cos(q) * 14,
        );
      }
    },
  },
  // the ground tears open away from the fiend, and burns for a while
  fissure: {
    during: (e, a) => {
      const n = Math.floor((a.t / a.move.hit) * 5);
      for (a.cracks = a.cracks || 0; a.cracks < n; a.cracks++) {
        const d = 2 + a.cracks * 2.2;
        const [x, z] = [a.from.x + Math.sin(a.a) * d, a.from.z + Math.cos(a.a) * d];
        burning(e, x, z, 1.2, 2.4);
        puff('fire', x, 0.4, z, 0xff7a22, 6, 2, 0.9, 0.5, 3, 0, 0.8);
        sfx('dragonFire', x, z, { rate: 0.8, vol: 0.5 });
        if (a.done || Math.hypot(P.x - x, P.z - z) > 1.5) continue;
        a.done = true;
        hurtPlayer(Math.round(e.dmg * a.move.mul), x, z);
      }
    },
  },
};

export function hound(e, dt, t, see, go) {
  if (attack(e, dt, see, HELL)) {
    const a = e.atk;
    e.lift = a?.name === 'leap' && a.phase === 'hit' ? Math.sin((a.t / a.move.hit) * Math.PI) * 0.9 : 0;
    return 0;
  }
  return holdOff(e, see, go, ATTACKS.hound.hold, 0.9);
}
export function fiend(e, dt, t, see, go) {
  if (attack(e, dt, see, HELL)) return 0;
  return holdOff(e, see, go, ATTACKS.fiend.hold, 0.4);
}
