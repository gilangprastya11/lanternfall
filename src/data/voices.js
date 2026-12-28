// What every enemy sounds like. hit: what it is made of, tell: just before it strikes, strike: its blow, die: the end.
// deep: 1 is normal, 0.7 is a big one.
const goblin = { hit: 'hitFlesh', tell: 'tellGoblin', strike: 'foeSwing', die: 'dieGoblin' };
const bones = { hit: 'hitBone', tell: 'tellBone', strike: 'foeSwing', die: 'dieBone' };
const brute = { hit: 'hitFlesh', tell: 'tellBrute', strike: 'foeHeavy', die: 'dieBrute' };
const beast = { hit: 'hitFlesh', tell: 'tellBeast', strike: 'bite', die: 'dieBeast' };
const slime = { hit: 'hitSlime', tell: 'tellSlime', strike: 'foeSwing', die: 'dieSlime' };
const boss = { hit: 'hitStone', tell: 'grunt', strike: 'swingBoss', die: 'bossDie' };

export const VOICES = {
  slime,
  goblin,
  bat: { hit: 'hitBat', tell: 'tellBat', strike: 'foeSwing', die: 'dieBat' },
  archer: { ...bones, tell: 'tellBow' },
  brute,

  mother: { ...slime, strike: 'foeHeavy', deep: 0.62 },
  wolf: beast,
  bomber: { ...goblin, deep: 0.9 },
  shaman: { ...goblin, deep: 0.78 },
  knight: { ...bones, deep: 0.9 },
  wraith: { hit: 'hitGhost', tell: 'tellGhost', strike: 'foeSwing', die: 'dieGhost' },
  spider: { hit: 'hitShell', tell: 'tellShell', strike: 'bite', die: 'dieShell' },
  imp: { hit: 'hitBat', tell: 'tellFire', strike: 'foeSwing', die: 'dieFire', deep: 1.15 },
  troll: { ...brute, deep: 0.8 },
  thornback: { hit: 'hitShell', tell: 'tellBeast', strike: 'foeHeavy', die: 'dieBeast', deep: 0.75 },

  hound: { ...beast, die: 'dieFire', deep: 0.82 },
  fiend: { ...brute, deep: 0.74 },

  crystal: { hit: 'hitStone', die: 'shatter' },
  lantern: { hit: 'hitBone', die: 'shatter', deep: 0.85 },

  ogre: { ...boss, hit: 'hitFlesh' },
  golem: boss,
  lich: { ...boss, hit: 'hitBone' },
  dragon: { ...boss, hit: 'hitShell', deep: 0.8 },
  king: { ...boss, hit: 'hitPlate' },
};

/** The sound of your weapon when it lands, on top of what is hit. */
export const WEAPON_EDGE = {
  sword: 'edgeBlade',
  katana: 'edgeBlade',
  scythe: 'edgeBlade',
  axe: 'edgeBlade',
  chakram: 'edgeBlade',
  daggers: 'edgeBlade',
  spear: 'edgePoint',
  bow: 'edgePoint',
  crossbow: 'edgePoint',
  hammer: 'edgeBlunt',
  staff: 'edgeFire',
  wand: 'edgeIce',
};
/** And the same for magic. */
export const MAGIC_EDGE = { fire: 'edgeFire', zap: 'edgeZap', ice: 'edgeIce' };
