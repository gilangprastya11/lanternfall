// What each kind of enemy does, by name. Their numbers are in data/attacks.js, how an attack runs is in attack.js.
// Every function gets: the enemy, dt, the time, see (distance and direction to the hero) and go (the heading, which it may change),
// and returns how fast to walk: 0 stands still, 1 is normal.
import { goblin, brute, bomber, shaman, BOMBS, SPELLS } from './kinds/raiders.js';
import { archer, knight, wraith, BOW, HAUNT } from './kinds/undead.js';
import { slime, mother, bat, wolf, spider, thornback, GOO, SILK, CURL } from './kinds/beasts.js';
import { imp, troll, FLAMES, COLD } from './kinds/elements.js';
import { hound, fiend, HELL } from './kinds/demons.js';

export const MOVES = {
  slime,
  goblin,
  bat,
  archer,
  brute,
  mother,
  wolf,
  bomber,
  shaman,
  knight,
  wraith,
  spider,
  imp,
  troll,
  thornback,
  hound,
  fiend,
};

/** The special parts of all attacks, by name: nothing in the game needs this list, the tests do. */
export const SPECIALS = { ...BOMBS, ...SPELLS, ...BOW, ...HAUNT, ...GOO, ...SILK, ...CURL, ...FLAMES, ...COLD, ...HELL };
