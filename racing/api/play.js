// Counts one visit or one drive for a player. One small private file per device: name, how often, when, where.
import { put } from '@vercel/blob'; import { read } from './_store.js';
const clean = s => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 24);
export async function POST(req) {
  const o = req.headers.get('origin'); if (o && new URL(o).host != req.headers.get('host')) return new Response(null, { status: 403 });
  let b; try { b = JSON.parse((await req.text()).slice(0, 600)); } catch { return new Response(null, { status: 400 }); }
  if (!/^[a-z0-9]{16,24}$/.test(b?.id) || !['open', 'drive', 'time', 'crash'].includes(b.t)) return new Response(null, { status: 400 });
  const p = `p/${b.id}.json`, now = new Date().toISOString(); let r = await read(p); r ||= { id: b.id, first: now, visits: 0, drives: 0, min: 0, w: {}, m: {} };
  if (b.t != 'time' && r.last && Date.now() - new Date(r.last) < 1500) return new Response(null, { status: 429 });
  r.name = clean(b.name) || r.name || ''; r.dev = ['iPhone', 'iPad', 'Android', 'Mac', 'PC'].includes(b.dev) ? b.dev : ''; r.last = now;
  if (b.t == 'open') r.visits++; else if (b.t == 'crash') { r.cr = (r.cr || 0) + 1; r.cl = clean(b.w) + ' ' + clean(b.m); } else if (b.t == 'time') r.min += Math.min(6, Math.max(0, +b.min || 0));
  else { r.drives++; if (/^[a-z_]{3,12}$/.test(b.w)) r.w[b.w] = (r.w[b.w] || 0) + 1; if (/^[a-z]{3,9}$/.test(b.m)) r.m[b.m] = (r.m[b.m] || 0) + 1; }
  await put(p, JSON.stringify(r), { access: 'private', allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 }); return new Response(null, { status: 204 });
}
