// Soft contact shadows in corners and under things.
import * as THREE from 'three';
import { pass, blit, tex, vec2, HALF_FLOAT, DEPTH, depthUniforms } from './fullscreen.js';

const find = pass(
  `${DEPTH}uniform vec2 px;
void main(){vec3 p=vp(vUv);if(p.z>120.){gl_FragColor=vec4(1.,p.z,0.,1.);return;}
vec3 a=vp(vUv+vec2(px.x,0.))-p,b=p-vp(vUv-vec2(px.x,0.)),c=vp(vUv+vec2(0.,px.y))-p,e=p-vp(vUv-vec2(0.,px.y));
vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));if(n.z>0.)n=-n;
float r=.75/(p.z*pj.y*2.),ang=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,o=0.;
for(int i=0;i<12;i++){float f=(float(i)+.5)/12.;ang+=2.4;vec2 u=vUv+vec2(cos(ang)*pj.y/pj.x,sin(ang))*r*sqrt(f);
vec3 v=vp(u)-p;float dd=dot(v,v);o+=max(0.,dot(v,n)-.03)/(dd+.06)*step(dd,1.6);}
gl_FragColor=vec4(clamp(1.-o*.115,0.,1.),p.z,0.,1.);}`,
  { ...depthUniforms(), px: vec2() },
);
const smooth = pass(
  `uniform sampler2D t;uniform vec2 px;
void main(){vec2 c=texture2D(t,vUv).rg;float s=0.,w=0.;
for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=texture2D(t,vUv+(vec2(x,y)-.5)*px).rg;float k=1./(1.+8.*abs(q.g-c.g));s+=q.r*k;w+=k;}
gl_FragColor=vec4(s/w,c.g,0.,1.);}`,
  { t: tex(), px: vec2() },
);
let raw = null;
let soft = null;
let size = [1, 1];

export const aoPasses = () => [find, smooth];
export function sizeAo(w, h, on) {
  [raw, soft].forEach(x => x?.dispose());
  raw = soft = null;
  size = [w, h];
  if (!on) return;
  raw = new THREE.WebGLRenderTarget(Math.max(2, w >> 1), Math.max(2, h >> 1), HALF_FLOAT);
  soft = raw.clone();
}
export function drawAo(view) {
  if (!raw) return null;
  view(find);
  find.uniforms.px.value.set(1 / size[0], 1 / size[1]);
  blit(find, raw);
  smooth.uniforms.t.value = raw.texture;
  smooth.uniforms.px.value.set(1 / raw.width, 1 / raw.height);
  blit(smooth, soft);
  return soft.texture;
}
