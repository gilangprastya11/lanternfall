// Rain: streaks that light up near lanterns, and splashes where the drops land. The rings on the water are drawn by the
// water itself (lfRings in terrain.js). How hard it rains comes from the mood of the wave.
import * as THREE from 'three';
import { scene, U, mulberry, noMirror } from '../gfx.js';

const DROPS = 1500;
const SPLASHES = 420;

const TOOLS = `uniform float uTime,uRain,uNight;uniform vec2 uCenter;uniform vec4 uLamp[8];uniform vec3 uLampC[8];
vec2 wrap(vec2 p,vec2 s){vec2 lo=uCenter-s*.5;return lo+mod(p-lo,s);}
// daylight plus the lanterns close by
vec3 shine(vec3 p){vec3 c=mix(vec3(.80,.88,1.),vec3(.42,.52,.72),uNight);
for(int i=0;i<8;i++){vec3 q=uLamp[i].xyz-p;float d=dot(q,q),r=uLamp[i].w;c+=uLampC[i]*.9*pow(max(0.,1.-d/(r*r+.01)),2.)/(1.+d*.6);}return c;}
`;
function particles(count, seed, vertex, fragment) {
  const rng = mulberry(seed);
  const quad = new THREE.PlaneGeometry(1, 1);
  const g = new THREE.InstancedBufferGeometry();
  g.index = quad.index;
  g.setAttribute('position', quad.attributes.position);
  g.setAttribute('uv', quad.attributes.uv);
  const own = Float32Array.from({ length: count * 4 }, rng);
  g.setAttribute('aRnd', new THREE.InstancedBufferAttribute(own, 4));
  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: U,
    vertexShader: `attribute vec4 aRnd;varying vec2 vUv;varying vec3 vC;varying float vA;${TOOLS}${vertex}`,
    fragmentShader: `varying vec2 vUv;varying vec3 vC;varying float vA;${fragment}`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false;
  mesh.renderOrder = 5;
  scene.add(noMirror(mesh));
  return mesh;
}
const streaks = () =>
  particles(
    DROPS,
    21,
    `void main(){vUv=uv;vec2 s=vec2(46.,42.);float y=mod(aRnd.y*15.-uTime*(20.+aRnd.w*9.),15.);
vec2 at=wrap(aRnd.xz*s-vec2(.13,.07)*y,s);vec3 low=vec3(at.x,y,at.y),high=low+vec3(.13,1.,.07)*(.55+aRnd.w*.6);
vec4 a=viewMatrix*vec4(low,1.),b=viewMatrix*vec4(high,1.);vec2 along=normalize(b.xy-a.xy+1e-5),side=vec2(along.y,-along.x);
vec4 v=mix(a,b,uv.y);v.xy+=side*position.x*(.012+.0009*-v.z);gl_Position=projectionMatrix*v;
vC=shine(low);vA=step(aRnd.w*.37+aRnd.x*.63,uRain)*(.30+.25*aRnd.z)*smoothstep(1.5,5.,-v.z);}`,
    'void main(){float a=vA*sin(vUv.x*3.1416)*smoothstep(0.,.25,vUv.y)*smoothstep(1.,.45,vUv.y);gl_FragColor=vec4(vC,a);}',
  );
// a small crown of water that opens and falls back, somewhere new every time
const splashes = () =>
  particles(
    SPLASHES,
    22,
    `void main(){vUv=uv;float beat=uTime*(2.4+aRnd.w)+aRnd.z*9.,k=fract(beat),turn=floor(beat);vec2 s=vec2(44.,38.);
vec2 at=wrap(fract(aRnd.xy+turn*vec2(.6180,.7549))*s,s);float grow=.07+.16*sqrt(k);
vec4 v=viewMatrix*vec4(at.x,.05+grow*.35,at.y,1.);v.xy+=position.xy*vec2(grow*1.5,grow*1.1);gl_Position=projectionMatrix*v;
vC=shine(vec3(at.x,.2,at.y))*1.15;vA=step(aRnd.w,uRain*1.1)*(1.-k)*.75;}`,
    `void main(){vec2 q=vUv*2.-1.;float r=length(q*vec2(1.,1.7)+vec2(0.,.55));float ring=smoothstep(.22,.0,abs(r-.6))*.45;
float drops=smoothstep(.13,.02,length(q-vec2(-.55,.45)))+smoothstep(.12,.02,length(q-vec2(.6,.3)))+smoothstep(.11,.02,length(q-vec2(.08,.72)));
gl_FragColor=vec4(vC,clamp(ring+drops,0.,1.)*vA);}`,
  );

export function rain() {
  const all = [streaks(), splashes()];
  return () => all.forEach(m => (m.visible = U.uRain.value > 0.02));
}
