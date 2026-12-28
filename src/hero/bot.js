// Autopilot used by the tests: plays roughly like a careful person.
import { S, P, G } from '../core/state.js';
import { arena } from '../core/arena.js';
import { inside, wayOut } from '../combat/areas.js';
import { wStats } from '../core/stats.js';
import { nearest } from '../combat/damage.js';
import { ffDirFrom, clearLine } from '../enemies/path.js';
import { isUpgrade } from '../loot/gear.js';
import { useLantern } from './lantern.js';
import { castCircle } from './circle.js';
import { tryDash } from './player.js';
import { drink } from './flask.js';

const isGear = pk => pk.kind === 'weapon' || pk.kind === 'armor';
const toward = (x, z) => {
  const dx = x - P.x;
  const dz = z - P.z;
  const d = Math.hypot(dx, dz) || 1;
  return [dx / d, dz / d, d];
};
const crowdWithin = r => G.enemies.filter(e => !e.dying && Math.hypot(e.x - P.x, e.z - P.z) < r + e.r).length;

// like a person it needs a moment to notice a warning, and misses some altogether
const NOTICE = 0.22;
const MISSES = 0.15;
function seen() {
  return G.teles.filter(t => {
    t.missed ??= Math.random() < MISSES;
    return !t.missed && !t.shape.calm && t.t > NOTICE;
  });
}
const aboutToHit = () => seen().some(t => t.dur - t.t < 0.22 && inside(t.shape, P.x, P.z, 0.3));

// away from everything close, and away from the edge
function fear(go) {
  for (const e of G.enemies) {
    if (e.dying) continue;
    const dx = P.x - e.x;
    const dz = P.z - e.z;
    const d2 = dx * dx + dz * dz + 0.1;
    if (d2 > 64) continue;
    const k = e.def.body ? 1 : 0.6; // most are safe to touch
    go[0] += (dx / d2) * k;
    go[1] += (dz / d2) * k;
  }
  for (const t of seen()) {
    if (!inside(t.shape, P.x, P.z, 0.9)) continue;
    const [x, z] = wayOut(t.shape, P.x, P.z);
    go[0] += x * 2.5;
    go[1] += z * 2.5;
  }
  for (const z of G.zones) {
    const [dx, dz] = [P.x - z.x, P.z - z.z];
    const d = Math.hypot(dx, dz) || 1;
    if (!z.hurts || d > z.r + 0.8) continue;
    go[0] += (dx / d) * 1.6;
    go[1] += (dz / d) * 1.6;
  }
  const r = Math.max(1, Math.hypot(P.x, P.z));
  const k = (r / arena.r) ** 3 * 0.9;
  go[0] -= (P.x / r) * k;
  go[1] -= (P.z / r) * k;
}
function hunt(go) {
  const t = nearest(P.x, P.z, 160);
  if (!t || crowdWithin(3) >= 4) return;
  const { W, reach } = wStats();
  const [x, z, d] = toward(t.x, t.z);
  if (d < W.aim * reach * 0.7) return;
  const f = clearLine(P.x, P.z, t.x, t.z, 0.5) ? [x, z] : ffDirFrom(t.x, t.z) || [x, z];
  go[0] = go[0] * 0.3 + f[0];
  go[1] = go[1] * 0.3 + f[1];
}
function collectThings(go) {
  const wanted = G.pickups.find(pk =>
    pk.kind === 'cell' ? Math.hypot(pk.x - P.x, pk.z - P.z) < 9 : !isGear(pk) || isUpgrade(pk),
  );
  const goal = wanted || (crowdWithin(9) < 3 && G.chests.find(c => !c.done && !c.cursed));
  if (!goal) return;
  const [x, z, d] = toward(goal.x, goal.z);
  const pull = !wanted && d < 1.6 ? 0 : d < 12 ? 0.8 : 0.3;
  go[0] += x * pull;
  go[1] += z * pull;
}

/** Where the autopilot wants to walk. Also presses the buttons. */
export function botDir() {
  const go = [Math.cos(S.time * 0.7) * 0.1, Math.sin(S.time * 0.7) * 0.1];
  fear(go);
  hunt(go);
  collectThings(go);
  const l = Math.hypot(...go) || 1;
  return [go[0] / l, go[1] / l];
}
/** Once per step while the autopilot plays. */
export function botActs() {
  const crowd = crowdWithin(3);
  if (P.sips > 0 && P.hp < P.maxHp * 0.4) drink();
  if (P.charge >= 1 && (crowdWithin(10) > 6 || S.boss)) useLantern();
  if (P.circleT <= 0 && crowdWithin(7) >= 4) castCircle();
  if (aboutToHit() || crowd >= 6 || (P.hp < P.maxHp * 0.4 && crowd >= 3)) tryDash();
}
