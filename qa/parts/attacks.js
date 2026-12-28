// How ordinary enemies attack: touching is safe, every attack warns, can be dodged, and leaves an opening.
const { run } = require('../check');

run(async ({ page, check }) => {
  await page.evaluate(() => {
    const g = __game;
    const V = (x, z) => ({ x, z });
    window.OPEN = (() => {
      // an open spot far from walls
      let best = V(0, 12);
      let most = -1;
      for (let i = 0; i < 500; i++) {
        const [r, a] = [(i % 25) * 0.8, i * 2.4];
        const o = V(Math.sin(a) * r, Math.cos(a) * r);
        const room = Math.min(...g.obstacles.map(w => Math.hypot(w.x - o.x, w.z - o.z) - w.r));
        if (room > most) [most, best] = [room, o];
      }
      return best;
    })();
    /** One enemy at this distance from a hero who does not fight back. */
    window.duel = (type, d, elite) => {
      holdField(19);
      Object.assign(g.P, {
        ...OPEN,
        vx: 0,
        vz: 0,
        inv: 0,
        atkT: 1e9,
        skills: {},
        relics: [],
        shieldReady: false,
        barrier: 0,
        face: 0,
      });
      g.P.maxHp = g.P.hp = 1e6;
      const e = g.spawn(type, elite);
      Object.assign(e, {
        x: OPEN.x,
        z: OPEN.z + d,
        spawnT: 0,
        atkCd: 1e9,
        face: Math.PI,
        hp: 1e6,
        maxHp: 1e6,
        shield: e.def.shield || 0,
      });
      g.S.god = false;
      return e;
    };
    window.tick = (n, each) => {
      for (let i = 0; i < n; i++) {
        g.P.atkT = 1e9;
        g.sim(1 / 60, { bot: false, god: false, fx: true });
        if (each?.(i)) return i;
      }
      return -1;
    };
    window.kinds = Object.keys(g.ATTACKS);
  });

  const touch = await page.evaluate(() => {
    const g = __game;
    const wrong = [];
    for (const type of kinds) {
      const e = duel(type, 0.6);
      tick(90, () => {
        e.atkCd = 1e9;
        Object.assign(e, { x: g.P.x, z: g.P.z + 0.5 });
      });
      const hurt = g.P.hp < 1e6;
      if (hurt !== !!g.ENEMIES[type].body) wrong.push(type);
    }
    return { wrong, dangerous: kinds.filter(k => g.ENEMIES[k].body) };
  });
  check('touching hurts only with spikes, fire or venom on the body', !touch.wrong.length && touch.dangerous.length === 4, touch);

  const hits = await page.evaluate(() => {
    const g = __game;
    const bad = [];
    const broken = new Set(); // models with numbers that cannot be drawn
    let n = 0;
    for (const type of kinds)
      for (const [name, m] of Object.entries(g.ATTACKS[type].moves)) {
        n++;
        const d = Math.min(m.far ?? 2.2, Math.max(m.near || 0, 2.2)) + (m.shot && m.far > 5 ? 2 : 0);
        const e = duel(type, d);
        if (m.bare) e.shield = 0;
        g.attackNow(e, name);
        const warned = e.atk.move.wind >= 0.25;
        const at = tick(260, () => {
          if (e.atk?.phase === 'rest') e.atk.next = null;
          const b = e.parts.body;
          if (![b.scale.x, b.scale.y, b.position.y, b.rotation.x].every(Number.isFinite)) broken.add(type);
          return g.P.hp < 1e6;
        });
        // nothing may hurt before the warning is over
        if (at < 0 || at / 60 < m.wind - 0.05 || !warned) bad.push([type, name, at]);
      }
    return { bad, n, broken: [...broken] };
  });
  check('every attack hits a hero who stands still, and never before its warning ends', !hits.bad.length && hits.n >= 33, hits);
  check('enemies stay visible while they attack', !hits.broken.length, hits.broken);

  const dodged = await page.evaluate(() => {
    const g = __game;
    const bad = [];
    for (const type of kinds)
      for (const [name, m] of Object.entries(g.ATTACKS[type].moves)) {
        if (m.shot || g.ENEMIES[type].body) continue;
        const e = duel(type, Math.max(m.near || 0, 1.8));
        if (m.bare) e.shield = 0;
        g.attackNow(e, name);
        let out = 0;
        tick(200, () => {
          const a = e.atk;
          if (a?.phase === 'rest') a.next = null;
          // steps out once the enemy has made up its mind
          if (a && a.phase === 'wind' && a.t > m.wind * (m.aim ?? 0.5) + 0.05 && !out) {
            out = 1;
            const s = a.tele.shape;
            const far = (s.r || s.w) + 1.2;
            g.P.x += s.len ? Math.cos(s.a) * far : s.half ? -Math.sin(s.a) * 0.01 + Math.cos(s.a) * far * 1.2 : far;
            g.P.z += s.len ? -Math.sin(s.a) * far : s.half ? -Math.cos(s.a) * 0.01 - Math.sin(s.a) * far * 1.2 : 0;
          }
          e.atkCd = 1e9;
        });
        if (!out || g.P.hp < 1e6) bad.push([type, name, out]);
      }
    return bad;
  });
  check('leaving the marked ground in time avoids every blow', !dodged.length, dodged);

  const chased = await page.evaluate(() => {
    const g = __game;
    // the hero runs sideways all the time: straight on, or turning back once the aim is fixed
    const run = turns => {
      const e = duel('goblin', 2.4);
      g.attackNow(e, 'stab');
      const { wind } = e.atk.move;
      tick(40, () => {
        const back = turns && (e.atk?.phase !== 'wind' || e.atk.t > wind * 0.5);
        g.P.vx = back ? -7.5 : 7.5;
        if (e.atk?.phase === 'rest') e.atk.next = null;
      });
      return g.P.hp < 1e6;
    };
    return { straight: run(false), turning: run(true) };
  });
  check('enemies aim ahead of a running hero, and turning around beats them', chased.straight && !chased.turning, chased);

  const late = await page.evaluate(() => {
    const g = __game;
    const pushed = part => {
      const e = duel('goblin', 2);
      g.attackNow(e, 'stab');
      e.atk.t = e.atk.move.wind * part;
      g.dmgEnemy(e, 1, 9, 0, 1, { crit: 0 });
      return !e.atk;
    };
    return { early: pushed(0.2), late: pushed(0.8) };
  });
  check('a hard blow stops an attack only early in its warning', late.early && !late.late, late);

  const crowd = await page.evaluate(() => {
    const g = __game;
    duel('goblin', 3);
    for (let i = 0; i < 40; i++) {
      const e = g.spawn(i % 3 ? 'goblin' : 'archer');
      Object.assign(e, { x: g.P.x + Math.sin(i) * 4, z: g.P.z + Math.cos(i) * 4 });
    }
    let close = 0;
    let shots = 0;
    tick(600, () => {
      const busy = g.enemies.filter(e => e.atk && e.atk.phase !== 'rest');
      const s = busy.filter(e => e.atk.move.shot).length;
      shots = Math.max(shots, s);
      close = Math.max(close, busy.length - s);
    });
    return { close, shots, most: [g.TURNS.close(19), g.TURNS.shots(19)] };
  });
  // a second cut that follows the first does not wait for a new turn
  check('a crowd takes turns', crowd.close >= 3 && crowd.close <= crowd.most[0] + 2 && crowd.shots <= crowd.most[1] + 1, crowd);

  const breaks = await page.evaluate(() => {
    const g = __game;
    const stunned = (elite, plate) => {
      const e = duel('goblin', 2, elite);
      if (elite) e.plate = plate;
      g.attackNow(e, 'stab');
      tick(5);
      g.dmgEnemy(e, 10, 0, 0, 1, { stun: 1, crit: 0 });
      tick(2);
      return !e.atk;
    };
    const e = duel('goblin', 2, true);
    const worn = e.plate;
    const hp = e.hp;
    g.dmgEnemy(e, 1, 0, 0, 1, { crit: 0 });
    const kept = e.hp === hp && e.plate < worn;
    g.dmgEnemy(e, 1e5, 0, 0, 1, { crit: 0 });
    return {
      plain: stunned(false),
      plated: stunned(true, 1e6),
      bare: stunned(true, 0),
      kept,
      dazed: e.stun > 1 && e.plate === 0 && e.hp === hp,
    };
  });
  check('a stun stops an attack, but not through armour', breaks.plain && !breaks.plated && breaks.bare, breaks);
  check('armour of an elite goes first, and leaves it dazed when it breaks', breaks.kept && breaks.dazed, breaks);

  const extra = await page.evaluate(() => {
    const g = __game;
    const blow = (face, dash) => {
      const e = duel('goblin', 2);
      e.face = face;
      g.P.dashedAt = dash ? g.S.time : -9;
      let sum = 0;
      for (let i = 0; i < 60; i++) {
        const was = e.hp;
        g.dmgEnemy(e, 100, 0, 0, 1, { crit: 0, weapon: true });
        sum += was - e.hp;
      }
      return sum / 6000;
    };
    // flying into a wall
    const wall = g.obstacles.find(o => o.r > 1 && Math.hypot(o.x, o.z) > 5 && Math.hypot(o.x, o.z) < 30);
    const e = duel('goblin', 2);
    const d = Math.hypot(wall.x, wall.z);
    Object.assign(e, { x: wall.x - (wall.x / d) * (wall.r + 0.7), z: wall.z - (wall.z / d) * (wall.r + 0.7) });
    const hp = e.hp;
    g.dmgEnemy(e, 100, 9, wall.x, wall.z, { crit: 0 });
    const first = hp - e.hp;
    tick(20);
    return { front: blow(Math.PI), back: blow(0), dash: blow(Math.PI, true), wall: (hp - e.hp) / first, stun: e.stun > 0 };
  });
  check(
    'hits from behind and out of a dash do more',
    Math.abs(extra.front - 1) < 0.05 && Math.abs(extra.back - 1.25) < 0.06 && Math.abs(extra.dash - 1.4) < 0.07,
    extra,
  );
  check('an enemy knocked into a wall is hurt again and stunned', extra.wall > 1.3 && extra.stun, extra);

  const sick = await page.evaluate(() => {
    const g = __game;
    const e = duel('spider', 0.6);
    g.P.maxHp = g.P.hp = 200;
    tick(3);
    const first = g.P.hp;
    Object.assign(e, { x: 200, z: 200, spd: 0 });
    g.killAll();
    tick(240);
    const after = g.P.hp;
    g.P.hp = 2;
    g.P.poisonT = 3;
    g.P.poisonDps = 50;
    tick(240);
    return { first, after, low: g.P.hp };
  });
  check('venom keeps hurting for a while, but never kills', sick.after < sick.first && sick.first < 200 && sick.low === 1, sick);
});
