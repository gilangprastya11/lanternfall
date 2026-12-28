// The spear: long and narrow, step aside. And one swing in which the only safe place is right next to him.
import { boltFX, thrustFX, ringFX, burst } from '../../../fx.js';
import { TAU, rand } from '../../../core/util.js';
import { S, P, later } from '../../../core/state.js';
import { collide } from '../../../core/collide.js';
import { hurtPlayer } from '../../../hero/player.js';
import { telegraph, warn } from '../../../combat/telegraph.js';
import { inside } from '../../../combat/areas.js';
import { sfx } from '../../../ui/sound.js';
import { impact, share, toHero, cast } from '../common.js';
import { fight, lane, near } from './steps.js';

const VIOLET = 0xa45aff;
const thrust = (len, wait, more) => ({
  pose: 'thrust',
  wait,
  area: lane(len, 1.7),
  mul: 0.95,
  lunge: 1.6,
  after: 0.06,
  pitch: 1.5,
  ...more,
});

const RING = { r: 9.5, safe: 3.4 };
const AIR = 1.05;

// lines of light run out from where the spear struck
function star(e, n) {
  const first = rand(0, TAU);
  for (let i = 0; i < n; i++) {
    const shape = { x: e.x, z: e.z, a: first + (i / n) * TAU, len: 15, w: 1.5 };
    warn(shape, 0.75, () => {
      if (e.dying) return;
      thrustFX(shape.x, shape.z, shape.a, shape.len, VIOLET);
      if (inside(shape, P.x, P.z, 0.2)) hurtPlayer(share(e, 0.8), shape.x, shape.z);
    });
  }
  later(0.75, () => !e.dying && sfx('zap', e.x, e.z, { rate: 0.7 }));
}

export const SPEAR = {
  // quick, quick, and the long one
  thrusts: e =>
    fight(
      e,
      [
        thrust(10, 0.55),
        thrust(10, 0.38),
        ...(e.phase > 2 ? [thrust(10, 0.34)] : []),
        thrust(16, 0.72, { mul: 1.25, lunge: 5, area: lane(16, 2.2) }),
      ],
      1,
    ),
  // everything around him, except close by
  reach: e =>
    fight(
      e,
      [
        {
          pose: 'side',
          wait: 1.15,
          area: o => ({ x: o.x, z: o.z, r: RING.r, safe: [{ x: o.x, z: o.z, r: RING.safe }] }),
          mul: 1.2,
          spin: true,
          hit: 0.3,
          quiet: true,
          land: o => {
            ringFX(o.x, o.z, RING.r, VIOLET, 0.35);
            ringFX(o.x, o.z, RING.r * 0.8, 0xffffff, 0.3);
          },
        },
        thrust(11, 0.6),
      ],
      0.9,
    ),
  // up, and down on the hero with the point first
  skewer: e => {
    const spotted = { x: P.x + P.vx * 0.25, z: P.z + P.vz * 0.25 };
    collide(spotted, e.r);
    e.state = 'leap';
    e.st = AIR + 0.55;
    e.jump = { t: 0, x0: e.x, z0: e.z, ...spotted };
    e.lockA = e.face = toHero(e);
    sfx('swingBoss', e.x, e.z, { rate: 1.3 });
    telegraph(spotted.x, spotted.z, 3.4, AIR);
  },
  // spears of light fall where the hero is going
  rain: e => {
    const n = 9 + e.phase * 3;
    cast(e, 1.5);
    for (let i = 0; i < n; i++)
      later(0.3 + i * 0.16, () => {
        if (e.dying) return;
        const [x, z, r] = near(1.7, i % 3 ? 4.5 : 0.4);
        telegraph(x, z, r, 0.8, () => {
          if (e.dying) return;
          boltFX(x, z, VIOLET);
          burst(x, 0.5, z, [VIOLET, 0xffffff], 8, 6, 0.16, 0.4, 5);
          sfx('zap', x, z, { rate: 1.3, vol: 0.5 });
          if (Math.hypot(P.x - x, P.z - z) < r + 0.25) hurtPlayer(share(e, 0.7), x, z);
        });
      });
  },
};
export const spearFits = (e, see) =>
  see.d < 7 ? ['thrusts', 'reach', 'reach', 'skewer'] : ['thrusts', 'skewer', 'skewer', 'rain'];

/** The jump of the skewer. */
export function updateJump(e, dt) {
  const j = e.jump;
  if (e.state !== 'leap' || !j) return;
  j.t += dt;
  const go = Math.max(0, (Math.min(1, j.t / AIR) - 0.2) / 0.8);
  e.x = j.x0 + (j.x - j.x0) * go;
  e.z = j.z0 + (j.z - j.z0) * go;
  e.lift = Math.sin(go * Math.PI) * 5.5;
  if (j.t < AIR) return;
  e.lift = 0;
  e.jump = null;
  impact(e, e.x, e.z, 3.4, 1.2);
  star(e, e.phase > 1 ? 8 : 6);
  if (!S.sim) ringFX(e.x, e.z, 5, VIOLET, 0.5);
}
