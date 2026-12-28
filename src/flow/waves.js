// The rhythm of a run: waves, spawning and clearing.
import { setMood } from '../gfx.js';
import { audio } from '../audio.js';
import { $, TAU, rand, shuffle } from '../core/util.js';
import { S, P, G } from '../core/state.js';
import { arena, radiusFor } from '../core/arena.js';
import { collide } from '../core/collide.js';
import { ENEMIES } from '../data/enemies.js';
import { LEVELS } from '../data/difficulty.js';
import { ABYSS_PORTAL } from '../world/portal.js';
import { playScene } from '../story/stage.js';
import { portalScene } from '../story/scenes/portal.js';
import { ending } from '../story/scenes/ending.js';
import { WAVES, VILLAGE_WAVES, maxAlive, spawnGap } from '../data/waves.js';
import { refillFlask } from '../hero/flask.js';
import { bankCells } from '../meta/cells.js';
import { gatherCells } from '../loot/collect.js';
import { removePickup } from '../loot/pickups.js';
import { startTrials, endTrials } from './trials.js';
import { living } from '../combat/damage.js';
import { removeProj } from '../combat/projectiles.js';
import { findSpawn, queueSpawn } from '../enemies/spawn.js';
import { dropGear } from '../loot/drops.js';
import { placeChests } from '../loot/chests.js';
import { growArena } from '../world/edge.js';
import { enterRealm, realmOf, realm } from '../world/realms.js';
import { clearGround } from './run.js';
import { victory, saveBest } from './run.js';
import { saveCheckpoint } from './checkpoint.js';
import { banner } from '../ui/hud.js';
import { showBoon } from '../ui/boons.js';
import { sfx, waveSong } from '../ui/sound.js';

const INTRO = 2; // seconds
const REST = 2.6; // after a wave, time to grab what is on the ground
const REST_AFTER_BOSS = 7;
const FIRST_ELITES = 3;
const isBossWave = () => !!WAVES[S.wave - 1]?.boss;
const eliteChance = () => (S.wave < FIRST_ELITES ? 0 : Math.min(0.16, 0.04 + 0.01 * S.wave) * LEVELS[S.level].elites);

export function buildQueue(w) {
  const q = [];
  for (const [type, n] of Object.entries(WAVES[w - 1].mix)) for (let i = 0; i < n; i++) q.push(type);
  return shuffle(q);
}

function playWaveSong() {
  const tune = waveSong(S.wave);
  const fresh = audio.mixer?.cur?.name !== tune;
  audio.song(tune, { wait: fresh ? 1.1 : 0 });
  audio.jingle('wave');
}

// into the other world: what lies on the ground stays behind
function goTo(place) {
  if (realm.now === place) return;
  enterRealm(place);
  setMood(WAVES[S.wave - 1].mood, true);
  clearGround();
  // out of the portal
  const { x, z, face } = ABYSS_PORTAL;
  if (place === 'abyss') Object.assign(P, { x: x + Math.sin(face) * 2.6, z: z + Math.cos(face) * 2.6, vx: 0, vz: 0, face });
}

export function nextWave() {
  S.wave++;
  if (!S.sameWave) S.falls = 0;
  S.sameWave = false;
  if (S.wave > WAVES.length) return victory();
  const W = WAVES[S.wave - 1];
  S.queue = buildQueue(S.wave);
  S.waveTotal = S.queue.length + (W.boss ? 1 : 0);
  S.spawnT = 0.6;
  S.bossSpawned = !W.boss;
  S.quietT = 0;
  S.waveGear = false;
  S.phase = 'intro';
  S.phaseT = INTRO;
  P.leapT = P.lift = S.stillT = 0;
  P.stood = false;
  goTo(realmOf(S.wave));
  arena.r = radiusFor(S.wave);
  growArena();
  $('hud').hidden = false; // a scene may have come before
  placeChests(S.wave);
  startTrials();
  setMood(W.mood);
  banner(`Wave ${S.wave}`, W.sub, 2.0);
  playWaveSong();
  saveCheckpoint();
  saveBest();
}

