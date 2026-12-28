// What happens when the hero touches something that is not gear.
import * as THREE from 'three';
import { audio } from '../audio.js';
import { burst, ringFX, glowFX } from '../fx.js';
import { S, P, G, L } from '../core/state.js';
import { recalc, magicMul } from '../core/stats.js';
import { SKILLS, SKILL_MAX } from '../data/skills.js';
import { RELICS } from '../data/relics.js';
import { DUOS } from '../data/duos.js';
import { POWERUPS, BARRIER_MAX } from '../data/powerups.js';
import { heal } from '../hero/player.js';
import { refillFlask } from '../hero/flask.js';
import { syncMagic, resetPets } from '../magic/index.js';
import { hitCircle } from '../combat/damage.js';
import { explode } from '../combat/projectiles.js';
import { toast, renderSkills } from '../ui/hud.js';
import { updateGear } from '../ui/gear-panel.js';
import { sfx, cellSfx } from '../ui/sound.js';

const sparkle = css => burst(P.x, 1.2, P.z, [new THREE.Color(css).getHex(), 0xffffff], 14, 4, 0.14, 0.5, 4);

export function gainSkill(key) {
  if (L(key) >= SKILL_MAX) return heal(20);
  P.skills[key] = L(key) + 1;
  recalc();
  if (key === 'shield' && L(key) === 1) P.shieldReady = true;
  if (SKILLS[key].kind === 'pet' && L(key) === 1) resetPets(key);
  syncMagic();
  renderSkills();
  toast(`${SKILLS[key].name} Lv ${L(key)}`, key, SKILLS[key].color);
  audio.jingle(L(key) === SKILL_MAX ? 'levelup' : S.phase === 'boon' ? 'pick' : 'skill');
  sparkle(SKILLS[key].color);
}

export function gainRelic(key) {
  if (P.relics.includes(key)) return;
  P.relics.push(key);
  recalc();
  if (key === 'wings') P.dashes = 2;
  updateGear();
  toast(`${RELICS[key].name}: ${RELICS[key].desc}`, key, RELICS[key].color, 4200);
  audio.jingle('levelup');
  sparkle(RELICS[key].color);
  glowFX(P.x, 1.5, P.z, new THREE.Color(RELICS[key].color).getHex(), 7, 0.6);
}

export function gainDuo(key) {
  if (P.duos.includes(key)) return;
  P.duos.push(key);
  P.flowT = 0;
  renderSkills();
  toast(`${DUOS[key].name}: ${DUOS[key].desc}`, key, DUOS[key].color, 4200);
  audio.jingle('levelup');
  sfx('bless');
  sparkle(DUOS[key].color);
  glowFX(P.x, 1.5, P.z, new THREE.Color(DUOS[key].color).getHex(), 7, 0.6);
}

const POWER = {
  fury: () => (P.furyT = POWERUPS.fury.time),
  freeze() {
    S.freezeT = POWERUPS.freeze.time;
    ringFX(P.x, P.z, 20, 0x8fe0ff, 0.9);
    hitCircle(P.x, P.z, 20, 5, 0, { col: 'ice', crit: 0 });
  },
  barrier: () => (P.barrier = BARRIER_MAX),
  keg: () => explode(P.x, P.z, 8, (60 + 24 * S.wave) * magicMul(), 14, { col: 'fire', stun: 0.8 }),
  lure() {
    for (const pk of G.pickups) if (pk.kind !== 'weapon' && pk.kind !== 'armor') pk.called = true;
    ringFX(P.x, P.z, 16, 0x9aa7ff, 0.8);
  },
};

/** Cells still on the ground when the wave ends are not lost. */
export function gatherCells(remove) {
  for (const pk of G.pickups.filter(q => q.kind === 'cell')) {
    P.cells += pk.item;
    remove(pk);
  }
}

export function collect(pk) {
  if (pk.kind === 'heart') {
    heal(Math.round(16 + P.maxHp * 0.08));
    sfx('heart');
    burst(P.x, 1.2, P.z, [0xff4d6d, 0xffb3c1], 8, 3, 0.12, 0.5, 3);
  } else if (pk.kind === 'cell') {
    P.cells += pk.item;
    cellSfx();
  } else if (pk.kind === 'sip') {
    if (refillFlask(1)) toast('One more sip in the flask', 'flask', '#7ce0a3');
    else heal(Math.round(P.maxHp * 0.25)); // no room: drink it right away
    sfx('equip', undefined, 0, { rate: 1.4 });
    sparkle('#7ce0a3');
  } else if (pk.kind === 'skill') gainSkill(pk.item);
  else if (pk.kind === 'relic') gainRelic(pk.item);
  else if (pk.kind === 'power') {
    const p = POWERUPS[pk.item];
    POWER[pk.item]();
    toast(`${p.name}: ${p.note}`, pk.item, p.color);
    audio.jingle('skill');
    sparkle(p.color);
  }
}
