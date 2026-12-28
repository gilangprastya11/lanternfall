// The Golem King: slams, rings of rock, lines of crystal, falling boulders and a turning beam from his core.
// Crystals protect him in the second phase: break them.
import { boomFX, burst, puff, thrustFX, ringFX, glowFX } from '../../fx.js';
import { TAU, rand } from '../../core/util.js';
import { S, P, later } from '../../core/state.js';
import { hurtPlayer } from '../../hero/player.js';
import { telegraph, teleLine } from '../../combat/telegraph.js';
import { sendRing } from '../../combat/rings.js';
import { inside } from '../../combat/areas.js';
import { sfx } from '../../ui/sound.js';
import { shootAt, shootAngle } from '../shoot.js';
import { slam, cast, spikes, spikeLines, summon, share, toHero, heroNear } from './common.js';
import { heavy, blast } from './heavy.js';
import { raiseWards } from './wards.js';

function volley(e) {
  cast(e, 0.8);
  later(0.8, () => {
    if (e.dying) return;
    sfx('slam', e.x, e.z);
    S.shake = 0.3;
    const dmg = share(e, 0.6);
    const n = e.enraged ? 18 : 14;
    const off = Math.random();
    for (let i = 0; i < n; i++) shootAngle(e, 'rock', ((i + off) / n) * TAU, 8.5, dmg, { life: 4, r: 0.55, y: 2.2 });
    for (let k = 0; k < 3; k++) later(k * 0.25, () => !e.dying && shootAt(e, 'rock', 13, dmg, { r: 0.55, y: 2.2 }));
  });
}

// three lines of crystal towards the hero; when angry, a star
function rifts(e) {
  cast(e, 1.3);
  const a = toHero(e);
  spikeLines(e, e.enraged ? [0, 1, 2, 3, 4, 5].map(i => a + (i / 6) * TAU) : [a - 0.42, a, a + 0.42]);
}

function boulders(e) {
  cast(e, 1.4);
  const n = e.enraged ? 12 : 8;
  for (let i = 0; i < n; i++)
    later(0.3 + i * 0.12, () => {
      if (e.dying) return;
      const near = i % 3 === 0;
      const [x, z] = [P.x + (near ? P.vx * 0.4 : rand(-7, 7)), P.z + (near ? P.vz * 0.4 : rand(-7, 7))];
      telegraph(x, z, 2, 0.95, () => {
        boomFX(x, z, 1.4);
        burst(x, 0.8, z, [0x7c8296, 0x5a6076], 14, 7, 0.28, 0.7, 6);
        puff('smoke', x, 0.4, z, 0x9a9088, 6, 2, 1.2, 0.7, 0.7);
        sfx('rock', x, z);
        if (heroNear(x, z, 2.3)) hurtPlayer(share(e, 0.75), x, z);
      });
    });
}

const LONG = 14;
const WAIT = 1.05;
function beam(e) {
  const arms = e.enraged ? 3 : 2;
  const secs = e.enraged ? 3.6 : 3;
  cast(e, WAIT + secs);
  const side = Math.random() < 0.5 ? -1 : 1;
  // starts beside the hero and turns towards him
  e.beam = { t: 0, secs, arms, a: toHero(e) - side * 0.8, turn: side * (e.enraged ? 0.95 : 0.8), draw: 0 };
  for (let i = 0; i < arms; i++) teleLine(e.x, e.z, e.beam.a + (i / arms) * TAU, LONG, 1.3, WAIT);
  sfx('shieldUp', e.x, e.z, { rate: 0.5 });
}
function turnBeam(e, dt) {
  const b = e.beam;
  if (!b) return;
  b.t += dt;
  if (b.t < WAIT) return;
  if (b.t > WAIT + b.secs || e.state !== 'cast') return void (e.beam = null);
  b.a += b.turn * dt;
  b.draw -= dt;
  const draw = b.draw <= 0;
  if (draw) {
    b.draw = 0.07;
    sfx('zap', e.x, e.z, { vol: 0.25, rate: 0.7 });
    glowFX(e.x, 2.6, e.z, 0x7fe8ff, 5, 0.15);
  }
  for (let i = 0; i < b.arms; i++) {
    const a = b.a + (i / b.arms) * TAU;
    if (draw) thrustFX(e.x, e.z, a, LONG, 0x7fe8ff);
    if (inside({ x: e.x, z: e.z, a, len: LONG, w: 1 }, P.x, P.z, 0.25)) hurtPlayer(share(e, 0.7), e.x, e.z, e);
  }
}

// the core overheats: far away is safe, and so is a dash at the right moment
const meltdown = e =>
  heavy(e, { wait: 2.3, area: o => ({ x: o.x, z: o.z, r: 11 }), land: blast, text: 'The core is about to burst: run' });

export const golem = {
  rest: 2.2,
  heavy: 'meltdown',
  tick: turnBeam,
  choose: (e, see) => [
    ...(see.d < 6.5 ? ['slam', 'slam', 'rifts'] : ['volley', 'rifts', 'spikes']),
    ...(e.phase > 1 ? ['beam', 'boulders', 'volley'] : ['volley']),
    ...(e.phase > 1 && see.d > 6 ? ['summon'] : []),
  ],
  combos: { slam: ['rifts', 0.5], spikes: ['volley', 0.4], rifts: ['slam', 0.35], boulders: ['spikes', 0.4] },
  phases: [
    e => raiseWards(e, 'crystal', 3, 'Crystals protect the Golem King: break them'),
    e => ringFX(e.x, e.z, 14, 0x7fe8ff, 1),
  ],
  attacks: {
    slam: e =>
      slam(e, 6.2, 1.05, 1.3, () => {
        if (e.phase < 2) return;
        const ring = { speed: 8.5, far: 14, dmg: share(e, 0.7), color: 0x7fe8ff };
        sendRing(e.x, e.z, ring);
        if (e.enraged) later(0.55, () => !e.dying && sendRing(e.x, e.z, ring));
      }),
    volley,
    rifts,
    boulders,
    beam,
    meltdown,
    spikes: e => {
      cast(e, 1.2);
      spikes(e, e.enraged ? 5 : 3);
    },
    summon: e => {
      cast(e, 0.9);
      summon(e, e.enraged ? 6 : 4, ['goblin', 'slime', 'bat'], 'The Golem King calls for help');
    },
  },
};
