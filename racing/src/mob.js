// Don Renzo: somebody dented his car. A call, a visit, a debt in his account book, and jobs until it is paid off.
import { ready, paper } from './sheet.js'; import { day } from './papers.js'; import { VO } from './lines.js'; import { lang, t } from './text.js';
const $ = (s, e = document) => e.querySelector(s), L = a => a[lang()], nf = n => Math.round(n).toLocaleString('de-CH');
export const DON = 'Don Renzo', DEBT = 25000, STEP = 5000, FEE = 2000;
const X = {
  bk: ['Mein Buch', 'My book'], o0: ['Mein Wagen', 'My car'], ok: ['Auftrag {n}', 'Job {n}'], bad: ['Geduld', 'Patience'], hang: ['Aufgelegt', 'Hung up on me'], bar: ['Bar bezahlt', 'Paid in cash'], left: ['Du schuldest mir', 'You owe me'], free: ['Quitt', 'Even'],
  line: ['−{a} Cr Schulden, noch {d} Cr', '−{a} Cr of your debt, {d} Cr to go'], fr: ['Schulden bezahlt. Ihr seid quitt.', 'Debt paid. You’re even.'], up: ['+{a} Cr Schulden, jetzt {d} Cr', '+{a} Cr debt, now {d} Cr'], st: ['Schulden bei Don Renzo', 'Debt to Don Renzo'], pay: ['{a} Cr abbezahlen', 'Pay off {a} Cr'], nx: ['Der Don meldet sich, sobald er einen Auftrag hat.', 'The Don calls when he has a job.']
}, f = (k, o) => L(X[k]).replace(/\{(\w)\}/g, (m, q) => o[q]);
/* subtitles of the visit */
const SUB = [[[.5, 'Ich bin Renzo.'], [2, 'Manche sagen Don.'], [3.7, 'Aber nur, solange sie höflich sind.'], [6.8, 'Mein Wagen war neu.'], [9.4, 'Jetzt trägt er deine Handschrift.'], [13.1, 'Fünfundzwanzigtausend.'], [14.8, 'Du kannst zahlen.'], [16.1, 'Oder du arbeitest.']],
  [[.5, 'I’m Renzo.'], [1.8, 'Some people say Don.'], [3.5, 'But only while they’re being polite.'], [5.7, 'My car was new.'], [7.1, 'Now it has your signature on it.'], [9, 'Twenty-five thousand.'], [10.6, 'You can pay.'], [11.8, 'Or you can work.']]];
