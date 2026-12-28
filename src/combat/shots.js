// The shots the hero, spells and pets can fire.
import { P, G } from '../core/state.js';
import { WEAPONS } from '../data/weapons.js';
import { chill } from './status.js';
import { makeProj } from './projectiles.js';

// from the hero's hands, in direction a
const fromHero = (kind, a, dist, speed, o) =>
  G.pproj.push(makeProj(kind, P.x + Math.sin(a) * dist, 1.25, P.z + Math.cos(a) * dist, a, speed, o));

export function fireArrow(a, dmg, pierce, col, opts) {
  fromHero('arrow', a, 0.6, WEAPONS.bow.speed, { dmg, pierce, life: 0.75, kb: WEAPONS.bow.kb, col, opts });
}
export function fireHeavyBolt(a, dmg, col, reach, opts) {
  const W = WEAPONS.crossbow;
  fromHero('heavy', a, 0.8, W.speed, { dmg, pierce: 99, life: 0.6 * reach, r: 0.5, kb: W.kb, col, opts });
}
export function fireBolt(a, dmg, aoe, opts) {
  fromHero('bolt', a, 0.8, WEAPONS.staff.speed, {
    dmg,
    aoe,
    life: 1,
    r: 0.4,
    kb: WEAPONS.staff.kb,
    opts: { ...opts, col: 'fire' },
  });
}
export function throwChakram(a, dmg, reach, opts) {
  fromHero('chakram', a, 0.7, WEAPONS.chakram.speed, {
    dmg,
    pierce: 99,
    life: 3,
    back: 0.48 * reach,
    r: 0.65,
    kb: WEAPONS.chakram.kb,
    opts,
  });
}
export function fireWind(a, dmg, reach, opts) {
  fromHero('wind', a, 1, WEAPONS.katana.speed, {
    dmg,
    pierce: 99,
    life: 0.5 * reach,
    r: 0.9,
    kb: 4,
    opts: { ...opts, pcol: [0xb8ffe4, 0xffffff] },
  });
}
/** An ice shard that turns towards enemies and slows them. */
export function fireShard(x, y, z, a, dmg, opts) {
  const onHit = e => chill(e, 0.4, 2);
  G.pproj.push(
    makeProj('shard', x, y, z, a, WEAPONS.wand.speed, {
      dmg,
      life: 1.1,
      r: 0.35,
      kb: 1,
      turn: 5,
      opts: { ...opts, col: 'ice', onHit },
    }),
  );
}
/** A ghost sword that hunts enemies down. */
export function fireSpirit(x, z, a, dmg, pierce) {
  G.pproj.push(
    makeProj('spirit', x, 1.4, z, a, 17, {
      dmg,
      pierce,
      life: 1.7,
      r: 0.5,
      kb: 2,
      turn: 8,
      opts: { col: 'zap', pcol: [0xb8c8ff, 0xffffff] },
    }),
  );
}
/** A pet's or spell's fireball. */
export function fireBall(x, y, z, a, dmg, aoe) {
  G.pproj.push(makeProj('fire', x, y, z, a, 15, { dmg, aoe, life: 1.1, r: 0.35, kb: 3, opts: { col: 'fire' } }));
}
