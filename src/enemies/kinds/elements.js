// Fire and ice: ember imp, frost troll.
import { spikeFX, burst } from '../../fx.js';
import { S, P } from '../../core/state.js';
import { ATTACKS } from '../../data/attacks.js';
import { hurtPlayer } from '../../hero/player.js';
import { addZone } from '../../combat/zones.js';
import { sfx } from '../../ui/sound.js';
import { attack } from '../attack.js';
import { shootAt } from '../shoot.js';
import { keepDistance, holdOff, weave } from '../steps.js';
import { HEAL_UNTIL } from './raiders.js';

export const FLAMES = {
  fan: {
    strike: (e, a) => {
      for (const s of [-0.28, 0, 0.28]) shootAt(e, 'flame', 10, Math.round(e.dmg * a.move.mul), { spread: s });
      sfx('dragonFire', e.x, e.z, { rate: 1.3, vol: 0.7 });
    },
  },
  dive: {
    during: (e, a, dt) => {
      a.trail = (a.trail || 0) - dt;
      if (a.trail > 0) return;
      a.trail = 0.13;
      addZone({ kind: 'fire', x: e.x, z: e.z, r: 0.95, dur: 1.8, hurts: Math.round(e.dmg * 0.4) });
    },
  },
};
export function imp(e, dt, t, see, go) {
  if (attack(e, dt, see, FLAMES)) return 0;
  const speed = keepDistance(e, t, see, go, 4.5, 9);
  weave(e, t, go, 0.8);
  return speed;
}

const RIFT_STEP = 1.9; // metres between two bursts of ice
export const COLD = {
  rift: {
    // the ice runs away from the troll
    during: (e, a) => {
      const n = Math.floor((a.t / a.move.hit) * (a.shape.len / RIFT_STEP));
      for (a.ice = a.ice || 0; a.ice < n; a.ice++) {
        const d = (a.ice + 1) * RIFT_STEP;
        const [x, z] = [a.from.x + Math.sin(a.a) * d, a.from.z + Math.cos(a.a) * d];
        spikeFX(x, z, 1);
        sfx('spikes', x, z, { vol: 0.5, rate: 1.2 });
        if (a.done || Math.hypot(P.x - x, P.z - z) > 1.45) continue;
        a.done = true;
        hurtPlayer(Math.round(e.dmg * a.move.mul), x, z);
        P.webT = Math.max(P.webT, 0.8);
      }
    },
  },
  slam: { strike: e => burst(e.x, 0.3, e.z, [0xdaf2ff, 0x8fc4e0], 16, 7, 0.24, 0.6, 5) },
  snowball: {
    strike: e => {
      shootAt(e, 'snow', 12, Math.round(e.dmg * 0.8), { r: 0.6, slow: 1 });
      sfx('bowEnemy', e.x, e.z, { rate: 0.5 });
    },
  },
};
export function troll(e, dt, t, see, go) {
  if (S.fightT < HEAL_UNTIL) e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.012 * dt); // slowly heals
  if (attack(e, dt, see, COLD)) return 0;
  return holdOff(e, see, go, ATTACKS.troll.hold);
}
