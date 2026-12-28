// The greatsword: chains of wide cuts that walk after the hero. The way out is through or behind him.
import { shootAngle } from '../../shoot.js';
import { sfx } from '../../../ui/sound.js';
import { share } from '../common.js';
import { sendRing } from '../../../combat/rings.js';
import { fight, arc, lane, round } from './steps.js';

const cut = (pose, wait, more) => ({ pose, wait, area: arc(7.4, 1.15), mul: 1, lunge: 2.2, after: 0.1, ...more });
// a crescent of light flies out of the blade
const wave = (e, off = 0) => {
  shootAngle(e, 'crescent', e.lockA + off, 15, share(e, 0.75), { life: 1.8, r: 1.1, y: 1.2 });
  sfx('zap', e.x, e.z, { rate: 0.7, vol: 0.6 });
};

export const SWORD = {
  // right, left, a pause that is a little too long, and straight down
  dance: e =>
    fight(
      e,
      [
        cut('right', 0.62),
        cut('left', 0.46),
        { pose: 'over', wait: 0.95, area: lane(13, 2.8), mul: 1.35, lunge: 1, land: o => o.phase > 1 && wave(o) },
      ],
      1,
    ),
  // out of reach is not safe: the blade throws light
  waves: e =>
    fight(
      e,
      [
        { pose: 'right', wait: 0.55, land: o => wave(o), after: 0.05 },
        { pose: 'left', wait: 0.42, land: o => [-0.22, 0.22].forEach(q => wave(o, q)), after: 0.05 },
        {
          pose: 'right',
          wait: 0.6,
          land: o => (o.phase > 1 ? [-0.5, -0.25, 0, 0.25, 0.5] : [-0.35, 0, 0.35]).forEach(q => wave(o, q)),
        },
      ],
      0.8,
    ),
  // all the way around, then again and wider
  whirl: e =>
    fight(
      e,
      [
        { pose: 'side', wait: 0.8, area: round(6), mul: 1, spin: true, hit: 0.3, after: 0.1, quiet: false },
        {
          pose: 'side',
          wait: 0.5,
          area: round(8.4),
          mul: 1,
          spin: true,
          hit: 0.3,
          land: o => o.phase > 1 && sendRing(o.x, o.z, { speed: 11, far: 17, dmg: share(o, 0.6), color: 0xff3a4a }),
        },
      ],
      1.1,
    ),
  // crosses the field in one step and cuts behind himself
  through: e =>
    fight(
      e,
      [
        { pose: 'thrust', wait: 0.7, area: lane(14, 2.8), mul: 1.1, lunge: 11, hit: 0.2, after: 0.1 },
        cut('left', 0.5, { lunge: 1 }),
      ],
      0.9,
    ),
};
export const swordFits = (e, see) => (see.d < 8.5 ? ['dance', 'dance', 'whirl', 'waves'] : ['through', 'through', 'waves']);
