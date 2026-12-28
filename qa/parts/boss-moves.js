// What bosses can do: every attack, the three phases, the protection that has to be broken, and the ogre's mistake.
const { run } = require('../check');

run(async ({ page, check }) => {
  await page.evaluate(() => {
    const g = __game;
    /** A boss alone with a hero who does not fight. */
    window.meet = wave => {
      g.start('sword');
      g.jumpWave(wave);
      g.S.queue = [];
      g.sim(9, { god: true, bot: false });
      g.enemies.filter(e => !e.boss).forEach(e => g.dmgEnemy(e, 1e9, 0, 0, 1));
      g.sim(1, { god: true, bot: false });
      const b = g.S.boss;
      b.maxHp = b.hp = 1e6;
      b.cd = 1e9;
      return b;
    };
    window.tick = (secs, each, god = true) => {
      for (let i = 0; i < secs * 60; i++) {
        g.P.atkT = 1e9;
        g.P.hp = g.P.maxHp = 1e6;
        g.S.queue = [];
        g.sim(1 / 60, { god, bot: false, fx: true });
        if (each?.(i)) return i / 60;
      }
      return -1;
    };
    window.openSpot = () => {
      let best = null;
      let most = -1;
      for (let i = 0; i < 900; i++) {
        const [r, a] = [(i % 30) * 0.9, i * 2.4];
        const o = { x: Math.sin(a) * r, z: Math.cos(a) * r };
        const room = Math.min(...g.obstacles.map(w => Math.hypot(w.x - o.x, w.z - o.z) - w.r));
        if (room > most) [most, best] = [room, o];
      }
      return best;
    };
    window.calm = b => tick(9, () => b.state === 'chase' && !b.next && !g.G.teles.length);
  });

  for (const [wave, name] of [
    [5, 'ogre'],
    [10, 'golem'],
    [15, 'lich'],
    [20, 'dragon'],
    [25, 'king'],
  ]) {
    const moves = await page.evaluate(wave => {
      const g = __game;
      const b = meet(wave);
      const out = {};
      for (const phase of [1, 3])
        for (const move of Object.keys(g.BOSSES[b.type].attacks)) {
          b.phase = phase;
          b.enraged = phase === 3;
          b.next = null;
          calm(b);
          b.cd = 1e9;
          tick(4); // what is still in the air comes down
          g.enemies.filter(e => !e.boss).forEach(e => g.dmgEnemy(e, 1e9, 0, 0, 1)); // and who was called late
          tick(2);
          // close to it, in front, and standing still
          const near = b.r + 2.5;
          Object.assign(b, openSpot()); // walls stop charges and fire
          Object.assign(g.P, { x: b.x + Math.sin(b.face) * near, z: b.z + Math.cos(b.face) * near, vx: 0, vz: 0, inv: 0 });
          g.bossDo(move);
          let hurt = -1;
          const back = tick(
            20,
            i => {
              if (g.P.hp < 1e6 && hurt < 0) hurt = i / 60;
              return i > 30 && b.state === 'chase';
            },
            false,
          );
          tick(1.5, () => g.P.hp < 1e6 && hurt < 0 && (hurt = 99), false);
          out[move + phase] = { back: +back.toFixed(1), hurt: +hurt.toFixed(2), stuck: back < 0 };
          g.enemies.filter(e => !e.boss).forEach(e => g.dmgEnemy(e, 1e9, 0, 0, 1));
        }
      return { out, err: g.S.errors || 0, lift: b.lift, dead: b.dying };
    }, wave);
    const stuck = Object.entries(moves.out).filter(([, v]) => v.stuck);
    check(`${name}: every attack runs to its end`, !stuck.length && !moves.err && !moves.lift && !moves.dead, moves);

    // helpers do the hurting for summon and graves, gust leaves a gap to slip through,
    // the king only changes his weapon with swap, and close to him is the safe place in reach
    const mild = Object.entries(moves.out).filter(([k, v]) => v.hurt < 0 && !/^(summon|graves|gust|swap|reach)/.test(k));
    const rash = Object.entries(moves.out).filter(([, v]) => v.hurt >= 0 && v.hurt < 0.4);
    check(`${name}: every attack hurts a hero who stands still, after a warning`, !mild.length && !rash.length, { mild, rash });

    const phases = await page.evaluate(wave => {
      const g = __game;
      const b = meet(wave);
      const log = [];
      const safe = () => {
        const hp = b.hp;
        g.dmgEnemy(b, 500, 0, 0, 1, { crit: 0 });
        const blocked = b.hp === hp;
        b.hp = hp;
        return blocked;
      };
      calm(b);
      log.push([b.phase, safe()]);
      for (const share of [0.65, 0.3]) {
        b.hp = b.maxHp * share;
        tick(20, () => b.phase === log.length + 1);
        const shouting = safe();
        // hurting the hero is not part of the shout
        const wards = (b.wards || []).length;
        tick(4, () => b.immuneT <= 0);
        const covered = safe();
        (b.wards || []).forEach(w => g.dmgEnemy(w, 1e6, 0, 0, 1));
        tick(0.1);
        log.push([b.phase, shouting, wards, covered, safe(), b.state]);
        b.next = null;
        calm(b);
        b.cd = 1e9;
      }
      return { log, enraged: b.enraged };
    }, wave);
    const wards = { golem: 3, lich: 4 }[name] || 0;
    const [one, two, three] = phases.log;
    check(
      `${name}: three phases, untouchable only while it shouts${wards ? ' or is protected' : ''}`,
      one[0] === 1 &&
        !one[1] &&
        two[0] === 2 &&
        two[1] &&
        two[2] === wards &&
        two[3] === wards > 0 &&
        !two[4] &&
        three[0] === 3 &&
        phases.enraged,
      phases,
    );
  }

  const crash = await page.evaluate(() => {
    const g = __game;
    const b = meet(5);
    calm(b);
    const wall = g.obstacles.find(o => o.r > 1.5 && Math.hypot(o.x, o.z) > 5 && Math.hypot(o.x, o.z) < 30);
    const d = Math.hypot(wall.x, wall.z);
    const at = k => ({ x: wall.x - (wall.x / d) * (wall.r + k), z: wall.z - (wall.z / d) * (wall.r + k) });
    Object.assign(b, at(5));
    const hit = () => {
      const hp = b.hp;
      g.dmgEnemy(b, 1000, 0, 0, 1, { crit: 0 });
      return hp - b.hp;
    };
    Object.assign(g.P, at(2.2));
    g.bossDo('charge');
    const before = hit();
    let struck = false;
    const t = tick(
      3,
      () => {
        if (g.P.hp < 1e6) struck = true;
        return b.state === 'dazed';
      },
      false,
    );
    return { t, struck, before, after: hit(), guard: b.guard, over: tick(4, () => b.state === 'chase') };
  });
  check(
    'the ogre knocks himself silly on a wall, and is hurt more then',
    crash.t > 0.7 && crash.struck && crash.guard > 1.2 && crash.over > 1,
    crash,
  );
});
