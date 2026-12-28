// Skills: names, colours and what each level does. kind: 'magic' acts on its own, 'pet' follows you, 'body' makes you stronger.
export const SKILL_MAX = 5;

const secs = (base, step) => l => (base - step * l).toFixed(1);

export const SKILLS = {
  multi: {
    name: 'Multi-Slash',
    kind: 'body',
    color: '#ffd166',
    desc: l => `Every attack strikes ${l} extra time${l > 1 ? 's' : ''}.`,
  },
  swift: { name: 'Swiftness', kind: 'body', color: '#7ce0a3', desc: l => `+${8 * l}% move speed and +${10 * l}% attack speed.` },
  might: { name: 'Might', kind: 'body', color: '#ff5d5d', desc: l => `+${15 * l}% damage on everything.` },
  vital: { name: 'Vitality', kind: 'body', color: '#ff8fb1', desc: l => `+${20 * l} max health.` },
  vamp: {
    name: 'Bloodthirst',
    kind: 'body',
    color: '#d6334a',
    desc: l => `Heal ${l} health on every kill, up to 1.5% of your health per second.`,
  },
  magnet: { name: 'Magnet', kind: 'body', color: '#9aa7ff', desc: l => `Collect drops from ${(2 + 1.5 * l).toFixed(1)}m away.` },
  shield: {
    name: 'Guardian Ward',
    kind: 'body',
    color: '#5ee0e0',
    desc: l => `A barrier blocks one hit, recharging every ${secs(12, 1.5)(l)}s.`,
  },

  circle: {
    name: 'Deep Binding',
    kind: 'body',
    color: '#ffd890',
    desc: l =>
      `Your Binding Circle (C) is ${(0.4 * l).toFixed(1)}m wider, hits ${30 * l}% harder and is ready ${(0.7 * l).toFixed(1)}s sooner.`,
  },

  orbs: {
    name: 'Fire Orbs',
    kind: 'magic',
    color: '#ff7a33',
    desc: l => `${l + 1} fireballs circle you, burning whatever they touch.`,
  },
  lightning: {
    name: 'Thunder Call',
    kind: 'magic',
    color: '#7fd3ff',
    desc: l => `Every ${secs(3.4, 0.4)(l)}s lightning strikes ${l} enem${l > 1 ? 'ies' : 'y'}.`,
  },
  frost: {
    name: 'Frost Aura',
    kind: 'magic',
    color: '#a8ecff',
    desc: l => `Enemies within ${(2.4 + 0.45 * l).toFixed(1)}m are slowed ${30 + 5 * l}% and take ${8 * l} damage/s.`,
  },
  meteor: {
    name: 'Meteor Fall',
    kind: 'magic',
    color: '#ff9a4a',
    desc: l =>
      `Every ${secs(5.5, 0.5)(l)}s ${l >= 5 ? 3 : l >= 3 ? 2 : 1} meteor${l >= 3 ? 's' : ''} crash into the biggest crowd.`,
  },
  blades: {
    name: 'Spirit Blades',
    kind: 'magic',
    color: '#b8c8ff',
    desc: l => `${l + 1} ghost swords hunt enemies down every ${secs(4, 0.4)(l)}s.`,
  },
  venom: {
    name: 'Venom Cloud',
    kind: 'magic',
    color: '#9be05a',
    desc: l => `Every ${secs(5, 0.4)(l)}s a poison cloud covers ${(2.6 + 0.3 * l).toFixed(1)}m, dealing ${14 * l} damage/s.`,
  },
  gravity: {
    name: 'Gravity Well',
    kind: 'magic',
    color: '#c07bff',
    desc: l => `Every ${secs(8, 0.7)(l)}s a dark star drags enemies together, then bursts.`,
  },
  nova: {
    name: 'Arcane Nova',
    kind: 'magic',
    color: '#ff8ae0',
    desc: l => `Every ${secs(5, 0.5)(l)}s a ring of force hits everything within ${(4.5 + 0.5 * l).toFixed(1)}m.`,
  },

  dragon: {
    name: 'Dragon Pet',
    kind: 'pet',
    color: '#c86bff',
    desc: l => `A baby dragon spits ${l >= 5 ? 3 : l >= 3 ? 2 : 1} fireball${l >= 3 ? 's' : ''} every ${secs(1.8, 0.2)(l)}s.`,
  },
  fox: {
    name: 'Ember Fox',
    kind: 'pet',
    color: '#ff9340',
    desc: l => `A fox leaps through enemies every ${secs(1.7, 0.18)(l)}s, setting them on fire.`,
  },
  owl: {
    name: 'Frost Owl',
    kind: 'pet',
    color: '#8fd8ff',
    desc: l => `An owl drops ${1 + Math.ceil(l / 2)} icicles every ${secs(2.4, 0.25)(l)}s that slow enemies.`,
  },
  wisp: {
    name: 'Healing Wisp',
    kind: 'pet',
    color: '#ffe48a',
    desc: l => `A little light heals you for ${3 + 2 * l} every ${secs(6, 0.5)(l)}s and fetches drops.`,
  },
  pebble: {
    name: 'Pebble Golem',
    kind: 'pet',
    color: '#b0b8cc',
    desc: l => `A small golem stomps every ${secs(3, 0.3)(l)}s, stunning enemies around it.`,
  },
};
export const SKILL_KEYS = Object.keys(SKILLS);
