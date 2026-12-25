// The village: ground, grass, water, buildings, trees, props, sky, ambient life.
import * as THREE from 'three';
import { scene, U, NOISE, MAT, Kit, lit, mulberry, lamps, sky, Q, TIERS, setQuality } from './gfx.js';

export const ARENA = 30;
export const obstacles = [];
const TAU = Math.PI * 2;
const wrapA = a => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;
const POND = [-15, -9], ROADS = [0.35, 1.95, 3.6, 5.1];
const anim = []; // fn(dt, t)
const smokers = [];
export const chimneys = smokers;

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const heightAt = (x, z) => { const r = Math.hypot(x, z); return r > 34 ? (Math.sin(x * 0.31) + Math.cos(z * 0.27)) * 0.45 * Math.min(1, (r - 34) / 8) + Math.pow(Math.max(0, r - 52) / 40, 2) * 9 : 0; };
const GROUND = `
float lfH(vec2 p){float r=length(p);return r>34.?(sin(p.x*.31)+cos(p.y*.27))*.45*min(1.,(r-34.)/8.)+pow(max(0.,r-52.)/40.,2.)*9.:0.;}
float lfRoad(vec2 p){float r=length(p);float m=1.-smoothstep(1.25,1.75,abs(r-18.3));
${ROADS.map(a => `{vec2 d=vec2(${Math.sin(a).toFixed(5)},${Math.cos(a).toFixed(5)});float t=dot(p,d);m=max(m,(1.-smoothstep(1.35,1.9,abs(p.x*d.y-p.y*d.x)))*step(5.,t)*(1.-smoothstep(33.,37.,t)));}`).join('\n')}
return m;}
float lfPlaza(vec2 p){return 1.-smoothstep(6.7,6.95,length(p));}
float lfPond(vec2 p){return 1.-smoothstep(4.9,5.9,length(p-vec2(${POND[0]}.,${POND[1]}.)));}
vec3 lfGrass(vec2 p){float a=texture2D(uNoise,p*.013).r,b=texture2D(uNoise,p*.05+.3).g;
return mix(mix(vec3(.115,.245,.035),vec3(.235,.36,.055),a),vec3(.36,.40,.085),smoothstep(.55,.95,b)*.55);}
`;

function inst(geo, list, mat = MAT.solid, shadow = true) {
  if (!list.length) return null;
  if (list.length > 40) { // split by direction so off-screen chunks are culled
    const parts = Array.from({ length: 8 }, () => []); list.forEach(l => parts[Math.floor((Math.atan2(l.x, l.z) / TAU + 0.5) * 7.999)].push(l)); if (parts.every(p => p.length <= 40) || list.length > 80) return parts.map(p => inst1(geo, p, mat, shadow));
  }
  return inst1(geo, list, mat, shadow);
}
function inst1(geo, list, mat, shadow) {
  if (!list.length) return null;
  const im = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(), c = new THREE.Color();
  list.forEach((l, i) => { o.position.set(l.x, l.y ?? 0, l.z); o.rotation.set(l.rx || 0, l.ry || 0, l.rz || 0); const s = l.s ?? 1; Array.isArray(s) ? o.scale.set(...s) : o.scale.setScalar(s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(l.c ?? 0xffffff)); });
  im.castShadow = shadow; im.receiveShadow = true; scene.add(im); return im;
}

/* ---------- ground ---------- */
function ground() {
  const g = new THREE.PlaneGeometry(300, 300, 150, 150); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, heightAt(p.getX(i), p.getZ(i)));
  g.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ roughness: 0.96, metalness: 0 });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;uniform sampler2D uNoise;uniform float uTime,uCloud;' + GROUND)
      .replace('#include <color_fragment>', `
vec2 p=vWP.xz;vec4 n1=texture2D(uNoise,p*.045),n2=texture2D(uNoise,p*.19),n3=texture2D(uNoise,p*.8);
vec3 gr=lfGrass(p)*(.62+.5*n2.g);
gr=mix(gr,vec3(.30,.235,.12)*(.7+.5*n3.g),smoothstep(.66,.8,n1.g)*.5);
vec3 dirt=mix(vec3(.47,.345,.185),vec3(.66,.52,.315),n2.r)*(.78+.4*n3.g);
dirt*=1.-.28*smoothstep(.10,.0,n2.b)*step(.45,n1.r);
float w=(n2.g-.5)*.55+(n3.g-.5)*.25;
float rd=smoothstep(.35,.62,lfRoad(p)+w);
float edge=smoothstep(.12,.4,lfRoad(p)+w)*(1.-rd);
vec3 c=mix(gr,dirt,rd);c*=1.-.28*edge;
float r=length(p);
float pl=lfPlaza(p);c=mix(c,vec3(.33,.27,.19)*(.7+.5*n3.g),pl);
c*=1.-.35*smoothstep(3.1,2.0,r);
float pd=smoothstep(.2,.75,lfPond(p)+w*.7);c=mix(c,vec3(.25,.19,.105)*(.7+.5*n3.g),pd);
diffuseColor.rgb=c;`)
      .replace('#include <normal_fragment_maps>', `{vec2 q=vWP.xz*.55;float h0=texture2D(uNoise,q).g,hx=texture2D(uNoise,q+vec2(.006,0.)).g,hz=texture2D(uNoise,q+vec2(0.,.006)).g;
normal=normalize(normal+(viewMatrix*vec4((h0-hx)*1.6,0.,(h0-hz)*1.6,0.)).xyz);}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
reflectedLight.directDiffuse*=1.-uCloud*smoothstep(.45,.75,texture2D(uNoise,vWP.xz*.011+uTime*vec2(.0035,.002)).r);`);
  };
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; scene.add(mesh);
}

/* ---------- grass: a patch of instanced blades that wraps around the camera ---------- */
let grassMesh, flowerMesh;
const SIZE = [54, 46];
function wrapMat(kind) {
  const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, vertexColors: kind === 'flower' });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
attribute vec4 aOff;attribute vec3 aCol;varying vec3 vC;varying vec3 vWP;uniform sampler2D uNoise;uniform float uTime;uniform vec3 uHero;uniform vec2 uCenter;` + GROUND.replace(/texture2D/g, 'texture2D'))
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,1.,0.);')
      .replace('#include <begin_vertex>', `
