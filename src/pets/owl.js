// Frost Owl: drops icicles that slow enemies.
import { buildOwl } from '../models/pets.js';
import { angTo } from '../core/util.js';
import { L, P, later } from '../core/state.js';
import { magicMul, cooldown } from '../core/stats.js';
import { nearest } from '../combat/damage.js';
import { fireShard } from '../combat/shots.js';
import { sfx } from '../ui/sound.js';
import { hover, face, place } from './follow.js';

const pet = buildOwl();
let wait = 1;

function update(l, dt, t) {
  hover(pet, 1.4 + Math.sin(t * 0.7) * 0.3, -1.2, 2.5 + Math.sin(t * 2.4) * 0.16, dt, 3.4);
  const target = nearest(pet.x, pet.z, 13);
  if (target) face(pet, target.x - pet.x, target.z - pet.z, dt);
  else face(pet, Math.sin(P.face), Math.cos(P.face), dt);
  place(pet, 0.95 + 0.05 * l);
  const f = Math.sin(t * 9) * 0.6;
  pet.wl.rotation.z = -f;
  pet.wr.rotation.z = f;
  pet.body.rotation.x = 0.15;
  wait -= dt;
  if (wait > 0 || !target) return;
  wait = cooldown(2.4 - 0.25 * l);
  const n = 1 + Math.ceil(l / 2);
  const a = angTo(target.x - pet.x, target.z - pet.z);
  for (let i = 0; i < n; i++)
    later(i * 0.09, () => L('owl') && fireShard(pet.x, 1.5, pet.z, a + (i - (n - 1) / 2) * 0.3, (13 + 5 * l) * magicMul(), {}));
  sfx('frost', pet.x, pet.z, { vol: 1.6 });
}
export const owl = { pet, update };
