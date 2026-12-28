// The edge of the field: a ring of lanterns and a curtain of light. It moves outwards at the start of every wave.
// In the demon realm the posts are horns with a flame, and the light is red.
import * as THREE from 'three';
import { scene, U, MAT, Kit, lamps } from '../gfx.js';
import { lantern, onRoad, obstacles } from '../world.js';
import { arena, radiusFor } from '../core/arena.js';

const POSTS = 54;
const OUTSIDE = 0.9; // the posts stand this far behind the line you cannot cross
const GROW_TIME = 2.6; // seconds
const TAU = Math.PI * 2;

const ring = { r: 0, from: 0, to: 0, t: 1 };
const place = new THREE.Object3D();
let posts;
let curtain;
export const edgeLights = [];
const looks = {}; // the posts of each place
let roads = true; // posts step aside for them

function postGeo() {
  const K = new Kit(80);
  K.cyl(0.34, 0.42, 0.34, 8, 0x8f877a, 0, 0.17, 0, { jit: 0.12 });
  K.box(0.2, 2.2, 0.2, 0x7a4c2c, 0, 1.3, 0, { jit: 0.1 });
  K.box(0.1, 0.1, 0.6, 0x5e3a22, 0, 2.3, -0.2);
  lantern(K, 0, 2.0, -0.44, 0.95);
  return K.geo();
}
function hornGeo() {
  const K = new Kit(81);
  K.rock(0.5, 0x2c2430, 0, 0.2, 0, { jit: 0.2 });
  for (const s of [-1, 1])
    K.tube(
      [
        [s * 0.25, 0, 0],
        [s * 0.62, 0.9, 0],
        [s * 0.5, 1.7, -0.1],
        [s * 0.12, 2.3, -0.25],
      ],
      0.13,
      0x6a5850,
      { a: 7, seg: 12, m: 'stone', jit: 0.1 },
    );
  K.ball(0.2, 0xff5a1a, 0, 1.5, 0, { em: 3 });
  K.cone(0.15, 0.55, 6, 0xffa03a, 0, 1.8, 0, { em: 3 });
  return K.geo();
}
function curtainMesh() {
  const g = new THREE.CylinderGeometry(1, 1, 1, 160, 1, true);
  g.translate(0, 0.5, 0);
  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { ...U, uGrow: { value: 0 }, uTone: { value: new THREE.Color(1.5, 0.82, 0.3) } },
    vertexShader:
      'varying vec3 vW;varying float vH;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vH=position.y;gl_Position=projectionMatrix*viewMatrix*w;}',
    // brighter where the hero comes close, and while it is moving
    fragmentShader: `varying vec3 vW;varying float vH;uniform float uTime,uNight,uGrow;uniform vec3 uHero,uTone;uniform sampler2D uNoise;
void main(){
  float along=atan(vW.x,vW.z)*20.;
  float n=texture2D(uNoise,vec2(along*.06,vH*.12-uTime*.05)).r*.6+texture2D(uNoise,vec2(along*.17+uTime*.01,vH*.3-uTime*.11)).g*.5;
  float close=smoothstep(9.,1.5,distance(vW.xz,uHero.xz));
  float a=pow(1.-vH,2.2)*(.42+close*.6+uGrow*.8)*smoothstep(.25,.8,n+.2*close);
  a+=smoothstep(.05,.0,vH)*(.8+close*.6+uGrow);
  gl_FragColor=vec4(uTone*a,1.);
}`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false;
  scene.add(mesh);
  return mesh;
}

export function buildEdge() {
  looks.village = postGeo();
  posts = new THREE.InstancedMesh(looks.village, MAT.solid, POSTS);
  posts.castShadow = posts.receiveShadow = true;
  posts.frustumCulled = false;
  scene.add(posts);
  curtain = curtainMesh();
  for (let i = 0; i < POSTS; i++) {
    const light = { x: 0, y: 2, z: 0 };
    edgeLights.push(light);
    lamps.push(light);
  }
  growArena(true);
}

/** Changes the posts and the colour of the light when the hero goes to another place. */
export function edgeLook(place) {
  roads = place === 'village';
  looks.abyss ??= hornGeo();
  posts.geometry = looks[place];
  curtain.material.uniforms.uTone.value.setRGB(...(roads ? [1.5, 0.82, 0.3] : [1.7, 0.22, 0.16]));
}

function layOut(r) {
  ring.r = r;
  for (let i = 0; i < POSTS; i++) {
    const a = (i / POSTS) * TAU;
    const x = Math.sin(a) * (r + OUTSIDE);
    const z = Math.cos(a) * (r + OUTSIDE);
    place.position.set(x, 0, z);
    place.rotation.y = a;
    // posts step aside for roads, and for houses and trees on the line
    const hidden = (roads && onRoad(x, z, -1.2)) || obstacles.some(o => o.r > 1 && Math.hypot(o.x - x, o.z - z) < o.r + 0.7);
    place.scale.setScalar(hidden ? 0.001 : 1);
    place.updateMatrix();
    posts.setMatrixAt(i, place.matrix);
    edgeLights[i].x = Math.sin(a) * (r + 0.4);
    edgeLights[i].z = Math.cos(a) * (r + 0.4);
  }
  posts.instanceMatrix.needsUpdate = true;
  curtain.scale.set(r, 4.5, r);
  if (posts.visible) U.uEdge.value = r;
}

/** Scenes are told without the edge, and the world behind it is not dark. */
export function showEdge(on) {
  posts.visible = curtain.visible = on;
  U.uEdge.value = on ? ring.r : 200;
}

/** Moves the edge to where the field ends now. */
export function growArena(instant) {
  const to = arena.r || radiusFor(1);
  Object.assign(ring, { from: instant ? to : ring.r, to, t: instant ? 1 : 0 });
  if (instant && posts) layOut(to);
}

export function updateEdge(dt) {
  if (ring.t >= 1) return;
  ring.t = Math.min(1, ring.t + dt / GROW_TIME);
  const k = ring.t * ring.t * (3 - 2 * ring.t);
  layOut(ring.from + (ring.to - ring.from) * k);
  curtain.material.uniforms.uGrow.value = Math.sin(ring.t * Math.PI) * 0.8;
}
