// Relics: one-of-a-kind items from bosses and treasure chests. They last the whole run.
// `stats` are added to the hero; anything else is handled where it happens (look for hasRelic).
export const RELICS = {
  phoenix: { name: 'Phoenix Feather', color: '#ff8a3d', desc: 'Once per run, death brings you back with half your health.' },
  clover: { name: 'Lucky Clover', color: '#7ce05a', desc: 'More drops, and better ones.', stats: { luck: 0.6 } },
  thorns: { name: 'Briar Crown', color: '#c0405a', desc: 'Attackers take 80% of the damage they deal.', stats: { thorns: 0.8 } },
  giant: { name: "Giant's Heart", color: '#ff6f7f', desc: '+70 health and +12 armour.', stats: { hp: 70, armor: 12 } },
  glass: {
    name: 'Glass Blade',
    color: '#9ff0ff',
    desc: '+40% damage on everything, but 25% less health.',
    stats: { dmg: 0.4, magic: 0.4, hpMul: -0.25 },
  },
  rime: { name: 'Rime Shard', color: '#a8ecff', desc: 'Every hit has a 20% chance to freeze an enemy in place.' },
  ember: { name: 'Ember Core', color: '#ff7a33', desc: 'One in four slain enemies explodes.' },
  wings: { name: 'Swallow Wings', color: '#9fd8ff', desc: 'You can dash twice in a row.' },
  slayer: { name: "Slayer's Oath", color: '#ffd166', desc: '+35% damage to bosses and elites.' },
  lamp: { name: 'Lantern Heart', color: '#ffc860', desc: 'Lantern Burst charges twice as fast.' },
};
export const RELIC_KEYS = Object.keys(RELICS);
