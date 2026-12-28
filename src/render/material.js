// The material of every solid thing. It adds to the standard one: surface textures, wet surfaces with puddles, leaves that
// sway, walls that open up in front of the hero, and creatures that flash and burn away.
// Per corner: aFx = (glow, sway, metal, roughness), where a glow below 0 only shines at night; aUv = (u, v, surface).
import * as THREE from 'three';
import { U } from './core.js';
import './surfaces.js';
import { LAND, PUDDLES } from '../world/terrain.js';

const VERTEX_HEAD = `#include <common>
attribute vec4 aFx;attribute vec3 aUv;varying vec4 vFx;varying vec3 vSf;varying vec3 vWP;varying vec3 vLP;uniform float uTime;`;
const VERTEX = `#include <begin_vertex>
vFx=aFx;vLP=position;vSf=aUv;
mat4 lfM=modelMatrix;
#ifdef USE_INSTANCING
lfM=modelMatrix*instanceMatrix;
vSf.xy+=fract(instanceMatrix[3].xz*vec2(.371,.713)); // copies of one model do not share the same stains
#endif
vWP=(lfM*vec4(transformed,1.)).xyz;
#ifdef LF_SWAY
float lfA=aFx.y;
transformed.x+=(sin(uTime*1.25+vWP.x*.33+vWP.z*.21)*.09+sin(uTime*3.1+vWP.x*1.9+vWP.y*2.)*.022)*lfA;
transformed.z+=(cos(uTime*1.05+vWP.z*.37)*.06+sin(uTime*3.7+vWP.z*2.1)*.02)*lfA;
#endif`;

/** Turns the slope stored in a texture into a normal, without needing tangents on the model. */
export const BUMP = `
vec3 lfBump(vec3 eye,vec3 n,vec2 uv,vec2 slope){vec3 q0=dFdx(eye),q1=dFdy(eye);vec2 s0=dFdx(uv),s1=dFdy(uv);
vec3 a=cross(q1,n),b=cross(n,q0);vec3 t=a*s0.x+b*s1.x,u=a*s0.y+b*s1.y;float det=max(dot(t,t),dot(u,u));
return det==0.?n:normalize(n+(t*slope.x+u*slope.y)*inversesqrt(det));}
`;
/** Keeps lit surfaces below the point where bloom begins, so that only real light sources glow. */
export const TAME = `
vec3 lfTame(vec3 c){float l=max(c.r,max(c.g,c.b));return l>.8?c*(.8+(l-.8)/(1.+2.4*(l-.8)))/l:c;}
`;
const FRAGMENT_HEAD = `#include <common>
varying vec4 vFx;varying vec3 vSf;varying vec3 vWP;varying vec3 vLP;
uniform sampler2D uNoise;uniform highp sampler2DArray uSurf;uniform float uTime,uNight,uCloud,uEdge;uniform vec4 uFocus;uniform vec3 uRim;
#ifdef LF_CHAR
uniform float uFlash,uDis,uGhost;uniform vec3 uGlowC,uTint;
#endif
float bayer4(vec2 p){ivec2 i=ivec2(mod(p,4.));int k=i.x+i.y*4;float v[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);return (v[k]+.5)/16.;}
${LAND}${PUDDLES}${BUMP}${TAME}`;

