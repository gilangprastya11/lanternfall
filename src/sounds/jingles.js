// Short tunes for good and bad news. They always fit the chord the band is playing.
// play(instrument, note, seconds from now, length, loudness)
const LANTERN = [
  [57, 0, 1],
  [62, 1, 1],
  [64, 2, 1],
  [66, 3, 3],
  [64, 6, 1],
  [66, 7, 1],
  [69, 8, 5],
]; // the lantern tune: note, beat, beats

// one after the other
const run = (play, name, notes, gap, v, long = 1) =>
  notes.forEach((m, j) => play(name, m, j * gap, long, v * (0.8 + (0.2 * j) / notes.length)));

const TUNES = {
  skill(play, n) {
    run(play, 'bell', [3, 4, 5, 6].map(n), 0.065, 0.3);
    run(play, 'harp', [0, 3].map(n), 0.13, 0.25);
  },
  levelup(play, n) {
    run(play, 'bell', [3, 4, 5, 6, 7, 9].map(n), 0.055, 0.32);
    run(play, 'brass', [0, 1, 2].map(n), 0, 0.09, 0.5);
  },
  boon(play, n) {
    run(play, 'harp', [0, 1, 2, 3, 4, 5].map(n), 0.05, 0.28, 1.6);
  },
  pick(play, n) {
    run(play, 'bell', [3, 5, 6].map(n), 0.05, 0.26);
    run(play, 'harp', [0, 2, 3].map(n), 0.02, 0.24, 1.6);
  },
  clear(play, n) {
    run(play, 'harp', [0, 1, 2, 3, 4, 5, 6, 7].map(n), 0.06, 0.32, 1.8);
    run(play, 'brass', [0, 2, 3].map(n), 0, 0.13, 0.9);
    play('crash', 0, 0, 0, 0.12);
  },
  wave(play, n, root, third) {
    [0, 0.16, 0.32, 0.4].forEach((d, i) => play(i > 1 ? 'taiko' : 'tom', 0, d, 0, 0.34 + i * 0.05));
    const horns = [[-5, 0, 0.15], [0, 0.16, 0.15], [2, 0.32, 0.15], [third, 0.48, 1.1]]; // prettier-ignore
    for (const [k, d, long] of horns) {
      play('brass', root + k, d, long, 0.2);
      play('brass', root + k - 12, d, long, 0.14);
    }
  },
  boss(play) {
    [0, 0.42, 0.84, 1.05, 1.26].forEach((d, i) => play('taiko', 0, d, 0, 0.5 + i * 0.06));
    for (const m of [38, 45, 50, 51]) play('brass', m, 0, 1.6, 0.16);
    play('riser', 0, 0, 0, 0.16);
  },
  // a fanfare
  win(play) {
    const Q = 0.21;
    for (const [m, beat, beats] of LANTERN) {
      play('brass', m, beat * Q, beats * Q * 0.95, 0.24);
      play('brass', m - 12, beat * Q, beats * Q * 0.95, 0.15);
      play('bell', m + 12, beat * Q, 1.2, 0.14);
    }
    for (const m of [50, 54, 57]) play('brass', m, 3 * Q, 4 * Q, 0.11);
    for (const m of [50, 57, 62, 66]) play('brass', m, 8 * Q, 6 * Q, 0.11);
    for (const b of [0, 1, 2, 3, 8]) play('taiko', 0, b * Q, 0, b > 2 ? 0.55 : 0.36);
    for (const b of [3, 8]) play('crash', 0, b * Q, 0, 0.2);
    [62, 66, 69, 74, 78, 81, 86].forEach((m, j) => play('harp', m, 8 * Q + j * 0.07, 2, 0.26));
  },
  lose(play) {
    const tune = [[69, 0, 0.4], [65, 0.42, 0.4], [62, 0.84, 0.4], [61, 1.3, 1.6]]; // prettier-ignore
    for (const [m, d, long] of tune) {
      play('fiddle', m, d, long, 0.22);
      play('strings', m - 12, d, long, 0.14);
    }
    for (const m of [50, 57, 65]) play('strings', m, 1.3, 1.8, 0.12);
    play('taiko', 0, 1.3, 0, 0.5);
  },
};

export function playTune(kind, chord, play) {
  const root = 60 + chord.root - (chord.root > 7 ? 12 : 0);
  const note = k => root + chord.iv[k % 3] + 12 * Math.floor(k / 3); // the k-th note of the chord, going up
  TUNES[kind](play, note, root, chord.iv[1]);
}
