// The hero attacks: which weapon does what. Melee and ranged weapons each have their own file.
import { tierOf, TIER_COL } from '../models.js';
import { angTo } from '../core/util.js';
import { P, L } from '../core/state.js';
import { wStats } from '../core/stats.js';
import { MELEE } from './attacks-melee.js';
import { RANGED } from './attacks-ranged.js';

const ATTACKS = { ...MELEE, ...RANGED };

/** target: an enemy, or just a point on the ground when the player aims with the mouse. */
export function doAttack(target) {
  const w = wStats();
  const ang = angTo(target.x - P.x, target.z - P.z);
  P.animT = 0;
  P.animDur = w.W.anim;
  P.animDir = P.face = ang;
  P.animAlt = !P.animAlt;
  P.swings++;
  ATTACKS[P.weapon.type]({
    ...w,
    ang,
    target,
    extra: L('multi'),
    col: TIER_COL[tierOf(w.lvl)],
    opts: { crit: w.crit, weapon: true },
  });
}
