// Close-range weapons. Each gets: W (numbers), dmg, reach, ang, target, extra (Multi-Slash level), col, opts.
import { audio } from '../audio.js';
import { burst, puff, slashFX, thrustFX, slamFX, ringFX } from '../fx.js';
import { rand, angTo } from '../core/util.js';
import { S, P, later } from '../core/state.js';
import { nearest, hitCone, hitCircle, hitLine } from '../combat/damage.js';
import { fireWind } from '../combat/shots.js';
import { drain } from './player.js';
import { sfx } from '../ui/sound.js';

const GOLD = 0xffc04d;
const WEAKER = 0.8; // extra strikes from Multi-Slash
const strength = i => (i ? WEAKER : 1);
// where the extra swings go: behind, then to the sides
const AROUND = [0, Math.PI, 0.8, -0.8, Math.PI / 2, -Math.PI / 2];
// thrusts fan out left and right
const fan = (i, step) => (i ? (i % 2 ? 1 : -1) * step * Math.ceil(i / 2) : 0);

function sword({ W, dmg, reach, ang, extra, col, opts }) {
  const range = W.range * reach;
  for (let i = 0; i <= extra; i++) {
    const a = ang + AROUND[i % AROUND.length];
    later(i * 0.1, () => {
      hitCone(P.x, P.z, a, range, W.arc, dmg * strength(i), W.kb, opts);
      slashFX(P.x, P.z, a, range, W.arc + 0.5, i ? GOLD : col, 1.05 + i * 0.12, i % 2 ? 1 : -1, i % 2 ? 0.12 : -0.08, P);
      if (i) sfx('swingSword', undefined, 0, { rate: 1.1 + i * 0.05, vol: 0.75 });
    });
  }
  sfx('swingSword');
}

function hammer({ W, dmg, reach, ang, extra, lvl, col, opts }) {
  const slam = i => {
    const d = 1.5 + i * 1.6;
    const x = P.x + Math.sin(ang) * d;
    const z = P.z + Math.cos(ang) * d;
    const r = W.range * reach * (1 + i * 0.12);
    hitCircle(x, z, r, dmg * (i ? 0.75 : 1), W.kb, { ...opts, stun: 0.7 });
    slamFX(x, z, r, i ? GOLD : lvl < 3 ? 0xffe2b0 : col);
    burst(x, 0.2, z, [0xc9b48a, 0xa58a5c, 0x8a7a5c], 14, 7, 0.22, 0.6, 5);
    S.shake = Math.max(S.shake, 0.28);
    sfx('slam', x, z);
    audio.dip(0.75, 0.05);
  };
  for (let i = 0; i <= extra; i++) later(0.17 + i * 0.17, () => slam(i));
  sfx('swingHammer');
}

function daggers({ W, dmg, reach, ang, target, extra, col, opts }) {
  const used = new Set([target]);
  const range = W.range * reach;
  const stab = a => {
    hitCone(P.x, P.z, a, range, W.arc, dmg, W.kb, opts);
    slashFX(P.x, P.z, a, range, W.arc + 0.35, col, 1.1, P.animAlt ? 1 : -1, P.animAlt ? 0.4 : -0.4, P);
  };
  stab(ang);
  for (let i = 1; i <= extra; i++) {
    const t = nearest(P.x, P.z, W.aim + 1, used);
    if (t) used.add(t);
    const a = t ? angTo(t.x - P.x, t.z - P.z) : ang + rand(-1, 1);
    later(i * 0.06, () => stab(a));
  }
  sfx('swingDagger');
}

function spear({ W, dmg, reach, ang, extra, lvl, opts }) {
  const len = W.range * reach;
  for (let i = 0; i <= extra; i++) {
    const a = ang + fan(i, 0.32);
    later(i * 0.08, () => {
      hitLine(a, len, W.width, dmg * strength(i), W.kb, opts);
      thrustFX(P.x, P.z, a, len, i || lvl >= 6 ? GOLD : 0x7fcfff);
      puff('spark', P.x + Math.sin(a) * len, 1, P.z + Math.cos(a) * len, 0x9fd8ff, 7, 4, 0.12, 0.3, 1, 2);
    });
  }
  sfx('swingSpear');
}

function axe({ W, dmg, reach, ang, extra, col, opts }) {
  const spin = i => {
    const r = W.range * reach * (1 + i * 0.14);
    hitCircle(P.x, P.z, r, dmg * strength(i), W.kb, opts);
    for (const half of [0, Math.PI])
      slashFX(P.x, P.z, ang + half + i * 0.9, r, Math.PI + 0.4, i ? GOLD : col, 0.95 + i * 0.12, 1, 0, P);
    puff('smoke', P.x, 0.2, P.z, 0xc8b48a, 5, 3.5, 0.7, 0.45, 0.5, 0, 0.8);
    if (i) sfx('swingAxe', undefined, 0, { rate: 1.1, vol: 0.8 });
  };
  for (let i = 0; i <= extra; i++) later(0.08 + i * 0.16, () => spin(i));
  sfx('swingAxe');
}

function scythe({ W, dmg, reach, ang, extra, opts }) {
  const range = W.range * reach;
  for (let i = 0; i <= extra; i++) {
    const a = ang + AROUND[i % AROUND.length] * 0.9;
    later(0.06 + i * 0.13, () => {
      const cut = hitCone(P.x, P.z, a, range, W.arc, dmg * strength(i), W.kb, { ...opts, pcol: [0xc07bff, 0xff8ad0] });
      if (cut) drain(Math.min(3, cut * 0.5));
      slashFX(P.x, P.z, a, range, W.arc + 0.5, i ? 0xff8ad0 : 0xb884ff, 0.9 + i * 0.12, i % 2 ? 1 : -1, 0.05, P);
    });
  }
  sfx('swingScythe');
}

function katana({ W, dmg, reach, ang, extra, col, opts }) {
  const range = W.range * reach;
  const third = P.swings % 3 === 0;
  for (let i = 0; i <= extra; i++) {
    const a = ang + fan(i, 0.5);
    later(i * 0.07, () => {
      hitCone(P.x, P.z, a, range, W.arc, dmg * strength(i), W.kb, opts);
      slashFX(
        P.x,
        P.z,
        a,
        range,
        W.arc + 0.3,
        i ? 0xa8f0d0 : col,
        1.1,
        (P.swings + i) % 2 ? 1 : -1,
        (P.swings + i) % 2 ? 0.55 : -0.55,
        P,
      );
      if (third) fireWind(a, dmg * 1.5 * strength(i), reach, opts);
    });
  }
  if (third) ringFX(P.x, P.z, 2, 0xb8ffe4, 0.3);
  sfx('swingKatana', undefined, 0, { rate: third ? 0.85 : 1, vol: third ? 1.4 : 1 }); // the third cut is a big one
}

export const MELEE = { sword, hammer, daggers, spear, axe, scythe, katana };
