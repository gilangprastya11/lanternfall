// Ember Fox: leaps through enemies and sets them on fire.
import { buildFox } from '../models/pets.js';
import { puff, slashFX } from '../fx.js';
import { angTo } from '../core/util.js';
import { S, P, G } from '../core/state.js';
import { magicMul, cooldown } from '../core/stats.js';
import { nearest, dmgEnemy } from '../combat/damage.js';
import { setOnFire } from '../combat/status.js';
import { sfx } from '../ui/sound.js';
import { trot, place } from './follow.js';

const LEAP = 0.32; // seconds
const LEAP_SPEED = 24;
const pet = buildFox();
let wait = 1;
let leap = 0;
let hit = new Set();

function pounce(target) {
  leap = LEAP;
  hit = new Set();
  pet.face = angTo(target.x - pet.x, target.z - pet.z);
  slashFX(pet.x, pet.z, pet.face, 2.2, 1.6, 0xff9340, 0.6, 1, 0.1);
  sfx('swingDagger', pet.x, pet.z, { rate: 1.2 });
}
function fly(l, dt) {
  leap -= dt;
  pet.x += Math.sin(pet.face) * LEAP_SPEED * dt;
  pet.z += Math.cos(pet.face) * LEAP_SPEED * dt;
  pet.y = Math.sin((leap / LEAP) * Math.PI) * 0.9;
  const dmg = (20 + 8 * l) * magicMul();
  for (const e of [...G.enemies]) {
    if (e.dying || hit.has(e) || Math.hypot(e.x - pet.x, e.z - pet.z) > e.r + 0.9) continue;
    hit.add(e);
    dmgEnemy(e, dmg, 3, Math.sin(pet.face), Math.cos(pet.face), { col: 'fire', pcol: [0xff9340, 0xffd166] });
    setOnFire(e, dmg * 0.8, 2.5);
  }
  if (!S.sim) puff('fire', pet.x, pet.y + 0.5, pet.z, 0xff7a22, 1, 0.5, 0.5, 0.4, 0.6);
}

function update(l, dt, t) {
  let speed = 1;
  if (leap > 0) fly(l, dt);
  else {
    pet.y = 0;
    speed = trot(pet, P.x + 1.6, P.z + 0.9, 9, dt);
    wait -= dt;
    const target = wait <= 0 && nearest(pet.x, pet.z, 7.5);
    if (target) {
      wait = cooldown(1.7 - 0.18 * l);
      pounce(target);
    }
  }
  place(pet, 1 + 0.05 * l);
  const s = Math.sin(t * 16) * speed;
  pet.legs.forEach((q, i) => (q.rotation.x = (i % 3 ? s : -s) * 0.8));
  pet.tail.rotation.y = Math.sin(t * 5) * 0.4;
  pet.head.rotation.x = Math.sin(t * 2) * 0.06;
}
export const fox = { pet, update };
