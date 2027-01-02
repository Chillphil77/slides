// Career: nine championships from the Rookie Cup to the World Championship. Tracks and rivals get harder with every cup.
import { TRK } from './tracks.js'; import { t, lang } from './text.js';
export const trk = o => TRK.find(x => x.w == o.w && (x.rt ?? 0) == (o.rt ?? 0)), tname = o => (o.rt != null || o.w == 'nyc' || o.w == 'tokyo' || o.w == 'monaco') && trk(o)?.n || t(o.w);
export const PTS = [25, 18, 15, 12, 10, 8, 6, 4], SEED = [0, 1, 6, 2, 7, 8, 3, 5, 4];
const R = (w, rt, tod, laps = 2) => ({ w, rt: rt ?? undefined, tod, laps });
// races, rival skill, prize per race win, prize for the title; ev = first id of the races (0-11 belonged to the old career)
export const CUPS = [
  { id: 'rookie', n: ['Rookie Cup', 'Rookie Cup'], sk: .46, cash: 1900, prize: 6000, ev: 20, r: [R('bigsur', null, 'golden', 1), R('c_zurich', 0, 'noon'), R('c_nyc', 0, 'golden'), R('c_thai', 0, 'morning')] },
  { id: 'city', n: ['City Cup', 'City Cup'], sk: .57, cash: 3000, prize: 12000, ev: 30, r: [R('nyc', null, 'dusk'), R('c_tokyo', 0, 'night'), R('c_zurich', 1, 'morning'), R('monaco', null, 'noon')] },
  { id: 'euro', n: ['Europa Cup', 'Europe Cup'], sk: .62, cash: 3700, prize: 16000, ev: 80, r: [R('c_paris', 0, 'golden'), R('c_rome', 0, 'noon'), R('c_paris', 1, 'dusk', 1), R('c_rome', 1, 'golden', 1)] },
  { id: 'peak', n: ['Peak Cup', 'Peak Cup'], sk: .67, cash: 4400, prize: 20000, ev: 40, r: [R('furka', null, 'morning', 1), R('c_thai', 1, 'golden'), R('bigsur', null, 'dusk', 1), R('furka', null, 'rain', 1)] },
  { id: 'cape', n: ['Kap-Trophäe', 'Cape Trophy'], sk: .71, cash: 5200, prize: 25000, ev: 90, r: [R('c_safrica', 0, 'golden'), R('c_safrica', 1, 'noon', 1), R('c_safrica', 2, 'golden', 1)] },
  { id: 'sobe', n: ['Miami Cup', 'Miami Cup'], sk: .735, cash: 5600, prize: 28000, ev: 100, r: [R('c_miami', 0, 'noon'), R('c_miami', 1, 'golden', 1), R('c_miami', 0, 'night'), R('c_miami', 2, 'dusk', 1)] },
  { id: 'neon', n: ['Neon Cup', 'Neon Cup'], sk: .76, cash: 6200, prize: 32000, ev: 50, r: [R('c_neo', 0, 'night'), R('tokyo', null, 'rain'), R('c_neo', 1, 'night'), R('c_nyc', 1, 'night')] },
  { id: 'master', n: ['Grand Prix Masters', 'Grand Prix Masters'], sk: .87, cash: 8800, prize: 50000, ev: 60, r: [R('c_tokyo', 1, 'dusk'), R('monaco', null, 'golden', 3), R('c_rome', 2, 'dusk'), R('c_nyc', 1, 'rain')] },
  { id: 'world', n: ['Weltmeisterschaft', 'World Championship'], sk: .98, cash: 12500, prize: 120000, ev: 70, r: [R('c_nyc', 2, 'night'), R('c_zurich', 2, 'golden'), R('c_paris', 2, 'night'), R('furka', null, 'golden', 1), R('c_tokyo', 2, 'rain'), R('monaco', null, 'night', 3)] }
];
export const cname = c => CUPS[c].n[lang()];
export class Career {
  constructor(g) { this.g = g; }
  get S() { const s = this.g.save; s.cups ||= {}; s.cupP ||= {}; return s; }
  // open when the cup before it was finished on the podium (or with enough stars from the old career)
  open(i) { const S = this.S, old = Object.entries(S.stars).reduce((a, [k, v]) => a + (+k < 12 ? v : 0), 0); return i == 0 || S.codes.open || S.cups[CUPS[i - 1].id] <= 3 || ['euro', 'cape', 'sobe', 'neon'].includes(CUPS[i - 1].id) && S.cups[CUPS[i - 2].id] <= 3 || old >= [0, 4, 9, 10, 16, 18, 20, 26, 32][i]; }
  prog(i) { return this.S.cupP[CUPS[i].id] || { res: [] }; }
  next(i) { return this.prog(i).res.length % CUPS[i].r.length; }
  // points table after the races driven so far: [name, points, points of the last race]
  table(i, P = this.prog(i)) { const T = {}; P.res.forEach((o, k) => o.forEach((n, j) => { const e = T[n] ||= [n, 0, 0, 99]; const p = PTS[j] || 0; e[1] += p; e[3] = Math.min(e[3], j); if (k == P.res.length - 1) e[2] = p; })); return Object.values(T).sort((a, b) => b[1] - a[1] || a[3] - b[3]); }
  race(i, k = this.next(i)) { const C = CUPS[i]; return { ...C.r[k], cup: i, cr: k, ev: C.ev + k, seed: SEED[i], sk: C.sk + k * .012, cash: C.cash, mode: 'race', opp: this.g.gfx.q.lod ? 5 : 7 }; }
  // called once at the finish line: order = names, '*' is the player
  finish(o, order) { const C = CUPS[o.cup], S = this.S; let P = S.cupP[C.id]; if (!P || P.res.length >= C.r.length && o.cr == 0) P = S.cupP[C.id] = { res: [] }; P.res.length = Math.min(P.res.length, o.cr); P.res[o.cr] = order; const T = this.table(o.cup, P), pos = T.findIndex(e => e[0] == '*') + 1, out = { i: o.cup, k: o.cr, n: C.r.length, T, pos, end: P.res.length == C.r.length }; if (out.end) { const was = S.cups[C.id] || 99; S.cups[C.id] = Math.min(was, pos); out.prize = pos == 1 ? C.prize : pos <= 3 ? Math.round(C.prize * (pos == 2 ? .5 : .3)) : 0; out.first = pos <= 3 && was > 3 && CUPS[o.cup + 1] ? o.cup + 1 : 0; out.champ = pos == 1 && o.cup == CUPS.length - 1; S.cash += out.prize; } return out; }
}
