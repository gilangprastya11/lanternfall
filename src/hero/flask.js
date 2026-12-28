// The health flask: a few sips of potion that you drink when you choose. Drinking takes a moment, and you are slow and do not
// attack while you do. Waves refill one sip, bosses all of them.
import { flashLight } from '../gfx.js';
import { puff, ringFX, glowFX } from '../fx.js';
import { S, P } from '../core/state.js';
import { LEVELS } from '../data/difficulty.js';
import { bought } from '../meta/cells.js';
import { dmgNumber } from '../ui/labels.js';
import { toast } from '../ui/hud.js';
import { sfx } from '../ui/sound.js';
import { inFight } from './player.js';

const DRINK = 0.67; // seconds with the flask at the lips
const POUR = 1; // seconds over which the health comes back
export const DRINK_SLOW = 0.45;
const GREEN = 0x7ce0a3;

export const flaskSize = () => 2 + bought('flask');
const strength = () => 0.6 + 0.1 * bought('brew');
export const drinking = () => P.drinkT > 0;

/** n: how many sips come back; leave it out to fill up. Gives back whether there was room. */
export function refillFlask(n = 99) {
  const before = P.sips;
  P.sips = Math.min(flaskSize(), P.sips + n);
  return P.sips > before;
}

export function drink() {
  if (!inFight() || S.paused || drinking() || P.pour > 0 || P.dashT > 0 || P.hp <= 0) return;
  if (P.sips < 1 || P.hp >= P.maxHp) {
    sfx('deny');
    return P.sips < 1 ? toast('The flask is empty', 'flask', '#ff9a8a') : toast('Your health is full', 'flask');
  }
  P.drinkT = DRINK;
  sfx('drink');
}

// the sip only counts once it is swallowed, so dashing away in time saves it
function swallow() {
  P.sips--;
  P.pour = Math.round(P.maxHp * strength() * LEVELS[S.level].heal);
  dmgNumber(P.x, 2.6, P.z, `+${Math.min(P.pour, Math.ceil(P.maxHp - P.hp))}`, false, 'heal');
  ringFX(P.x, P.z, 2.4, GREEN, 0.5);
  glowFX(P.x, 1.4, P.z, GREEN, 6, 0.5);
  flashLight(P.x, 1.6, P.z, GREEN, 70, 0.6);
  sfx('heal');
}

export function updateFlask(dt) {
  if (P.dashT > 0) P.drinkT = 0;
  if (P.drinkT > 0) {
    P.drinkT -= dt;
    if (P.drinkT <= 0) swallow();
  }
  if (P.pour <= 0) return;
  P.pourLeft = P.pourLeft > 0 ? P.pourLeft : POUR;
  const part = P.pourLeft <= dt ? P.pour : (P.pour * dt) / P.pourLeft;
  P.hp = Math.min(P.maxHp, P.hp + part);
  P.pour -= part;
  P.pourLeft -= dt;
  if (P.pourLeft <= 0) P.pour = P.pourLeft = 0;
  if (!S.sim && Math.random() < dt * 40)
    puff('spark', P.x + Math.random() - 0.5, 0.4 + Math.random(), P.z + Math.random() - 0.5, GREEN, 1, 0.4, 0.14, 0.7, 1.8);
}
