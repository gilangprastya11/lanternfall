// The Demon King: organ, choir and anvils, one voice against another like the fight itself.
// In the last third (`rage`) the village tune answers him.
import { mel, arp, pad, drum, crash } from './parts.js';

const kingA =
  'C5:2 G5:2 Ab5:2 G5:2 | F5:2 Eb5:2 D5:4 | C5:2 G5:2 Bb5:2 Ab5:2 | G5:8 | C6:3 B5:3 C6:2 | Ab5:3 G5:3 F5:2 | Eb5 F5 G5 Ab5 G5 F5 Eb5 D5 | C5:4 B4:4';
const kingB =
  'Eb6:3 D6:3 C6:2 | B5:3 G5:3 B5:2 | C6:3 Bb5:3 Ab5:2 | G5:8 | Ab5:2 C6:2 Eb6:2 D6:2 | C6:2 Bb5:2 Ab5:2 G5:2 | F5:3 G5:3 Ab5:2 | G5:4 B5:4';
// the lantern tune, up in C major, against everything
const lantern = 'G4:2 C5:2 D5:2 E5:2 | E5:6 D5 C5 | A4:4 C5:4 | G4:8 | F5:4 E5:4 | D5:4 C5:4 | D5:4 F5:4 | B4:8';
const chordsA = 'Cm Fm Ab G Cm Fm Ab G';
const chordsB = 'Cm G Ab Eb Fm Ab Fm G';
const chordsL = 'C Am F C F Am Dm G';
const bed = [
  arp('chug', '0.000.0.0.000.0.', { vol: 0.18, oct: 2, rev: 0.06, pan: -0.3 }),
  arp('bass', '0.000.0.0.000.2.', { vol: 0.43, oct: 2 }),
  arp('spic', '0.3.2.3.1.3.2.3.', { vol: 0.18, oct: 3, pan: 0.2, rev: 0.2 }),
  drum('kick', ['X...x.x.X...x.x.', 'X...x.x.X.x.x.xx'], { vol: 0.42, layer: 'base', rev: 0.04 }),
  drum('snare', ['....X.......X...', '....X.......X.x.'], { vol: 0.26, layer: 'base' }),
  drum('anvil', ['X.......x.......', 'X.......x...x...'], { vol: 0.17, rev: 0.45, pan: 0.3 }),
  drum('taiko', ['X.....x.X.......', 'X.....x.X...x.xx'], { vol: 0.36, rev: 0.35, layer: 'high' }),
  drum('hat', ['x.x.x.x.x.x.x.x.'], { vol: 0.1, pan: 0.3 }),
  crash,
];
const guitars = pad('guitar', { vol: 0.05, oct: 3, layer: 'lead', rev: 0.12, pan: 0.3 });
const storm = [
  drum('kick', ['x.xxx.xxx.xxx.xx'], { vol: 0.22, rev: 0.03 }),
  arp('cembalo', '3.4.5.4.3.4.5.6.', { vol: 0.12, oct: 4, layer: 'high', pan: -0.3 }),
];
export const king = {
  bpm: 156,
  beats: 4,
  key: 0,
  order: 'I A B A2 B2',
  rage: 'RA L RB RA L2',
  sections: {
    I: { chords: 'Cm Ab Fm G', parts: [...bed, pad('organ', { vol: 0.12, oct: 3 }), pad('choir', { vol: 0.18 })] },
    A: { chords: chordsA, parts: [...bed, guitars, mel('organ', kingA, { vol: 0.16, rev: 0.4 }), pad('choir', { vol: 0.11 })] },
    B: {
      chords: chordsB,
      parts: [
        ...bed,
        guitars,
        mel('brass', kingB, { vol: 0.21, up: -12, rev: 0.3 }),
        mel('choir', kingB, { vol: 0.12, up: -12, rev: 0.5 }),
      ],
    },
    A2: {
      chords: chordsA,
      parts: [
        ...bed,
        guitars,
        mel('brass', kingA, { vol: 0.2, rev: 0.3 }),
        mel('organ', kingA, { vol: 0.11, up: -12, rev: 0.4 }),
        pad('choir', { vol: 0.15 }),
      ],
    },
    B2: {
      chords: chordsB,
      parts: [
        ...bed,
        guitars,
        mel('fiddle', kingB, { vol: 0.17 }),
        mel('organ', kingB, { vol: 0.12, up: -12, rev: 0.4 }),
        pad('choir', { vol: 0.17 }),
      ],
    },
    RA: {
      chords: chordsA,
      parts: [
        ...bed,
        ...storm,
        guitars,
        mel('organ', kingA, { vol: 0.16, rev: 0.3 }),
        mel('brass', kingA, { vol: 0.2, up: -12, rev: 0.3 }),
        pad('choir', { vol: 0.2 }),
      ],
    },
    RB: {
      chords: chordsB,
      parts: [
        ...bed,
        ...storm,
        guitars,
        mel('brass', kingB, { vol: 0.23, up: -12, rev: 0.3 }),
        mel('fiddle', kingB, { vol: 0.16, pan: 0.2 }),
        pad('choir', { vol: 0.2 }),
      ],
    },
    L: {
      chords: chordsL,
      parts: [
        ...bed,
        guitars,
        mel('fiddle', lantern, { vol: 0.22, up: 12, rev: 0.4 }),
        mel('bell', lantern, { vol: 0.14, up: 12, rev: 0.5 }),
        pad('strings', { vol: 0.12 }),
      ],
    },
    L2: {
      chords: chordsL,
      parts: [
        ...bed,
        ...storm,
        guitars,
        mel('brass', lantern, { vol: 0.24, rev: 0.4 }),
        mel('choir', lantern, { vol: 0.18, up: 12, rev: 0.5 }),
        pad('strings', { vol: 0.12 }),
      ],
    },
  },
};
