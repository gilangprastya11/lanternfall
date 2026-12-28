// Stillness: time slows down for everybody but the hero. Everything enemies do runs on foeTime(), see core/loop.js.
import { flashLight } from '../../gfx.js';
import { audio } from '../../audio.js';
import { ringFX, glowFX, puff } from '../../fx.js';
import { TAU } from '../../core/util.js';
import { S, P, later } from '../../core/state.js';
import { sfx } from '../../ui/sound.js';

const LASTS = 5; // seconds
const PACE = 0.25; // how fast enemies still are
const BLUE = 0x8fb8ff;

/** Seconds that pass for enemies while dt pass for the hero. */
export const foeTime = dt => (S.stillT > 0 ? dt * PACE : dt);

export function still() {
  S.stillT = LASTS;
  flashLight(P.x, 2.5, P.z, BLUE, 220, 0.9);
  glowFX(P.x, 2.4, P.z, BLUE, 9, 0.7);
  [0, 0.12, 0.24].forEach((t, i) => later(t, () => ringFX(P.x, P.z, 18 - i * 4, BLUE, 1)));
  sfx('stillStart');
  audio.dip(0.35, LASTS - 1);
}

export function updateStill(dt) {
  if (S.stillT <= 0) return;
  S.stillT = Math.max(0, S.stillT - dt);
  if (!S.stillT) return sfx('stillEnd');
  if (S.sim || Math.random() > dt * 30) return;
  // light hangs in the air
  const a = Math.random() * TAU;
  const r = 2 + Math.random() * 9;
  puff('spark', P.x + Math.sin(a) * r, 0.4 + Math.random() * 2.4, P.z + Math.cos(a) * r, BLUE, 1, 0.05, 0.16, 1.2, 0.05);
}
