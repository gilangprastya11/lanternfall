// Surface textures: wood grain, chipped stone, woven cloth and so on. The graphics card paints them once when the
// game starts, so there is nothing to download. Every material is one layer of a single texture.
// A pixel holds the slope of the surface (red, green), how light it is (blue) and how rough it is (alpha).
import * as THREE from 'three';
import { U, renderer } from './core.js';
import { pass, blit, buildAhead } from './fullscreen.js';

const SIZE = 512;

const TOOLS = `
float hash(vec2 c){vec3 q=fract(vec3(c.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p,vec2 per){vec2 i=floor(p),f=p-i;f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=mod(i,per),b=mod(i+1.,per);
return mix(mix(hash(a),hash(vec2(b.x,a.y)),f.x),mix(hash(vec2(a.x,b.y)),hash(b),f.x),f.y);}
float fb(vec2 p,vec2 per){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p*per+float(i)*17.,per);per*=2.;a*=.5;}return s/.96875;}
vec3 cell(vec2 p,float per){p*=per;vec2 i=floor(p),f=p-i;float d1=9.,d2=9.,id=0.;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),c=mod(i+g,per);float d=length(g+vec2(hash(c+7.),hash(c+31.))*.86+.07-f);
if(d<d1){d2=d1;d1=d;id=hash(c+3.);}else if(d<d2)d2=d;}return vec3(d1,d2-d1,id);}
float line(float v,float w){return smoothstep(w,0.,abs(v-.5));}
`;
// each gives back height, lightness and roughness for a point p in the tile; .5 is neutral for the last two
const PAINT = {
  plain: 'float n=fb(p,vec2(8.));return vec3(n*.12,.5+(n-.5)*.10,.5);',
  wood: `float warp=fb(p,vec2(2.,4.));float w=fb(p+vec2(0.,warp*.06),vec2(2.,18.));float fine=vn(p*vec2(6.,120.),vec2(6.,120.));
vec3 k=cell(p*1.,3.);float knot=smoothstep(.16,.02,k.x)*step(.72,k.z);float crack=line(vn(p*vec2(3.,26.)+warp,vec2(3.,26.)),.05)*smoothstep(.45,.7,fb(p+.3,vec2(4.,8.)));
return vec3(w*.7+fine*.22-crack*.9-knot*.3,.5+(w-.5)*.5+(fine-.5)*.14-crack*.24-knot*.18,.5+(fine-.5)*.3+crack*.3);`,
  bark: `float warp=fb(p,vec2(4.));float r=vn(p*vec2(5.,18.)+vec2(warp*3.,0.),vec2(5.,18.));float ridge=1.-abs(r*2.-1.);float n=fb(p,vec2(12.,24.));
return vec3(ridge*1.5+n*.5,.30+ridge*.3+(n-.5)*.3,.7);`,
  stone: `float n=fb(p,vec2(4.)),m=fb(p+.4,vec2(18.));vec3 c=cell(p+(n-.5)*.10,3.);float crack=smoothstep(.05,.0,c.y)*smoothstep(.42,.6,m);
vec3 q=cell(p,17.);float pit=smoothstep(.30,.08,q.x)*step(.62,q.z);
return vec3(n*1.1+m*.6-crack*.8-pit*.5,.5+(n-.5)*.42+(m-.5)*.24-crack*.26-pit*.13,.5+(m-.5)*.5);`,
  plaster: `float n=fb(p,vec2(3.)),m=fb(p,vec2(6.,14.));vec3 c=cell(p+(n-.5)*.16,2.);float crack=smoothstep(.014,.0,c.y)*smoothstep(.5,.62,fb(p+.7,vec2(3.)));
return vec3(n*.5+m*.7-crack*.9,.5+(n-.5)*.26+(m-.5)*.12-crack*.22,.55+(m-.5)*.2);`,
  metal: `float n=fb(p,vec2(5.)),a=vn(p*vec2(5.,170.),vec2(5.,170.)),b=vn(p*vec2(150.,4.),vec2(150.,4.));
float s=smoothstep(.86,.99,a)*smoothstep(.45,.6,fb(p+.2,vec2(7.)))+smoothstep(.9,1.,b)*smoothstep(.5,.65,fb(p+.6,vec2(6.)));vec3 c=cell(p,6.);float dent=smoothstep(.22,.0,c.x)*step(.80,c.z);
return vec3(n*.22-s*.4-dent*.25,.5+(n-.5)*.12+s*.10-dent*.03,.44+(n-.5)*.5+s*.3);`,
  cloth: `float N=26.;vec2 q=p*N*6.2831853;float over=sin(q.x)*sin(q.y);float t=.5+.5*mix(cos(q.x*2.),cos(q.y*2.),step(0.,over));float n=fb(p,vec2(3.)),m=vn(p*52.,vec2(52.));
return vec3(t*.34+n*1.1,.5+(t-.5)*.16+(n-.5)*.22+(m-.5)*.10,.66);`,
  leather: `vec3 c=cell(p,24.),e=cell(p+.3,5.);float n=fb(p,vec2(4.));float grain=smoothstep(0.,.35,c.y);float fold=smoothstep(.06,0.,e.y)*smoothstep(.45,.6,n);
return vec3(grain*.34+n*.6-fold*.5,.5+(grain-.7)*.14+(n-.5)*.36-fold*.12,.5+(.5-grain)*.2+(n-.5)*.4);`,
  skin: `float n=fb(p,vec2(3.)),m=fb(p,vec2(28.));return vec3(n*.5+m*.14,.5+(n-.5)*.16+(m-.5)*.07,.5+(m-.5)*.25);`,
  shingle: `float n=fb(p,vec2(3.,5.)),g=fb(p+.5,vec2(3.,30.)),m=fb(p,vec2(26.));vec3 c=cell(p,9.);float chip=smoothstep(.22,.05,c.x)*step(.78,c.z);
return vec3(g*.6+m*.3+n*.3-chip*.5,.5+(n-.5)*.4+(g-.5)*.26-chip*.14,.5+(m-.5)*.4);`,
  leaf: `float v=abs(p.y-.5),n=fb(p,vec2(6.));float mid=smoothstep(.035,.0,v),rib=smoothstep(.14,.0,abs(fract(p.x*7.-v*5.)-.5));
return vec3(n*.3+mid*.5+rib*.2,.5+(n-.5)*.24+mid*.13+rib*.05,.5+(n-.5)*.3);`,
  hair: `float w=fb(p,vec2(2.,6.));float a=vn(p*vec2(3.,64.)+vec2(w*2.,0.),vec2(3.,64.)),b=fb(p+vec2(w*.05,0.),vec2(2.,22.));return vec3(a*.3+b*.5,.5+(b-.5)*.22+(a-.5)*.13,.5+(a-.5)*.2);`,
  earth: `float n=fb(p,vec2(4.)),m=fb(p+.4,vec2(22.));vec3 c=cell(p,13.);float st=smoothstep(.36,.18,c.x)*step(.70,c.z);
return vec3(n*.8+m*.7+st*.7,.46+(n-.5)*.36+(m-.5)*.30+st*(.08+.16*(c.z-.7)),.6+(m-.5)*.3-st*.15);`,
  gravel: `vec3 a=cell(p,15.),b=cell(p+.37,34.);float n=fb(p,vec2(4.));float s=smoothstep(.02,.26,a.y),t=smoothstep(.02,.22,b.y);
return vec3(s*.85+t*.25*(1.-s)+n*.3,.34+s*(.10+.18*a.z)+t*.05+(n-.5)*.26,.62-s*.12);`,
  turf: `float n=fb(p,vec2(5.)),m=vn(p*vec2(70.,60.),vec2(70.,60.)),k=fb(p+.6,vec2(26.));return vec3(n*.7+k*.9+m*.3,.5+(n-.5)*.4+(k-.5)*.5+(m-.5)*.12,.6);`,
  // scales in rows, each one lying over the next and pointing to the tail
  scale: `vec2 q=vec2(p.x,1.-p.y)*8.;float r0=floor(q.y),lift=0.,edge=0.,id=0.;
for(int k=1;k>=0;k--){float r=r0-float(k),x=q.x+.5*mod(r,2.),dy=q.y-r;vec2 c=vec2((fract(x)-.5)*2.,dy/1.45);float d=length(c);
if(d<1.||k==0){lift=.35+dy*.45;edge=smoothstep(.72,1.,d);id=hash(vec2(mod(floor(x),8.),mod(r,8.))+5.);break;}}
float n=fb(p,vec2(24.));return vec3(lift-edge*.55+n*.12,.52+(id-.5)*.16+lift*.10-edge*.26+(n-.5)*.10,.46+edge*.3+(n-.5)*.2);`,
  bone: `float n=fb(p,vec2(4.)),g=fb(p,vec2(3.,26.));float crack=line(vn(p*vec2(2.,9.)+n,vec2(2.,9.)),.018)*smoothstep(.45,.6,n);
return vec3(n*.5+g*.3-crack*.6,.5+(n-.5)*.26+(g-.5)*.14-crack*.22,.5+(g-.5)*.2);`,
};
/** How strongly the surface is raised, and how many metres one tile covers. */
const LOOK = {
  plain: [0.01, 1],
  wood: [0.011, 1.1],
  bark: [0.03, 0.9],
  stone: [0.02, 1.4],
  plaster: [0.012, 2.4],
  metal: [0.008, 0.8],
  cloth: [0.012, 0.7],
  leather: [0.012, 0.55],
  skin: [0.007, 0.7],
  shingle: [0.018, 0.9],
  leaf: [0.012, 0.45],
  hair: [0.012, 0.8],
  earth: [0.03, 2.6],
  gravel: [0.03, 1.9],
  turf: [0.028, 1.7],
  scale: [0.03, 1.5],
  bone: [0.012, 0.8],
};
const NAMES = Object.keys(PAINT);
export const layerOf = name => NAMES.indexOf(name);
export const tileOf = name => LOOK[name][1];

