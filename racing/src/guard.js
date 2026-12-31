// Phones restart a page that needs too much memory. The game notices, goes on with lighter graphics and offers to continue the same drive.
const get = k => { try { return JSON.parse(localStorage[k] || 'null'); } catch { return null; } }, put = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage[k] = JSON.stringify(v); } catch { } };
const DOWN = { ultra: 'high', high: 'mid', mid: 'low', low: 'mini', mini: 'mini' };
export const guard = {
  cap: null, back: null, r: null,
  // at the start: a drive that was never left means the page died in it
  init() { const r = get('b_run'), c = get('b_cap'), day = 864e5; put('b_run', null); this.cap = c && Date.now() - c.t < 21 * day ? c.v : null; if (!r || Date.now() - r.t > day / 2) return; this.cap = DOWN[r.tier] || 'low'; put('b_cap', { v: this.cap, t: Date.now() }); r.n = (r.n || 0) + 1; this.back = r; },
  on(o, tier, st) { const n = this.r?.n || 0; let c; try { c = o.mp ? null : JSON.parse(JSON.stringify(o)); } catch { } this.r = { o: c, w: o.w, tier: tier == 'low' && this.cap == 'mini' ? 'mini' : tier, st, n, t: Date.now() }; put('b_run', this.r); },
  free() { this.cap = null; put('b_cap', null); },
  off() { if (this.r) this.r.n = 0; put('b_run', null); },
  hide(h) { if (h) put('b_run', null); else if (this.r?.live) put('b_run', { ...this.r, t: Date.now() }); },
  lower(t) { const L = ['mini', 'low', 'mid', 'high', 'ultra'], c = this.cap; return c && L.indexOf(c) < L.indexOf(t) ? c : t; }
};
