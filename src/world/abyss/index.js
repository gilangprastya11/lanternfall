// The demon realm: where everything stands. Built once, the first time the hero walks through the portal.
import { scene, MAT, Kit, lamps } from '../../gfx.js';
import { obstacles, chimneys, anim } from '../../world.js';
import { puff } from '../../fx.js';
import { buildAbyssPortal } from '../portal.js';
import { inAbyss } from '../realms.js';
import { camTarget } from '../../ui/camera.js';
import { abyssGround, heightHere } from './ground.js';
import { spire, pillar, brazier, ribs, skull, castle } from './props.js';

const TAU = Math.PI * 2;
const OPEN = 10; // metres around the middle that stay free
const show = K => scene.add(K.mesh(MAT.solid));
const wall = (x, z, r) => obstacles.push({ x, z, r });
const free = (x, z, pad) => obstacles.every(o => Math.hypot(x - o.x, z - o.z) > o.r + pad);

// eight pillars in a ring: cover, and something for the king to run into
function pillars() {
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.39;
    const d = i % 2 ? 18 : 23;
    const [x, z] = [Math.sin(a) * d, Math.cos(a) * d];
    const K = new Kit(200 + i);
    pillar(K, x, z, 1, i % 3 === 1);
    show(K);
    wall(x, z, 1.35);
  }
}
const fires = [];
function braziers() {
  const K = new Kit(210);
  for (let i = 0; i < 14; i++) {
    const near = i < 6;
    const a = near ? (i / 6) * TAU : ((i - 6) / 8) * TAU + 0.2;
    const d = near ? 12.5 : 32;
    const [x, z] = [Math.sin(a) * d, Math.cos(a) * d];
    if (!free(x, z, 1.4)) continue;
    brazier(K, x, z);
    wall(x, z, 0.6);
    fires.push({ x, z });
    lamps.push({ x, y: 2.1, z });
  }
  show(K);
}
function bones() {
  const K = new Kit(220);
  for (const [x, z, turn, s, r] of [
    [-27, -13, 0.7, 1.25, 3.4],
    [30, 17, -0.6, 1.1, 3.1],
  ]) {
    ribs(K, x, z, turn, s);
    wall(x, z, r);
  }
  for (const [x, z, turn, s] of [
    [27, -17, -0.9, 1.3],
    [-20, 27, 2.6, 1],
    [-37, 14, 1.4, 1.5],
  ]) {
    skull(K, x, z, turn, s);
    wall(x, z, 1.7 * s);
  }
  show(K);
}
function spires() {
  let K = new Kit(230);
  const { rng } = K;
  for (let i = 0; i < 170; i++) {
    const inside = i < 26;
    const a = rng() * TAU;
    const d = inside ? OPEN + 4 + Math.sqrt(rng()) * 34 : 50 + Math.sqrt(rng()) * 68;
    const [x, z] = [Math.sin(a) * d, Math.cos(a) * d];
    const s = inside ? 0.7 + rng() * 0.6 : 1.1 + rng() * 2.4;
    if (!free(x, z, inside ? 3.4 : 1)) continue;
    K.at(0, heightHere(x, z), 0);
    spire(K, x, z, s);
    if (d < 60) wall(x, z, 0.85 * s);
    if (i % 22) continue; // several smaller models, so the ones off screen are not drawn
    show(K);
    K = new Kit(231 + i);
  }
  show(K);
}
function rubble() {
  const K = new Kit(240);
  for (let i = 0; i < 260; i++) {
    const [a, d] = [K.rng() * TAU, 3 + Math.sqrt(K.rng()) * 50];
    K.rock(0.06 + K.rng() * 0.2, i % 7 ? 0x3a303c : 0xb8ab92, Math.sin(a) * d, 0.04, Math.cos(a) * d, { jit: 0.2 });
  }
  castle(K, -8, -112);
  show(K);
  // smoke rises from the lakes
  for (let i = 0; i < 9; i++) chimneys.push({ x: Math.sin(i * 0.7) * 44, y: 0.4, z: Math.cos(i * 0.7) * 44 });
}
function burn(dt) {
  if (!inAbyss()) return;
  for (const f of fires) {
    if (Math.random() > dt * 26 || Math.hypot(f.x - camTarget.x, f.z - camTarget.z) > 24) continue;
    puff('fire', f.x, 1.7, f.z, 0xff7a22, 1, 0.25, 0.75, 0.55, 2.2, -0.6, 0.22);
  }
}

export function buildAbyss() {
  abyssGround();
  buildAbyssPortal();
  pillars();
  braziers();
  bones();
  spires();
  rubble();
  anim.push(burn);
}
