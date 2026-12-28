// How big the playing field is. It grows every wave.
import { VILLAGE_WAVES } from '../data/waves.js';

const FIRST = 30;
const GROWTH = 2.6; // metres of radius added per wave
export const ARENA_MAX = 80;

/** r: the radius right now, used by everything that has to stay inside. */
export const arena = { r: FIRST };
const ABYSS_AFTER = VILLAGE_WAVES; // from here on the hero is in the demon realm, which starts small again
const ABYSS = [34, 3];
export const radiusFor = wave =>
  wave > ABYSS_AFTER
    ? ABYSS[0] + ABYSS[1] * (wave - ABYSS_AFTER - 1)
    : Math.min(ARENA_MAX, FIRST + GROWTH * (Math.max(1, wave) - 1));
