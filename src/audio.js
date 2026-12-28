// The sound of the game: starts it, keeps it running, and holds the volume settings.
// The desk itself is sounds/mixer.js, the effects are in sounds/, the songs in songs/.
import { SFX, takes } from './sounds/index.js';
import { SONGS } from './music.js';
import { pending, pump, startWorker, want } from './sounds/bank.js';
import { Mixer, songKeys, SFX_LEVEL } from './sounds/mixer.js';
import { askForSound, keepAwake } from './sounds/phone.js';

/* what is made first, so it is there when the first fight starts */
const FIRST = [
  ...['tap', 'hover', 'open', 'equip', 'swingSword', 'bow', 'hitSlime', 'hitFlesh', 'edgeBlade', 'edgePoint', 'dash', 'hurt'],
  ...['dieSlime', 'crit', 'portal', 'tellSlime', 'stepGrass', 'stepStone', 'heart', 'cell', 'heal', 'dieGoblin', 'tellGoblin'],
  ...['foeSwing', 'boom', 'slam', 'swingHammer', 'edgeBlunt', 'swingDagger', 'swingSpear', 'castFire', 'edgeFire', 'castIce'],
  ...['edgeIce', 'swingKatana', 'swingAxe', 'swingScythe', 'crossbow', 'chakram', 'dragonFire', 'hitBat', 'dieBat', 'tellBat'],
  ...['hitBone', 'dieBone', 'tellBone', 'bowEnemy', 'tellBow', 'zap', 'warn', 'dashReady', 'roarOgre', 'bigBoom', 'bossStep'],
];
const LATER = ['dusk', 'ogre', 'night', 'golem', 'mist', 'storm', 'lich', 'ember', 'dragon', 'abyss', 'king'];

const now = () => performance.now();
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- settings ---------- */
function load(key) {
  try {
    return localStorage.getItem('lanternfall.' + key);
  } catch {
    return null;
  }
}
function save(key, value) {
  try {
    localStorage.setItem('lanternfall.' + key, value);
  } catch {
    /* storage unavailable */
  }
}
/* music volume: the Music button steps through these, then Off */
const MUSIC = { high: 0.66, medium: 0.3, low: 0.12 };
const LEVELS = Object.keys(MUSIC);
const opt = {
  music: load('music') !== 'off',
  musicVol: LEVELS.includes(load('musicVol')) ? load('musicVol') : 'medium',
  sfx: load('sfx') !== 'off',
};
const wanted = () => opt.sfx || opt.music;

/* ---------- the desk ---------- */
let mx = null;
let quiet = () => false; // true while the game runs ahead without showing anything
let wantSong = 'title';
let wantMood = 'golden';
// the first tap counts even while the browser is still waking its audio
const live = () => mx && !quiet() && (mx.ctx.state === 'running' || now() - mx.born < 1500);

/* is the sound clock really moving? */
let tries = 0;
let stuck = false;
let clock = -1;
let clockT = 0;
let problem = '';
let told = '';
function watch() {
  if (mx?.ctx.state === 'running' && !document.hidden) {
    const c = mx.ctx.currentTime;
    if (c !== clock) {
      clock = c;
      clockT = now();
      stuck = false;
      problem = '';
    } else if (now() - clockT > 1500) stuck = true;
  } else clockT = now();
  const state = mx && now() - mx.born < 1500 ? '' : audio.blocked();
  if (state === told) return;
  told = state;
  audio.onState(state);
}

function prepare() {
  for (const k of songKeys('title')) want(k);
  for (const n of FIRST) want(`s:${n}:0`);
  for (const n of ['wind', 'water', 'rain']) want(`l:${n}`);
  for (const k of songKeys('day')) want(k);
  for (const n in SFX) for (let i = 0; i < takes(n); i++) want(`s:${n}:${i}`);
  for (const n of LATER) for (const k of songKeys(n)) want(k);
  for (const n of ['crickets', 'abyss']) want(`l:${n}`);
}
// without a background thread: use a fifth of the time that has passed, however slow the frames are
function prepareBetweenFrames() {
  let was = now();
  const step = () => {
    const ms = clamp((now() - was) * 0.2, 4, 120);
    try {
      if (!document.hidden) pump(ms);
    } catch (e) {
      console.error(e);
      return;
    }
    was = now();
    setTimeout(step, pending() ? 12 : 400);
  };
  step();
}

function openDesk() {
  try {
    mx = new Mixer(new (window.AudioContext || window.webkitAudioContext)());
  } catch (e) {
    mx = null;
    problem = String(e.message || e);
    audio.onState(audio.blocked());
    return;
  }
  tries++;
  stuck = false;
  clock = -1;
  clockT = now();
  // a blip of silence inside the tap opens the output
  const s = mx.ctx.createBufferSource();
  s.buffer = mx.ctx.createBuffer(1, 64, mx.ctx.sampleRate);
  s.connect(mx.ctx.destination);
  s.start(0);
  mx.ctx.resume().catch(e => {
    problem = String(e.message || e);
  });
  audio.apply();
  mx.song(wantSong);
  mx.ambience(wantMood);
}

