// Volumetric fog: walks along every line of sight through the layer of mist above the ground. The sun or moon lights it
// where nothing stands in the way, which draws shafts of light, and every lantern and spell glows in it.
import * as THREE from 'three';
import { U, LAMPS, camera, sun } from './core.js';
import { pass, blit, tex, vec2, HALF_FLOAT, DEPTH, depthUniforms } from './fullscreen.js';

/** Set by the time of day. thick: how dense, air: colour of the mist, beam: colour and strength of the light in it. */
export const MIST = {
  thick: { value: 0.03 },
  air: { value: new THREE.Color(0.5, 0.6, 0.7) },
  beam: { value: new THREE.Color(1, 1, 1) },
  sunD: { value: new THREE.Vector3(0, 1, 0) },
};

const marcher = steps =>
  pass(
    `${DEPTH}
precision highp sampler2DShadow;
uniform sampler2DShadow shade;uniform mat4 shadeM,eyeM;uniform sampler2D uNoise;uniform vec3 eye,air,beam,sunD,uHero;uniform float thick,uTime,uEdge;
uniform vec4 uLamp[${LAMPS}];uniform vec3 uLampC[${LAMPS}];
const float TOP=5.2,LONGEST=70.;
float bayer(vec2 p){ivec2 i=ivec2(mod(p,4.));int v[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);return (float(v[i.x+i.y*4])+.5)/16.;}
// banks of mist that drift, thin out upwards and leave the hero in view
float density(vec3 p){float low=texture2D(uNoise,p.xz*.021+vec2(uTime*.006,p.y*.03)).r,fine=texture2D(uNoise,p.xz*.073-vec2(uTime*.011,p.y*.09-uTime*.004)).g;
float bank=smoothstep(.30,.85,low*.68+fine*.42);return thick*(.25+1.75*bank)*exp(-max(p.y,0.)*.52)*mix(.35,1.,smoothstep(2.,8.,distance(p.xz,uHero.xz)))*(1.+1.2*smoothstep(uEdge-3.,uEdge+7.,length(p.xz)));}
void main(){
  vec3 ray=mat3(eyeM)*vec3((vUv*2.-1.)*pj,-1.);float len=length(ray),t0=0.,t1=min(vz(vUv),LONGEST);
  float cross=(TOP-eye.y)/ray.y;
  if(eye.y>TOP)t0=ray.y<0.?cross:t1;else if(ray.y>0.)t1=min(t1,cross);
  if(t1<=t0){gl_FragColor=vec4(0.,0.,0.,1.);return;}
  float toSun=max(dot(ray/len,sunD),0.),phase=.55+1.9*pow(toSun,5.),jitter=bayer(gl_FragCoord.xy),before=0.;
  float bend=eye.y>TOP?1.:1.7; // close by matters most when standing in the mist
  vec3 light=vec3(0.);float clear=1.;
  for(int i=0;i<${steps};i++){
    float at=pow((float(i)+jitter)/${steps}.,bend),next=pow((float(i)+1.)/${steps}.,bend),step=(t1-t0)*(next-before);before=next;
    vec3 p=eye+ray*(t0+(t1-t0)*at);
    float sigma=density(p);
    vec3 s=(shadeM*vec4(p,1.)).xyz;
    float lit=any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.)))?1.:texture(shade,s);
    vec3 glow=air+beam*phase*lit;vec3 lamp=vec3(0.);
    for(int k=0;k<${LAMPS};k++){vec3 q=uLamp[k].xyz-p;float dd=dot(q,q),r=uLamp[k].w;lamp+=uLampC[k]*pow(max(0.,1.-dd/(r*r+.01)),2.)/(.55+dd);}
    float loss=exp(-sigma*step*len);
    light+=clear*(glow*(1.-loss)+lamp*(sigma+.006)*step*len);
    clear*=loss;
  }
  gl_FragColor=vec4(light,clear);
}`,
    {
      ...depthUniforms(),
      ...MIST,
      shade: tex(),
      shadeM: { value: sun.shadow.matrix },
      eyeM: { value: camera.matrixWorld },
      eye: { value: camera.position },
      uNoise: U.uNoise,
      uTime: U.uTime,
      uHero: U.uHero,
      uEdge: U.uEdge,
      uLamp: U.uLamp,
      uLampC: U.uLampC,
    },
  );
// every 4 by 4 block holds one full set of samples, so this blur removes the pattern completely
const smooth = pass(
  `uniform sampler2D t;uniform vec2 px;
void main(){vec4 s=vec4(0.);for(int y=0;y<4;y++)for(int x=0;x<4;x++)s+=texture2D(t,vUv+(vec2(x,y)-1.5)*px);gl_FragColor=s/16.;}`,
  { t: tex(), px: vec2() },
);

let march = null;
let raw = null;
let soft = null;

/** steps: samples along each line of sight; 0 turns the fog off. */
export function sizeFog(w, h, steps) {
  [march, raw, soft].forEach(x => x?.dispose());
  march = raw = soft = null;
  if (!steps) return;
  march = marcher(steps);
  raw = new THREE.WebGLRenderTarget(Math.max(2, w >> 1), Math.max(2, h >> 1), HALF_FLOAT);
  soft = raw.clone();
}

export const fogPasses = () => (march ? [march, smooth] : []);

/** Gives back a texture: colour to add, and in alpha how much of the world still shows. */
export function drawFog(view) {
  if (!march || !sun.shadow.map) return null;
  view(march);
  march.uniforms.shade.value = sun.shadow.map.depthTexture;
  blit(march, raw);
  smooth.uniforms.t.value = raw.texture;
  smooth.uniforms.px.value.set(1 / raw.width, 1 / raw.height);
  blit(smooth, soft);
  return soft.texture;
}