// things between the camera and the hero open up; beaten creatures burn away; ghosts are see-through towards the ground
const HOLES = `#include <clipping_planes_fragment>
#ifdef LF_FADE
if(uFocus.z>0.&&vViewPosition.z<uFocus.w-1.2){
  float q=smoothstep(uFocus.z,uFocus.z*.55,distance(gl_FragCoord.xy,uFocus.xy));
  if(q*.8>bayer4(gl_FragCoord.xy))discard;
}
#endif
float lfEdge=0.;
#ifdef LF_CHAR
if(uGhost>0.&&uGhost*(1.-.55*smoothstep(.3,1.9,vLP.y))>bayer4(gl_FragCoord.xy))discard;
if(uDis>0.){float n=texture2D(uNoise,vLP.xy*.55+vLP.z*.37).g;if(n<uDis)discard;lfEdge=smoothstep(uDis+.16,uDis,n);}
#endif`;
const COLOR = `#include <color_fragment>
#ifdef LF_CHAR
diffuseColor.rgb*=uTint;
#endif
vec4 lfS=texture(uSurf,vec3(vSf.xy,floor(vSf.z+.5)));
diffuseColor.rgb*=lfS.b*2.*(.93+.14*texture2D(uNoise,vWP.xz*.21+vWP.y*.17).g);`;
const NORMAL = `normal=lfBump(-vViewPosition,normal,vSf.xy,(lfS.rg*2.-1.)*faceDirection);
vec3 lfN=(vec4(normal,0.)*viewMatrix).xyz;vec3 lfMir=vec3(0.);float lfK=0.,lfShine=0.;
#ifdef LF_CHAR
float lfWet=uRain*.25*smoothstep(-.2,.8,lfN.y);
#else
float lfWet=uWet*smoothstep(.1,.8,lfN.y);
#endif
#if !defined(LF_CHAR)&&!defined(LF_SWAY)
if(vWP.y<.2&&lfN.y>.6){ // paving stones stand in the water
  lfK=lfPuddle(vWP.xz,.03+vWP.y*.35);
  vec2 r=lfRings(vWP.xz)*uRain;normal=normalize(mix(normal,(viewMatrix*vec4(r.x*.4,1.,r.y*.4,0.)).xyz,lfK));
  float f=mix(.48,1.,pow(1.-saturate(dot(normalize(vViewPosition),normal)),4.));
  float sheen=lfWet*.30*smoothstep(.75,1.,lfN.y);
  lfMir=lfMirror(vWP,r*.02+(lfN.xz)*.05*(1.-lfK),mix(3.2,.6,lfK));lfShine=mix(sheen,f,lfK)*uMirrorOn;
  lfWet=max(lfWet,lfK);
}
#endif
diffuseColor.rgb*=mix(1.,.58,lfWet*(1.-metalnessFactor));diffuseColor.rgb*=1.-.3*lfK;
roughnessFactor=mix(roughnessFactor,roughnessFactor*.38,lfWet);roughnessFactor=mix(roughnessFactor,.06,lfK);`;
const LIGHTS = `#include <lights_fragment_end>
float lfCl=1.-uCloud*smoothstep(.45,.75,texture2D(uNoise,vWP.xz*.011+uTime*vec2(.0035,.002)).r);
reflectedLight.directDiffuse*=lfCl;reflectedLight.directSpecular=min(reflectedLight.directSpecular*lfCl,vec3(1.5));
reflectedLight.indirectSpecular*=1.-lfK*uMirrorOn;
#ifdef LF_CHAR
reflectedLight.indirectSpecular*=1.-.45*uNight; // the sky that metal mirrors is a daytime one
#endif`;
const FINISH = `
vec3 lfGlow=totalEmissiveRadiance;outgoingLight=lfReflect(lfTame(outgoingLight-lfGlow),lfMir,lfShine)+lfGlow;
#ifdef LF_CHAR
vec3 lfFlat=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))); // rounded edges would each get their own outline
float lfF=pow(1.-saturate(abs(dot(normalize(vViewPosition),lfFlat))),3.6);
outgoingLight+=(uRim*.55+uGlowC*1.5)*lfF+uGlowC*.07;
outgoingLight=mix(outgoingLight,vec3(1.25,1.1,.95),uFlash);
outgoingLight+=vec3(4.,1.5,.35)*lfEdge;
#else
outgoingLight*=mix(1.,.3,smoothstep(uEdge+1.,uEdge+9.,length(vWP.xz)));
#endif
#include <opaque_fragment>`;

export function lit({ char = false, sway = false, fade = false, side = THREE.FrontSide } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, side });
  m.defines = { ...m.defines, ...(char && { LF_CHAR: 1 }), ...(sway && { LF_SWAY: 1 }), ...(fade && { LF_FADE: 1 }) };
  const own = char
    ? {
        uFlash: { value: 0 },
        uDis: { value: 0 },
        uGhost: { value: 0 },
        uGlowC: { value: new THREE.Color(0, 0, 0) },
        uTint: { value: new THREE.Color(1, 1, 1) },
      }
    : {};
  m.userData.u = own;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U, own);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', VERTEX_HEAD).replace('#include <begin_vertex>', VERTEX);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', FRAGMENT_HEAD)
      .replace('#include <clipping_planes_fragment>', HOLES)
      .replace('#include <color_fragment>', COLOR)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(vFx.w+(lfS.a-.5)*.7,.05,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vFx.z;')
      .replace('#include <normal_fragment_maps>', NORMAL)
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(vFx.x>=0.?vFx.x:-vFx.x*uNight)*1.4;`,
      )
      .replace('#include <lights_fragment_end>', LIGHTS)
      .replace('#include <opaque_fragment>', FINISH);
  };
  m.customProgramCacheKey = () => 'lf' + +char + +sway + +fade;
  return m;
}
export const MAT = {
  solid: lit({ fade: true }),
  foliage: lit({ sway: true, fade: true, side: THREE.DoubleSide }),
  prop: lit(),
};
