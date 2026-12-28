// The score. One four-note lantern tune (A D E F#) runs through every song: a lullaby on the title,
// a village dance by day, a minor-key chase at dusk. The songs for the later waves and the bosses are in songs/.
// Notes are "NAME:eighths" (one eighth when left out, "-" rests). Patterns: digits pick chord notes, X x o are loud to soft hits.
import { mel, arp, pad, drum } from './songs/parts.js';
import { mist, storm, ember } from './songs/late-waves.js';
import { ogre, golem, lich, dragon, king, abyss } from './songs/bosses.js';

const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const midi = s => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(s); return NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1); };
export function chord(s) { const m = /^([A-G])([#b]?)(m|dim|sus)?$/.exec(s), r = (NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? 11 : 0)) % 12; return { root: r, iv: { m: [0, 3, 7], dim: [0, 3, 6], sus: [0, 5, 7] }[m[3]] || [0, 4, 7] }; }

/* title: 3/4 lullaby ------------------------------------------------------- */
const tA = 'A4:2 D5:2 E5:2 | F#5:4 E5 D5 | B4:2 D5:2 G5:2 | E5:6 | F#5:2 G5:2 A5:2 | A5:3 F#5 C#5:2 | D5:2 E5 D5 B4:2 | C#5:4 A4:2';
const tA2 = 'A4:2 D5:2 E5:2 | F#5:4 E5 D5 | B4:2 D5:2 G5:2 | E5:4 F#5 G5 | A5:4 F#5:2 | B5:3 A5 G5:2 | F#5:2 E5:2 C#5:2 | D5:6';
const tB = 'B5:4 A5:2 | F#5:4 D5:2 | G5:2 F#5:2 E5:2 | F#5:4 B4:2 | D5:2 E5:2 G5:2 | F#5:2 A5:4 | G5:2 E5:2 B4:2 | C#5:2 E5:4';
const cA = 'D Bm G A Bm F#m G A', cA2 = 'D Bm G A D G A D', cB = 'G D Em Bm G D Em A';
const harpT = arp('harp', '0.2.3.4.3.2.', { vol: 0.3, pan: -0.25, rev: 0.45 }), bassT = arp('harp', '0...........', { vol: 0.34, oct: 2, rev: 0.3 });
const title = {
  bpm: 92, beats: 3, key: 2, order: 'I A A2 B C', sections: {
    I: { chords: 'D G D A', parts: [harpT, bassT, mel('bell', '- | - | A5:2 D6:2 E6:2 | C#6:6', { vol: 0.12, rev: 0.6 })] },
    A: { chords: cA, parts: [harpT, bassT, pad('strings', { vol: 0.07 }), mel('flute', tA, { rev: 0.45 })] },
    A2: { chords: cA2, parts: [harpT, bassT, pad('strings', { vol: 0.09 }), mel('flute', tA2, { rev: 0.45 }), mel('bell', tA2, { vol: 0.09, up: 12, rev: 0.6, pan: 0.3 })] },
    B: { chords: cB, parts: [harpT, bassT, pad('strings', { vol: 0.1 }), pad('choir', { vol: 0.05, oct: 4 }), mel('fiddle', tB, { vol: 0.2, rev: 0.45, pan: 0.15 })] },
    C: { chords: cA2, parts: [harpT, bassT, pad('strings', { vol: 0.1 }), mel('bell', tA2, { vol: 0.2, up: 12, rev: 0.6 }), mel('harp', tA2, { vol: 0.24, pan: 0.2 })] },
  },
};
const dawn = { ...title, bpm: 104, order: 'A2 B C A', sections: Object.fromEntries(Object.entries(title.sections).map(([k, s]) => [k, { ...s, parts: [...s.parts, drum('tamb', ['....x...x...'], { vol: 0.07, layer: 'base' }), drum('doum', ['x.......o...'], { vol: 0.2, layer: 'base' })] }])) };
const defeat = { ...title, bpm: 66, order: 'S', sections: { S: { chords: 'Bm G D A Bm Em G A', parts: [arp('harp', '0.2.3.4.3.2.', { vol: 0.26, rev: 0.5 }), bassT, pad('strings', { vol: 0.08 }), mel('flute', 'F#5:4 E5:2 | D5:6 | A4:2 D5:2 E5:2 | C#5:6 | F#5:2 E5:2 D5:2 | B4:6 | D5:2 C#5:2 B4:2 | A4:6', { vol: 0.2, rev: 0.6 })] } } };

/* day: a village dance ----------------------------------------------------- */
const dA = 'A4 D5 E5 F#5:3 E5 D5 | F#5 A5 F#5 D5:3 B4 D5 | B4 D5 G5 B5:2 A5 G5 D5 | E5:3 C#5 A4:2 B4 C#5 | A4 D5 E5 F#5:3 E5 D5 | F#5 A5 B5 A5:2 F#5 D5 F#5 | G5 F#5 E5 D5 E5 F#5 E5 C#5 | D5:5 -:3';
const dB = 'G5:3 E5 C5:2 E5 G5 | D5:2 B4 D5 G5:3 F#5 | A5:3 F#5 D5:2 F#5 A5 | F#5:2 E5 F#5 D5:4 | G5:3 E5 C5:2 E5 G5 | B5:3 A5 G5:2 D5 G5 | E5 G5 B5 A5 G5 F#5 E5 G5 | A5:2 E5:2 C#5:2 A4 C#5';
const dC = 'D5:6 C#5 D5 | C#5:4 A4:4 | B4:6 D5 B4 | A4:8 | F#5:6 E5 D5 | C#5:6 E5:2 | G5:4 D5:4 | E5:6 A4 C#5';
const dcA = 'D Bm G A D Bm G D', dcB = 'C G D D C G Em A', dcC = 'Bm F#m G D Bm F#m G A';
const dLute = arp('lute', '0.23.2320.23.432', { vol: 0.2, pan: -0.3, oct: 4, rev: 0.18 }), dBass = arp('bass', '0.....0.2...0.2.', { vol: 0.42, oct: 2, rev: 0.05 });
const dDr = [drum('doum', ['X.....x...x.....', 'X.....x...x...o.'], { vol: 0.4, layer: 'base' }), drum('tek', ['....x..o....x.oo', '....x..o....xoxo'], { vol: 0.2, pan: 0.2 }), drum('shaker', ['x.oox.oox.oox.oo'], { vol: 0.12, pan: -0.35 }), drum('tamb', ['....x.......x...'], { vol: 0.12, pan: 0.35, layer: 'high' })];
const cr = drum('crash', ['X...............', '', '', '', '', '', '', ''], { vol: 0.1, rev: 0.3 });
const day = {
  bpm: 134, beats: 4, key: 2, order: 'A A2 B A3 C B2', sections: {
    A: { chords: dcA, parts: [dLute, dBass, ...dDr, mel('flute', dA)] },
    A2: { chords: dcA, parts: [dLute, dBass, ...dDr, mel('flute', dA), mel('fiddle', dA, { vol: 0.13, pan: 0.25, layer: 'high' }), pad('strings', { vol: 0.05 })] },
    B: { chords: dcB, parts: [dLute, dBass, ...dDr, cr, mel('fiddle', dB, { vol: 0.22, pan: 0.15 }), pad('strings', { vol: 0.06 })] },
    A3: { chords: dcA, parts: [dLute, dBass, ...dDr, mel('lute', dA, { vol: 0.3, pan: 0.1 }), mel('bell', dA, { vol: 0.09, up: 12, layer: 'high', rev: 0.4 })] },
    C: { chords: dcC, parts: [arp('harp', '0.2.3.4.5.4.3.2.', { vol: 0.26, pan: -0.25, rev: 0.35 }), dBass, dDr[0], dDr[2], mel('flute', dC, { rev: 0.4 }), pad('strings', { vol: 0.11 }), arp('marimba', '..3...4...3...5.', { vol: 0.16, pan: 0.35, layer: 'high', oct: 5 })] },
    B2: { chords: dcB, parts: [dLute, dBass, ...dDr, cr, mel('fiddle', dB, { vol: 0.2, pan: 0.2 }), mel('flute', dB, { vol: 0.24, pan: -0.1 }), pad('strings', { vol: 0.08 })] },
  },
};

/* dusk: the same tune, on the run ------------------------------------------- */
const kA = 'A4 D5 E5 F5:3 E5 D5 | F5:2 D5 Bb4:3 C5 D5 | C5 F5 G5 A5:3 G5 F5 | G5:3 E5 C5:4 | A5:2 F5 D5 E5 F5 G5 A5 | Bb5:3 A5 G5:2 D5 G5 | A5:2 G5 E5 C#5:2 E5 G5 | E5:3 C#5 A4:4';
const kB = 'D5:4 F5:2 Bb5:2 | G5:4 E5:4 | A5:6 G5 F5 | F5:2 E5:2 D5:4 | D5:4 F5:2 Bb5:2 | C6:3 Bb5 G5:4 | A5:4 C#6:2 A5:2 | A5:6 -:2';
const kcA = 'Dm Bb F C Dm Gm A A', kcB = 'Bb C Dm Dm Bb C A A';
const kSp = arp('spic', '0.000.000.000.20', { vol: 0.2, oct: 3, rev: 0.25, pan: -0.15 }), kBass = arp('bass', '0..0..0.0..0..2.', { vol: 0.42, oct: 2, rev: 0.05 }), kLute = arp('lute', '3.2.4.2.5.4.3.2.', { vol: 0.16, pan: 0.35, layer: 'high' });
const kDr = [drum('taiko', ['X.....x.....x...', 'X.....x...x.x...'], { vol: 0.4, layer: 'base' }), drum('tek', ['..x...x...x...x.', '..x...x.x.x.x.xx'], { vol: 0.16, pan: 0.25 }), drum('shaker', ['xoooxoooxoooxooo'], { vol: 0.1, pan: -0.35 }), drum('snare', ['....x.......x..o'], { vol: 0.14, layer: 'high' })];
const dusk = {
  bpm: 140, beats: 4, key: 2, order: 'A A2 B A3 B2', sections: {
    A: { chords: kcA, parts: [kSp, kBass, ...kDr, mel('fiddle', kA, { vol: 0.22 })] },
    A2: { chords: kcA, parts: [kSp, kBass, kLute, ...kDr, mel('fiddle', kA, { vol: 0.2 }), mel('flute', kA, { vol: 0.16, pan: -0.25 }), pad('strings', { vol: 0.07 })] },
    B: { chords: kcB, parts: [kSp, kBass, kLute, ...kDr, cr, mel('flute', kB, { vol: 0.28 }), pad('strings', { vol: 0.11 }), pad('choir', { vol: 0.05, layer: 'high' })] },
    A3: { chords: kcA, parts: [kSp, kBass, ...kDr, mel('marimba', kA, { vol: 0.3 }), mel('bell', kA, { vol: 0.12, up: 12, rev: 0.45 }), pad('strings', { vol: 0.06 })] },
    B2: { chords: kcB, parts: [kSp, kBass, kLute, ...kDr, cr, mel('fiddle', kB, { vol: 0.24 }), mel('brass', kB, { vol: 0.1, up: -12, layer: 'high', rev: 0.3 }), pad('choir', { vol: 0.09 })] },
  },
};

/* night: moonlight and things in the trees ---------------------------------- */
const nA = 'E5:3 B4 E5:2 G5:2 | F#5:3 E5 C5:4 | A4 C5 E5 A5:3 G5 E5 | F#5:4 D#5:4 | B5:3 G5 E5:2 G5 B5 | D6:3 B5 G5:4 | C6:2 A5 E5 C5:2 E5 A5 | B5:4 F#5:2 D#5:2';
const nB = 'E5:6 D5 C5 | B4:8 | C5:3 E5:3 G5:2 | D5:8 | E5:4 A5:4 | G5:6 F#5 E5 | F5:4 A5:4 | F#5:4 B5:4';
const ncA = 'Em C Am B Em G Am B', ncB = 'Am Em C G Am Em F B';
const nMar = arp('marimba', '0.3.2.3.0.3.4.3.', { vol: 0.24, oct: 4, pan: -0.3, rev: 0.3 }), nBass = arp('bass', '0.......0..0..2.', { vol: 0.42, oct: 2 }), nSp = arp('spic', '0...0.0...0.0.0.', { vol: 0.2, oct: 3, layer: 'high', rev: 0.25 });
const nDr = [drum('taiko', ['X.......x.....o.', 'X.......x..x..x.'], { vol: 0.42, layer: 'base', rev: 0.25 }), drum('tom', ['......x.......xx', '......x...x.x.x.'], { vol: 0.2, pan: 0.25 }), drum('shaker', ['x.o.x.o.x.o.x.oo'], { vol: 0.11, pan: -0.35 }), drum('tek', ['....x.......x..x'], { vol: 0.17, layer: 'high' })];
const night = {
  bpm: 126, beats: 4, key: 4, order: 'A A2 B A3 B2', sections: {
    A: { chords: ncA, parts: [nMar, nBass, nSp, ...nDr, mel('bell', nA, { vol: 0.26, rev: 0.5 }), pad('strings', { vol: 0.06, oct: 3 })] },
    A2: { chords: ncA, parts: [nMar, nBass, nSp, ...nDr, mel('bell', nA, { vol: 0.2, up: 12, rev: 0.5 }), mel('flute', nA, { vol: 0.22, rev: 0.4 }), pad('strings', { vol: 0.08, oct: 3 })] },
    B: { chords: ncB, parts: [nMar, nBass, nSp, ...nDr, cr, mel('fiddle', nB, { vol: 0.2, rev: 0.4 }), pad('choir', { vol: 0.12 }), pad('strings', { vol: 0.08, oct: 3 })] },
    A3: { chords: ncA, parts: [nMar, nBass, nSp, ...nDr, mel('harp', nA, { vol: 0.36, rev: 0.45 }), pad('choir', { vol: 0.07 })] },
    B2: { chords: ncB, parts: [nMar, nBass, nSp, ...nDr, cr, mel('flute', nB, { vol: 0.26, rev: 0.4 }), mel('fiddle', nB, { vol: 0.12, up: -12, layer: 'high' }), pad('choir', { vol: 0.13 })] },
  },
};

export const SONGS = { title, dawn, defeat, day, dusk, night, mist, storm, ember, ogre, golem, lich, dragon, king, abyss };

/* turn a song into bars of timed notes (times in sixteenths) ----------------- */
const VEL = { X: 1, x: 0.72, o: 0.42 };
export function compile(song) {
  return { bars: barsOf(song, song.order), rage: song.rage && barsOf(song, song.rage), spb: song.beats * 4, bpm: song.bpm, key: (song.key + (song.shift || 0)) % 12 };
}
function barsOf(song, order) {
  const spb = song.beats * 4, bars = [];
  for (const name of order.split(' ')) {
    const sec = song.sections[name], chords = sec.chords.split(' ').map(chord), first = bars.length;
    chords.forEach(c => bars.push({ sec: name, chord: c, ev: [] }));
    sec.parts.forEach(p => {
      const sh = song.shift || 0;
      if (p.notes) p.notes.split('|').forEach((bar, b) => {
        let t = 0;
        for (const tok of bar.trim().split(/\s+/)) { const [n, d] = tok.split(':'), len = (d ? +d : 1) * 2; if (n !== '-') bars[first + b].ev.push({ p, t, d: len * 0.94, m: midi(n) + (p.up || 0) + sh, v: t % 8 === 0 ? 1 : 0.86 }); t += len; }
        if (t > spb || (t !== spb && bar.trim() !== '-')) throw new Error(`bar ${b + 1} of ${name} (${p.i}) is ${t / 2} eighths long`);
      });
      else if (p.pat) chords.forEach((c, b) => {
        for (let t = 0; t < p.pat.length; t++) {
          if (p.pat[t] === '.') continue;
          let e = t + 1; while (e < p.pat.length && p.pat[e] === '.') e++;
          const k = +p.pat[t], m = 12 * (p.oct + 1) + c.root - (c.root > 7 ? 12 : 0) + c.iv[k % 3] + 12 * Math.floor(k / 3);
          bars[first + b].ev.push({ p, t, d: Math.max(1.8, e - t), m: m + sh, v: t === 0 ? 1 : t % 4 === 0 ? 0.88 : 0.72 });
        }
      });
      else if (p.pad) chords.forEach((c, b) => {
        if (b && chords[b - 1].root === c.root && chords[b - 1].iv[1] === c.iv[1] && b % 2) return; // hold repeated chords
        const hold = chords[b + 1] && chords[b + 1].root === c.root && chords[b + 1].iv[1] === c.iv[1] && b % 2 === 0 ? 2 : 1;
        c.iv.forEach((iv, j) => { let m = 12 * p.oct + c.root + iv; while (m < 12 * p.oct + 7) m += 12; while (m > 12 * p.oct + 18) m -= 12; bars[first + b].ev.push({ p, t: 0, d: spb * hold, m: m + sh, v: j ? 0.85 : 1, sp: (j - 1) * 0.5 }); });
      });
      else chords.forEach((c, b) => { const h = p.hits[b % p.hits.length]; for (let t = 0; t < h.length; t++) if (VEL[h[t]]) bars[first + b].ev.push({ p, t, d: 0, m: 0, v: VEL[h[t]] }); });
    });
  }
  return bars;
}
