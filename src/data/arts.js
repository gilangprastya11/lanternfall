// What the lantern can do when it is full (Q). You carry one of these at a time and may change it after some waves.
export const ART_WAVES = [3, 13]; // after these waves the lantern offers other arts

export const ARTS = {
  burst: {
    name: 'Lantern Burst',
    color: '#ffc860',
    desc: 'The light breaks out: it burns everything around you and melts shots in the air.',
  },
  still: {
    name: 'Stillness',
    color: '#8fb8ff',
    desc: 'For 5 seconds enemies, their attacks and their shots move at a quarter of their speed. You do not.',
  },
  beam: {
    name: 'Moonbeam',
    color: '#d8e4ff',
    desc: 'A pillar of moonlight hunts enemies down for 5 seconds. Strong against bosses.',
  },
  leap: {
    name: 'Skyfall',
    color: '#ff9a6a',
    desc: 'Leap out of danger and crash down on the crowd. Nothing can hurt you in the air.',
  },
};
export const ART_KEYS = Object.keys(ARTS);
