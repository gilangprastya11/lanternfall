// The attacks of the ordinary enemies. Every attack goes: warn, strike, rest. The rest is the hero's chance.
//
// every: seconds between attacks, hold: how close it comes while it waits for its turn
// near, far: how far away the hero may be, wind: seconds of warning, aim: part of the warning in which it still turns,
// hit: how long the strike lasts, rest: seconds it stands open afterwards, mul: share of the enemy's damage,
// area: what is dangerous
//   cone [length, half angle], ring radius, spot [radius, how far ahead], lane [length, width], land radius (jumps there),
//   none (it shoots, or the special part in enemies/kinds/ does the work)
// rush: speed along the lane, shot: a ranged attack, then: [next attack, chance], pose: for animate-attacks.js
export const ATTACKS = {
  slime: {
    every: [1.4, 2.4],
    hold: 2,
    moves: {
      pounce: { far: 4.2, wind: 0.6, aim: 0.6, hit: 0.42, rest: 0.9, mul: 1.5, area: { land: 1.25 } },
    },
  },
  goblin: {
    every: [1.3, 2.3],
    hold: 1.9,
    moves: {
      // two quick cuts, the second a little later than expected
      stab: {
        far: 3.3,
        wind: 0.45,
        hit: 0.12,
        rest: 0.6,
        mul: 1,
        area: { cone: [3.2, 0.42] },
        step: 1.3,
        then: ['cut', 0.6],
        pose: 'stab',
      },
      cut: { chain: true, wind: 0.42, hit: 0.12, rest: 0.95, mul: 1.2, area: { cone: [2.5, 0.95] }, step: 0.8, pose: 'cut' },
    },
  },
  bat: {
    every: [1.8, 3],
    hold: 3.4,
    moves: {
      // flies right through and comes out on the other side
      swoop: { near: 1.5, far: 7, wind: 0.55, hit: 0.5, rest: 0.5, mul: 1.5, area: { lane: [8.5, 1.1] }, rush: 17, pose: 'dive' },
    },
  },
  archer: {
    every: [2, 3],
    hold: 0,
    moves: {
      aimed: {
        near: 3.6,
        far: 13,
        shot: true,
        wind: 0.7,
        aim: 0.8,
        hit: 0.1,
        rest: 0.5,
        mul: 1.2,
        area: { lane: [13, 0.35] },
        pose: 'draw',
      },
      volley: { near: 4, far: 11, shot: true, from: 6, wind: 0.85, hit: 0.1, rest: 0.8, mul: 0.9, pose: 'draw' },
      // hops away from someone who came too close, and shoots while it does
      hop: { far: 3.6, shot: true, wind: 0.25, hit: 0.35, rest: 0.7, mul: 0.9, pose: 'draw' },
    },
  },
  brute: {
    every: [1.8, 2.8],
    hold: 2.4,
    moves: {
      club: { far: 4.2, wind: 0.95, hit: 0.15, rest: 1.25, mul: 1.5, area: { spot: [2.3, 2.3] }, pose: 'overhead' },
      sweep: {
        far: 3.6,
        wind: 0.75,
        hit: 0.18,
        rest: 0.8,
        mul: 1.1,
        area: { cone: [3.7, 1.25] },
        then: ['club', 0.5],
        pose: 'cut',
      },
    },
  },
  mother: {
    every: [2.4, 3.4],
    hold: 2.6,
    moves: {
      flop: { far: 6.5, wind: 0.95, aim: 0.6, hit: 0.6, rest: 1.4, mul: 1.5, area: { land: 2.6 } },
      spit: { near: 3, far: 11, shot: true, wind: 0.6, hit: 0.1, rest: 0.8, mul: 0.8 },
    },
  },
  wolf: {
    every: [2, 3.2],
    hold: 4.2, // circles just out of reach
    moves: {
      leap: {
        near: 1,
        far: 6.5,
        wind: 0.5,
        hit: 0.32,
        rest: 0.55,
        mul: 1.3,
        area: { lane: [6, 1.1] },
        rush: 18,
        then: ['bite', 0.45],
      },
      bite: { chain: true, far: 2.6, wind: 0.32, hit: 0.12, rest: 0.8, mul: 1, area: { cone: [2.2, 0.7] }, step: 0.8 },
    },
  },
  bomber: {
    every: [2.8, 3.8],
    hold: 0,
    moves: {
      lob: { near: 3.5, far: 12, shot: true, wind: 0.5, hit: 0.1, rest: 0.5, mul: 1, pose: 'throw' },
      spread: { near: 4.5, far: 11, shot: true, from: 9, wind: 0.8, hit: 0.1, rest: 0.9, mul: 1, pose: 'throw' },
      // leaves one at its feet and runs
      drop: { far: 3.2, shot: true, wind: 0.3, hit: 0.1, rest: 0.1, mul: 1.1, pose: 'throw' },
    },
  },
  shaman: {
    every: [2.8, 3.8],
    hold: 0,
    moves: {
      hex: { far: 14, shot: true, wind: 0.6, hit: 0.1, rest: 0.6, mul: 1, pose: 'throw' },
      // three runes that follow the hero's steps
      runes: { far: 12, shot: true, from: 9, wind: 0.8, hit: 0.1, rest: 1.1, mul: 1, pose: 'cast' },
    },
  },
  knight: {
    every: [1.7, 2.6],
    hold: 2.1,
    moves: {
      bash: {
        near: 1.6,
        far: 4.8,
        shield: true,
        wind: 0.65,
        hit: 0.28,
        rest: 0.6,
        mul: 0.9,
        area: { lane: [4.6, 1.5] },
        rush: 13,
        then: ['slash', 0.7],
        pose: 'bash',
      },
      slash: { far: 2.9, wind: 0.6, hit: 0.14, rest: 0.95, mul: 1.3, area: { cone: [2.9, 0.85] }, pose: 'overhead' },
      // without a shield it swings in anger, three times
      fury: {
        far: 3,
        bare: true,
        wind: 0.45,
        hit: 0.12,
        rest: 0.5,
        mul: 0.8,
        area: { cone: [2.7, 0.8] },
        step: 1.2,
        then: ['fury2', 1],
        pose: 'cut',
      },
      fury2: {
        chain: true,
        wind: 0.32,
        hit: 0.12,
        rest: 0.5,
        mul: 0.8,
        area: { cone: [2.7, 0.8] },
        step: 1.2,
        then: ['slash', 1],
        pose: 'stab',
      },
    },
  },
  wraith: {
    every: [2, 3.2],
    hold: 3.6,
    moves: {
      // gone, then behind the hero
      behind: { near: 2, far: 8, wind: 0.95, aim: 0.55, hit: 0.14, rest: 1, mul: 1.3, area: { cone: [2.8, 1.1] }, pose: 'claw' },
      wail: { far: 3.2, from: 14, wind: 0.8, hit: 0.14, rest: 0.9, mul: 1, area: { ring: 3 }, pose: 'claw' },
    },
  },
  spider: {
    every: [2.4, 3.6],
    hold: 3,
    moves: {
      web: { near: 3, far: 11, shot: true, wind: 0.5, hit: 0.1, rest: 0.35, mul: 0.4, then: ['pounce', 0.8] },
      pounce: { far: 6.5, wind: 0.6, aim: 0.6, hit: 0.38, rest: 0.9, mul: 1.3, area: { land: 1.5 } },
    },
  },
  imp: {
    every: [2.4, 3.6],
    hold: 0,
    moves: {
      fan: { near: 3, far: 11, shot: true, wind: 0.55, hit: 0.1, rest: 0.5, mul: 0.9 },
      // a burning dive that leaves the ground on fire
      dive: { near: 2, far: 7.5, wind: 0.7, hit: 0.5, rest: 0.8, mul: 1.2, area: { lane: [8.5, 1.3] }, rush: 17, pose: 'dive' },
    },
  },
  troll: {
    every: [2.4, 3.4],
    hold: 3,
    moves: {
      slam: { far: 4.4, wind: 0.95, hit: 0.15, rest: 1.3, mul: 1.3, area: { ring: 3.6 }, pose: 'overhead' },
      // ice bursts out of the ground in a line
      rift: { near: 3.5, far: 11, wind: 0.95, hit: 0.5, rest: 1, mul: 1.1, area: { lane: [11, 1.7] }, pose: 'overhead' },
      snowball: { near: 5, far: 14, shot: true, wind: 0.6, hit: 0.1, rest: 0.6, mul: 0.8, pose: 'throw' },
    },
  },
  thornback: {
    every: [2.2, 3.4],
    hold: 3.4,
    moves: {
      // curls up and rolls, bounces off a wall once, and is dizzy afterwards
      roll: {
        near: 1.5,
        far: 9,
        wind: 0.85,
        hit: 1.25,
        rest: 1.7,
        mul: 1.3,
        area: { lane: [11, 1.5] },
        rush: 11.5,
        pose: 'roll',
      },
      quills: { far: 7, shot: true, from: 14, wind: 0.8, hit: 0.1, rest: 1, mul: 0.8, pose: 'roll' },
    },
  },
  hound: {
    every: [2.2, 3.4],
    hold: 4.6,
    moves: {
      // two leaps, the second from where the first one ended
      leap: {
        near: 1.5,
        far: 7.5,
        wind: 0.5,
        hit: 0.34,
        rest: 0.35,
        mul: 1.2,
        area: { lane: [7, 1.2] },
        rush: 19,
        then: ['breath', 0.6],
      },
      breath: { far: 4.2, wind: 0.55, hit: 0.35, rest: 0.9, mul: 1.1, area: { cone: [4.6, 0.55] } },
    },
  },
  fiend: {
    every: [1.9, 2.9],
    hold: 2.8,
    moves: {
      // forehand, backhand, and then the big one
      cleave: {
        far: 4.2,
        wind: 0.7,
        hit: 0.14,
        rest: 0.6,
        mul: 1.1,
        area: { cone: [4.2, 1.1] },
        step: 0.6,
        then: ['backhand', 0.75],
        pose: 'cut',
      },
      backhand: {
        chain: true,
        wind: 0.42,
        hit: 0.14,
        rest: 0.7,
        mul: 1.1,
        area: { cone: [4.2, 1.1] },
        step: 0.9,
        then: ['fissure', 0.5],
        pose: 'stab',
      },
      fissure: { near: 3, far: 11, wind: 0.95, hit: 0.5, rest: 1.2, mul: 1.2, area: { lane: [11.5, 1.8] }, pose: 'overhead' },
      ram: { near: 4, far: 9, wind: 0.8, hit: 0.5, rest: 1.1, mul: 1.2, area: { lane: [9, 2] }, rush: 17, pose: 'bash' },
    },
  },
};

/** Bodies that hurt when touched. Everyone else is safe to walk into. mul: share of the enemy's damage. */
export const BODIES = {
  spikes: { mul: 0.7 },
  fire: { mul: 0.6 },
  venom: { mul: 0.25, poison: 0.9 }, // poison: share of its damage, spread over a few seconds
};
/** How many may attack at the same moment. */
export const TURNS = {
  close: w => Math.min(10, 3 + Math.floor(w / 2.5)),
  shots: w => Math.min(7, 2 + Math.floor(w / 3)),
  gap: w => Math.max(0.1, 0.34 - 0.015 * w), // seconds between two starts
  withBoss: 0.5, // fewer while a boss is there
};