vec2 sz=vec2(${SIZE[0]}.,${SIZE[1]}.);vec2 lo=uCenter-sz*.5;vec2 c=lo+mod(aOff.xy-lo,sz);
vec2 e=abs(c-uCenter)/(sz*.5);float n=texture2D(uNoise,c*.05).g,n4=texture2D(uNoise,c*.02+.5).r;
float bare=max(max(lfRoad(c)+(n-.5)*.5,lfPlaza(c)*2.),lfPond(c)*1.6);
float s=aOff.w*(1.-smoothstep(.22,.5,bare))*(1.-smoothstep(.86,1.,max(e.x,e.y)))*(.65+.7*n4);
${kind === 'flower' ? 's*=smoothstep(.5,.62,texture2D(uNoise,c*.031+.21).r);' : ''}
float cs=cos(aOff.z),sn=sin(aOff.z);vec3 transformed=position*s;transformed.xz=mat2(cs,sn,-sn,cs)*transformed.xz;
float h=position.y;float gust=texture2D(uNoise,c*.018-uTime*vec2(.045,.02)).r;
vec2 wd=vec2(.9,.42)*((gust-.35)*.55+sin(uTime*2.6+c.x*1.7+c.y*1.3)*.05);
vec2 d=c-uHero.xz;float dl=length(d)+1e-3;float ps=smoothstep(1.25,.15,dl);
transformed.xz+=(wd+d/dl*ps*.7)*h*h*2.2*s;transformed.y*=1.-ps*.55;
transformed+=vec3(c.x,lfH(c),c.y);vWP=transformed;
${kind === 'flower' ? 'vC=mix(vec3(.12,.25,.04),aCol,step(.5,color.r));' : 'vec3 b=lfGrass(c);vC=mix(b*.62,b*1.55+vec3(.05,.05,0.)+gust*vec3(.06,.07,.01),clamp(h*2.6,0.,1.))*aCol;'}`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC;varying vec3 vWP;uniform sampler2D uNoise;uniform float uTime,uCloud;')
      .replace('#include <color_fragment>', 'diffuseColor.rgb=vC;').replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;', 'float faceDirection = 1.0;')
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
reflectedLight.directDiffuse*=1.-uCloud*smoothstep(.45,.75,texture2D(uNoise,vWP.xz*.011+uTime*vec2(.0035,.002)).r);`);
  };
  m.customProgramCacheKey = () => 'wrap' + kind; return m;
}
function wrapMesh(base, count, kind, scale, cols) {
  const rng = mulberry(kind === 'flower' ? 77 : 33), g = new THREE.InstancedBufferGeometry(); g.index = base.index; for (const k in base.attributes) g.setAttribute(k, base.attributes[k]);
  const off = new Float32Array(count * 4), col = new Float32Array(count * 3), c = new THREE.Color();
  for (let i = 0; i < count; i++) { off.set([rng() * SIZE[0], rng() * SIZE[1], rng() * TAU, scale * (0.7 + rng() * 0.6)], i * 4); if (cols) c.set(cols[Math.floor(rng() * cols.length)]); else { const v = 0.85 + rng() * 0.3; c.setRGB(v * (0.95 + rng() * 0.15), v, v * 0.9); } col.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('aOff', new THREE.InstancedBufferAttribute(off, 4)); g.setAttribute('aCol', new THREE.InstancedBufferAttribute(col, 3)); g.instanceCount = count;
  const m = new THREE.Mesh(g, wrapMat(kind)); m.frustumCulled = false; m.receiveShadow = true; scene.add(m); return m;
}
function grass() {
  const v = [], idx = [], rng = mulberry(3);
  for (let b = 0; b < 4; b++) { // a tuft of four bent blades
    const a = b / 4 * TAU + rng(), ox = Math.sin(a) * 0.09, oz = Math.cos(a) * 0.09, w = 0.034, h = 0.3 + rng() * 0.22, lx = Math.sin(a) * h * 0.42, lz = Math.cos(a) * h * 0.42, px = Math.cos(a) * w, pz = -Math.sin(a) * w, i = v.length / 3;
    v.push(ox - px, 0, oz - pz, ox + px, 0, oz + pz, ox - px * 0.7 + lx * 0.3, h * 0.55, oz - pz * 0.7 + lz * 0.3, ox + px * 0.7 + lx * 0.3, h * 0.55, oz + pz * 0.7 + lz * 0.3, ox + lx, h, oz + lz);
    idx.push(i, i + 1, i + 2, i + 1, i + 3, i + 2, i + 2, i + 3, i + 4);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(v.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(idx);
  grassMesh = wrapMesh(g, TIERS.ultra.grass, 'grass', 1);
  // flower: stem + five petals + heart (colour attribute marks petals)
  const fv = [], fc = [], fi = []; const tri = (a, b, c, k) => { const i = fv.length / 3; fv.push(...a, ...b, ...c); for (let q = 0; q < 3; q++) fc.push(k, k, k); fi.push(i, i + 1, i + 2); };
  tri([-0.012, 0, 0], [0.012, 0, 0], [0, 0.34, 0], 0);
  for (let k = 0; k < 5; k++) { const a = k / 5 * TAU, b = a + 0.62, m = a + 0.31; tri([0, 0.335, 0], [Math.sin(a) * 0.085, 0.36, Math.cos(a) * 0.085], [Math.sin(m) * 0.125, 0.35, Math.cos(m) * 0.125], 1); tri([0, 0.335, 0], [Math.sin(m) * 0.125, 0.35, Math.cos(m) * 0.125], [Math.sin(b) * 0.085, 0.36, Math.cos(b) * 0.085], 1); }
  const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(fv, 3)); f.setAttribute('color', new THREE.Float32BufferAttribute(fc, 3)); f.setAttribute('normal', new THREE.Float32BufferAttribute(fv.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); f.setIndex(fi);
  flowerMesh = wrapMesh(f, 2600, 'flower', 1, [0xffffff, 0xfff4d0, 0xffc933, 0xf0608c, 0x9a78f0, 0xff7a4a]);
  const setN = T => { grassMesh.geometry.instanceCount = T.grass; flowerMesh.geometry.instanceCount = Math.round(T.grass / 11); }; Q.onChange.push(setN); setN(TIERS[Q.tier]);
}

/* ---------- water ---------- */
function water(x, y, z, r, jet) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.08, metalness: 0, transparent: true });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U, { uR: { value: r }, uJet: { value: jet ? 1 : 0 } });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLP=position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLP;uniform sampler2D uNoise;uniform float uTime,uR,uJet,uNight;')
      .replace('#include <color_fragment>', `
vec2 p=vLP.xz;float q=length(p)/uR;vec2 w1=p*.09+uTime*vec2(.012,.008),w2=p*.13-uTime*vec2(.009,.014);
float n=texture2D(uNoise,w1).r*.5+texture2D(uNoise,w2).g*.5;
vec2 wb=(vec2(texture2D(uNoise,w2*1.3).r,texture2D(uNoise,w1*1.7).r)-.5)*.10;
float ca=1.-smoothstep(.0,.16,texture2D(uNoise,p*.075+wb+uTime*.004).b);
float ca2=1.-smoothstep(.0,.12,texture2D(uNoise,p*.11-wb-uTime*.005).b);
vec3 c=mix(vec3(.02,.17,.30),vec3(.07,.46,.55),smoothstep(.15,1.,q+(n-.5)*.35));
c+=vec3(.10,.30,.32)*ca*(.35+.65*q)+vec3(.05,.14,.16)*ca2;
float rim=q+(texture2D(uNoise,p*.21+uTime*.02).g-.5)*.12;
float foam=smoothstep(.93,.97,rim)+smoothstep(.015,.0,abs(rim-.86-.02*sin(uTime*1.1)))*.7;
float rp=sin(length(p)*9.-uTime*5.)*uJet;foam+=smoothstep(.86,1.,rp)*(1.-q)*.7;
c=mix(c,vec3(.85,.95,.97),clamp(foam,0.,1.)*.85);
diffuseColor.rgb=c;diffuseColor.a=.93;`)
      .replace('#include <normal_fragment_maps>', `{float e=.012;vec2 a=w1*2.;vec2 b2=w2*3.;
float h0=texture2D(uNoise,a).r+texture2D(uNoise,b2).g,hx=texture2D(uNoise,a+vec2(e,0.)).r+texture2D(uNoise,b2+vec2(e,0.)).g,hz=texture2D(uNoise,a+vec2(0.,e)).r+texture2D(uNoise,b2+vec2(0.,e)).g;
normal=normalize(normal+(viewMatrix*vec4((h0-hx)*.9,0.,(h0-hz)*.9,0.)).xyz);}`);
  };
  m.customProgramCacheKey = () => 'water';
  const g = new THREE.CircleGeometry(r, 48); g.rotateX(-Math.PI / 2);
  const w = new THREE.Mesh(g, m); w.position.set(x, y, z); w.receiveShadow = true; scene.add(w); return w;
}

