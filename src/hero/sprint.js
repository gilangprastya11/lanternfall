// Sprint: keep holding the dash button after a dash to run. You cannot attack while you do.
import { puff, ringFX } from '../fx.js';
import { S, P } from '../core/state.js';
import { dashHeld } from '../ui/input.js';
import { sfx } from '../ui/sound.js';

export const SPRINT_SPEED = 0.45;
const GUST = 0.34; // seconds between two breaths of wind
let gustT = 0;

export const sprinting = () => P.sprint;

/** After a dash, when the button is still down. */
export function tryStart(moving) {
  if (!dashHeld() || !moving) return;
  P.sprint = true;
  ringFX(P.x, P.z, 1.2, 0xffe0a0, 0.3);
}
export function updateSprint(dt, moving) {
  if (!P.sprint) return;
  P.sprint = dashHeld() && moving && P.drinkT <= 0 && P.webT <= 0;
  if (!P.sprint || S.sim) return;
  gustT -= dt;
  if (gustT <= 0) {
    gustT = GUST;
    sfx('sprint');
  }
  if (Math.random() < dt * 22) puff('smoke', P.x, 0.2, P.z, 0xd8c8a0, 1, 0.5, 0.6, 0.4, 0.5);
  if (Math.random() < dt * 30) puff('spark', P.x, 0.4 + Math.random(), P.z, 0xffd890, 1, 0.3, 0.13, 0.35, 0.1);
}
