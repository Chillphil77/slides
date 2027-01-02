// The list of players for the owner, and the totals of what is used how often. Needs the password from the environment variable STATS_KEY.
import { list } from '@vercel/blob'; import { timingSafeEqual, createHash } from 'node:crypto'; import { read } from './_store.js';
const h = s => createHash('sha256').update(String(s)).digest();
export async function GET(req) {
  const k = process.env.STATS_KEY, H = { 'cache-control': 'no-store' }; if (!k) return Response.json({ error: 'nokey' }, { status: 503, headers: H });
  if (!timingSafeEqual(h(req.headers.get('x-key') || ''), h(k))) { await new Promise(r => setTimeout(r, 600)); return Response.json({ error: 'wrong' }, { status: 401, headers: H }); }
  const all = async prefix => { const P = [], out = []; let cursor; do { const r = await list({ prefix, cursor, limit: 1000 }); P.push(...r.blobs.map(b => b.pathname)); cursor = r.hasMore ? r.cursor : null; } while (cursor && P.length < 5000); for (let i = 0; i < P.length; i += 25) out.push(...await Promise.all(P.slice(i, i + 25).map(p => read(p).catch(() => null)))); return out.filter(Boolean); };
  const [P, N] = await Promise.all([all('p/'), all('n/')]), sum = {}; for (const r of N) for (const [k, n] of Object.entries(r.c || {})) { const q = sum[k] ||= [0, 0]; q[0] += n; q[1]++; }
  return Response.json({ players: P.map(({ id, ...r }) => ({ ...r, k: id.slice(0, 4) })), sum }, { headers: H });
}
