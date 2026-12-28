// Bloom: light sources spill over their edges. Lit surfaces are held below THRESHOLD (see lfTame in material.js), so only
// things that shine by themselves glow: lanterns, windows, runes and spells.
import * as THREE from 'three';
import { pass, blit, tex, vec2, HALF_FLOAT } from './fullscreen.js';

const THRESHOLD = 1.02;
const FIRST = 2; // the first two sizes stay a plain blur, used for things out of focus
const SIZES = 8;

// a single invalid pixel would be smeared into a black and white blot, so every sample is checked bit by bit
export const OK = 'vec3 ok(vec3 c){uvec3 e=floatBitsToUint(c)&0x7f800000u;return any(equal(e,uvec3(0x7f800000u)))?vec3(0.):c;}\n';
const shrink = pass(
  `${OK}uniform sampler2D t;uniform vec2 px;uniform float th;
void main(){vec3 c=ok(texture2D(t,vUv).rgb)*4.;vec2 h=px;
c+=ok(texture2D(t,vUv+vec2(-h.x,-h.y)).rgb)+ok(texture2D(t,vUv+vec2(h.x,-h.y)).rgb)+ok(texture2D(t,vUv+vec2(-h.x,h.y)).rgb)+ok(texture2D(t,vUv+h).rgb);c/=8.;
if(th>0.){c=min(c,vec3(16.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.4,l);}
gl_FragColor=vec4(c,1.);}`,
  { t: tex(), px: vec2(), th: { value: 0 } },
);
const grow = pass(
  `uniform sampler2D t;uniform vec2 px;uniform vec3 k;
void main(){vec2 h=px;vec3 c=texture2D(t,vUv).rgb*4.;
c+=2.*(texture2D(t,vUv+vec2(h.x,0.)).rgb+texture2D(t,vUv-vec2(h.x,0.)).rgb+texture2D(t,vUv+vec2(0.,h.y)).rgb+texture2D(t,vUv-vec2(0.,h.y)).rgb);
c+=texture2D(t,vUv+h).rgb+texture2D(t,vUv-h).rgb+texture2D(t,vUv+vec2(h.x,-h.y)).rgb+texture2D(t,vUv+vec2(-h.x,h.y)).rgb;
gl_FragColor=vec4(c/16.*k,1.);}`,
  { t: tex(), px: vec2(), k: { value: new THREE.Color() } },
  { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true },
);
// each wider ring of glow is a little warmer and still strong, which gives lanterns a large soft halo
const RING = [1, 1, 1, [0.82, 0.82, 0.86], [0.88, 0.84, 0.82], [0.92, 0.84, 0.76], [0.9, 0.78, 0.68], [0.8, 0.66, 0.56]];

let sizes = [];
export const bloomPasses = () => [shrink, grow];
export function sizeBloom(w, h, on) {
  sizes.forEach(t => t.dispose());
  sizes = [];
  for (let i = 0; on && i < SIZES; i++) {
    w = Math.max(2, w >> 1);
    h = Math.max(2, h >> 1);
    sizes.push(new THREE.WebGLRenderTarget(w, h, HALF_FLOAT));
  }
}
/** Gives back the glow and two blurred versions of the picture. */
export function drawBloom(picture) {
  let from = picture;
  sizes.forEach((to, i) => {
    shrink.uniforms.t.value = from.texture;
    shrink.uniforms.px.value.set(1 / from.width, 1 / from.height);
    shrink.uniforms.th.value = i === FIRST ? THRESHOLD : 0;
    blit(shrink, to);
    from = to;
  });
  for (let i = sizes.length - 1; i > FIRST; i--) {
    grow.uniforms.t.value = sizes[i].texture;
    grow.uniforms.px.value.set(1 / sizes[i].width, 1 / sizes[i].height);
    grow.uniforms.k.value.setRGB(...RING[i]);
    blit(grow, sizes[i - 1]);
  }
  return { glow: sizes[FIRST].texture, near: sizes[0].texture, far: sizes[1].texture };
}
