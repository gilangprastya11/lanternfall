// Healing Wisp: mends the hero and brings back drops.
import { buildWisp } from '../models/pets.js';
import { puff, ringFX } from '../fx.js';
import { lerp } from '../core/util.js';
import { S, P, G } from '../core/state.js';
import { cooldown } from '../core/stats.js';
import { heal } from '../hero/player.js';
import { fetchable } from '../loot/pickups.js';
import { sfx } from '../ui/sound.js';
import { hover, place } from './follow.js';

const pet = buildWisp();
let wait = 3;

function update(l, dt, t) {
  // flies to the nearest heart or orb and pulls it along
  const prize = G.pickups.find(pk => fetchable(pk) && Math.hypot(pk.x - P.x, pk.z - P.z) < 9 + 2 * l);
  if (prize) {
    const k = 1 - Math.exp(-7 * dt);
    pet.x = lerp(pet.x, prize.x, k);
    pet.z = lerp(pet.z, prize.z, k);
    if (Math.hypot(pet.x - prize.x, pet.z - prize.z) < 0.8) prize.called = true;
  } else hover(pet, Math.sin(t * 1.3) * 1.3, Math.cos(t * 1.3) * 1.3, 2, dt, 5);
  pet.y = 1.8 + Math.sin(t * 3.4) * 0.2;
  pet.face = t;
  place(pet, 0.95 + 0.06 * l);
  const f = Math.sin(t * 26) * 0.7;
  pet.wl.rotation.y = -f;
  pet.wr.rotation.y = f;
  if (!S.sim && Math.random() < dt * 10) puff('spark', pet.x, pet.y, pet.z, 0xffe8a0, 1, 0.3, 0.1, 0.7, 0.2, 0.6);
  wait -= dt;
  if (wait > 0 || P.hp >= P.maxHp) return;
  wait = cooldown(6 - 0.5 * l);
  heal(3 + 2 * l);
  ringFX(P.x, P.z, 1.5, 0xffe48a, 0.5);
  sfx('heal', undefined, 0, { vol: 0.35, rate: 1.3 });
}
export const wisp = { pet, update };