/* ---------- small prop builders (into a Kit) ---------- */
const WOOD = 0x8a5a34, WOODD = 0x5e3a22, WOODL = 0xb0783f, IRON = 0x3a3742;
function crate(K, x, y, z, s = 0.9, ry = 0) {
  K.box(s * 0.94, s * 0.94, s * 0.94, 0xa8703a, x, y + s / 2, z, { r: [0, ry, 0], jit: 0.1 });
  const e = s * 0.13, h = s / 2; const put = (w, hh, d, a, b, c) => { const v = V(a, b, c).applyAxisAngle(V(0, 1, 0), ry); K.box(w, hh, d, 0x7a4c26, x + v.x, y + h + v.y, z + v.z, { r: [0, ry, 0] }); };
  for (const i of [-1, 1]) { for (const j of [-1, 1]) { put(e, s * 1.02, e, i * (h - e / 2), 0, j * (h - e / 2)); put(s * 1.02, e, e, 0, i * (h - e / 2), j * (h - e / 2)); put(e, e, s * 1.02, i * (h - e / 2), j * (h - e / 2), 0); } }
}
function barrel(K, x, y, z, s = 1) {
  K.add(new THREE.LatheGeometry([[0.0, 0], [0.32, 0], [0.4, 0.24], [0.42, 0.48], [0.4, 0.72], [0.32, 0.96], [0.0, 0.96]].map(p => new THREE.Vector2(p[0] * s, p[1] * s)), 12), 0x8f5a2e, x, y, z, { jit: 0.14 });
  for (const h of [0.2, 0.76]) K.cyl(0.405 * s, 0.405 * s, 0.07 * s, 12, IRON, x, y + h * s, z, { metal: 0.6, rough: 0.5 });
}
function pumpkin(K, x, y, z, s) { for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; K.ball(0.2 * s, 0xe8772a, x + Math.sin(a) * 0.14 * s, y + 0.17 * s, z + Math.cos(a) * 0.14 * s, { s: [0.75, 0.9, 0.75], top: 0xf59a3a }); } K.cyl(0.025 * s, 0.04 * s, 0.14 * s, 5, 0x5a7a30, x, y + 0.39 * s, z); }
function lantern(K, x, y, z, s = 1) {
  K.box(0.3 * s, 0.36 * s, 0.3 * s, 0xffc060, x, y, z, { em: 1.1, b: 0.02 }); K.box(0.2 * s, 0.26 * s, 0.2 * s, 0xffe0a0, x, y, z, { em: 2.5 });
  for (const i of [-1, 1]) for (const j of [-1, 1]) K.box(0.05 * s, 0.42 * s, 0.05 * s, IRON, x + i * 0.16 * s, y, z + j * 0.16 * s, { metal: 0.5, rough: 0.5 });
  K.cone(0.33 * s, 0.24 * s, 4, IRON, x, y + 0.33 * s, z, { r: [0, Math.PI / 4, 0], metal: 0.5, rough: 0.5 }); K.box(0.4 * s, 0.06 * s, 0.4 * s, IRON, x, y - 0.22 * s, z, { metal: 0.5, rough: 0.5 }); K.ball(0.05 * s, IRON, x, y + 0.48 * s, z, { d: 0 });
}
function bench(K) { for (const i of [-1, 0, 1]) K.box(1.7, 0.08, 0.17, WOODL, 0, 0.5, i * 0.19); for (const i of [0, 1]) K.box(1.7, 0.15, 0.07, WOODL, 0, 0.78 + i * 0.2, -0.32 - i * 0.04, { r: [-0.15, 0, 0] }); for (const i of [-1, 1]) { K.box(0.1, 0.5, 0.5, IRON, i * 0.7, 0.25, 0); K.box(0.09, 0.6, 0.09, IRON, i * 0.7, 0.8, -0.3, { r: [-0.15, 0, 0] }); } }
function hay(K, x, z) { K.cyl(0.62, 0.62, 0.9, 12, 0xd9ab48, x, 0.62, z, { r: [0, 0, Math.PI / 2], jit: 0.16 }); for (const i of [-0.25, 0.25]) K.cyl(0.635, 0.635, 0.05, 12, 0x9a6a2a, x + i, 0.62, z, { r: [0, 0, Math.PI / 2] }); }

/* ---------- timber-framed house with a real shingled roof ---------- */
function house(x, z, ry, wall, roof, s = 1, collide = true, seed = 1) {
  const K = new Kit(seed), rng = K.rng; K.at(x, heightAt(x, z), z, ry, s);
  const W = 4, D = 4, H = 3.0, beam = 0x6a4226, stone = 0x9a9184, over = 0.42, pitch = 2.25;
  // stone footing
  for (const sd of [0, 1, 2, 3]) for (let i = 0; i < 7; i++) { const a = -W / 2 + 0.28 + i * 0.573, d = W / 2 + 0.03, q = [[a, d], [d, a], [a, -d], [-d, a]][sd], ph = 0.32 + rng() * 0.2; K.box(sd % 2 ? 0.26 : 0.55, ph, sd % 2 ? 0.55 : 0.26, stone, q[0], ph / 2, q[1], { jit: 0.16 }); }
  K.box(W, H, D, wall, 0, H / 2, 0, { grad: 0.3, jit: 0.02, b: 0.02 });
  // gables
  const tri = [[-W / 2, 0], [W / 2, 0], [0, pitch]]; K.plate(tri, D, wall, 0, H, 0, { bev: 0, grad: 0, jit: 0.02 });
  // timber frame
  const f = D / 2 + 0.04;
  for (const e of [-1, 1]) {
    for (const i of [-1, 1]) K.box(0.24, H, 0.24, beam, i * (W / 2 - 0.03), H / 2, e * (D / 2 - 0.03));
    K.box(W + 0.1, 0.2, 0.14, beam, 0, H, e * f); K.box(W, 0.16, 0.12, beam, 0, 1.32, e * f); K.box(0.16, pitch - 0.25, 0.12, beam, 0, H + pitch / 2 - 0.1, e * f);
    for (const i of [-1, 1]) { K.box(0.14, 1.35, 0.1, beam, i * 0.98, H + 0.55, e * f, { r: [0, 0, i * 0.62] }); K.box(0.14, 1.75, 0.1, beam, e * f, 2.15, i * 1.4, { r: [i * 0.55, 0, 0] }); }
    K.box(0.14, 0.2, D, beam, e * (W / 2 + 0.02), H, 0); K.box(0.12, 0.16, D, beam, e * (W / 2 + 0.04), 1.32, 0);
  }
  // roof: rows of overlapping shingles
  const slope = Math.atan2(pitch, W / 2), len = Math.hypot(W / 2, pitch) + over, rows = 8, cols = 10, rw = (D + over * 2) / cols, rc = new THREE.Color(roof), tmp = new THREE.Color();
  for (const sd of [-1, 1]) {
    K.box(len, 0.12, D + over * 2 - 0.1, 0x5a3622, sd * (Math.cos(slope) * (len / 2)), H + pitch - Math.sin(slope) * (len / 2), 0, { r: [0, 0, -sd * slope] });
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols + (r % 2); c++) {
      const u = (r + 0.62) / rows * len, wz = -D / 2 - over + (c + (r % 2 ? 0 : 0.5)) * rw, lift = 0.11 + rng() * 0.03;
      tmp.copy(rc).multiplyScalar(0.8 + rng() * 0.38 + (r / rows) * -0.08); if (rng() < 0.05) tmp.lerp(new THREE.Color(0x7a9a4a), 0.5);
      K.box(len / rows * 1.28, 0.09, rw * (r % 2 && (c === 0 || c === cols) ? 0.5 : 0.93), tmp.getHex(), sd * (Math.cos(slope) * u + Math.sin(slope) * lift), H + pitch - Math.sin(slope) * u + Math.cos(slope) * lift, wz + (r % 2 && c === 0 ? rw * 0.25 : r % 2 && c === cols ? -rw * 0.25 : 0), { r: [0, 0, -sd * (slope - 0.07)], b: 0, jit: 0.03, grad: 0.1, rough: 0.7 });
    }
  }
  for (let i = 0; i < 9; i++) K.box(0.34, 0.2, 0.6, roof, 0, H + pitch + 0.13, -D / 2 - over + 0.27 + i * 0.54, { jit: 0.1 });
  for (const e of [-1, 1]) for (const sd of [-1, 1]) K.box(len, 0.22, 0.12, beam, sd * Math.cos(slope) * len / 2, H + pitch - Math.sin(slope) * len / 2 + 0.03, e * (D / 2 + over), { r: [0, 0, -sd * slope] });
  // chimney
  for (let i = 0; i < 6; i++) K.box(0.66 - (i % 2) * 0.05, 0.3, 0.66 - (i % 2) * 0.05, 0x9a5a48, 1.05, H + 0.75 + i * 0.3, -0.9, { jit: 0.12 }); K.box(0.82, 0.16, 0.82, stone, 1.05, H + 2.5, -0.9);
  { const c = Math.cos(ry), n = Math.sin(ry); smokers.push({ x: x + (1.05 * c - 0.9 * n) * s, y: (H + 2.7) * s, z: z + (-1.05 * n - 0.9 * c) * s }); }
  // door
  K.box(1.24, 2.0, 0.16, beam, 0, 1.0, f); for (let i = 0; i < 4; i++) K.box(0.24, 1.76, 0.12, 0x3f7a6a, -0.375 + i * 0.25, 0.92, f + 0.06, { jit: 0.1 }); for (const h of [0.45, 1.4]) K.box(0.96, 0.09, 0.05, IRON, 0, h, f + 0.13, { metal: 0.5, rough: 0.5 }); K.ball(0.06, 0xf0c050, 0.32, 0.95, f + 0.17, { metal: 0.8, rough: 0.3 });
  K.box(1.5, 0.14, 0.7, stone, 0, 0.07, f + 0.35); K.box(1.5, 0.1, 0.8, roof, 0, 2.2, f + 0.3, { r: [0.35, 0, 0] });
  // windows with mullions, shutters, flower boxes
  const win = (wx, wy, wz, rot) => {
    const at = (a, b, c) => { const v = V(a, b, c).applyAxisAngle(V(0, 1, 0), rot); return [wx + v.x, wy + v.y, wz + v.z]; }, bx = (w, h, d, c, p, o = {}) => K.box(w, h, d, c, ...p, { ...o, r: [0, rot, 0] });
    bx(0.92, 0.98, 0.1, beam, at(0, 0, 0)); bx(0.72, 0.78, 0.06, 0xffc46a, at(0, 0, 0.05), { em: -2.0, rough: 0.15, b: 0, jit: 0, grad: 0 }); bx(0.07, 0.8, 0.07, 0xf2e6cf, at(0, 0, 0.07)); bx(0.74, 0.07, 0.07, 0xf2e6cf, at(0, 0, 0.07));
    for (const i of [-1, 1]) bx(0.32, 0.94, 0.07, roof, at(i * 0.64, 0, 0.05), { jit: 0.1 });
    bx(0.98, 0.2, 0.26, WOODL, at(0, -0.6, 0.15)); for (let i = 0; i < 6; i++) { const p = at(-0.4 + i * 0.16, -0.45, 0.16 + (i % 2) * 0.06); K.ball(0.09, i % 2 ? 0x5a9a3a : [0xf0608c, 0xffc933, 0xffffff][i % 3], ...p, { d: 0 }); }
  };
  for (const i of [-1, 1]) win(i * 1.32, 2.08, f, 0); win(W / 2 + 0.05, 2.08, 0, Math.PI / 2); win(-W / 2 - 0.05, 2.08, 0, -Math.PI / 2); win(0, 2.08, -f, Math.PI);
  // clutter
  barrel(K, 1.7, 0, 2.45, 0.8); crate(K, -1.75, 0, 2.45, 0.6, 0.3); lantern(K, 0.92, 1.75, f + 0.22, 0.6);
  scene.add(K.mesh(MAT.solid)); if (collide) { obstacles.push({ x, z, r: 2.85 * s }); lamps.push({ x: x + Math.sin(ry) * 2.7 * s + Math.cos(ry) * 0.9 * s, y: 1.8, z: z + Math.cos(ry) * 2.7 * s - Math.sin(ry) * 0.9 * s }); }
}

