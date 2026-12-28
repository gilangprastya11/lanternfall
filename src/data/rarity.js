// How good a piece of gear is. Later waves and luck push the roll upwards.
import { clamp } from '../core/util.js';

export const RARITY = [
  { name: 'Common', css: '#d8d0c2', hex: 0xffe0a0, power: 1 },
  { name: 'Rare', css: '#6cc0ff', hex: 0x5ab4ff, power: 1.15 },
  { name: 'Epic', css: '#c98bff', hex: 0xb866ff, power: 1.32 },
  { name: 'Legendary', css: '#ffbe4a', hex: 0xffa31a, power: 1.55 },
];

/** bonus: 0 for normal drops, about 0.3 for chests, 0.5 for bosses. */
export function rollRarity(wave, luck = 0, bonus = 0) {
  const lift = wave * 0.014 + luck * 0.25 + bonus;
  const r = Math.random();
  if (r < clamp(0.01 + lift * 0.16, 0, 0.3)) return 3;
  if (r < clamp(0.07 + lift * 0.45, 0, 0.6)) return 2;
  if (r < clamp(0.3 + lift, 0, 0.95)) return 1;
  return 0;
}
