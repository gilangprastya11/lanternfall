// The Ogre Chieftain: slams, a wide sweep of the club, a charge and great leaps.
// Lure the charge into a wall: it knocks him silly. Later he calls his wolves, and leaps three times in a row.
import { puff } from '../../fx.js';
import { rand } from '../../core/util.js';
import { S, P, later } from '../../core/state.js';
import { collide } from '../../core/collide.js';
import { hurtPlayer } from '../../hero/player.js';
import { telegraph, teleLine } from '../../combat/telegraph.js';
import { sendRing } from '../../combat/rings.js';
import { sfx } from '../../ui/sound.js';
import { lobBomb } from '../shoot.js';
import { heavy } from './heavy.js';
import { slam, sweep, summon, impact, share, toHero } from './common.js';

function charge(e) {
  e.state = 'wind';
  e.st = 0.75;
  e.dashT = 0.95;
  e.struck = false;
  sfx('grunt', e.x, e.z, { rate: 1.2 });
  e.lockA = toHero(e);
  teleLine(e.x, e.z, e.lockA, 14, e.r * 1.6, 0.75);
}
// stones come loose when he hits a wall
function crash(e) {
  S.shake = 0.7;
  sfx('bigBoom', e.x, e.z);
  for (let i = 0; i < 4; i++) {
    const [x, z] = [e.x + rand(-4, 4), e.z + rand(-4, 4)];
    telegraph(x, z, 1.4, 0.9, () => {
      puff('smoke', x, 0.5, z, 0x9a9088, 6, 2, 1, 0.6, 0.8);
      sfx('rock', x, z);
      if (Math.hypot(P.x - x, P.z - z) < 1.7) hurtPlayer(share(e, 0.6), x, z);
    });
  }
}

const AIR = 0.95;
function leap(e, again = e.enraged ? 2 : 0) {
  const spot = { x: P.x + P.vx * 0.25, z: P.z + P.vz * 0.25 };
  collide(spot, e.r);
  e.state = 'leap';
  e.st = AIR + 0.35;
  e.jump = { t: 0, x0: e.x, z0: e.z, ...spot, again };
  e.lockA = e.face = toHero(e);
  sfx('grunt', e.x, e.z, { rate: 1.1 });
  telegraph(spot.x, spot.z, 4, AIR);
}
function fly(e, dt) {
  const j = e.jump;
  if (e.state !== 'leap' || !j) return;
  j.t += dt;
  const q = Math.min(1, j.t / AIR);
  const go = Math.max(0, (q - 0.25) / 0.75); // crouches first
  e.x = j.x0 + (j.x - j.x0) * go;
  e.z = j.z0 + (j.z - j.z0) * go;
  e.lift = Math.sin(go * Math.PI) * 4.5;
  if (q < 1) return;
  e.lift = 0;
  e.jump = null;
  impact(e, e.x, e.z, 4, 1.2);
  if (j.again > 0) later(0.18, () => !e.dying && e.state === 'leap' && leap(e, j.again - 1));
}

// a barrel under the hero and more around it
function kegs(e) {
  e.state = 'cast';
  e.st = 1.1;
  const n = e.enraged ? 7 : 4;
  for (let i = 0; i < n; i++) {
    const a = (i / (n - 1)) * Math.PI * 2;
    const far = i ? 3 : 0;
    later(i * 0.14, () => !e.dying && lobBomb(e, P.x + Math.sin(a) * far, P.z + Math.cos(a) * far, 2.3));
  }
}

// the long charge: right across the field, and a wall stops him cold
const stampede = e =>
  heavy(e, {
    wait: 1.9,
    rush: 30,
    area: (o, a) => ({ x: o.x, z: o.z, a, len: 24, w: 4.6 }),
    land: (o, _, wall) => wall && crash(o),
    text: 'The Chieftain gathers for a deadly charge',
  });

export const ogre = {
  rest: 2.1,
  heavy: 'stampede',
  crash,
  tick: fly,
  choose: (e, see) => [
    ...(see.d < 6 ? ['slam', 'sweep', 'sweep'] : ['charge', 'charge']),
    ...(e.phase > 1 ? ['leap', 'kegs'] : ['charge']),
  ],
  combos: { sweep: ['slam', 0.5], charge: ['sweep', 0.5], slam: ['sweep', 0.35], kegs: ['charge', 0.5] },
  phases: [e => summon(e, 4, ['wolf'], 'The Chieftain whistles for his wolves'), null],
  attacks: {
    slam: e =>
      slam(e, 5, 0.95, 1.25, () => e.enraged && sendRing(e.x, e.z, { speed: 9, far: 13, dmg: share(e, 0.7), color: 0xffb060 })),
    sweep: e => sweep(e, { r: 6, half: 1.2, wait: 0.75, mul: 1, side: Math.random() < 0.5 ? 1 : -1 }),
    charge,
    leap: e => leap(e),
    kegs,
    stampede,
  },
};
