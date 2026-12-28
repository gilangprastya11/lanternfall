// All models of the newer enemies, by name.
import { mother, bomber, shaman, knight } from './foes-raiders.js';
import { DEMONS } from './foes-demons.js';
import { wolf, wraith, spider, imp, troll, thornback } from './foes-creatures.js';

export const FOES = { mother, bomber, shaman, knight, wolf, wraith, spider, imp, troll, thornback, ...DEMONS };
