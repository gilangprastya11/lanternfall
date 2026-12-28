// Grass and wild flowers: one patch of plants that wraps around the camera, so there is always grass where you look.
import * as THREE from 'three';
import { scene, U, Q, TIERS, mulberry, noMirror } from '../gfx.js';
import { LAND, PUDDLES } from './terrain.js';

const SIZE = [54, 46]; // metres covered by the patch
const TAU = Math.PI * 2;
const FLOWERS = 2600;
const PETALS = [0xffffff, 0xfff4d0, 0xffc933, 0xf0608c, 0x9a78f0, 0xff7a4a];

const place = flower => `
vec2 sz=vec2(${SIZE[0]}.,${SIZE[1]}.);vec2 lo=uCenter-sz*.5;vec2 c=lo+mod(aOff.xy-lo,sz);
vec2 e=abs(c-uCenter)/(sz*.5);float n=texture2D(uNoise,c*.05).g,n4=texture2D(uNoise,c*.02+.5).r;
float bare=max(max(lfRoad(c)+(n-.5)*.5,lfPlaza(c)*2.),lfPond(c)*1.6);
float s=aOff.w*(1.-smoothstep(.22,.5,bare))*(1.-smoothstep(.86,1.,max(e.x,e.y)))*(.65+.7*n4);
s*=1.-.85*lfPuddle(c,-.01);
${flower ? 's*=smoothstep(.5,.62,texture2D(uNoise,c*.031+.21).r);' : ''}
float cs=cos(aOff.z),sn=sin(aOff.z);vec3 transformed=position*s;transformed.xz=mat2(cs,sn,-sn,cs)*transformed.xz;
float h=position.y;float gust=texture2D(uNoise,c*.018-uTime*vec2(.045,.02)).r;
vec2 wind=vec2(.9,.42)*((gust-.35)*(.55+.5*uRain)+sin(uTime*2.6+c.x*1.7+c.y*1.3)*.05);
vec2 d=c-uHero.xz;float far=length(d)+1e-3;float press=smoothstep(1.25,.15,far); // bends away from the hero
transformed.xz+=(wind+d/far*press*.7)*h*h*2.2*s;transformed.y*=1.-press*.55;
transformed+=vec3(c.x,lfH(c),c.y);vWP=transformed;vTip=clamp(h*2.4,0.,1.);
${
  flower
    ? 'vC=mix(vec3(.12,.25,.04),aCol,step(.5,color.r));'
    : 'vec3 b=lfGrass(c);vC=mix(b*.42,b*1.6+vec3(.05,.05,0.)+gust*vec3(.06,.07,.01),vTip)*aCol;'
}`;

function material(flower) {
  const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, vertexColors: flower });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
