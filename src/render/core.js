// The renderer, the scene, the camera and the lights, plus the values every shader can read.
import * as THREE from 'three';
import { NOISE } from './noise.js';

export const LAMPS = 8; // lights that fog and rain can catch at the same time
const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
blank.needsUpdate = true;
export const BLANK = blank;

export const U = {
  uTime: { value: 0 },
  uNoise: { value: NOISE },
  uSurf: { value: null }, // surface textures, see surfaces.js
  uNight: { value: 0 },
  uHero: { value: new THREE.Vector3() },
  uCenter: { value: new THREE.Vector2() },
  uFocus: { value: new THREE.Vector4(0, 0, 0, 0) },
  uRim: { value: new THREE.Color(0.5, 0.6, 0.8) },
  uCloud: { value: 0.35 },
  uPx: { value: 1 },
  uEdge: { value: 31 }, // how far the lanterns reach; the world is dark beyond
  uWet: { value: 0 }, // 0 dry, 1 soaked with large puddles
  uRain: { value: 0 }, // 0 none, 1 pouring
  uMirror: { value: BLANK }, // what the puddles and the pond reflect, see mirror.js
  uMirrorM: { value: new THREE.Matrix4() },
  uMirrorOn: { value: 0 },
  uPond: { value: 1 }, // 0 where there is no pond to reflect anything
  uInMirror: { value: 0 }, // 1 while the reflection is being drawn
  uLamp: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4(0, -99, 0, 0)) }, // x, y, z, reach
  uLampC: { value: Array.from({ length: LAMPS }, () => new THREE.Color(0, 0, 0)) },
};

export const canvas = document.getElementById('c');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.info.autoReset = false;

export const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xa8d8f0, 40, 120);
export const camera = new THREE.PerspectiveCamera(36, 1, 1, 260);

/** Things on this layer never show up in a reflection: the ground, the grass, the water itself. */
const NOT_MIRRORED = 1;
camera.layers.enable(NOT_MIRRORED);
export const noMirror = obj => {
  obj.layers.set(NOT_MIRRORED);
  return obj;
};

export const hemi = new THREE.HemisphereLight(0xffffff, 0x5d7a3a, 1);
export const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -27, right: 27, top: 27, bottom: -27, near: 1, far: 110 });
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.05;
sun.shadow.radius = 2.2;
scene.add(hemi, sun, sun.target);

// a fixed set of point lights, so shaders never recompile in the middle of a fight
const point = (color, reach, decay) => {
  const l = new THREE.PointLight(color, 0, reach, decay);
  l.userData = { t: 0, d: 1, i: 0 };
  scene.add(l);
  return l;
};
export const lamps = []; // { x, y, z } of every lantern in the world
export const heroLight = point(0xffb45e, 13, 1.5);
export const lampLights = [0, 1, 2].map(() => point(0xffa64a, 12, 1.5));
export const fxLights = [0, 1].map(() => point(0xffffff, 12, 1.6));

const left = l => l.userData.t / l.userData.d;
/** A short flash of light, for spells and explosions. */
export function flashLight(x, y, z, color, intensity = 60, dur = 0.3) {
  const l = left(fxLights[0]) <= left(fxLights[1]) ? fxLights[0] : fxLights[1];
  l.position.set(x, y, z);
  l.color.set(color);
  l.userData = { t: dur, d: dur, i: intensity };
}

// soft light and reflections from all around
{
  const s = new THREE.Scene();
  const dome = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;void main(){float h=normalize(p).y;
vec3 c=mix(vec3(.95,.9,.8),vec3(.42,.62,.95),smoothstep(0.,.6,h));c=mix(c,vec3(.30,.33,.2),smoothstep(.02,-.15,h));
c+=vec3(3.,2.5,1.8)*smoothstep(.9,.99,dot(normalize(p),normalize(vec3(.5,.7,.4))));gl_FragColor=vec4(c,1.);}`,
  });
  s.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 12), dome));
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(s, 0.03).texture;
  pm.dispose();
}