function bringBoss() {
  const type = WAVES[S.wave - 1].boss;
  S.bossSpawned = true;
  const [x, z] = findSpawn(10, 13);
  queueSpawn(type, x, z);
  banner(ENEMIES[type].name, 'Boss', 2.4);
  sfx(ENEMIES[type].roar, x, z, { delay: 0.5, vol: 1.2 });
  audio.jingle('boss');
  if (WAVES[S.wave - 1].duel) audio.song(type, { wait: 0.6, fade: 0.8 });
  audio.dip(0.45, 1.6);
  S.shake = 0.5;
}

function bringPack() {
  S.spawnT = spawnGap(S.wave);
  const size = Math.min(S.queue.length, 1 + Math.floor(Math.random() * (2 + S.wave / 3)));
  const [cx, cz] = findSpawn();
  for (let i = 0; i < size; i++) {
    const at = { x: cx + rand(-1.6, 1.6), z: cz + rand(-1.6, 1.6) };
    collide(at, 0.8);
    queueSpawn(S.queue.pop(), at.x, at.z, { elite: Math.random() < eliteChance() });
  }
}

// a sip per wave, all of them after a boss; the harder levels give less
function refill() {
  const every = LEVELS[S.level].refill;
  if (isBossWave()) refillFlask();
  else if (every && S.wave % every === 0) refillFlask(1);
}
function waveCleared() {
  S.phase = 'cleared';
  S.phaseT = isBossWave() ? REST_AFTER_BOSS : REST;
  while (G.eproj.length) removeProj(G.eproj, G.eproj.length - 1);
  banner(
    `Wave ${S.wave} cleared`,
    endTrials().join(' and ') ||
      (S.wave === WAVES.length ? '' : S.wave > VILLAGE_WAVES ? 'One step closer to the throne' : 'The village holds'),
    2,
  );
  refill();
  audio.jingle('clear');
  if (S.waveGear || S.wave >= WAVES.length) return;
  // every wave gives at least one piece of gear
  const a = rand(0, TAU);
  dropGear(P.x + Math.sin(a) * 2.5, P.z + Math.cos(a) * 2.5, 0.1);
}

function updateBattle(dt) {
  S.fightT += dt;
  S.phaseT += dt;
  const alive = living().length;
  const empty = !S.queue.length && !G.pending.length && !alive;
  // in a duel he waits until the field is empty, and a little longer
  if (WAVES[S.wave - 1].duel) S.quietT = empty ? (S.quietT || 0) + dt : 0;
  if (!S.bossSpawned && (WAVES[S.wave - 1].duel ? S.quietT > 2.4 : S.phaseT > 1.2)) return bringBoss();
  S.spawnT -= dt;
  if (S.queue.length && S.spawnT <= 0 && alive + G.pending.length < maxAlive(S.wave)) bringPack();
  if (empty && S.bossSpawned) waveCleared();
}

export function updateFlow(dt) {
  if (S.phase === 'fight') return updateBattle(dt);
  S.phaseT -= dt;
  if (S.phaseT > 0) return;
  if (S.phase === 'intro') {
    S.phase = 'fight';
    S.phaseT = 0;
  } else if (S.phase === 'cleared') {
    gatherCells(removePickup);
    bankCells();
    if (S.wave >= WAVES.length) playScene(ending, victory);
    else showBoon();
  }
}

/** After the boon. The dragon was the last wave of the village: behind the portal it goes on. */
export function goOn() {
  if (S.wave === VILLAGE_WAVES) playScene(portalScene, nextWave);
  else nextWave();
}

/** foeDt: what enemies planned may run slower, see hero/arts/still.js */
export function updateTimers(dt, foeDt = dt) {
  for (const t of G.timers) t.t -= t.foe ? foeDt : dt;
  const due = G.timers.filter(t => t.t <= 0);
  if (!due.length) return;
  G.timers = G.timers.filter(t => t.t > 0);
  for (const t of due) {
    S.foeTurn = t.foe;
    t.fn();
  }
  S.foeTurn = false;
}
