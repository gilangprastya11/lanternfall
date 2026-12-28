// Poison on the hero: health seeps away for a few seconds. It never kills, and does not add up.
import { puff } from '../fx.js';
import { rand } from '../core/util.js';
import { S, P } from '../core/state.js';
import { dmgNumber } from '../ui/labels.js';

const LASTS = 3; // seconds
const TICK = 0.6;

/** total: damage over the whole time; armour does not help. */
export function poison(total) {
  if (S.god) return;
  P.poisonT = LASTS;
  P.poisonDps = Math.max(P.poisonT > 0 ? P.poisonDps : 0, total / LASTS);
}

export function updatePoison(dt) {
  if (!(P.poisonT > 0)) return void (P.poisonDps = 0);
  P.poisonT -= dt;
  P.poisonTick -= dt;
  if (!S.sim && Math.random() < dt * 14)
    puff('spark', P.x + rand(-0.4, 0.4), rand(0.4, 1.8), P.z + rand(-0.4, 0.4), 0xb8ff5a, 1, 0.3, 0.15, 0.6, 0.8);
  if (P.poisonTick > 0) return;
  P.poisonTick = TICK;
  const lost = Math.min(P.hp - 1, Math.round(P.poisonDps * TICK));
  if (lost <= 0) return;
  P.hp -= lost;
  dmgNumber(P.x, 2.2, P.z, lost, false, 'venom');
}
