// Skyfall: up into the air, and down on the crowd.
import { flashLight } from '../../gfx.js';
import { slamFX, scorchFX, burst, puff } from '../../fx.js';
import { clamp, angTo } from '../../core/util.js';
import { S, P } from '../../core/state.js';
import { collide } from '../../core/collide.js';
import { thickest, hitCircle } from '../../combat/damage.js';
import { aimPoint } from '../../ui/input.js';
import { sfx } from '../../ui/sound.js';
import { artPower } from './power.js';

const LASTS = 0.75; // seconds in the air
const FAR = 11;
const RADIUS = 5.5;
const POWER = 1.7;
const HIGH = 4.2;

let from = { x: 0, z: 0 };
let to = { x: 0, z: 0 };

export function leap() {
  const goal = aimPoint() || thickest(P.x, P.z, FAR, 4) || { x: P.x + Math.sin(P.face) * 4, z: P.z + Math.cos(P.face) * 4 };
  const d = Math.hypot(goal.x - P.x, goal.z - P.z) || 1;
  const far = Math.min(d, FAR) / d;
  from = { x: P.x, z: P.z };
  to = { x: P.x + (goal.x - P.x) * far, z: P.z + (goal.z - P.z) * far };
  collide(to, 0.45);
  P.leapT = LASTS;
  P.inv = Math.max(P.inv, 0.1);
  P.dashT = P.webT = P.drinkT = 0;
  P.face = angTo(to.x - from.x, to.z - from.z);
  puff('smoke', P.x, 0.2, P.z, 0xd8c8a0, 14, 4, 1, 0.6, 0.6, 0, 0.5);
  sfx('skyJump');
}

function land() {
  P.lift = 0;
  P.vx = P.vz = 0;
  P.inv = Math.max(P.inv, 0.5);
  hitCircle(P.x, P.z, RADIUS, artPower() * POWER, 18, { stun: 1.2, col: 'fire', pcol: [0xff9a6a, 0xffe0b0] });
  slamFX(P.x, P.z, RADIUS, 0xffb070);
  scorchFX(P.x, P.z, RADIUS * 0.7);
  burst(P.x, 0.5, P.z, [0x5a4a40, 0xffb04a, 0xffe0b0], 34, 10, 0.24, 0.9, 7);
  flashLight(P.x, 2, P.z, 0xffa050, 150, 0.45);
  S.shake = Math.max(S.shake, 0.7);
  S.hitStop = 0.07;
  sfx('skyLand');
}

/** Moves the hero through the air. Called instead of walking while P.leapT runs. */
export function fly(dt) {
  P.leapT = Math.max(0, P.leapT - dt);
  const q = clamp(1 - P.leapT / LASTS, 0, 1);
  P.x = from.x + (to.x - from.x) * q;
  P.z = from.z + (to.z - from.z) * q;
  P.lift = Math.sin(Math.min(1, q ** 0.8) * Math.PI) * HIGH; // quickly up, longer at the top, hard down
  P.inv = Math.max(P.inv, 0.1);
  P.moveAmt = 0;
  if (!S.sim) puff('spark', P.x, 0.2 + P.lift, P.z, 0xffc070, 1, 0.5, 0.15, 0.4, -1);
  if (!P.leapT) land();
}
