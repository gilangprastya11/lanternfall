// The Demon King: one against one. He fights with a greatsword, a spear and a war hammer, and each needs another answer.
// He starts with sword and spear; at 70% the hammer joins; at 35% he changes weapons in the middle of his attacks.
// His heavy blow is a charge that leaves the hero with 15% of their health. A pillar stops it.
import { ringFX, burst, slamFX } from '../../../fx.js';
import { pick } from '../../../core/util.js';
import { S } from '../../../core/state.js';
import { banner } from '../../../ui/hud.js';
import { sfx } from '../../../ui/sound.js';
import { leaveLittle } from '../../../combat/heavy.js';
import { WEAPON_COLOR } from '../../../models/demon-king.js';
import { heavy } from '../heavy.js';
import { updateChain } from './steps.js';
import { SWORD, swordFits } from './sword.js';
import { SPEAR, spearFits, updateJump } from './spear.js';
import { HAMMER, hammerFits } from './hammer.js';

const FITS = { sword: swordFits, spear: spearFits, hammer: hammerFits };
const NAMES = { sword: 'The greatsword', spear: 'The spear', hammer: 'The war hammer' };
const SWAP = [0.95, 0.8, 0.4]; // seconds, by phase
const KEEPS = [3, 3, 2]; // attacks with one weapon

function hold(e, name) {
  e.weapon = name;
  e.uses = KEEPS[e.phase - 1];
  e.def = { ...e.def, slamCol: WEAPON_COLOR[name] };
  for (const [k, w] of Object.entries(e.parts.weapons)) w.visible = k === name;
}
function swap(e, name) {
  hold(e, name);
  e.state = 'cast';
  e.st = SWAP[e.phase - 1];
  ringFX(e.x, e.z, 5, WEAPON_COLOR[name], 0.5);
  burst(e.x, 4.4, e.z, [WEAPON_COLOR[name], 0xffffff], 26, 7, 0.2, 0.6, 3);
  sfx('kingArms', e.x, e.z);
  if (e.phase < 3) banner('', NAMES[name], 1, true);
}
const others = e => (e.phase > 1 ? ['sword', 'spear', 'hammer'] : ['sword', 'spear']).filter(w => w !== e.weapon);

const doom = e =>
  heavy(e, {
    wait: 1.7,
    rush: 36,
    area: (o, a) => ({ x: o.x, z: o.z, a, len: 30, w: 4.4 }),
    takes: leaveLittle,
    land: (o, _, wall) => {
      slamFX(o.x, o.z, 5, o.def.slamCol);
      sfx('bigBoom', o.x, o.z);
      S.shake = wall ? 1 : 0.5;
    },
    text: 'The King lowers his head: get out of his way',
  });

// every attack counts for the weapon it belongs to; the wrong one in his hand is changed first (tests and combos ask for any of them)
const withWeapon = (weapon, attacks) =>
  Object.fromEntries(
    Object.entries(attacks).map(([name, go]) => [
      name,
      e => {
        if (e.weapon !== weapon) hold(e, weapon);
        e.uses--;
        go(e);
      },
    ]),
  );

export const king = {
  rest: 0.95,
  heavy: 'doom',
  enter: e => {
    e.phase = 1;
    hold(e, 'sword');
  },
  pace: () => 1.1,
  tick: (e, dt) => {
    updateChain(e, dt);
    updateJump(e, dt);
  },
  choose: (e, see) => (e.uses <= 0 ? ['swap'] : FITS[e.weapon](e, see)),
  combos: {
    dance: ['through', 0.35],
    through: ['whirl', 0.4],
    thrusts: ['skewer', 0.4],
    mow: ['cracks', 0.35],
    meteors: ['quakes', 0.5],
    rain: ['thrusts', 0.5],
  },
  phases: [
    e => {
      hold(e, 'hammer');
      banner('', 'He picks up the war hammer', 2, true);
    },
    e => {
      slamFX(e.x, e.z, 7, 0xff3a4a);
      e.heavyAt = S.time + 6;
    },
  ],
  attacks: {
    ...withWeapon('sword', SWORD),
    ...withWeapon('spear', SPEAR),
    ...withWeapon('hammer', HAMMER),
    swap: e => swap(e, pick(others(e))),
    doom,
  },
};
