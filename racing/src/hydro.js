// Lowrider hydraulics: a tap makes the front hop (in rhythm higher and higher), with the wheel turned one side goes up, with the brake the back;
// holding the button raises or drops the whole car.
import { t } from './text.js';
const cl = (x, a, b) => x < a ? a : x > b ? b : x, UP = .17;
export const low = e => !e?.loan && !!e?.v?.sp?.hyd;
export function hydro(g, e, dt, want) {
  const v = e.v, H = e.hy ||= { h: [0, 0, 0, 0], w: [0, 0, 0, 0], t: [0, 0, 0, 0], a: 0, va: 0, b: 0, vb: 0, up: 0, hold: 0, on: false, q: 0, n: 0, lt: 9, top: 0, zr: Math.abs(e.geo.wheels.r.y) || 1.5, zf: Math.abs(e.geo.wheels.f.y) || 1.5 };
  const S = g.snd.c ? g.snd : {}, off = g.foot?.on || v.tum || v.air || g.dmg?.dead, vol = .3; if (off) want = false; H.lt += dt;
  if (want && !H.on) { H.on = true; H.hold = 0; const st = Math.abs(I(g)) > .35 ? Math.sign(I(g)) : 0, back = v.brk > .4 && v.speed < 4; H.n = H.lt < .95 ? H.n + 1 : 1; H.lt = 0; const P = Math.min(1, .52 + H.n * .12);
    if (st) { const s = st > 0 ? 1 : 0; /* wheel turned right: the right side */ H.t[s] = H.t[s + 2] = UP; H.t[1 - s] = 0; H.t[3 - s] = 0; H.sd = 2.4; H.w[s] += 1.7; H.w[s + 2] += 1.3; }
    else if (back) { H.t[2] = H.t[3] = UP; H.sd = 1.5; H.w[2] += 1.6; H.w[3] += 1.6; if (H.b < .02) H.vb = 1.02 * P; }
    else { H.t[0] = H.t[1] = UP; H.sd = 1.5; H.w[0] += 1.8; H.w[1] += 1.8; if (H.a < .03) H.va = 1.12 * P * (v.speed > 12 ? .6 : 1); }
    S.puff?.(0, .30, vol * .9, 'bandpass', 900, 2100, 3.2); S.puff?.(.02, .16, vol, 'highpass', 3000, 1200); }
  else if (want) { H.hold += dt; if (H.hold > .42 && !H.q) { H.q = 1; H.up = H.up ? 0 : 1; H.t.fill(H.up ? UP : 0); H.sd = 0; S.puff?.(0, .7, vol, 'bandpass', H.up ? 420 : 1400, H.up ? 980 : 380, 4); g.ui.toast(t(H.up ? 'hyup' : 'hydn'), 1.2); } }
  else { H.on = false; H.q = 0; }
  if (H.sd > 0) { H.sd -= dt; if (H.sd <= 0) H.t.fill(H.up ? UP : 0); }
  for (let i = 0; i < 4; i++) { H.w[i] += (170 * (H.t[i] - H.h[i]) - 10.5 * H.w[i]) * dt; H.h[i] = cl(H.h[i] + H.w[i] * dt, -.015, UP + .05); }
  const fall = (k, w, c) => { if (H[w] || H[k] > 0) { H[w] -= 4.3 * dt; H[k] += H[w] * dt; H.top = Math.max(H.top, H[k]); if (H[k] <= 0) { const q = -H[w]; H[k] = 0; H[w] = 0; if (q > .25) { S.thump?.(cl(q * .6, .15, .9)); g.shake = Math.max(g.shake || 0, cl(q * .10, .03, .16)); H.w[c] -= q * .9; H.w[c + 1] -= q * .9; const f = g.fx, s = Math.sin(v.h), o = Math.cos(v.h), z = c ? -H.zr : H.zf; if (f?.add && q > .5) for (const x of [-.75, .75]) f.add(v.x + s * z + o * x, v.y + .05, v.z + o * z - s * x, 0, .5, 0, .6, .5, 1.6, 0); } if (H.n > 3 && H.lt > .2) { H.best = Math.max(H.best || 0, H.n); } } } };
  fall('a', 'va', 0); fall('b', 'vb', 2);
  if (H.lt > 1.4 && H.best) { const n = H.best, c = Math.min(200, n * 10); H.best = 0; if (!g.mp) { g.save.cash += c; g.persist(); } g.ui.toast(t('hyn').replace('#', n) + (g.mp ? '' : `, +${c} Cr`), 2); }
}
const I = g => g.in?.st || 0;
// adds the stance to the drawn state (so mirrors, cockpit and replay see it too)
export function lift(e, s) { const H = e.hy; if (!H) return; const [l, r, L, R] = H.h; s.hv += (l + r + L + R) * .25; s.p -= ((l + r) - (L + R)) * .5 / (H.zf + H.zr); s.r += ((l + L) - (r + R)) * .5 / 1.5; const a = H.a - H.b; if (a) { s.gp -= a; s.y += a > 0 ? Math.sin(a) * H.zr : Math.sin(-a) * H.zf; } }