function tent(x, z, col, seed) {
  const K = new Kit(seed), rng = K.rng; K.at(x, 0, z, rng() * 0.6 - 0.3);
  const seg = 16, white = 0xf6ecd8, h = 1.45, R0 = 2.0;
  for (let i = 0; i < seg; i++) { // striped canopy with a sag, plus scalloped valance
    const a0 = i / seg * TAU, a1 = (i + 1) / seg * TAU, c = i % 2 ? white : col, sq = a => { const q = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); return 1 + (1 / q - 1) * 0.55; };
    const P = (a, r, y) => [Math.sin(a) * r * sq(a), y, Math.cos(a) * r * sq(a)], v = [], q = (A, B, C, D) => v.push(...A, ...B, ...C, ...A, ...C, ...D);
    q(P(a0, R0, 2.2), P(a1, R0, 2.2), P(a1, R0 * 0.5, 2.2 + h * 0.38), P(a0, R0 * 0.5, 2.2 + h * 0.38)); v.push(...P(a0, R0 * 0.5, 2.2 + h * 0.38), ...P(a1, R0 * 0.5, 2.2 + h * 0.38), 0, 2.2 + h, 0);
    const m = (a0 + a1) / 2; q(P(a0, R0, 1.98), P(a1, R0, 1.98), P(a1, R0, 2.2), P(a0, R0, 2.2)); v.push(...P(a0, R0, 1.98), ...P(m, R0 * 1.01, 1.82), ...P(a1, R0, 1.98));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); K.add(g, c, 0, 0, 0, { jit: 0.03, grad: 0.12 });
  }
  K.ball(0.13, 0xf2c14e, 0, 2.2 + h + 0.08, 0, { metal: 0.7, rough: 0.35 });
  for (const i of [-1, 1]) for (const j of [-1, 1]) K.cyl(0.07, 0.08, 2.3, 7, WOODD, i * 1.25, 1.1, j * 1.25);
  K.box(2.1, 0.12, 1.1, WOODL, 0, 0.92, 0.35); K.box(1.95, 0.85, 0.9, WOOD, 0, 0.44, 0.35, { jit: 0.1 }); for (let i = 0; i < 6; i++) K.box(0.05, 0.8, 0.05, WOODD, -0.85 + i * 0.34, 0.45, 0.82);
  const fr = [0xd8433a, 0xf2a53a, 0x8fbf3a, 0xf2d04e, 0x9a4fb0];
  for (let b = 0; b < 3; b++) { K.box(0.56, 0.16, 0.7, 0x7a4c26, -0.66 + b * 0.66, 1.06, 0.35); for (let i = 0; i < 9; i++) K.ball(0.1, fr[(b + seed) % 5], -0.84 + b * 0.66 + (i % 3) * 0.18, 1.17 + rng() * 0.04, 0.15 + Math.floor(i / 3) * 0.2, { rough: 0.45, jit: 0.1 }); }
  crate(K, -0.7, 0, -0.75, 0.7, 0.2); barrel(K, 0.6, 0, -0.75, 0.8); pumpkin(K, -1.1, 0, 1.2, 1.1); pumpkin(K, 1.2, 0, 1.15, 0.8); lantern(K, 0, 1.72, 0.9, 0.55);
  const m = K.mesh(lit({ fade: true, side: THREE.DoubleSide })); scene.add(m); obstacles.push({ x, z, r: 1.6 }); lamps.push({ x, y: 1.8, z: z + 0.9 });
}

