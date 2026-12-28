// Power-ups: items that act the moment you touch them.
export const POWERUPS = {
  fury: { name: 'Fury Potion', color: '#ff5d3a', hex: 0xff5d3a, note: '+60% damage for 8 seconds', time: 8 },
  freeze: { name: 'Frozen Hourglass', color: '#8fe0ff', hex: 0x8fe0ff, note: 'Enemies are frozen', time: 3.5 },
  barrier: { name: 'Stone Skin', color: '#e8c880', hex: 0xe8c880, note: 'Absorbs the next 60 damage' },
  keg: { name: 'Powder Keg', color: '#ff9a3d', hex: 0xff9a3d, note: 'Boom!' },
  lure: { name: 'Lodestone', color: '#9aa7ff', hex: 0x9aa7ff, note: 'Everything on the ground comes to you' },
};
export const POWERUP_KEYS = Object.keys(POWERUPS);
export const BARRIER_MAX = 60;
