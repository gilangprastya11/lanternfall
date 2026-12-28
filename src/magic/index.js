// Every spell and pet, updated once a frame. Each has its own file.
import { orbs, syncOrbs } from './orbs.js';
import { lightning } from './lightning.js';
import { frost } from './frost.js';
import { ward } from './ward.js';
import { meteor } from './meteor.js';
import { blades } from './blades.js';
import { venom } from './venom.js';
import { gravity } from './gravity.js';
import { nova } from './nova.js';
import { updatePets, resetPets } from '../pets/index.js';

const SPELLS = [orbs, lightning, frost, ward, meteor, blades, venom, gravity, nova];

export function updateSkills(dt, t) {
  for (const spell of SPELLS) spell(dt, t);
  updatePets(dt, t);
}
/** After loading a run or learning a skill. */
export function syncMagic() {
  syncOrbs();
}
/** Between runs: the bubble and the cold field must not stay behind. Call after the hero has been reset. */
export function hideMagic() {
  frost(0);
  ward(0, 0);
}
export { resetPets };
