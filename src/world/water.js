// The pond and the fountain. The pond mirrors the trees and houses around it.
import * as THREE from 'three';
import { scene, U, noMirror } from '../gfx.js';
import { LAND, PUDDLES } from './terrain.js';

const COLOR = `
vec2 p=vLP.xz;float q=length(p)/uR;vec2 w1=p*.09+uTime*vec2(.012,.008),w2=p*.13-uTime*vec2(.009,.014);
float n=texture2D(uNoise,w1).r*.5+texture2D(uNoise,w2).g*.5;
vec2 wb=(vec2(texture2D(uNoise,w2*1.3).r,texture2D(uNoise,w1*1.7).r)-.5)*.10;
float ca=1.-smoothstep(.0,.16,texture2D(uNoise,p*.075+wb+uTime*.004).b);
float ca2=1.-smoothstep(.0,.12,texture2D(uNoise,p*.11-wb-uTime*.005).b);
vec3 c=mix(vec3(.012,.10,.17),vec3(.05,.36,.42),smoothstep(.15,1.,q+(n-.5)*.35)); // deep in the middle
c+=(vec3(.10,.30,.32)*ca*(.35+.65*q)+vec3(.05,.14,.16)*ca2)*.7;
float rim=q+(texture2D(uNoise,p*.21+uTime*.02).g-.5)*.12;
float foam=smoothstep(.93,.97,rim)+smoothstep(.015,.0,abs(rim-.86-.02*sin(uTime*1.1)))*.7;
float rp=sin(length(p)*9.-uTime*5.)*uJet;foam+=smoothstep(.86,1.,rp)*(1.-q)*.7;foam=clamp(foam,0.,1.)*.85;
c=mix(c,vec3(.80,.90,.92),foam);
diffuseColor.rgb=c;diffuseColor.a=.95;`;
const NORMAL = `
float e=.012;vec2 a=w1*2.,b2=w2*3.,rings=lfRings(vWP.xz)*uRain;
float h0=texture2D(uNoise,a).r+texture2D(uNoise,b2).g,hx=texture2D(uNoise,a+vec2(e,0.)).r+texture2D(uNoise,b2+vec2(e,0.)).g,hz=texture2D(uNoise,a+vec2(0.,e)).r+texture2D(uNoise,b2+vec2(0.,e)).g;
vec2 sl=vec2(h0-hx,h0-hz)*.9+rings*.5;normal=normalize(normal+(viewMatrix*vec4(sl.x,0.,sl.y,0.)).xyz);`;
const FINISH = `
float on=uMirrorOn*uLow,facing=saturate(dot(normalize(vViewPosition),normal));
outgoingLight=lfReflect(outgoingLight,lfMirror(vWP,sl*.07,.4),on*(1.-foam)*mix(.44,1.,pow(1.-facing,4.)));
#include <opaque_fragment>`;

/** r: radius, jet: rings from falling water. Water higher up than the ground does not mirror. */
export function water(x, y, z, r, jet) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.08, metalness: 0, transparent: true });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U, { uR: { value: r }, uJet: { value: jet ? 1 : 0 }, uLow: { value: y < 0.2 ? 1 : 0 } });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLP,vWP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLP=position;vWP=(modelMatrix*vec4(position,1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>\nvarying vec3 vLP,vWP;uniform sampler2D uNoise;uniform float uTime,uR,uJet,uNight,uLow;${LAND}${PUDDLES}`,
      )
      .replace('#include <color_fragment>', COLOR)
      .replace('#include <normal_fragment_maps>', NORMAL)
      .replace('#include <opaque_fragment>', FINISH);
  };
  m.customProgramCacheKey = () => 'water';
  const g = new THREE.CircleGeometry(r, 64);
  g.rotateX(-Math.PI / 2);
  const w = new THREE.Mesh(g, m);
  w.position.set(x, y, z);
  w.receiveShadow = true;
  scene.add(noMirror(w));
  return w;
}