/* ---------- trees ---------- */
function pineGeo(seed) {
  const K = new Kit(seed), rng = K.rng; K.cyl(0.13, 0.24, 1.3, 7, 0x6a4428, 0, 0.6, 0, { jit: 0.12 }); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4; K.cone(0.1, 0.5, 4, 0x5e3a22, Math.sin(a) * 0.22, 0.08, Math.cos(a) * 0.22, { r: [Math.cos(a) * 1.1, 0, -Math.sin(a) * 1.1] }); }
  const n = 12;
  for (let l = 0; l < 6; l++) {
    const R = 1.42 * (1 - l / 7.2), y = 0.95 + l * 0.56, h = 1.05 - l * 0.05, off = rng() * 3, v = [], tip = [0, y + h, 0], mid = i => { const a = off + i / n * TAU; return [Math.sin(a) * R * 0.42, y + h * 0.45, Math.cos(a) * R * 0.42]; }, out = i => { const j = i % n, spike = j % 2 === 0, a = off + i / n * TAU, r = R * (spike ? 1 : 0.68); return [Math.sin(a) * r, y - (spike ? 0.16 : -0.06), Math.cos(a) * r]; };
    for (let i = 0; i < n; i++) { v.push(...mid(i), ...mid(i + 1), ...tip); v.push(...out(i), ...out(i + 1), ...mid(i + 1), ...out(i), ...mid(i + 1), ...mid(i)); v.push(...out(i + 1), ...out(i), 0, y + 0.18, 0); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); K.add(g, 0x1d5a36, 0, 0, 0, { top: 0x5aa84e, jit: 0.13, grad: 0.3, sway: yy => yy * yy * 0.05 });
  }
  return K.geo();
}
function roundGeo(seed) {
  const K = new Kit(seed), rng = K.rng, sw = y => Math.max(0, y - 0.8) * 0.3; K.cyl(0.12, 0.24, 1.9, 7, 0x73492b, 0, 0.9, 0, { jit: 0.12 });
  for (const i of [-1, 1]) K.cyl(0.05, 0.1, 0.9, 5, 0x73492b, i * 0.3, 1.75, 0.05 * i, { r: [0, 0, -i * 0.7] });
  const bl = [[0, 2.55, 0, 1.0], [0.75, 2.2, 0.2, 0.68], [-0.72, 2.3, -0.1, 0.7], [0.1, 2.15, 0.75, 0.66], [-0.1, 2.3, -0.75, 0.68], [0.32, 3.15, 0.12, 0.66], [-0.4, 3.0, 0.25, 0.56]];
  leafy(K, bl, 0x8a9a80, 0xffffff, sw, 1.75, 3.8);
  return K.geo();
}
/** fluffy crown: dark cores wrapped in leaf cards that are lit as one soft volume */
function leafy(K, bl, lo, hi, sw, y0, y1, size = 0.24, dens = 80) {
  const rng = K.rng, v = [], nn = [], t = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3(), q = new THREE.Vector3();
  let cx = 0, cy = 0, cz = 0; for (const c of bl) { cx += c[0] / bl.length; cy += c[1] / bl.length; cz += c[2] / bl.length; }
  for (const [x, y, z, r] of bl) {
    K.ball(r * 0.9, lo, x, y, z, { smooth: true, jit: 0, grad: 0.4, sway: sw });
    const m = Math.round(dens * r * r * 1.7) + 8;
    for (let i = 0; i < m; i++) {
      const u = 1 - 2 * (i + 0.5) / m, a = i * 2.39996 + rng() * 0.5, h = Math.sqrt(1 - u * u); n.set(Math.sin(a) * h, u, Math.cos(a) * h);
      const px = x + n.x * r * 0.93, py = y + n.y * r * 0.86, pz = z + n.z * r * 0.93; if (bl.some(c => c[3] !== r && Math.hypot(px - c[0], py - c[1], pz - c[2]) < c[3] * 0.8)) continue;
      t.set(rng() - 0.5, rng() - 0.5, rng() - 0.5).cross(n).normalize(); b.copy(n).cross(t).addScaledVector(n, 0.45).normalize(); const s = size * (0.75 + rng() * 0.6);
      const p = (l, w, o) => [px + b.x * l * s + t.x * w * s + n.x * o * s, py + b.y * l * s + t.y * w * s + n.y * o * s, pz + b.z * l * s + t.z * w * s + n.z * o * s];
      const A = p(-0.9, 0, 0), B = p(0, 0.62, 0.05), C = p(1.05, 0, 0.35), D = p(0, -0.62, 0.05), M = p(0, 0, 0.3);
      v.push(...A, ...B, ...M, ...B, ...C, ...M, ...C, ...D, ...M, ...D, ...A, ...M);
      q.set(px - cx, (py - cy) * 1.1 + 0.25, pz - cz).normalize().lerp(n, 0.45).normalize(); for (let k = 0; k < 12; k++) nn.push(q.x, q.y, q.z);
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3));
  K.add(g, lo, 0, 0, 0, { smooth: true, top: hi, jit: 0.13, grad: 0.1, sway: sw });
}
function bushGeo() { const K = new Kit(8); leafy(K, [[0, 0.35, 0, 0.5], [0.42, 0.27, 0.1, 0.36], [-0.38, 0.28, -0.1, 0.38], [0.05, 0.25, 0.4, 0.34]], 0x4a8a38, 0x8cc858, 0.08, 0, 0.9, 0.2, 70); return K.geo(); }

/* ---------- strings of flags and bulbs ---------- */
function strings(list) {
  const K = new Kit(4), cols = [0xd8433a, 0xf2c14e, 0x3f8f8a, 0xf6ecd8, 0x3f66b8]; let q = 0;
  for (const [a, b, sag, bulbs] of list) {
    const A = V(...a), B = V(...b), n = Math.max(4, Math.round(A.distanceTo(B) / 0.62)), at = t => { const p = A.clone().lerp(B, t); p.y -= sag * 4 * t * (1 - t); return p; };
    K.tube(Array.from({ length: 9 }, (_, i) => at(i / 8).toArray()), 0.018, 0x3a3030, { a: 3, seg: 16 });
    const dir = Math.atan2(B.x - A.x, B.z - A.z);
    for (let i = 1; i < n; i++) { const p = at(i / n); if (bulbs && i % 2 === 0) { K.ball(0.085, [0xffd070, 0xff9a6a, 0xffe6a8][q % 3], p.x, p.y - 0.1, p.z, { d: 0, em: 1.6, jit: 0 }); K.cyl(0.035, 0.035, 0.07, 5, IRON, p.x, p.y - 0.02, p.z); } else K.add(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.17, 0, 0, 0.17, 0, -0.38, 0], 3)), cols[q % 5], p.x, p.y, p.z, { r: [0, dir, 0], grad: 0, sway: 0.7 }); q++; }
  }
  const m = K.mesh(MAT.foliage); scene.add(m);
}

