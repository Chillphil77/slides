import * as T from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { MeshoptDecoder as M } from 'meshoptimizer/decoder';
export const BASE = new URL('./assets/', document.baseURI).href;
const cache = new Map(); export const progress = { n: 0, d: 0, cb: null };
const track = p => { progress.n++; progress.cb?.(); return p.finally(() => { progress.d++; progress.cb?.(); }); };
const once = (k, f) => { if (!cache.has(k)) cache.set(k, track(f()).catch(e => { cache.delete(k); throw e; })); return cache.get(k); };
export const drop = pre => { for (const k of [...cache.keys()]) if (k.startsWith(pre)) cache.delete(k); };
export async function getBuf(u) { for (let i = 0; ; i++) { const bin = /\.(msh|wld|hdr)$/.test(u); try { const r = await fetch(BASE + u + (bin ? '.json' : '')); if (!r.ok) throw Error(u + ' ' + r.status); if (!bin) return await r.arrayBuffer(); const s = atob(await r.json()), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; } catch (e) { if (i > 2) throw e; await new Promise(r => setTimeout(r, 500 * (i + 1))); } } }
// .msh/.wld container: 'MSH1' + u32 header length + JSON + meshopt chunks
export const mesh = u => once(u, async () => {
  const [b] = await Promise.all([getBuf(u), M.ready]); const n = new DataView(b).getUint32(4, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 8, n))), o = 8 + n;
  const dec = (c, s, d, f) => { const t = new Uint8Array(c * s); M[f](t, c, s, new Uint8Array(b, o + d[0], d[1])); return t; };
  for (const p of H.parts) { p.vb = dec(p.nv, p.stride, p.v, 'decodeVertexBuffer'); p.ib = new Uint32Array(dec(p.ni, 4, p.i, 'decodeIndexBuffer').buffer); if (p.nv < 65536) p.ib = new Uint16Array(p.ib); }
  for (const k in H.bins || {}) { const x = H.bins[k]; if (!x.n) { H.bins[k] = new Float32Array(0); continue; } const t = dec(x.cnt, 4, x.d, 'decodeVertexBuffer'); H.bins[k] = x.t == 'u1' ? new Uint8Array(t.buffer, 0, x.n) : x.t == 'u2' ? new Uint16Array(t.buffer, 0, x.n) : new Float32Array(t.buffer, 0, x.n); }
  return H; });
export const image = u => once('i:' + u, async () => { const b = await getBuf(u); const bl = new Blob([b], { type: 'image/webp' });
  try { return await createImageBitmap(bl, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch { const i = new Image(); i.src = URL.createObjectURL(bl); await i.decode(); return i; } });
let aniso = 4; export const setAniso = a => aniso = a;
export async function tex(u, { srgb = false, repeat = false, flip = false, mip = true } = {}) { const im = await image(u); const t = new T.Texture(im); t.flipY = false; t.premultiplyAlpha = false; t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.wrapS = t.wrapT = repeat ? T.RepeatWrapping : T.ClampToEdgeWrapping; t.generateMipmaps = mip; t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.anisotropy = aniso; if (flip) { t.wrapT = T.RepeatWrapping; t.repeat.set(1, -1); t.offset.set(0, 1); } t.needsUpdate = true; return t; }
export async function pixels(u, s) { const im = await image(u); const c = document.createElement('canvas'); c.width = s || im.width; c.height = s || im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, c.width, c.height); return x.getImageData(0, 0, c.width, c.height); }
// texture array: rgb images + optional mask into alpha
export async function texArray(list, size, srgb) { const n = list.length, d = new Uint8Array(size * size * 4 * n);
  await Promise.all(list.map(async ([a, m], i) => { const p = await pixels(a, size); d.set(p.data, size * size * 4 * i); if (m) { const q = (await pixels(m, size)).data; for (let k = 0, o = size * size * 4 * i + 3; k < q.length; k += 4, o += 4) d[o] = q[k]; } }));
  const t = new T.DataArrayTexture(d, size, size, n); t.format = T.RGBAFormat; t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; t.needsUpdate = true; return t; }
export const hdr = u => once(u, async () => { const p = new HDRLoader().parse(await getBuf(u)); const t = new T.DataTexture(p.data, p.width, p.height, T.RGBAFormat, p.type); t.colorSpace = T.LinearSRGBColorSpace; t.mapping = T.EquirectangularReflectionMapping; t.minFilter = t.magFilter = T.LinearFilter; t.flipY = true; t.needsUpdate = true; return t; });
export const json = u => once(u, async () => JSON.parse(new TextDecoder().decode(await getBuf(u))));
