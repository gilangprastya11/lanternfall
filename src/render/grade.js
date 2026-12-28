// The last step: puts fog, glow and focus together and gives every time of day its own colours.
import * as THREE from 'three';
import { U } from './core.js';
import { pass, blit, tex, DEPTH, depthUniforms } from './fullscreen.js';
import { OK } from './bloom.js';

const color = (r, g, b) => ({ value: new THREE.Color(r, g, b) });
/** Set by the time of day (see data/moods.js); hurt and dof by the camera. */
export const GRADE = {
  exposure: { value: 1 },
  sat: { value: 1.1 },
  vib: { value: 0.2 }, // extra colour for dull parts only
  con: { value: 0.25 }, // contrast
  lift: color(0, 0, 0),
  gain: color(1, 1, 1),
  dark: color(1, 1, 1), // tint of the shadows
  light: color(1, 1, 1), // tint of the bright parts
  bloom: { value: 0.9 },
  vig: { value: 0.35 },
  hurt: { value: 0 },
  dof: { value: new THREE.Vector3(22, 9, 1) },
};
const finish = pass(
  `${DEPTH}${OK}uniform sampler2D t,b,h1,h2,ao,fog;uniform float exposure,sat,vib,con,bloom,vig,hurt,uTime,useAo,useFog;uniform vec3 lift,gain,dark,light,dof;
vec3 aces(vec3 x){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(B*x,0.,1.);}
float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
void main(){vec2 q=vUv-.5;float z=vz(vUv),v=dot(q,q);
vec3 c=texture2D(t,vUv).rgb;if(any(equal(floatBitsToUint(c)&0x7f800000u,uvec3(0x7f800000u))))c=ok(texture2D(h1,vUv).rgb);
vec3 blur=texture2D(h1,vUv).rgb;
c=max(c+clamp(c-blur,-.12,.12)*.35,0.); // brings out the surface textures
if(useAo>.5){float o=clamp(texture2D(ao,vUv).r,0.,1.);c*=mix(vec3(.16,.13,.24),vec3(1.),o);}
float co=max(smoothstep(dof.y*.55,dof.y*1.6,abs(z-dof.x)),smoothstep(.30,.56,abs(q.y))*.75)*dof.z;
c=mix(c,mix(blur,texture2D(h2,vUv).rgb,smoothstep(.4,1.,co)),smoothstep(0.,.45,co));
if(useFog>.5){vec4 f=texture2D(fog,vUv);c=c*f.a+f.rgb;}
c+=texture2D(b,vUv).rgb*bloom;
c*=exposure*gain;c=aces(c*1.45);
float l=luma(c);c*=mix(dark,light,smoothstep(.04,.75,l));
float most=max(c.r,max(c.g,c.b)),dull=1.-(most-min(c.r,min(c.g,c.b)))/max(most,1e-3);
c=mix(vec3(l),c,sat+vib*dull);c+=lift*(1.-l)*(1.-l);c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),con);
c*=1.-vig*smoothstep(.12,.62,v);c=mix(c,vec3(.75,.03,.02),hurt*smoothstep(.08,.5,v));
c=max(c,0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9898,78.233)))*43758.5453)-.5)*.014;
gl_FragColor=vec4(c,1.);}`,
  {
    ...depthUniforms(),
    ...GRADE,
    uTime: U.uTime,
    t: tex(),
    b: tex(),
    h1: tex(),
    h2: tex(),
    ao: tex(),
    fog: tex(),
    useAo: { value: 0 },
    useFog: { value: 0 },
  },
);
export const gradePasses = () => [finish];
export function drawGrade(view, { picture, bloom, ao, fog }) {
  view(finish);
  const u = finish.uniforms;
  u.t.value = picture.texture;
  u.b.value = bloom.glow;
  u.h1.value = bloom.near;
  u.h2.value = bloom.far;
  u.ao.value = ao;
  u.useAo.value = ao ? 1 : 0;
  u.fog.value = fog;
  u.useFog.value = fog ? 1 : 0;
  blit(finish, null);
}
