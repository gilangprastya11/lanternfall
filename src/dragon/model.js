// Puts the dragon together: one skin over many bones, so that neck, tail and wings bend without gaps.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Kit } from '../gfx.js';
import { glow } from '../fx.js';
import { CHAIN, LEGS, HEAD, JAW, WING_LEN, bodyWeight } from './bones.js';
import { body, head, jaw, LEG_SHAPES, COL } from './shape-body.js';
import { wing, restJoints } from './shape-wing.js';
import { newLegs } from './legs.js';
import { newPose } from './pose.js';

const LEG_BONES = ['upper', 'lower', 'foot'];
const wingBones = s => WING_LEN.map((_, i) => `wing${s}_${i}`);

// every bone with its place while the skin was made; legs and wings do not hang on other bones, they are placed each frame
const PLACES = [
  ...CHAIN,
  ...LEGS.flatMap(l => LEG_BONES.map(b => [l.name + b, null, new THREE.Vector3()])),
  ...[1, -1].flatMap(s => {
    const at = restJoints(s);
    return wingBones(s).map((n, i) => [n, null, at[i]]);
  }),
];
const INDEX = Object.fromEntries(PLACES.map(([name], i) => [name, i]));

/** Tells every corner of a shape which bones to follow. weights(i, x, y, z) gives a list of [bone, share]. */
function attach(g, weights) {
  const p = g.attributes.position;
  const ids = new Uint8Array(p.count * 4);
  const shares = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) {
    const list = weights(i, p.getX(i), p.getY(i), p.getZ(i)).filter(w => w[1] > 0);
    const sum = list.reduce((a, w) => a + w[1], 0);
    list.slice(0, 4).forEach(([bone, share], k) => {
      ids[i * 4 + k] = INDEX[bone];
      shares[i * 4 + k] = share / sum;
    });
  }
  g.setAttribute('skinIndex', new THREE.BufferAttribute(ids, 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(shares, 4));
  return g;
}

let skin = null; // the same for every dragon
export function dragonSkin() {
  if (skin) return skin;
  const parts = [];
  let seed = 40;
  const add = (build, weights) => {
    const K = new Kit(seed++, true);
    build(K);
    parts.push(attach(K.geo(), weights));
  };
  const only = bone => () => [[bone, 1]];
  const moved = (build, to) => K => {
    K.at(to.x, to.y, to.z);
    build(K);
  };
  add(body, (i, x, y, z) => bodyWeight(x, y, z));
  add(moved(head, HEAD), only('head'));
  add(moved(jaw, JAW), only('jaw'));
  for (const l of LEGS) LEG_BONES.forEach((b, i) => add(K => LEG_SHAPES[i](K, l), only(l.name + b)));
  for (const s of [1, -1]) {
    const w = wing(s);
    for (const { g, weights, back } of w.skins)
      add(
        K =>
          K.add(g, back ? COL.skin : 0xd8602a, 0, 0, 0, {
            m: 'leather',
            rough: 0.7,
            grad: 0,
            jit: 0.05,
            em: 0.16,
            round: [2, 4],
          }),
        i => weights[i],
      );
    for (const [bone, build] of w.bones) add(build, only(bone));
  }
  skin = mergeGeometries(parts);
  skin.userData.shared = true;
  return skin;
}

function skeleton() {
  const bones = {};
  const list = PLACES.map(([name, parent, at]) => {
    const b = (bones[name] = new THREE.Bone());
    b.rotation.order = 'YXZ';
    b.position.copy(at);
    if (parent) {
      b.position.sub(PLACES[INDEX[parent]][2]);
      bones[parent].add(b);
    }
    return b;
  });
  const undo = PLACES.map(([, , at]) => new THREE.Matrix4().makeTranslation(-at.x, -at.y, -at.z));
  return { bones, skeleton: new THREE.Skeleton(list, undo) };
}

export function dragon(e) {
  const rig = new THREE.Group();
  e.g.add(rig);
  const { bones, skeleton: sk } = skeleton();
  Object.values(bones).forEach(b => b.parent || rig.add(b));
  const mesh = new THREE.SkinnedMesh(dragonSkin(), e.mat);
  mesh.bind(sk, new THREE.Matrix4());
  mesh.frustumCulled = false; // its real outline changes with every pose
  mesh.castShadow = mesh.receiveShadow = true;
  rig.add(mesh);
  const throat = glow(0xff7a2a, 2.6, 0);
  const maw = glow(0xffa040, 3.4, 0);
  rig.add(throat, maw);
  e.parts = {
    kind: 'dragon',
    rig,
    bones,
    throat,
    maw,
    legs: newLegs(),
    pose: newPose(),
    dispose: () => sk.dispose(),
    glowCol: COL.fire,
  };
}

/** A tiny skinned triangle, so that the graphics card has the program for bones ready long before the last wave. */
export function boneWarmup(mat) {
  const K = new Kit(1);
  K.box(0.001, 0.001, 0.001, 0, 0, 0, 0);
  const bone = new THREE.Bone();
  const names = [CHAIN[0][0]];
  const mesh = new THREE.SkinnedMesh(
    attach(K.geo(), () => [[names[0], 1]]),
    mat,
  );
  mesh.add(bone);
  mesh.bind(new THREE.Skeleton([bone]));
  mesh.frustumCulled = false;
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.position.y = -3;
  return mesh;
}
