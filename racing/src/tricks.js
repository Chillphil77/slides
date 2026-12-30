// Freestyle scoring: drifts, spins, donuts, burnouts and jumps chained into combos.
import { t } from './text.js'; const PI = Math.PI, cl = (x, a, b) => x < a ? a : x > b ? b : x;
export class Tricks {
  constructor(g) { this.g = g; this.total = 0; this.best = g.save.tricks?.[g.o.w] || 0; this.reset(); this.nv = 0; }
  reset() { this.pts = 0; this.mult = 0; this.list = []; this.idle = 0; this.cur = null; this.sb = 0; this.sh = 0; this.pb = null; this.at = 0; this.bt = 0; this.dt = 0; this.nr = 0; }
  add(k, p, big) { const l = this.list.find(x => x[0] == k); if (l) l[1]++; else { this.list.push([k, 1]); } this.mult = this.list.reduce((a, x) => a + 1 + (x[1] - 1) * .25, 0); this.pts += p; this.idle = 0; if (big) { this.g.ui.trick(t('tk_' + k), Math.round(p)); this.say({ s360: 't360', s720: 't360', donut: 0, burn: 'tburn', air: 'tair', drift: 'tdrift' }[k]); } }
  say(n) { const s = this.g; if (!n || s.time < this.nv) return; this.nv = s.time + 3.2; s.snd.voice('en_' + n); }
  crash() { if (this.pts < 50) return this.reset(); this.g.ui.trick(t('lost'), 0, 1); this.reset(); }
  bank() { const p = Math.round(this.pts * Math.max(1, this.mult)); this.idle = 0; if (p >= 100) { const S = this.g.save; this.total += p; const c = Math.round(p / 20); S.cash += c; this.g.ui.trick('+' + p.toLocaleString('de-CH'), 0, 2, '+' + c + ' Cr'); this.g.snd.cash(); if (this.mult >= 4 && p > 4000) this.say('tcombo'); if (p > this.best) { this.best = p; (S.tricks ||= {})[this.g.o.w] = p; } this.g.persist(); } this.reset(); }
  update(dt) { if (this.g.me.v.tum) return; const v = this.g.me.v, sp = v.speed, sl = Math.max(v.sk[2], v.sk[3]); let on = 0; const b = sp > 1.2 ? Math.atan2(v.v, v.u) : null;
    // spin relative to the direction of travel
    if (b !== null && this.pb !== null && sp > 3 && !v.air) { let d = b - this.pb; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.sign(d) != Math.sign(this.sb) && Math.abs(d) > .004) this.sb *= Math.exp(-dt * 7); this.sb += d; if (Math.abs(this.sb) > PI * 1.9) { this.sb -= Math.sign(this.sb) * PI * 2; this.nr++; this.add(this.nr > 1 ? 's720' : 's360', this.nr > 1 ? 900 : 500, 1); } if (Math.abs(this.sb) > .8) on = 1; } else this.sb *= Math.exp(-dt * 3); this.pb = b; if (Math.abs(v.r) < .5) this.nr = 0;
    // turning on the spot
    if (sp < 8 && sp > .8 && sl > 2 && Math.abs(v.r) > 1 && v.thr > .3 && Math.abs(v.st) > .4 && !v.air) { this.sh += v.r * dt; on = 1; if (Math.abs(this.sh) > PI * 2) { this.sh -= Math.sign(this.sh) * PI * 2; this.add('donut', 300, 1); } } else this.sh *= Math.exp(-dt * 2);
    if (!v.air && sp > 6 && b !== null && Math.abs(b) > .24 && Math.abs(b) < 2) { this.dt += dt; this.dp = (this.dp || 0) + sp * Math.min(Math.abs(b), 1.1) * dt * 9; on = 1; this.live = [t('tk_drift'), this.dp]; if (this.dt > 4 && !this.dd) { this.dd = 1; this.say('tdrift'); } } else if (this.dt) { if (this.dt > .7) this.add('drift', this.dp); this.dt = this.dp = this.dd = 0; this.live = null; }
    if (sp < 2.6 && sl > 4 && v.thr > .5 && (v.brk > .4 || v.hb) && Math.abs(v.r) < .9) { this.bt += dt; on = 1; if (this.bt > 1.4 && !this.bd) { this.bd = 1; this.add('burn', 200, 1); } if (this.bd) this.pts += dt * 90; } else { this.bt = Math.max(0, this.bt - dt * 2); if (!this.bt) this.bd = 0; }
    if (v.air) { this.at += dt; this.ah = Math.max(this.ah || 0, v.y - v.p.y); if (this.ah > .45) on = 1; } else if (this.at) { if (this.at > .6 && this.ah > .55) this.add('air', this.at * 700, 1); this.at = this.ah = 0; }
    if (on) this.idle = 0; else this.idle += dt; if (this.idle > 1.6 && this.list.length) this.bank(); else if (this.idle > 1.6) this.pts = 0; }
  state() { return { pts: Math.round(this.pts + (this.dp || 0)), mult: Math.max(1, this.mult), list: this.list.map(([k, n]) => t('tk_' + k) + (n > 1 ? ' ×' + n : '')), live: this.dt > .25 ? t('tk_drift') : '', total: this.total, best: this.best, idle: this.idle }; }
}
