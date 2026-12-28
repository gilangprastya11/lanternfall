// How much a heavy blow takes. The numbers are in data/heavy.js.
import { P } from '../core/state.js';
import { HEAVY } from '../data/heavy.js';

/** 70% of full health. */
export const takeShare = () => Math.ceil(P.maxHp * HEAVY.share);
/** Everything but the last 15% of full health. */
export const leaveLittle = () => {
  const left = P.maxHp * HEAVY.leaves;
  return P.hp > left + 0.5 ? P.hp - left : P.hp;
};
