// The little map: the edge of the field, houses, enemies, chests and gear. North is up, like the camera.
import { $ } from '../core/util.js';
import { S, P, G } from '../core/state.js';
import { arena } from '../core/arena.js';
import { obstacles } from '../world.js';
import { realm } from '../world/realms.js';
import { RARITY } from '../data/rarity.js';

const SIZE = 168; // drawn at this size, shown smaller on phones
const EVERY = 0.08; // seconds between redraws
const TAU = Math.PI * 2;

const canvas = $('map');
const ctx = canvas.getContext('2d');
let wait = 0;
let ground = null; // houses and trees, redrawn only when the field grows
let groundR = 0;
let drawnFor = '';

const scale = () => (SIZE / 2 - 5) / arena.r;
const dot = (c, x, z, r, color) => {
  c.fillStyle = color;
  c.beginPath();
  c.arc(SIZE / 2 + x * scale(), SIZE / 2 + z * scale(), r, 0, TAU);
  c.fill();
};

function drawGround() {
  ground = document.createElement('canvas');
  ground.width = ground.height = SIZE;
  const c = ground.getContext('2d');
  groundR = arena.r;
  drawnFor = realm.now;
  c.fillStyle = 'rgba(24,18,20,.66)';
  c.beginPath();
  c.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 1, 0, TAU);
  c.fill();
  if (realm.now === 'village') dot(c, 0, 0, 6.8 * scale(), 'rgba(255,236,200,.13)');
  for (const o of obstacles)
    if (Math.hypot(o.x, o.z) < arena.r - 1)
      dot(c, o.x, o.z, Math.max(1, o.r * scale()), o.r > 1.3 ? 'rgba(255,230,190,.3)' : 'rgba(160,200,120,.28)');
  c.strokeStyle = 'rgba(255,200,110,.85)';
  c.lineWidth = 2;
  c.beginPath();
  c.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 4, 0, TAU);
  c.stroke();
}

function drawHero() {
  const k = scale();
  ctx.save();
  ctx.translate(SIZE / 2 + P.x * k, SIZE / 2 + P.z * k);
  ctx.rotate(-P.face);
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.moveTo(0, 7);
  ctx.lineTo(4.5, -5);
  ctx.lineTo(0, -2.5);
  ctx.lineTo(-4.5, -5);
  ctx.fill();
  ctx.restore();
}

export function updateMinimap(dt) {
  wait -= dt;
  if (wait > 0) return;
  wait = EVERY;
  if (!ground || drawnFor !== realm.now || Math.abs(groundR - arena.r) > 0.05) drawGround();
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.drawImage(ground, 0, 0);
  for (const c of G.chests) if (!c.done) dot(ctx, c.x, c.z, 3.6 + Math.sin(S.titleT * 5) * 0.8, c.cursed ? '#e0489a' : '#ffc93d');
  for (const pk of G.pickups.filter(q => q.kind === 'cell')) dot(ctx, pk.x, pk.z, 1.2, '#6fd8ff');
  for (const pk of G.pickups.filter(q => q.kind !== 'cell'))
    dot(ctx, pk.x, pk.z, pk.item?.rarity >= 0 ? 3 : 2, pk.item?.rarity >= 0 ? RARITY[pk.item.rarity].css : '#ff9ac0');
  for (const e of G.enemies) if (!e.dying) dot(ctx, e.x, e.z, e.boss ? 6 : e.elite ? 3.6 : 2, e.elite ? '#ffb02d' : '#ff5a4d');
  drawHero();
}
