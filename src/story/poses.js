// How people stand, talk, cheer, kneel and lie. Arms are [forward (negative is up), turn, out, elbow], legs [thigh, knee].
const arms = (x, y, z, e) => ({ aL: [x, -y, -z, e], aR: [x, y, z, e] });
const ON_KNEE = { legL: [-1.45, 1.5], legR: [0.15, 1.55], y: -0.4 };

/** Each gets the time and a number that differs from person to person. */
export const POSES = {
  stand: (t, s) => ({ ...arms(Math.sin(t * 1.7 + s) * 0.03, 0, 0.1, -0.22), look: [0, Math.sin(t * 0.5 + s) * 0.12] }),
  talk: (t, s) => ({
    aL: [0, 0, -0.12, -0.4],
    aR: [-0.65 + Math.sin(t * 3.1 + s) * 0.22, -0.1, 0.2, -1.05 + Math.sin(t * 4.3 + s) * 0.3],
    look: [Math.sin(t * 5.2) * 0.06, Math.sin(t * 2.3) * 0.08],
  }),
  shy: () => ({ ...arms(-0.45, -0.35, 0, -0.9), look: [0.18, 0] }),
  hips: (t, s) => ({ ...arms(0.15, 0.5, 0.75, -1.5), look: [Math.sin(t + s) * 0.05, 0] }),
  cane: (t, s) => ({
    aL: [0, 0, -0.12, -0.4],
    aR: [-0.5, 0, 0.12, -0.45],
    bend: 0.12,
    look: [-0.08, Math.sin(t * 0.6 + s) * 0.1],
  }),
  lantern: (t, s) => ({ aL: [-1.15 + Math.sin(t * 2 + s) * 0.04, 0, -0.1, -0.55], aR: [0, 0, 0.12, -0.3] }),
  lanternUp: t => ({
    aL: [-2.0 + Math.sin(t * 9) * 0.05, 0, -0.15, -0.35],
    aR: [-0.7, 0.2, 0.3, -1.4],
    bend: 0.14,
    look: [-0.1, 0],
  }),
  scream: t => ({
    aL: [-1.7, 0, -0.35, -0.6],
    aR: [-1.9 + Math.sin(t * 21) * 0.06, -0.3, 0.35, -1.75],
    bend: -0.1,
    look: [-0.28, Math.sin(t * 17) * 0.06],
  }),
  fear: t => ({ ...arms(-1.5, -0.45, 0.1, -1.9), bend: 0.2, look: [0.1, Math.sin(t * 13) * 0.05], y: -0.05 }),
  point: () => ({ aL: [0, 0, -0.12, -0.3], aR: [-1.5, 0, 0.1, -0.05], turn: 0.12 }),
  wave: t => ({ aL: [0, 0, -0.12, -0.3], aR: [-2.6, 0, 0.35 + Math.sin(t * 9) * 0.28, -0.35], look: [-0.05, 0] }),
  sweep: (t, s) => {
    const q = Math.sin(t * 2.6 + s);
    return {
      aL: [-0.75, 0.35, 0, -0.75 + q * 0.1],
      aR: [-0.95, -0.25, 0, -0.5 - q * 0.1],
      bend: 0.16,
      turn: q * 0.3,
      look: [0.25, 0],
    };
  },
  carry: () => ({ ...arms(-0.75, -0.25, 0, -0.95), look: [0, 0] }),
  hammer: (t, s) => {
    const q = Math.max(0, Math.sin(t * 4.4 + s));
    return {
      aL: [-0.7, 0.2, -0.05, -0.8],
      aR: [-0.75 - q * 1.5, 0, 0.1, -0.7 - q * 0.6],
      bend: 0.18 - q * 0.08,
      look: [0.28, 0],
    };
  },
  // a hand over the shoulder, to take off the pack
  shrug: () => ({ aL: [-0.5, 0.3, -0.2, -1.6], aR: [-0.5, -0.3, 0.2, -1.6], bend: 0.22, turn: 0.35, look: [0.15, 0.4] }),
  give: () => ({ aL: [0, 0, -0.12, -0.3], aR: [-1.15, 0, 0, -0.35], bend: 0.12 }),
  cheer: (t, s) => {
    const hop = Math.abs(Math.sin(t * 5 + s));
    return {
      ...arms(-2.75 + Math.sin(t * 10 + s) * 0.16, 0, 0.28, -0.25),
      y: hop * 0.16,
      legL: [-0.1 * hop, 0.3 * (1 - hop)],
      legR: [-0.1 * hop, 0.3 * (1 - hop)],
      look: [-0.15, 0],
    };
  },
  clap: (t, s) => {
    const q = Math.abs(Math.sin(t * 9 + s));
    return { ...arms(-1.05, -0.35 - q * 0.3, 0, -1.0), look: [-0.05, Math.sin(t * 2 + s) * 0.1] };
  },
  pray: () => ({ ...arms(-0.85, -0.55, 0, -1.5), look: [0.15, 0] }),
  // the hero
  ready: t => ({
    aL: [-0.5, 0.2, -0.25, -0.9],
    aR: [-0.95 + Math.sin(t * 2.5) * 0.04, 0, 0.2, -0.5],
    bend: 0.16,
    turn: -0.2,
    legL: [-0.4, 0.35],
    legR: [0.35, 0.3],
    y: -0.05,
  }),
  raise: () => ({
    aL: [-0.2, 0, -0.3, -0.6],
    aR: [-2.85, 0, 0.12, -0.1],
    bend: -0.12,
    look: [-0.25, 0],
    legL: [-0.15, 0.1],
    legR: [0.15, 0.1],
  }),
  stone: t => ({ ...ON_KNEE, ...arms(-0.95, -0.55, 0, -1.25), bend: 0.2, look: [0.32 + Math.sin(t * 1.5) * 0.03, 0] }),
  kneel: t => ({
    ...ON_KNEE,
    aL: [-0.75, 0, -0.1, -0.35],
    aR: [-0.35, 0, 0.2, -0.3],
    bend: 0.42 + Math.sin(t * 2.6) * 0.03,
    look: [0.25, 0],
  }),
  crouch: () => ({ ...ON_KNEE, ...arms(-1.0, -0.1, 0.05, -0.4), bend: 0.55, look: [0.1, 0] }),
  lie: t => ({
    tilt: -1.5,
    up: 0.27,
    aL: [0.1, 0, -0.75, -0.3],
    aR: [-0.15, 0, 0.6, -0.5],
    legL: [-0.1, 0.15],
    legR: [-0.45, 0.8],
    look: [0.05, 0.35],
    bend: Math.sin(t * 1.6) * 0.02,
  }),
  faceDown: t => ({
    tilt: 1.5,
    up: 0.3,
    aL: [-2.5, 0, -0.5, -0.5],
    aR: [-2.8, 0, 0.35, -0.2],
    legL: [0.05, 0.1],
    legR: [-0.35, 0.6],
    look: [-0.15, 0.7],
    bend: Math.sin(t * 1.6) * 0.02,
  }),
  pushUp: t => ({
    tilt: 0.95,
    up: 0.2,
    aL: [-1.5, 0, -0.25, -0.15],
    aR: [-1.45, 0, 0.25, -0.2],
    legL: [-1.3, 1.7],
    legR: [-0.9, 1.5],
    look: [-0.75 + Math.sin(t * 14) * 0.03, 0],
  }),
  hurt: t => ({
    aL: [-0.6, 0.75, 0, -1.5],
    aR: [0.05, 0, 0.18, -0.15],
    bend: 0.24 + Math.sin(t * 3) * 0.035,
    look: [0.16 + Math.sin(t * 3) * 0.04, 0.05],
    legL: [-0.25, 0.3],
    legR: [0.1, 0.25],
    y: -0.04,
  }),
  // two people, one holding the other up
  lean: t => ({
    aL: [-0.3, 0, -0.2, -0.3],
    aR: [-0.35, 0, 1.45, -0.35],
    bend: 0.42,
    look: [0.45 + Math.sin(t * 3) * 0.05, 0.15],
    roll: -0.12,
  }),
  support: () => ({ aL: [-0.1, 0, -1.25, -0.5], aR: [0, 0, 0.15, -0.4], bend: 0.12, roll: -0.05 }),
};
