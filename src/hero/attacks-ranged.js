// Weapons that shoot or throw. Same arguments as the melee ones.
import { angTo } from '../core/util.js';
import { P, later } from '../core/state.js';
import { nearest } from '../combat/damage.js';
import { fireArrow, fireBolt, fireHeavyBolt, fireShard, throwChakram } from '../combat/shots.js';
import { sfx } from '../ui/sound.js';

// n shots spread evenly around the aim
const spread = (n, step) => Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * step);

// one direction per shot, each at a different enemy when there are enough
function aims({ W, ang, target, extra }, gap) {
  const used = new Set();
  return Array.from({ length: extra + 1 }, (_, i) => {
    const t = i === 0 ? target : nearest(P.x, P.z, W.aim, used);
    if (t) used.add(t);
    return t ? angTo(t.x - P.x, t.z - P.z) : ang + (i % 2 ? 1 : -1) * gap * Math.ceil(i / 2);
  });
}

function bow({ dmg, ang, extra, lvl, col, opts }) {
  for (const a of spread(1 + extra, 0.13)) fireArrow(ang + a, dmg, 1 + Math.floor(lvl / 3), col, opts);
  sfx('bow');
}
function crossbow({ dmg, ang, extra, col, reach, opts }) {
  for (const a of spread(1 + extra, 0.17)) fireHeavyBolt(ang + a, dmg, col, reach, opts);
  sfx('crossbow');
}
function staff(w) {
  aims(w, 0.3).forEach((a, i) => later(i * 0.08, () => fireBolt(a, w.dmg, w.W.aoe * w.reach, w.opts)));
  sfx('castFire');
}
function wand(w) {
  aims(w, 0.35).forEach((a, i) => later(i * 0.06, () => fireShard(P.x, 1.3, P.z, a, w.dmg, w.opts)));
  sfx('castIce');
}
function chakram({ dmg, ang, extra, reach, opts }) {
  for (const a of spread(1 + extra, 0.38)) throwChakram(ang + a, dmg, reach, opts);
  sfx('chakram');
}

export const RANGED = { bow, crossbow, staff, wand, chakram };
