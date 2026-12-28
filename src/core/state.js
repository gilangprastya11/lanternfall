// The state every feature shares: the run (S), the player (P) and the lists of live things (G).
import { live } from '../fx.js';
import { makeWeapon } from '../data/weapons.js';

export const S = {
  run: 0,
  phase: 'title', // title, story, intro, fight, cleared, boon, down (falling), over, won
  falls: 0, // how often the hero got up again in this wave, see flow/falls.js
  retries: 2, // and how often they may
  paused: false,
  level: 0, // how hard this run is, see data/difficulty.js
  wave: 0,
  time: 0,
  kills: 0,
  dmgDealt: 0,
  god: false,
  bot: false,
  hitStop: 0,
  shake: 0,
  phaseT: 0,
  queue: [],
  spawnT: 0,
  bossSpawned: false,
  boss: null,
  waveWeaponDrop: false,
  fightT: 0, // seconds this wave has taken
  untouched: true, // no health lost in this wave
  freezeT: 0, // enemies stand still while this runs
  stillT: 0, // and are slow while this does, see hero/arts/still.js
  foeTurn: false, // true while enemies act, so what they plan with later() runs on their time
  boonChoices: [],
  startWeapon: 'sword',
  checkpoint: null,
  best: null,
  titleT: 0,
  errors: 0,
  // running silently for a test, without drawing
  get sim() {
    return live.sim;
  },
  set sim(v) {
    live.sim = v;
  },
};

const NO_GEAR = () => ({ helm: null, chest: null, gloves: null, boots: null });

/** Everything about the player that a new run resets. */
export const freshPlayer = weapon => ({
  x: 0,
  z: 8,
  vx: 0,
  vz: 0,
  face: Math.PI,
  hp: 100,
  maxHp: 100,
  barrier: 0,
  inv: 0,
  dashT: 0,
  dashCd: 0,
  dashes: 1,
  atkT: 0.5,
  animT: 9,
  swings: 0,
  skills: {},
  gear: NO_GEAR(),
  relics: [],
  weapon: makeWeapon(weapon),
  shieldReady: false,
  shieldT: 0,
  furyT: 0,
  webT: 0,
  charge: 0, // of the lantern, 0 to 1
  art: 'burst', // what the full lantern does, see data/arts.js
  leapT: 0, // in the air
  lift: 0,
  sprint: false,
  circleT: 0, // rest before the next Binding Circle
  duos: [], // see data/duos.js
  flowT: 0, // seconds without a hit
  revived: false,
  sips: 2, // left in the health flask
  drinkT: 0,
  pour: 0, // health still coming from the last sip
  pourLeft: 0,
  wound: 0, // lost health that can be won back
  woundT: 0,
  backT: 0,
  drainLeft: 5, // health that life-steal may still give right now
  poisonT: 0, // see hero/poison.js
  poisonDps: 0,
  poisonTick: 0,
  dashedAt: -9, // when the last dash began
  loss: 0, // size of the hit that made it
  stood: false, // the last stand of this wave is used up
  curse: 0, // enemies left until the curse is lifted
  rushT: 0,
  cells: 0, // carried, not safe yet
});

export const P = {
  ...freshPlayer('sword'),
  face: 0,
  dx: 0,
  dz: 0,
  animDur: 0.3,
  animDir: 0,
  animAlt: false,
  walkPh: 0,
  moveAmt: 0,
};

export const G = {
  enemies: [],
  pproj: [],
  eproj: [],
  pickups: [],
  timers: [],
  pending: [],
  teles: [],
  zones: [],
  chests: [],
  waves: [],
};

/** Level of a skill, 0 when the player does not have it. */
export const L = k => P.skills[k] || 0;
/** Run something after t seconds of game time. */
export const later = (t, fn) => G.timers.push({ t, fn, foe: S.foeTurn });
