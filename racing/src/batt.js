// Batteries of everything that drives on electricity: runs down with distance and throttle, and is not always full when you take it.
import { t } from './text.js';
const rnd = (x, z) => { const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return s - Math.floor(s); };
// p = a parked thing or a body of the traffic; scooters stand around all day: one in eight is flat, one in five nearly so
export const batOf = (p, x, z, pool) => p?.bat ?? (() => { const r = rnd(x, z), q = rnd(z, x), b = pool ? r < .125 ? q * .008 : r < .32 ? .04 + q * .14 : .25 + q * .75 : .35 + q * .65; if (p) p.bat = b; return b; })();
export const pct = b => Math.max(0, b < .01 ? 0 : Math.round(b * 100)) + '\u00a0%';
// throttle that is left over after the battery had its say
export function drain(g, e, th, dt) { const L = e.loan, v = e.v; if (L?.bat == null) return th; const was = L.bat; L.bat = Math.max(0, was - (Math.abs(v.speed) * (.35 + .65 * th) + th * 1.5) * dt / L.rng); const low = a => was > a && L.bat <= a; if (low(.15)) { g.ui.toast(t('bt_low')); beep(g, 2, 880); } if (L.bat < .01) { if (was >= .01 || !L.flat0) { L.flat0 = 1; g.ui.toast(t(L.tr ? 'bt_dead2' : 'bt_dead'), 4); beep(g, 3, 520); } return v.speed < 1.9 ? th * .35 : 0; /* only pushing with the foot is left */ } return L.bat < .1 ? th * (.35 + L.bat * 6.5) : th; }
function beep(g, n, f) { const S = g.snd, c = S?.c; if (!c) return; for (let i = 0; i < n; i++) { const o = c.createOscillator(), a = c.createGain(), t0 = c.currentTime + i * .17; o.type = 'square'; o.frequency.value = f; a.gain.setValueAtTime(0, t0); a.gain.linearRampToValueAtTime(.07, t0 + .008); a.gain.setValueAtTime(.07, t0 + .085); a.gain.linearRampToValueAtTime(0, t0 + .1); o.connect(a).connect(S.fx); o.start(t0); o.stop(t0 + .12); } }
