// Falling embers, lightning, and simple banks of mist for computers that skip the volumetric fog.
// Which one you get depends on the mood of the wave. The rain is in rain.js.
import * as THREE from 'three';
import { scene, U, Q, TIERS, mulberry, flashLight, currentMood, noMirror } from '../gfx.js';
import { anim } from '../world.js';
import { audio } from '../audio.js';
import { S, P } from '../core/state.js';

const FADE = 0.5; // how quickly the weather changes, per second
const HAS = { mist: ['fog'], grave: ['fog'], ember: ['ash'], inferno: ['ash'], abyss: ['ash'], throne: ['ash'] };

const blend = { transparent: true, depthWrite: false };
const randoms = (n, size, seed) => {
  const rng = mulberry(seed);
  return new THREE.BufferAttribute(Float32Array.from({ length: n * size }, rng), size);
};
// keeps a box of particles around the camera
const WRAP = 'vec2 wrap(vec2 p,vec2 s){vec2 lo=uCenter-s*.5;return lo+mod(p-lo,s);}';

function ash() {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', randoms(420, 3, 22));
  const m = new THREE.ShaderMaterial({
    ...blend,
    blending: THREE.AdditiveBlending,
    uniforms: { ...U, uOn: { value: 0 } },
    vertexShader: `uniform float uTime,uPx;uniform vec2 uCenter;varying float vA;${WRAP}
void main(){vec3 p=position;float y=mod(p.y*11.-uTime*(.7+p.x*.8),11.);vec2 q=p.xz*vec2(46.,40.)+vec2(sin(uTime*.5+p.y*40.)*1.6+uTime*.9,cos(uTime*.4+p.x*40.)*1.3);
vec4 v=viewMatrix*vec4(wrap(q,vec2(46.,40.)).x,y,wrap(q,vec2(46.,40.)).y,1.);gl_Position=projectionMatrix*v;
vA=(.45+.55*sin(uTime*(3.+p.x*4.)+p.z*60.))*smoothstep(0.,1.2,y);gl_PointSize=uPx*(70.+p.z*110.)/-v.z;}`,
    fragmentShader:
      'uniform float uOn;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.7,.62,.16)*exp(-d*d*5.)*vA*uOn*smoothstep(1.,.7,d),1.);}',
  });
  return new THREE.Points(g, m);
}

function fog() {
  const g = new THREE.InstancedBufferGeometry();
  const quad = new THREE.PlaneGeometry(1, 1);
  g.index = quad.index;
  g.setAttribute('position', quad.attributes.position);
  g.setAttribute('uv', quad.attributes.uv);
  g.setAttribute('aAt', new THREE.InstancedBufferAttribute(randoms(26, 3, 23).array, 3));
  g.instanceCount = 26;
  const m = new THREE.ShaderMaterial({
    ...blend,
    uniforms: { ...U, uOn: { value: 0 }, uColor: { value: new THREE.Color(0.62, 0.82, 0.76) } },
    vertexShader: `attribute vec3 aAt;uniform float uTime;uniform vec2 uCenter;varying vec2 vUv,vQ;varying float vA;${WRAP}
void main(){vQ=uv*2.-1.;vec2 s=vec2(52.,46.);vec2 q=wrap(aAt.xz*s+vec2(uTime*(.5+aAt.y*.5),sin(uTime*.1+aAt.x*20.)*2.),s);
vec2 e=abs(q-uCenter)/(s*.5);vA=(1.-smoothstep(.6,1.,max(e.x,e.y)))*(.5+aAt.y*.5);vUv=uv+aAt.xy*7.;
vec4 v=viewMatrix*vec4(q.x,.7+aAt.y*.9,q.y,1.);v.xy+=position.xy*vec2(17.,5.5);gl_Position=projectionMatrix*v;}`,
    fragmentShader: `uniform float uOn,uTime,uNight;uniform vec3 uColor;uniform sampler2D uNoise;varying vec2 vUv,vQ;varying float vA;
void main(){float soft=smoothstep(1.,.1,length(vQ));vec2 f=vUv*.16;float n=texture2D(uNoise,f+uTime*.006).r;gl_FragColor=vec4(uColor*(1.-.45*uNight),n*n*1.1*soft*vA*uOn);}`,
  });
  return new THREE.Mesh(g, m);
}

// far away flashes, thunder a moment later
let nextFlash = 5;
function lightning(dt) {
  nextFlash -= dt;
  if (nextFlash > 0) return;
  nextFlash = 5 + Math.random() * 9;
  flashLight(P.x + (Math.random() - 0.5) * 20, 14, P.z - 12, 0xbfd4ff, 900, 0.5);
  audio.play('thunder', { vol: 0.5, delay: 0.5 + Math.random() * 0.8 });
}

export function weather() {
  const kinds = { ash: ash(), fog: fog() };
  for (const m of Object.values(kinds)) {
    m.frustumCulled = false;
    m.visible = false;
    m.renderOrder = 5;
    scene.add(noMirror(m));
  }
  anim.push(dt => {
    const now = HAS[currentMood()] || [];
    for (const [name, m] of Object.entries(kinds)) {
      const on = m.material.uniforms.uOn;
      const goal = now.includes(name) && !(name === 'fog' && TIERS[Q.tier].fog) ? 1 : 0;
      on.value += Math.sign(goal - on.value) * Math.min(Math.abs(goal - on.value), dt * FADE);
      m.visible = on.value > 0.01;
    }
    if (currentMood() === 'storm' && !S.paused) lightning(dt);
  });
}
