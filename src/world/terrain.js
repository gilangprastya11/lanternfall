// The shape of the land: height, roads, the square, the pond and the puddles. The same rules exist here twice, once for
// the game and once for the shaders, so both agree on where things are.
export const FLAT = 82; // the ground is level this far out, a little further than the field ever grows
export const RINGS = [18.3, 50.5]; // the two ring roads
export const ROADS = [0.35, 1.95, 3.6, 5.1]; // directions of the roads that lead out
export const ROAD_END = 80;
export const POND = [-15, -9];

export function heightAt(x, z) {
  const r = Math.hypot(x, z);
  if (r <= FLAT) return 0;
  const bumps = (Math.sin(x * 0.31) + Math.cos(z * 0.27)) * 0.45 * Math.min(1, (r - FLAT) / 8);
  return bumps + Math.pow(Math.max(0, r - FLAT - 10) / 40, 2) * 9;
}
/** True when a point is on a road, or closer than pad to one. */
export function onRoad(x, z, pad = 0) {
  const r = Math.hypot(x, z);
  if (RINGS.some(q => Math.abs(r - q) < 1.9 + pad)) return true;
  if (r >= ROAD_END + pad) return false;
  return ROADS.some(a => {
    const s = Math.sin(a);
    const c = Math.cos(a);
    return x * s + z * c > 0 && Math.abs(x * c - z * s) < 1.9 + pad;
  });
}

const rings = RINGS.map(q => `abs(r-${q.toFixed(1)})`).join(',');
const roads = ROADS.map(
  a => `{vec2 d=vec2(${Math.sin(a).toFixed(5)},${Math.cos(a).toFixed(5)});float t=dot(p,d);
m=max(m,(1.-smoothstep(1.35,1.9,abs(p.x*d.y-p.y*d.x)))*step(5.,t)*(1.-smoothstep(${ROAD_END - 4}.,${ROAD_END}.,t)));}`,
).join('\n');

export const LAND = `
float lfH(vec2 p){float r=length(p);return r>${FLAT}.?(sin(p.x*.31)+cos(p.y*.27))*.45*min(1.,(r-${FLAT}.)/8.)+pow(max(0.,r-${FLAT + 10}.)/40.,2.)*9.:0.;}
float lfRoad(vec2 p){float r=length(p);float m=1.-smoothstep(1.25,1.75,min(${rings}));
${roads}
return m;}
float lfPlaza(vec2 p){return 1.-smoothstep(6.7,6.95,length(p));}
float lfPond(vec2 p){return 1.-smoothstep(4.9,5.9,length(p-vec2(${POND[0]}.,${POND[1]}.)));}
vec3 lfGrass(vec2 p){float a=texture2D(uNoise,p*.013).r,b=texture2D(uNoise,p*.05+.3).g;
return mix(mix(vec3(.115,.245,.035),vec3(.235,.36,.055),a),vec3(.36,.40,.085),smoothstep(.55,.95,b)*.55);}
`;

// Puddles collect on roads and the square first. raise: how far above the ground this piece stands.
export const PUDDLES = `
uniform float uWet,uRain,uMirrorOn;uniform sampler2D uMirror;uniform mat4 uMirrorM;
float lfPuddle(vec2 p,float raise){float n=texture2D(uNoise,p*.043).r*.80+texture2D(uNoise,p*.09+.4).r*.20;
float r=length(p);float place=max(lfRoad(p),(1.-smoothstep(6.8,7.4,r))*smoothstep(2.3,3.,r))*.13;
float level=mix(.96,.62,uWet)-place+raise;return smoothstep(level,level+.075,n)*(1.-smoothstep(${FLAT - 2}.,${FLAT}.,r));}
// rings where drops hit the water: slope in x and z
vec2 lfRings(vec2 p){vec2 s=vec2(0.);for(int k=0;k<3;k++){vec2 q=p*(1.5+float(k)*.45)+float(k)*7.3,i=floor(q);vec2 h=fract(sin(vec2(dot(i,vec2(127.1,311.7)),dot(i,vec2(269.5,183.3))))*43758.5453);
float t=fract(uTime*(.9+h.x*.5)+h.y);if(fract(h.x*7.+h.y*3.)>uRain*1.1)continue;vec2 d=q-i-.5-(h-.5)*.4;float l=length(d);float w=l-t*.46;s+=d/(l+1e-3)*sin(w*62.)*smoothstep(.07,0.,abs(w))*(1.-t);}return s;}
// what the water at this point mirrors; bend: slope of the water, blur: 0 sharp
vec3 lfMirror(vec3 w,vec2 bend,float blur){vec4 q=uMirrorM*vec4(w.x,.04,w.z,1.);return textureLod(uMirror,q.xy/q.w+bend,blur).rgb;}
// lays the mirrored picture over a surface; lights come through stronger than the rest
vec3 lfReflect(vec3 c,vec3 mir,float shine){return mix(c,mir,shine)+mir*smoothstep(.55,1.6,max(mir.r,max(mir.g,mir.b)))*min(shine*1.6,.75);}
`;
