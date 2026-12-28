// Combat effects. One shader program draws every glow, shockwave, slash, telegraph and rune, so nothing compiles mid-fight.
import * as THREE from 'three';
import { scene, U, flashLight, lit, Kit } from './gfx.js';

const TAU = Math.PI * 2;
const easeOut = t => 1 - (1 - t) * (1 - t);
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

export const K = { GLOW: 0, SHOCK: 1, TELE: 2, LINE: 3, PORTAL: 4, FROST: 5, RUNE: 6, SCORCH: 7, SLASH: 8, THRUST: 9, BOLT: 10, PILLAR: 11, WARD: 12, STREAK: 13 };
const VS = `uniform float uKind,uBias;uniform vec4 uA;varying vec2 vUv;varying vec3 vN,vV;
void main(){vUv=uv;vec3 p=position;vec4 mv;
if(uKind<.5){mv=modelViewMatrix*vec4(0.,0.,0.,1.);float s=length(modelMatrix[0].xyz);mv.xy+=position.xy*s;}
else{if(uKind>7.5&&uKind<8.5){float a=(uv.x-.5)*uA.x;float r=mix(uA.y,1.,uv.y);p=vec3(sin(a)*r,(uv.y-.5)*uA.z+sin(uv.x*3.14)*uA.w,cos(a)*r);}
mv=modelViewMatrix*vec4(p,1.);}
vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;
if(uBias>0.){vec4 q=mv;q.z+=uBias;q=projectionMatrix*q;gl_Position.z=q.z/q.w*gl_Position.w;}}`;
const FS = `uniform float uKind,uP,uO,uTime,uSeed;uniform vec3 uC;uniform vec4 uA;uniform sampler2D uNoise;varying vec2 vUv;varying vec3 vN,vV;
vec4 nz(vec2 p){return texture2D(uNoise,p);}
float pw(float x,float e){return pow(max(x,0.),e);} // pow of a negative is not a number on Apple chips
void main(){vec2 q=(vUv-.5)*2.;float r=length(q),an=atan(q.x,q.y),a=0.,k=0.;vec3 c=uC;float t=uTime;
if(uKind<.5){a=exp(-r*r*5.)*.75+exp(-r*r*40.)*.7;a*=smoothstep(1.,.75,r);c*=1.1;}
else if(uKind<1.5){ // shockwave
 float e=uP,w=.32*(1.-uP)+.05;float n=nz(vec2(an*.32,r*.35-uP*.5)+uSeed).g;float d=(e-r)/w;a=smoothstep(0.,.12,d)*smoothstep(1.,.1,d)*(.45+.9*n);a+=smoothstep(.05,0.,abs(r-e*.985))*1.2;a*=1.-uP*uP;a*=step(r,1.);c*=2.;}
else if(uKind<2.5){ // danger circle
 float edge=smoothstep(.955,.975,r)*smoothstep(1.,.985,r);float fill=step(r,uP);float st=smoothstep(.35,.5,abs(fract((q.x+q.y)*uA.x*.55-t*.35)-.5));float ticks=smoothstep(.86,.88,r)*step(r,.94)*step(.55,fract(an*uA.x*.9549+t*.4));
 float hot=smoothstep(.10,0.,uP-r)*fill;a=(.16+.12*st)+fill*(.16+.16*r)+edge*1.2+ticks*.55+hot*.6;a*=smoothstep(1.,.99,r);c*=1.+edge*1.2+hot; if(uA.y>0.){float s=(uA.y-abs(an))*r;a=(a+smoothstep(.035,.012,s)*.9)*smoothstep(0.,.012,s);} // only a wedge of it
 k=.35;}
else if(uKind<3.5){ // danger lane
 float y=vUv.y,x=abs(q.x);float ch=smoothstep(.32,.42,fract(y*uA.x*.55-x*.35-t*1.8))*smoothstep(1.,.92,fract(y*uA.x*.55-x*.35-t*1.8));a=.17+ch*.4*smoothstep(1.,.6,x)+smoothstep(.9,.95,x)*.8+step(y,uP)*.18;a*=smoothstep(1.,.85,y)*smoothstep(0.,.05,y);c*=1.3;k=.3;}
else if(uKind<4.5){ // summoning portal
 float sw=nz(vec2(an*.159*2.+r*.9-t*.35,r*.55+t*.25)).g;float core=smoothstep(.95,.1,r);a=core*smoothstep(.38,.75,sw)*1.1+core*core*.35;a+=smoothstep(.08,0.,abs(r-.86-.04*sin(an*6.+t*5.)))*1.1;a*=smoothstep(1.,.92,r)*uP;c=mix(c,vec3(1.),smoothstep(.65,.9,sw)*.5)*1.7;k=.45;}
else if(uKind<5.5){ // frost field
 vec4 n=nz(q*uA.x*.055+uSeed);float cr=1.-smoothstep(0.,.11,n.b);float rim=smoothstep(.72,.98,r)*smoothstep(1.,.985,r);float sp=0.;for(int i=0;i<6;i++){float b=float(i)*1.0472+t*.12;vec2 d=vec2(sin(b),cos(b));float u=dot(q,d),v=abs(dot(q,vec2(d.y,-d.x)));sp+=smoothstep(.016,.004,v)*step(0.,u)*.7;float f=fract(u*5.);sp+=smoothstep(.02,.006,abs(v-(.5-f)*.18))*step(.1,u)*step(f,.5)*.6;}
 a=(.08+cr*.32*smoothstep(.1,.8,r)+rim*.75+sp*.28)*smoothstep(1.,.97,r);c*=1.15;k=.15;}
else if(uKind<6.5){ // rune ring
 float ri=smoothstep(.03,.0,abs(r-.95))+smoothstep(.022,0.,abs(r-.74));float se=an*uA.x/6.2832+t*.12;float id=floor(se),f=fract(se);float g=step(.2,f)*step(f,.8)*step(.79,r)*step(r,.9)*step(.5,nz(vec2(id*.137+f*.22,r*.9+id*.31)+uSeed).g);a=ri*.8+g*.8+exp(-(r-.85)*(r-.85)*25.)*.13;a*=smoothstep(1.,.98,r);c*=1.35;}
else if(uKind<7.5){ // scorched, cracked earth
 vec4 n=nz(q*uA.x*.045+uSeed);float cr=1.-smoothstep(0.,.075,n.b);float m=smoothstep(1.,.25,r+(n.g-.5)*.7);float heat=pw(1.-uP,3.);float dark=m*(.42+cr*.5)*smoothstep(1.,.6,uP);vec3 g=uC*cr*m*heat*3.;gl_FragColor=vec4(g+vec3(.055,.04,.03)*dark,dark);
#include <tonemapping_fragment>
#include <colorspace_fragment>
return;}
else if(uKind<8.5){ // blade swoosh: x along the arc, y outwards
 float x=vUv.x;float head=uP*1.5;float tail=head-.95;float along=smoothstep(tail,head-.06,x)*smoothstep(head+.015,head-.01,x);
 float taper=pw(sin(clamp(vUv.x,0.,1.)*3.14159),.55);float n=nz(vec2(x*.32-uP*.3,vUv.y*.75)+uSeed).g,n2=nz(vec2(x*.12,vUv.y*2.2)+uSeed).g;float body=smoothstep(1.-taper*.98,1.-taper*.98+.5,vUv.y);float edge=smoothstep(.80,.95,vUv.y)*smoothstep(1.,.965,vUv.y);
 a=along*(body*(.10+1.1*smoothstep(.42,.62,n2)*smoothstep(.25,.7,n))+edge*1.5*taper);a*=1.-smoothstep(.55,1.,uP);c=mix(c*c,vec3(1.),edge*.6)*(.95+edge*1.3);}
else if(uKind<9.5){ // thrust lance
 float y=vUv.y;float w=(1.-y)*.75+.1;float x=abs(q.x)/w;float n=nz(vec2(q.x*.5,y*.35-uP*1.1)+uSeed).g;a=smoothstep(1.,.2,x)*smoothstep(.25,.7,n+.2*(1.-x))*smoothstep(0.,.25,y)*smoothstep(uP*3.,uP*3.-.5,y-.0)+smoothstep(.28,0.,x)*smoothstep(1.,.9,y)*.9;a*=(1.-uP);c=mix(c,vec3(1.),smoothstep(.3,0.,x)*.7)*1.7;}
else if(uKind<10.5){ // lightning
 float y=vUv.y;float s=floor(uP*7.)*.37+uSeed;float sp=smoothstep(0.,.1,y);float d=(nz(vec2(s,y*.22)).r-.5)*.85*sp+(nz(vec2(s+.4,y*.9)).g-.5)*.32*sp;float x=q.x-d;a=.012/(abs(x)+.004);a=min(a,3.)*smoothstep(1.,.6,abs(q.x));
 for(int i=0;i<3;i++){float f=float(i),y0=.32+f*.2;float b=d+(y0-y)*(mod(f,2.)<.5?1.1:-1.2)+(nz(vec2(s+f,y*1.1)).g-.5)*.25;a+=min(.0045/(abs(q.x-b)+.003),1.4)*step(y,y0)*step(y0-.26,y);}
 a*=(1.-uP)*(1.-uP*.3)*smoothstep(1.,.85,y);c=mix(c,vec3(1.),smoothstep(.6,2.,a))*2.2;}
else if(uKind<11.5){ // loot pillar
 float x=abs(q.x);float n=nz(vec2(q.x*.25,vUv.y*.25-t*.12)+uSeed).g;a=(exp(-x*x*9.)*.5+exp(-x*x*90.)*.7)*pw(1.-vUv.y,1.5)*(.6+.9*n)*smoothstep(1.,.8,x);c*=1.6;}
else if(uKind<12.5){ // ward bubble
 float f=1.-abs(dot(normalize(vN),normalize(vV)));vec4 n=nz(vUv*vec2(2.2,1.1)*.42+vec2(t*.01,0.));float hx=1.-smoothstep(0.,.07,n.b);a=pw(f,2.6)*.9+hx*(.12+.5*f)*(.55+.45*sin(t*3.+n.a*20.))+.03;c*=1.35;}
else { // projectile streak, head at y=1
 float y=vUv.y,x=abs(q.x)/(.12+.88*y);a=smoothstep(1.,0.,x)*y*y*smoothstep(1.,.93,y);c=mix(c,vec3(1.),smoothstep(.35,0.,x)*.7)*1.7;}
a*=uO;if(!(a>.003))discard;gl_FragColor=vec4(c*a,min(a,1.)*k);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
const quad = new THREE.PlaneGeometry(2, 2), flat = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2).rotateY(Math.PI), lane = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).rotateY(Math.PI).translate(0, 0, 0.5), up = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), arc = new THREE.PlaneGeometry(1, 1, 36, 1), ball = new THREE.IcosahedronGeometry(1, 3);
const FLATK = new Set([K.SHOCK, K.TELE, K.PORTAL, K.FROST, K.RUNE, K.SCORCH]);
const free = new Map();
/** a mesh from the pool. Never disposed: call release(mesh) or put it in a group handed to releaseAll */
export function fxMesh(kind, color, o = 1) {
  const f = free.get(kind); let m = f && f.pop();
  if (!m) {
    const mat = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { uKind: { value: kind }, uP: { value: 0 }, uO: { value: 1 }, uC: { value: new THREE.Color() }, uA: { value: new THREE.Vector4() }, uSeed: { value: 0 }, uBias: { value: FLATK.has(kind) || kind === K.LINE ? 0.75 : 0 }, uTime: U.uTime, uNoise: U.uNoise } });
    m = new THREE.Mesh(FLATK.has(kind) ? flat : kind === K.LINE || kind === K.THRUST || kind === K.STREAK ? lane : kind === K.SLASH ? arc : kind === K.BOLT || kind === K.PILLAR ? up : kind === K.WARD ? ball : quad, mat);
    m.userData = { kind, u: mat.uniforms }; m.renderOrder = kind === K.SCORCH ? 1 : FLATK.has(kind) || kind === K.LINE ? 2 : 5; m.frustumCulled = false; m.isFx = true;
  }
  const u = m.userData.u; u.uC.value.set(color); u.uO.value = o; u.uP.value = 0; u.uSeed.value = Math.random(); u.uA.value.set(6, 0, 0, 0);
  m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.scale.setScalar(1); m.visible = true; return m;
}
export function releaseAll(obj) { const l = []; obj.traverse(o => o.isFx && l.push(o)); for (const m of l) { if (m.parent) m.parent.remove(m); let f = free.get(m.userData.kind); if (!f) free.set(m.userData.kind, f = []); f.push(m); } }
export function glow(color, size, o = 1) { const m = fxMesh(K.GLOW, color, o); m.scale.setScalar(size * 0.5); return m; }
export const setO = (m, o) => { m.userData.u.uO.value = o; };
export const setP = (m, p) => { m.userData.u.uP.value = p; };

/* ---------- transient effects ---------- */
export const live = { fxs: [], sim: false };
export function addFx(obj, dur, upd) { if (live.sim) { releaseAll(obj); return; } scene.add(obj); upd(obj, 0); live.fxs.push({ obj, t: 0, dur, upd }); }
export function updateFx(dt) { const L = live.fxs; for (let i = L.length - 1; i >= 0; i--) { const f = L[i]; f.t += dt; const p = Math.min(1, f.t / f.dur); f.upd(f.obj, p); if (p >= 1) { scene.remove(f.obj); releaseAll(f.obj); L.splice(i, 1); } } }
export function clearFx() { live.fxs.forEach(f => { scene.remove(f.obj); releaseAll(f.obj); }); live.fxs.length = 0; }

export function slashFX(x, z, ang, radius, sweep, color = 0xffffff, y = 1.0, dir = 1, tilt = 0, follow = null) {
  if (live.sim) return; const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.order = 'YXZ'; g.rotation.set(0, ang, tilt);
  for (let i = 0; i < 2; i++) { const m = fxMesh(K.SLASH, color, i ? 0.55 : 1); m.userData.u.uA.value.set(sweep * dir * (1.12 - i * 0.12), 0.34, 0.14, 0); m.scale.setScalar(radius * (i ? 0.84 : 1.06)); m.position.y = -i * 0.16; g.add(m); }
  addFx(g, 0.3, (o, p) => { if (follow) { o.position.x = follow.x; o.position.z = follow.z; } o.children.forEach((m, i) => setP(m, Math.max(0, p - i * 0.06))); });
}
/** A column of light that marks a place for `dur` seconds. */
export function pillarFX(x, z, color, dur) {
  if (live.sim) return;
  const m = fxMesh(K.PILLAR, color, 1);
  m.position.set(x, 0, z);
  m.scale.set(2.6, 6, 1);
  addFx(m, dur, (o, p) => (o.userData.u.uO.value = Math.min(1, p * 8, (1 - p) * 8)));
}
export function ringFX(x, z, r, color, dur = 0.4, y = 0.1) { if (live.sim) return; const m = fxMesh(K.SHOCK, color); m.position.set(x, y, z); m.scale.setScalar(r * 1.05); addFx(m, dur, (o, p) => setP(o, easeOut(p))); }
export function scorchFX(x, z, r, color = 0xff5a1a, dur = 5) { if (live.sim) return; if (live.fxs.filter(f => f.scorch).length > 12) return; const m = fxMesh(K.SCORCH, color); m.userData.u.uA.value.x = r; m.position.set(x, 0.045, z); m.scale.setScalar(r); addFx(m, dur, setP); live.fxs[live.fxs.length - 1].scorch = true; }
export function boltFX(x, z, color) {
  if (live.sim) return; const g = new THREE.Group(); g.position.set(x, 0, z);
  const b = fxMesh(K.BOLT, color); b.scale.set(6, 15, 1); g.add(b); const gl = glow(color, 5, 1); gl.position.y = 0.7; g.add(gl);
  addFx(g, 0.34, (o, p) => { setP(b, p); setO(gl, 1 - p); }); flashLight(x, 2.2, z, color, 130, 0.3); scorchFX(x, z, 1.3, color, 3);
  puff('spark', x, 0.3, z, color, 12, 7, 0.14, 0.4, 4);
}
export function thrustFX(x, z, ang, len, color) { if (live.sim) return; const g = new THREE.Group(); g.position.set(x, 1.0, z); g.rotation.y = ang; for (const r of [0, Math.PI / 2]) { const m = fxMesh(K.THRUST, color); m.rotation.z = r; m.scale.set(1.15, 1, len * 1.08); g.add(m); } addFx(g, 0.22, (o, p) => o.children.forEach(m => setP(m, p))); }
export function glowFX(x, y, z, color, size, dur) { if (live.sim) return; const m = glow(color, size); m.position.set(x, y, z); addFx(m, dur, (o, p) => { setO(o, (1 - p) ** 1.5); o.scale.setScalar(size * 0.5 * (0.7 + p * 0.6)); }); }
export function boomFX(x, z, r) {
  if (live.sim) return; glowFX(x, 0.9, z, 0xffc070, r * 2.6, 0.22); ringFX(x, z, r * 1.15, 0xff8a3d, 0.42); scorchFX(x, z, r * 0.85); flashLight(x, 1.6, z, 0xff8a3a, 90, 0.35);
  puff('fire', x, 0.6, z, 0xff7a22, 16, r * 2.2, 0.95, 0.45, 2.2, 0, r * 0.35); puff('smoke', x, 0.8, z, 0x3a302c, 7, r * 0.8, 1.3, 1.1, 1.5, -0.6, r * 0.4); puff('spark', x, 0.6, z, 0xffc060, 14, r * 3.2, 0.12, 0.6, 5, 11);
}
export function slamFX(x, z, r, color = 0xffd9a0) {
  if (live.sim) return; ringFX(x, z, r, color, 0.5); ringFX(x, z, r * 0.62, 0xffffff, 0.32); scorchFX(x, z, r * 0.78, 0xffa040, 4); flashLight(x, 1.4, z, color, 60, 0.3);
  const n = Math.round(10 + r * 3); for (let i = 0; i < n; i++) { const a = i / n * TAU; puff('smoke', x + Math.sin(a) * r * 0.45, 0.25, z + Math.cos(a) * r * 0.45, 0xb39c78, 1, 0.1, 0.8 + r * 0.1, 0.8, 0.7, -0.3, 0.2, Math.sin(a) * r * 1.5, Math.cos(a) * r * 1.5); }
}
const spikeG = new Kit(77).cone(0.3, 1, 5, 0x6f7590, 0, 0.5, 0, { top: 0x6fe8ff, em: 0.5, jit: 0.1 }).geo(), spikeM = lit();
export function spikeFX(x, z, r) {
  if (live.sim) return; const g = new THREE.Group(); g.position.set(x, 0, z);
  for (let i = 0; i < 11; i++) { const a = i / 10 * TAU, c = new THREE.Mesh(spikeG, spikeM), q = i === 10 ? 0 : r * (i % 2 ? 0.72 : 0.42); c.castShadow = true; c.position.set(Math.sin(a) * q, -0.1, Math.cos(a) * q); c.rotation.set(Math.cos(a) * q * 0.2, a, -Math.sin(a) * q * 0.2); c.userData = { h: i === 10 ? 2.9 : rand(1.2, 2.1), w: i === 10 ? 1.7 : rand(0.8, 1.3), d: i * 0.012 }; g.add(c); }
  addFx(g, 0.85, (o, p) => o.children.forEach(c => { const q = Math.max(0, p - c.userData.d), k = q < 0.12 ? q / 0.12 : p > 0.72 ? 1 - (p - 0.72) / 0.28 : 1; c.scale.set(c.userData.w, c.userData.h * k + 0.01, c.userData.w); }));
  slamFX(x, z, r * 0.9, 0x7fe8ff);
}
export function telegraph(x, z, r, color) { const m = fxMesh(K.TELE, color); m.userData.u.uA.value.x = r; m.position.set(x, 0.09, z); m.scale.setScalar(r); return m; }
/** A wedge: half is half its angle. */
export function teleCone(x, z, ang, r, half, color) { const m = telegraph(x, z, r, color); m.userData.u.uA.value.y = half; m.rotation.y = ang; return m; }
export function teleLane(x, z, ang, len, w, color) { const m = fxMesh(K.LINE, color); m.userData.u.uA.value.x = len; m.position.set(x, 0.09, z); m.rotation.y = ang; m.scale.set(w, 1, len); return m; }

/* =========================================================
   PARTICLES — chunky debris (instanced) and soft puffs (points)
   ========================================================= */
const PN = 700, dg = new THREE.InstancedBufferGeometry().copy(new Kit(1).box(1, 1, 1, 0xffffff, 0, 0, 0, { b: 0.16, grad: 0, jit: 0 }).geo());
const debMat = new THREE.MeshLambertMaterial(); debMat.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aGlow;varying float vGlow;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow=aGlow;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGlow;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vGlow*2.;'); };
const pMesh = new THREE.InstancedMesh(dg, debMat, PN); pMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); pMesh.frustumCulled = false; scene.add(pMesh);
const glowA = new THREE.InstancedBufferAttribute(new Float32Array(PN), 1); dg.setAttribute('aGlow', glowA);
const F = n => new Float32Array(n), pa = { x: F(PN), y: F(PN), z: F(PN), vx: F(PN), vy: F(PN), vz: F(PN), life: F(PN), max: F(PN), s: F(PN), g: F(PN) }; let pNext = 0;
const _c = new THREE.Color(), _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _e = new THREE.Euler();
_c.set(1, 1, 1); for (let i = 0; i < PN; i++) { pMesh.setMatrixAt(i, _m4.makeScale(0, 0, 0)); pMesh.setColorAt(i, _c); }
export function burst(x, y, z, color, n = 10, spd = 5, size = 0.18, life = 0.6, upv = 4, grav = 14) {
  if (live.sim) return;
  for (let k = 0; k < n; k++) {
    const i = pNext; pNext = (pNext + 1) % PN; const a = Math.random() * TAU, s = spd * (0.4 + Math.random() * 0.6), hex = Array.isArray(color) ? pick(color) : color;
    pa.x[i] = x; pa.y[i] = y; pa.z[i] = z; pa.vx[i] = Math.sin(a) * s; pa.vz[i] = Math.cos(a) * s; pa.vy[i] = upv * (0.5 + Math.random()); pa.life[i] = pa.max[i] = life * (0.6 + Math.random() * 0.6); pa.s[i] = size * (0.6 + Math.random() * 0.8); pa.g[i] = grav;
    pMesh.setColorAt(i, _c.set(hex)); glowA.array[i] = (hex & 255) === 255 || hex >> 16 === 255 || (hex >> 8 & 255) === 255 ? 1 : 0;
  }
  pMesh.instanceColor.needsUpdate = true; glowA.needsUpdate = true;
}
const SN = 1100, sp = { x: F(SN), y: F(SN), z: F(SN), vx: F(SN), vy: F(SN), vz: F(SN), life: F(SN), max: F(SN), s: F(SN), g: F(SN), k: F(SN), r: F(SN), gr: F(SN), b: F(SN) }; let sNext = 0;
const sg = new THREE.BufferGeometry(), sPos = new THREE.BufferAttribute(F(SN * 3), 3), sCol = new THREE.BufferAttribute(F(SN * 4), 4), sDat = new THREE.BufferAttribute(F(SN * 4), 4); [sPos, sCol, sDat].forEach(a => a.setUsage(THREE.DynamicDrawUsage)); sg.setAttribute('position', sPos); sg.setAttribute('aCol', sCol); sg.setAttribute('aDat', sDat);
const soft = new THREE.Points(sg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uNoise: U.uNoise, uRes: { value: 700 }, uNight: U.uNight },
  vertexShader: 'attribute vec4 aCol,aDat;varying vec4 vC,vD;uniform float uRes;void main(){vC=aCol;vD=aDat;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=aDat.x<=0.?0.:aDat.x*uRes*projectionMatrix[1][1]/-m.z;if(aDat.x<=0.)gl_Position=vec4(2.,2.,2.,1.);}',
  fragmentShader: `varying vec4 vC,vD;uniform sampler2D uNoise;uniform float uNight;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float t=vD.y,a,k=0.;vec3 c=vC.rgb;