const painter = name =>
  pass(
    `${TOOLS}
vec3 look(vec2 p){${PAINT[name]}}
void main(){vec2 e=vec2(1./${SIZE}.,0.);vec3 c=look(vUv);
vec2 s=vec2(look(vUv+e).x-look(vUv-e).x,look(vUv+e.yx).x-look(vUv-e.yx).x)*${((LOOK[name][0] * SIZE) / 2).toFixed(4)};
vec3 n=normalize(vec3(-s,1.));gl_FragColor=vec4(n.xy*.5+.5,clamp(c.y,0.,1.),clamp(c.z,0.,1.));}`,
    {},
  );

// the painters are built in the background while the village is put together
const painters = NAMES.map(painter);
const target = new THREE.WebGLArrayRenderTarget(SIZE, SIZE, NAMES.length, { depthBuffer: false });
const layers = target.texture;
layers.wrapS = layers.wrapT = THREE.RepeatWrapping;
layers.minFilter = THREE.LinearMipmapLinearFilter;
layers.magFilter = THREE.LinearFilter;
layers.anisotropy = 8;
layers.generateMipmaps = true;
layers.mipmapsAutoUpdate = false;
U.uSurf.value = layers;
buildAhead(painters, target);

/** Paints every layer. Called once, before the first frame. */
export function paintSurfaces() {
  painters.forEach((m, layer) => {
    if (layer === NAMES.length - 1) layers.mipmapsAutoUpdate = true; // the small versions are made once, at the end
    blit(m, target, layer);
  });
  painters.forEach(m => m.dispose());
  renderer.setRenderTarget(null);
}

