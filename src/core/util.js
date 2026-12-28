// Small maths and page helpers.

/* ---------- utils ---------- */
export const TAU = Math.PI * 2;
export const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
export const randi = (a, b) => Math.floor(rand(a, b + 1));
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const angTo = (dx, dz) => Math.atan2(dx, dz);
export const wrapA = a => ((((a + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
export const adiff = (a, b) => Math.abs(wrapA(a - b));
export const angLerp = (a, b, t) => a + wrapA(b - a) * t;
/** Turns a towards b, quickly at first, but never faster than max (radians a second). */
export const turnTo = (a, b, rate, max, dt) => a + clamp(wrapA(b - a) * (1 - Math.exp(-rate * dt)), -max * dt, max * dt);
export const easeOut = t => 1 - (1 - t) * (1 - t);
export const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const $ = id => document.getElementById(id);
export const esc = s =>
  String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
