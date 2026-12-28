// The ordinary waves after the Golem King. Each song hides the lantern tune in a minor key.
import { mel, arp, pad, drum, crash } from './parts.js';

/* mist: slow and lonely, with something moving underneath */
const mistA =
  'E5:4 C5:2 D5:2 | C5:3 A4:5 | G4:2 C5:2 E5:4 | D5:6 B4:2 | E5:4 A5:2 G5:2 | F5:3 C5:5 | D5:2 F5:2 A5:2 F5:2 | E5:4 G#5:4';
const mistB = 'A5:6 G5 E5 | F5:4 C5:4 | G5:6 E5 D5 | D5:8 | A5:3 B5:3 C6:2 | A5:4 F5:4 | D5:3 F5:3 A5:2 | G#5:4 B5:4';
const mistChords = 'Am F C G Am F Dm E';
const mistBed = [
  arp('harp', '0.2.3.2.4.2.3.2.', { vol: 0.24, pan: -0.25, rev: 0.5 }),
  arp('bass', '0.....0...0.....', { vol: 0.42, oct: 2 }),
  arp('spic', '..0...0...0...0.', { vol: 0.14, oct: 3, layer: 'high', rev: 0.3 }),
  drum('taiko', ['X.......x.......', 'X.......x...o.x.'], { vol: 0.4, layer: 'base', rev: 0.35 }),
  drum('tom', ['......x...x.....', '......x...x.x.xx'], { vol: 0.17, pan: 0.3 }),
  drum('shaker', ['x...o...x...o.oo'], { vol: 0.1, pan: -0.35 }),
];
export const mist = {
  bpm: 116,
  beats: 4,
  key: 9,
  order: 'A A2 B A3 B2',
  sections: {
    A: {
      chords: mistChords,
      parts: [...mistBed, mel('flute', mistA, { vol: 0.24, rev: 0.6 }), pad('strings', { vol: 0.06, oct: 3 })],
    },
    A2: {
      chords: mistChords,
      parts: [
        ...mistBed,
        mel('bell', mistA, { vol: 0.2, up: 12, rev: 0.6 }),
        mel('fiddle', mistA, { vol: 0.15, rev: 0.5 }),
        pad('choir', { vol: 0.07 }),
      ],
    },
    B: {
      chords: mistChords,
      parts: [
        ...mistBed,
        crash,
        mel('fiddle', mistB, { vol: 0.21, rev: 0.5 }),
        pad('choir', { vol: 0.12 }),
        pad('strings', { vol: 0.07, oct: 3 }),
      ],
    },
    A3: {
      chords: mistChords,
      parts: [...mistBed, mel('harp', mistA, { vol: 0.34, rev: 0.5 }), pad('strings', { vol: 0.08, oct: 3 })],
    },
    B2: {
      chords: mistChords,
      parts: [
        ...mistBed,
        crash,
        mel('flute', mistB, { vol: 0.24, rev: 0.5 }),
        mel('strings', mistB, { vol: 0.09, up: -12, layer: 'high' }),
        pad('choir', { vol: 0.14 }),
      ],
    },
  },
};

/* storm: running through the rain */
const stormA =
  'F#4 B4 C#5 D5:3 C#5 B4 | D5:3 B4:3 G4:2 | F#5:3 D5:3 A4:2 | E5:2 D5 C#5 A4:4 | F#5 D5 B4 F#5:3 G5 F#5 | G5:3 D5:3 B4:2 | E5:3 G5:3 B5:2 | A#5:2 C#6:2 F#5:4';
