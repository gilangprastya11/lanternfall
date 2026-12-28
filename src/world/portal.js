// The portal the monsters come through: a torn hole in the air, taller than a person.
// One stands in the village from the first wave on, its other end in the demon realm.
import * as THREE from 'three';
import { scene, U, lamps } from '../gfx.js';
import { MAT, Kit } from '../gfx.js';
import { obstacles, anim } from '../world.js';
import { puff, glow, setO } from '../fx.js';
import { rand, lerp } from '../core/util.js';

export const VILLAGE_PORTAL = { x: -6.3, z: -12.7, face: 0.46 };
export const ABYSS_PORTAL = { x: -5.6, z: -9.6, face: 0.53 };
const H = 4.4;
const W = 2.9;

const VERT = 'varying vec2 vQ;void main(){vQ=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const FRAG = `varying vec2 vQ;uniform float uTime,uOpen;uniform sampler2D uNoise;
void main(){
  vec2 p=vQ;float a=atan(p.y,p.x);
  float ragged=(texture2D(uNoise,vec2(a*.16,uTime*.05)).r-.5)*.34+(texture2D(uNoise,vec2(a*.5,uTime*.11)).g-.5)*.16;
  float d=length(p*vec2(1.12,1.))+ragged;
  float edge=mix(.02,.8,uOpen);
  if(uOpen<.01||d>edge+.22)discard;
  float q=d/max(edge,.01);
  float swirl=texture2D(uNoise,vec2(a/6.283+q*.55-uTime*.09,q*.45+uTime*.12)).r;
  float swirl2=texture2D(uNoise,vec2(a/3.1416-q*.8+uTime*.06,q*.8-uTime*.2)).g;
  vec3 deep=mix(vec3(.02,.0,.05),vec3(.34,.05,.62),smoothstep(.35,.8,swirl));
  deep+=vec3(1.5,.32,.12)*pow(smoothstep(.5,.95,swirl2),2.)*q;
  float rim=exp(-abs(d-edge)*17.);
  vec3 c=deep*smoothstep(edge+.02,edge-.05,d)+vec3(2.6,.75,2.9)*rim+vec3(3.,1.6,1.)*pow(rim,4.);
  float alpha=smoothstep(edge+.03,edge-.03,d);
  gl_FragColor=vec4(c,max(alpha*.97,0.));
}`;

/** place: { x, z, face }. Returns { group, open(share, instantly) }. */
export function makePortal(place) {
  const group = new THREE.Group();
  group.position.set(place.x, 0, place.z);
  group.rotation.y = place.face;
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uNoise: U.uNoise, uOpen: { value: 0 } },
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
  });
  const hole = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.5, H * 1.36), mat);
  hole.position.y = H * 0.5;
  hole.renderOrder = 3;
  // the ground around it is broken, and pieces of it float
  const K = new Kit(300);
  for (let i = 0; i < 15; i++) {
    const a = (i / 15) * Math.PI * 2;
    K.rock(0.16 + K.rng() * 0.26, 0x4a4250, Math.sin(a) * (1.5 + K.rng() * 0.5), 0.08, Math.cos(a) * (0.8 + K.rng() * 0.5), {
      jit: 0.15,
      m: 'stone',
    });
  }
  const ground = K.mesh(MAT.solid);
  const F = new Kit(301);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.3;
    F.rock(0.1 + F.rng() * 0.13, 0x4a4250, Math.sin(a) * 1.9, H * 0.5 + Math.cos(a) * 2.3, 0, { jit: 0.15, m: 'stone' });
  }
  const floating = F.mesh(MAT.solid);
  const light = glow(0xb060ff, 9, 0);
  light.position.set(0, H * 0.45, 0.4);
  group.add(ground, floating, hole, light);
  scene.add(group);
  const lamp = { x: place.x + Math.sin(place.face) * 1.2, y: 1.9, z: place.z + Math.cos(place.face) * 1.2 };
  const p = { group, now: 0, to: 0, speed: 0.7, lamp };
  p.open = (share, instantly) => {
    p.to = share;
    if (instantly) p.now = share;
    draw(p, 0);
  };
  const draw = (o, dt) => {
    o.now = lerp(o.now, o.to, 1 - Math.exp(-3.2 * dt));
    mat.uniforms.uOpen.value = o.now;
    group.visible = o.now > 0.01;
    setO(light, 0.42 * o.now);
    floating.rotation.y = Math.sin(U.uTime.value * 0.4) * 0.16;
    floating.position.y = Math.sin(U.uTime.value * 0.9) * 0.12 - (1 - o.now) * 2;
    if (!group.visible || !group.parent?.visible || Math.random() > dt * 22) return;
    const side = rand(-1.3, 1.3);
    puff(
      'spark',
      place.x + Math.cos(place.face) * side,
      rand(0.3, H),
      place.z - Math.sin(place.face) * side,
      0xc080ff,
      1,
      0.7,
      0.17,
      1,
      0.8,
      -0.4,
    );
  };
  anim.push(dt => draw(p, dt));
  draw(p, 0);
  return p;
}

let village = null;
export const villagePortal = () => village;
/** The one in the village, closed until the story opens it. */
export function buildVillagePortal() {
  village = makePortal(VILLAGE_PORTAL);
  obstacles.push({ x: VILLAGE_PORTAL.x, z: VILLAGE_PORTAL.z, r: 1.1 });
}
let abyss = null;
export const abyssPortal = () => abyss;
export function buildAbyssPortal() {
  abyss = makePortal(ABYSS_PORTAL);
  abyss.open(1, true);
  obstacles.push({ x: ABYSS_PORTAL.x, z: ABYSS_PORTAL.z, r: 1.1 });
  lamps.push(abyss.lamp);
}
