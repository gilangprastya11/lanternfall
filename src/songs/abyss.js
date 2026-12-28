// The demon realm: slow drums, a choir in the depth, and the lantern tune very far away.
import { mel, arp, pad, drum, crash } from './parts.js';

const abyssA =
  'E5:3 F5:3 E5:2 | D5:2 C5:2 B4:4 | E5:3 G5:3 F5:2 | E5:8 | A5:3 G5:3 F5:2 | G5:3 F5:3 D5:2 | F5:2 E5:2 D5:2 C5:2 | B4:4 D#5:4';
const abyssB = 'B5:6 C6 B5 | A5:4 F5:4 | G5:3 A5:3 B5:2 | B5:8 | C6:3 B5:3 A5:2 | G5:4 E5:4 | F5:3 G5:3 A5:2 | B5:4 D#6:4';
const chordsA = 'Em Em C Em Am G F B';
const chordsB = 'Em F G Em Am Em F B';
const bed = [
  arp('bass', '0..0..0...0.0...', { vol: 0.44, oct: 2 }),
  arp('chug', '0..0..0...0.0.0.', { vol: 0.13, oct: 2, rev: 0.12, pan: -0.25 }),
  arp('spic', '0.0.1.0.0.0.1.2.', { vol: 0.17, oct: 3, pan: 0.25, layer: 'high', rev: 0.25 }),
  drum('taiko', ['X..x..X...x.x...', 'X..x..X...x.xxxx'], { vol: 0.46, layer: 'base', rev: 0.35 }),
  drum('anvil', ['....x.......x...', '....x.......x.x.'], { vol: 0.13, rev: 0.45, pan: 0.35 }),
  drum('tom', ['......x.......xx', '..x...x...x.x.xx'], { vol: 0.2, pan: -0.3 }),
  drum('kick', ['x.....x...x.....'], { vol: 0.3, layer: 'high' }),
];
export const abyss = {
  bpm: 118,
  beats: 4,
  key: 4,
  order: 'A A2 B A3 B2',
  sections: {
    A: {
      chords: chordsA,
      parts: [...bed, mel('choir', abyssA, { vol: 0.2, up: -12, rev: 0.6 }), pad('organ', { vol: 0.05, oct: 3 })],
    },
    A2: {
      chords: chordsA,
      parts: [
        ...bed,
        mel('brass', abyssA, { vol: 0.17, up: -12, rev: 0.4 }),
        mel('bell', abyssA, { vol: 0.09, up: 12, rev: 0.6 }),
        pad('choir', { vol: 0.1 }),
      ],
    },
    B: {
      chords: chordsB,
      parts: [
        ...bed,
        crash,
        mel('fiddle', abyssB, { vol: 0.19, rev: 0.5 }),
        pad('choir', { vol: 0.15 }),
        pad('organ', { vol: 0.05, oct: 3 }),
      ],
    },
    A3: {
      chords: chordsA,
      parts: [
        ...bed,
        mel('organ', abyssA, { vol: 0.12, rev: 0.5 }),
        mel('strings', abyssA, { vol: 0.12, up: -12 }),
        pad('choir', { vol: 0.08 }),
      ],
    },
    B2: {
      chords: chordsB,
      parts: [
        ...bed,
        crash,
        mel('brass', abyssB, { vol: 0.19, up: -12, rev: 0.4 }),
        mel('choir', abyssB, { vol: 0.14, rev: 0.6 }),
        pad('strings', { vol: 0.1, oct: 3 }),
      ],
    },
  },
};