export class Mob {
  constructor(g) { this.g = g; this.T = 0; this.at = 0; this.off = 0; }
  get S() { return this.g.save.mob; }
  /* in his book, and not yet out of it */
  get on() { return !!this.S && this.S.d > 0; }
  hit(s) { if (s > 7 && !this.S && !this.at && this.g.story.city) this.at = this.T + 12; }
  step(dt) { const g = this.g, P = g.jobs.ph; if (this.W != g.world) { this.W = g.world; this.T = 0; this.at = 0; this.off = 40; } this.T += dt; const S = this.S; if (S?.d <= 0 || S && !this.ready) return; if (!S && !this.at && this.T > 540) this.at = this.T; if (!S && this.at && this.T > this.at && (g.save.st?.ch > 0 || this.T > 300) && P.free && !P.cur && P.nx > 2) P.nx = 2; }
  get ready() { return this.T > this.off; }
  by() { return { from: DON, ic: 'R', col: '#6b1d22', dn: 1 }; }
  /* what the phone asks before anybody else gets to call */
  offer(v) { const S = this.S, P = this.g.jobs.ph; if (!S) return this.at && this.T > this.at && (this.g.save.st?.ch > 0 || this.T > 300) ? { k: 'mob', t: 0, ...this.by(), vo: 'dn_debt' } : null; if (S.d <= 0 || !this.ready) return null;
    const last = S.d <= STEP, pol = this.g.pol && !this.g.pol.off, L0 = last ? [pol ? 'hotc' : 'parc', 'parc'] : [['crst', 'want', 'crtp', 'dive'][S.n % 4], ['parc', 'want', 'crst', 'parc'][S.n % 4], 'parc']; for (const k of L0) { const m = P['m_' + k]?.(v); if (m) { this.off = this.T + 90; return { k, t: 0, ...m, ...this.by(), vo: 'dn_' + k }; } } this.off = this.T + 60; return null; }
  /* hanging up on him goes into the book too */
  no() { const S = this.S; if (S) this.write('hang', FEE); else { this.x = (this.x || 0) + FEE; this.at = this.T + 45; } this.off = this.T + 75; this.g.persist(); if (S) setTimeout(() => this.show(), 2600); }
  write(k, a) { const S = this.S; S.d = Math.max(0, S.d + a); (S.h ||= []).push([k, a, S.n]); if (S.h.length > 7) S.h.splice(1, 1); }
  visit() { const g = this.g, live = g.state == 'race'; if (live) { g.pause(1); g.ui.show(null); } g.ui.film(() => { if (live) g.pause(0); const x = this.x || 0; g.save.mob = { d: DEBT + x, n: 0, h: [['o0', DEBT, 0]] }; if (x) g.save.mob.h.push(['hang', x, 0]); this.x = 0; this.off = this.T + 50; g.persist(); this.show(); g.story.hero('mob1', 1.2).then(() => g.ui.toast(L(X.nx), 4.5)); }, `meet_d_${lang() ? 'en' : 'de'}`, null, SUB[lang() ? 1 : 0]); }
  /* his jobs pay no money */
  wrap(J) { const e = J.end, g = this.g; J.mob = 1; J.end = ok => { e?.(ok); const S = this.S; if (!S || g.dmg.dead) return; if (ok) { const a = Math.min(STEP, S.d); S.n++; this.write('ok', -a); J.txt = S.d > 0 ? f('line', { a: nf(a), d: nf(S.d) }) : L(X.fr); } else { this.write('bad', FEE); setTimeout(() => g.ui.toast(f('up', { a: nf(FEE), d: nf(S.d) }), 4), 2600); } this.off = this.T + 55; g.persist(); const W = g.world; setTimeout(() => { if (g.world != W || g.state != 'race') return; this.show(); this.g.story.caller(ok ? S.d > 0 ? S.n % 2 ? 'dn_ok' : 'dn_ok2' : 'dn_free' : 'dn_bad').then(() => S.d > 0 || g.story.hero('mobf', .3)); }, 3200); }; }
  cash() { const S = this.S, g = this.g, a = Math.min(S.d, Math.floor(g.save.cash / 100) * 100); if (!(a > 0)) return; g.save.cash -= a; this.write('bar', -a); g.persist(); g.snd.cash(); if (S.d <= 0) g.story.caller('dn_free', .5).then(() => g.story.hero('mobf', .3)); else g.ui.toast(f('line', { a: nf(a), d: nf(S.d) }), 3.5); }
  /* a page torn from his account book */
  show() { const g = this.g, S = this.S; let e = $('#iou'); if (!e) { e = document.createElement('div'); e.id = 'iou'; g.ui.root.append(e); e.addEventListener('pointerdown', () => e.classList.remove('on')); } const H = S.h, sum = []; let d = 0; for (const [k, a] of H) { d += a; sum.push(d); } const o = S.d - (sum.at(-1) ?? 0); const xx = '<svg class="xx" viewBox="0 0 84 20"><path d="M2 12 C18 7 34 15 50 9 S74 8 82 11 M5 15 C26 10 52 14 80 7"/></svg>';
    e.className = ''; e.innerHTML = `<div class="lt"><header><b>${L(X.bk)}</b><span>${day()}</span></header><ol>${H.map(([k, a, n], i) => `<li><i>${k == 'ok' ? f('ok', { n: n + 0 }) : L(X[k])}</i><em>${a < 0 ? '−' : i ? '+' : ''}${nf(Math.abs(a))}</em><b>${nf(sum[i] + o)}${i < H.length - 1 || S.d <= 0 ? xx : ''}</b></li>`).join('')}</ol><footer><i>${S.d > 0 ? L(X.left) : L(X.free)}</i><strong>${S.d > 0 ? nf(S.d) : ''}</strong></footer><div class="sg2"><svg viewBox="0 0 108 34"><path d="M6 27 C10 8 20 2 22 9 S10 20 15 21 30 16 34 20 38 25 44 19 50 24 55 19 62 25 68 17 76 23 100 14 M14 29 C44 24 70 27 104 21"/></svg></div></div>`;
    const W = g.world; Promise.race([Promise.all([ready(), document.fonts?.load('400 24px BfScript')]), new Promise(r => setTimeout(r, 900))]).then(() => { if (g.world != W) return; paper(e, $('.lt', e), 'letter', { paper: '#ead9b4', seed: 9 }); e.classList.add('on'); g.snd.paper?.(0); }); clearTimeout(this.bt); this.bt = setTimeout(() => e.classList.remove('on'), 7600); }
  /* the line in the story screen */
  row() { const S = this.S; if (!this.on) return ''; const a = Math.min(S.d, Math.floor(this.g.save.cash / 100) * 100); return `<div class="mbx"><span><small>${L(X.st)}</small><b class="num">${nf(S.d)} Cr</b></span>${a > 0 ? `<button class="gho" data-mob>${f('pay', { a: nf(a) })}</button>` : ''}</div>`; }
}
