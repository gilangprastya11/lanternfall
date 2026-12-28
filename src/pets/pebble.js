// Pebble Golem: walks up to enemies and stomps.
import { buildPebble } from '../models/pets.js';
import { slamFX, burst } from '../fx.js';
import { P } from '../core/state.js';
import { magicMul, cooldown } from '../core/stats.js';
import { nearest, hitCircle } from '../combat/damage.js';
import { sfx } from '../ui/sound.js';
import { trot, place } from './follow.js';

const REACH = 2.6;
const pet = buildPebble();
let wait = 1;
let stomp = 0;

function slam(l) {
  const r = REACH + 0.2 * l;
  hitCircle(pet.x, pet.z, r, (28 + 12 * l) * magicMul(), 8, { stun: 0.6 + 0.1 * l, pcol: [0xb8c0d0, 0x7fe8ff] });
  slamFX(pet.x, pet.z, r, 0x9fd8ff);
  burst(pet.x, 0.2, pet.z, [0x9aa2b8, 0x848ca4], 10, 5, 0.18, 0.5, 4);
  sfx('slam', pet.x, pet.z, { rate: 1.3, vol: 0.7 });
}

function update(l, dt, t) {
  wait -= dt;
  const foe = nearest(P.x, P.z, 8);
  let speed = 0;
  if (stomp > 0) {
    stomp -= dt;
    if (stomp <= 0) slam(l);
  } else {
    speed = foe ? trot(pet, foe.x, foe.z, 6, dt, foe.r + 1) : trot(pet, P.x - 1.4, P.z + 1.3, 6.5, dt);
    if (wait <= 0 && nearest(pet.x, pet.z, REACH - 0.6)) {
      wait = cooldown(3 - 0.3 * l);
      stomp = 0.28;
    }
  }
  pet.y = stomp > 0 ? Math.sin((stomp / 0.28) * Math.PI) * 0.8 : 0;
  place(pet, 0.95 + 0.07 * l);
  const s = Math.sin(t * 10) * speed;
  pet.legs[0].rotation.x = s * 0.7;
  pet.legs[1].rotation.x = -s * 0.7;
  pet.armL.rotation.x = stomp > 0 ? -2.6 : -s * 0.6;
  pet.armR.rotation.x = stomp > 0 ? -2.6 : s * 0.6;
  pet.body.rotation.z = s * 0.08;
}
export const pebble = { pet, update };
