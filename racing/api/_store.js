import { get } from '@vercel/blob';
export const read = async p => { try { const f = await get(p, { access: 'private', useCache: false }); return f?.stream ? JSON.parse(await new Response(f.stream).text()) : null; } catch (e) { if (e?.name == 'BlobNotFoundError') return null; throw e; } };
