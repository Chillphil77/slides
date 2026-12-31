import { get, put, list, del } from '@vercel/blob';
export const read = async p => { try { const f = await get(p, { access: 'private', useCache: false }); return f?.stream ? JSON.parse(await new Response(f.stream).text()) : null; } catch (e) { if (e?.name == 'BlobNotFoundError') return null; throw e; } };
// short-lived notes two devices leave for each other until they are connected directly
export const write = (p, o) => put(p, JSON.stringify(o), { access: 'private', allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
export const all = async (prefix, limit = 40) => (await list({ prefix, limit })).blobs.map(b => ({ p: b.pathname, t: +new Date(b.uploadedAt) }));
export const drop = p => del(p);
