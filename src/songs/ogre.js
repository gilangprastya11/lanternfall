// The Ogre Chieftain: war drums and brass.
// `rage` is the second half of the fight: the song jumps to those sections, a step higher and faster.
import { mel, arp, pad, drum, crash } from './parts.js';

const ogreA =
  'D4:3 A4:3 Ab4:2 | G4:3 F4:3 D4:2 | Eb4:3 Bb4:3 G4:2 | A4:6 F4:2 | D5:3 Bb4:3 F4:2 | G4:3 Bb4:3 D5:2 | Eb5:4 D5:2 Bb4:2 | C#5:4 E5:2 A4:2';
const ogreB =
  'A4 D5 E5 F5:3 E5 D5 | F5:3 D5:3 Bb4:2 | E5:3 G5:3 C5:2 | E5:4 C#5:4 | A5 F5 D5 A5:3 G5 F5 | Bb5:3 F5:3 D5:2 | C6:3 G5:3 E5:2 | A5:8';
const ogreChordsA = 'Dm Dm Eb Dm Bb Gm Eb A';
const ogreChordsB = 'Dm Bb C A Dm Bb C A';
const ogreHigh = arp('spic', '3.4.5.4.3.4.5.4.', { vol: 0.13, oct: 4, layer: 'high', pan: 0.3 });
const ogreBed = [
  arp('spic', '0010002000100120', { vol: 0.25, oct: 3, rev: 0.2 }),
  arp('bass', '0.00..0.0.00..2.', { vol: 0.42, oct: 2 }),
  drum('taiko', ['X..x..X...x.X...', 'X..x..X.x.x.X.xx'], { vol: 0.48, layer: 'base', rev: 0.25 }),
  drum('snare', ['....X..o....X.oo', '....X..o.oo.X.xx'], { vol: 0.22 }),
  drum('tom', ['..x...x...x...x.', '..x...x.xxx.xxxx'], { vol: 0.16, pan: -0.25 }),
  drum('tamb', ['x.x.x.x.x.x.x.x.'], { vol: 0.07, pan: 0.35, layer: 'high' }),
  crash,
];
const ogreRage = [
  drum('kick', ['X.xxX.xxX.xxX.xx'], { vol: 0.3, rev: 0.04 }),
  arp('chug', '0.000.000.000.20', { vol: 0.16, oct: 2, rev: 0.06, pan: -0.3 }),
];
export const ogre = {
  bpm: 152,
  beats: 4,
  key: 2,
  order: 'I A B A2 B2',
  rage: 'RB RA RB B2',
  sections: {
    I: { chords: 'Dm Dm Eb A', parts: ogreBed },
    A: {
      chords: ogreChordsA,
      parts: [...ogreBed, mel('brass', ogreA, { vol: 0.24, rev: 0.3 }), pad('choir', { vol: 0.06, layer: 'high' })],
    },
    B: {
      chords: ogreChordsB,
      parts: [
        ...ogreBed,
        ogreHigh,
        mel('fiddle', ogreB, { vol: 0.2, pan: 0.15 }),
        pad('choir', { vol: 0.13 }),
        pad('strings', { vol: 0.07 }),
      ],
    },
    A2: {
      chords: ogreChordsA,
      parts: [
        ...ogreBed,
        ogreHigh,
        mel('brass', ogreA, { vol: 0.22, rev: 0.3 }),
        mel('brass', ogreA, { vol: 0.12, up: 12, pan: 0.3, rev: 0.3 }),
        pad('strings', { vol: 0.08 }),
      ],
    },
    B2: {
      chords: ogreChordsB,
      parts: [
        ...ogreBed,
        ogreHigh,
        mel('brass', ogreB, { vol: 0.18, up: -12, rev: 0.3 }),
        mel('fiddle', ogreB, { vol: 0.17, pan: 0.2 }),
        mel('flute', ogreB, { vol: 0.13, pan: -0.2 }),
        pad('choir', { vol: 0.15 }),
      ],
    },
    RA: {
      chords: ogreChordsA,
      parts: [
        ...ogreBed,
        ...ogreRage,
        ogreHigh,
        mel('brass', ogreA, { vol: 0.25, rev: 0.3 }),
        mel('fiddle', ogreA, { vol: 0.14, up: 12, pan: 0.2 }),
        pad('choir', { vol: 0.15 }),
      ],
    },
    RB: {
      chords: ogreChordsB,
      parts: [
        ...ogreBed,
        ...ogreRage,
        ogreHigh,
        mel('brass', ogreB, { vol: 0.2, up: -12, rev: 0.3 }),
        mel('fiddle', ogreB, { vol: 0.2, pan: 0.2 }),
        pad('choir', { vol: 0.18 }),
      ],
    },
  },
};
