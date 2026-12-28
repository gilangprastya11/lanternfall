// What the Collector sells for cells. Bought once, kept for every run after that.
// cost: one price per level. `stats` are added to the hero per level; the rest is read with bought().
export const UPGRADES = {
  flask: { name: 'Bigger Flask', color: '#7ce0a3', cost: [40, 160], desc: l => `${l + 2} sips of potion instead of ${l + 1}.` },
  brew: { name: 'Stronger Brew', color: '#b8f08a', cost: [30, 140], desc: l => `A sip restores ${60 + 10 * l}% of your health.` },
  vigor: { name: 'Vigour', color: '#ff8fb1', cost: [25, 90, 220], desc: l => `+${10 * l} health.`, stats: { hp: 10 } },
  grudge: {
    name: 'Grudge',
    color: '#ffa04a',
    cost: [30, 120],
    desc: l => `${l} more ${l > 1 ? 'seconds' : 'second'} to win lost health back.`,
  },
  forge: { name: 'Old Forge', color: '#f2c14e', cost: [50, 200], desc: l => `Start every run with a level ${l + 1} weapon.` },
  fortune: {
    name: 'Fortune',
    color: '#7ce05a',
    cost: [60, 240],
    desc: l => `+${15 * l}% luck: more drops, and better ones.`,
    stats: { luck: 0.15 },
  },
  purse: { name: 'Deep Pockets', color: '#6fd8ff', cost: [40], desc: () => 'Keep half of the cells you carry when you fall.' },
};
export const UPGRADE_KEYS = Object.keys(UPGRADES);
