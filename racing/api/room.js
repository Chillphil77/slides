// Introduces the players of one private game to each other. Each device keeps one small note under the game code
// (its connection offer or answer) and reads the notes of the others; the game itself then runs directly between the devices.
import { read, write, all, drop } from './_store.js';
const FRESH = 60000;
export async function POST(req) {
  const no = s => new Response(null, { status: s }), o = req.headers.get('origin'); if (o && new URL(o).host != req.headers.get('host')) return no(403);
  let b; try { const s = await req.text(); if (s.length > 48000) return no(413); b = JSON.parse(s); } catch { return no(400); }
  if (!/^[a-z0-9]{5}$/.test(b?.c) || !/^[a-z0-9]{12}$/.test(b.p)) return no(400); const dir = `r/${b.c}/`, me = dir + b.p + '.json', now = Date.now();
  if (b.x) { await drop(me).catch(() => { }); return no(204); }
  if (b.w) await write(me, { p: b.p, t: now, s: b.s && typeof b.s == 'object' ? b.s : {} });
  if (b.n) { const old = (await all('r/', 300).catch(() => [])).filter(f => now - f.t > 9e5).map(f => f.p); if (old.length) await drop(old).catch(() => { }); }
  const L = (await all(dir)).filter(f => f.p != me && now - f.t < FRESH).sort((a, b) => b.t - a.t).slice(0, 6), out = (await Promise.all(L.map(f => read(f.p).catch(() => null)))).filter(Boolean).map(r => ({ p: r.p, s: r.s?.[b.p] || null }));
  return Response.json({ o: out }, { headers: { 'cache-control': 'no-store' } });
}
