// Drawing one triangle over the whole screen: the base of every effect that works on the finished picture.
import * as THREE from 'three';
import { renderer } from './core.js';

const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const fsScene = new THREE.Scene();
const tri = new THREE.BufferGeometry();
tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const quad = new THREE.Mesh(tri);
quad.frustumCulled = false;
fsScene.add(quad);

const VERTEX = 'varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
export const pass = (fragment, uniforms, options = {}) =>
  new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERTEX,
    fragmentShader: 'varying vec2 vUv;\n' + fragment,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    ...options,
  });

/** Draws a pass into a target; null is the screen. */
export function blit(material, target, layer = 0) {
  quad.material = material;
  renderer.setRenderTarget(target, layer);
  renderer.render(fsScene, fsCam);
}
/**
 * Hands passes to the graphics driver before they are needed. It builds everything it was given side by side, which is far
 * quicker than one after the other when each is first drawn. target: where they will draw to, because that is built in.
 */
export function buildAhead(materials, target) {
  const group = new THREE.Group();
  group.add(...materials.map(m => new THREE.Mesh(tri, m)));
  renderer.setRenderTarget(target);
  renderer.compile(group, fsCam);
  renderer.setRenderTarget(null);
}
export const vec2 = () => ({ value: new THREE.Vector2() });
export const tex = () => ({ value: null });

export const HALF_FLOAT = { type: THREE.HalfFloatType, depthBuffer: false };

// distance from the camera and position in front of it, read back from the depth texture
export const DEPTH = `uniform sampler2D d;uniform vec2 nf;uniform vec2 pj;
float vz(vec2 u){float z=texture2D(d,u).r;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}
vec3 vp(vec2 u){float z=vz(u);return vec3((u*2.-1.)*pj*z,z);}
`;
export const depthUniforms = () => ({ d: tex(), nf: vec2(), pj: vec2() });