/* ---------- which surface a shape gets when its builder does not say ---------- */
const hsl = { h: 0, s: 0, l: 0 };
const probe = new THREE.Color();
/** Guesses from the colour. creature: skin, leather and cloth are likely; otherwise wood, stone and plaster. */
export function guessSurface(color, o, creature) {
  if (o.m) return o.m;
  if (o.em) return 'plain';
  if (o.metal >= 0.3) return 'metal';
  probe.set(color).getHSL(hsl, THREE.SRGBColorSpace);
  const { h, s, l } = hsl;
  const brown = h > 0.015 && h < 0.13;
  if (creature) {
    if (o.rough < 0.25) return 'plain';
    if (s < 0.5 && l > 0.72) return 'bone';
    if (brown && l > 0.62) return 'skin';
    if (brown && s > 0.2) return l < 0.45 ? 'leather' : 'skin';
    if (h > 0.5 && h < 0.62 && l > 0.45) return 'stone'; // the frozen hide of trolls
    if (s < 0.2) return l > 0.4 ? 'stone' : 'leather';
    return h > 0.18 && h < 0.42 ? 'skin' : 'cloth';
  }
  if (h > 0.18 && h < 0.42 && s > 0.2) return 'leaf';
  if (s < 0.24) return l < 0.3 ? 'metal' : l < 0.8 ? 'stone' : 'plaster';
  if (brown && l < 0.62) return 'wood';
  return 'plaster';
}
