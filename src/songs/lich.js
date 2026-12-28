// The Hollow Lich: a waltz for organ, harpsichord and choir, three beats to a bar.
// `rage` is the second half of the fight: the song jumps to those sections, a step higher and faster.
import { mel, arp, pad, drum } from './parts.js';

const lichA =
  'G4 C5 D5 Eb5:3 | D5 Eb5 D5 C5 B4 C5 | Ab4 C5 F5 Ab5:3 | G5 F5 Eb5 D5:3 | Eb5 G5 C6 Bb5:3 | Ab5 G5 F5 Eb5:2 F5 | D5 F5 Ab5 G5 F5 D5 | G5:4 B4:2';
const lichB = 'C5:4 Eb5:2 | Ab5:6 | G5:4 F5:2 | Eb5:6 | F5:4 Ab5:2 | C6:4 Ab5:2 | G5:2 F5:2 D5:2 | B4:2 D5:2 G5:2';
const lichChordsA = 'Cm Cm Fm G Cm Fm Ddim G';
const lichChordsB = 'Cm Ab Eb Cm Fm Ab G G';
const crash3 = drum('crash', ['X...........', '', '', '', '', '', '', ''], { vol: 0.1, rev: 0.3 });
const lichBed = [
  arp('bass', '0...........', { vol: 0.46, oct: 2 }),
  arp('spic', '....3...4...', { vol: 0.2, oct: 3, rev: 0.3, pan: 0.15 }),
  arp('cembalo', '0.2.3.4.3.2.', { vol: 0.15, oct: 4, pan: -0.3, rev: 0.35 }),
  drum('taiko', ['X.......o...', 'X.......x.x.'], { vol: 0.46, layer: 'base', rev: 0.35 }),
  drum('tek', ['....x...x...', '....x...x.xx'], { vol: 0.17, pan: 0.25 }),
  drum('shaker', ['x.o.x.o.x.o.'], { vol: 0.09, pan: -0.35 }),
  crash3,
];
const lichRage = [
  drum('kick', ['X...x...x.x.', 'X...x.x.x.xx'], { vol: 0.32, rev: 0.04 }),
  drum('snare', ['....x...X...', '....x...X.xx'], { vol: 0.22 }),
  arp('spic', '0.3.2.3.4.3.', { vol: 0.17, oct: 4, layer: 'high', pan: 0.3 }),
  arp('chug', '0...0.0.0...', { vol: 0.15, oct: 2, rev: 0.08, pan: -0.25 }),
];
export const lich = {
  bpm: 176,
  beats: 3,
  key: 0,
  order: 'I A B A2 B2',
  rage: 'RA RB RA B2',
  sections: {
    I: { chords: 'Cm Cm Ab G', parts: [...lichBed, pad('organ', { vol: 0.12, oct: 3 })] },
    A: {
      chords: lichChordsA,
      parts: [...lichBed, mel('cembalo', lichA, { vol: 0.34, rev: 0.4 }), pad('organ', { vol: 0.07, oct: 3 })],
    },
    B: {
      chords: lichChordsB,
      parts: [
        ...lichBed,
        mel('organ', lichB, { vol: 0.14, rev: 0.5 }),
        pad('choir', { vol: 0.14 }),
        pad('strings', { vol: 0.07, oct: 3 }),
      ],
    },
    A2: {
      chords: lichChordsA,
      parts: [
        ...lichBed,
        mel('fiddle', lichA, { vol: 0.2, rev: 0.4 }),
        mel('bell', lichA, { vol: 0.13, up: 12, rev: 0.6 }),
        pad('organ', { vol: 0.08, oct: 3 }),
        pad('choir', { vol: 0.08 }),
      ],
    },
    B2: {
      chords: lichChordsB,
      parts: [
        ...lichBed,
        mel('choir', lichB, { vol: 0.17, rev: 0.6 }),
        mel('organ', lichB, { vol: 0.12, up: -12, rev: 0.5 }),
        pad('strings', { vol: 0.1, oct: 3 }),
      ],
    },
    RA: {
      chords: lichChordsA,
      parts: [
        ...lichBed,
        ...lichRage,
        mel('fiddle', lichA, { vol: 0.22 }),
        mel('organ', lichA, { vol: 0.13, rev: 0.4 }),
        pad('choir', { vol: 0.17 }),
      ],
    },
    RB: {
      chords: lichChordsB,
      parts: [
        ...lichBed,
        ...lichRage,
        mel('organ', lichB, { vol: 0.17, rev: 0.4 }),
        mel('brass', lichB, { vol: 0.15, up: -12, rev: 0.4 }),
        pad('choir', { vol: 0.2 }),
      ],
    },
  },
};
