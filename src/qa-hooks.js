// What the automated tests can see and do.
import { renderer, scene, camera, draw, setMood, setQuality, Q, U } from './gfx.js';
import { audio } from './audio.js';
import { live } from './fx.js';
import { S, P, G } from './core/state.js';
import { recalc, ST } from './core/stats.js';
import { arena } from './core/arena.js';
import { WEAPONS, makeWeapon } from './data/weapons.js';
import { makeArmor } from './data/armor.js';
import { SKILLS } from './data/skills.js';
import { RELICS } from './data/relics.js';
import { POWERUPS } from './data/powerups.js';
import { ENEMIES, TRAITS } from './data/enemies.js';
import { WAVES } from './data/waves.js';
import { hero, equipHeroWeapon, wearArmor } from './hero/hero.js';
import { hurtPlayer, tryDash } from './hero/player.js';
import { useLantern, learnArt } from './hero/lantern.js';
import { castCircle } from './hero/circle.js';
import { ARTS } from './data/arts.js';
import { DUOS } from './data/duos.js';
import { openDuos } from './magic/duos/index.js';
import { drink } from './hero/flask.js';
import { BANK } from './meta/cells.js';
import { UPGRADES } from './data/upgrades.js';
import { parTime } from './flow/trials.js';
import { addChest } from './loot/chests.js';
import { botActs } from './hero/bot.js';
import { PETS } from './pets/index.js';
import { living, dmgEnemy, nearest } from './combat/damage.js';
import { BOSSES } from './enemies/bosses/index.js';
import { begin } from './enemies/attack.js';
import { SPECIALS } from './enemies/moves.js';
import { ATTACKS, TURNS } from './data/attacks.js';
import { VOICES, WEAPON_EDGE } from './data/voices.js';
import { spawnEnemy, freeEnemy, findSpawn, dropPending } from './enemies/spawn.js';
import { dropSkill, dropWeapon, dropArmor, dropPower, dropRelic, dropGear, dropSip, dropCells } from './loot/drops.js';
import { gainSkill, gainRelic, gainDuo } from './loot/collect.js';
import { swapGear, removePickup } from './loot/pickups.js';
import { nextWave } from './flow/waves.js';
import { obstacles } from './world.js';
import { enterRealm, realm } from './world/realms.js';
import { growArena } from './world/edge.js';
import { startRun, togglePause } from './flow/run.js';
import { inStory, skipScene, playScene } from './story/stage.js';
import { lens, cut } from './story/camera.js';
import * as stage from './story/stage.js';
import { intro } from './story/scenes/intro.js';
import { stoneScene, childScene } from './story/scenes/falls.js';
import { portalScene } from './story/scenes/portal.js';
import { ending } from './story/scenes/ending.js';
import { nextLine } from './ui/dialog.js';
import { updateGear } from './ui/gear-panel.js';
import { chooseBoon, showBoon, boonOptions } from './ui/boons.js';
import { render } from './ui/camera.js';
import { update } from './core/loop.js';

