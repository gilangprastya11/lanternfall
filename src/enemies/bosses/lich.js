// The Hollow Lich: hunting skulls, beams of cold light, graves, and a scythe that crosses the field in a blink.
// Soul lanterns protect him in the second phase. Later he pulls the hero in, and the ground itself is cut into rows.
import { burst, ringFX, puff, thrustFX } from '../../fx.js';
import { TAU, rand } from '../../core/util.js';
import { S, P, later } from '../../core/state.js';
import { arena } from '../../core/arena.js';
import { hurtPlayer } from '../../hero/player.js';
import { teleLine, telegraph } from '../../combat/telegraph.js';
import { inside } from '../../combat/areas.js';
import { sfx } from '../../ui/sound.js';
import { findSpawn } from '../spawn.js';
import { shootAngle } from '../shoot.js';
import { cast, slam, sweep, summon, spikes, share, toHero, impact } from './common.js';
import { heavy, reaping } from './heavy.js';
import { raiseWards } from './wards.js';

const COLD = 0x5aff9a;

function skulls(e) {
  cast(e, 1.1);
  const n = e.enraged ? 7 : 5;
  for (let i = 0; i < n; i++)
    later(0.4 + i * 0.12, () => {
      if (e.dying) return;
      const a = toHero(e) + (i - (n - 1) / 2) * 0.5;
      shootAngle(e, 'skull', a, 7.5, share(e, 0.6), { turn: 1.5, life: 4, r: 0.4 });
      sfx('castSoul', e.x, e.z);
    });
}

function vanish(e) {
  e.state = 'cast';
  e.st = 1.1;
  puff('smoke', e.x, 1.5, e.z, 0x2a5a40, 16, 3, 1.8, 0.9, 1);
  ringFX(e.x, e.z, 4, COLD, 0.5);
  sfx('portalBig', e.x, e.z, { rate: 1.4 });
  [e.x, e.z] = findSpawn(8, 11);
  ringFX(e.x, e.z, 4, COLD, 0.5);
  burst(e.x, 1.5, e.z, [COLD, 0xe8e2d0], 24, 6, 0.2, 0.7, 5);
  // leaves a ring of bolts where it arrives
  later(0.55, () => {
    if (e.dying) return;
    const n = e.enraged ? 16 : 11;
    const first = toHero(e);
    for (let i = 0; i < n; i++) shootAngle(e, 'hex', first + (i / n) * TAU, 7, share(e, 0.55), { life: 3.5 });
    sfx('slam', e.x, e.z);
  });
}

/** A lane of cold light after a warning. */
function lane(e, x, z, a, len, w, wait, mul) {
  teleLine(x, z, a, len, w, wait, COLD);
  later(wait, () => {
    if (e.dying) return;
    thrustFX(x, z, a, len, 0x7affb0);
    sfx('zap', x, z, { vol: 0.4 });
    if (inside({ x, z, a, len, w }, P.x, P.z, 0.2)) hurtPlayer(share(e, mul), x, z);
  });
}
function beams(e) {
  const waves = e.enraged ? 3 : 2;
  cast(e, 0.7 * waves + 0.4);
  for (let k = 0; k < waves; k++)
    later(k * 0.7, () => {
      if (e.dying) return;
      const first = toHero(e) + (k % 2 ? TAU / 12 : 0);
      for (let i = 0; i < 6; i++) lane(e, e.x, e.z, first + (i / 6) * TAU, 22, 1.5, 0.75, 0.9);
    });
}
// the whole field in rows: first every other one, then the ones between
function rows(e) {
  cast(e, 2.2);
  const a = Math.floor(rand(0, 4)) * (TAU / 8);
  const [sx, sz] = [Math.sin(a), Math.cos(a)];
  const at = { x: P.x, z: P.z };
  for (const half of [0, 1])
    later(half * 1.05, () => {
      if (e.dying) return;
      for (let i = -3; i <= 3; i++) {
        const off = (i * 2 + half) * 2.3;
        lane(e, at.x + sz * off - sx * 13, at.z - sx * off - sz * 13, a, 26, 2.2, 1, 0.9);
      }
    });
}

