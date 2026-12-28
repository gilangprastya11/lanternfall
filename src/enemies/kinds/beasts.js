// The wild things: slime, slime mother, bat, wolf, spider, thornback.
import { puff, burst, ringFX } from '../../fx.js';
import { TAU } from '../../core/util.js';
import { S } from '../../core/state.js';
import { collide } from '../../core/collide.js';
import { ATTACKS } from '../../data/attacks.js';
import { addZone } from '../../combat/zones.js';
import { sfx } from '../../ui/sound.js';
import { attack } from '../attack.js';
import { shootAt, shootAngle } from '../shoot.js';
import { holdOff, weave } from '../steps.js';

export function slime(e, dt, t, see, go) {
  if (attack(e, dt, see)) return 0;
  return holdOff(e, see, go, ATTACKS.slime.hold, 0.7);
}

const puddle = (e, x, z, r) => addZone({ kind: 'toxic', x, z, r, dur: 4, every: 0.5, hurts: Math.round(e.dmg * 0.4) });
export const GOO = {
  flop: { end: e => puddle(e, e.x, e.z, 2.2) },
  spit: {
    strike: e => {
      for (const s of [-0.3, 0, 0.3]) shootAt(e, 'hex', 9, Math.round(e.dmg * 0.8), { spread: s, r: 0.4 });
      sfx('dieSlime', e.x, e.z, { rate: 1.3, vol: 0.7 });
    },
  },
};
export function mother(e, dt, t, see, go) {
  if (attack(e, dt, see, GOO)) return 0;
  return holdOff(e, see, go, ATTACKS.mother.hold);
}

export function bat(e, dt, t, see, go) {
  if (attack(e, dt, see)) return 0;
  weave(e, t, go);
  return holdOff(e, see, go, ATTACKS.bat.hold, 0.9);
}

export function wolf(e, dt, t, see, go) {
  const busy = attack(e, dt, see);
  if (busy) {
    const a = e.atk;
    if (a?.name === 'leap' && a.phase === 'hit') e.lift = Math.sin((a.t / a.move.hit) * Math.PI) * 0.7;
    else e.lift = 0;
    return 0;
  }
  return holdOff(e, see, go, ATTACKS.wolf.hold, 0.85); // the pack runs around the hero
}

export const SILK = {
  web: {
    strike: e => {
      shootAt(e, 'web', 11, Math.round(e.dmg * 0.4), { slow: 1.6 });
      sfx('bowEnemy', e.x, e.z, { rate: 0.6 });
    },
  },
  pounce: { end: e => puff('spark', e.x, 0.4, e.z, 0xb8ff6a, 10, 3, 0.16, 0.5, 3) },
};
export function spider(e, dt, t, see, go) {
  if (attack(e, dt, see, SILK)) return 0;
  weave(e, t, go, 0.9);
  // scuttles in bursts
  return holdOff(e, see, go, ATTACKS.spider.hold, 1) * (Math.sin(t * 2.2 + e.seed) > -0.3 ? 1.25 : 0.25);
}

export const CURL = {
  roll: {
    // off a wall it bounces, once
    during: (e, a) => {
      if (Math.random() < 0.4) puff('smoke', e.x, 0.2, e.z, 0xb8a888, 1, 1, 0.7, 0.4, 0.4);
      const o = { x: e.x, z: e.z };
      collide(o, e.r * 0.9);
      const [nx, nz] = [o.x - e.x, o.z - e.z];
      const d = Math.hypot(nx, nz);
      if (d < 0.05 || a.bounced) return;
      a.bounced = true;
      const [vx, vz] = [Math.sin(a.a), Math.cos(a.a)];
      const into = (vx * nx + vz * nz) / d;
      a.a = Math.atan2(vx - (2 * into * nx) / d, vz - (2 * into * nz) / d);
      burst(e.x, 0.4, e.z, [0xc9b48a, 0x8a6a48], 8, 5, 0.16, 0.5, 4);
      sfx('rock', e.x, e.z);
    },
  },
  quills: {
    strike: (e, a) => {
      const n = e.elite ? 14 : 10;
      const off = a.a; // one of them flies straight at the hero
      for (let i = 0; i < n; i++) shootAngle(e, 'earrow', off + (i / n) * TAU, 9, Math.round(e.dmg * 0.8), { life: 1.1, y: 0.7 });
      if (!S.sim) ringFX(e.x, e.z, 2.2, 0xf0e0b0, 0.3);
      sfx('spikes', e.x, e.z, { rate: 1.4, vol: 0.6 });
    },
  },
};
export function thornback(e, dt, t, see, go) {
  if (attack(e, dt, see, CURL)) return 0;
  return holdOff(e, see, go, ATTACKS.thornback.hold, 0.6);
}
