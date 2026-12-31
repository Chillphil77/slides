// Playing together: chat, shared points and who is doing what. Everything is absolute state in the presence, like the rest of net.js:
// c = my last messages [n, text, place?], sc = my points, b = points of people who left (kept by the host), ac = what I am doing, o = the host's settings.
import { t } from './text.js'; import { rnd } from './room.js';
const $ = (s, r = document) => r.querySelector(s), now = () => performance.now(), int = (x, m = 1e6) => Number.isFinite(x) ? Math.max(0, Math.min(m, Math.round(x))) : 0;
const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, ' ').trim().slice(0, n), KEY = /^[a-z0-9]{8}$/;
export const PTSM = [10, 7, 5, 4, 3, 2, 1, 1];
const QUICK = ['q_go', 'q_come', 'q_help', 'q_wait', 'q_gg', 'q_re', 'q_pol'];
export class Chat {
  constructor(net) { this.N = net; this.g = net.g; this.log = []; this.un = 0; this.seen = {}; this.act = {}; this.B = new Map(); this.reset(); }
  reset() { this.log = []; this.un = 0; this.seen = {}; this.act = {}; this.B.clear(); this.mine = []; this.n = 0; this.an = 0; this.oj = this.bj = null; this.last = {}; this.P0 = {}; const S = this.g.save; if (!KEY.test(S?.mk || '') && S) { S.mk = rnd(8); this.g.persist?.(); } this.sc = [S?.mk || rnd(8), 0, 0, 0, 0]; this.aw = {}; }
  // ---- joining: a player who comes back to the same game keeps the points
  begin(code) { this.reset(); this.code = code; try { const o = JSON.parse(localStorage.b_sc || 'null'); if (o?.c == code && o.s?.[0] == this.sc[0]) this.sc = [this.sc[0], ...o.s.slice(1, 5).map(v => int(v))]; } catch { } this.dom(); document.body.classList.add('mpon'); this.draw(); return { sc: this.sc, c: [], ac: null, o: null, b: null }; }
  end() { document.body.classList.remove('mpon'); this.open(0); this.clearB(); }
  keep() { try { localStorage.b_sc = JSON.stringify({ c: this.code, s: this.sc }); } catch { } this.N.put({ sc: this.sc }); this.draw(); }
  add(p, k, id) { if (!this.N.on) return; if (id) { const o = this.aw[id] || [0, 0]; this.sc[1] += p - o[0]; this.sc[2] += k - o[1]; if (!this.aw[id]) this.sc[3]++; this.aw[id] = [p, k]; } else { this.sc[1] += p; if (k) this.sc[4]++; } this.keep(); }
  race(p, id) { this.add(PTSM[p - 1] || 0, p == 1 ? 1 : 0, id); }
  board() { const N = this.N, L = []; L.push({ k: this.sc[0], n: this.g.save.name || t('you'), me: 1, on: 1, p: this.sc[1], w: this.sc[2], r: this.sc[3], m: this.sc[4] }); for (const o of this.B.values()) if (o.k != this.sc[0]) L.push(o); return L.sort((a, b) => b.p - a.p || b.w - a.w); }
  points(p) { const s = p ? p.presence.sc : this.sc; return Array.isArray(s) ? { p: int(s[1]), w: int(s[2]) } : { p: 0, w: 0 }; }
  // ---- called with every change and a few times a second
  poll() { const N = this.N; if (!N.on) return; const P = N.others(), H = N.hostP(); let ch = 0; for (const o of this.B.values()) o._on = 0;
    for (const p of P) { const q = p.presence, nm = N.pi(p).n; if (!this.P0[p.peer] && q.i) { this.P0[p.peer] = nm; this.put(nm, t('mpjoin'), null, 'sys'); } else if (q.i) this.P0[p.peer] = nm;
      if (Array.isArray(q.sc) && KEY.test(q.sc[0])) { const k = q.sc[0], o = this.B.get(k) || { k }, j = JSON.stringify(q.sc) + nm; o._on = 1; if (o.j != j) { Object.assign(o, { j, n: nm, p: int(q.sc[1]), w: int(q.sc[2]), r: int(q.sc[3]), m: int(q.sc[4]) }); this.B.set(k, o); ch = 1; } }
      if (Array.isArray(q.c) && q.c !== this.last[p.peer]) { this.last[p.peer] = q.c; let s = this.seen[p.peer] || 0; for (const m of q.c.slice(-6)) if (Array.isArray(m) && Number.isInteger(m[0]) && m[0] > s) { s = m[0]; const x = clean(m[1], 120); if (x) this.put(nm, x, Array.isArray(m[2]) && /^c_[a-z]{3,8}$/.test(m[2][0]) && Number.isFinite(m[2][1]) && Number.isFinite(m[2][2]) ? m[2].slice(0, 3) : null); } this.seen[p.peer] = s; }
      if (Array.isArray(q.ac) && q.ac !== this.act[p.peer]?.raw) { const o = this.act[p.peer]; this.act[p.peer] = { raw: q.ac, k: q.ac[0], n: q.ac[1], at: o && o.n == q.ac[1] ? o.at : now() }; ch = 1; } }
    for (const id in this.P0) if (this.P0[id] && !P.some(p => p.peer == id)) { this.put(this.P0[id], t('mpleft'), null, 'sys'); this.P0[id] = 0; }
    for (const o of this.B.values()) if (o.on != o._on) { o.on = o._on; ch = 1; }
    if (H && Array.isArray(H.presence.b) && H.presence.b !== this.hb) { this.hb = H.presence.b; for (const r of this.hb.slice(0, 16)) if (Array.isArray(r) && KEY.test(r[0])) { if (r[0] == this.sc[0]) { if (int(r[2]) > this.sc[1]) { this.sc = [r[0], int(r[2]), int(r[3]), int(r[4]), int(r[5])]; this.keep(); } } else if (!this.B.has(r[0])) { this.B.set(r[0], { k: r[0], n: clean(r[1], 14) || '?', p: int(r[2]), w: int(r[3]), r: int(r[4]), m: int(r[5]), on: 0 }); ch = 1; } } }
    if (N.isHost) { const b = [...this.B.values()].filter(o => !o.on).slice(-16).map(o => [o.k, o.n, o.p, o.w, o.r, o.m]), j = JSON.stringify(b); if (j != this.bj) { this.bj = j; N.put({ b }); } }
    const a = this.states(); if (a != this.aj) { this.aj = a; ch = 1; } if (ch) { this.draw(); N.ui(); } }
  states() { return Object.entries(this.act).map(([k, a]) => k + (now() - a.at < 4000 ? a.k : '')).join(); }
  doing(peer) { const a = this.act[peer]; return a && now() - a.at < 4000 ? { set: 'a_set', car: 'a_car', ch: 'a_ch' }[a.k] : null; }
  tell(k) { if (!this.N.on || this.at0 && this.ak == k && now() - this.at0 < 1500) return; this.at0 = now(); this.ak = k; this.N.put({ ac: [k, ++this.an] }); }
  // ---- the host's settings, so that everybody sees them while they are chosen
  settings(s) { const o = { m: s.mode, w: s.w, d: s.tod, l: s.laps, o: s.opp, i: (s.ti || {})[s.w] || 0 }, j = JSON.stringify(o); if (j == this.oj) return; const first = !this.oj; this.oj = j; this.N.put({ o }); if (!first) this.tell('set'); }
  // ---- messages
  say(x, pos) { x = clean(x, 120); if (!x || !this.N.on || now() - (this.s0 || -1e4) < 400) return; this.s0 = now(); const m = [++this.n, x]; if (pos) m.push(pos); this.mine.push(m); this.mine = this.mine.slice(-6); this.N.put({ c: this.mine }); this.put(this.g.save.name || t('you'), x, null, 'me'); }
  quick(k) { const g = this.g, fr = g.world?.free && ['race', 'pause', 'intro'].includes(g.state), J = g.jobs, q = fr && k == 'q_help' && J?.job ? J.target() : fr && (k == 'q_come' || k == 'q_help') ? g.at : null; this.say(t(k), q ? [g.o.w, Math.round(q.x), Math.round(q.z)] : null); }
  put(n, x, pos, cls = '') { const m = { n, x, pos, cls, at: now() }; this.log.push(m); if (this.log.length > 80) this.log.shift(); if (!this.on && cls != 'me') { if (cls != 'sys') { this.un++; this.g.snd.play?.('shutter', { g: .12, r: 1.9 }); } } if (!this.on) this.bub(m); this.draw(1); }
  can(p) { const g = this.g; return p && g.world?.free && g.o?.w == p[0] && g.jobs && !g.jobs.job; }
  go(p, n) { const J = this.g.jobs, o = this.g.world.traffic.nearest(p[1], p[2]); J.wp = { x: o ? o.o.x : p[1], z: o ? o.o.z : p[2], n, k: 'pt' }; J.way = null; J.rt = 0; this.open(0); if (this.g.state == 'pause') this.g.pause(0); this.g.ui.toast(t('c_route') + ': ' + n); }
  row(m) { const d = document.createElement('div'); d.className = 'cm ' + m.cls; const b = document.createElement('b'); b.textContent = m.n; d.append(b, ' ' + m.x); if (this.can(m.pos)) { const a = document.createElement('button'); a.textContent = t('c_route'); a.onclick = () => this.go(m.pos, m.n); d.append(a); } return d; }
  bub(m) { const e = $('#cbub'); if (!e) return; const d = this.row(m); e.append(d); while (e.children.length > 3) e.firstChild.remove(); setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 400); }, m.pos ? 12000 : 7000); }
  clearB() { const e = $('#cbub'); if (e) e.textContent = ''; }
  // ---- the panel: usable in the meeting point, while driving and after the race
  dom() { if ($('#chat')) return; const r = $('#ui'), e = document.createElement('aside'), b = document.createElement('div'); e.id = 'chat'; b.id = 'cbub'; e.innerHTML = `<header><b class="disp">Chat</b><button class="gho" data-x aria-label="${t('back')}">✕</button></header><div class="cs"></div><div class="cl" role="log"></div><div class="cq">${QUICK.map(k => `<button data-q="${k}">${t(k)}</button>`).join('')}</div><form><input maxlength="120" autocomplete="off" enterkeyhint="send" aria-label="${t('c_ph')}" placeholder="${t('c_ph')}"><button class="cta">${t('c_send')}</button></form>`; r.append(b, e);
    const I = $('input', e); e.addEventListener('click', x => { const d = x.target.closest('button')?.dataset; if (!d) return; if ('x' in d) this.open(0); else if (d.q) { this.quick(d.q); if (this.g.state == 'race') this.open(0); } }); $('form', e).onsubmit = x => { x.preventDefault(); this.say(I.value); I.value = ''; if (this.g.state == 'race') { I.blur(); this.open(0); } }; I.oninput = () => this.tell('ch'); I.onblur = () => scrollTo(0, 0);
    const vv = window.visualViewport, fit = () => e.style.setProperty('--vh', (vv?.height || innerHeight) + 'px'); vv?.addEventListener('resize', fit); addEventListener('resize', fit); fit();
    addEventListener('keydown', x => { if (x.target.tagName == 'INPUT') { if (x.key == 'Escape' && this.on) this.open(0); return; } if (x.code == 'Enter' && this.N.on && this.g.state == 'race') { x.preventDefault(); this.open(1); } }); }
  open(v) { const e = $('#chat'); this.on = !!v; if (!e) return; e.classList.toggle('on', this.on); if (this.on) { this.un = 0; this.clearB(); this.draw(1); if (!this.g.in.touch) $('input', e).focus(); } else $('input', e).blur(); this.badge(); }
  badge() { for (const b of document.querySelectorAll('.cbt')) b.dataset.n = this.un || ''; }
  draw(end) { this.badge(); const e = $('#chat'); if (!e || !this.on) return; const c = $('.cs', e), L = $('.cl', e); c.replaceChildren(this.tab()); if (end) { L.replaceChildren(...this.log.map(m => this.row(m))); if (!this.log.length) L.textContent = t('c_none'); L.scrollTop = 1e6; } }
  tab() { const T = document.createElement('table'); T.className = 'sct'; const h = T.insertRow(); for (const x of [t('c_score'), t('c_pts'), t('c_wins'), t('c_miss')]) { const c = document.createElement('th'); c.textContent = x; h.append(c); } this.board().forEach((o, i) => { const r = T.insertRow(); r.className = (o.me ? 'me ' : '') + (o.on ? '' : 'off'); [`${i + 1}. ${o.n}`, o.p, o.w, o.m].forEach(v => { r.insertCell().textContent = v; }); }); const p = document.createElement('caption'); p.textContent = t('c_how'); T.append(p); return T; }
}