export const audio = {
  opt,
  SFX,
  SONGS,
  get mixer() {
    return mx;
  },
  get ready() {
    return mx?.ctx.state === 'running';
  },
  get pendingSounds() {
    return pending();
  },
  /** Starts preparing sounds right away; nothing plays until the first tap. */
  init(isQuiet) {
    quiet = isQuiet;
    if (typeof AudioBuffer !== 'function' || !(window.AudioContext || window.webkitAudioContext)) return;
    prepare();
    startWorker(prepareBetweenFrames);
    for (const e of ['touchend', 'click', 'keydown'])
      window.addEventListener(e, () => audio.unlock(), { capture: true, passive: true });
    document.addEventListener('visibilitychange', () => {
      keepAwake(!document.hidden && !!mx && wanted());
      if (mx) (document.hidden ? mx.ctx.suspend() : mx.ctx.resume()).catch(() => {});
    });
    setInterval(watch, 400);
    let beat = 0;
    setInterval(() => {
      if (mx?.ctx.state !== 'running' || quiet()) return;
      mx.schedule();
      if (++beat % 5 === 0) mx.life();
    }, 60);
  },
  // Runs on every tap. Browsers only allow sound from a real tap, and can leave it stuck, so each tap checks and repairs.
  unlock() {
    askForSound(wanted());
    keepAwake(wanted());
    if (mx) {
      if ((mx.ctx.state === 'running' && !stuck) || document.hidden) return;
      if (now() - mx.born < 1200 || tries >= 6) {
        mx.ctx.resume().catch(() => {});
        return;
      }
      mx.ctx.close().catch(() => {}); // still silent after a while: start over with a fresh one
      mx = null;
    }
    openDesk();
  },
  onState() {}, // the game shows a note when sound is blocked
  blocked() {
    if (!tries || document.hidden || (mx?.ctx.state === 'running' && !stuck)) return '';
    return problem || (!mx ? 'none' : stuck ? 'stuck' : mx.ctx.state);
  },

  /* settings */
  apply() {
    if (!mx) return;
    const t = mx.ctx.currentTime;
    const music = opt.music ? MUSIC[opt.musicVol] : 0;
    mx.effects.on = opt.sfx;
    mx.on.music = opt.music;
    mx.sfx.gain.setTargetAtTime(opt.sfx ? SFX_LEVEL : 0, t, 0.02);
    mx.sfxRev.gain.setTargetAtTime(opt.sfx ? 1 : 0, t, 0.02);
    mx.air.gain.setTargetAtTime(opt.sfx ? 1 : 0, t, 0.02);
    mx.music.gain.setTargetAtTime(music, t, 0.05);
    mx.musRev.gain.setTargetAtTime(music, t, 0.05);
  },
  set(key, on) {
    opt[key] = on;
    save(key, on ? 'on' : 'off');
    audio.apply();
    askForSound(wanted());
    keepAwake(wanted());
  },
  /** High, medium, low, off, and round again. */
  stepMusic() {
    const next = opt.music ? LEVELS[LEVELS.indexOf(opt.musicVol) + 1] : LEVELS[0];
    if (next) {
      opt.musicVol = next;
      save('musicVol', next);
    }
    audio.set('music', !!next);
  },

  /* what the game calls */
  play: (name, o) => (live() ? mx.play(name, o) : false),
  jingle(kind) {
    if (live()) mx.jingle(kind);
  },
  song(name, o) {
    wantSong = name;
    if (mx && !quiet()) mx.song(name, o);
  },
  mood(name) {
    wantMood = name;
    if (mx && !quiet()) mx.ambience(name);
  },
  intensity: k => mx?.intensity(k),
  enrage() {
    if (mx && !quiet()) mx.enrage();
  },
  /** why: 'menu', 'still' or 'danger'. */
  muffle: (why, on) => mx?.setMuffle(why, on),
  dip(depth, secs) {
    if (mx && !quiet()) mx.dip(depth, secs);
  },
  ear(x, z) {
    if (mx) Object.assign(mx.effects.ear, { x, z });
  },
  /** After a stretch that ran without sound. */
  sync() {
    if (!mx) return;
    mx.song(wantSong);
    if (mx.mood !== wantMood) mx.ambience(wantMood);
  },
  /** For tests: plays something into memory and hands back the samples. */
  async bounce(seconds, setup, rate = 44100) {
    const m = new Mixer(new OfflineAudioContext(2, Math.floor(seconds * rate), rate), true);
    setup(m);
    m.schedule(seconds);
    return m.ctx.startRendering();
  },
};
