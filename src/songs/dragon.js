// The Ember Dragon: guitars, organ and double kick, playing the lantern tune in a minor key.
// `rage` is the second half of the fight: the song jumps to those sections, a step higher and faster.
import { mel, arp, pad, drum, crash } from './parts.js';

const dragonA =
  'A4 D5 E5 F5:3 E5 D5 | F5:2 A5:2 G5:2 F5 E5 | D5:3 F5:3 Bb5:2 | A5:6 G5 F5 | G5:3 Bb5:3 D6:2 | C6:3 A5:3 F5:2 | E5 F5 G5 A5:3 Bb5 G5 | A5:4 C#6:4';
const dragonB =
  'D5:3 Eb5:3 D5:2 | C5:3 Bb4:3 A4:2 | D5:3 F5:3 Ab5:2 | G5:2 F5:2 Eb5:4 | D5:3 Eb5:3 D5:2 | F5:3 G5:3 A5:2 | Bb5:3 A5:3 G5:2 | A5:8';
// the tune as the village knows it, for a moment, in the middle of the fire
const hope = 'A4:2 D5:2 E5:2 F#5:2 | F#5:6 E5 D5 | B4:4 D5:4 | A4:8 | G5:4 F#5:4 | E5:4 D5:4 | E5:4 G5:4 | C#5:8';
const dragonChordsA = 'Dm Dm Bb Am Gm F C A';
const dragonChordsB = 'Dm Am Dm Eb Dm F Gm A';
const hopeChords = 'D Bm G D G Em C A';
const guitars = pad('guitar', { vol: 0.055, oct: 3, layer: 'lead', rev: 0.12, pan: 0.3 });
const dragonBed = [
  arp('chug', '0.0000.00.0000.0', { vol: 0.19, oct: 2, rev: 0.06, pan: -0.3 }),
  arp('bass', '0.0000.00.0000.2', { vol: 0.42, oct: 2 }),
  arp('spic', '0.2.3.2.4.2.3.2.', { vol: 0.18, oct: 3, pan: 0.2, rev: 0.2 }),
  drum('kick', ['X.x...x.X.x...x.', 'X.x...x.X.xxx.xx'], { vol: 0.42, layer: 'base', rev: 0.04 }),
  drum('snare', ['....X.......X...', '....X.......X.xx'], { vol: 0.27, layer: 'base' }),
  drum('hat', ['x.x.x.x.x.x.x.x.'], { vol: 0.12, pan: 0.3 }),
  drum('taiko', ['X.......X.......', 'X.......X...x.x.'], { vol: 0.34, rev: 0.35, layer: 'high' }),
  crash,
];
const doubleKick = [
  drum('kick', ['x.xxxxxxx.xxxxxx'], { vol: 0.22, rev: 0.03 }),
  arp('spic', '3.5.4.5.6.5.4.5.', { vol: 0.13, oct: 4, layer: 'high', pan: -0.3 }),
];
export const dragon = {
  bpm: 164,
  beats: 4,
  key: 2,
  order: 'I A B A2 H B2',
  rage: 'RA RB RA H2 RA',
  sections: {
    I: { chords: 'Dm Eb Dm A', parts: [...dragonBed, guitars, pad('choir', { vol: 0.15 })] },
    A: {
      chords: dragonChordsA,
      parts: [...dragonBed, guitars, mel('brass', dragonA, { vol: 0.2, rev: 0.3 }), pad('choir', { vol: 0.1 })],
    },
    B: {
      chords: dragonChordsB,
      parts: [
        ...dragonBed,
        guitars,
        mel('brass', dragonB, { vol: 0.24, up: -12, rev: 0.3 }),
        mel('organ', dragonB, { vol: 0.1, rev: 0.4 }),
      ],
    },
    A2: {
      chords: dragonChordsA,
      parts: [
        ...dragonBed,
        guitars,
        mel('fiddle', dragonA, { vol: 0.21 }),
        mel('brass', dragonA, { vol: 0.15, up: -12, rev: 0.3 }),
        pad('choir', { vol: 0.15 }),
      ],
    },
    H: {
      chords: hopeChords,
      parts: [
        arp('harp', '0.2.3.4.5.4.3.2.', { vol: 0.26, rev: 0.5 }),
        arp('bass', '0.......0.......', { vol: 0.42, oct: 2 }),
        drum('taiko', ['X.......x.......'], { vol: 0.36, layer: 'base', rev: 0.4 }),
        mel('choir', hope, { vol: 0.19, rev: 0.6 }),
        mel('bell', hope, { vol: 0.12, up: 12, rev: 0.6 }),
        pad('strings', { vol: 0.12 }),
      ],
    },
    B2: {
      chords: dragonChordsB,
      parts: [
        ...dragonBed,
        guitars,
        mel('brass', dragonB, { vol: 0.2, rev: 0.3 }),
        mel('organ', dragonB, { vol: 0.12, up: -12, rev: 0.4 }),
        pad('choir', { vol: 0.17 }),
      ],
    },
    RA: {
      chords: dragonChordsA,
      parts: [
        ...dragonBed,
        ...doubleKick,
        guitars,
        mel('brass', dragonA, { vol: 0.22, rev: 0.3 }),
        mel('fiddle', dragonA, { vol: 0.18, pan: 0.2 }),
        mel('organ', dragonA, { vol: 0.1, up: -12 }),
        pad('choir', { vol: 0.2 }),
      ],
    },
    RB: {
      chords: dragonChordsB,
      parts: [
        ...dragonBed,
        ...doubleKick,
        guitars,
        mel('brass', dragonB, { vol: 0.24, up: -12, rev: 0.3 }),
        mel('organ', dragonB, { vol: 0.13, rev: 0.4 }),
        pad('choir', { vol: 0.2 }),
      ],
    },
    H2: {
      chords: hopeChords,
      parts: [
        ...dragonBed,
        guitars,
        mel('brass', hope, { vol: 0.24, rev: 0.4 }),
        mel('choir', hope, { vol: 0.17, rev: 0.5 }),
        mel('bell', hope, { vol: 0.13, up: 12, rev: 0.5 }),
        pad('strings', { vol: 0.12 }),
      ],
    },
  },
};
