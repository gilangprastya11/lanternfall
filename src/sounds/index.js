// Every sound effect of the game, all made from maths. A recipe has:
//   secs, make(sr): how long it is and what it sounds like (see tools.js)
//   takes: how many different versions are made, so nothing sounds the same twice
//   vol, wobble, reverb: loudness, how much the pitch varies, how much it echoes
//   group: hero, foes, world or screen; they are mixed apart (see effects.js)
//   gap: milliseconds before the same sound may start again; stack: how many may join it inside that time, as a ripple
//   most: how many of them may sound at once; keep: never left out, however busy it is
//   wide: two takes at once, left and right; focus: [level, seconds] the rest steps back for it
import { SWINGS, FOE_SWINGS } from './swings.js';
import { HITS, EDGES, DEATHS } from './hits.js';
import { TELLS } from './foes.js';
import { BOSSES } from './bosses.js';
import { BLASTS } from './blasts.js';
import { HERO, POWERS } from './hero.js';
import { THINGS, SCREENS, BLESS } from './things.js';
import { NATURE } from './nature.js';

export const SFX = {
  ...SWINGS,
  ...FOE_SWINGS,
  ...HITS,
  ...EDGES,
  ...DEATHS,
  ...TELLS,
  ...BOSSES,
  ...BLASTS,
  ...HERO,
  ...POWERS,
  ...THINGS,
  ...SCREENS,
  ...BLESS,
  ...NATURE,
};
/** Wide sounds need two takes. */
export const takes = name => Math.max(SFX[name].takes || 1, SFX[name].wide ? 2 : 1);
