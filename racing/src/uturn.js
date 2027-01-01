// a motorbike has no reverse gear: the rider stops, puts a foot down and walks the machine round in a tight half circle
import { t } from './text.js';
const ease = k => k * k * (3 - 2 * k);
export function uturn(g, e) {
  if (e.ut) return; const v = e.v; if (v.tum || v.air || g.pol?.hold) return; const tr = g.world.track, c = Math.cos(v.h), s = Math.sin(v.h), room = q => tr.sd ? Math.min(...[1.5, 3, 4.5].map(d => tr.sd(v.x + c * q * d + s * 1.2, v.z - s * q * d + c * 1.2, 1))) : 1;
  e.ut = { t: 0, a: 0, sd: room(1) >= room(-1) ? 1 : -1 }; v.gear = 1; g.ui.msg(t('kehr'), 1.2);
}
export function turning(g, e, dt) {
  const u = e.ut, v = e.v; if (v.tum || v.air || g.foot?.on) { e.ut = null; return; }
  if (!u.t && v.speed > 1.8) return; u.t += dt; const k = Math.min(1, u.t / 2), a = ease(k) * Math.PI, sp = 1.7 * Math.sin(Math.PI * Math.min(1, k * 1.02)) + .2; v.h += (a - u.a) * u.sd; u.a = a; v.r = 0; v.vx = Math.sin(v.h) * sp; v.vz = Math.cos(v.h) * sp; v.steer = -.55 * u.sd * Math.sin(Math.PI * k); if (k >= 1) e.ut = null;
}
