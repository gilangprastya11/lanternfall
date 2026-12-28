// Two ways to earn more from a wave: finish it quickly (swift), or without losing any health (flawless).
import { burst } from '../fx.js';
import { rand, TAU } from '../core/util.js';
import { S, P } from '../core/state.js';
import { WAVES } from '../data/waves.js';
import { dropGear, dropPower, dropCells } from '../loot/drops.js';
import { sfx } from '../ui/sound.js';

const FIRST = 2; // wave 1 is for learning
const CELLS = 4;
const LEGENDARY = 3;

/** Seconds to finish a wave in. */
export const parTime = wave => Math.round(16 + wave * 1.2 + (WAVES[wave - 1].boss ? 18 : 0));

export function startTrials() {
  S.fightT = 0;
  S.untouched = true;
}
export const swiftLeft = () => (S.wave < FIRST || S.phase !== 'fight' ? 0 : Math.max(0, parTime(S.wave) - S.fightT));

const around = () => {
  const a = rand(0, TAU);
  return [P.x + Math.sin(a) * 2.5, P.z + Math.cos(a) * 2.5];
};
/** Hands out the rewards. Gives back what was achieved, for the banner. */
export function endTrials() {
  const won = [];
  if (S.wave < FIRST) return won;
  const boss = !!WAVES[S.wave - 1].boss;
  if (S.fightT <= parTime(S.wave)) {
    won.push('Swift');
    dropCells(P.x, P.z, CELLS);
    dropPower(...around());
  }
  if (S.untouched) {
    won.push('Flawless');
    dropCells(P.x, P.z, CELLS);
    dropGear(...around(), 0.35, boss ? { rarity: LEGENDARY, life: 40 } : {});
  }
  if (won.length) {
    burst(P.x, 2, P.z, [0xffd166, 0x6fd8ff, 0xffffff], 40, 8, 0.16, 1, 7);
    sfx('firework', P.x, P.z);
  }
  return won;
}