/* ---------- landmarks ---------- */
function ferrisWheel() {
  const g = new THREE.Group(); g.position.set(3, heightAt(3, -44), -44); g.rotation.y = 0.5; scene.add(g);
  let K = new Kit(9); for (const sx of [-1, 1]) for (const sz of [-1, 1]) K.box(0.4, 10.8, 0.4, 0x3f57a8, sz * 0.95, 4.9, sx * 2.3, { r: [-sx * 0.23, 0, 0] });
  for (const sz of [-1, 1]) { K.box(0.3, 0.3, 3.2, 0x3f57a8, sz * 0.95, 4, 0); K.box(0.3, 0.3, 4.6, 0x3f57a8, sz * 0.95, 1.6, 0); } K.box(4, 0.5, 6.5, WOOD, 0, 0.2, 0, { jit: 0.1 }); g.add(K.mesh());
  const wheel = new THREE.Group(); wheel.position.y = 9.8; g.add(wheel); K = new Kit(10);
  for (const sx of [-0.55, 0.55]) { K.torus(6.4, 0.14, 0xe8c14a, sx, 0, 0, { r: [0, Math.PI / 2, 0], b2: 40, metal: 0.3, rough: 0.5 }); K.torus(3.4, 0.09, 0xf6ecd8, sx, 0, 0, { r: [0, Math.PI / 2, 0], b2: 32 }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; K.box(0.13, 6.4, 0.13, i % 2 ? 0xf6ecd8 : 0xd8433a, sx, Math.cos(a) * 3.2, Math.sin(a) * 3.2, { r: [a, 0, 0] }); } for (let i = 0; i < 36; i++) { const a = i / 36 * TAU; K.ball(0.13, i % 2 ? 0xffd070 : 0xff8a6a, sx * 1.35, Math.cos(a) * 6.4, Math.sin(a) * 6.4, { d: 0, em: 2.2 }); } }
  K.cyl(0.55, 0.55, 2.2, 12, 0xf2c14e, 0, 0, 0, { r: [0, 0, Math.PI / 2], metal: 0.6, rough: 0.35 }); wheel.add(K.mesh());
  const cabs = [], cols = [0xd8433a, 0x3f66b8, 0xf2a53a, 0x3f8f8a];
  for (let i = 0; i < 12; i++) { const a = (i + 0.5) / 12 * TAU; K = new Kit(20 + i); K.box(1.05, 0.62, 1.05, cols[i % 4], 0, -1.15, 0); K.box(1.12, 0.1, 1.12, 0xf6ecd8, 0, -0.83, 0); K.cone(0.95, 0.5, 8, cols[i % 4], 0, -0.02, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) K.box(0.06, 0.75, 0.06, 0xf6ecd8, x * 0.46, -0.5, z * 0.46); K.ball(0.09, 0xffe0a0, 0, -0.35, 0, { em: 2.4 }); const m = K.mesh(); m.position.set(0, Math.cos(a) * 6.4, Math.sin(a) * 6.4); wheel.add(m); cabs.push(m); }
  anim.push(dt => { wheel.rotation.x += dt * 0.12; cabs.forEach(c => { c.rotation.x = -wheel.rotation.x; }); });
}
function windmill(x, z) {
  const y = heightAt(x, z), g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = Math.atan2(-x, -z) + 0.3; g.scale.setScalar(1.25); scene.add(g);
  const K = new Kit(14); for (let i = 0; i < 9; i++) K.cyl(1.95 - i * 0.13, 2.08 - i * 0.13, 0.82, 10, i < 2 ? 0x9a9184 : 0xf2e2c4, 0, 0.4 + i * 0.8, 0, { jit: 0.06, grad: 0.05 }); K.cone(1.35, 1.7, 10, 0xc8443a, 0, 8.3, 0, { jit: 0.12 });
  K.box(1.1, 1.9, 0.3, WOODD, 0, 0.95, 1.95); for (const h of [3.2, 5.4]) { K.box(0.8, 0.9, 0.2, WOODD, 0, h, 1.72 - (h - 3) * 0.17); K.box(0.6, 0.7, 0.2, 0xffc46a, 0, h, 1.78 - (h - 3) * 0.17, { em: -2 }); } K.cyl(0.18, 0.18, 1.5, 8, WOODD, 0, 7.1, 1.4, { r: [Math.PI / 2, 0, 0] }); g.add(K.mesh());
  const B = new Kit(15); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU, c = Math.cos(a), s = Math.sin(a), put = (px, py, w, h, col, dz = 0) => B.box(w, h, 0.08, col, px * c - py * s, px * s + py * c, dz, { r: [0, 0, a] }); put(0, 2.2, 0.16, 4.4, WOODD); put(0.48, 2.5, 0.8, 3.4, 0xf6ecd8, -0.04); for (let k = 0; k < 6; k++) put(0.46, 1 + k * 0.62, 0.95, 0.07, WOOD, 0.03); } B.ball(0.3, 0xe0b040, 0, 0, 0.05, { metal: 0.6, rough: 0.4 });
  const m = B.mesh(); m.position.set(0, 7.1, 2.2); g.add(m); anim.push(dt => { m.rotation.z -= dt * 0.5; });
}
function skyDome() {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: sky, vertexShader: 'varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=q.xyww;}',
    fragmentShader: `varying vec3 p;uniform vec3 top,hor,sunC,sunD;uniform float uNight,uTime;uniform sampler2D uNoise;
void main(){vec3 d=normalize(p);float h=max(d.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,h),.65));
float s=max(dot(d,sunD),0.);c+=sunC*(pow(s,6.)*.22+pow(s,60.)*.5+smoothstep(.9985,.9992,s)*7.);
vec2 q=d.xz/(d.y+.16);float n=texture2D(uNoise,q*.07+uTime*.0012).r*.65+texture2D(uNoise,q*.2+uTime*.002).g*.35;
float cl=smoothstep(.5,.75,n)*smoothstep(.02,.2,d.y);c=mix(c,mix(hor*1.1,sunC,.35)*(1.1-.5*uNight),cl*.75);
vec2 g=floor(d.xz/(d.y+.4)*90.);float st=fract(sin(dot(g,vec2(12.98,78.23)))*43758.5);c+=step(.9965,st)*(.5+.5*sin(uTime*2.+st*900.))*smoothstep(.8,1.,uNight)*(1.-cl)*smoothstep(.05,.3,d.y)*1.5;
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
  const s = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), m); s.frustumCulled = false; s.renderOrder = -10; scene.add(s);
}
/* pollen by day, fireflies by night */
function motes() {
  const n = 260, g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), rng = mulberry(6); for (let i = 0; i < a.length; i++) a[i] = rng(); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: `uniform float uTime,uNight,uPx;uniform vec2 uCenter;varying float vA;varying vec3 vC;void main(){vec3 s=vec3(44.,5.,38.);vec3 p=position*s;p+=vec3(sin(uTime*.3+position.y*40.)*1.4+uTime*.25*(1.-uNight),sin(uTime*.5+position.x*50.)*.6,cos(uTime*.27+position.z*45.)*1.4);
vec2 lo=uCenter-s.xz*.5;p.xz=lo+mod(p.xz-lo,s.xz);p.y=mod(p.y,5.)+.25;vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
float bl=pow(.5+.5*sin(uTime*(1.+position.x*2.)+position.z*60.),3.);vA=mix(.28,bl*1.6,uNight)*smoothstep(0.,2.,-v.z-2.);vC=mix(vec3(1.,.95,.75),vec3(1.1,1.5,.35),uNight);gl_PointSize=uPx*mix(75.,190.,uNight)/-v.z;}`,
    fragmentShader: 'varying float vA;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*7.)+smoothstep(.22,.1,d)*1.2;gl_FragColor=vec4(vC*a*vA*smoothstep(1.,.7,d),1.);}' });
  const p = new THREE.Points(g, m); p.frustumCulled = false; scene.add(p);
}

/* =========================================================
   BUILD
   ========================================================= */
export function buildWorld() {
  const rng = mulberry(11), R = (a, b) => a + rng() * (b - a), pk = a => a[Math.floor(rng() * a.length)];
  skyDome(); ground(); grass(); motes();

  // cobbled plaza and paving stones as real bevelled blocks
  const slab = new Kit(2).box(1, 1, 1, 0xffffff, 0, 0, 0, { b: 0.13, grad: 0.25, jit: 0.04 }).geo(), st = [], sc = [0xc7b796, 0xb8a888, 0xd2c4a4, 0xa99b82, 0xbfae93];
  for (let k = 0; k < 7; k++) { const r = 2.55 + k * 0.64, n = Math.round(r * TAU / 0.86); for (let i = 0; i < n; i++) { const a = (i + (k % 2) * 0.5) / n * TAU + R(-0.012, 0.012); st.push({ x: Math.sin(a) * r, y: R(-0.02, 0.012), z: Math.cos(a) * r, ry: a, s: [r * TAU / n * 0.94, 0.14, 0.59], c: pk(sc) }); } }
  for (let i = 0; i < 46; i++) { const a = i / 46 * TAU; st.push({ x: Math.sin(a) * 6.88, y: 0.06, z: Math.cos(a) * 6.88, ry: a, s: [0.88, 0.3, 0.34], c: pk([0x9c9486, 0x8f877a, 0xaaa294]) }); }
  for (const a of ROADS) for (let t = 7.6; t < 30; t += 0.62) for (let k = -1; k <= 1; k++) if (rng() < 0.3) { const o = k * 0.95 + R(-0.2, 0.2); st.push({ x: Math.sin(a) * t + Math.cos(a) * o, y: -0.025, z: Math.cos(a) * t - Math.sin(a) * o, ry: a + R(-0.3, 0.3), s: [R(0.5, 0.95), 0.12, R(0.4, 0.62)], c: pk(sc) }); }
  for (let i = 0; i < 150; i++) if (rng() < 0.55) { const a = i / 150 * TAU, r = 18.3 + R(-1, 1); st.push({ x: Math.sin(a) * r, y: -0.025, z: Math.cos(a) * r, ry: a + R(-0.4, 0.4), s: [R(0.5, 0.9), 0.12, R(0.4, 0.6)], c: pk(sc) }); }
  inst(slab, st, MAT.prop, false);

  // fountain
  { const K = new Kit(3), s0 = 0xcfc5b2, s1 = 0xa89f8e; K.cyl(2.12, 2.25, 0.16, 16, s1, 0, 0.08, 0);
    for (let i = 0; i < 16; i++) { const a = (i + 0.5) / 16 * TAU; K.box(0.8, 0.52, 0.34, i % 2 ? s0 : s1, Math.sin(a) * 1.92, 0.4, Math.cos(a) * 1.92, { r: [0, a, 0] }); K.box(0.84, 0.13, 0.46, s0, Math.sin(a) * 1.92, 0.7, Math.cos(a) * 1.92, { r: [0, a, 0] }); }
    K.add(new THREE.LatheGeometry([[0.62, 0], [0.5, 0.3], [0.26, 0.5], [0.24, 1.25], [0.4, 1.45], [1.02, 1.75], [1.08, 1.86], [0.98, 1.86], [0.3, 1.66], [0.16, 1.8], [0.15, 2.3], [0.26, 2.42], [0.5, 2.55], [0.54, 2.63], [0.46, 2.63], [0, 2.52]].map(p => new THREE.Vector2(...p)), 14), s0, 0, 0.1, 0, { jit: 0.05 });
    K.add(new THREE.OctahedronGeometry(0.24), 0x7fe0ff, 0, 3.05, 0, { em: 1.5, s: [1, 1.5, 1] }); scene.add(K.mesh()); }
  water(0, 0.56, 0, 1.78, true); water(0, 1.9, 0, 0.98, true);
  { const jm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform float uTime,uNight;uniform sampler2D uNoise;void main(){float n=texture2D(uNoise,vec2(vUv.x*1.5,vUv.y*.35+uTime*.55)).g*.6+texture2D(uNoise,vec2(vUv.x*3.,vUv.y*.7+uTime*.9)).r*.5;float a=smoothstep(.42,.72,n)*.75+.12;gl_FragColor=vec4(mix(vec3(.75,.93,1.),vec3(.35,.55,.85),uNight*.6),a*smoothstep(0.,.08,vUv.y));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
    const fall = (r0, r1, y0, y1) => { const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new THREE.Vector2(r0 + (r1 - r0) * Math.sqrt(t), y0 + (y1 - y0) * t * t)); } const m = new THREE.Mesh(new THREE.LatheGeometry(pts.reverse(), 28), jm); m.position.y = 0.1; scene.add(m); }; fall(1.06, 1.34, 1.82, 0.5); fall(0.52, 0.72, 2.6, 1.82); }
  obstacles.push({ x: 0, z: 0, r: 2.2 });

  // pond
  water(POND[0], 0.07, POND[1], 4.75, false);
  { const K = new Kit(21); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, r = 4.95 + R(-0.12, 0.22); K.rock(R(0.32, 0.56), pk([0xa9a294, 0x918a7d, 0xb8b0a0, 0x857f74]), POND[0] + Math.sin(a) * r, 0.1, POND[1] + Math.cos(a) * r, { s: [1.1, 0.75, 1], r: [0, rng() * 6, 0], jit: 0.08 }); }
    for (let i = 0; i < 10; i++) { const a = rng() * TAU, r = R(1.2, 3.9), x = POND[0] + Math.sin(a) * r, z = POND[1] + Math.cos(a) * r, q = R(0.28, 0.55); K.add(new THREE.CircleGeometry(q, 11, 0.3, 5.7).rotateX(-Math.PI / 2), 0x4f9a3c, x, 0.1, z, { r: [0, rng() * 6, 0], jit: 0.1 }); if (i % 3 === 0) { for (let k = 0; k < 7; k++) { const b = k / 7 * TAU; K.cone(0.06, 0.24, 4, 0xff9ac0, x + Math.sin(b) * 0.1, 0.2, z + Math.cos(b) * 0.1, { r: [Math.cos(b) * 0.7, 0, -Math.sin(b) * 0.7], top: 0xffffff }); } K.ball(0.06, 0xffd34d, x, 0.2, z, { d: 0 }); } }
    scene.add(K.mesh(MAT.solid));
    const C = new Kit(22); for (let i = 0; i < 46; i++) { const a = pk([0.6, 2.4, 4.3]) + R(-0.35, 0.35), r = 4.4 + R(-0.4, 0.3), x = POND[0] + Math.sin(a) * r, z = POND[1] + Math.cos(a) * r, h = R(0.9, 1.7); C.cone(0.035, h, 3, 0x4f8a34, x, h / 2, z, { r: [R(-0.12, 0.12), 0, R(-0.12, 0.12)], top: 0x9ac25a, sway: y => y * 0.5 }); if (i % 4 === 0) C.cyl(0.055, 0.055, 0.3, 6, 0x7a4a2a, x, h * 0.95, z, { sway: h * 0.5 }); } scene.add(C.mesh(MAT.foliage)); }
  obstacles.push({ x: POND[0], z: POND[1], r: 4.9 });
  // ducks
  for (let i = 0; i < 3; i++) { const K = new Kit(30 + i), c = i ? 0xf6d04e : 0xffffff, k = i ? 0.6 : 1; K.ball(0.26 * k, c, 0, 0.12 * k, 0, { s: [0.85, 0.7, 1.25], smooth: true, d: 2 }); K.ball(0.15 * k, c, 0, 0.42 * k, 0.24 * k, { smooth: true, d: 2 }); K.cone(0.06 * k, 0.16 * k, 5, 0xf28a2a, 0, 0.4 * k, 0.42 * k, { r: [Math.PI / 2, 0, 0] }); K.cone(0.1 * k, 0.24 * k, 4, c, 0, 0.24 * k, -0.33 * k, { r: [-0.9, 0, 0] }); for (const s of [-1, 1]) { K.ball(0.025 * k, 0x111111, s * 0.09 * k, 0.46 * k, 0.34 * k, { d: 0 }); K.ball(0.16 * k, c, s * 0.18 * k, 0.17 * k, -0.02, { s: [0.4, 0.6, 1.2] }); }
    const d = K.mesh(MAT.prop); scene.add(d); anim.push((dt, t) => { const a = t * 0.16 - i * 0.28, r = 2.7 + Math.sin(t * 0.2) * 0.7, x = POND[0] + Math.sin(a) * r, z = POND[1] + Math.cos(a) * r; d.position.set(x, 0.07 + Math.sin(t * 2.2 + i) * 0.015, z); d.rotation.y = a + Math.PI / 2; }); }

  // houses (collision layout unchanged)
  house(18.5, -10, -0.5, 0xf4e6c8, 0xc0392f, 1, true, 41); house(-18.5, 12.5, 2.4, 0xeed8ae, 0x35599c, 1, true, 42); house(10.5, 20, 3.1, 0xf6ead4, 0xb8442c, 0.9, true, 43); house(-6, -22.5, 0.1, 0xe4cfa8, 0x2f7f7a, 0.95, true, 44);
  const roofs = [0xc0392f, 0x35599c, 0x2f7f7a, 0xc9662e, 0x6f4794], walls = [0xf4e6c8, 0xeed8ae, 0xe4cfa8, 0xd9a878, 0xf6ead4];
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + R(-0.1, 0.1), r = R(37, 43); if (Math.abs(wrapA(a - Math.PI)) < 0.35 || Math.abs(wrapA(a - 1.75)) < 0.2) continue; house(Math.sin(a) * r, Math.cos(a) * r, a + Math.PI, pk(walls), pk(roofs), R(0.95, 1.25), false, 50 + i); }
  tent(10, 3.5, 0xc8402f, 1); tent(-10.5, -1.5, 0x3555b0, 2); tent(5, -12, 0xd9822e, 3);

  // trees
  const pines = [[], [], []], rounds = [[], []], greens = [0xffffff, 0xd8f0d0, 0xe8ffd8, 0xc8e8d8], leaf = [0x7fc04a, 0x93cc50, 0x68ad44, 0xf0953a, 0xe46a30, 0xf2a0bc];
  const addPine = (x, z, s) => pk(pines).push({ x, y: heightAt(x, z), z, ry: rng() * 6, s: s * 1.05, c: pk(greens) });
  const addRound = (x, z, s, au) => pk(rounds).push({ x, y: heightAt(x, z), z, ry: rng() * 6, s: s * 0.98, c: au ? pk(leaf.slice(3)) : pk(leaf.slice(0, 3)) });
  const clear = (x, z, pad) => obstacles.every(o => Math.hypot(x - o.x, z - o.z) > o.r + pad);
  let placed = 0, tries = 0;
  while (placed < 16 && tries++ < 500) { const a = rng() * TAU, r = R(9, 27.5), x = Math.sin(a) * r, z = Math.cos(a) * r; if (!clear(x, z, 2.2) || Math.hypot(x, z - 8) < 5 || (r > 16.3 && r < 20.3)) continue; const s = R(0.95, 1.25); rng() < 0.5 ? addPine(x, z, s) : addRound(x, z, s, rng() < 0.35); obstacles.push({ x, z, r: 0.6 * s }); placed++; }
  const far = []; for (let i = 0; i < 170; i++) { const a = rng() * TAU, r = 32.8 + Math.pow(rng(), 1.7) * 38, x = Math.sin(a) * r, z = Math.cos(a) * r; if (Math.abs(wrapA(a - Math.PI)) < 0.3 && r < 54) continue; if (Math.abs(wrapA(a - 1.75)) < 0.12 && r < 46) continue; if (far.some(f => Math.hypot(f[0] - x, f[1] - z) < 1.7)) continue; far.push([x, z]); const s = R(0.95, 1.7); rng() < 0.6 ? addPine(x, z, s) : addRound(x, z, s, rng() < 0.4); }
  pines.forEach((l, i) => inst(pineGeo(60 + i), l, MAT.foliage)); rounds.forEach((l, i) => inst(roundGeo(70 + i), l, MAT.foliage));
  const bushes = []; for (let i = 0; i < 90; i++) { const a = rng() * TAU, r = R(31.6, 36), x = Math.sin(a) * r, z = Math.cos(a) * r; bushes.push({ x, y: heightAt(x, z), z, ry: rng() * 6, s: R(0.7, 1.5), c: pk([0xffffff, 0xe8ffd0, 0xd0f0d0]) }); } inst(bushGeo(), bushes, MAT.foliage);

  // fence with capped posts and uneven rails
  { const N = 84, posts = [], rails = [], F = ARENA + 0.9, len = TAU * F / N, pg = new Kit(80).box(0.24, 1.2, 0.24, 0x8a5a34, 0, 0.6, 0, { jit: 0.1 }).cone(0.2, 0.2, 4, 0x6a4226, 0, 1.28, 0, { r: [0, Math.PI / 4, 0] }).geo(), rg = new Kit(81).box(len * 1.03, 0.15, 0.09, 0xa87444, 0, 0, 0, { jit: 0.1 }).geo();
    const K = new Kit(82); for (let i = 0; i < N; i++) { const a = i / N * TAU, a2 = (i + 0.5) / N * TAU; posts.push({ x: Math.sin(a) * F, z: Math.cos(a) * F, ry: a, rz: R(-0.05, 0.05), c: pk([0xffffff, 0xe0d0c0, 0xfff0e0]) }); for (const h of [0.42, 0.86]) rails.push({ x: Math.sin(a2) * F, y: h, z: Math.cos(a2) * F, ry: a2, rz: R(-0.035, 0.035), c: pk([0xffffff, 0xe6d6c6, 0xfff0e0]) }); if (i % 6 === 0) { const x = Math.sin(a) * F, z = Math.cos(a) * F; K.box(0.1, 0.8, 0.1, WOODD, x, 1.6, z); lantern(K, x, 2.15, z, 0.75); lamps.push({ x: x * 0.98, y: 2.1, z: z * 0.98 }); } } inst(pg, posts); inst(rg, rails); scene.add(K.mesh()); }

  // street lamps
  { const K = new Kit(83); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + 0.18, x = Math.sin(a) * 20.4, z = Math.cos(a) * 20.4; if (!clear(x, z, 0.6)) continue; K.cyl(0.2, 0.26, 0.3, 8, 0x8f877a, x, 0.15, z); K.cyl(0.06, 0.09, 2.7, 8, IRON, x, 1.6, z, { metal: 0.5, rough: 0.5 }); K.cyl(0.12, 0.12, 0.09, 8, IRON, x, 0.9, z, { metal: 0.5, rough: 0.5 }); K.box(0.62, 0.06, 0.06, IRON, x, 2.55, z, { metal: 0.5 }); lantern(K, x, 3.15, z, 1.15); lamps.push({ x, y: 3.0, z }); } scene.add(K.mesh()); }

  // plaza poles, string lights and bunting
  { const n = 8, top = [], K = new Kit(84); for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * TAU, x = Math.sin(a) * 7.5, z = Math.cos(a) * 7.5; top.push([x, 3.5, z]); K.cyl(0.06, 0.09, 3.6, 7, i % 2 ? 0xf6ecd8 : 0xc8402f, x, 1.8, z, { grad: 0.3 }); K.ball(0.13, 0xf2c14e, x, 3.66, z, { metal: 0.7, rough: 0.35 }); K.cyl(0.22, 0.28, 0.24, 8, 0x8f877a, x, 0.12, z); K.ball(0.24, 0x3f8a34, x, 0.32, z, { top: 0x86c254 }); for (let k = 0; k < 6; k++) { const b = k / 6 * TAU; K.ball(0.075, [0xf0608c, 0xffc933, 0xffffff][k % 3], x + Math.sin(b) * 0.2, 0.42, z + Math.cos(b) * 0.2, { d: 0 }); } } scene.add(K.mesh());
    strings(top.map((p, i) => [p, top[(i + 1) % n], 0.55, true]).concat([[[-13, 3.6, 34], [0, 3.8, 33], 0.7, true], [[0, 3.8, 33], [13, 3.6, 34], 0.7, true]])); }

  // rocks, crates, clutter (same colliders as before)
  { const K = new Kit(85); for (let i = 0; i < 7; i++) { const a = rng() * TAU, r = R(10, 27), x = Math.sin(a) * r, z = Math.cos(a) * r; if (!clear(x, z, 1.5) || Math.hypot(x, z - 8) < 5) continue; const s = R(0.7, 1.15); K.rock(s, 0x9f998e, x, 0.32 * s, z, { s: [1, 0.8, 0.95], r: [0, rng() * 6, 0.2], top: 0xbcb6a8 }); K.rock(s * 0.5, 0x8a857b, x + s * 0.8, 0.15 * s, z + s * 0.3, { r: [1, rng() * 6, 0] }); K.ball(s * 0.55, 0x5f9a3c, x - s * 0.1, 0.8 * s, z, { s: [1.1, 0.35, 1] }); for (let m = 0; m < 3; m++) { const mx = x - s * (0.7 + m * 0.16), mz = z + s * (0.65 - m * 0.3), h = 0.14 + m * 0.05; K.cyl(0.035, 0.05, h, 6, 0xf4ead4, mx, h / 2, mz); K.ball(0.1, 0xd8433a, mx, h, mz, { s: [1, 0.7, 1] }); } obstacles.push({ x, z, r: s * 0.95 }); }
    for (const [x, z] of [[16, -6.5], [-15, 16], [13.5, 17], [-3, -19.5]]) { crate(K, x, 0, z, 0.95, rng()); crate(K, x + 0.1, 0.95, z, 0.6, rng() * 2); barrel(K, x + 1.05, 0, z + 0.3, 0.95); pumpkin(K, x + 0.4, 0, z + 0.95, 1); obstacles.push({ x: x + 0.5, z: z + 0.15, r: 1.05 }); }
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + 0.5; hay(K, Math.sin(a) * 33.3, Math.cos(a) * 33.3); }
    for (let i = 0; i < 90; i++) { const a = rng() * TAU, r = R(8, 30); K.rock(R(0.05, 0.13), 0xa8a090, Math.sin(a) * r, 0.03, Math.cos(a) * r, {}); }
    scene.add(K.mesh()); }
  for (const a of [0.95, 2.75, 4.35, 5.75]) { const K = new Kit(90); K.at(Math.sin(a) * 32.3, 0, Math.cos(a) * 32.3, a + Math.PI); bench(K); scene.add(K.mesh()); }

  ferrisWheel(); windmill(41, -8);
}
export function animateWorld(dt, t) { for (const f of anim) f(dt, t); }
export { NOISE, setQuality };
