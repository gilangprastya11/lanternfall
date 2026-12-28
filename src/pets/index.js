// Pets follow the hero and fight on their own. Each has its own file.
import { S, P, L } from '../core/state.js';
import { hasDuo } from '../core/stats.js';
import { dragon } from './dragon.js';
import { fox } from './fox.js';
import { owl } from './owl.js';
import { wisp } from './wisp.js';
import { pebble } from './pebble.js';

/** pet: the model with its place in the world, update(level, dt, t): what it does */
export const PETS = { dragon, fox, owl, wisp, pebble };

const PACK = 1.4; // Pack Hunt: how much faster they are

export function updatePets(dt, t) {
  const pace = hasDuo('pack') ? PACK : 1;
  for (const [key, { pet, update }] of Object.entries(PETS)) {
    const l = L(key);
    pet.g.visible = l > 0 && !S.sim;
    if (l) update(l, dt * pace, t);
  }
}
/** Puts pets next to the hero: at the start of a run, or when a new one joins. */
export function resetPets(key) {
  for (const [k, { pet }] of Object.entries(PETS)) {
    if (key && k !== key) continue;
    pet.x = P.x;
    pet.z = P.z;
  }
}
export const hidePets = () => Object.values(PETS).forEach(({ pet }) => (pet.g.visible = false));
