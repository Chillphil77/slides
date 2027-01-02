// Counts one visit or one drive for a player. One small private file per device: name, how often, when, where.
// What is used how often (cars, places, missions, settings) goes into a second file without the name; the owner only sees the totals.
import { createHash } from 'node:crypto'; import { put } from '@vercel/blob'; import { read } from './_store.js';
const clean = s => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 24), no = s => new Response(null, { status: s });
const KEY = /^(world|car|tod|mode|track|land|opt|act|mis|ok|ko|no|spot|page):[\p{L}\p{N} _=.,:&'’()/!–-]{1,60}$/u, save = (p, r) => put(p, JSON.stringify(r), { access: 'private', allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
const add = (r, c, max) => { r.c ||= {}; let n = Object.keys(r.c).length; for (const [k, v] of Object.entries(c).slice(0, 60)) { if (!KEY.test(k) || !(v > 0)) continue; if (!(k in r.c) && ++n > max) continue; r.c[k] = (r.c[k] || 0) + Math.min(200, Math.round(v)); } };
export async function POST(req) {
  const o = req.headers.get('origin'); if (o && new URL(o).host != req.headers.get('host')) return no(403);
  const s = await req.text(); if (s.length > 6000) return no(413); let b; try { b = JSON.parse(s); } catch { return no(400); }
  // the guide: only that a page was opened, no device, no name
  if (b?.t == 'page') { if (!o || !['de', 'en'].includes(b.l)) return no(400); const p = `n/page${Math.random() * 8 | 0}.json`, r = await read(p) || {}; add(r, { ['page:' + b.l]: 1 }, 40); await save(p, r); return no(204); }
  if (!/^[a-z0-9]{16,24}$/.test(b?.id) || !['open', 'drive', 'time', 'crash', 'n'].includes(b.t)) return no(400);
  if (b.t == 'n') { if (!b.c || typeof b.c != 'object') return no(400); const p = `n/${createHash('sha256').update('n' + b.id).digest('hex').slice(0, 24)}.json`, r = await read(p) || {}; add(r, b.c, 700); await save(p, r); return no(204); }
  const p = `p/${b.id}.json`, now = new Date().toISOString(); let r = await read(p); r ||= { id: b.id, first: now, visits: 0, drives: 0, min: 0, w: {}, m: {} };
  if (b.t != 'time' && r.last && Date.now() - new Date(r.last) < 1500) return no(429);
  r.name = clean(b.name) || r.name || ''; r.dev = ['iPhone', 'iPad', 'Android', 'Mac', 'PC'].includes(b.dev) ? b.dev : ''; r.last = now;
  if (b.t == 'open') r.visits++; else if (b.t == 'crash') { r.cr = (r.cr || 0) + 1; r.cl = clean(b.w) + ' ' + clean(b.m); } else if (b.t == 'time') r.min += Math.min(6, Math.max(0, +b.min || 0));
  else { r.drives++; if (/^[a-z_]{3,12}$/.test(b.w)) r.w[b.w] = (r.w[b.w] || 0) + 1; if (/^[a-z]{3,9}$/.test(b.m)) r.m[b.m] = (r.m[b.m] || 0) + 1; }
  await save(p, r); return no(204);
}
