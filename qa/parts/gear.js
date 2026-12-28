// Weapons and armour on the ground: swapping, wearing, fading away.
const { run } = require('../check');

run(async ({ page, check, shots }) => {
  const start = () => page.evaluate(() => holdField());

  await start();
  const swap = await page.evaluate(() => {
    const g = __game;
    const pk = g.dropWeapon('hammer', 3, 2);
    g.sim(1, { bot: false });
    g.P.x = pk.x;
    g.P.z = pk.z;
    g.sim(0.5, { bot: false });
    const waited = g.P.weapon.type;
    g.swapGear();
    const old = g.pickups.find(p => p.kind === 'weapon');
    return { waited, now: g.P.weapon.type, lvl: g.P.weapon.lvl, perks: g.P.weapon.perks.length, old: old?.item.type };
  });
  check('a different weapon waits for E', swap.waited === 'sword');
  check('E swaps it in, with its level and perk', swap.now === 'hammer' && swap.lvl === 3 && swap.perks === 1, swap);
  check('the old weapon lands on the ground', swap.old === 'sword');

  await start();
  const fade = await page.evaluate(() => {
    const g = __game;
    const gone = pk => !g.pickups.includes(pk);
    const w = g.dropWeapon('bow', 1, 0);
    const a = g.dropArmor('helm', 'ranger', 1, 1);
    g.P.x += 12;
    g.sim(18, { bot: false });
    const early = [gone(w), gone(a)];
    g.sim(3, { bot: false });
    return { early, late: [gone(w), gone(a)] };
  });
  check('gear is still there after 18 seconds', !fade.early.some(Boolean));
  check('gear is gone after 21 seconds', fade.late.every(Boolean));

  await start();
  const rest = await page.evaluate(() => {
    const g = __game;
    const w = g.dropWeapon('bow', 1, 0);
    w.x += 9;
    g.S.queue = [];
    g.sim(4, { bot: false, autoBoon: false });
    const life = w.life;
    g.sim(30, { bot: false, autoBoon: false });
    return { phase: g.S.phase, same: Math.abs(w.life - life) < 0.05 };
  });
  check('gear does not fade while you choose a boon', rest.phase === 'boon' && rest.same, rest);

  await start();
  const armor = await page.evaluate(() => {
    const g = __game;
    const touch = pk => {
      g.sim(0.6, { bot: false });
      g.P.x = pk.x;
      g.P.z = pk.z;
      g.sim(0.4, { bot: false });
    };
    const before = g.P.maxHp;
    touch(g.dropArmor('chest', 'guardian', 1, 4));
    const worn = g.P.gear.chest?.set;
    touch(g.dropArmor('chest', 'arcane', 3, 8));
    const kept = g.P.gear.chest.set;
    g.giveArmor('guardian', 1, 4);
    g.S.god = false;
    g.P.inv = 0;
    const hp = g.P.hp;
    g.hurt(50, 0, 0);
    return { worn, kept, grew: g.P.maxHp > before, armor: Math.round(g.ST.armor), took: hp - g.P.hp };
  });
  check('armour goes on by itself in an empty slot', armor.worn === 'guardian');
  check('another set does not replace it without E', armor.kept === 'guardian');
  check('armour adds health and softens hits', armor.grew && armor.armor > 40 && armor.took < 38, armor);

  await page.evaluate(() => {
    __game.clearPickups();
    __game.dropArmor('boots', 'arcane', 3, 9);
  });
  await page.waitForTimeout(900);
  check(
    'the swap panel compares both pieces',
    /Arcane Slippers[\s\S]*Now/.test(await page.textContent('#swap')),
    await page.textContent('#swap'),
  );
  await page.screenshot({ path: `${shots}/gear.png` });
  await page.keyboard.press('e');
  check('the E key puts it on', (await page.evaluate(() => __game.P.gear.boots.set)) === 'arcane');

  const drops = await page.evaluate(() => {
    const g = __game;
    const seen = { weapon: 0, armor: 0 };
    for (let i = 0; i < 200; i++) seen[g.dropGear().kind]++;
    g.clearPickups();
    return seen;
  });
  check('drops are a mix of weapons and armour', drops.weapon > 50 && drops.armor > 70, drops);
});
