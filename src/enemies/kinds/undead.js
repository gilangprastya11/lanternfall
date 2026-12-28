// The dead: skeleton archer, skeleton knight, wraith.
import { puff, ringFX } from '../../fx.js';
import { angTo } from '../../core/util.js';
import { P } from '../../core/state.js';
import { arena } from '../../core/arena.js';
import { ATTACKS } from '../../data/attacks.js';
import { sfx } from '../../ui/sound.js';
import { attack } from '../attack.js';
import { shootAngle } from '../shoot.js';
import { keepDistance, holdOff, weave } from '../steps.js';

const arrows = (e, a, spread, mul, speed) => {
  for (const s of spread) shootAngle(e, 'earrow', a + s, speed, Math.round(e.dmg * mul));
  sfx('bowEnemy', e.x, e.z);
};
export const BOW = {
  aimed: { strike: (e, a) => arrows(e, a.a, [0], a.move.mul, 17) },
  volley: { strike: (e, a) => arrows(e, a.a, [-0.36, -0.12, 0.12, 0.36], a.move.mul, 10.5) },
  hop: {
    strike: (e, a) => {
      arrows(e, a.a, [0], a.move.mul, 12);
      puff('smoke', e.x, 0.2, e.z, 0xb8a888, 4, 1.6, 0.6, 0.4, 0.4);
    },
    during: (e, a, dt) => {
      e.x -= Math.sin(a.a) * 9 * dt;
      e.z -= Math.cos(a.a) * 9 * dt;
      e.lift = Math.sin((a.t / a.move.hit) * Math.PI) * 0.7;
    },
    end: e => (e.lift = 0),
  },
};
export function archer(e, dt, t, see, go) {
  if (attack(e, dt, see, BOW)) return 0;
  return keepDistance(e, t, see, go, 6, 10.5);
}

export function knight(e, dt, t, see, go) {
  if (attack(e, dt, see)) return 0;
  return holdOff(e, see, go, ATTACKS.knight.hold) * (see.d > 4 && e.shield > 0 ? 1.15 : 1);
}

const MIST = 0x6fffc0;
function appearBehind(e, a) {
  puff('smoke', e.x, 1, e.z, 0x2a5a50, 8, 1.6, 1, 0.6, 0.8);
  // behind the way the hero looks
  let x = P.x - Math.sin(P.face) * 2.1;
  let z = P.z - Math.cos(P.face) * 2.1;
  const d = Math.hypot(x, z);
  if (d > arena.r - 1) [x, z] = [(x * (arena.r - 1)) / d, (z * (arena.r - 1)) / d];
  e.x = x;
  e.z = z;
  a.a = e.face = angTo(P.x - x, P.z - z);
  ringFX(x, z, 1.6, MIST, 0.4);
  sfx('portal', x, z, { rate: 1.5 });
}
export const HAUNT = { behind: { start: appearBehind }, wail: { strike: e => ringFX(e.x, e.z, 3.4, MIST, 0.5) } };
export function wraith(e, dt, t, see, go) {
  if (attack(e, dt, see, HAUNT)) {
    e.fade = e.atk?.phase === 'wind' ? Math.max(0, 1 - e.atk.t * 4) : 0; // takes shape, then swings
    return 0;
  }
  weave(e, t, go, 0.5);
  e.fade = Math.min(1, Math.max(0, (see.d - 4) / 4)); // hard to see until it is close
  return holdOff(e, see, go, ATTACKS.wraith.hold, 0.8);
}
