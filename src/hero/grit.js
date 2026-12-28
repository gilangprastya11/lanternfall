// Staying alive by skill: win back lost health by hitting back (recovery), and survive one deadly blow (last stand).
import { ringFX, glowFX } from '../fx.js';
import { S, P } from '../core/state.js';
import { LEVELS } from '../data/difficulty.js';
import { bought } from '../meta/cells.js';
import { hitCircle } from '../combat/damage.js';
import { toast } from '../ui/hud.js';
import { sfx } from '../ui/sound.js';

const SHARE = 0.5; // of every loss can be won back
const WAIT = 1; // seconds before it starts to fade
const FADE = 0.25; // of full health per second
const PER_DAMAGE = 0.12; // health per point of damage dealt with the weapon
const PER_HIT = 0.1; // of the loss, at most, per hit
const GAP = 0.2; // seconds between hits that count, so one swing through a crowd does not give everything back

const STAND_HP = 0.25; // only above this share of health

/** Call after health was lost. */
export function openWound(loss) {
  P.loss = loss;
  P.wound = Math.min(P.maxHp - P.hp, P.wound + loss * SHARE * LEVELS[S.level].heal);
  P.woundT = WAIT + bought('grudge');
}
/** A hit with the weapon in hand closes the wound a little. */
export function hitBack(damage) {
  if (P.wound <= 0 || P.hp <= 0 || P.backT > 0) return;
  P.backT = GAP;
  const back = Math.min(P.wound, damage * PER_DAMAGE, P.loss * PER_HIT);
  P.wound -= back;
  P.hp = Math.min(P.maxHp, P.hp + back);
}

/** Would this hit kill? Then, once in every wave, it leaves the hero standing with 1 health. */
export function lastStand(hit) {
  if (P.curse || hit < P.hp || P.stood || P.hp <= P.maxHp * STAND_HP) return hit;
  P.stood = true;
  ringFX(P.x, P.z, 6, 0xffe0a0, 0.6);
  glowFX(P.x, 1.5, P.z, 0xffe0a0, 9, 0.5);
  hitCircle(P.x, P.z, 6, 5, 14, { stun: 1, crit: 0 });
  toast('Last stand! Drink or run', 'stand', '#ffd166', 2200);
  sfx('block', undefined, 0, { rate: 0.7, vol: 1.4 });
  return P.hp - 1;
}

export function updateGrit(dt) {
  P.backT -= dt;
  P.woundT -= dt;
  if (P.woundT <= 0) P.wound -= P.maxHp * FADE * dt;
  P.wound = Math.max(0, Math.min(P.wound, P.maxHp - P.hp));
}
