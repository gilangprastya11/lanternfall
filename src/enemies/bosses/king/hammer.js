// The war hammer: slow, enormous, and it breaks the ground. Dash through the waves, get away from the fire.
import { boomFX, burst, puff } from '../../../fx.js';
import { S, P, later } from '../../../core/state.js';
import { hurtPlayer } from '../../../hero/player.js';
import { telegraph } from '../../../combat/telegraph.js';
import { sendRing } from '../../../combat/rings.js';
import { addZone } from '../../../combat/zones.js';
import { sfx } from '../../../ui/sound.js';
import { arcTo } from '../../shoot.js';
import { projMesh } from '../../../models.js';
import { cast, share } from '../common.js';
import { fight, arc, spot, lane, near } from './steps.js';

const ORANGE = 0xff8a2a;
const fire = (e, x, z, r, dur) => addZone({ kind: 'fire', x, z, r, dur, hurts: share(e, 0.2) });
const quake = (e, s) => {
  sfx('bigBoom', s.x, s.z);
  sendRing(s.x, s.z, { speed: 10, far: 16, dmg: share(e, 0.7), color: ORANGE });
};
const blow = (wait, more) => ({ pose: 'over', wait, area: spot(4, 3), mul: 1.3, after: 0.15, land: quake, ...more });

export const HAMMER = {
  // three blows, three waves, and never quite in the same rhythm
  quakes: e => fight(e, [blow(0.95), blow(0.6, { lunge: 2 }), blow(1.05, { area: spot(5.4, 2.4), mul: 1.6 })], 1.4),
  // cracks full of fire run to all sides
  cracks: e =>
    fight(
      e,
      [
        ...[0, -0.55, 0.55].slice(0, e.phase > 1 ? 3 : 1).map((turn, i) => ({
          pose: i ? 'left' : 'over',
          wait: i ? 0.45 : 1,
          turn,
          area: lane(17, 2.4),
          mul: 1.1,
          after: 0.05,
          land: (o, s) => {
            sfx('bigBoom', o.x, o.z, { rate: 1.2 });
            for (let d = 3; d < 17; d += 2.3) fire(o, s.x + Math.sin(s.a) * d, s.z + Math.cos(s.a) * d, 1.3, 3.2);
          },
        })),
      ],
      1.1,
    ),
  // a wide swing, and the hammer comes back from the other side
  mow: e =>
    fight(
      e,
      [
        { pose: 'right', wait: 0.8, area: arc(6.6, 1.35), mul: 1.2, lunge: 2.5, after: 0.12 },
        { pose: 'left', wait: 0.62, area: arc(6.6, 1.35), mul: 1.2, lunge: 2.5, after: 0.12 },
        ...(e.phase > 2 ? [blow(0.8)] : []),
      ],
      1.1,
    ),
  // he calls the sky down
  meteors: e => {
    const n = 5 + e.phase * 2;
    cast(e, 1.6);
    for (let i = 0; i < n; i++)
      later(0.2 + i * 0.3, () => {
        if (e.dying) return;
        const [x, z, r] = near(2.7, i % 2 ? 6 : 0.6);
        if (!S.sim) arcTo(projMesh('bolt'), x + 7, 16, z - 7, x, z, 1.1, 0);
        telegraph(x, z, r, 1.1, () => {
          if (e.dying) return;
          boomFX(x, z, r);
          burst(x, 0.4, z, [0x3a303c, ORANGE], 10, 8, 0.24, 0.6, 6);
          puff('fire', x, 0.5, z, ORANGE, 8, 3, 1, 0.5, 2);
          sfx('boom', x, z);
          fire(e, x, z, 1.5, 2.5);
          if (Math.hypot(P.x - x, P.z - z) < r + 0.25) hurtPlayer(share(e, 0.8), x, z);
        });
      });
  },
};
export const hammerFits = (e, see) => (see.d < 7 ? ['quakes', 'quakes', 'mow'] : ['cracks', 'meteors', 'quakes']);
