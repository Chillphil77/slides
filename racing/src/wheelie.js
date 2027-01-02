// Wheelie on the motorbike: hold the button and give gas, let go to bring the front wheel down. Past the balance point the bike goes over.
import { t } from './text.js';
const cl = (x, a, b) => x < a ? a : x > b ? b : x, BAL = .95, OVER = 1.16;
export const bike = e => e?.loan ? e.loan.k == 'moto' : !!e?.vis?.bk;
// four wheels and a saddle: the quad is ridden like a bike but does not lean, and it has a reverse gear
export const quad = e => !e?.loan && !!e?.vis?.bk?.q, lean = e => bike(e) && !quad(e);
export function wheelie(g, e, dt, want) {
  const v = e.v, W = e.wh ||= { a: 0, w: 0, t: 0, d: 0, top: 0 }, foot = g.foot?.on || g.pol?.hold || g.done || v.tum || v.air || g.dmg?.dead; if (foot || e.loan?.tr) { W.a = Math.max(0, W.a - dt * 2.4); W.w = 0; W.t = W.d = 0; return; }
  const hold = want && v.speed > 2.2, th = Math.max(v.thr, hold ? .25 : 0), steer = Math.abs(v.st || 0); let ac = 0;
  if (hold) ac += 4.4 * th * (1 - W.a / 1.05) * (W.a < .2 ? 1.5 : 1); if (hold || W.a > .001) ac -= 3.4 * Math.sin(BAL - W.a) * (hold && W.a < .1 ? .4 : 1); if (W.a > .02) { ac -= v.brk * 7 + (hold ? 0 : 1.1) + steer * 1.2; ac -= W.w * 1.9; }
  W.w += ac * dt; W.a += W.w * dt; if (W.a <= 0) { if (W.w < -1.1 && W.t > .3) { g.pol?.thud?.(cl(-W.w * .22, .2, .7)); g.shake = Math.max(g.shake || 0, cl(-W.w * .07, .04, .22)); } W.a = 0; W.w = 0; if (W.t > 1) land(g, W); W.t = W.d = W.top = 0; return; }
  if (W.a > .16) { W.t += dt; W.d += v.speed * dt; W.top = Math.max(W.top, W.a); v.st *= 1 - .55 * cl(W.a, 0, 1); }
  if (W.a > OVER) { W.a = W.w = W.t = W.d = 0; g.ui.toast(t('whover')); if (g.foot?.can && v.speed > 2.2) g.foot.bail(); else { v.vx *= .3; v.vz *= .3; } }
}
function land(g, W) { const m = Math.round(W.d), c = Math.round((W.t * 14 + m * .8) / 10) * 10, S = g.save, best = S.whl || 0; g.ui.msg(`Wheelie ${m} m`, 1.6); if (!g.mp) { S.cash += c; } if (m > best) S.whl = m; g.persist(); g.ui.toast(`${W.t.toFixed(1)} s, +${c} Cr${m > best && best ? ', ' + t('whbest') : ''}`); }
// tilts the bike round its back wheel
export function pose(R, a, h, zr) { if (!(a > .001)) return; R.rotation.x -= a; const b = zr * (1 - Math.cos(a)); R.position.y += zr * Math.sin(a); R.position.x -= Math.sin(h) * b; R.position.z -= Math.cos(h) * b; }
