// Dragon Pet: spits fireballs that explode.
import { buildDragon } from '../models.js';
import { angTo } from '../core/util.js';
import { P, L, later } from '../core/state.js';
import { magicMul, cooldown } from '../core/stats.js';
import { nearest } from '../combat/damage.js';
import { fireBall } from '../combat/shots.js';
import { sfx } from '../ui/sound.js';
import { hover, face, place } from './follow.js';

const REACH = 14;
const pet = buildDragon();
let wait = 1;

function flap(t) {
  const a = Math.sin(t * 13) * 0.65 + 0.15;
  const o = Math.sin(t * 13 - 0.9) * 0.6;
  pet.wl.rotation.z = -a;
  pet.wr.rotation.z = a;
  pet.wl.userData.o.rotation.z = -o;
  pet.wr.userData.o.rotation.z = o;
}
function spit(target, l) {
  const a = angTo(target.x - pet.x, target.z - pet.z);
  fireBall(pet.x + Math.sin(a) * 0.5, pet.y, pet.z + Math.cos(a) * 0.5, a, (16 + 7 * l) * magicMul(), 1.5 + 0.12 * l);
  sfx('dragonFire', pet.x, pet.z);
}

function update(l, dt, t) {
  hover(pet, -1.5 + Math.sin(t * 0.8) * 0.25, -0.9, 2.6 + Math.sin(t * 3) * 0.18, dt);
  const target = nearest(pet.x, pet.z, REACH);
  if (target) face(pet, target.x - pet.x, target.z - pet.z, dt);
  else face(pet, Math.sin(P.face), Math.cos(P.face), dt);
  place(pet, 0.9 + 0.06 * l);
  flap(t);
  pet.tail.forEach((q, i) => {
    q.rotation.y = Math.sin(t * 3 - i * 0.7) * 0.28;
    q.rotation.x = Math.sin(t * 4 - i * 0.6) * 0.14 + 0.08;
  });
  pet.head.rotation.x = Math.sin(t * 3) * 0.08;
  pet.body.rotation.x = -0.12;
  wait -= dt;
  if (wait > 0 || !target) return;
  wait = cooldown(1.8 - 0.2 * l);
  const shots = l >= 5 ? 3 : l >= 3 ? 2 : 1;
  const used = new Set();
  for (let i = 0; i < shots; i++) {
    const next = nearest(pet.x, pet.z, REACH, used) || target;
    used.add(next);
    later(i * 0.12, () => L('dragon') && spit(next, l));
  }
}
export const dragon = { pet, update };
