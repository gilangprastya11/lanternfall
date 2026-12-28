// Plays the sound effects. Four groups are mixed apart: hero, foes, world and screen, so a crowd never drowns your own
// blows. Every group has room for a number of voices; when it is full, the quietest one makes way for what matters more.
import { SFX, takes } from './index.js';
import { get, idle } from './bank.js';

const ROOM = { hero: 16, foes: 16, world: 14, screen: 8 }; // voices at once
const RIPPLE = 0.024; // seconds between blows that land together
const SOON = 0.08; // seconds: ripples that are about to start count as well
const NEAR = 3; // metres without loss
const FAR = 7; // from here on the air takes the brightness away
const SIDE = 13; // metres to the side until a sound is all left or right
const SILENT = 0.012;
const SLOW = 0.62; // how low enemies sound while time stands still
const OPEN = 20000; // Hz
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const around = k => 1 + (Math.random() * 2 - 1) * k;

export class Effects {
  /** out, echo: where the sound and its echo go. must: make missing samples at once (for tests). */
  constructor(ctx, out, echo, must) {
    Object.assign(this, { ctx, must, on: true, slow: false, ear: { x: 0, z: 0 }, last: {}, takeOf: {}, playing: [], count: 0 });
    this.groups = {};
    for (const name of Object.keys(ROOM)) this.groups[name] = this.group(out, echo);
  }
  gain(v) {
    const g = this.ctx.createGain();
    g.gain.value = v;
    return g;
  }
  lowpass(hz) {
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = hz;
    f.Q.value = 0.4;
    return f;
  }
  // sound -> lid -> level -> out, and the same for its echo
  group(out, echo) {
    const g = { dry: this.lowpass(OPEN), wet: this.lowpass(OPEN), level: this.gain(1), echo: this.gain(1) };
    g.dry.connect(g.level).connect(out);
    g.wet.connect(g.echo).connect(echo);
    return g;
  }

  /* the big picture */
  /** Everything but this group steps back for a moment. */
  focus(group, level, secs, at) {
    for (const [name, g] of Object.entries(this.groups)) {
      if (name === group || name === 'screen') continue;
      for (const { gain } of [g.level, g.echo]) {
        gain.cancelScheduledValues(at);
        gain.setTargetAtTime(level, at, 0.02);
        gain.setTargetAtTime(1, at + secs, 0.18);
      }
    }
  }
  /** Stillness: enemies and the world sound deep and far away, you do not. */
  setSlow(on) {
    if (on === this.slow) return;
    this.slow = on;
    const t = this.ctx.currentTime;
    for (const name of ['foes', 'world'])
      for (const f of [this.groups[name].dry, this.groups[name].wet]) {
        f.frequency.cancelScheduledValues(t);
        f.frequency.setTargetAtTime(on ? 750 : OPEN, t, on ? 0.1 : 0.2);
      }
  }

  /* one sound */
  // never the same take twice in a row
  take(name, not = this.takeOf[name]) {
    const n = takes(name);
    if (n < 2) return 0;
    let i = Math.floor(Math.random() * (n - 1));
    if (i >= not) i++;
    return Math.min(i, n - 1);
  }
  sample(name, i) {
    // a take that is not ready yet is asked for, and the first one plays meanwhile
    return get(`s:${name}:${i}`, this.must) || get(`s:${name}:0`, SFX[name].secs < 0.7 || idle());
  }
  /** Finds out whether there is room, and makes some if this one matters more. Returns false when it should not sound. */
  room(name, def, v, at) {
    this.playing = this.playing.filter(p => p.until > at);
    const here = this.playing.filter(p => p.from <= at + SOON);
    const same = here.filter(p => p.name === name);
    const group = here.filter(p => p.group === def.group);
    const full = same.length >= (def.most || 6) ? same : group.length >= ROOM[def.group] ? group : null;
    if (!full) return true;
    const weakest = full.filter(p => !p.keep || p.name === name).sort((a, b) => a.v - b.v)[0];
    if (!weakest) return !!def.keep;
    if (!def.keep && weakest.v > v) return false;
    this.end(weakest, at);
    return true;
  }
  end(p, at) {
    p.until = at;
    p.gain.gain.setTargetAtTime(0, at, 0.012);
    p.source.stop(at + 0.08);
  }
  /** x, z: where in the world; without them it sounds in the middle. delay: seconds. */
  play(name, { x, z, vol = 1, rate = 1, delay = 0 } = {}) {
    if (!this.on) return false;
    const def = SFX[name];
    const time = this.must ? this.ctx.currentTime * 1000 : performance.now(); // milliseconds
    const due = time + delay * 1000;
    const before = this.last[name];
    const since = Math.abs(due - (before?.at ?? -1e9));
    let v = def.vol * vol * around(0.12);
    let wait = delay;
    if (since < (def.gap || 0)) {
      if (before.more >= (def.stack || 0)) return false;
      before.more++;
      wait += before.more * RIPPLE * around(0.4);
      v *= 0.62;
    } else {
      if (since < def.gap * 3) v *= 0.8; // quick repeats sit back a little
      this.last[name] = { at: due, more: 0 };
    }
    let side = 0;
    let air = OPEN;
    if (x !== undefined) {
      const dx = x - this.ear.x;
      const d = Math.hypot(dx, z - this.ear.z);
      side = clamp(dx / SIDE, -0.85, 0.85);
      v /= 1 + (Math.max(0, d - NEAR) / 10) ** 2;
      if (d > FAR) air = 15000 / (1 + ((d - FAR) / 7) ** 2);
      if (v < SILENT && !def.keep) return false;
    }
    const at = this.ctx.currentTime + wait;
    if (!this.room(name, def, v, at)) return false;
    const pitch = rate * around(def.wobble || 0) * (this.slow && (def.group === 'foes' || def.group === 'world') ? SLOW : 1);
    const first = this.take(name);
    this.takeOf[name] = first;
    const played = this.voice(name, def, first, { at, v, pitch, side, air });
    if (played && def.wide)
      this.voice(name, def, this.take(name, first), { at, v, pitch: pitch * 0.985, side, air, right: true });
    if (played && def.focus) this.focus(def.group, ...def.focus, at);
    return played;
  }
  voice(name, def, i, { at, v, pitch, side, air, right }) {
    const buffer = this.sample(name, i);
    if (!buffer) return false;
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = pitch;
    const gain = this.gain(def.wide ? v * 0.74 : v); // two takes together are as loud as one
    const nodes = [source, gain];
    let end = source.connect(gain);
    const add = node => {
      end = end.connect(node);
      nodes.push(node);
    };
    if (air < 12000) add(this.lowpass(air));
    const pan = clamp(def.wide ? side * 0.6 + (right ? 0.45 : -0.45) : side, -1, 1);
    if (pan && this.ctx.createStereoPanner) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = pan;
      add(p);
    }
    const group = this.groups[def.group];
    end.connect(group.dry);
    if (def.reverb) {
      const send = this.gain(def.reverb);
      nodes.push(send);
      end.connect(send).connect(group.wet);
    }
    this.count++;
    source.onended = () => {
      this.count--;
      for (const n of nodes) n.disconnect();
    };
    source.start(at);
    this.playing.push({ name, group: def.group, keep: def.keep, v, from: at, until: at + buffer.duration / pitch, gain, source });
    return true;
  }
}
