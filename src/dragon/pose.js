// What the dragon's body does for each thing it does in the fight. The fight itself is in fight.js.
import { clamp, wrapA } from '../core/util.js';
import { newWings } from './wings.js';

/**
 * y: how far the body is raised, pitch: nose up is negative, neck: bend of the lower half, curl: of the upper half,
 * head: where the head points, down is positive, jaw: how far open, tail: swing to the side, lift: tail raised,
 * air: legs hang free, rear: front legs lifted, spin: body turned on the spot, fire: glow in the throat, maw: in the mouth
 */
const STAND = {
  y: 0,
  pitch: 0,
  roll: 0,
  neck: -0.3,
  curl: 0.34,
  head: 0.34,
  jaw: 0.1,
  look: 0,
  tail: 0,
  lift: 0,
  air: 0,
  rear: 0,
  fire: 0.12,
  maw: 0,
};
export const newPose = () => ({ now: { ...STAND, spin: 0 }, wings: newWings(), beat: 0 });

const ease = t => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};
const ROAR = { neck: -0.36, curl: 0.02, head: -0.5, jaw: 0.95, pitch: -0.1, fire: 0.5, wings: 'roar' };

// each gets the moment (seconds), how long it all takes, the dragon and the time; gives back what differs from standing
const spent = (t, dur, e, clock) => ACTS.tired(t, dur, e, clock);
export const ACTS = {
  roar: (t, dur, e, clock) =>
    t < 0.3
      ? { y: -0.3, neck: 0.15, curl: 0.2, head: 0.5, jaw: 0.2, wings: 'idle' }
      : { ...ROAR, look: Math.sin(clock * 5) * 0.16, jaw: 0.85 + Math.sin(clock * 34) * 0.08 },
  breath: (t, dur, e) =>
    t < e.act.wait
      ? {
          neck: -0.52,
          curl: 0.2,
          head: 0.1,
          jaw: 0.25,
          pitch: -0.16,
          look: e.fireA - e.face,
          fire: ease(t / e.act.wait) * 1.3,
          wings: 'fire',
        }
      : {
          neck: 0.1,
          curl: 0.13,
          head: 0.42,
          jaw: 0.95,
          pitch: 0.07,
          y: -0.3,
          look: e.fireA - e.face,
          fire: 1.3,
          maw: 1,
          wings: 'fire',
          quick: 14,
        },
  // the long breath, the ray, and out of breath
  sear: (t, dur, e, clock) => (t < e.act.wait + e.act.sweep ? ACTS.breath(t, dur, e) : spent(t, dur, e, clock)),
  bite: (t, dur, e) =>
    t < e.act.wait
      ? { neck: -0.62, curl: 0.42, head: 0.35, jaw: 0.5 * ease(t / e.act.wait), pitch: -0.12, wings: 'flare', quick: 11 }
      : t < e.act.wait + 0.14
        ? { neck: 0.3, curl: 0.0, head: 0.05, jaw: 1, pitch: 0.14, y: -0.35, wings: 'low', quick: 30 }
        : { neck: 0.22, curl: 0.06, head: 0.15, jaw: 0, pitch: 0.1, y: -0.3, wings: 'low', quick: 26 },
  claws: t => {
    const second = t > 0.75;
    const q = second ? (t - 0.75) / 0.6 : t / 0.6; // 1 is the blow
    const side = second ? -1 : 1;
    if (q < 1)
      return {
        rear: 0.55 * ease(q * 1.5),
        pitch: -0.3 * ease(q * 1.5),
        roll: side * 0.16,
        look: side * 0.3,
        jaw: 0.4,
        head: 0.55,
        wings: 'flare',
      };
    return { rear: 0, pitch: 0.1, roll: -side * 0.2, look: -side * 0.45, y: -0.25, jaw: 0.6, head: 0.5, wings: 'low', quick: 24 };
  },
  inferno: (t, dur, e, clock) =>
    t < e.act.wait
      ? {
          rear: 0.4,
          pitch: -0.4 * ease(t / 0.8),
          neck: -0.5,
          curl: 0.05,
          head: -0.35,
          jaw: 0.6 + Math.sin(clock * 30) * 0.06,
          fire: 0.4 + (1.6 * t) / e.act.wait,
          maw: 0.7,
          wings: 'roar',
        }
      : { rear: 0, pitch: 0.14, y: -0.5, neck: 0.1, head: 0.4, jaw: 1, fire: 1.6, maw: 1, wings: 1.3 / 8, quick: 24 },
  stomp: (t, dur) =>
    t < dur * 0.8
      ? {
          rear: ease(t / (dur * 0.5)),
          pitch: -0.62 * ease(t / (dur * 0.6)),
          y: 0.15,
          neck: -0.1,
          curl: 0.35,
          head: 0.8,
          jaw: 0.6,
          wings: 'flare',
        }
      : { rear: 0, pitch: 0.12, y: -0.4, neck: 0, head: 0.5, jaw: 0.7, wings: 1.3 / 8, quick: 26 },
  whip: (t, dur, e) => {
    const p = ease((t - e.act.wait) / 0.5);
    if (t < e.act.wait) return { y: -0.35, neck: -0.2, tail: 0.9, look: -0.5, head: 0.4, jaw: 0.3, lift: -0.1, wings: 'low' };
    return {
      spin: p * Math.PI * 2,
      tail: -0.75 * Math.sin(p * Math.PI),
      lift: 0.06,
      look: 0.5,
      jaw: 0.7,
      wings: 'flare',
      quick: 16,
    };
  },
  gust: (t, dur, e) => ({
    wings: (t - e.act.wait) / e.act.every + 0.3, // the wings are down when the wave leaves
    pitch: -0.26,
    y: 0.12,
    neck: -0.34,
    head: 0.5,
    jaw: 0.5,
    fire: 0.8,
    quick: 18,
  }),
  rise: t =>
    t < 0.4
      ? { y: -0.6, wings: 0, pitch: 0.05, head: 0.1, quick: 12 }
      : { air: ease((t - 0.4) / 0.3), wings: 0.1 + (t - 0.4) * 1.5, pitch: -0.4, neck: -0.05, head: 0.05, quick: 18 },
  pass: (t, dur, e) => ({
    air: 1,
    wings: t > e.act.wait ? 'glide' : 0,
    pitch: 0.1,
    neck: 0.22,
    curl: 0.1,
    head: 0.6,
    jaw: 0.95,
    fire: 1.2,
    maw: 1,
    lift: 0.05,
    quick: 9,
  }),
  land: (t, dur) => {
    const q = t / dur;
    return q < 0.55
      ? { air: 1, wings: 'swoop', pitch: 0.25, neck: 0.1, head: 0.3, quick: 9 }
      : {
          air: 1 - ease((q - 0.75) / 0.25),
          wings: q < 0.85 ? 'flare' : 1.4 / 8,
          pitch: -0.42,
          neck: -0.1,
          head: 0.4,
          jaw: 0.5,
          quick: 14,
        };
  },
  tired: (t, dur, e, clock) => ({
    y: -0.62 + Math.sin(clock * 4.5) * 0.06,
    pitch: 0.06,
    neck: 0.26,
    curl: 0.02,
    head: 0.3,
    jaw: 0.5 + Math.sin(clock * 9) * 0.12,
    fire: 0,
    wings: 'low',
    quick: 5,
  }),
  fall: t => ({
    y: -1.25 * ease(t * 1.4),
    roll: 0.35 * ease(t),
    pitch: 0.12,
    neck: 0.42,
    curl: 0.12,
    head: 0.15,
    jaw: 0.6,
    tail: 0.5,
    fire: 0,
    wings: 'swoop',
    quick: 7,
  }),
};

/** Brings the body closer to the pose it should have. */
export function movePose(e, dt, clock) {
  const { pose } = e.parts;
  const act = e.dying ? { name: 'fall', t: 1 - e.dying / e.dieT, dur: 1 } : e.act;
  const want = { ...STAND, wings: 'idle', quick: 9, ...(act && ACTS[act.name](act.t, act.dur, e, clock)) };
  if (!act) {
    want.look = wrapA(e.see - e.face || 0);
    want.head += Math.sin(clock * 1.1) * 0.05;
  }
  want.look = clamp(wrapA(want.look), -1.5, 1.5);
  const k = 1 - Math.exp(-want.quick * dt);
  for (const key of Object.keys(STAND)) pose.now[key] += (want[key] - pose.now[key]) * k;
  pose.now.spin = want.spin || 0; // a turn all the way round ends where it began
  return want;
}
