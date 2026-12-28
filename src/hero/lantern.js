// The lantern fills with light from every kill. When it is full, Q lets out the art you carry. Each art has its own file.
import { S, P } from '../core/state.js';
import { hasRelic } from '../core/stats.js';
import { ARTS } from '../data/arts.js';
import { toast } from '../ui/hud.js';
import { sfx } from '../ui/sound.js';
import { inFight } from './player.js';
import { burst } from './arts/burst.js';
import { still, updateStill } from './arts/still.js';
import { beam } from './arts/beam.js';
import { leap } from './arts/leap.js';

const USE = { burst, still, beam, leap };

function ready() {
  const { name, color } = ARTS[P.art];
  toast(document.body.classList.contains('touch') ? `${name} is ready` : `${name} is ready (Q)`, P.art, color);
  sfx('lanternReady');
}
export function chargeUp(amount) {
  const before = P.charge;
  P.charge = Math.min(1, P.charge + amount * (hasRelic('lamp') ? 2 : 1));
  if (before < 1 && P.charge >= 1) ready();
}

export function useLantern() {
  if (!inFight() || S.paused || P.leapT > 0) return;
  if (P.charge < 1) return sfx('deny');
  P.charge = 0;
  USE[P.art]();
}
export function updateLantern(dt) {
  updateStill(dt);
}

/** A new art, with a full lantern to try it out. */
export function learnArt(key) {
  P.art = key;
  P.charge = 1;
  toast(`${ARTS[key].name}: press Q`, key, ARTS[key].color, 2600);
  sfx('bless');
}
