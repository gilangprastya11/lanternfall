// The Golem King: slow, heavy steps, an anvil, low brass and choir.
// `rage` is the second half of the fight: the song jumps to those sections, a step higher and faster.
import { mel, arp, pad, drum, crash } from './parts.js';

const golemA =
  'E4:4 B4:2 C5:2 | B4:4 G4:2 F4:2 | E4:4 G4:2 A4:2 | B4:6 F#4:2 | C5:4 E5:2 D5:2 | C5:4 A4:2 E4:2 | F4:4 A4:2 C5:2 | B4:4 D#5:4';
const golemB =
  'B4 E5 F#5 G5:3 F#5 E5 | G5:3 E5:3 C5:2 | D5:3 F#5:3 A5:2 | G5:2 F#5:2 D#5:4 | E5 G5 B5 C6:3 B5 A5 | G5:3 E5:3 C5:2 | A5:3 F5:3 C5:2 | B5:6 A5 F#5';
const golemChordsA = 'Em Em Em B C Am F B';
const golemChordsB = 'Em C D B Em C F B';
const golemBed = [
  arp('bass', '0...0.0.0...0.0.', { vol: 0.44, oct: 1 }),
  arp('spic', '0.0.0.2.0.0.0.1.', { vol: 0.22, oct: 3, rev: 0.3 }),
  drum('taiko', ['X.......X.x.....', 'X.......X.x.x.xx'], { vol: 0.56, layer: 'base', rev: 0.35 }),
  drum('anvil', ['....x.......x...', '....x.......x.x.'], { vol: 0.13, rev: 0.4, pan: 0.25 }),
  drum('tom', ['......x.......x.', '......x...x.xxxx'], { vol: 0.2, pan: -0.25 }),
  crash,
];
const golemRage = [
  drum('kick', ['X...x.x.X...x.xx'], { vol: 0.34, rev: 0.04 }),
  arp('chug', '0..0..0.0..0..0.', { vol: 0.17, oct: 2, rev: 0.06, pan: -0.3 }),
  drum('snare', ['....X.......X...', '....X.......X.xx'], { vol: 0.24 }),
  arp('spic', '3.4.5.6.5.4.3.4.', { vol: 0.13, oct: 4, layer: 'high', pan: 0.3 }),
];
export const golem = {
  bpm: 138,
  beats: 4,
  key: 4,
  order: 'I A B A2 B2',
  rage: 'RB RA RB B2',
  sections: {
    I: { chords: 'Em Em F B', parts: [...golemBed, pad('choir', { vol: 0.1, oct: 3 })] },
    A: {
      chords: golemChordsA,
      parts: [...golemBed, mel('brass', golemA, { vol: 0.26, up: -12, rev: 0.4 }), pad('choir', { vol: 0.1, oct: 3 })],
    },
    B: {
      chords: golemChordsB,
      parts: [
        ...golemBed,
        mel('strings', golemB, { vol: 0.13 }),
        mel('brass', golemB, { vol: 0.14, up: -12, rev: 0.4 }),
        pad('choir', { vol: 0.15 }),
      ],
    },
    A2: {
      chords: golemChordsA,
      parts: [
        ...golemBed,
        mel('brass', golemA, { vol: 0.24, up: -12, rev: 0.4 }),
        mel('brass', golemA, { vol: 0.13, pan: 0.3, rev: 0.4 }),
        pad('organ', { vol: 0.06, oct: 3 }),
        pad('strings', { vol: 0.08 }),
      ],
    },
    B2: {
      chords: golemChordsB,
      parts: [
        ...golemBed,
        mel('fiddle', golemB, { vol: 0.19 }),
        mel('brass', golemB, { vol: 0.14, up: -12, rev: 0.4 }),
        pad('choir', { vol: 0.17 }),
        pad('organ', { vol: 0.05, oct: 3 }),
      ],
    },
    RA: {
      chords: golemChordsA,
      parts: [
        ...golemBed,
        ...golemRage,
        mel('brass', golemA, { vol: 0.24, rev: 0.4 }),
        mel('brass', golemA, { vol: 0.2, up: -12, rev: 0.4 }),
        pad('choir', { vol: 0.17 }),
      ],
    },
    RB: {
      chords: golemChordsB,
      parts: [
        ...golemBed,
        ...golemRage,
        mel('fiddle', golemB, { vol: 0.2, pan: 0.2 }),
        mel('brass', golemB, { vol: 0.17, up: -12, rev: 0.4 }),
        pad('choir', { vol: 0.19 }),
        pad('organ', { vol: 0.06, oct: 3 }),
      ],
    },
  },
};
