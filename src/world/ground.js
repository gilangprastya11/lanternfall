// The ground: turf, earth and gravel blended by their own texture, with puddles that mirror the world.
import * as THREE from 'three';
import { scene, U, noMirror, layerOf, BUMP, TAME } from '../gfx.js';
import { heightAt, LAND, PUDDLES } from './terrain.js';

const CLOUDS = `#include <lights_fragment_end>
reflectedLight.directDiffuse*=1.-uCloud*smoothstep(.45,.75,texture2D(uNoise,vWP.xz*.011+uTime*vec2(.0035,.002)).r);`;

const HEAD = `#include <common>
varying vec3 vWP;uniform sampler2D uNoise;uniform highp sampler2DArray uSurf;uniform float uTime,uCloud,uEdge;
${LAND}${PUDDLES}${BUMP}${TAME}
vec4 lfTile(vec2 p,int layer){return texture(uSurf,vec3(p,float(layer)));}`;

const COLOR = `
vec2 p=vWP.xz;vec4 n1=texture2D(uNoise,p*.045),n2=texture2D(uNoise,p*.19),n3=texture2D(uNoise,p*.8);
vec4 turf=lfTile(p/1.7,${layerOf('turf')}),turf2=lfTile(mat2(.8,-.6,.6,.8)*p/4.3,${layerOf('turf')}),earth=lfTile(p/2.6,${layerOf('earth')}),grit=lfTile(p/1.9,${layerOf('gravel')});
vec3 grass=lfGrass(p)*(.62+.5*n2.g)*(.35+.75*turf.b+.6*turf2.b);
float bare=smoothstep(.40,.60,smoothstep(.62,.86,n1.g)+(earth.b-.5)*.9); // earth shows through where the grass is thin
vec3 soil=mix(vec3(.24,.17,.09),vec3(.36,.27,.15),n2.r)*(.25+1.5*earth.b);
vec3 stones=mix(vec3(.40,.31,.19),vec3(.58,.48,.33),n2.r)*(.2+1.75*grit.b);
float w=(n2.g-.5)*.55+(grit.b-.5)*.7;
float road=smoothstep(.35,.62,lfRoad(p)+w),rim=smoothstep(.10,.42,lfRoad(p)+w)*(1.-road);
vec3 c=mix(grass,soil,bare*.75);c=mix(c,soil,rim*.8);c=mix(c,stones,road);
vec2 slope=mix(mix(turf.rg+turf2.rg*.6-.3,earth.rg,max(bare*.75,rim)),grit.rg,road)*2.-1.;
float rough=mix(.95,.8,road)+(mix(turf.a,grit.a,road)-.5)*.3;
float r=length(p),plaza=lfPlaza(p);
c=mix(c,vec3(.27,.22,.155)*(.25+1.5*earth.b),plaza);slope=mix(slope,earth.rg*2.-1.,plaza);
c*=1.-.35*smoothstep(3.1,2.,r);
float shore=smoothstep(.2,.75,lfPond(p)+w*.7);c=mix(c,vec3(.21,.16,.09)*(.25+1.5*earth.b),shore);
float pool=lfPuddle(p,0.)*(1.-shore);
float damp=uWet*(.35+.65*smoothstep(0.,1.,lfPuddle(p,-.07)))*(.45+.55*max(road,max(plaza,bare)));
c*=mix(1.,.55,damp);rough=mix(rough,rough*.45,damp);
c=mix(c,c*.62,pool);rough=mix(rough,.05,pool);
diffuseColor.rgb=c;`;

const NORMAL = `
normal=lfBump(-vViewPosition,normal,p,slope*(1.-pool)*1.15);
vec2 rings=lfRings(p)*uRain;
vec2 waves=(vec2(texture2D(uNoise,p*.35+uTime*.03).g,texture2D(uNoise,p*.35+.5-uTime*.025).g)-.5)*.05;
vec3 still=normalize((viewMatrix*vec4(rings.x*.45+waves.x,1.,rings.y*.45+waves.y,0.)).xyz);normal=normalize(mix(normal,still,pool));`;

// seen from above, water mirrors only a little; the game shows more of it than nature would
const MIRROR = `${CLOUDS}
float facing=saturate(dot(normalize(vViewPosition),normal));float shine=mix(.5,1.,pow(1.-facing,4.))*pool+damp*.10*(1.-pool)*max(road,plaza);
vec3 mir=lfMirror(vWP,rings*.022+waves*.12+slope*.03*(1.-pool),mix(3.4,.5,pool))*uMirrorOn;
reflectedLight.indirectSpecular*=1.-pool*uMirrorOn;`;
const FINISH = `
outgoingLight=lfReflect(lfTame(outgoingLight),mir,shine*uMirrorOn);
outgoingLight*=mix(1.,.28,smoothstep(uEdge+1.,uEdge+9.,r));
#include <opaque_fragment>`;

export function ground() {
  const g = new THREE.PlaneGeometry(300, 300, 150, 150);
  g.rotateX(-Math.PI / 2);
  const at = g.attributes.position;
  for (let i = 0; i < at.count; i++) at.setY(i, heightAt(at.getX(i), at.getZ(i)));
  g.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', HEAD)
      .replace('#include <color_fragment>', COLOR)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(rough,.05,1.);')
      .replace('#include <normal_fragment_maps>', NORMAL)
      .replace('#include <lights_fragment_end>', MIRROR)
      .replace('#include <opaque_fragment>', FINISH);
  };
  const mesh = new THREE.Mesh(g, m);
  mesh.receiveShadow = true;
  scene.add(noMirror(mesh));
}