export const hooks = {
  audio,
  VOICES,
  WEAPON_EDGE,
  S,
  P,
  WAVES,
  WEAPONS,
  SKILLS,
  scene,
  camera,
  shared: U,
  renderer,
  draw,
  hero,
  PETS,
  ENEMIES,
  TRAITS,
  RELICS,
  POWERUPS,
  ST,
  arena,
  realm,
  enterRealm,
  growArena,
  obstacles,
  get near() {
    return G.near;
  },
  get chests() {
    return G.chests;
  },
  get zones() {
    return G.zones;
  },
  get enemies() {
    return G.enemies;
  },
  get pickups() {
    return G.pickups;
  },
  get pproj() {
    return G.pproj;
  },
  get eproj() {
    return G.eproj;
  },
  get fxs() {
    return live.fxs;
  },
  get teles() {
    return G.teles;
  },
  get pending() {
    return G.pending;
  },
  get timers() {
    return G.timers;
  },
  sceneCount: () => scene.children.length,
  /** Starts a run at once, without the story. retries: how often the hero may get up again in a wave. */
  start(w = 'sword', from, retries = 0) {
    startRun(w, from);
    S.retries = retries;
  },
  story: {
    inStory,
    skipScene,
    nextLine,
    playScene,
    scenes: { intro, stoneScene, childScene, portalScene, ending },
    lens,
    stage,
    cut,
  },
  sim(seconds, { bot = true, god = true, autoBoon = true, step = 1 / 60, fx = false } = {}) {
    S.bot = bot;
    S.god = god;
    S.sim = !fx;
    const steps = Math.round(seconds / step);
    let i = 0;
    try {
      for (; i < steps; i++) {
        if (S.phase === 'boon' && autoBoon) chooseBoon(Math.floor(Math.random() * S.boonChoices.length));
        if (S.phase === 'won' || S.phase === 'over' || S.phase === 'title') break;
        if (bot) botActs();
        update(step);
      }
    } finally {
      S.sim = false;
      S.bot = false;
      audio.sync();
    }
    return { phase: S.phase, wave: S.wave, steps: i, enemies: G.enemies.length, hp: P.hp };
  },
  give(k, n = 1) {
    for (let i = 0; i < n; i++) gainSkill(k);
  },
  giveWeapon(type, lvl = 1, rarity = 0, perks) {
    P.weapon = makeWeapon(type, lvl, rarity, perks);
    recalc();
    equipHeroWeapon();
    updateGear();
  },
  giveArmor(set, rarity = 0, lvl = 1) {
    for (const slot of ['helm', 'chest', 'gloves', 'boots']) P.gear[slot] = makeArmor(rarity, lvl, slot, set);
    recalc();
    wearArmor();
    updateGear();
  },
  giveRelic: gainRelic,
  giveDuo: gainDuo,
  dropWeapon: (type, lvl, rarity) => dropWeapon(P.x + 1.5, P.z, makeWeapon(type, lvl, rarity)),
  dropArmor: (slot, set, rarity = 0, lvl = 1) => dropArmor(P.x + 1.5, P.z, makeArmor(rarity, lvl, slot, set)),
  dropPower: key => dropPower(P.x + 1.2, P.z, key),
  dropRelic: key => dropRelic(P.x + 1.2, P.z, key),
  dropGear: () => dropGear(P.x + 1.5, P.z),
  dropSkill: k => dropSkill(P.x + 1.2, P.z, k),
  clearPickups: () => [...G.pickups].forEach(removePickup),
  swapGear,
  useLantern,
  learnArt,
  castCircle,
  openDuos,
  ARTS,
  DUOS,
  drink,
  BANK,
  UPGRADES,
  parTime,
  addChest: cursed => addChest(cursed, [P.x + 1.2, P.z]),
  dropSip: () => dropSip(P.x + 1.2, P.z),
  dropCells: n => dropCells(P.x + 1.2, P.z, n),
  G,
  ATTACKS,
  TURNS,
  BOSSES,
  /** The boss, or any enemy, does this now. */
  bossDo: name => BOSSES[S.boss.type].attacks[name](S.boss, { d: Math.hypot(P.x - S.boss.x, P.z - S.boss.z) }),
  attackNow(e, name) {
    e.atkCd = 0;
    begin(e, name, SPECIALS[name]);
  },
  nearest,
  spawn: (type, elite = false, trait) => {
    const [x, z] = findSpawn(5, 7);
    return spawnEnemy(type, x, z, { elite, trait });
  },
  jumpWave(n) {
    S.boss = null;
    S.wave = n - 1;
    S.queue = [];
    G.pending.forEach(dropPending);
    G.pending = [];
    G.enemies.forEach(freeEnemy);
    G.enemies = [];
    nextWave();
  },
  killAll() {
    living().forEach(e => {
      e.plate = e.immuneT = 0;
      e.wards = [];
      dmgEnemy(e, 1e9, 0, 0, 1);
    });
  },
  setQuality,
  setMood,
  Q,
  info: () => ({
    ...renderer.info.render,
    geometries: renderer.info.memory.geometries,
    textures: renderer.info.memory.textures,
    programs: renderer.info.programs.length,
    tier: Q.tier,
  }),
  chooseBoon,
  showBoon,
  boonOptions,
  togglePause,
  tryDash,
  update,
  render: (dt = 1 / 60) => render(dt),
  hurt: hurtPlayer,
  dmgEnemy,
};
