// What is heard behind everything, for each time of day. Loudness of the loops; birds, owls and moans: seconds between two.
export const AIR = {
  day: { wind: 0.045, birds: 5 },
  afternoon: { wind: 0.04, birds: 3 },
  golden: { wind: 0.05, birds: 7 },
  sunset: { wind: 0.06, crickets: 0.012, birds: 11 },
  dawn: { wind: 0.045, birds: 3 },
  lantern: { wind: 0.05, crickets: 0.02, owls: 22, rain: 0.075 },
  dusk: { wind: 0.06, crickets: 0.05, owls: 26, rain: 0.035 },
  night: { wind: 0.06, crickets: 0.055, owls: 18, rain: 0.065 },
  mist: { wind: 0.1, crickets: 0.03, owls: 14, rain: 0.02 },
  grave: { wind: 0.15, crickets: 0.02, owls: 11, rain: 0.04 },
  storm: { wind: 0.19, rain: 0.15 },
  dread: { wind: 0.17 },
  blood: { wind: 0.17 },
  ember: { wind: 0.15, abyss: 0.04 },
  inferno: { wind: 0.2, abyss: 0.09 },
  // the demon realm
  abyss: { wind: 0.13, abyss: 0.17, moans: 9, cave: true },
  throne: { wind: 0.1, abyss: 0.2, moans: 13, cave: true },
};
export const LOOP_NAMES = ['wind', 'crickets', 'rain', 'abyss'];
/** Creatures that call now and then: sound, setting, first call after so many seconds, how far away. */
export const CALLS = [
  ['bird', 'birds', 1, 22],
  ['owl', 'owls', 6, 20],
  ['moan', 'moans', 4, 26],
];
/** How a place echoes, for reverbBuffer in synth.js. */
export const PLACES = {
  village: {},
  cave: { long: 0.95, dark: 0.9, gap: 0.03, secs: 3.4 },
};
