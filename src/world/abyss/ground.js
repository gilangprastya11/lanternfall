// The ground of the demon realm: black rock with glowing cracks, and lakes of lava beyond the edge of the field.
import * as THREE from 'three';
import { scene, U, noMirror, layerOf, BUMP, TAME } from '../../gfx.js';

const FLAT = 58; // level this far out, a little further than the field grows

export function heightHere(x, z) {
  const r = Math.hypot(x, z);
  if (r <= FLAT) return 0;
  const far = Math.min(1, (r - FLAT) / 14);
  return ((Math.sin(x * 0.17) + Math.cos(z * 0.21)) * 1.1 + Math.sin(x * 0.07 + z * 0.05) * 1.6) * far - far * 1.2;
}

const HEAD = `#include <common>
varying vec3 vWP;uniform sampler2D uNoise;uniform highp sampler2DArray uSurf;uniform float uTime,uCloud,uEdge;
${BUMP}${TAME}
vec4 lfTile(vec2 p,int layer){return texture(uSurf,vec3(p,float(layer)));}
vec3 lfHot=vec3(0.);`;

const COLOR = `
vec2 p=vWP.xz;float r=length(p);
vec4 n1=texture2D(uNoise,p*.021),n2=texture2D(uNoise,p*.11);
vec4 rock=lfTile(p/3.4,${layerOf('stone')}),rock2=lfTile(mat2(.8,-.6,.6,.8)*p/7.3,${layerOf('stone')}),dust=lfTile(p/2.3,${layerOf('earth')});
float ash=smoothstep(.45,.75,n1.g+(dust.b-.5)*.5);
vec3 c=mix(vec3(.105,.085,.105),vec3(.19,.145,.155),n2.r)*(.35+.7*rock.b+.6*rock2.b);
c=mix(c,vec3(.235,.19,.185)*(.3+1.4*dust.b),ash*.7);
vec2 slope=mix(rock.rg+rock2.rg*.6-.3,dust.rg,ash*.7)*2.-1.;
// cracks: thin inside the field, so warnings stay easy to read; wide outside
float out1=smoothstep(uEdge-2.,uEdge+10.,r);
float d=texture2D(uNoise,p*.034+(n2.rg-.5)*.03).b;
float where=smoothstep(.42,.72,texture2D(uNoise,p*.0093+.21).r);
float crack=(1.-smoothstep(.0,mix(.045,.11,out1),d))*max(where,out1);
float lake=smoothstep(.52,.6,texture2D(uNoise,p*.0071+.63).r+(n2.g-.5)*.05)*out1;
float beat=.72+.28*sin(uTime*1.1+n1.r*22.);
c*=1.-.75*smoothstep(.0,.16,.16-d)*max(where,out1);
float skin=texture2D(uNoise,p*.05+uTime*vec2(.006,.004)).g;
lfHot=vec3(2.6,.62,.09)*crack*beat*mix(.55,1.1,out1)+mix(vec3(.5,.07,.01),vec3(3.2,1.05,.16),smoothstep(.45,.8,skin))*lake;
c=mix(c,vec3(.03,.01,.01),lake);
float rough=mix(.72,.95,ash)+(rock.a-.5)*.3;
diffuseColor.rgb=c;`;

const FINISH = `
outgoingLight=lfTame(outgoingLight)*mix(1.,.45,smoothstep(uEdge+1.,uEdge+9.,r))+lfHot;
#include <opaque_fragment>`;

export function abyssGround() {
  const g = new THREE.PlaneGeometry(300, 300, 120, 120);
  g.rotateX(-Math.PI / 2);
  const at = g.attributes.position;
  for (let i = 0; i < at.count; i++) at.setY(i, heightHere(at.getX(i), at.getZ(i)));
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
      .replace('#include <normal_fragment_maps>', 'normal=lfBump(-vViewPosition,normal,p,slope*(1.-lake)*1.3);')
      .replace('#include <opaque_fragment>', FINISH);
  };
  m.customProgramCacheKey = () => 'abyss';
  const mesh = new THREE.Mesh(g, m);
  mesh.receiveShadow = true;
  scene.add(noMirror(mesh));
}
