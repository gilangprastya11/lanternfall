// Rush: beat enough enemies quickly and you run faster for a while. Every further kill keeps it going.
import { puff } from '../fx.js';
import { S, P } from '../core/state.js';
import { toast } from '../ui/hud.js';
import { sfx } from '../ui/sound.js';

const WINDOW = 3; // seconds between the first and the last kill
const LASTS = 6; // seconds
export const RUSH_SPEED = 0.25;
const needed = () => 8 + Math.floor(S.wave / 2); // the crowds grow too

let recent = [];

export function countForRush() {
  recent = recent.filter(t => t <= S.time && S.time - t < WINDOW);
  recent.push(S.time);
  if (P.rushT > 0) P.rushT = LASTS;
  else if (recent.length >= needed()) {
    P.rushT = LASTS;
    toast('Rush! You run faster', 'dash', '#9fd8ff');
    sfx('dash', undefined, 0, { rate: 1.4 });
  }
}

export function updateRush(dt) {
  if (P.rushT <= 0) return;
  P.rushT = Math.max(0, P.rushT - dt);
  if (!S.sim && P.moveAmt > 0.4 && Math.random() < dt * 30)
    puff('spark', P.x, 0.3 + Math.random() * 1.2, P.z, 0x9fd8ff, 1, 0.4, 0.13, 0.4, 0.2);
}
