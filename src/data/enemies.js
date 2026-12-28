// Enemy numbers. r and h: size, mass: how hard they are to push, turn: most radians a second, bits: colours they burst into,
// body: spikes, fire or venom, for those that hurt when touched (see data/attacks.js).
const SKIN = [0x7bb04a, 0x8a5a3a, 0xb0714c];
const BONES = [0xe8e2d0, 0xcfc8b5];

export const ENEMIES = {
  slime: { name: 'Slime', hp: 20, spd: 3.0, dmg: 7, r: 0.5, h: 1.1, mass: 0.8, bits: [0x6cc24a, 0x9be05a] },
  goblin: { name: 'Goblin', hp: 32, spd: 3.7, dmg: 9, r: 0.5, h: 1.7, mass: 1, bits: SKIN },
  bat: { name: 'Bat', hp: 14, spd: 5.0, dmg: 6, r: 0.42, h: 1.8, mass: 0.6, bits: [0x4a3560, 0x6a4c86], flies: true },
  archer: { name: 'Skeleton Archer', hp: 28, spd: 2.9, dmg: 8, r: 0.5, h: 1.9, mass: 1, bits: BONES, sight: 13 },
  brute: { name: 'Orc Brute', hp: 140, spd: 2.35, dmg: 17, r: 0.95, h: 2.9, mass: 3, bits: SKIN },

  mother: { name: 'Slime Mother', hp: 130, spd: 2.1, dmg: 14, r: 1.05, h: 2.3, mass: 3.5, bits: [0xf07cc0, 0x9a2f80], slamCol: 0xf07cc0 },
  wolf: { name: 'Dire Wolf', hp: 30, spd: 4.9, dmg: 10, r: 0.55, h: 1.3, mass: 1, bits: [0x5a5f70, 0x8a90a4] },
  bomber: { name: 'Goblin Bomber', hp: 34, spd: 3.1, dmg: 14, r: 0.5, h: 1.8, mass: 1, bits: SKIN, sight: 12 },
  shaman: { name: 'Goblin Shaman', hp: 46, spd: 2.8, dmg: 9, r: 0.5, h: 2.0, mass: 1, bits: [0x7bb04a, 0x9a6ae0], sight: 14 },
  knight: { name: 'Skeleton Knight', hp: 58, spd: 2.9, dmg: 13, r: 0.55, h: 2.0, mass: 1.8, bits: BONES, shield: 4 },
  wraith: { name: 'Wraith', hp: 40, spd: 3.5, dmg: 12, r: 0.5, h: 2.1, mass: 0.8, bits: [0x6fffc0, 0x2a5a50], ghost: true, flies: true },
  spider: { name: 'Cave Spider', hp: 36, spd: 3.9, dmg: 9, r: 0.65, h: 1.2, mass: 1.1, bits: [0x3a2a44, 0xb060d0], sight: 11, body: 'venom' },
  imp: { name: 'Ember Imp', hp: 34, spd: 4.3, dmg: 11, r: 0.45, h: 1.9, mass: 0.7, bits: [0xff7a33, 0x8a2a1a], flies: true, sight: 12, body: 'fire' },
  troll: { name: 'Frost Troll', hp: 260, spd: 2.2, dmg: 20, r: 1.2, h: 3.4, mass: 5, bits: [0x8fc4e0, 0xdaf2ff], sight: 14, slamCol: 0xa8e4ff },
  thornback: { name: 'Thornback', hp: 62, spd: 3.0, dmg: 13, r: 0.7, h: 1.3, mass: 1.9, bits: [0x8a6a48, 0xe8dcb8], body: 'spikes' },

  // the demon realm
  hound: { name: 'Hellhound', hp: 38, spd: 5.0, dmg: 11, r: 0.62, h: 1.5, mass: 1.2, bits: [0xff6a22, 0x2c2024], body: 'fire' },
  fiend: { name: 'Fiend', hp: 210, spd: 2.7, dmg: 19, r: 0.95, h: 3.1, mass: 4, bits: [0x7a2a26, 0xff6a22], slamCol: 0xff6a2a },

  // what protects a boss until it is broken: does not move, see bosses/wards.js
  crystal: { name: 'Crystal', hp: 90, spd: 0, dmg: 0, r: 0.7, h: 2.6, mass: 1e6, bits: [0x6ff0ff, 0xc8f8ff], still: true },
  lantern: { name: 'Soul Lantern', hp: 80, spd: 0, dmg: 0, r: 0.55, h: 2.4, mass: 1e6, bits: [0x5aff9a, 0xe8e2d0], still: true },

  ogre: { name: 'The Ogre Chieftain', hp: 2300, spd: 2.7, dmg: 20, r: 1.7, h: 4.6, mass: 18, boss: true, bits: SKIN, roar: 'roarOgre', slamCol: 0xffc060 },
  golem: { name: 'The Golem King', hp: 17000, spd: 2.15, dmg: 26, r: 2.3, h: 6.2, mass: 40, boss: true, bits: [0x8a8fa0, 0x6ff0ff], roar: 'roarGolem', slamCol: 0x7fe8ff },
  lich: { name: 'The Hollow Lich', hp: 48000, spd: 2.3, dmg: 24, r: 1.5, h: 5, mass: 20, boss: true, bits: [0xe8e2d0, 0x5aff9a], roar: 'roarLich', slamCol: 0x5aff9a, flies: true },
  dragon: { name: 'The Ember Dragon', hp: 150000, spd: 2.7, dmg: 38, r: 2.4, h: 4.6, mass: 45, boss: true, bits: [0x9c2c22, 0xdc9a48, 0x431a1e], roar: 'roarDragon', slamCol: 0xff6a2a, dieT: 2.4, turn: 2.6 },
  king: { name: 'The Demon King', hp: 380000, spd: 3.3, dmg: 52, r: 1.6, h: 5.6, mass: 60, boss: true, bits: [0x241a22, 0xff3a4a, 0xffb040], roar: 'roarKing', slamCol: 0xff3a4a, dieT: 3, turn: 5 },
};

// What makes each elite different. ring: its colour on the ground.
export const TRAITS = {
  swift: { name: 'Swift', ring: 0x7ce0a3, glow: [0.1, 0.5, 0.25], spd: 1.5 },
  stone: { name: 'Stoneskin', ring: 0xc8d0e0, glow: [0.35, 0.4, 0.5], guard: 0.55 },
  volatile: { name: 'Volatile', ring: 0xff6a2a, glow: [0.8, 0.25, 0.04] },
  frozen: { name: 'Frostbound', ring: 0x7fd8ff, glow: [0.1, 0.4, 0.7] },
  greedy: { name: 'Golden', ring: 0xffb02d, glow: [0.62, 0.32, 0.04] },
};
export const TRAIT_KEYS = Object.keys(TRAITS);
