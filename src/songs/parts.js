// Shorthands for writing a song. Layers: base always plays, lead is the tune, perc and high join as the fight heats up.
// Notes are "NAME:eighths" (one eighth when left out, "-" rests), bars are split by "|".
// Patterns run in sixteenths: digits pick chord notes, X x o are loud to soft hits, a dot is silence.
export const mel = (i, notes, o = {}) => ({ i, notes, layer: 'lead', vol: 0.3, ...o });
export const arp = (i, pat, o = {}) => ({ i, pat, layer: 'base', vol: 0.2, oct: 4, ...o });
export const pad = (i, o = {}) => ({ i, pad: true, layer: 'base', vol: 0.1, oct: 4, rev: 0.5, ...o });
export const drum = (i, hits, o = {}) => ({ i, hits, layer: 'perc', vol: 0.3, rev: 0.12, ...o });
/** A cymbal on the first beat of every eight bars. */
export const crash = drum('crash', ['X...............', '', '', '', '', '', '', ''], { vol: 0.1, rev: 0.3 });
