// A small golden arrow over the hero, drawn on top of everything, so you never lose sight of them in a crowd.
import * as THREE from 'three';
import { scene } from '../gfx.js';
import { S, P, G } from '../core/state.js';

const CLOSE = 7; // metres
const CROWD = 7; // this many enemies close by before the arrow shows
const HEIGHT = 3.15;

const material = new THREE.MeshBasicMaterial({ color: 0xffc44a, transparent: true, opacity: 0, depthTest: false, fog: false });
const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.42, 4), material);
arrow.rotation.x = Math.PI;
arrow.renderOrder = 50;
arrow.visible = false;
scene.add(arrow);

export function updateMarker(dt) {
  const near = G.enemies.filter(e => !e.dying && Math.hypot(e.x - P.x, e.z - P.z) < CLOSE).length;
  const goal = S.phase === 'fight' && near >= CROWD ? 0.95 : 0;
  material.opacity += (goal - material.opacity) * Math.min(1, dt * 6);
  arrow.visible = material.opacity > 0.03;
  arrow.position.set(P.x, HEIGHT + Math.sin(S.titleT * 4) * 0.1, P.z);
  arrow.rotation.y = S.titleT * 1.5;
}
