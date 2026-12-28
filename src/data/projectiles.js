// Everything that flies: how each kind looks and moves.
// streak: [width, length, colour] of the light behind it, spin: how fast it turns, trail: particles left behind.
export const SHOTS = {
  // the hero, spells and pets
  arrow: { streak: [0.26, 1.7, 0xffdca0] },
  heavy: { streak: [0.5, 2.6, 0xffe0b0] },
  bolt: { streak: [0.75, 1.8, 0xff7a22], roll: 12, trail: 'fire' },
  fire: { streak: [0.75, 1.3, 0xff7a22], roll: 12, trail: 'fire' },
  shard: { streak: [0.4, 1.4, 0x7fd8ff], roll: 6, trail: 'ice' },
  chakram: { spin: 22, trail: 'moon' },
  wind: { trail: 'wind' },
  spirit: { streak: [0.35, 1.9, 0x9ab0ff], trail: 'moon' },
  // enemies
  earrow: { streak: [0.26, 1.5, 0xff3b30] },
  rock: { tumble: 6, trail: 'dust' },
  hex: { streak: [0.5, 1.4, 0x9be05a], roll: 5, trail: 'hex' },
  flame: { streak: [0.6, 1.4, 0xff5a1a], roll: 10, trail: 'fire' },
  web: { streak: [0.4, 1.2, 0xe8e8ff], roll: 8 },
  skull: { streak: [0.6, 1.6, 0x5aff9a], trail: 'hex' },
  crescent: { trail: 'fire' },
  snow: { streak: [0.5, 1.2, 0xbfeaff], tumble: 5, trail: 'ice' },
};
// particle, colour, how many a second, size, seconds, upward speed
export const TRAILS = {
  fire: ['fire', 0xff7a22, 50, 0.42, 0.34, 0.5],
  ice: ['spark', 0xbfeeff, 30, 0.13, 0.5, 0.3],
  moon: ['spark', 0xc8d4ff, 26, 0.14, 0.4, 0.2],
  wind: ['spark', 0xb8ffe4, 40, 0.12, 0.35, 0.4],
  dust: ['smoke', 0x8a7a70, 20, 0.6, 0.6, 0.3],
  hex: ['spark', 0x8affa0, 34, 0.16, 0.6, 0.5],
};
