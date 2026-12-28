// The curse of a cursed chest: until enough enemies have fallen, any hit is deadly.
import { ringFX, glowFX, burst } from '../fx.js';
import { S, P } from '../core/state.js';
import { toast } from '../ui/hud.js';
import { sfx } from '../ui/sound.js';

/** How many enemies have to fall. */
export const curseLength = () => 10 + S.wave;

export function curseHero() {
  P.curse += curseLength();
  ringFX(P.x, P.z, 5, 0xc0306a, 0.8);
  glowFX(P.x, 1.5, P.z, 0xc0306a, 9, 0.8);
  sfx('curse');
}
export function countForCurse() {
  if (!P.curse) return;
  P.curse--;
  if (P.curse) return;
  toast('The curse is lifted', 'skull', '#7ce0a3', 2200);
  ringFX(P.x, P.z, 4, 0x7ce0a3, 0.6);
  burst(P.x, 1.4, P.z, [0x7ce0a3, 0xffffff], 20, 5, 0.14, 0.7, 4);
  sfx('shieldUp');
}
