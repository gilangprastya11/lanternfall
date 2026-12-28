// Cells: the light of the fallen. You carry them until the wave is cleared, then they are safe. Fall before that and they are gone.
import { P } from '../core/state.js';
import { LEVELS } from '../data/difficulty.js';
import { UPGRADES, UPGRADE_KEYS } from '../data/upgrades.js';

const KEY = 'lanternfall.cells';

/** What stays between runs. */
export const BANK = { cells: 0, bought: {}, open: 0, level: 0 }; // open: hardest level that may be chosen, level: the chosen one

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    BANK.cells = Math.max(0, Math.floor(saved.cells) || 0);
    BANK.open = Math.min(LEVELS.length - 1, Math.max(0, Math.floor(saved.open) || 0));
    BANK.level = Math.min(BANK.open, Math.max(0, Math.floor(saved.level) || 0));
    for (const k of UPGRADE_KEYS) {
      const lvl = Math.min(UPGRADES[k].cost.length, Math.floor(saved.bought?.[k]) || 0);
      if (lvl > 0) BANK.bought[k] = lvl;
    }
  } catch (e) {
    /* storage unavailable or damaged: start with nothing */
  }
}
load();
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(BANK));
  } catch (e) {
    /* storage unavailable */
  }
}

export const bought = k => BANK.bought[k] || 0;
/** Price of the next level, or 0 when there is none. */
export const priceOf = k => UPGRADES[k].cost[bought(k)] || 0;
export const canBuy = k => priceOf(k) > 0 && BANK.cells >= priceOf(k);

export function buy(k) {
  if (!canBuy(k)) return false;
  BANK.cells -= priceOf(k);
  BANK.bought[k] = bought(k) + 1;
  save();
  return true;
}

/** The village was saved on this level. Gives back the name of the level that opens, if there is a new one. */
export function openLevel(beaten) {
  if (beaten < BANK.open || beaten >= LEVELS.length - 1) return '';
  BANK.open = BANK.level = beaten + 1;
  save();
  return LEVELS[BANK.open].name;
}
export function stepLevel() {
  BANK.level = (BANK.level + 1) % (BANK.open + 1);
  save();
}

/** The wave is over: what you carry is safe. */
export function bankCells() {
  BANK.cells += P.cells;
  P.cells = 0;
  save();
}
/** The hero fell. Gives back how many were lost. */
export function loseCells() {
  const kept = bought('purse') ? Math.floor(P.cells / 2) : 0;
  const lost = P.cells - kept;
  P.cells = kept;
  bankCells();
  return lost;
}
