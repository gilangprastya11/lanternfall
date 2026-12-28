// Harder levels. Each one is unlocked by saving the village on the one before.
// hp and dmg: strength of enemies, haste: how fast they move, warn and strike, elites: how many more, heal: how much healing is
// worth, refill: waves until the flask gets one sip back (0: only after bosses), cells: how many more cells fall, note: shown below the button.
export const LEVELS = [
  { name: 'Normal', hp: 1, dmg: 1, haste: 1, elites: 1, heal: 1, refill: 2, cells: 1 },
  {
    name: 'Hard',
    hp: 1.25,
    dmg: 1.2,
    haste: 1.1,
    elites: 1.5,
    heal: 0.85,
    refill: 2,
    cells: 1.4,
    note: 'Faster, stronger enemies. Healing is worth 15% less.',
  },
  {
    name: 'Brutal',
    hp: 1.5,
    dmg: 1.4,
    haste: 1.18,
    elites: 2,
    heal: 0.7,
    refill: 3,
    cells: 1.8,
    note: 'Twice as many elites. Healing is worth 30% less.',
  },
  {
    name: 'Nightmare',
    hp: 1.8,
    dmg: 1.6,
    haste: 1.25,
    elites: 2.5,
    heal: 0.5,
    refill: 0,
    cells: 2.4,
    note: 'Healing is worth half, and only bosses refill the flask.',
  },
];
