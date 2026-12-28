// What is remembered at the start of each wave, so it can be tried again.
import { S, P, L } from '../core/state.js';
import { flaskSize } from '../hero/flask.js';
import { SLOTS } from '../data/armor.js';

const copyGear = gear => Object.fromEntries(SLOTS.map(s => [s, gear?.[s] ? { ...gear[s] } : null]));

export function saveCheckpoint() {
  S.checkpoint = {
    wave: S.wave,
    level: S.level,
    weapon: { ...P.weapon },
    skills: { ...P.skills },
    gear: copyGear(P.gear),
    relics: [...P.relics],
    duos: [...P.duos],
    art: P.art,
    revived: P.revived,
    charge: P.charge,
    sips: P.sips,
    curse: P.curse,
    hp: Math.round(P.hp),
    falls: S.falls,
    kills: S.kills,
    time: Math.round(S.time),
    dmg: S.dmgDealt,
  };
}

/** Puts the hero back the way they were. Call recalc() and then restoreHealth() afterwards. */
export function loadCheckpoint(from) {
  P.weapon = { rarity: 0, perks: [], ...from.weapon };
  P.skills = { ...from.skills };
  P.gear = copyGear(from.gear);
  P.relics = [...(from.relics || [])];
  P.duos = [...(from.duos || [])];
  P.art = from.art || 'burst';
  P.revived = !!from.revived;
  P.charge = from.charge || 0;
  P.sips = Math.min(flaskSize(), from.sips ?? flaskSize());
  P.curse = from.curse || 0;
  P.dashes = P.relics.includes('wings') ? 2 : 1;
  P.shieldReady = L('shield') > 0;
  S.level = from.level || 0;
  S.wave = from.wave - 1;
  S.falls = from.falls || 0;
  S.sameWave = true;
  S.kills = from.kills;
  S.time = from.time;
  S.dmgDealt = from.dmg || 0;
}
/** share: part of full health, for a hero who just got up again. */
export const restoreHealth = from =>
  (P.hp = from.share ? Math.round(P.maxHp * from.share) : Math.min(P.maxHp, Math.max(1, from.hp)));
