// Patches of ground that keep doing something for a while: poison, fire, a gravity well.
import { scene } from '../gfx.js';
import { K, fxMesh, setP, setO, releaseAll, puff } from '../fx.js';
import { TAU, rand } from '../core/util.js';
import { S, P, G } from '../core/state.js';
import { hitCircle } from './damage.js';
import { hurtPlayer } from '../hero/player.js';

const LOOKS = {
  venom: {
    mesh: K.PORTAL,
    color: 0x7ac83a,
    puffs: [
      ['smoke', 0x7ab848, 9, 1.5],
      ['spark', 0xb8ff6a, 10, 0.14],
    ],
  },
  toxic: {
    mesh: K.PORTAL,
    color: 0xe048b8,
    puffs: [['spark', 0xff9ae8, 12, 0.16]],
  },
  fire: { mesh: K.PORTAL, color: 0xff5a1a, puffs: [['fire', 0xff7a22, 16, 0.8]] },
  gravity: { mesh: K.PORTAL, color: 0x9a50ff, puffs: [['spark', 0xd8b0ff, 26, 0.18]] },
  bind: { mesh: K.RUNE, color: 0xffd890, puffs: [['spark', 0xffe8b8, 16, 0.15]] },
  moon: { mesh: K.PORTAL, color: 0xb8c8ff, puffs: [['spark', 0xe8f0ff, 40, 0.2]] },
};

/**
 * z: x, z, r, dur, kind (see LOOKS), every (seconds between hits)
 *    dmg: damage to enemies on each hit, opts: for dmgEnemy
 *    hurts: damage to the hero while standing in it
 *    each(zone, dt): anything else, every frame; end(zone): when it is over; gone(): always, to clean up
 */
export function addZone(z) {
  const look = LOOKS[z.kind];
  const mesh = fxMesh(look.mesh, look.color, 0.75);
  mesh.position.set(z.x, 0.1, z.z);
  mesh.scale.setScalar(z.r);
  scene.add(mesh);
  G.zones.push({ every: 0.5, tick: 0, t: 0, opts: {}, ...z, look, mesh });
}

export function removeZone(i) {
  const z = G.zones[i];
  z.gone?.();
  scene.remove(z.mesh);
  releaseAll(z.mesh);
  G.zones.splice(i, 1);
}

function particles(z, dt) {
  for (const [kind, color, perSecond, size] of z.look.puffs) {
    if (Math.random() > dt * perSecond) continue;
    const a = rand(0, TAU);
    const r = Math.sqrt(Math.random()) * z.r;
    puff(kind, z.x + Math.sin(a) * r, 0.25, z.z + Math.cos(a) * r, color, 1, 0.3, size, 0.9, 0.9, kind === 'smoke' ? 0 : -0.4);
  }
}

export function updateZones(dt) {
  for (let i = G.zones.length - 1; i >= 0; i--) {
    const z = G.zones[i];
    z.t += dt;
    z.tick -= dt;
    z.each?.(z, dt);
    if (!S.sim) {
      setP(z.mesh, Math.min(1, z.t * 4));
      setO(z.mesh, 0.75 * Math.min(1, (z.dur - z.t) * 3));
      particles(z, dt);
    }
    if (z.tick <= 0) {
      z.tick = z.every;
      if (z.dmg) hitCircle(z.x, z.z, z.r, z.dmg, 0, { crit: 0, quiet: true, ...z.opts });
    }
    if (z.hurts && Math.hypot(P.x - z.x, P.z - z.z) < z.r) hurtPlayer(z.hurts, z.x, z.z);
    if (z.t < z.dur) continue;
    z.end?.(z);
    removeZone(G.zones.indexOf(z));
  }
}