attribute vec4 aOff;attribute vec3 aCol;varying vec3 vC,vWP;varying float vTip;uniform sampler2D uNoise;uniform float uTime;uniform vec3 uHero;uniform vec2 uCenter;
${LAND}${PUDDLES.split('// rings')[0]}`,
      )
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=normalize(vec3(normal.x*.35,1.,normal.z*.35));')
      .replace('#include <begin_vertex>', place(flower));
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vC,vWP;varying float vTip;uniform sampler2D uNoise;uniform float uTime,uCloud,uEdge,uWet;',
      )
      .replace(
        '#include <color_fragment>',
        'diffuseColor.rgb=vC*mix(1.,.78,uWet)*mix(1.,.28,smoothstep(uEdge+1.,uEdge+9.,length(vWP.xz)));',
      )
      .replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;', 'float faceDirection = 1.0;')
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);')
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
reflectedLight.directDiffuse*=1.-uCloud*smoothstep(.45,.75,texture2D(uNoise,vWP.xz*.011+uTime*vec2(.0035,.002)).r);`,
      );
  };
  m.customProgramCacheKey = () => 'patch' + flower;
  return m;
}
function patch(base, count, flower, seed) {
  const rng = mulberry(seed);
  const g = new THREE.InstancedBufferGeometry();
  g.index = base.index;
  for (const k in base.attributes) g.setAttribute(k, base.attributes[k]);
  const at = new Float32Array(count * 4);
  const col = new Float32Array(count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < count; i++) {
    at.set([rng() * SIZE[0], rng() * SIZE[1], rng() * TAU, 0.7 + rng() * 0.6], i * 4);
    const v = 0.82 + rng() * 0.34;
    if (flower) c.set(PETALS[Math.floor(rng() * PETALS.length)]);
    else c.setRGB(v * (0.92 + rng() * 0.22), v, v * 0.9);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('aOff', new THREE.InstancedBufferAttribute(at, 4));
  g.setAttribute('aCol', new THREE.InstancedBufferAttribute(col, 3));
  g.instanceCount = count;
  const m = new THREE.Mesh(g, material(flower));
  m.frustumCulled = false;
  m.receiveShadow = true;
  scene.add(noMirror(m));
  return g;
}
const buffer = (list, size) => new THREE.Float32BufferAttribute(list, size);

/** A tuft of thin blades, each bent in two places. */
function tuft() {
  const BLADES = 6;
  const rng = mulberry(3);
  const pos = [];
  const nor = [];
  const idx = [];
  for (let b = 0; b < BLADES; b++) {
    const a = (b / BLADES) * TAU + rng();
    const [s, c] = [Math.sin(a), Math.cos(a)];
    const root = 0.05 + rng() * 0.09;
    const tall = 0.26 + rng() * 0.3;
    const lean = 0.3 + rng() * 0.35;
    const first = pos.length / 3;
    // height and half width at each level, from root to tip
    for (const [t, w] of [
      [0, 0.022],
      [0.4, 0.021],
      [0.75, 0.014],
    ])
      for (const side of [-1, 1]) {
        const out = root + tall * lean * t * t;
        pos.push(s * out + c * w * side, tall * t, c * out - s * w * side);
        nor.push(s + c * side * 0.7, 1, c - s * side * 0.7);
      }
    pos.push(s * (root + tall * lean), tall, c * (root + tall * lean));
    nor.push(s, 1, c);
    for (const k of [0, 2]) idx.push(first + k, first + k + 1, first + k + 2, first + k + 1, first + k + 3, first + k + 2);
    idx.push(first + 4, first + 5, first + 6);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', buffer(pos, 3));
  g.setAttribute('normal', buffer(nor, 3));
  g.setIndex(idx);
  return g;
}
/** Stem, two leaves and seven petals. The colour marks what is a petal. */
function flower() {
  const pos = [];
  const mark = [];
  const tri = (a, b, c, petal) => {
    pos.push(...a, ...b, ...c);
    for (let i = 0; i < 9; i++) mark.push(petal);
  };
  tri([-0.01, 0, 0], [0.01, 0, 0], [0, 0.34, 0], 0);
  for (const s of [-1, 1]) tri([0, 0.05, 0], [s * 0.05, 0.13, 0.03], [s * 0.13, 0.12, 0], 0);
  for (let k = 0; k < 7; k++) {
    const at = (t, r, y) => [Math.sin(((k + t) / 7) * TAU) * r, y, Math.cos(((k + t) / 7) * TAU) * r];
    tri([0, 0.335, 0], at(0.08, 0.08, 0.365), at(0.45, 0.125, 0.35), 1);
    tri([0, 0.335, 0], at(0.45, 0.125, 0.35), at(0.82, 0.08, 0.365), 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', buffer(pos, 3));
  g.setAttribute('color', buffer(mark, 3));
  g.setAttribute(
    'normal',
    buffer(
      pos.map((_, i) => (i % 3 === 1 ? 1 : 0)),
      3,
    ),
  );
  g.setIndex(pos.slice(0, pos.length / 3).map((_, i) => i));
  return g;
}

export function grass() {
  const blades = patch(tuft(), TIERS.ultra.grass, false, 33);
  const flowers = patch(flower(), FLOWERS, true, 77);
  const amount = T => {
    blades.instanceCount = T.grass;
    flowers.instanceCount = Math.min(FLOWERS, Math.round(T.grass / 9));
  };
  Q.onChange.push(amount);
  amount(TIERS[Q.tier]);
}