if(vD.z<.5){a=exp(-r*r*6.)+smoothstep(.35,.0,r)*1.4;c*=2.2;a*=1.-t;}
else{float s=sin(vD.w),e=cos(vD.w);vec2 p=mat2(e,s,-s,e)*q;float n=texture2D(uNoise,p*.13+vD.w*.37).g;float n2=texture2D(uNoise,p*.05+vD.w*.21).r;float m=smoothstep(.0,.42,(1.-r)*(.55+n)+(n2-.5)*.4-t*.55*step(vD.z,1.5));
 if(vD.z<1.5){float h=clamp((1.-r)*1.2+n*.6-t*1.1,0.,1.);c=mix(c*.55,mix(c*1.6,vec3(2.6,2.1,1.1),smoothstep(.55,1.,h)),h);a=m*(1.-t*t);k=.25;}
 else{c*=(.75+.5*(-q.y*.5+n))*mix(1.,.45,uNight);a=m*.62*(1.-t)*smoothstep(0.,.12,t);k=1.;}}
gl_FragColor=vec4(c*a,min(a,1.)*k);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); soft.frustumCulled = false; soft.renderOrder = 6; scene.add(soft);
const KIND = { spark: 0, fire: 1, smoke: 2 };
/** soft particles: spark (glowing dot), fire (licking flame), smoke (lit puff) */
export function puff(kind, x, y, z, color, n = 1, spd = 1, size = 0.4, life = 0.6, upv = 1, grav = 0, spread = 0, dx = 0, dz = 0) {
  if (live.sim) return; const k = KIND[kind];
  for (let j = 0; j < n; j++) {
    const i = sNext; sNext = (sNext + 1) % SN; const a = Math.random() * TAU, s = spd * (0.3 + Math.random() * 0.7), o = Math.random() * spread, b = Math.random() * TAU;
    sp.x[i] = x + Math.sin(b) * o; sp.y[i] = y + Math.random() * spread * 0.5; sp.z[i] = z + Math.cos(b) * o; sp.vx[i] = Math.sin(a) * s + dx; sp.vz[i] = Math.cos(a) * s + dz; sp.vy[i] = upv * (0.4 + Math.random() * 0.9); sp.life[i] = sp.max[i] = life * (0.65 + Math.random() * 0.7); sp.s[i] = size * (0.7 + Math.random() * 0.6); sp.g[i] = grav; sp.k[i] = k; _c.set(Array.isArray(color) ? pick(color) : color); sCol.setXYZW(i, _c.r, _c.g, _c.b, 1); sDat.setW(i, Math.random() * TAU);
  }
  sCol.needsUpdate = true;
}
export function setPointScale(h) { soft.material.uniforms.uRes.value = h * 0.5; }
export function updateParticles(dt) {
  for (let i = 0; i < PN; i++) {
    if (pa.life[i] <= 0) continue; pa.life[i] -= dt; if (pa.life[i] <= 0) { pMesh.setMatrixAt(i, _m4.makeScale(0, 0, 0)); continue; }
    pa.vy[i] -= pa.g[i] * dt; pa.x[i] += pa.vx[i] * dt; pa.y[i] += pa.vy[i] * dt; pa.z[i] += pa.vz[i] * dt; if (pa.y[i] < 0.05) { pa.y[i] = 0.05; pa.vy[i] *= -0.35; pa.vx[i] *= 0.6; pa.vz[i] *= 0.6; }
    const k = pa.s[i] * Math.min(1, pa.life[i] / pa.max[i] * 2); _q.setFromEuler(_e.set(pa.life[i] * 7, pa.life[i] * 5, 0)); pMesh.setMatrixAt(i, _m4.compose(_v.set(pa.x[i], pa.y[i], pa.z[i]), _q, _s.set(k, k, k)));
  }
  pMesh.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < SN; i++) {
    if (sp.life[i] <= 0) { if (sDat.array[i * 4] !== 0) sDat.array[i * 4] = 0; continue; } sp.life[i] -= dt; const t = 1 - Math.max(0, sp.life[i]) / sp.max[i], dr = Math.exp(-(sp.k[i] === 0 ? 1.2 : 3) * dt);
    sp.vx[i] *= dr; sp.vz[i] *= dr; sp.vy[i] = sp.vy[i] * (sp.k[i] === 0 ? 1 : Math.exp(-0.8 * dt)) - sp.g[i] * dt; sp.x[i] += sp.vx[i] * dt; sp.y[i] = Math.max(0.05, sp.y[i] + sp.vy[i] * dt); sp.z[i] += sp.vz[i] * dt;
    sPos.setXYZ(i, sp.x[i], sp.y[i], sp.z[i]); const g = sp.k[i] === 0 ? 1 : sp.k[i] === 1 ? 0.75 + t * 0.5 : 0.6 + t * 1.1; sDat.array[i * 4] = sp.life[i] > 0 ? sp.s[i] * g : 0; sDat.array[i * 4 + 1] = t; sDat.array[i * 4 + 2] = sp.k[i];
  }
  sPos.needsUpdate = sDat.needsUpdate = true;
}
export function clearParticles() { pa.life.fill(0.0001); sp.life.fill(0); updateParticles(0.001); }
