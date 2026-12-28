// What each wave brings. The map also grows with every wave (see core/arena.js).
// Waves 1 to 20 are in the village, the rest behind the portal. duel: the boss waits until nobody else is left.
export const WAVES = [
  { mood: 'golden', mix: { slime: 18 }, sub: 'Slimes ooze out of the portal' },
  { mood: 'day', mix: { slime: 14, goblin: 14 }, sub: 'Goblins smell your lantern' },
  { mood: 'day', mix: { slime: 10, goblin: 18, bat: 10 }, sub: 'Bats darken the sky' },
  { mood: 'golden', mix: { goblin: 18, bat: 10, archer: 8, wolf: 6 }, sub: 'Skeleton archers take aim' },
  { mood: 'sunset', mix: { slime: 10, goblin: 14, archer: 8 }, boss: 'ogre', sub: 'The Ogre Chieftain approaches' },
  {
    mood: 'day',
    mix: { goblin: 16, bat: 10, archer: 10, brute: 5, mother: 3, thornback: 5 },
    sub: 'Orc brutes and thornbacks join the raid',
  },
  {
    mood: 'sunset',
    mix: { goblin: 16, wolf: 12, archer: 9, bomber: 8, brute: 6, thornback: 4 },
    sub: 'Wolves run with the horde',
  },
  {
    mood: 'dusk',
    mix: { slime: 12, mother: 4, goblin: 14, spider: 10, archer: 7, brute: 5, thornback: 5 },
    sub: 'Something skitters in the dusk',
  },
  { mood: 'night', mix: { goblin: 18, shaman: 4, bomber: 8, wolf: 12, archer: 10, brute: 8 }, sub: 'Drums beat in the dark' },
  { mood: 'blood', mix: { goblin: 16, bat: 12, archer: 8, brute: 6 }, boss: 'golem', sub: 'The Golem King awakens' },

  { mood: 'mist', mix: { spider: 18, bat: 14, wolf: 14, archer: 13, knight: 9 }, sub: 'Mist rolls over the fields' },
  { mood: 'mist', mix: { knight: 16, archer: 16, wraith: 15, spider: 12, bat: 12 }, sub: 'The graveyard stirs' },
  {
    mood: 'storm',
    mix: { goblin: 18, bomber: 12, shaman: 4, brute: 12, wolf: 14, mother: 5, thornback: 8 },
    sub: 'The storm breaks',
  },
  { mood: 'storm', mix: { knight: 16, wraith: 18, archer: 18, spider: 18, troll: 3 }, sub: 'Trolls come down from the cold' },
  { mood: 'grave', mix: { archer: 16, knight: 12, wraith: 12, bat: 14 }, boss: 'lich', sub: 'The Hollow Lich rises' },
  { mood: 'ember', mix: { imp: 18, goblin: 16, bomber: 12, brute: 14, wolf: 16, thornback: 10 }, sub: 'Embers fall like snow' },
  { mood: 'ember', mix: { troll: 8, wolf: 22, knight: 14, archer: 18, wraith: 14, spider: 14 }, sub: 'Nothing sleeps tonight' },
  { mood: 'inferno', mix: { imp: 24, brute: 16, shaman: 8, bomber: 16, goblin: 24, mother: 6 }, sub: 'The sky catches fire' },
  {
    mood: 'inferno',
    mix: { imp: 18, knight: 16, wolf: 18, wraith: 16, spider: 16, brute: 14, troll: 8, archer: 16, thornback: 8 },
    sub: 'Every last one of them',
  },
  {
    mood: 'inferno',
    mix: { imp: 18, knight: 14, brute: 10, wraith: 12, troll: 5 },
    boss: 'dragon',
    most: 45, // a smaller crowd at a time, so the fight is about the dragon
    sub: 'The Ember Dragon has come',
  },

  { mood: 'abyss', mix: { imp: 24, hound: 24, wraith: 16, fiend: 12 }, sub: 'This is where they come from' },
  { mood: 'abyss', mix: { hound: 24, knight: 18, archer: 18, spider: 14, fiend: 14 }, sub: 'The hounds have your scent' },
  { mood: 'throne', mix: { fiend: 13, imp: 26, knight: 20, shaman: 5, troll: 7, wraith: 20 }, sub: 'The royal guard wakes up' },
  { mood: 'throne', mix: { fiend: 16, hound: 24, knight: 18, imp: 20, bomber: 14, troll: 8 }, sub: 'The last army of the realm' },
  { mood: 'throne', mix: { fiend: 4, knight: 4, hound: 4 }, boss: 'king', duel: true, sub: 'Someone claps, slowly, in the dark' },
];
/** The last wave in the village. */
export const VILLAGE_WAVES = 20;
/** How many may be on the field at once, and how fast they arrive. */
export const maxAlive = wave => WAVES[wave - 1]?.most || Math.min(90, 22 + 4 * wave);
export const spawnGap = wave => Math.max(0.2, 0.5 - 0.03 * wave);
