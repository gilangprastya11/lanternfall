// Duos: rare boons that join two skills you already have at level 2 or higher. Each can be taken once.
// needs: the two skills; 'pet' stands for any two pets. What they do is where the skill does it (look for hasDuo).
export const DUO_LEVEL = 2;

export const DUOS = {
  steam: {
    name: 'Scalding Steam',
    needs: ['orbs', 'frost'],
    color: '#ffb8a0',
    desc: 'Fire Orbs that hit an enemy inside your Frost Aura burst into steam that hurts everyone close by.',
  },
  tempest: {
    name: 'Toxic Tempest',
    needs: ['lightning', 'venom'],
    color: '#b8f06a',
    desc: 'Lightning keeps striking inside your Venom Clouds.',
  },
  comet: {
    name: 'Fallen Star',
    needs: ['meteor', 'gravity'],
    color: '#d89aff',
    desc: 'A great meteor crashes into every Gravity Well when it ends.',
  },
  bladestorm: {
    name: 'Blade Storm',
    needs: ['blades', 'nova'],
    color: '#e0b0ff',
    desc: 'Every Arcane Nova also throws ghost swords in all directions.',
  },
  flow: {
    name: 'Perfect Flow',
    needs: ['swift', 'might'],
    color: '#ffe08a',
    desc: 'You deal 1% more damage for every second without a hit, up to 30%. A hit ends it.',
  },
  bulwark: {
    name: 'Breaking Ward',
    needs: ['shield', 'vital'],
    color: '#8ff0e8',
    desc: 'When your Ward blocks a hit it bursts, hurting and stunning everyone around you.',
  },
  pack: {
    name: 'Pack Hunt',
    needs: ['pet', 'pet'],
    color: '#ffb070',
    desc: 'Your pets move and attack 40% faster.',
  },
};
export const DUO_KEYS = Object.keys(DUOS);
