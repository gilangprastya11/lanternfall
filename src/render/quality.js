// Graphics levels. In auto mode the game steps down by itself when frames stay slow.
import { renderer } from './core.js';

// dpr: sharpness, mirror: size of the reflections, fog: samples of the volumetric fog,
// lights: lamps that light the ground, scatter: ferns, pebbles, leaves and other small things
export const TIERS = {
  low: { dpr: 1, post: false, ao: false, msaa: 0, shadow: 1024, grass: 5000, lights: 1, mirror: 0, fog: 0, scatter: false },
  medium: { dpr: 1.5, post: true, ao: false, msaa: 2, shadow: 2048, grass: 9000, lights: 3, mirror: 0.33, fog: 8, scatter: true },
  high: { dpr: 2, post: true, ao: true, msaa: 4, shadow: 2048, grass: 17000, lights: 6, mirror: 0.5, fog: 16, scatter: true },
  ultra: { dpr: 2, post: true, ao: true, msaa: 4, shadow: 4096, grass: 30000, lights: 6, mirror: 0.75, fog: 24, scatter: true },
};
// very old devices cannot draw into precise textures and get the plain picture
if (!renderer.extensions.has('EXT_color_buffer_float') && !renderer.extensions.has('EXT_color_buffer_half_float'))
  for (const t of Object.values(TIERS)) Object.assign(t, { post: false, ao: false, mirror: 0, fog: 0 });

const ORDER = ['low', 'medium', 'high', 'ultra'];
const SLOW = 25; // milliseconds per frame
const touch = window.matchMedia?.('(pointer: coarse)').matches;
const auto = touch ? 'medium' : 'high';

/** onChange: called with the new level. */
export const Q = { mode: 'auto', tier: auto, onChange: [] };
try {
  const saved = localStorage.getItem('lanternfall.gfx');
  if (saved === 'auto' || TIERS[saved]) Q.mode = saved;
} catch (e) {
  /* storage unavailable */
}
if (Q.mode !== 'auto') Q.tier = Q.mode;

export const applyTier = () => Q.onChange.forEach(f => f(TIERS[Q.tier]));

const watch = { time: 0, frames: 0, wait: 3 };
export function setQuality(mode) {
  Q.mode = mode;
  Q.tier = mode === 'auto' ? auto : mode;
  Object.assign(watch, { time: 0, frames: 0, wait: 2 });
  try {
    localStorage.setItem('lanternfall.gfx', mode);
  } catch (e) {
    /* storage unavailable */
  }
  applyTier();
}
export function govern(ms) {
  if (Q.mode !== 'auto' || Q.tier === 'low') return;
  if (watch.wait > 0) {
    watch.wait -= Math.min(ms, 250) / 1000;
    return;
  }
  watch.time += ms;
  watch.frames++;
  if (watch.time < 2500) return;
  if (watch.time / watch.frames > SLOW) {
    Q.tier = ORDER[ORDER.indexOf(Q.tier) - 1];
    applyTier();
    watch.wait = 2;
  }
  watch.time = watch.frames = 0;
}