// crosses the field in straight cuts
const CUT = 0.6;
function reap(e, left = e.enraged ? 3 : 2) {
  const a = toHero(e);
  const len = Math.min(15, Math.hypot(P.x - e.x, P.z - e.z) + 5);
  e.lockA = a;
  e.state = 'hold';
  e.st = CUT + 0.4;
  teleLine(e.x, e.z, a, len, 2.6, CUT, 0xff3b30);
  sfx('warn', e.x, e.z, { rate: 1 / CUT });
  later(CUT, () => {
    if (e.dying) return;
    const from = { x: e.x, z: e.z, a, len, w: 2.6 };
    thrustFX(e.x, e.z, a, len, 0xbfffe0);
    sfx('swingBoss', e.x, e.z, { rate: 1.25 });
    let [x, z] = [e.x + Math.sin(a) * len, e.z + Math.cos(a) * len];
    const out = Math.hypot(x, z) / (arena.r - 2);
    if (out > 1) [x, z] = [x / out, z / out];
    for (let q = 0; q <= 1; q += 0.2) puff('smoke', e.x + (x - e.x) * q, 1.4, e.z + (z - e.z) * q, 0x2a5a40, 3, 1, 1.4, 0.6, 0.6);
    [e.x, e.z] = [x, z];
    if (inside(from, P.x, P.z, 0.2)) hurtPlayer(share(e, 1), from.x, from.z, e);
    if (left > 1) later(0.22, () => !e.dying && e.state === 'hold' && reap(e, left - 1));
  });
}

// arms of bolts that turn like a wheel
function wheel(e) {
  const secs = 2.8;
  cast(e, secs);
  const arms = e.enraged ? 4 : 3;
  const first = toHero(e) + TAU / arms / 2;
  for (let i = 0; i * 0.14 < secs - 0.5; i++)
    later(0.4 + i * 0.14, () => {
      if (e.dying || e.state !== 'cast') return;
      for (let k = 0; k < arms; k++) shootAngle(e, 'hex', first + i * 0.21 + (k / arms) * TAU, 7.5, share(e, 0.5), { life: 3 });
      if (i % 3 === 0) sfx('castSoul', e.x, e.z, { rate: 1.3, vol: 0.6 });
    });
}

// drags the hero closer, then strikes: run, or dash away at the last moment
const PULL = 1.5;
function grasp(e) {
  cast(e, PULL + 0.2);
  e.pull = PULL;
  ringFX(e.x, e.z, 13, COLD, 0.9);
  sfx('curse', e.x, e.z);
  telegraph(e.x, e.z, 4.8, PULL, () => !e.dying && impact(e, e.x, e.z, 4.8, 1.3));
}
function tick(e, dt) {
  if (!(e.pull > 0)) return;
  e.pull -= dt;
  const d = Math.hypot(e.x - P.x, e.z - P.z);
  if (d > 14 || d < 1.5) return;
  P.x += ((e.x - P.x) / d) * 4.2 * dt;
  P.z += ((e.z - P.z) / d) * 4.2 * dt;
  if (!S.sim) puff('spark', P.x, 1, P.z, COLD, 1, 0.5, 0.18, 0.4, 0.5, 0, 0.5, ((e.x - P.x) / d) * 8, ((e.z - P.z) / d) * 8);
}

// one huge swing that reaches almost all the way around: only his back is safe
const harvest = e =>
  heavy(e, {
    wait: 2,
    area: (o, a) => ({ x: o.x, z: o.z, a, r: 13, half: 2.2 }),
    land: reaping,
    text: 'The great scythe rises: get behind him',
  });

export const lich = {
  rest: 2,
  heavy: 'harvest',
  tick,
  choose: (e, see) => [
    ...(see.d < 5.5 ? ['slam', 'scythe', 'scythe', 'vanish'] : ['skulls', 'beams', 'spikes', 'reap']),
    ...(e.phase === 1 ? ['beams', 'reap'] : ['grasp', 'wheel', 'reap']),
    ...(e.phase === 3 ? ['rows', 'rows'] : []),
    ...(e.phase > 1 && see.d > 6 ? ['graves'] : []),
  ],
  combos: { vanish: ['reap', 0.6], scythe: ['slam', 0.5], skulls: ['reap', 0.4], grasp: ['scythe', 0.5], reap: ['beams', 0.4] },
  phases: [e => raiseWards(e, 'lantern', 4, 'Soul lanterns protect the Lich: break them'), null],
  attacks: {
    skulls,
    vanish,
    beams,
    rows,
    reap: e => reap(e),
    wheel,
    grasp,
    harvest,
    slam: e => slam(e, 5.5, 0.95, 1.1),
    scythe: e => sweep(e, { r: 6, half: 1.35, wait: 0.7, mul: 1, side: Math.random() < 0.5 ? 1 : -1 }),
    spikes: e => {
      cast(e, 1);
      spikes(e, e.enraged ? 6 : 4, 0.3, 2);
    },
    graves: e => {
      cast(e, 1);
      summon(e, e.enraged ? 6 : 4, ['archer', 'knight', 'wraith'], rand() < 0.5 ? 'The graves open' : 'The Lich calls the dead');
    },
  },
};