const stormB = 'B5:6 A5 F#5 | G5:6 F#5 D5 | A5:6 F#5 E5 | C#5:8 | D5:3 F#5:3 B5:2 | D6:3 B5:3 G5:2 | G5:4 E5:4 | F#5:8';
const stormChords = 'Bm G D A Bm G Em F#';
const stormBed = [
  arp('spic', '0.000.002.000.20', { vol: 0.21, oct: 3, rev: 0.22, pan: -0.15 }),
  arp('bass', '0..00.0.0..00.2.', { vol: 0.42, oct: 2 }),
  arp('lute', '3.2.4.2.5.2.4.2.', { vol: 0.15, layer: 'high', pan: 0.35 }),
  drum('taiko', ['X..x....X..x..x.', 'X..x....X.xx..xx'], { vol: 0.42, layer: 'base', rev: 0.2 }),
  drum('snare', ['....X.......X...', '....X.......X.oo'], { vol: 0.2 }),
  drum('hat', ['x.o.x.o.x.o.x.oo'], { vol: 0.12, pan: 0.3 }),
  drum('tom', ['', '............xxxx'], { vol: 0.18, pan: -0.25 }),
];
export const storm = {
  bpm: 148,
  beats: 4,
  key: 11,
  order: 'A A2 B A3 B2',
  sections: {
    A: { chords: stormChords, parts: [...stormBed, crash, mel('fiddle', stormA, { vol: 0.22 })] },
    A2: {
      chords: stormChords,
      parts: [
        ...stormBed,
        mel('fiddle', stormA, { vol: 0.19 }),
        mel('flute', stormA, { vol: 0.16, up: 12, pan: -0.25 }),
        pad('strings', { vol: 0.08 }),
      ],
    },
    B: {
      chords: stormChords,
      parts: [
        ...stormBed,
        crash,
        mel('brass', stormB, { vol: 0.17, up: -12, rev: 0.3 }),
        mel('strings', stormB, { vol: 0.09 }),
        pad('choir', { vol: 0.09 }),
      ],
    },
    A3: { chords: stormChords, parts: [...stormBed, mel('cembalo', stormA, { vol: 0.26 }), pad('strings', { vol: 0.07 })] },
    B2: {
      chords: stormChords,
      parts: [
        ...stormBed,
        crash,
        mel('fiddle', stormB, { vol: 0.2 }),
        mel('brass', stormB, { vol: 0.13, up: -12, layer: 'high' }),
        pad('choir', { vol: 0.13 }),
      ],
    },
  },
};

/* ember: the last nights, with guitars */
const emberA =
  'D5 G5 A5 Bb5:3 A5 G5 | Bb5:3 G5:3 Eb5:2 | A5:3 F5:3 C5:2 | F#5:2 A5:2 D5:4 | G5 Bb5 D6 D6:3 C6 Bb5 | G5:3 Bb5:3 Eb5:2 | C6:2 Bb5:2 G5:2 Eb5:2 | D5:4 F#5:4';
const emberB = 'G5:6 F5 Eb5 | D5:4 Bb4:4 | F5:6 Eb5 D5 | C5:8 | Eb5:3 G5:3 Bb5:2 | C6:3 Bb5:3 G5:2 | A5:4 F#5:4 | D5:8';
const emberChords = 'Gm Eb F D Gm Eb Cm D';
const emberChordsB = 'Gm Eb F F Cm Cm D D';
const emberBed = [
  arp('chug', '0.00..0.0.00..0.', { vol: 0.17, oct: 2, layer: 'perc', pan: -0.3, rev: 0.08 }),
  arp('bass', '0.00..0.0.00..2.', { vol: 0.42, oct: 2 }),
  arp('spic', '0.2.3.2.0.2.3.4.', { vol: 0.17, oct: 3, pan: 0.25 }),
  drum('kick', ['X.....x.X..x....', 'X.....x.X..x..x.'], { vol: 0.4, layer: 'base', rev: 0.04 }),
  drum('snare', ['....X.......X...', '....X.......X.xx'], { vol: 0.23 }),
  drum('hat', ['x.x.x.x.x.x.x.x.'], { vol: 0.11, pan: 0.3 }),
  drum('taiko', ['X...............', '........x...x.x.'], { vol: 0.3, rev: 0.3, layer: 'high' }),
];
export const ember = {
  bpm: 152,
  beats: 4,
  key: 7,
  order: 'A A2 B A3 B2',
  sections: {
    A: { chords: emberChords, parts: [...emberBed, crash, mel('fiddle', emberA, { vol: 0.22 })] },
    A2: {
      chords: emberChords,
      parts: [
        ...emberBed,
        mel('fiddle', emberA, { vol: 0.2 }),
        mel('brass', emberA, { vol: 0.11, up: -12, layer: 'high' }),
        pad('strings', { vol: 0.08 }),
      ],
    },
    B: {
      chords: emberChordsB,
      parts: [
        ...emberBed,
        crash,
        mel('strings', emberB, { vol: 0.12 }),
        mel('brass', emberB, { vol: 0.16, up: -12, rev: 0.3 }),
        pad('choir', { vol: 0.12 }),
        pad('guitar', { vol: 0.045, oct: 3, layer: 'high', rev: 0.1 }),
      ],
    },
    A3: {
      chords: emberChords,
      parts: [
        ...emberBed,
        mel('cembalo', emberA, { vol: 0.26 }),
        mel('flute', emberA, { vol: 0.14, pan: -0.2 }),
        pad('strings', { vol: 0.07 }),
      ],
    },
    B2: {
      chords: emberChordsB,
      parts: [
        ...emberBed,
        crash,
        mel('fiddle', emberB, { vol: 0.21 }),
        mel('brass', emberB, { vol: 0.13, layer: 'high' }),
        pad('choir', { vol: 0.15 }),
        pad('guitar', { vol: 0.045, oct: 3, layer: 'high', rev: 0.1 }),
      ],
    },
  },
};
