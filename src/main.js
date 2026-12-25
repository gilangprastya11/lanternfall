import * as THREE from 'three';
import { canvas, renderer, scene, camera, resize, draw, stepGfx, setMood, WAVE_MOOD, setQuality, govern, initTier, Q, U, GRADE, flashLight } from './gfx.js';
import { ARENA, obstacles, buildWorld, animateWorld, chimneys } from './world.js';
import { BUILD, buildHero, buildDragon, weaponMesh, projMesh, orbMesh, heartMesh, gemMesh, takeMat, giveMat, tierOf, TIER_COL } from './models.js';
import { audio } from './audio.js';
import { K, live, fxMesh, glow, setO, setP, releaseAll, burst, puff, slashFX, ringFX, boltFX, thrustFX, glowFX, boomFX, slamFX, spikeFX, telegraph as teleMesh, teleLane, updateFx, clearFx, updateParticles, clearParticles, setPointScale } from './fx.js';

/* =========================================================
   Lanternfall — a low-poly roguelite survivor in 10 waves
   ========================================================= */

/* ---------- utils ---------- */
const TAU = Math.PI * 2;
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const randi = (a, b) => Math.floor(rand(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const angTo = (dx, dz) => Math.atan2(dx, dz);
const wrapA = a => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;
const adiff = (a, b) => Math.abs(wrapA(a - b));
const angLerp = (a, b, t) => a + wrapA(b - a) * t;
const easeOut = t => 1 - (1 - t) * (1 - t);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- camera ---------- */
const CAM_OFF = new THREE.Vector3(0, 17.5, 13.5);
const camTarget = new THREE.Vector3(0, 0, 8);
const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

/* =========================================================
   WORLD
   ========================================================= */
buildWorld();
queueMicrotask(() => ffInit());

/* =========================================================
   AUDIO (synth.js makes the sounds, music.js holds the score, audio.js mixes)
   ========================================================= */
const sfx = (name, x, z, o) => audio.play(name, x === undefined ? o : { x, z, ...o });
const foeSound = { slime: 'Slime', goblin: 'Flesh', bat: 'Bat', archer: 'Bone', brute: 'Flesh', ogre: 'Flesh', golem: 'Stone' };
const waveSong = w => (WAVES[w - 1]?.boss === 'golem' ? 'last' : WAVES[w - 1]?.boss ? 'boss' : w >= 8 ? 'night' : w >= 6 ? 'dusk' : 'day');
const onStone = (x, z) => Math.hypot(x, z) < 6.9; // the plaza

/* =========================================================
   DATA
   ========================================================= */
const WEAPONS = {
  sword: { name: 'Greatsword', desc: 'Wide cleaving arcs with heavy knockback.', cd: 0.72, dmg: 24, range: 3.3, arc: 2.5, aim: 5.2, kb: 7, anim: 0.3 },
  bow: { name: 'Hunter Bow', desc: 'Long-range arrows that pierce.', cd: 0.5, dmg: 15, aim: 17, kb: 2.5, speed: 30, anim: 0.25 },
  hammer: { name: 'War Hammer', desc: 'Slow ground slams that stun everything nearby.', cd: 1.15, dmg: 40, range: 3.4, aim: 4.8, kb: 10, anim: 0.42 },
  daggers: { name: 'Twin Daggers', desc: 'Lightning-fast stabs with high critical chance.', cd: 0.21, dmg: 8, range: 2.5, arc: 1.5, aim: 3.6, kb: 1.2, crit: 0.25, anim: 0.16 },
  staff: { name: 'Ember Staff', desc: 'Fire bolts that explode on impact.', cd: 0.85, dmg: 20, aoe: 2.3, aim: 15, kb: 4, speed: 17, anim: 0.3 },
  spear: { name: 'Storm Spear', desc: 'Long thrusts that pierce a whole line.', cd: 0.5, dmg: 27, range: 5.4, width: 1.1, aim: 5.6, kb: 5, anim: 0.24 },
};
const WEAPON_KEYS = Object.keys(WEAPONS);
const W_MAX = 8;

const SKILL_MAX = 5;
const SKILLS = {
  multi: { name: 'Multi-Slash', color: '#ffd166', desc: l => `Every attack strikes ${l} extra time${l > 1 ? 's' : ''}.` },
  dragon: { name: 'Dragon Pet', color: '#c86bff', desc: l => `A baby dragon spits ${l >= 5 ? 3 : l >= 3 ? 2 : 1} fireball${l >= 3 ? 's' : ''} every ${(1.8 - 0.2 * l).toFixed(1)}s.` },
  orbs: { name: 'Fire Orbs', color: '#ff7a33', desc: l => `${l + 1} fireballs circle you, burning whatever they touch.` },
  lightning: { name: 'Thunder Call', color: '#7fd3ff', desc: l => `Every ${(3.4 - 0.4 * l).toFixed(1)}s lightning strikes ${l} enem${l > 1 ? 'ies' : 'y'}.` },
  frost: { name: 'Frost Aura', color: '#a8ecff', desc: l => `Enemies within ${(2.4 + 0.45 * l).toFixed(1)}m are slowed ${30 + 5 * l}% and take ${8 * l} damage/s.` },
  swift: { name: 'Swiftness', color: '#7ce0a3', desc: l => `+${8 * l}% move speed and +${10 * l}% attack speed.` },
  might: { name: 'Might', color: '#ff5d5d', desc: l => `+${15 * l}% damage on everything.` },
  vital: { name: 'Vitality', color: '#ff8fb1', desc: l => `+${20 * l} max health.` },
  vamp: { name: 'Bloodthirst', color: '#d6334a', desc: l => `Heal ${l} health on every kill.` },
  magnet: { name: 'Magnet', color: '#9aa7ff', desc: l => `Collect drops from ${(2 + 1.5 * l).toFixed(1)}m away.` },
  shield: { name: 'Guardian Ward', color: '#5ee0e0', desc: l => `A barrier blocks one hit, recharging every ${(12 - 1.5 * l).toFixed(1)}s.` },
};
const SKILL_KEYS = Object.keys(SKILLS);

const ICONS = {
  multi: '<path d="M4 20L14 4M9 21L19 7M3 12L9 3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  dragon: '<path d="M2 15c5 0 8-3 9-9 1 4 3 6 6 6l5-3-1 5-4 3c-4 3-10 3-15-2z" fill="currentColor"/><circle cx="17" cy="11" r="1" fill="#000"/>',
  orbs: '<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 3"/><circle cx="12" cy="4" r="2.4" fill="currentColor"/><circle cx="19" cy="16" r="2.4" fill="currentColor"/><circle cx="5" cy="16" r="2.4" fill="currentColor"/>',
  lightning: '<path d="M13 2L4 14h6l-2 8 10-13h-6z" fill="currentColor"/>',
  frost: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  swift: '<path d="M4 5l7 7-7 7M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  might: '<path d="M12 3l3 6 6 1-4.5 4 1 6.5L12 17l-5.5 3.5 1-6.5L3 10l6-1z" fill="currentColor"/>',
  vital: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="currentColor"/>',
  vamp: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" fill="currentColor"/>',
  magnet: '<path d="M5 3h4v9a3 3 0 0 0 6 0V3h4v9a7 7 0 0 1-14 0z" fill="currentColor"/>',
  shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="currentColor"/>',
  temper: '<path d="M3 9h13l3-3 2 2-3 3v2H3zM8 13h6v3h3v4H5v-4h3z" fill="currentColor"/>',
  feast: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="currentColor"/><path d="M12 8v7M8.5 11.5h7" stroke="#000" stroke-width="2"/>',
  sword: '<path d="M20 2h2v2L9 17l-2-2zM5 13l6 6-1.5 1.5-1.5-1.5-3 3-2-2 3-3-1.5-1.5z" fill="currentColor"/>',
  bow: '<path d="M5 3c9 2 14 7 16 16" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M5 3l16 16M3 21l12-12M12 8l3 1 1 3" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  hammer: '<path d="M10 3h9v7h-9zM13 10h3v11h-3z" fill="currentColor"/>',
  daggers: '<path d="M4 3l9 9-2 2-9-9zM20 3l-9 9 2 2 9-9z" fill="currentColor"/><path d="M8 15l-4 4M16 15l4 4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  staff: '<path d="M6 21L16 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="18" cy="6" r="4" fill="currentColor"/>',
  spear: '<path d="M3 21L16 8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M21 3l-2 8-6-6z" fill="currentColor"/>',
};
const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ''}</svg>`;

const ENEMIES = {
  slime: { name: 'Slime', hp: 20, spd: 3.0, dmg: 7, r: 0.5, h: 1.1, mass: 0.8 },
  goblin: { name: 'Goblin', hp: 32, spd: 3.7, dmg: 9, r: 0.5, h: 1.7, mass: 1 },
  bat: { name: 'Bat', hp: 14, spd: 5.0, dmg: 6, r: 0.42, h: 1.8, mass: 0.6 },
  archer: { name: 'Skeleton Archer', hp: 28, spd: 2.9, dmg: 8, r: 0.5, h: 1.9, mass: 1 },
  brute: { name: 'Orc Brute', hp: 140, spd: 2.35, dmg: 17, r: 0.95, h: 2.9, mass: 3 },
  ogre: { name: 'The Ogre Chieftain', hp: 1800, spd: 2.7, dmg: 22, r: 1.7, h: 4.6, mass: 18, boss: true },
  golem: { name: 'The Golem King', hp: 5400, spd: 2.15, dmg: 26, r: 2.3, h: 6.2, mass: 40, boss: true },
};
const WAVES = [
  { mix: { slime: 10 }, sub: 'Slimes ooze out of the woods' },
  { mix: { slime: 8, goblin: 8 }, sub: 'Goblins smell your lantern' },
  { mix: { slime: 6, goblin: 10, bat: 6 }, sub: 'Bats darken the sky' },
  { mix: { goblin: 12, bat: 8, archer: 5 }, sub: 'Skeleton archers take aim' },
  { mix: { slime: 10, goblin: 10, archer: 6 }, boss: 'ogre', sub: 'The Ogre Chieftain approaches' },
  { mix: { goblin: 14, bat: 10, archer: 6, brute: 3 }, sub: 'Orc brutes join the raid' },
  { mix: { goblin: 14, bat: 12, archer: 8, brute: 5 }, sub: 'The horde grows bolder' },
  { mix: { slime: 14, goblin: 14, archer: 10, brute: 7 }, sub: 'No end in sight' },
  { mix: { goblin: 18, bat: 14, archer: 10, brute: 10 }, sub: 'The ground trembles' },
  { mix: { goblin: 14, bat: 10, archer: 8, brute: 6 }, boss: 'golem', sub: 'The Golem King awakens' },
];

/* =========================================================
   STATE
   ========================================================= */
const S = { run: 0, phase: 'title', paused: false, wave: 0, time: 0, kills: 0, dmgDealt: 0, god: false, bot: false, get sim() { return live.sim; }, set sim(v) { live.sim = v; }, hitStop: 0, shake: 0, phaseT: 0, queue: [], spawnT: 0, bossSpawned: false, boss: null, waveWeaponDrop: false, boonChoices: [], startWeapon: 'sword', checkpoint: null, best: null, titleT: 0, errors: 0 };
const P = { x: 0, z: 8, vx: 0, vz: 0, face: 0, hp: 100, maxHp: 100, inv: 0, dashT: 0, dashCd: 0, dx: 0, dz: 0, atkT: 0, animT: 9, animDur: 0.3, animDir: 0, animAlt: false, weapon: { type: 'sword', lvl: 1 }, skills: {}, shieldT: 0, shieldReady: false, walkPh: 0, moveAmt: 0, orbA: 0, lightT: 2, frostT: 0, dragonT: 1 };
let enemies = [], pproj = [], eproj = [], pickups = [], timers = [], pending = [], teles = [];
const L = k => P.skills[k] || 0;
const dmgMul = () => 1 + 0.15 * L('might');
const later = (t, fn) => timers.push({ t, fn });

/* =========================================================
   HERO
   ========================================================= */
const hero = buildHero();
function equipHeroWeapon() {
  hero.wpn.forEach(m => m.parent && m.parent.remove(m));
  hero.wpn = [];
  const { type, lvl } = P.weapon;
  if (type === 'bow') { const b = weaponMesh('bow', lvl); hero.handL.add(b); hero.wpn.push(b); }
  else if (type === 'daggers') { const a = weaponMesh('daggers', lvl), b = weaponMesh('daggers', lvl); hero.handR.add(a); hero.handL.add(b); hero.wpn.push(a, b); }
  else { const w = weaponMesh(type, lvl); hero.handR.add(w); hero.wpn.push(w); }
}

/* skill visuals */
const orbMeshes = [];
function syncOrbs() {
  const n = L('orbs') ? L('orbs') + 1 : 0;
  while (orbMeshes.length < n) { const g = orbMesh(); g.position.set(P.x, 1, P.z); hero.orbs.add(g); orbMeshes.push(g); }
  while (orbMeshes.length > n) { const g = orbMeshes.pop(); hero.orbs.remove(g); releaseAll(g); }
}
hero.orbs = new THREE.Group(); scene.add(hero.orbs);
const frostField = fxMesh(K.FROST, 0x6fc4f0, 0.5); frostField.visible = false; scene.add(frostField);
const ward = fxMesh(K.WARD, 0x5fdce8, 0.6); ward.visible = false; scene.add(ward);
const dragon = buildDragon();
const flap = (d, a, o) => { d.wl.rotation.z = -a; d.wr.rotation.z = a; d.wl.userData.o.rotation.z = -o; d.wr.userData.o.rotation.z = o; };

/* =========================================================
   FX: numbers, labels, telegraphs (effects live in fx.js)
   ========================================================= */
const labelsEl = $('labels');
const nums = [];
for (let i = 0; i < 60; i++) { const d = document.createElement('div'); d.className = 'num'; d.style.display = 'none'; labelsEl.appendChild(d); nums.push({ el: d, life: 0, x: 0, y: 0, z: 0 }); }
let numNext = 0;
function dmgNumber(x, y, z, v, crit, color, owner = null) {
  if (S.sim) return;
  if (owner && owner.num && owner.num.owner === owner && owner.num.life > 0.3) { // rapid hits add up in one number
    const n = owner.num; n.sum += v; n.el.textContent = n.sum; if (crit) n.el.className = 'num crit'; n.life = 0.6; n.x = x; n.z = z; n.y = Math.min(n.y, y + 0.7); return;
  }
  const n = nums[numNext]; numNext = (numNext + 1) % nums.length;
  n.el.textContent = v; n.el.className = 'num' + (crit ? ' crit' : '') + (color ? ' ' + color : '');
  n.el.style.display = 'block'; n.life = 0.75; n.x = x; n.y = y; n.z = z; n.sum = v; n.owner = owner; if (owner) owner.num = n;
}
const _p = new THREE.Vector3();
function toScreen(x, y, z) { _p.set(x, y, z).project(camera); return [(_p.x + 1) / 2 * window.innerWidth, (1 - _p.y) / 2 * window.innerHeight, _p.z < 1]; }
function updateLabels(dt) {
  for (const n of nums) {
    if (n.life <= 0) continue;
    n.life -= dt; n.y += dt * 1.6;
    if (n.life <= 0) { n.el.style.display = 'none'; continue; }
    const [sx, sy, vis] = toScreen(n.x, n.y, n.z);
    n.el.style.transform = `translate(${sx | 0}px,${sy | 0}px) translate(-50%,-50%) scale(${0.8 + Math.min(1, (0.75 - n.life) * 8) * 0.3})`;
    n.el.style.opacity = vis ? Math.min(1, n.life * 3) : 0;
  }
  for (const pk of pickups) {
    if (!pk.label) continue;
    const [sx, sy, vis] = toScreen(pk.x, 2.3, pk.z);
    pk.label.style.transform = `translate(${sx | 0}px,${sy | 0}px) translate(-50%,-100%)`;
    pk.label.style.opacity = vis ? 1 : 0;
  }
}

/* telegraphs */
function telegraph(x, z, r, dur, onDone, color = 0xff3b30) {
  sfx('warn', x, z, { rate: 1 / dur }); // rises to a peak exactly when the hit lands
  const g = teleMesh(x, z, r, color); scene.add(g);
  teles.push({ g, t: 0, dur, onDone });
}
function teleLine(x, z, ang, len, w, dur, color = 0xff3b30) {
  const g = teleLane(x, z, ang, len, w, color); scene.add(g);
  teles.push({ g, t: 0, dur, onDone: null });
}

/* =========================================================
   ENEMIES
   ========================================================= */
function spawnEnemy(type, x, z, opts = {}) {
  const def = ENEMIES[type];
  const w = Math.max(1, S.wave);
  const e = { type, def, g: new THREE.Group(), mat: takeMat(), parts: {}, pose: {}, x, z, kx: 0, kz: 0, ph: Math.random() * 10, seed: Math.random() * 100, flash: 0, slow: 0, stun: 0, orbCd: 0, frostCd: 0, atkCd: rand(1, 2.5), dying: 0, boss: !!def.boss, elite: !!opts.elite, mass: def.mass, face: angTo(P.x - x, P.z - z), state: 'chase', st: 0, cd: 2.5, enraged: false, spawnT: 0.35 };
  let scale = def.boss ? 1 : 1 + 0.045 * (w - 1);
  let hp = def.hp * (def.boss ? 1 : 1 + 0.27 * (w - 1));
  let dmg = def.dmg * (1 + 0.1 * (w - 1));
  if (e.elite) { scale *= 1.5; hp *= 4.2; dmg *= 1.4; e.mass *= 2.5; }
  e.scale = scale; e.hp = e.maxHp = Math.round(hp); e.dmg = Math.round(dmg); e.r = def.r * scale; e.h = def.h * scale;
  e.spd = def.spd * (e.elite ? 0.92 : 1) * rand(0.92, 1.08);
  BUILD[type](e, randi(0, 5));
  const tint = 1 + rand(-0.1, 0.1); e.mat.userData.u.uTint.value.setRGB(tint * rand(0.94, 1.06), tint, tint * rand(0.92, 1.06));
  if (e.elite) {
    e.mat.userData.u.uGlowC.value.setRGB(0.62, 0.32, 0.04);
    const ring = fxMesh(K.RUNE, 0xffb02d, 0.7); ring.userData.u.uA.value.x = 16; ring.position.y = 0.08; ring.scale.setScalar(def.r * 1.9); e.g.add(ring); e.eliteRing = ring;
  }
  e.g.scale.setScalar(scale * 0.01);
  e.g.position.set(x, 0, z);
  e.g.rotation.y = e.face;
  scene.add(e.g);
  if (e.boss) { S.boss = e; e.cd = 2.2; }
  enemies.push(e);
  return e;
}

function freeEnemy(e) {
  if (!e.mat) return;
  scene.remove(e.g); releaseAll(e.g); giveMat(e.mat); e.mat = null;
}

/* spawn placement */
function findSpawn(minD = 11, maxD = 18) {
  for (let i = 0; i < 25; i++) {
    const a = Math.random() * TAU, d = rand(minD, maxD);
    let x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d;
    const r = Math.hypot(x, z);
    if (r > ARENA - 1.5) { x *= (ARENA - 1.5) / r; z *= (ARENA - 1.5) / r; }
    if (Math.hypot(x - P.x, z - P.z) < Math.min(8, minD - 0.5)) continue;
    if (obstacles.some(o => Math.hypot(x - o.x, z - o.z) < o.r + 1.2)) continue;
    return [x, z];
  }
  // fallback: point on the far side of the arena
  const a = angTo(-P.x, -P.z) + rand(-0.6, 0.6);
  return [Math.sin(a) * (ARENA - 3), Math.cos(a) * (ARENA - 3)];
}
function dropPending(p) { scene.remove(p.fx); releaseAll(p.fx); }
function queueSpawn(type, x, z, opts = {}) {
  const r = (ENEMIES[type].r) * (opts.elite ? 1.5 : 1) * 1.4;
  const fx = fxMesh(K.PORTAL, opts.elite ? 0xffb02d : ENEMIES[type].boss ? 0xff4a5a : 0xa44cff, 1); fx.position.set(x, 0.08, z); fx.scale.setScalar(r * 1.35);
  scene.add(fx); sfx(ENEMIES[type].boss ? 'portalBig' : 'portal', x, z);
  const T = ENEMIES[type].boss ? 1.4 : 0.75;
  pending.push({ type, x, z, opts, t: T, dur: T, fx, r });
}

/* =========================================================
   COMBAT — player attacks
   ========================================================= */
function wStats() {
  const w = P.weapon, W = WEAPONS[w.type];
  return { W, dmg: W.dmg * (1 + 0.22 * (w.lvl - 1)) * dmgMul(), cd: W.cd * (1 - 0.04 * (w.lvl - 1)) / (1 + 0.1 * L('swift')), lvl: w.lvl };
}
function living() { return enemies.filter(e => !e.dying); }
function nearest(x, z, maxR, exclude) {
  let best = null, bd = maxR * maxR;
  for (const e of enemies) {
    if (e.dying || (exclude && exclude.has(e))) continue;
    const d = (e.x - x) ** 2 + (e.z - z) ** 2 - e.r * e.r;
    if (d < bd) { bd = d; best = e; }
  }
  return best;
}
function dmgEnemy(e, base, kb, dx, dz, opts = {}) {
  if (e.dying || e.hp <= 0) return;
  const crit = Math.random() < (opts.crit ?? 0.08);
  const d = Math.max(1, Math.round(base * (crit ? 2 : 1) * rand(0.9, 1.1)));
  e.hp -= d; S.dmgDealt += d; e.flash = 0.1;
  const len = Math.hypot(dx, dz) || 1;
  e.kx += dx / len * kb / e.mass; e.kz += dz / len * kb / e.mass;
  if (opts.stun) e.stun = Math.max(e.stun, opts.stun * (e.boss ? 0.12 : 1));
  dmgNumber(e.x, e.h + 0.2, e.z, d, crit, opts.col, e);
  if (crit) sfx('crit', e.x, e.z);
  if (opts.col === 'ice') sfx('frost', e.x, e.z); else sfx('hit' + foeSound[e.type], e.x, e.z, { rate: e.type === 'brute' || e.boss ? 0.75 : 1, vol: crit ? 0.7 : 1 });
  if (!S.sim && opts.crit !== 0) {
    const hx = e.x - dx / len * e.r * 0.6, hz = e.z - dz / len * e.r * 0.6;
    burst(hx, e.h * 0.5, hz, opts.pcol || [0xffffff, 0xffe9a8], 3, 4, 0.1, 0.35, 3); puff('spark', hx, e.h * 0.5, hz, opts.pcol || 0xffe0a0, crit ? 9 : 4, crit ? 9 : 6, 0.1, 0.28, 2.5, 8);
    glowFX(hx, e.h * 0.55, hz, crit ? 0xffc24a : 0xfff0d0, crit ? 2.6 : 1.5, 0.12);
  }
  if (e.hp <= 0) killEnemy(e);
}
function hitCone(x, z, ang, range, arc, dmg, kb, opts) {
  let n = 0;
  for (const e of enemies) {
    if (e.dying) continue;
    const dx = e.x - x, dz = e.z - z, d = Math.hypot(dx, dz);
    if (d > range + e.r) continue;
    if (d > 0.6 + e.r && adiff(angTo(dx, dz), ang) > arc / 2 + Math.atan2(e.r, d)) continue;
    dmgEnemy(e, dmg, kb, dx || Math.sin(ang), dz || Math.cos(ang), opts); n++;
  }
  return n;
}
function hitCircle(x, z, r, dmg, kb, opts) {
  for (const e of enemies) {
    if (e.dying) continue;
    const dx = e.x - x, dz = e.z - z;
    if (Math.hypot(dx, dz) <= r + e.r) dmgEnemy(e, dmg, kb, dx || 0.01, dz, opts);
  }
}

function doAttack(target) {
  const { W, dmg, lvl } = wStats();
  const ang = angTo(target.x - P.x, target.z - P.z);
  P.animT = 0; P.animDur = W.anim; P.animDir = ang; P.face = ang; P.animAlt = !P.animAlt;
  const extra = L('multi');
  const col = TIER_COL[tierOf(lvl)];
  switch (P.weapon.type) {
    case 'sword': {
      const offs = [0, Math.PI, 0.8, -0.8, Math.PI / 2, -Math.PI / 2];
      const range = W.range * (1 + 0.04 * (lvl - 1));
      for (let i = 0; i <= extra; i++) {
        const a = ang + offs[i % offs.length];
        later(i * 0.1, () => {
          hitCone(P.x, P.z, a, range, W.arc, dmg * (i ? 0.8 : 1), W.kb, {});
          slashFX(P.x, P.z, a, range, W.arc + 0.5, i ? 0xffc04d : col, 1.05 + i * 0.12, i % 2 ? 1 : -1, i % 2 ? 0.12 : -0.08, P);
          if (i) sfx('swingSword', undefined, 0, { rate: 1.1 + i * 0.05, vol: 0.75 });
        });
      }
      sfx('swingSword'); break;
    }
    case 'bow': {
      const n = 1 + extra;
      for (let i = 0; i < n; i++) fireArrow(ang + (i - (n - 1) / 2) * 0.13, dmg, 1 + Math.floor(lvl / 3), col);
      sfx('bow'); break;
    }
    case 'hammer': {
      later(0.17, () => {
        for (let i = 0; i <= extra; i++) later(i * 0.17, () => {
          const d = 1.5 + i * 1.6, cx = P.x + Math.sin(ang) * d, cz = P.z + Math.cos(ang) * d, r = W.range * (1 + 0.05 * (lvl - 1)) * (1 + i * 0.12);
          hitCircle(cx, cz, r, dmg * (i ? 0.75 : 1), W.kb, { stun: 0.7 });
          slamFX(cx, cz, r, i ? 0xffc04d : lvl < 3 ? 0xffe2b0 : col);
          burst(cx, 0.2, cz, [0xc9b48a, 0xa58a5c, 0x8a7a5c], 14, 7, 0.22, 0.6, 5);
          S.shake = Math.max(S.shake, 0.28); sfx('slam', cx, cz); audio.dip(0.75, 0.05);
        });
      });
      sfx('swingHammer'); break;
    }
    case 'daggers': {
      const used = new Set([target]);
      const stab = (a) => { hitCone(P.x, P.z, a, W.range, W.arc, dmg, W.kb, { crit: W.crit }); slashFX(P.x, P.z, a, W.range, W.arc + 0.35, col, 1.1, P.animAlt ? 1 : -1, P.animAlt ? 0.4 : -0.4, P); };
      stab(ang);
      for (let i = 1; i <= extra; i++) {
        const t = nearest(P.x, P.z, W.aim + 1, used); if (t) used.add(t);
        const a = t ? angTo(t.x - P.x, t.z - P.z) : ang + rand(-1, 1);
        later(i * 0.06, () => stab(a));
      }
      sfx('swingDagger'); break;
    }
    case 'staff': {
      const used = new Set();
      for (let i = 0; i <= extra; i++) {
        const t = i === 0 ? target : nearest(P.x, P.z, W.aim, used);
        if (t) used.add(t);
        const a = t ? angTo(t.x - P.x, t.z - P.z) : ang + (i % 2 ? 1 : -1) * 0.3 * Math.ceil(i / 2);
        later(i * 0.08, () => fireBolt(a, dmg, W.aoe * (1 + 0.05 * (lvl - 1))));
      }
      sfx('castFire'); break;
    }
    case 'spear': {
      const len = W.range * (1 + 0.04 * (lvl - 1));
      for (let i = 0; i <= extra; i++) {
        const a = ang + (i ? (i % 2 ? 1 : -1) * 0.32 * Math.ceil(i / 2) : 0);
        later(i * 0.08, () => {
          const dx = Math.sin(a), dz = Math.cos(a);
          for (const e of enemies) {
            if (e.dying) continue;
            const rx = e.x - P.x, rz = e.z - P.z, t = rx * dx + rz * dz, perp = Math.abs(rx * dz - rz * dx);
            if (t > -0.3 && t < len + e.r && perp < W.width / 2 + e.r) dmgEnemy(e, dmg * (i ? 0.8 : 1), W.kb, dx, dz, {});
          }
          thrustFX(P.x, P.z, a, len, i || lvl >= 6 ? 0xffc04d : 0x7fcfff);
          puff('spark', P.x + dx * len, 1, P.z + dz * len, 0x9fd8ff, 7, 4, 0.12, 0.3, 1, 2);
        });
      }
      sfx('swingSpear'); break;
    }
  }
}

function makeProj(kind, x, y, z, ang, speed, o) {
  const pr = { kind, x, y, z, vx: Math.sin(ang) * speed, vz: Math.cos(ang) * speed, life: o.life ?? 1, r: o.r ?? 0.35, dmg: o.dmg, pierce: o.pierce ?? 0, aoe: o.aoe || 0, hit: new Set(), mesh: null, kb: o.kb ?? 3, col: o.col };
  const g = projMesh(kind, o.col); g.position.set(x, y, z); g.rotation.y = ang;
  const sl = { arrow: 1.7, earrow: 1.5, bolt: 1.8, fire: 1.3 }[kind];
  if (sl) { const st = fxMesh(K.STREAK, kind === 'earrow' ? 0xff3b30 : kind === 'arrow' ? (o.col === TIER_COL[0] ? 0xffdca0 : o.col) : 0xff7a22, 0.85); st.scale.set(kind === 'arrow' || kind === 'earrow' ? 0.26 : 0.75, 1, sl); st.position.z = -sl + 0.35; g.add(st); }
  pr.mesh = g;
  scene.add(g);
  return pr;
}
function fireArrow(a, dmg, pierce, col) {
  const W = WEAPONS.bow;
  pproj.push(makeProj('arrow', P.x + Math.sin(a) * 0.6, 1.25, P.z + Math.cos(a) * 0.6, a, W.speed, { dmg, pierce, life: 0.75, r: 0.35, kb: W.kb, col }));
}
function fireBolt(a, dmg, aoe) {
  pproj.push(makeProj('bolt', P.x + Math.sin(a) * 0.8, 1.3, P.z + Math.cos(a) * 0.8, a, WEAPONS.staff.speed, { dmg, aoe, life: 1.0, r: 0.4, kb: WEAPONS.staff.kb }));
}
function explode(x, z, r, dmg, kb) {
  hitCircle(x, z, r, dmg, kb, { pcol: [0xff8a3d, 0xffd166] });
  boomFX(x, z, r);
  burst(x, 0.6, z, [0x3a3230, 0x5a4a40, 0xffb04a], 9, 6, 0.18, 0.6, 5);
  sfx('boom', x, z);
}
function removeProj(list, i) { const p = list[i]; if (p.mesh) { scene.remove(p.mesh); releaseAll(p.mesh); } list.splice(i, 1); }

function updatePlayerProj(dt) {
  for (let i = pproj.length - 1; i >= 0; i--) {
    const p = pproj[i];
    p.x += p.vx * dt; p.z += p.vz * dt; p.life -= dt;
    if (p.mesh) { p.mesh.position.set(p.x, p.y, p.z); if (p.kind !== 'arrow') p.mesh.children[0].rotation.z += dt * 12; }
    if (!S.sim && (p.kind === 'bolt' || p.kind === 'fire') && Math.random() < dt * 55) { puff('fire', p.x, p.y, p.z, 0xff7a22, 1, 0.4, 0.42, 0.34, 0.5, -1); if (Math.random() < 0.4) puff('spark', p.x, p.y, p.z, 0xffb040, 1, 1.2, 0.09, 0.5, 0.8, 3); }
    let dead = p.life <= 0 || Math.hypot(p.x, p.z) > ARENA + 4;
    if (!dead && obstacles.some(o => o.r > 1.2 && Math.hypot(p.x - o.x, p.z - o.z) < o.r - 0.3)) dead = true;
    if (!dead) {
      for (const e of enemies) {
        if (e.dying || p.hit.has(e)) continue;
        if (Math.hypot(e.x - p.x, e.z - p.z) < e.r + p.r) {
          if (p.aoe) { dead = true; break; }
          p.hit.add(e);
          dmgEnemy(e, p.dmg, p.kb, p.vx, p.vz, {});
          if (p.hit.size > p.pierce) { dead = true; break; }
        }
      }
    }
    if (dead) {
      if (p.aoe) explode(p.x, p.z, p.aoe, p.dmg, p.kb);
      removeProj(pproj, i);
    }
  }
}
function updateEnemyProj(dt) {
  for (let i = eproj.length - 1; i >= 0; i--) {
    const p = eproj[i];
    p.x += p.vx * dt; p.z += p.vz * dt; p.life -= dt;
    if (p.mesh) { p.mesh.position.set(p.x, p.y, p.z); if (p.kind === 'rock') { p.mesh.children[0].rotation.x += dt * 6; if (!S.sim && Math.random() < dt * 22) puff('smoke', p.x, p.y, p.z, 0x8a7a70, 1, 0.3, 0.6, 0.6, 0.3); } }
    let dead = p.life <= 0 || Math.hypot(p.x, p.z) > ARENA + 4;
    if (!dead && Math.hypot(P.x - p.x, P.z - p.z) < p.r + 0.45) { hurtPlayer(p.dmg, p.x, p.z); dead = true; }
    if (dead) { if (p.kind === 'rock') { sfx('rock', p.x, p.z); burst(p.x, p.y, p.z, [0x7c8296, 0x5a6076], 8, 4, 0.2, 0.5, 3); puff('smoke', p.x, p.y, p.z, 0x9a9088, 3, 1.2, 0.8, 0.6, 0.6); } removeProj(eproj, i); }
  }
}

/* =========================================================
   PLAYER
   ========================================================= */
const keys = new Set();
const joy = { active: false, id: null, ox: 0, oy: 0, dx: 0, dy: 0 };

function hurtPlayer(dmg, sx, sz) {
  if (P.inv > 0 || P.dashT > 0 || S.phase === 'over' || S.phase === 'won') return;
  if (P.shieldReady) {
    P.shieldReady = false; P.shieldT = 12 - 1.5 * L('shield'); P.inv = 0.5;
    ringFX(P.x, P.z, 2.6, 0x6ff0f0, 0.45, 1.0); flashLight(P.x, 1.5, P.z, 0x6ff0f0, 60, 0.3); burst(P.x, 1.2, P.z, [0x6ff0f0, 0xffffff], 14, 5, 0.15, 0.4, 3);
    sfx('block'); toast('Ward blocked a hit', 'shield'); return;
  }
  if (S.god) { P.inv = 0.4; return; }
  P.hp -= dmg; P.inv = 0.65;
  const dx = P.x - sx, dz = P.z - sz, d = Math.hypot(dx, dz) || 1;
  P.vx += dx / d * 9; P.vz += dz / d * 9;
  S.shake = Math.max(S.shake, 0.35);
  dmgNumber(P.x, 2.3, P.z, dmg, false, 'hurt');
  burst(P.x, 1.2, P.z, [0xff3b30, 0xb8322a], 10, 5, 0.15, 0.5, 3);
  sfx('hurt'); audio.dip(0.6, 0.12);
  const v = $('vignette'); v.classList.remove('on'); void v.offsetWidth; v.classList.add('on');
  if (P.hp <= 0) { P.hp = 0; gameOver(); }
}
function heal(n, show = true) {
  const before = P.hp; P.hp = Math.min(P.maxHp, P.hp + n);
  if (show && P.hp > before) dmgNumber(P.x, 2.4, P.z, '+' + Math.round(P.hp - before), false, 'heal');
}

function inputDir() {
  let x = 0, z = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) z -= 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) z += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
  if (joy.active) { x += joy.dx; z += joy.dy; }
  if (S.bot) [x, z] = botDir();
  const l = Math.hypot(x, z);
  return l > 1 ? [x / l, z / l] : [x, z];
}
function botDir() {
  // QA autopilot: kite away from the crowd, stay inside the arena, grab drops
  let ax = 0, az = 0;
  for (const e of enemies) { if (e.dying) continue; const dx = P.x - e.x, dz = P.z - e.z, d2 = dx * dx + dz * dz + 0.1; if (d2 < 64) { ax += dx / d2; az += dz / d2; } }
  const r = Math.hypot(P.x, P.z); ax += -P.x / Math.max(r, 1) * (r / ARENA) * 0.6; az += -P.z / Math.max(r, 1) * (r / ARENA) * 0.6;
  // like a player: close in on the nearest enemy unless crowded
  const tgt = nearest(P.x, P.z, 60);
  if (tgt) {
    let crowd = 0; for (const e of enemies) if (!e.dying && Math.hypot(e.x - P.x, e.z - P.z) < 3.5) crowd++;
    const dx = tgt.x - P.x, dz = tgt.z - P.z, d = Math.hypot(dx, dz) || 1, want = WEAPONS[P.weapon.type].aim * 0.7;
    if (crowd < 4 && d > want) { const f = clearLine(P.x, P.z, tgt.x, tgt.z, 0.5) ? [dx / d, dz / d] : (ffDirFrom(tgt.x, tgt.z) || [dx / d, dz / d]); ax = ax * 0.3 + f[0]; az = az * 0.3 + f[1]; }
  }
  const pk = pickups.find(p => p.kind !== 'weapon' || Math.random() < 0.002);
  if (pk) { const dx = pk.x - P.x, dz = pk.z - P.z, d = Math.hypot(dx, dz) || 1; ax += dx / d * 0.25; az += dz / d * 0.25; }
  const t = S.time; ax += Math.cos(t * 0.7) * 0.1; az += Math.sin(t * 0.7) * 0.1;
  const l = Math.hypot(ax, az) || 1; return [ax / l, az / l];
}
function tryDash() {
  if (P.dashCd > 0 || P.dashT > 0 || !inFight()) return;
  let [x, z] = inputDir();
  if (!x && !z) { x = Math.sin(P.face); z = Math.cos(P.face); }
  const l = Math.hypot(x, z); P.dx = x / l; P.dz = z / l;
  P.dashT = 0.2; P.dashCd = 1.1; sfx('dash');
  puff('smoke', P.x, 0.3, P.z, 0xd8c8a0, 7, 2.2, 0.9, 0.55, 0.6, 0, 0.3); ringFX(P.x, P.z, 1.5, 0xcfe8ff, 0.3);
}
const inFight = () => S.phase === 'intro' || S.phase === 'fight' || S.phase === 'cleared';

function collide(o, r) {
  for (const ob of obstacles) {
    const dx = o.x - ob.x, dz = o.z - ob.z, d = Math.hypot(dx, dz), m = ob.r + r;
    if (d < m) { if (d < 1e-4) { o.x += m; continue; } o.x = ob.x + dx / d * m; o.z = ob.z + dz / d * m; }
  }
  const d = Math.hypot(o.x, o.z), lim = ARENA - r;
  if (d > lim) { o.x *= lim / d; o.z *= lim / d; }
}

function updatePlayer(dt) {
  const [ix, iz] = inputDir();
  const spd = 6.4 * (1 + 0.08 * L('swift'));
  if (P.dashT > 0) {
    P.dashT -= dt; P.vx = P.dx * 21; P.vz = P.dz * 21;
    if (!S.sim) { puff('smoke', P.x, 0.3, P.z, 0xd8c8a0, 1, 0.6, 0.8, 0.45, 0.5); puff('spark', P.x, 0.5 + Math.random(), P.z, 0xffc860, 1, 0.5, 0.16, 0.4, 0.2); }
  } else {
    const k = 1 - Math.exp(-14 * dt);
    P.vx = lerp(P.vx, ix * spd, k); P.vz = lerp(P.vz, iz * spd, k);
  }
  P.x += P.vx * dt; P.z += P.vz * dt;
  collide(P, 0.45);
  P.moveAmt = Math.min(1, Math.hypot(P.vx, P.vz) / spd);
  P.inv = Math.max(0, P.inv - dt); P.dashCd = Math.max(0, P.dashCd - dt);
  P.animT += dt;
  if (P.animT < P.animDur + 0.08) P.face = angLerp(P.face, P.animDir, 1 - Math.exp(-30 * dt));
  else if (Math.hypot(ix, iz) > 0.1) P.face = angLerp(P.face, angTo(ix, iz), 1 - Math.exp(-14 * dt));
  // auto attack
  const { W, cd } = wStats();
  P.atkT -= dt;
  if (P.atkT <= 0 && S.phase !== 'cleared') {
    const t = nearest(P.x, P.z, W.aim);
    if (t) { doAttack(t); P.atkT = cd; }
  }
  // shield recharge
  if (L('shield') && !P.shieldReady) { P.shieldT -= dt; if (P.shieldT <= 0) { P.shieldReady = true; sfx('shieldUp'); } }
}

function animateHero(dt) {
  const h = hero, m = P.moveAmt, dash = P.dashT > 0, t = S.titleT, k = 1 - Math.exp(-22 * dt), kk = 1 - Math.exp(-9 * dt);
  h.root.position.set(P.x, 0, P.z); h.root.rotation.y = P.face;
  const ph0 = P.walkPh; P.walkPh += dt * (4 + 9 * m) * (m > 0.05 || !dash ? 1 : 0.3);
  const s = Math.sin(P.walkPh), c = Math.cos(P.walkPh), br = Math.sin(t * 2.1) * (1 - m);
  if (m > 0.6 && !dash && !S.sim && Math.floor(ph0 / Math.PI) !== Math.floor(P.walkPh / Math.PI)) { sfx(onStone(P.x, P.z) ? 'stepStone' : 'stepGrass'); puff('smoke', P.x, 0.12, P.z, 0xc8b48a, 2, 0.5, 0.42, 0.45, 0.35); }
  h.legL.rotation.x = lerp(h.legL.rotation.x, dash ? 0.9 : s * 0.85 * m, k); h.legR.rotation.x = lerp(h.legR.rotation.x, dash ? -0.7 : -s * 0.85 * m, k);
  h.legL.userData.kn.rotation.x = lerp(h.legL.userData.kn.rotation.x, dash ? 0.9 : Math.max(0, -c) * 1.15 * m + 0.05, k); h.legR.userData.kn.rotation.x = lerp(h.legR.userData.kn.rotation.x, dash ? 0.4 : Math.max(0, c) * 1.15 * m + 0.05, k);
  h.body.position.y = Math.abs(c) * 0.09 * m + br * 0.014 - (dash ? 0.16 : 0);
  let bx = dash ? 0.55 : m * 0.13, by = -s * 0.1 * m;
  h.body.rotation.z = lerp(h.body.rotation.z, s * 0.035 * m, k);
  // cape follows with lag, piece by piece
  h.cape.forEach((q, i) => { const g = dash ? 1.05 - i * 0.28 : 0.1 + m * (0.5 - i * 0.12); q.rotation.x = lerp(q.rotation.x, (i ? g * 0.35 : g) + Math.sin(t * (3 + m * 5) - i * 0.9) * (0.035 + m * 0.07), kk); });
  h.lan.rotation.x = lerp(h.lan.rotation.x, -s * 0.35 * m - bx, kk); h.lan.rotation.z = Math.sin(t * 2.4) * 0.06; setO(h.lg, 0.35 + U.uNight.value * 0.6);
  // arms: [x, y, z, elbow]
  let aL = [-s * 0.75 * m + br * 0.02, 0, -0.1, -0.25 - 0.55 * m], aR = [s * 0.75 * m - br * 0.02, 0, 0.1, -0.25 - 0.55 * m];
  const type = P.weapon.type, p = clamp(P.animT / P.animDur, 0, 1), atk = P.animT < P.animDur, e = easeOut(p), sp = Math.sin(p * Math.PI);
  if (type === 'sword') aR = [-0.35 + s * 0.25 * m, 0.1, 0.18, -0.55];
  if (type === 'bow') aL = [-0.75, 0.2, -0.1, -0.35];
  if (type === 'hammer') aR = [-0.3 + s * 0.18 * m, 0, 0.12, -0.55];
  if (type === 'staff') aR = [-0.65 + s * 0.12 * m, 0, 0.18, -0.4 + 1.0];
  if (type === 'spear') aR = [-0.8 + s * 0.1 * m, 0.1, 0.12, -0.35];
  if (type === 'daggers') { aL = [-0.4 - s * 0.35 * m, 0.15, -0.15, -0.9]; aR = [-0.4 + s * 0.35 * m, -0.15, 0.15, -0.9]; }
  if (atk) {
    switch (type) {
      case 'sword': aR = [-1.5, lerp(1.6, -1.8, e), 0, 0]; aL = [-0.5, 0.4, -0.5, -0.8]; by = lerp(0.7, -0.75, e); bx += 0.12; break;
      case 'bow': aL = [-1.57, 0.05, 0, 0]; aR = [-1.45, -0.15 - 0.35 * (1 - p), 0.1, -1.7 * (1 - p)]; by = 0.35; break;
      case 'hammer': { const u = p < 0.4 ? easeOut(p / 0.4) : 1 - ((p - 0.4) / 0.6) ** 0.6; aR = [lerp(-0.75, -3.0, u), 0, 0, -0.35 * u]; aL = [lerp(-0.75, -2.9, u), 0, 0.45, -0.5]; bx = p > 0.4 ? 0.42 * (1 - (p - 0.4) / 0.6) : -0.24 * u; h.body.position.y += (p < 0.4 ? u : 0) * 0.12; break; }
      case 'daggers': { const f = [-0.6 - 1.05 * sp, 0, 0, -0.9 * (1 - sp)]; if (P.animAlt) { aR = f; by = -0.45 * sp; } else { aL = f; by = 0.45 * sp; } bx += 0.15; break; }
      case 'staff': aR = [lerp(-2.7, -1.35, e), 0, 0, lerp(-0.4, 0.5, e)]; bx += 0.12 * sp; by = -0.2; break;
      case 'spear': aR = [-1.57, 0, 0, 0]; aL = [-1.0, -0.3, 0, -0.8]; by = lerp(0.35, -0.35, sp); bx += 0.1; break;
    }
  }
  const ak = atk ? 1 - Math.exp(-60 * dt) : 1 - Math.exp(-14 * dt);
  for (const [a, v] of [[h.armL, aL], [h.armR, aR]]) { a.rotation.set(lerp(a.rotation.x, v[0], ak), lerp(a.rotation.y, v[1], ak), lerp(a.rotation.z, v[2], ak)); a.userData.el.rotation.x = lerp(a.userData.el.rotation.x, v[3], ak); }
  h.body.rotation.x = lerp(h.body.rotation.x, bx, ak); h.body.rotation.y = lerp(h.body.rotation.y, by, ak);
  h.head.rotation.x = lerp(h.head.rotation.x, dash ? -0.3 : -bx * 0.5 + br * 0.02, k); h.head.rotation.y = -h.body.rotation.y * 0.7 + (S.phase === 'title' ? Math.sin(t * 0.6) * 0.25 : 0);
  h.armR.position.z = type === 'spear' && atk ? sp * 0.75 : 0;
  // hit feedback: blink bright, fall over on defeat
  const u = h.mat.userData.u, hurt = P.inv > 0 && P.dashT <= 0 && S.phase !== 'title' && S.phase !== 'over';
  u.uFlash.value = hurt && Math.floor(P.inv * 16) % 2 ? 0.75 : 0; u.uGlowC.value.setRGB(hurt ? 0.5 : 0, 0, 0);
  h.root.rotation.x = lerp(h.root.rotation.x, S.phase === 'over' ? -1.45 : 0, S.phase === 'over' ? 1 - Math.exp(-6 * dt) : 1); if (S.phase === 'over') h.root.position.y = 0.25;
}

/* =========================================================
   SKILLS update
   ========================================================= */
function updateSkills(dt, t) {
  // fire orbs
  const lo = L('orbs');
  if (lo) {
    P.orbA += dt * 2.7;
    const n = orbMeshes.length, R = 2.3 + 0.12 * lo, dmg = 12 * (1 + 0.25 * (lo - 1)) * dmgMul();
    for (let i = 0; i < n; i++) {
      const a = P.orbA + i / n * TAU, x = P.x + Math.sin(a) * R, z = P.z + Math.cos(a) * R;
      orbMeshes[i].position.set(x, 1.0 + Math.sin(t * 3 + i) * 0.12, z);
      for (const e of enemies) {
        if (e.dying || e.orbCd > 0) continue;
        if (Math.hypot(e.x - x, e.z - z) < e.r + 0.45) { e.orbCd = 0.45; dmgEnemy(e, dmg, 3, e.x - P.x, e.z - P.z, { col: 'fire', pcol: [0xff7a2a, 0xffd166] }); }
      }
    }
  }
  // dragon pet
  const ld = L('dragon');
  dragon.g.visible = ld > 0 && !S.sim;
  if (lo && !S.sim) for (const o of orbMeshes) { o.children[0].rotation.z += dt * 9; if (Math.random() < dt * 24) puff('fire', o.position.x, o.position.y, o.position.z, 0xff7a22, 1, 0.3, 0.42, 0.34, 0.7, -1); }
  if (ld) {
    const tx = P.x - 1.5 + Math.sin(t * 0.8) * 0.25, tz = P.z - 0.9;
    const k = 1 - Math.exp(-4 * dt);
    dragon.x = lerp(dragon.x, tx, k); dragon.z = lerp(dragon.z, tz, k); dragon.y = 2.6 + Math.sin(t * 3) * 0.18;
    const tgt = nearest(dragon.x, dragon.z, 14);
    const fa = tgt ? angTo(tgt.x - dragon.x, tgt.z - dragon.z) : P.face;
    dragon.face = angLerp(dragon.face, fa, 1 - Math.exp(-8 * dt));
    dragon.g.position.set(dragon.x, dragon.y, dragon.z); dragon.g.rotation.y = dragon.face;
    const sc = 0.9 + 0.06 * ld; dragon.g.scale.setScalar(sc);
    flap(dragon, Math.sin(t * 13) * 0.65 + 0.15, Math.sin(t * 13 - 0.9) * 0.6);
    dragon.tail.forEach((q, i) => { q.rotation.y = Math.sin(t * 3 - i * 0.7) * 0.28; q.rotation.x = Math.sin(t * 4 - i * 0.6) * 0.14 + 0.08; }); dragon.head.rotation.x = Math.sin(t * 3) * 0.08 - Math.max(0, 0.3 - (1.8 - 0.2 * ld - P.dragonT)) * 1.2; dragon.body.rotation.x = -0.12;
    P.dragonT -= dt;
    if (P.dragonT <= 0 && tgt) {
      P.dragonT = 1.8 - 0.2 * ld;
      const shots = ld >= 5 ? 3 : ld >= 3 ? 2 : 1, used = new Set();
      for (let i = 0; i < shots; i++) {
        const tg = i === 0 ? tgt : nearest(dragon.x, dragon.z, 14, used) || tgt; used.add(tg);
        later(i * 0.12, () => {
          if (!L('dragon')) return;
          const a = angTo(tg.x - dragon.x, tg.z - dragon.z);
          pproj.push(makeProj('fire', dragon.x + Math.sin(a) * 0.5, dragon.y, dragon.z + Math.cos(a) * 0.5, a, 15, { dmg: (16 + 7 * ld) * dmgMul(), aoe: 1.5 + 0.12 * ld, life: 1.1, r: 0.35, kb: 3 }));
          sfx('dragonFire', dragon.x, dragon.z);
        });
      }
    }
  }
  // lightning
  const ll = L('lightning');
  if (ll) {
    P.lightT -= dt;
    if (P.lightT <= 0) {
      const cands = living().filter(e => Math.hypot(e.x - P.x, e.z - P.z) < 14);
      if (cands.length) {
        P.lightT = 3.4 - 0.4 * ll;
        shuffle(cands).slice(0, ll).forEach((e, i) => later(i * 0.07, () => {
          if (e.dying) return;
          boltFX(e.x, e.z, 0x8fd8ff); ringFX(e.x, e.z, 1.9, 0x9fe4ff, 0.35);
          burst(e.x, 0.5, e.z, [0x9fe4ff, 0xffffff], 10, 6, 0.12, 0.35, 5);
          dmgEnemy(e, (30 + 8 * ll) * dmgMul(), 2, e.x - P.x, e.z - P.z, { stun: 0.35, col: 'zap' });
          sfx('zap', e.x, e.z);
        }));
      } else P.lightT = 0.3;
    }
  }
  // frost aura
  const lf = L('frost');
  frostField.visible = lf > 0 && !S.sim;
  if (lf) {
    const R = 2.4 + 0.45 * lf;
    frostField.position.set(P.x, 0.08, P.z); frostField.scale.setScalar(R); frostField.userData.u.uA.value.x = R;
    P.frostT -= dt;
    const tick = P.frostT <= 0; if (tick) P.frostT = 0.5;
    for (const e of enemies) {
      if (e.dying) continue;
      if (Math.hypot(e.x - P.x, e.z - P.z) < R + e.r) {
        e.slow = Math.max(e.slow, (0.3 + 0.05 * lf) * (e.boss ? 0.5 : 1));
        if (tick) dmgEnemy(e, 4 * lf * dmgMul(), 0, 0, 0, { col: 'ice', crit: 0, pcol: [0xa8ecff, 0xffffff] });
      }
    }
    if (!S.sim && Math.random() < 0.3) { const a = Math.random() * TAU, r = Math.random() * R; puff('spark', P.x + Math.sin(a) * r, 0.2, P.z + Math.cos(a) * r, 0xbfeeff, 1, 0.3, 0.1, 1, 1.2, 0.4); }
  }
  // shield bubble
  ward.visible = L('shield') > 0 && P.shieldReady && !S.sim;
  if (ward.visible) { ward.position.set(P.x, 1.15, P.z); ward.rotation.y += dt * 0.4; ward.scale.setScalar(1.45 + Math.sin(t * 4) * 0.03); }
}


/* =========================================================
   FLOW FIELD — BFS from the hero so enemies path around obstacles
   ========================================================= */
const FF = { N: 64, off: 32, dist: new Int32Array(64 * 64), block: new Uint8Array(64 * 64), queue: new Int32Array(64 * 64), t: 0 };
function ffInit() {
  const { N, off } = FF;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i - off + 0.5, z = j - off + 0.5;
    let b = Math.hypot(x, z) > ARENA - 0.4;
    if (!b) for (const o of obstacles) if (Math.hypot(x - o.x, z - o.z) < o.r + 0.45) { b = true; break; }
    FF.block[j * N + i] = b ? 1 : 0;
  }
}
const ffCell = (x, z) => { const i = Math.floor(x + FF.off), j = Math.floor(z + FF.off); return i < 0 || j < 0 || i >= FF.N || j >= FF.N ? -1 : j * FF.N + i; };
const NB = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
function ffCompute() {
  const { N, dist, block, queue } = FF;
  dist.fill(-1);
  let start = ffCell(P.x, P.z); if (start < 0) return;
  let head = 0, tail = 0;
  dist[start] = 0; queue[tail++] = start;
  while (head < tail) {
    const c = queue[head++], ci = c % N, cj = (c / N) | 0, d = dist[c];
    for (let k = 0; k < 8; k++) {
      const ni = ci + NB[k][0], nj = cj + NB[k][1];
      if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue;
      const n = nj * N + ni;
      if (dist[n] !== -1 || block[n]) continue;
      if (k >= 4 && (block[cj * N + ni] || block[nj * N + ci])) continue; // no corner cutting
      dist[n] = d + 1; queue[tail++] = n;
    }
  }
}
// returns [dx,dz] toward the hero along the field, or null to go straight
function ffDir(x, z) {
  const c = ffCell(x, z); if (c < 0) return null;
  const { N, dist } = FF, ci = c % N, cj = (c / N) | 0;
  let best = dist[c] >= 0 ? dist[c] : 1e9, bi = -1, bj = -1;
  for (let k = 0; k < 8; k++) {
    const ni = ci + NB[k][0], nj = cj + NB[k][1];
    if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue;
    const d = dist[nj * N + ni];
    if (d >= 0 && d < best) { best = d; bi = ni; bj = nj; }
  }
  if (bi < 0) return null;
  const tx = bi - FF.off + 0.5 - x, tz = bj - FF.off + 0.5 - z, l = Math.hypot(tx, tz) || 1;
  return [tx / l, tz / l];
}
// bot helper: hero heads toward the neighbour cell that is one step further along the target's path
function ffDirFrom(tx, tz) {
  const c = ffCell(P.x, P.z), t = ffCell(tx, tz); if (c < 0 || t < 0 || FF.dist[t] < 0) return null;
  const { N, dist } = FF, ci = c % N, cj = (c / N) | 0;
  let best = -1, bi = -1, bj = -1;
  for (let k = 0; k < 8; k++) { const ni = ci + NB[k][0], nj = cj + NB[k][1]; if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue; const d = dist[nj * N + ni]; if (d < 0 || d > dist[t]) continue;
    const sc = -Math.hypot(ni - FF.off + 0.5 - tx, nj - FF.off + 0.5 - tz); if (bi < 0 || sc > best) { best = sc; bi = ni; bj = nj; } }
  if (bi < 0) return null;
  const x = bi - FF.off + 0.5 - P.x, z = bj - FF.off + 0.5 - P.z, l = Math.hypot(x, z) || 1; return [x / l, z / l];
}
function clearLine(x0, z0, x1, z1, pad) {
  const dx = x1 - x0, dz = z1 - z0, L2 = dx * dx + dz * dz || 1;
  for (const o of obstacles) {
    const t = clamp(((o.x - x0) * dx + (o.z - z0) * dz) / L2, 0, 1), px = x0 + dx * t - o.x, pz = z0 + dz * t - o.z;
    if (px * px + pz * pz < (o.r + pad) ** 2) return false;
  }
  return true;
}
/* =========================================================
   ENEMY AI
   ========================================================= */
function enemyAttackPlayer(e) {
  if (e.dying || e.spawnT > 0) return;
  const d = Math.hypot(P.x - e.x, P.z - e.z);
  if (d < e.r + 0.5) hurtPlayer(e.dmg, e.x, e.z);
}
function shootAt(e, kind, speed, dmg, spread = 0, lead = true) {
  const d = Math.hypot(P.x - e.x, P.z - e.z), tt = lead ? d / speed : 0;
  const tx = P.x + P.vx * tt * 0.6, tz = P.z + P.vz * tt * 0.6;
  const a = angTo(tx - e.x, tz - e.z) + spread;
  eproj.push(makeProj(kind, e.x + Math.sin(a) * e.r, kind === 'rock' ? 2.2 : 1.3, e.z + Math.cos(a) * e.r, a, speed, { dmg, life: 3, r: kind === 'rock' ? 0.55 : 0.3 }));
}
function bossAI(e, dt, d, dirx, dirz) {
  const enr = e.hp < e.maxHp * 0.5;
  if (enr && !e.enraged) { e.enraged = true; banner(e.def.name.replace('The ', '') + ' is enraged!', 'Attacks come faster', 2); sfx(e.type === 'golem' ? 'roarGolem' : 'roarOgre', e.x, e.z, { rate: 1.12 }); audio.enrage(); audio.dip(0.4, 1); S.shake = 0.5; }
  const cdMul = enr ? 0.68 : 1;
  let move = 1;
  e.st -= dt;
  switch (e.state) {
    case 'chase':
      e.cd -= dt;
      if (e.cd <= 0) {
        if (e.type === 'ogre') {
          if (d < 7 || Math.random() < 0.4) { e.state = 'slam'; e.st = 0.95; sfx('grunt', e.x, e.z); telegraph(e.x, e.z, 5, 0.95, () => { if (e.dying) return; bossSlam(e, 5, 1.25); }); }
          else { e.state = 'wind'; e.st = 0.65; sfx('grunt', e.x, e.z, { rate: 1.2 }); e.lockA = angTo(P.x - e.x, P.z - e.z); teleLine(e.x, e.z, e.lockA, 13, e.r * 1.6, 0.65); }
        } else {
          const opts = ['slam', 'volley', 'spikes', 'summon'].filter(o => o !== e.last);
          const c = d < 6 ? 'slam' : pick(opts); e.last = c;
          if (c === 'slam') { e.state = 'slam'; e.st = 1.1; telegraph(e.x, e.z, 6.5, 1.1, () => { if (e.dying) return; bossSlam(e, 6.5, 1.3); }); }
          else if (c === 'volley') { e.state = 'cast'; e.st = 0.8; sfx('grunt', e.x, e.z, { rate: 0.7 }); later(0.8, () => { if (e.dying) return; sfx('slam', e.x, e.z); const n = enr ? 18 : 14, off = Math.random(); for (let i = 0; i < n; i++) eproj.push(makeProj('rock', e.x, 2.2, e.z, (i + off) / n * TAU, 8.5, { dmg: Math.round(e.dmg * 0.6), life: 4, r: 0.55 })); for (let k = 0; k < 3; k++) later(k * 0.25, () => { if (!e.dying) shootAt(e, 'rock', 13, Math.round(e.dmg * 0.6)); }); S.shake = 0.3; }); }
          else if (c === 'spikes') { e.state = 'cast'; e.st = 1.2; for (let k = 0; k < (enr ? 4 : 3); k++) later(k * 0.42, () => { if (e.dying) return; const x = P.x + P.vx * 0.3, z = P.z + P.vz * 0.3; telegraph(x, z, 2.2, 0.75, () => { if (e.dying) return; spikeFX(x, z, 2.2); if (Math.hypot(P.x - x, P.z - z) < 2.6) hurtPlayer(Math.round(e.dmg * 0.8), x, z); sfx('spikes', x, z); }); }); }
          else { e.state = 'cast'; e.st = 0.9; for (let k = 0; k < (enr ? 6 : 4); k++) { const a = k / 4 * TAU + Math.random(); let x = e.x + Math.sin(a) * (e.r + 2.5), z = e.z + Math.cos(a) * (e.r + 2.5); const o = { x, z }; collide(o, 0.6); queueSpawn(pick(['goblin', 'slime', 'bat']), o.x, o.z); } banner('', 'The Golem King calls for help', 1.4, true); }
        }
        e.cd = (e.type === 'ogre' ? 3.0 : 2.9) * cdMul;
      }
      break;
    case 'slam': case 'cast': move = 0; if (e.st <= 0) e.state = 'chase'; break;
    case 'wind': move = 0; e.face = e.lockA; if (e.st <= 0) { e.state = 'dash'; e.st = 0.8; sfx('swingHammer', e.x, e.z, { rate: 0.75, vol: 1.3 }); } break;
    case 'dash': move = 0; e.x += Math.sin(e.lockA) * 15 * dt; e.z += Math.cos(e.lockA) * 15 * dt; e.face = e.lockA; if (!S.sim && Math.random() < 0.5) { puff('smoke', e.x, 0.4, e.z, 0xc0a880, 2, 1.5, 1.6, 0.7, 0.8, 0, 0.8); burst(e.x, 0.2, e.z, 0xc9b48a, 1, 3, 0.25, 0.5, 4); } if (e.st <= 0) e.state = 'chase'; break;
  }
  return move;
}
function bossSlam(e, r, mul) {
  slamFX(e.x, e.z, r, e.type === 'golem' ? 0x7fe8ff : 0xffc060);
  burst(e.x, 0.3, e.z, [0xc9b48a, 0xa58a5c, 0x8a8fa0], 30, 9, 0.3, 0.7, 6);
  S.shake = Math.max(S.shake, 0.6); sfx('bigBoom', e.x, e.z); audio.dip(0.5, 0.25);
  if (Math.hypot(P.x - e.x, P.z - e.z) < r + 0.4) hurtPlayer(Math.round(e.dmg * mul), e.x, e.z);
}

function updateEnemies(dt, t) {
  const n = enemies.length;
  for (let i = 0; i < n; i++) {
    const e = enemies[i];
    if (e.dying) continue;
    e.flash -= dt; e.orbCd -= dt;
    if (e.spawnT > 0) e.spawnT -= dt;
    const dx = P.x - e.x, dz = P.z - e.z, d = Math.hypot(dx, dz) || 0.001, dirx = dx / d, dirz = dz / d;
    let mx = dirx, mz = dirz, move = 1;
    if (d > 2.5 && !clearLine(e.x, e.z, P.x, P.z, e.r * 0.8)) { const f = ffDir(e.x, e.z); if (f) { mx = f[0]; mz = f[1]; } }
    if (e.stun > 0) { e.stun -= dt; move = 0; }
    else if (e.boss) move = bossAI(e, dt, d, dirx, dirz);
    else if (e.type === 'archer') {
      if (d < 6) { mx = -dirx; mz = -dirz; } else if (d < 10.5 && clearLine(e.x, e.z, P.x, P.z, 0.3)) { mx = -dirz * 0.5; mz = dirx * 0.5; if (Math.sin(e.seed + t * 0.5) < 0) { mx = -mx; mz = -mz; } }
      e.atkCd -= dt;
      if (e.atkCd <= 0 && d < 13) { e.atkCd = rand(2.1, 2.9); e.aim = 0.35; later(0.35, () => { if (!e.dying && e.stun <= 0) { shootAt(e, 'earrow', 12, e.dmg); sfx('bowEnemy', e.x, e.z); } }); }
      if (e.aim > 0) { e.aim -= dt; move = 0; }
    } else if (e.type === 'bat') {
      const w = Math.sin(t * 3 + e.seed) * 0.7; const c = Math.cos(w), s = Math.sin(w);
      const bx = mx, bz = mz; mx = bx * c - bz * s; mz = bx * s + bz * c;
    }
    // obstacle steering
    if (move) {
      for (const o of obstacles) {
        const ox = e.x - o.x, oz = e.z - o.z, od = Math.hypot(ox, oz);
        if (od < o.r + e.r + 1.0 && od > 0.001) {
          const nx = ox / od, nz = oz / od;
          if (mx * nx + mz * nz < 0) { let tx = -nz, tz = nx; if (tx * mx + tz * mz < 0) { tx = -tx; tz = -tz; } mx += tx * 0.9; mz += tz * 0.9; }
        }
      }
      const ml = Math.hypot(mx, mz) || 1; mx /= ml; mz /= ml;
    }
    const spd = e.spd * (1 - e.slow) * (e.enraged ? 1.2 : 1) * move * (e.spawnT > 0 ? 0 : 1);
    e.x += (mx * spd + e.kx) * dt; e.z += (mz * spd + e.kz) * dt;
    const kd = Math.exp(-7 * dt); e.kx *= kd; e.kz *= kd;
    e.slow = 0;
    if (move && spd > 0) e.face = angLerp(e.face, e.type === 'archer' && d < 13 ? angTo(dx, dz) : angTo(mx, mz), 1 - Math.exp(-10 * dt));
    else if (e.type === 'archer' || (e.boss && e.state !== 'dash' && e.state !== 'wind')) e.face = angLerp(e.face, angTo(dx, dz), 1 - Math.exp(-6 * dt));
    e.ph += dt * (spd * 2.2 + 1);
    enemyAttackPlayer(e);
    // stuck safety net: no progress toward the hero for 5s -> reappear nearby
    if (e.spawnT <= 0 && e.stun <= 0 && e.state === 'chase') {
      const want = e.type === 'archer' ? 12 : e.r + 1.5;
      if (d < want || d < (e.bestD ?? 1e9) - 1) { e.bestD = d; e.stuckT = 0; }
      else if ((e.stuckT = (e.stuckT || 0) + dt) > 5) {
        burst(e.x, 0.5, e.z, [0xb05cff, 0x7a2cff], 8, 3, 0.15, 0.4, 3);
        const [nx, nz] = findSpawn(e.boss ? 9 : 7, e.boss ? 12 : 10); e.x = nx; e.z = nz; e.kx = e.kz = 0;
        e.stuckT = 0; e.bestD = 1e9; e.spawnT = 0.35;
      }
    }
  }
  // separation (pairwise; n is capped)
  for (let i = 0; i < n; i++) {
    const a = enemies[i]; if (a.dying) continue;
    for (let j = i + 1; j < n; j++) {
      const b = enemies[j]; if (b.dying) continue;
      const dx = b.x - a.x, dz = b.z - a.z, m = a.r + b.r;
      if (Math.abs(dx) > m || Math.abs(dz) > m) continue;
      const d = Math.hypot(dx, dz);
      if (d < m && d > 1e-4) {
        const push = (m - d), tm = a.mass + b.mass, nx = dx / d, nz = dz / d;
        a.x -= nx * push * (b.mass / tm); a.z -= nz * push * (b.mass / tm);
        b.x += nx * push * (a.mass / tm); b.z += nz * push * (a.mass / tm);
      } else if (d <= 1e-4) { b.x += 0.05; }
    }
  }
  for (const e of enemies) {
    if (e.dying) continue;
    // keep off the player
    const dx = e.x - P.x, dz = e.z - P.z, d = Math.hypot(dx, dz), m = e.r + 0.42;
    if (d < m && d > 1e-4) { e.x = P.x + dx / d * m; e.z = P.z + dz / d * m; }
    collide(e, e.r * 0.9);
    if (!Number.isFinite(e.x) || !Number.isFinite(e.z)) { e.x = 0; e.z = -20; S.errors++; }
  }
}

const setLimb = (o, x, y, z, k) => { o.rotation.x = lerp(o.rotation.x, x, k); o.rotation.y = lerp(o.rotation.y, y, k); o.rotation.z = lerp(o.rotation.z, z, k); };
function animateEnemies(dt, t) {
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    if (e.dying) {
      e.dying -= dt;
      if (e.dying <= 0) { freeEnemy(e); enemies.splice(i, 1); continue; }
      if (S.sim) continue;
      // topple back while burning away from the edges
      const q = 1 - e.dying / e.dieT, u = e.mat.userData.u;
      u.uFlash.value = Math.max(0, 0.8 - q * 4); u.uDis.value = clamp((q - 0.12) / 0.88, 0, 1) * 0.95 + 0.02;
      e.x += e.kx * dt * 0.6; e.z += e.kz * dt * 0.6; e.g.position.set(e.x, e.type === 'bat' ? -q * 0.8 : Math.sin(Math.min(1, q * 2) * Math.PI) * (e.boss ? 0 : 0.35), e.z);
      e.g.rotation.x = -easeOut(Math.min(1, q * 1.4)) * (e.type === 'slime' ? 0 : 1.25); const f = e.type === 'slime' ? q * 0.6 : 0; e.g.scale.set(e.scale * (1 + f), e.scale * (1 - f), e.scale * (1 + f));
      if (Math.random() < dt * (e.boss ? 60 : 16)) puff('spark', e.x + rand(-e.r, e.r), rand(0.1, e.h * 0.6), e.z + rand(-e.r, e.r), 0xffa040, 1, 0.5, e.boss ? 0.26 : 0.13, 0.8, 1.8, -0.5);
      continue;
    }
    if (S.sim) continue;
    const appear = e.spawnT > 0 ? 1 - e.spawnT / 0.35 : 1, a1 = easeOut(appear), hit = Math.max(0, e.flash) / 0.1, sq = e.boss ? 0.03 : 0.14, back = appear < 1 ? 1 + Math.sin(appear * Math.PI) * 0.25 : 1;
    e.g.scale.set(e.scale * Math.max(0.01, a1) * (1 + hit * sq), e.scale * Math.max(0.01, a1) * back * (1 - hit * sq), e.scale * Math.max(0.01, a1) * (1 + hit * sq));
    e.g.position.set(e.x, 0, e.z); e.g.rotation.y = e.face; e.g.rotation.x = -hit * (e.boss ? 0.02 : 0.16);
    const u = e.mat.userData.u; u.uFlash.value = hit * (e.boss ? 0.16 : e.elite || e.type === 'brute' ? 0.3 : 0.5);
    if (e.enraged) { const g = 0.45 + 0.25 * Math.sin(t * 8); u.uGlowC.value.setRGB(g * 1.5, g * 0.2, g * 0.1); if (Math.random() < dt * 14) puff('spark', e.x + rand(-1, 1) * e.r, rand(0.3, 1) * e.h * 0.7, e.z + rand(-1, 1) * e.r, 0xff5a2a, 1, 0.4, 0.2, 0.9, 1.8, -0.6); }
    const p = e.parts, s = Math.sin(e.ph), k = 1 - Math.exp(-16 * dt), near = Math.hypot(P.x - e.x, P.z - e.z) < e.r + 1.3;
    if (e.type === 'slime') {
      const c = Math.sin(e.ph * 0.9), h = Math.abs(c), sy = 0.78 + 0.42 * h;
      p.body.scale.set(1.16 - 0.24 * h, sy, 1.16 - 0.24 * h); p.body.position.y = h * h * 0.42; p.body.rotation.x = Math.cos(e.ph * 1.8) * 0.12;
      if (h < 0.12 && !e.sq) { e.sq = true; puff('smoke', e.x, 0.1, e.z, 0x9ac070, 1, 0.6, 0.6, 0.4, 0.2); } else if (h > 0.5) e.sq = false;
    } else if (e.type === 'bat') {
      const f = t * 17 + e.seed; p.wl.rotation.z = -Math.sin(f) * 0.75 - 0.1; p.wr.rotation.z = Math.sin(f) * 0.75 + 0.1; p.wl.userData.o.rotation.z = -Math.sin(f - 1) * 0.7; p.wr.userData.o.rotation.z = Math.sin(f - 1) * 0.7;
      p.body.position.y = 1.35 + Math.sin(t * 4 + e.seed) * 0.2 - Math.sin(f) * 0.05; p.body.rotation.x = 0.2; p.body.rotation.z = Math.sin(t * 3 + e.seed) * 0.25;
    } else if (p.legL) {
      const st = e.stun > 0 ? 0 : 1, w = e.boss ? 0.45 : 0.75;
      let bx = e.type === 'goblin' ? 0.16 : 0.05, by = -s * 0.12 * st, L1 = [-s * w * 0.75 * st, 0, -0.12], R1 = [s * w * 0.75 * st, 0, 0.12];
      setLimb(p.legL, s * w * st, 0, 0, k); setLimb(p.legR, -s * w * st, 0, 0, k);
      p.body.position.y = Math.abs(Math.cos(e.ph)) * p.bob * st; p.body.rotation.z = lerp(p.body.rotation.z, s * 0.06 * st, k);
      if (near && !e.boss && e.type !== 'archer') { const q = Math.sin(t * 9 + e.seed); R1 = [-1.5 + q * 1.1, 0.2, 0.1]; bx += 0.12 + q * 0.12; by = q * 0.25; }
      if (e.type === 'archer') { L1 = [-1.45, 0.15, 0]; R1 = e.aim > 0 ? [-1.4, -0.55, 0] : [-0.8, -0.3, 0]; if (e.aim > 0) by = 0.35; }
      if (e.boss) {
        if (e.state === 'slam') { const q = 1 - Math.max(0, e.st) / (e.type === 'ogre' ? 0.95 : 1.1), v = q < 0.85 ? -3.0 * easeOut(Math.min(1, q * 1.35)) : lerp(-3.0, -0.5, (q - 0.85) / 0.15); L1 = [v, 0, 0.12]; R1 = [v, 0, -0.12]; bx = q < 0.85 ? -0.28 * q : 0.4; }
        else if (e.state === 'cast') { L1 = [-2.6 + Math.sin(t * 9) * 0.1, 0, -0.5]; R1 = [-2.6 - Math.sin(t * 9) * 0.1, 0, 0.5]; bx = -0.18; if (Math.random() < dt * 30) puff('spark', e.x + rand(-2, 2), rand(1, 5), e.z + rand(-2, 2), e.type === 'golem' ? 0x6fe8ff : 0xffb040, 1, 0.6, 0.24, 0.6, 2.4, -1); }
        else if (e.state === 'wind') { bx = 0.38; R1 = [-2.3, 0.3, 0.2]; }
        else if (e.state === 'dash') { bx = 0.55; R1 = [-1.5, 0.2, 0]; L1 = [-1.2, -0.2, 0]; }
        if (p.core) { p.core.rotation.y += dt * 2; p.core.scale.setScalar(1 + Math.sin(t * 5) * 0.08); p.orbit.rotation.y += dt * (e.enraged ? 1.8 : 0.7); p.orbit.children.forEach((c, j) => { c.position.y = Math.sin(t * 1.6 + j * 1.3) * 0.7; }); }
        const step = Math.floor(e.ph / Math.PI); if (step !== e.step && e.state === 'chase' && st) { e.step = step; sfx('bossStep', e.x, e.z, { rate: e.type === 'golem' ? 0.8 : 1 }); puff('smoke', e.x, 0.2, e.z, 0xb8a27c, 4, 1.8, 1.1, 0.6, 0.5, 0, e.r * 0.7); if (Math.hypot(P.x - e.x, P.z - e.z) < 12) S.shake = Math.max(S.shake, 0.13); }
      }
      setLimb(p.armL, L1[0], L1[1], L1[2], k); setLimb(p.armR, R1[0], R1[1], R1[2], k); p.body.rotation.x = lerp(p.body.rotation.x, bx, k); p.body.rotation.y = lerp(p.body.rotation.y, by, k);
      p.head.rotation.x = -p.body.rotation.x * 0.7; p.head.rotation.y = Math.sin(t * 1.3 + e.seed) * 0.12;
    }
    if (p.head) p.head.rotation.z = e.stun > 0 ? Math.sin(t * 20) * 0.18 : 0;
    if (e.stun > 0 && Math.random() < dt * 10) puff('spark', e.x + rand(-0.4, 0.4), e.h + 0.2, e.z + rand(-0.4, 0.4), 0xffe060, 1, 0.8, 0.14, 0.5, 0.6);
  }
}

function killEnemy(e) {
  e.dying = e.dieT = e.boss ? 1.3 : 0.55; S.kills++;
  const col = e.type === 'slime' ? [0x6cc24a, 0x9be05a] : e.type === 'bat' ? [0x4a3560, 0x6a4c86] : e.type === 'archer' ? [0xe8e2d0, 0xcfc8b5] : e.type === 'golem' ? [0x8a8fa0, 0x6ff0ff] : [0x7bb04a, 0x8a5a3a, 0xb0714c];
  burst(e.x, e.h * 0.5, e.z, col, e.boss ? 60 : e.elite ? 22 : 9, e.boss ? 10 : 6, e.boss ? 0.4 : 0.18, 0.7, 5);
  puff('smoke', e.x, e.h * 0.3, e.z, 0x8a7a86, e.boss ? 14 : 3, e.r * 2, e.r * 2.2, 0.7, 1, -0.5, e.r * 0.6);
  sfx({ slime: 'dieSlime', bat: 'dieBat', archer: 'dieBone', brute: 'dieBrute' }[e.type] || (e.boss ? 'bossDie' : 'dieGoblin'), e.x, e.z, { rate: e.elite ? 0.8 : 1 });
  if (L('vamp')) heal(L('vamp'), false);
  if (e.elite) { S.hitStop = 0.06; ringFX(e.x, e.z, 2.5, 0xffc23d, 0.4); }
  if (e.boss) {
    S.hitStop = 0.25; S.shake = 0.9; S.boss = null; sfx('bigBoom', e.x, e.z); audio.dip(0.15, 1.6);
    slamFX(e.x, e.z, 8, 0xffd166); glowFX(e.x, 2, e.z, 0xffd166, 16, 0.9); flashLight(e.x, 3, e.z, 0xffc060, 260, 1);
    banner(e.def.name.replace('The ', '') + ' falls!', '', 2);
    // cancel its pending telegraphs is handled by e.dying checks
  }
  rollDrops(e);
}

/* =========================================================
   PICKUPS
   ========================================================= */
function availSkills() { return SKILL_KEYS.filter(k => L(k) < SKILL_MAX); }
function dropHeart(x, z) {
  const g = heartMesh();
  addPickup('heart', null, x, z, g);
}
function dropSkill(x, z, key) {
  const av = availSkills(); if (!av.length) { dropHeart(x, z); return; }
  key = key || pick(av);
  const col = new THREE.Color(SKILLS[key].color);
  const g = gemMesh(col.getHex());
  addPickup('skill', key, x, z, g);
}
function dropWeapon(x, z, type, lvl, lock = false) {
  if (!type) { const others = WEAPON_KEYS.filter(k => k !== P.weapon.type); type = Math.random() < 0.8 ? pick(others) : P.weapon.type; }
  lvl = lvl || Math.max(1, 1 + Math.floor((S.wave - 1) / 3));
  const g = new THREE.Group();
  const w = weaponMesh(type, lvl), tc = [0xffe0a0, 0x7fd0ff, 0xffb83d][tierOf(lvl)]; w.rotation.x = Math.PI; w.position.y = type === 'spear' ? -1.0 : type === 'staff' ? -0.6 : type === 'bow' ? 0.1 : -0.55; if (type === 'bow') w.rotation.x = Math.PI / 2; w.scale.setScalar(0.9);
  const holder = new THREE.Group(); holder.add(w); g.add(holder);
  const beam = fxMesh(K.PILLAR, tc, 0.9); beam.scale.set(2, 6.5, 1); beam.position.y = -0.95; g.add(beam);
  const ring = fxMesh(K.RUNE, tc, 1); ring.userData.u.uA.value.x = 10; ring.scale.setScalar(1.15); ring.position.y = -0.92; g.add(ring);
  const pk = addPickup('weapon', type, x, z, g);
  pk.spin = holder; pk.lvl = lvl; pk.lock = lock; pk.delay = lock ? 1.2 : 0.4;
  if (!S.sim) {
    const lab = document.createElement('div'); lab.className = 'wlabel';
    lab.innerHTML = `${icon(type)}<span>${esc(WEAPONS[type].name)} <b>Lv ${lvl}</b></span>`;
    labelsEl.appendChild(lab); pk.label = lab;
  }
  S.waveWeaponDrop = true;
}
function addPickup(kind, key, x, z, g) {
  const o = { x, z }; collide(o, 0.4);
  const pk = { kind, key, x: o.x, z: o.z, g, spin: g, t: Math.random() * 6, delay: 0.3, vy: 5, y: 0.2, label: null };
  g.position.set(pk.x, 1, pk.z);
  scene.add(g);
  pickups.push(pk);
  return pk;
}
function removePickup(i) { const pk = pickups[i]; scene.remove(pk.g); releaseAll(pk.g); if (pk.label) pk.label.remove(); pickups.splice(i, 1); }
function rollDrops(e) {
  const x = e.x, z = e.z;
  if (e.boss) {
    dropWeapon(x + 1.5, z);
    dropSkill(x - 1.4, z + 0.5); dropSkill(x, z + 1.6); dropHeart(x, z - 1.5); dropHeart(x - 1, z - 1);
    return;
  }
  if (e.elite) { dropSkill(x, z); if (Math.random() < 0.4) dropWeapon(x + 1, z); else if (Math.random() < 0.5) dropHeart(x + 0.8, z); return; }
  const r = Math.random();
  if (r < 0.022) dropWeapon(x, z);
  else if (r < 0.022 + 0.05) dropSkill(x, z);
  else if (r < 0.022 + 0.05 + 0.045) dropHeart(x, z);
}
function collect(pk) {
  if (pk.kind === 'heart') { heal(22); sfx('heal'); burst(P.x, 1.2, P.z, [0xff4d6d, 0xffb3c1], 8, 3, 0.12, 0.5, 3); }
  else if (pk.kind === 'skill') { gainSkill(pk.key); }
  else if (pk.kind === 'weapon') {
    const cur = P.weapon;
    if (pk.key === cur.type) {
      if (cur.lvl < W_MAX) { cur.lvl = Math.min(W_MAX, Math.max(cur.lvl + 1, pk.lvl)); toast(`${WEAPONS[cur.type].name} upgraded to Lv ${cur.lvl}`, cur.type); }
      else { heal(30); toast(`${WEAPONS[cur.type].name} is maxed. Healed instead`, cur.type); }
    } else {
      const old = { ...cur };
      P.weapon = { type: pk.key, lvl: pk.lvl };
      dropWeapon(P.x, P.z, old.type, old.lvl, true);
      toast(`Equipped ${WEAPONS[pk.key].name} Lv ${pk.lvl}`, pk.key);
    }
    P.atkT = 0.1;
    equipHeroWeapon(); updateWeaponCard();
    sfx('equip'); audio.jingle('levelup'); ringFX(P.x, P.z, 1.8, 0xffd166, 0.4);
    burst(P.x, 1.2, P.z, [0xffd166, 0xffffff], 14, 4, 0.14, 0.5, 4);
  }
}
function gainSkill(key) {
  if (L(key) >= SKILL_MAX) { heal(20); return; }
  P.skills[key] = L(key) + 1;
  if (key === 'vital') { P.maxHp += 20; heal(20, false); }
  if (key === 'shield' && L('shield') === 1) { P.shieldReady = true; }
  if (key === 'dragon' && L('dragon') === 1) { dragon.x = P.x; dragon.z = P.z; }
  syncOrbs(); renderSkills();
  toast(`${SKILLS[key].name} Lv ${L(key)}`, key, SKILLS[key].color);
  audio.jingle(L(key) === SKILL_MAX ? 'levelup' : S.phase === 'boon' ? 'pick' : 'skill');
  burst(P.x, 1.2, P.z, [SKILLS[key].color, '#ffffff'].map(c => new THREE.Color(c).getHex()), 14, 4, 0.14, 0.5, 4);
}
function updatePickups(dt, vacuum) {
  const mag = 2 + 1.5 * L('magnet');
  for (let i = pickups.length - 1; i >= 0; i--) {
    const pk = pickups[i];
    pk.t += dt; pk.delay -= dt;
    if (pk.y < 1 || pk.vy > 0) { pk.vy -= 18 * dt; pk.y = Math.max(1, pk.y + pk.vy * dt); if (pk.y === 1) pk.vy = 0; }
    const dx = P.x - pk.x, dz = P.z - pk.z, d = Math.hypot(dx, dz);
    if (pk.kind !== 'weapon' && pk.delay <= 0 && (d < mag || vacuum)) { const sp = (vacuum ? 18 : 12) * dt; const k = Math.min(1, sp / Math.max(d, 0.01)); pk.x += dx * k; pk.z += dz * k; }
    if (pk.kind === 'weapon' && pk.lock && d > 1.8) pk.lock = false;
    pk.g.position.set(pk.x, pk.y + Math.sin(pk.t * 3) * 0.12, pk.z);
    pk.spin.rotation.y += dt * 2; if (!S.sim && Math.random() < dt * 3) puff('spark', pk.x + rand(-0.4, 0.4), pk.y + rand(-0.4, 0.5), pk.z + rand(-0.4, 0.4), pk.kind === 'heart' ? 0xff8fa8 : 0xffe2a0, 1, 0.2, 0.12, 0.9, 0.9, -0.2);
    if (pk.delay <= 0 && !pk.lock && d < (pk.kind === 'weapon' ? 1.1 : 0.9) && P.hp > 0) { collect(pk); removePickup(i); }
  }
}

/* =========================================================
   WAVES & FLOW
   ========================================================= */
function buildQueue(w) {
  const q = [];
  for (const [k, n] of Object.entries(WAVES[w - 1].mix)) for (let i = 0; i < n; i++) q.push(k);
  return shuffle(q);
}
function startRun(weapon, from) {
  resetWorld(); S.run++;
  S.startWeapon = weapon;
  Object.assign(P, { x: 0, z: 8, vx: 0, vz: 0, face: Math.PI, hp: 100, maxHp: 100, inv: 0, dashT: 0, dashCd: 0, atkT: 0.5, animT: 9, skills: {}, shieldReady: false, shieldT: 0, orbA: 0, lightT: 2, frostT: 0, dragonT: 1, weapon: { type: weapon, lvl: 1 } });
  Object.assign(S, { wave: 0, time: 0, kills: 0, dmgDealt: 0, paused: false, boss: null, hitStop: 0, shake: 0 });
  if (from) {
    P.weapon = { ...from.weapon }; P.skills = { ...from.skills }; P.maxHp = from.maxHp; P.hp = Math.max(1, from.hp);
    S.wave = from.wave - 1; S.kills = from.kills; S.time = from.time; S.dmgDealt = from.dmg || 0;
    if (L('shield')) P.shieldReady = true;
  }
  dragon.x = P.x; dragon.z = P.z;
  equipHeroWeapon(); syncOrbs(); renderSkills(); updateWeaponCard();
  showScreen(null); $('hud').hidden = false;
  nextWave();
}
function resetWorld() {
  enemies.forEach(freeEnemy); enemies = [];
  for (let i = pproj.length - 1; i >= 0; i--) removeProj(pproj, i);
  for (let i = eproj.length - 1; i >= 0; i--) removeProj(eproj, i);
  for (let i = pickups.length - 1; i >= 0; i--) removePickup(i);
  clearFx();
  teles.forEach(t => { scene.remove(t.g); releaseAll(t.g); }); teles = [];
  pending.forEach(dropPending); pending = [];
  timers = [];
  nums.forEach(n => { n.life = 0; n.el.style.display = 'none'; });
  clearParticles();
  $('boss').hidden = true;
}
function nextWave() {
  S.wave++;
  if (S.wave > WAVES.length) { victory(); return; }
  const W = WAVES[S.wave - 1];
  S.queue = buildQueue(S.wave); S.waveTotal = S.queue.length + (W.boss ? 1 : 0); S.spawnT = 0.6; S.bossSpawned = !W.boss; S.waveWeaponDrop = false;
  S.phase = 'intro'; S.phaseT = 2.0; setMood(WAVE_MOOD[S.wave]);
  banner(`Wave ${S.wave}`, W.sub, 2.0);
  const tune = waveSong(S.wave), fresh = audio.mixer?.cur?.name !== tune; audio.song(tune, { wait: fresh ? 1.1 : 0 }); audio.jingle('wave');
  S.checkpoint = { wave: S.wave, weapon: { ...P.weapon }, skills: { ...P.skills }, hp: Math.round(P.hp), maxHp: P.maxHp, kills: S.kills, time: Math.round(S.time), dmg: S.dmgDealt };
  saveBest();
}
function updateFlow(dt) {
  if (S.phase === 'intro') { S.phaseT -= dt; if (S.phaseT <= 0) { S.phase = 'fight'; S.phaseT = 0; } }
  if (S.phase === 'fight') {
    S.phaseT += dt;
    const W = WAVES[S.wave - 1];
    if (!S.bossSpawned && S.phaseT > 1.2) {
      S.bossSpawned = true;
      const [x, z] = findSpawn(10, 13);
      queueSpawn(W.boss, x, z);
      banner(ENEMIES[W.boss].name, 'Boss', 2.4); sfx(W.boss === 'golem' ? 'roarGolem' : 'roarOgre', x, z, { delay: 0.5, vol: 1.2 }); audio.jingle('boss'); audio.dip(0.45, 1.6); S.shake = 0.5;
    }
    const alive = living().length;
    const maxAlive = Math.min(60, 20 + 4 * S.wave);
    S.spawnT -= dt;
    if (S.queue.length && S.spawnT <= 0 && alive + pending.length < maxAlive) {
      S.spawnT = Math.max(0.3, 1.15 - 0.09 * S.wave);
      const pack = Math.min(S.queue.length, 1 + Math.floor(Math.random() * (1 + S.wave / 3)));
      const [cx, cz] = findSpawn();
      for (let i = 0; i < pack; i++) {
        const type = S.queue.pop();
        const o = { x: cx + rand(-1.6, 1.6), z: cz + rand(-1.6, 1.6) }; collide(o, 0.8);
        const elite = S.wave >= 3 && type !== 'bat' && Math.random() < 0.03 * S.wave;
        queueSpawn(type, o.x, o.z, { elite });
      }
    }
    if (!S.queue.length && !pending.length && alive === 0 && S.bossSpawned) {
      S.phase = 'cleared'; S.phaseT = 2.0;
      eproj.slice().forEach(() => removeProj(eproj, eproj.length - 1));
      banner(`Wave ${S.wave} cleared`, S.wave === WAVES.length ? '' : 'The village holds', 1.8);
      heal(Math.round(P.maxHp * 0.12));
      if (!S.waveWeaponDrop && S.wave % 2 === 0 && S.wave < WAVES.length) { const a = rand(0, TAU); dropWeapon(P.x + Math.sin(a) * 2.5, P.z + Math.cos(a) * 2.5); }
      audio.jingle('clear');
    }
  } else if (S.phase === 'cleared') {
    S.phaseT -= dt;
    if (S.phaseT <= 0) { if (S.wave >= WAVES.length) victory(); else showBoon(); }
  }
}
function updatePending(dt) {
  for (let i = pending.length - 1; i >= 0; i--) {
    const p = pending[i]; p.t -= dt;
    if (!S.sim) { const q = 1 - p.t / p.dur; setP(p.fx, Math.min(1, q * 3)); if (Math.random() < dt * 22) puff('spark', p.x + rand(-p.r, p.r) * 0.7, 0.1, p.z + rand(-p.r, p.r) * 0.7, p.opts.elite ? 0xffb840 : 0xb060ff, 1, 0.3, 0.16, 0.7, 2.6, -0.5); }
    if (p.t <= 0) {
      dropPending(p);
      pending.splice(i, 1);
      spawnEnemy(p.type, p.x, p.z, p.opts);
      if (!S.sim) { ringFX(p.x, p.z, p.r * 1.8, 0xb05cff, 0.35); puff('smoke', p.x, 0.5, p.z, 0x6a4a90, 4, 1.4, 0.9, 0.6, 1); if (ENEMIES[p.type].boss) { slamFX(p.x, p.z, 5, 0xff6a5a); S.shake = 0.7; } }
    }
  }
}
function updateTeles(dt) {
  for (let i = teles.length - 1; i >= 0; i--) {
    const t = teles[i]; t.t += dt;
    const p = Math.min(1, t.t / t.dur); setP(t.g, p);
    if (p >= 1) { scene.remove(t.g); releaseAll(t.g); teles.splice(i, 1); if (t.onDone) t.onDone(); }
  }
}
function updateTimers(dt) {
  for (let i = 0; i < timers.length; i++) { const t = timers[i]; t.t -= dt; }
  const due = timers.filter(t => t.t <= 0); if (!due.length) return;
  timers = timers.filter(t => t.t > 0);
  due.forEach(t => t.fn());
}
/* =========================================================
   UI
   ========================================================= */
const screens = ['title', 'boon', 'pause', 'over'];
function showScreen(id) { document.body.classList.toggle('modal', !!id); screens.forEach(s => { $(s).hidden = s !== id; }); }
let bannerT = 0;
function banner(title, sub, dur = 2, small = false) {
  if (S.sim) return;
  const b = $('banner');
  b.innerHTML = (title ? `<h2>${esc(title)}</h2>` : '') + (sub ? `<p>${esc(sub)}</p>` : '');
  b.className = small ? 'small show' : 'show'; bannerT = dur;
}
function toast(text, ic, color) {
  if (S.sim) return;
  const t = document.createElement('div'); t.className = 'toast';
  t.innerHTML = `<i style="color:${color || '#f2c14e'}">${icon(ic)}</i><span>${esc(text)}</span>`;
  const box = $('toasts'); box.appendChild(t);
  while (box.children.length > 1) box.firstChild.remove();
  setTimeout(() => t.classList.add('out'), 1500); setTimeout(() => t.remove(), 1900);
}
function renderSkills() {
  $('skills').innerHTML = SKILL_KEYS.filter(k => L(k)).map(k => `<div class="chip" ${k === 'shield' ? 'id="ward"' : ''} title="${esc(SKILLS[k].name)}" style="--c:${SKILLS[k].color}">${icon(k)}<b>${L(k)}</b></div>`).join('');
}
function updateWeaponCard() {
  const { type, lvl } = P.weapon;
  $('weaponCard').innerHTML = `<div class="chip" title="${esc(WEAPONS[type].name)}">${icon(type)}<b>${lvl}</b></div>`;
}
const hudCache = {};
function setText(id, v) { if (hudCache[id] !== v) { hudCache[id] = v; $(id).textContent = v; } }
function setW(id, v) { const s = (v * 100).toFixed(1) + '%'; if (hudCache[id] !== s) { hudCache[id] = s; $(id).style.width = s; } }
function fmtTime(t) { t = Math.floor(t); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; }
function updateHUD(dt) {
  setW('hpFill', P.hp / P.maxHp); setText('hpTxt', Math.ceil(P.hp));
  setText('waveTxt', `Wave ${Math.max(1, S.wave)} / ${WAVES.length}`);
  const left = S.queue.length + pending.length + living().length + (S.bossSpawned ? 0 : 1);
  setW('waveFill', S.waveTotal ? 1 - left / S.waveTotal : 0);


  const sh = $('ward'); if (sh) sh.classList.toggle('ready', P.shieldReady);

  setW('dashFill', 1 - P.dashCd / 1.1);
  const dp = (1 - P.dashCd / 1.1).toFixed(2); if (hudCache.dp !== dp) { hudCache.dp = dp; $('dashBtn').style.setProperty('--p', dp); $('dashBtn').classList.toggle('wait', P.dashCd > 0); }
  const b = S.boss && !S.boss.dying ? S.boss : null;
  $('boss').hidden = !b || bannerT > 0; // the announcement and the bar never share the screen
  if (b) { setText('bossName', b.def.name); setW('bossFill', Math.max(0, b.hp / b.maxHp)); }
  if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) $('banner').className = ''; }
  $('hud').classList.toggle('low', P.hp / P.maxHp < 0.3);
}

function boonOptions() {
  const av = shuffle(availSkills()).slice(0, 3).map(k => ({ kind: 'skill', key: k }));
  if (P.weapon.lvl < W_MAX && (av.length < 3 || Math.random() < 0.35)) { if (av.length >= 3) av.pop(); av.push({ kind: 'temper' }); }
  while (av.length < 3) av.push({ kind: 'feast' });
  return shuffle(av);
}
function showBoon() {
  S.phase = 'boon';
  S.boonChoices = boonOptions();
  if (S.sim) return;
  $('boonCards').innerHTML = S.boonChoices.map((c, i) => {
    let name, desc, lv, color, ic;
    if (c.kind === 'skill') { const k = c.key, l = L(k); name = SKILLS[k].name; desc = SKILLS[k].desc(l + 1); lv = l ? `Lv ${l} → ${l + 1}` : 'New'; color = SKILLS[k].color; ic = k; }
    else if (c.kind === 'temper') { name = 'Temper ' + WEAPONS[P.weapon.type].name; desc = `+22% weapon damage and faster attacks (Lv ${P.weapon.lvl} → ${P.weapon.lvl + 1}).`; lv = 'Weapon'; color = '#f2c14e'; ic = 'temper'; }
    else { name = 'Feast'; desc = 'Fully restore your health.'; lv = 'Heal'; color = '#ff8fb1'; ic = 'feast'; }
    return `<button class="card" id="boon${i}" style="--c:${color}"><i>${icon(ic)}</i><b>${esc(name)}</b><em>${esc(lv)}</em><p>${esc(desc)}</p></button>`;
  }).join('');
  S.boonChoices.forEach((c, i) => { $('boon' + i).onclick = () => chooseBoon(i); });
  audio.jingle('boon');
  $('boonTitle').textContent = 'Choose a boon';
  showScreen('boon');
  if (!document.body.classList.contains('touch')) setTimeout(() => $('boon0') && $('boon0').focus({ preventScroll: true }), 50);
}
function chooseBoon(i) {
  if (S.phase !== 'boon') return;
  const c = S.boonChoices[i]; if (!c) return;
  sfx('tap');
  if (c.kind === 'skill') gainSkill(c.key);
  else if (c.kind === 'temper') { P.weapon.lvl = Math.min(W_MAX, P.weapon.lvl + 1); equipHeroWeapon(); updateWeaponCard(); toast(`${WEAPONS[P.weapon.type].name} Lv ${P.weapon.lvl}`, P.weapon.type); }
  else { heal(P.maxHp); sfx('heal'); }
  showScreen(null);
  nextWave();
}
function statsHTML() {
  const build = SKILL_KEYS.filter(k => L(k)).map(k => `<span class="chip" style="--c:${SKILLS[k].color}">${icon(k)}<b>${L(k)}</b></span>`).join('');
  return `<div class="stats"><div><b>${Math.min(S.wave, WAVES.length)}</b><span>wave</span></div><div><b>${S.kills}</b><span>kills</span></div><div><b>${fmtTime(S.time)}</b><span>time</span></div><div><b>${S.dmgDealt.toLocaleString()}</b><span>damage</span></div></div>
  <div class="build"><span class="chip">${icon(P.weapon.type)}<b>${P.weapon.lvl}</b></span>${build}</div>`;
}
function gameOver() {
  S.phase = 'over'; S.checkpoint = S.checkpoint || null;
  audio.song('defeat', { wait: 3.2, fade: 0.5 }); audio.jingle('lose'); saveBest();
  const run = S.run;
  setTimeout(() => {
    if (S.phase !== 'over' || S.run !== run) return;
    $('overTitle').textContent = 'You have fallen';
    $('overSub').textContent = `The horde broke through on wave ${S.wave}.`;
    $('overStats').innerHTML = statsHTML();
    $('retryWave').hidden = !S.checkpoint || S.checkpoint.wave <= 1;
    if (S.checkpoint) $('retryWave').textContent = `Retry wave ${S.checkpoint.wave}`;
    $('over').classList.remove('win'); showScreen('over'); $('hud').hidden = true;
  }, 1100);
}
function victory() {
  S.phase = 'won'; setMood('dawn'); audio.song('dawn', { wait: 3.6, fade: 0.4 }); audio.jingle('win'); S.checkpoint = null; saveBest(true);
  for (let i = 0; i < 6; i++) later(i * 0.25, () => burst(P.x + rand(-4, 4), 3, P.z + rand(-4, 4), [0xffd166, 0xff8fb1, 0x7fd3ff, 0x7ce0a3], 30, 7, 0.18, 1.4, 8, 9));
  for (let i = 0; i < 9; i++) later(0.2 + i * 0.28, () => { const x = P.x + rand(-7, 7), z = P.z - rand(1, 8), y = rand(5, 8), c = pick([0xffd166, 0xff6fa0, 0x6fc8ff, 0x7ce0a3]); puff('spark', x, y, z, c, 46, 9, 0.26, 1.3, 2.5, 5); sfx('firework', x, z); glowFX(x, y, z, c, 7, 0.3); flashLight(x, y, z, c, 120, 0.5); });
  const run = S.run;
  setTimeout(() => {
    if (S.phase !== 'won' || S.run !== run) return;
    $('overTitle').textContent = 'The village is saved';
    $('overSub').textContent = 'All ten waves defeated, Golem King included.';
    $('overStats').innerHTML = statsHTML();
    $('retryWave').hidden = true;
    $('over').classList.add('win'); showScreen('over'); $('hud').hidden = true;
  }, 1800);
}
function togglePause(force) {
  if (!inFight()) return;
  S.paused = force ?? !S.paused;
  if (S.paused) sfx('open');
  if (S.paused) { $('pauseBuild').innerHTML = statsHTML(); showScreen('pause'); } else showScreen(null);
}
function toTitle() {
  resetWorld(); setMood('golden'); audio.song('title'); S.run++; S.phase = 'title'; S.paused = false; $('hud').hidden = true;
  P.x = 0; P.z = 8; P.face = 0; P.moveAmt = 0; P.skills = {}; syncOrbs(); P.weapon = { type: S.startWeapon, lvl: 1 }; equipHeroWeapon();
  renderTitle(); showScreen('title');
}

/* persistence: best result + checkpoint (hot reload) */
function saveBest(won) {
  const cur = { wave: Math.min(S.wave, WAVES.length), won: !!won, kills: S.kills, time: Math.round(S.time) };
  const b = S.best;
  if (!b || cur.won > b.won || (cur.won === b.won && cur.wave > b.wave) || (won && b.won && cur.time < b.time)) S.best = cur;
  try { localStorage.setItem('lanternfall.best', JSON.stringify(S.best)); } catch (e) { /* storage unavailable */ }
}
function renderTitle() {
  const b = S.best;
  $('bestTxt').textContent = b ? (b.won ? `Best: village saved in ${fmtTime(b.time)}` : `Best: reached wave ${b.wave}`) : '';
  const cp = S.checkpoint;
  $('continueBtn').hidden = !(cp && cp.wave > 1);
  if (cp) $('continueBtn').textContent = `Continue from wave ${cp.wave}`;
  document.querySelectorAll('.wpick').forEach(b2 => b2.classList.toggle('on', b2.dataset.w === S.startWeapon));
}

/* =========================================================
   INPUT
   ========================================================= */
window.addEventListener('keydown', e => {
  if (e.code === 'Escape' || e.code === 'KeyP') { togglePause(); return; }
  if (e.code === 'KeyM') { toggleMute(); return; }
  if (S.phase === 'boon' && ['Digit1', 'Digit2', 'Digit3'].includes(e.code)) { chooseBoon(+e.code.slice(-1) - 1); return; }
  if (S.phase === 'title' && e.code === 'Enter' && document.activeElement === document.body) { startRun(S.startWeapon); return; }
  if ((e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') && inFight() && !S.paused) { e.preventDefault(); tryDash(); }
  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) { keys.add(e.code); if (inFight()) e.preventDefault(); }
});
window.addEventListener('keyup', e => keys.delete(e.code));
window.addEventListener('blur', () => { keys.clear(); joy.active = false; $('stick').hidden = true; if (inFight() && !S.sim) togglePause(true); });
document.addEventListener('visibilitychange', () => { if (document.hidden && inFight() && !S.sim) togglePause(true); });

const stick = $('stick'), knob = $('knob');
canvas.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' || joy.active || !inFight()) return;
  joy.active = true; joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.dx = joy.dy = 0;
  stick.hidden = false; stick.style.left = e.clientX + 'px'; stick.style.top = e.clientY + 'px'; knob.style.transform = 'translate(-50%,-50%)';
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
});
canvas.addEventListener('pointermove', e => {
  if (!joy.active || e.pointerId !== joy.id) return;
  let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy; const d = Math.hypot(dx, dy), max = 48;
  if (d > max) { dx *= max / d; dy *= max / d; }
  joy.dx = dx / max; joy.dy = dy / max;
  knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
});
const endJoy = e => { if (e.pointerId !== joy.id) return; joy.active = false; joy.dx = joy.dy = 0; stick.hidden = true; };
canvas.addEventListener('pointerup', endJoy); canvas.addEventListener('pointercancel', endJoy);
$('dashBtn').addEventListener('pointerdown', e => { e.preventDefault(); tryDash(); });

function soundLabels() { for (const [c, k] of [['.muteBtn', 'sfx'], ['.musicBtn', 'music']]) document.querySelectorAll(c).forEach(b => { b.lastElementChild.textContent = audio.opt[k] ? 'On' : 'Off'; b.setAttribute('aria-pressed', String(audio.opt[k])); }); }
function toggleMute() { const v = !(audio.opt.sfx || audio.opt.music); audio.set('sfx', v); audio.set('music', v); soundLabels(); } // M key: everything
document.querySelectorAll('.wpick').forEach(b => b.addEventListener('click', () => { sfx('equip', undefined, 0, { vol: 0.6 }); S.startWeapon = b.dataset.w; P.weapon = { type: b.dataset.w, lvl: 1 }; equipHeroWeapon(); renderTitle(); }));
$('startBtn').addEventListener('click', () => { sfx('tap'); startRun(S.startWeapon); });
$('continueBtn').addEventListener('click', () => { sfx('tap'); const cp = S.checkpoint; startRun(cp.weapon.type, cp); });
$('resumeBtn').addEventListener('click', () => { sfx('tap'); togglePause(false); });
$('restartBtn').addEventListener('click', () => { sfx('tap'); S.paused = false; startRun(S.startWeapon); });
$('quitBtn').addEventListener('click', () => { sfx('tap'); toTitle(); });
$('pauseBtn').addEventListener('click', () => togglePause());
$('againBtn').addEventListener('click', () => { sfx('tap'); startRun(S.startWeapon); });
$('retryWave').addEventListener('click', () => { sfx('tap'); const cp = S.checkpoint; if (cp) startRun(cp.weapon.type, cp); });
$('titleBtn').addEventListener('click', () => { sfx('tap'); toTitle(); });
document.querySelectorAll('.muteBtn').forEach(b => b.addEventListener('click', () => { audio.set('sfx', !audio.opt.sfx); soundLabels(); sfx('tap'); }));
document.querySelectorAll('.musicBtn').forEach(b => b.addEventListener('click', () => { sfx('tap'); audio.set('music', !audio.opt.music); soundLabels(); }));
// some apps show this page in a frame taller than the screen: measure what is really visible and keep the controls inside it
if ('IntersectionObserver' in window) {
  const probe = $('probe'); let cut = 0;
  const io = new IntersectionObserver(es => { const e = es[es.length - 1], r = e.intersectionRect; if (!r.height) return; const c = Math.round(Math.max(0, e.boundingClientRect.bottom - r.bottom)), v = c > 4 && c < window.innerHeight * 0.4 ? c : 0; if (v !== cut) { cut = v; document.documentElement.style.setProperty('--cut', v + 'px'); } }, { threshold: [...Array(101)].map((_, i) => i / 100) });
  const look = () => { io.unobserve(probe); io.observe(probe); }; look(); window.addEventListener('resize', look); setInterval(look, 2000);
}
if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');

/* =========================================================
   MAIN LOOP
   ========================================================= */
// let the last deaths finish when the fight loop is not running
function updateDying(dt) { if ((S.phase === 'boon' || S.phase === 'over' || S.phase === 'won') && enemies.length) animateEnemies(dt, S.titleT); }
function update(dt) {
  S.titleT += dt;
  if (!S.sim) {
    animateWorld(dt, S.titleT);
    if (Math.random() < dt * 5) { const c = pick(chimneys); if (Math.hypot(c.x - camTarget.x, c.z - camTarget.z) < 34) puff('smoke', c.x, c.y, c.z, 0xcfc8c4, 1, 0.12, 1.3, 3.2, 1.0, 0, 0, 0.7, 0); }
  }
  if (S.phase === 'title') { animateHero(dt); updateFx(dt); updateParticles(dt); return; }
  if (S.paused) return;
  if (S.phase !== 'intro' && S.phase !== 'fight') updateDying(dt);
  if (S.phase === 'boon' || S.phase === 'over' || S.phase === 'won') {
    updateFx(dt); updateParticles(dt); updateTimers(S.phase === 'won' ? dt : 0); animateHero(dt);
    if (S.phase !== 'over') updatePickups(dt, true);
    return;
  }
  const t = S.time;
  S.time += dt;
  updateTimers(dt);
  updatePlayer(dt);
  updateSkills(dt, t);
  updatePending(dt);
  FF.t -= dt; if (FF.t <= 0) { FF.t = 0.2; ffCompute(); }
  updateEnemies(dt, t);
  updatePlayerProj(dt);
  updateEnemyProj(dt);
  updateTeles(dt);
  updatePickups(dt, S.phase === 'cleared');
  updateFlow(dt);
  if (!S.sim) { animateEnemies(dt, t); animateHero(dt); updateFx(dt); updateParticles(dt); }
  else animateEnemies(dt, t);
}
// the band follows the fight: calm between waves, everyone in when the square is full
let beatT = 0, moodNow = '';
function updateSound(dt) {
  const fight = inFight() && !S.paused, low = fight && P.hp > 0 && P.hp / P.maxHp < 0.3;
  audio.ear(camTarget.x, camTarget.z);
  audio.cover(S.paused || S.phase === 'boon');
  audio.intensity(!fight || S.phase === 'cleared' ? 0 : S.boss ? 1 : S.phase === 'intro' ? 0.2 : 0.2 + Math.min(1, living().length / (6 + S.wave * 1.6)) * 0.8);
  const mood = S.phase === 'title' ? 'golden' : S.phase === 'won' ? 'dawn' : WAVE_MOOD[Math.min(S.wave, WAVES.length)]; if (mood !== moodNow) { moodNow = mood; audio.mood(mood); }
  if (low) { beatT -= dt; if (beatT <= 0) { beatT = 0.55 + 1.6 * P.hp / P.maxHp; sfx('heartbeat'); } } else beatT = 0;
}
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), tPos = new THREE.Vector3(), tLook = new THREE.Vector3();
// title orbit: pick the direction with the clearest view of the hero
const titleA = (() => { let best = 0, bs = -1; for (let a = -0.9; a <= 0.9; a += 0.1) { let m = 9; for (const o of obstacles) for (let w = -0.3; w <= 0.31; w += 0.15) for (let d = 2; d <= 10; d++) m = Math.min(m, Math.hypot(Math.sin(a + w) * d - 1.5 - o.x, 8 + Math.cos(a + w) * d - o.z) - o.r * (o.r < 1.3 ? 2.6 : 1)); m -= Math.abs(a) * 0.5; if (m > bs) { bs = m; best = a; } } return best; })();
let camBlend = 1; // 1 = title shot, 0 = play view
function render(dt) {
  const title = S.phase === 'title', asp = camera.aspect;
  if (!title) { const k = 1 - Math.exp(-8 * dt); camTarget.x = lerp(camTarget.x, P.x, k); camTarget.z = lerp(camTarget.z, P.z, k); } else { camTarget.set(P.x, 0, P.z); }
  const portrait = asp < 0.9 ? 1.45 : asp < 1.3 ? 1.15 : 1;
  camPos.copy(camTarget).addScaledVector(CAM_OFF, portrait); camLook.set(camTarget.x, 0.8, camTarget.z);
  camBlend = clamp(camBlend + (title ? 1 : -1) * dt / 1.3, 0, 1); if (S.phase !== 'intro' && !title) camBlend = 0;
  if (camBlend > 0) { // low cinematic orbit around the hero, framed clear of the menu
    const a = Math.sin(S.titleT * 0.11) * 0.2 + titleA, d = asp < 0.9 ? 10.5 : 7.6, side = asp < 0.9 ? 0 : -1.75 * Math.min(1.25, asp / 1.6), dy = asp < 0.9 ? -1.1 : 0;
    const sn = Math.sin(a), cs = Math.cos(a), e = camBlend * camBlend * (3 - 2 * camBlend);
    tPos.set(P.x + sn * d + cs * side, 2.3 + Math.sin(S.titleT * 0.17) * 0.25, P.z + cs * d - sn * side); tLook.set(P.x + cs * side, 1.65 + dy, P.z - sn * side);
    camPos.lerp(tPos, e); camLook.lerp(tLook, e);
  }
  camera.position.copy(camPos);
  if (S.shake > 0) { S.shake = Math.max(0, S.shake - dt * 1.8); if (!calm) { const k = S.shake * S.shake * 0.8, q = S.titleT * 47; camera.position.x += Math.sin(q) * k; camera.position.y += Math.sin(q * 1.3 + 1) * k; camera.position.z += Math.cos(q * 0.9) * k; } }
  camera.lookAt(camLook); camera.updateMatrixWorld();
  stepGfx(S.paused ? 0 : dt, P, camTarget, camBlend < 0.5);
  GRADE.hurt.value = lerp(GRADE.hurt.value, inFight() && P.hp / P.maxHp < 0.3 ? 0.28 + Math.sin(S.titleT * 5) * 0.1 : 0, 0.1);
  setPointScale(canvas.height);
  updateLabels(dt);
  if (!title) updateHUD(dt);
  updateSound(dt);
  draw();
}
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const raw = now - last; let dt = Math.min(0.05, Math.max(0, raw / 1000)); last = now;
  if (S.sim || document.hidden) return;
  govern(raw);
  try {
    let gdt = dt;
    if (S.hitStop > 0) { S.hitStop -= dt; gdt *= 0.1; }
    update(gdt);
    render(dt);
  } catch (err) { S.errors++; console.error(err); }
}

/* graphics quality */
const GFX = ['auto', 'low', 'medium', 'high', 'ultra'], cap = s2 => s2[0].toUpperCase() + s2.slice(1);
function gfxLabel() { document.querySelectorAll('.gfxBtn').forEach(b => { b.lastElementChild.textContent = cap(Q.mode); }); }
Q.onChange.push(gfxLabel);
document.querySelectorAll('.gfxBtn').forEach(b => b.addEventListener('click', () => { sfx('tap'); setQuality(GFX[(GFX.indexOf(Q.mode) + 1) % GFX.length]); }));

/* boot (with hot-reload state) */
function boot(data) {
  try { const b = JSON.parse(localStorage.getItem('lanternfall.best') || 'null'); if (b) S.best = b; } catch (e) { /* storage unavailable */ }
  if (data && data.checkpoint && data.checkpoint.wave) S.checkpoint = data.checkpoint;
  if (data && data.startWeapon && WEAPONS[data.startWeapon]) S.startWeapon = data.startWeapon;
  P.weapon = { type: S.startWeapon, lvl: 1 };
  equipHeroWeapon(); renderTitle(); showScreen('title'); soundLabels(); audio.onState = why => { $('soundNote').hidden = !why; $('soundNote').textContent = why ? `Sound is blocked here (${why}). Tap again, or open the game in Safari.` : ''; }; audio.init(() => S.sim);
  initTier(); renderer.compile(scene, camera);
  $('loading').remove();
  requestAnimationFrame(t => { last = t; frame(t); });
}
window.claude?.hot?.snapshot?.(() => ({ checkpoint: S.phase === 'won' ? null : S.checkpoint, startWeapon: S.startWeapon }));
if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data ?? {});

/* =========================================================
   QA hooks (used by the automated test harness)
   ========================================================= */
window.__game = {
  audio,
  S, P, WAVES, WEAPONS, SKILLS, scene, camera, draw, hero, dragon,
  get enemies() { return enemies; }, get pickups() { return pickups; }, get pproj() { return pproj; }, get eproj() { return eproj; }, get fxs() { return live.fxs; }, get teles() { return teles; }, get pending() { return pending; }, get timers() { return timers; },
  sceneCount: () => scene.children.length,
  start: (w = 'sword', from) => startRun(w, from),
  sim(seconds, { bot = true, god = true, autoBoon = true, step = 1 / 60, fx = false } = {}) {
    S.bot = bot; S.god = god; S.sim = !fx;
    const steps = Math.round(seconds / step); let i = 0;
    try {
      for (; i < steps; i++) {
        if (S.phase === 'boon' && autoBoon) chooseBoon(Math.floor(Math.random() * S.boonChoices.length));
        if (S.phase === 'won' || S.phase === 'over' || S.phase === 'title') break;
        update(step);
      }
    } finally { S.sim = false; S.bot = false; audio.sync(); }
    return { phase: S.phase, wave: S.wave, steps: i, enemies: enemies.length, hp: P.hp };
  },
  give(k, n = 1) { for (let i = 0; i < n; i++) gainSkill(k); },
  giveWeapon(type, lvl = 1) { P.weapon = { type, lvl }; equipHeroWeapon(); updateWeaponCard(); },
  dropWeapon: (type) => dropWeapon(P.x + 1.5, P.z, type),
  dropSkill: (k) => dropSkill(P.x + 1.2, P.z, k),
  spawn: (type, elite = false) => { const [x, z] = findSpawn(5, 7); return spawnEnemy(type, x, z, { elite }); },
  jumpWave(n) { S.boss = null; S.wave = n - 1; S.queue = []; pending.forEach(dropPending); pending = []; enemies.forEach(freeEnemy); enemies = []; nextWave(); },
  killAll() { living().forEach(e => dmgEnemy(e, 1e9, 0, 0, 1)); },
  setQuality, setMood, Q, info: () => ({ ...renderer.info.render, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, programs: renderer.info.programs.length, tier: Q.tier }),
  chooseBoon, togglePause, tryDash, update, render: () => render(1 / 60), hurt: hurtPlayer,
};
