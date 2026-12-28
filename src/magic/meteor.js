// Meteor Fall: burning stones on the biggest crowd.
import * as THREE from 'three';
import { addFx, glow, puff } from '../fx.js';
import { rand } from '../core/util.js';
import { S, P, later } from '../core/state.js';
import { magicMul } from '../core/stats.js';
import { thickest } from '../combat/damage.js';
import { explode } from '../combat/projectiles.js';
import { setOnFire } from '../combat/status.js';
import { orbMesh } from '../models.js';
import { sfx } from '../ui/sound.js';
import { every } from './timer.js';

const FALL = 0.7;

export function dropMeteor(x, z, r, dmg) {
  sfx('incoming', x, z, { rate: 0.88 / FALL }); // built to end when it lands
  if (!S.sim) {
    const g = new THREE.Group();
    const rock = orbMesh();
    rock.scale.setScalar(2.6);
    g.add(rock, glow(0xff7a2a, 4, 0.9));
    addFx(g, FALL, (o, p) => {
      o.position.set(x - (1 - p) * 7, (1 - p) * 18 + 0.4, z - (1 - p) * 4);
      if (Math.random() < 0.6) puff('fire', o.position.x, o.position.y, o.position.z, 0xff7a22, 1, 0.6, 0.9, 0.5, 0.6);
    });
  }
  later(FALL, () => {
    explode(x, z, r, dmg, 7, { col: 'fire', stun: 0.4, onHit: e => setOnFire(e, dmg * 0.5, 3) });
    S.shake = Math.max(S.shake, 0.22);
  });
}

export function meteor(dt) {
  every(
    'meteor',
    dt,
    l => 5.5 - 0.5 * l,
    l => {
      const n = l >= 5 ? 3 : l >= 3 ? 2 : 1;
      if (!thickest(P.x, P.z, 15)) return false;
      for (let i = 0; i < n; i++)
        later(i * 0.28, () => {
          const e = thickest(P.x, P.z, 15);
          if (e) dropMeteor(e.x + rand(-0.6, 0.6), e.z + rand(-0.6, 0.6), 2.8 + 0.18 * l, (46 + 14 * l) * magicMul());
        });
    },
  );
}
