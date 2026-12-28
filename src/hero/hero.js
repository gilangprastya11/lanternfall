// The hero on screen: the held weapon and every movement.
import { U } from '../gfx.js';
import { buildHero, weaponMesh } from '../models.js';
import { setO, puff } from '../fx.js';
import { clamp, lerp, easeOut } from '../core/util.js';
import { S, P } from '../core/state.js';
import { dress } from '../models/armor-worn.js';
import { flaskMesh } from '../models/items.js';
import { HOLD, SWING } from './poses.js';
import { stepSfx } from '../ui/sound.js';

export const hero = buildHero();
const flask = flaskMesh(false); // in the left hand while drinking
flask.scale.setScalar(0.62);
flask.rotation.x = -1.1; // the neck points at the mouth
flask.position.y = -0.12;
hero.handL.add(flask);

export function equipHeroWeapon() {
  hero.wpn.forEach(m => m.parent && m.parent.remove(m));
  hero.wpn = [];
  const { type, lvl } = P.weapon;
  if (type === 'bow') {
    const b = weaponMesh('bow', lvl);
    hero.handL.add(b);
    hero.wpn.push(b);
  } else if (type === 'daggers') {
    const a = weaponMesh('daggers', lvl),
      b = weaponMesh('daggers', lvl);
    hero.handR.add(a);
    hero.handL.add(b);
    hero.wpn.push(a, b);
  } else {
    const w = weaponMesh(type, lvl);
    hero.handR.add(w);
    hero.wpn.push(w);
  }
}

let worn = [];
/** Shows the armour that is being worn. */
export function wearArmor() {
  for (const m of worn) m.parent.remove(m);
  worn = dress(hero, P.gear);
  hero.scarf.visible = !P.gear.chest;
  hero.hair.visible = !P.gear.helm || P.gear.helm.set === 'arcane'; // the wizard hat sits on top of the hair
}

const fallen = () => S.phase === 'over' || S.phase === 'down';

export function animateHero(dt) {
  const h = hero,
    m = P.moveAmt,
    dash = P.dashT > 0 || P.leapT > 0,
    t = S.titleT,
    k = 1 - Math.exp(-22 * dt),
    kk = 1 - Math.exp(-9 * dt);
  h.root.position.set(P.x, P.lift, P.z);
  h.root.rotation.y = P.face;
  const ph0 = P.walkPh;
  P.walkPh += dt * (4 + 9 * m) * (m > 0.05 || !dash ? 1 : 0.3);
  const s = Math.sin(P.walkPh),
    c = Math.cos(P.walkPh),
    br = Math.sin(t * 2.1) * (1 - m);
  if (m > 0.6 && !dash && !S.sim && Math.floor(ph0 / Math.PI) !== Math.floor(P.walkPh / Math.PI)) {
    stepSfx(P.x, P.z);
    puff('smoke', P.x, 0.12, P.z, 0xc8b48a, 2, 0.5, 0.42, 0.45, 0.35);
  }
  h.legL.rotation.x = lerp(h.legL.rotation.x, dash ? 0.9 : s * 0.85 * m, k);
  h.legR.rotation.x = lerp(h.legR.rotation.x, dash ? -0.7 : -s * 0.85 * m, k);
  h.legL.userData.kn.rotation.x = lerp(h.legL.userData.kn.rotation.x, dash ? 0.9 : Math.max(0, -c) * 1.15 * m + 0.05, k);
  h.legR.userData.kn.rotation.x = lerp(h.legR.userData.kn.rotation.x, dash ? 0.4 : Math.max(0, c) * 1.15 * m + 0.05, k);
  h.body.position.y = Math.abs(c) * 0.09 * m + br * 0.014 - (dash ? 0.16 : 0);
  let bx = dash ? 0.55 : P.sprint ? 0.34 : m * 0.13, // leans into a sprint
    by = -s * 0.1 * m;
  h.body.rotation.z = lerp(h.body.rotation.z, s * 0.035 * m, k);
  // cape follows with lag, piece by piece
  h.cape.forEach((q, i) => {
    const g = dash ? 1.05 - i * 0.28 : 0.1 + m * (0.5 - i * 0.12);
    q.rotation.x = lerp(q.rotation.x, (i ? g * 0.35 : g) + Math.sin(t * (3 + m * 5) - i * 0.9) * (0.035 + m * 0.07), kk);
  });
  h.lan.rotation.x = lerp(h.lan.rotation.x, -s * 0.35 * m - bx, kk);
  h.lan.rotation.z = Math.sin(t * 2.4) * 0.06;
  setO(h.lg, 0.35 + U.uNight.value * 0.6);
  // arms: [x, y, z, elbow]
  let aL = [-s * 0.75 * m + br * 0.02, 0, -0.1, -0.25 - 0.55 * m],
    aR = [s * 0.75 * m - br * 0.02, 0, 0.1, -0.25 - 0.55 * m];
  const type = P.weapon.type,
    p = clamp(P.animT / P.animDur, 0, 1),
    atk = P.animT < P.animDur;
  const held = HOLD[type](s, m);
  aL = held.aL || aL;
  aR = held.aR || aR;
  let reach = 0;
  if (atk) {
    const v = SWING[type](p, easeOut(p), Math.sin(p * Math.PI), P.animAlt);
    aL = v.aL || aL;
    aR = v.aR || aR;
    by = v.by ?? by;
    bx = v.bend ?? bx + (v.bx || 0);
    h.body.position.y += v.lift || 0;
    h.root.rotation.y += v.spin || 0;
    reach = v.reach || 0;
  }
  const sipping = P.drinkT > 0;
  flask.visible = sipping;
  for (const w of hero.wpn) if (w.parent === h.handL) w.visible = !sipping;
  if (sipping) {
    aL = [-1.6, 0.15, 0.72, -1.4];
    bx = -0.16;
  }
  const ak = atk ? 1 - Math.exp(-60 * dt) : 1 - Math.exp(-14 * dt);
  for (const [a, v] of [
    [h.armL, aL],
    [h.armR, aR],
  ]) {
    a.rotation.set(lerp(a.rotation.x, v[0], ak), lerp(a.rotation.y, v[1], ak), lerp(a.rotation.z, v[2], ak));
    a.userData.el.rotation.x = lerp(a.userData.el.rotation.x, v[3], ak);
  }
  h.body.rotation.x = lerp(h.body.rotation.x, bx, ak);
  h.body.rotation.y = lerp(h.body.rotation.y, by, ak);
  h.head.rotation.x = lerp(h.head.rotation.x, dash ? -0.3 : -bx * 0.5 + br * 0.02, k);
  h.head.rotation.y = -h.body.rotation.y * 0.7 + (S.phase === 'title' ? Math.sin(t * 0.6) * 0.25 : 0);
  h.armR.position.z = reach;
  // hit feedback: blink bright, fall over on defeat
  const u = h.mat.userData.u,
    hurt = P.inv > 0 && P.dashT <= 0 && S.phase !== 'title' && !fallen();
  u.uFlash.value = hurt && Math.floor(P.inv * 16) % 2 ? 0.75 : 0;
  u.uGlowC.value.setRGB(hurt ? 0.5 : 0, 0, 0);
  h.root.rotation.x = lerp(h.root.rotation.x, fallen() ? -1.45 : 0, fallen() ? 1 - Math.exp(-6 * dt) : 1);
  if (fallen()) h.root.position.y = 0.25;
}
