// Goblins and orcs: goblin, brute, bomber, shaman.
import { ringFX, puff } from '../../fx.js';
import { S, P, later } from '../../core/state.js';
import { ATTACKS } from '../../data/attacks.js';
import { hurtPlayer } from '../../hero/player.js';
import { warn } from '../../combat/telegraph.js';
import { living } from '../../combat/damage.js';
import { sfx } from '../../ui/sound.js';
import { attack } from '../attack.js';
import { shootAt, lobBomb } from '../shoot.js';
import { keepDistance, holdOff } from '../steps.js';

export function goblin(e, dt, t, see, go) {
  if (attack(e, dt, see)) return 0;
  return holdOff(e, see, go, ATTACKS.goblin.hold, 0.6);
}

export function brute(e, dt, t, see, go) {
  if (attack(e, dt, see)) return 0;
  return holdOff(e, see, go, ATTACKS.brute.hold);
}

const ahead = k => [P.x + P.vx * k, P.z + P.vz * k];
export const BOMBS = {
  lob: { strike: e => lobBomb(e, ...ahead(0.5)) },
  spread: {
    strike: e => {
      const [x, z] = ahead(0.3);
      const side = Math.atan2(P.x - e.x, P.z - e.z) + Math.PI / 2;
      for (const k of [-1, 0, 1]) lobBomb(e, x + Math.sin(side) * k * 3.4, z + Math.cos(side) * k * 3.4, 1.9);
    },
  },
  drop: {
    strike: e => {
      lobBomb(e, e.x, e.z, 2.4);
      e.hasteT = 1.6; // and off it runs
    },
  },
};
export function bomber(e, dt, t, see, go) {
  if (attack(e, dt, see, BOMBS)) return 0;
  return keepDistance(e, t, see, go, e.hasteT > 0 ? 8 : 5.5, 9.5);
}

// healing must never turn a fight into a stalemate: it does not stack, and stops when the wave has gone on for long
const HEAL_REST = 6; // seconds before the same enemy can be healed again
export const HEAL_UNTIL = 80; // seconds into the wave
const canHeal = o => S.fightT < HEAL_UNTIL && o.type !== 'shaman' && !(S.fightT < o.healedUntil);

function healOthers(e, dt) {
  e.healCd = (e.healCd ?? 3) - dt;
  if (e.healCd > 0 || S.fightT >= HEAL_UNTIL) return;
  const hurt = living().filter(o => !o.boss && !o.def.still && canHeal(o) && Math.hypot(o.x - e.x, o.z - e.z) < 7);
  e.healCd = hurt.length ? 5 : 0.6;
  if (!hurt.length) return;
  ringFX(e.x, e.z, 7, 0x8affa0, 0.7);
  sfx('shieldUp', e.x, e.z, { rate: 0.7 });
  for (const o of hurt) {
    o.hp = Math.min(o.maxHp, o.hp + o.maxHp * 0.2);
    o.healedUntil = S.fightT + HEAL_REST;
    o.hasteT = 2.5;
    puff('spark', o.x, o.h * 0.6, o.z, 0x8affa0, 6, 1, 0.15, 0.8, 1.5, 0, 0.5);
  }
}

const RUNE = 0x9be05a;
function rune(e, x, z) {
  warn({ x, z, r: 1.7 }, 0.85, () => {
    ringFX(x, z, 1.9, RUNE, 0.4);
    puff('spark', x, 0.3, z, RUNE, 14, 2.5, 0.16, 0.6, 4);
    sfx('zap', x, z, { vol: 0.4, rate: 1.3 });
    if (Math.hypot(P.x - x, P.z - z) < 1.95) hurtPlayer(e.dmg, x, z);
  });
}
export const SPELLS = {
  hex: {
    strike: e => {
      shootAt(e, 'hex', 7.5, e.dmg, { turn: 1.5, life: 3.2 });
      sfx('castFire', e.x, e.z, { rate: 1.4, vol: 0.6 });
    },
  },
  runes: { strike: e => [0, 0.45, 0.9].forEach(wait => later(wait, () => !e.dying && rune(e, ...ahead(0.35)))) },
};
export function shaman(e, dt, t, see, go) {
  healOthers(e, dt);
  if (attack(e, dt, see, SPELLS)) return 0;
  return keepDistance(e, t, see, go, 8, 12);
}
