import * as T from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { inflateSync } from 'three/examples/jsm/libs/fflate.module.js';
import { MeshoptDecoder as M } from 'meshoptimizer/decoder';
import { own as home } from './web.js';
export const BASE = new URL('./assets/', document.baseURI).href;
// On the game's own address the saved files are read straight from the device's store. The service worker leaves these requests alone:
// on iPhone it shares its memory with the page, and every file would be held twice.
const ST = home() && self.caches ? Promise.race([(async () => { const c = await caches.open('bleifuss-1'), r = await c.match(new URL('./offline.json', document.baseURI).href); return { c, l: await (r || await fetch(new URL('./offline.json', document.baseURI))).json() }; })().catch(() => null), new Promise(r => setTimeout(r, 2500, null))]) : null;
// bytes of the current loading screen: expected and arrived
// The list of files is known before the first one is asked for, so the total stands from the start and never moves; anything unplanned is not counted.
const kf = u => /\.(msh|wld|hdr)$/.test(u) ? u + '.json' : u;
export const mb = { t: 0, b: 0, net: 0, P: new Map(), H: new Map(),
  plan(l, sz) { const H = this.H, keep = new Set(); for (const [u, e] of AH) if (e.p) keep.add(kf(u)); for (const k of cache.keys()) keep.add(kf(k.replace(/^i:|@$/g, ''))); for (const k of [...H.keys()]) if (!keep.has(k)) H.delete(k); this.P = new Map(); this.t = this.b = this.net = 0; for (const u of l) { const k = kf(u), n = sz?.[k]; if (!n || this.P.has(k)) continue; this.P.set(k, n); this.t += n; this.b += Math.min(n, H.get(k) || 0); } },
  put(k, v) { const a = this.H.get(k) || 0, n = this.P.get(k); if (v <= a) return; this.H.set(k, v); if (n) this.b += Math.min(n, v) - Math.min(n, a); } };
// big files report while they arrive, straight into one buffer of the known size
const body = async (r, n, add) => { if (!n || n < 6e5 || !r.body) { const b = await r.arrayBuffer(); add(n || b.byteLength); return b; } const q = r.body.getReader(), o = new Uint8Array(n), X = []; let i = 0; for (; ;) { const { done, value: v } = await q.read(); if (done) break; if (!X.length && i + v.length <= n) o.set(v, i); else X.push(v); i += v.length; add(v.length); } if (i == n && !X.length) return o.buffer; return new Blob([X.length ? o.subarray(0, i - X.reduce((a, v) => a + v.length, 0)) : o.subarray(0, i), ...X]).arrayBuffer(); };
const pull = async (u, o) => { const s = ST && await ST, n = s?.l['assets/' + u]?.[1] || 0; let k = 0; const add = v => { k += v; mb.put(u, k); progress.cb?.(); }; const r = await net(u, o); if (!r.ok) throw Error(u + ' ' + r.status); const b = await body(r, n, add); mb.put(u, 1e9); progress.cb?.(); return b; };
const net = async (u, o) => { const s = ST && await ST, h = s?.l['assets/' + u]?.[0]; if (!h) return fetch(BASE + u, o); const k = BASE + u + '?v=' + h; return await s.c.match(k).catch(() => null) || (mb.net = 1, fetch(k, o)); };
// Unpacked pictures are 4 to 16 MB each: only a few exist at any time, and each goes to the graphics card at once.
const gate = n => { let k = 0; const Q = []; return async f => { if (k >= n) await new Promise(r => Q.push(r)); k++; try { return await f(); } finally { setTimeout(() => { k--; Q.shift()?.(); }, 0); } }; };
const pic = gate(3), box = gate(2); let R = null; export const gpu = r => R = r;
const cache = new Map(); export const progress = { n: 0, d: 0, cb: null };
const track = p => { progress.n++; progress.cb?.(); return p.finally(() => { progress.d++; progress.cb?.(); }); };
const once = (k, f) => { if (!cache.has(k)) cache.set(k, track(f()).catch(e => { cache.delete(k); throw e; })); return cache.get(k); };
export const drop = pre => { for (const k of [...cache.keys()]) if (k.startsWith(pre)) cache.delete(k); };
const b64 = s => { if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s).buffer; s = atob(s); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; };
// "~1:" marks deflate + basE91, everything else is base64
const A91 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,./:;<=>?@[]^_`{|}~ ', T91 = new Uint8Array(128); for (let i = 0; i < 91; i++) T91[A91.charCodeAt(i)] = i;
const b91 = s => { const L = s.length, o = new Uint8Array(L * 7 >> 3); let n = 0, q = 0, k = 0, i = 3; for (; i + 1 < L; i += 2) { const v = T91[s.charCodeAt(i)] + T91[s.charCodeAt(i + 1)] * 91; q |= v << k; k += (v & 8191) > 88 ? 13 : 14; do { o[n++] = q; q >>= 8; k -= 8; } while (k > 7); } if (i < L) o[n++] = q | T91[s.charCodeAt(i)] << k; return o.subarray(0, n); };
const unpack = async s => { if (!s.startsWith('~1:')) return b64(s); const b = b91(s); if (self.DecompressionStream) try { return await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer(); } catch { } const r = inflateSync(b); return r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength); };
// the short voice clips of one speaker share a file
const PAK = new Map(), pak = (k, n) => { let p = PAK.get(k); if (!p) { p = net('snd/' + k + '.pak.json').then(r => { if (!r.ok) throw Error(k + ' ' + r.status); return r.json(); }); p.catch(() => PAK.delete(k)); PAK.set(k, p); } return p.then(d => { if (!d[n]) throw Error(k + ' ' + n); return b64(d[n]); }); };
const raw = async (u, o) => { const v = /^snd\/(pol_[a-z]+|en)_(\w+)\.mp3$/.exec(u); if (v) return pak(v[1], v[2]); const bin = /\.(msh|wld|hdr)$/.test(u), b = await pull(u + (bin ? '.json' : ''), o); return bin ? box(async () => unpack(JSON.parse(new TextDecoder().decode(b)))) : b; };
// files fetched ahead of time while the menu is open; each is handed over once
const AH = new Map(); let AQ = [], an = 0;
const pump = () => { while (an < 5 && AQ.length) { const u = AQ.shift(), e = AH.get(u); if (!e || e.p) continue; an++; e.c = new AbortController(); e.p = raw(u, { signal: e.c.signal }).catch(() => null).finally(() => { an--; pump(); }); } };
export const ahead = l => { const S = new Set(l); for (const [u, e] of AH) if (!S.has(u)) { e.c?.abort(); AH.delete(u); } AQ = []; for (const u of S) { if (!AH.has(u)) { if (cache.has(u) || cache.has('i:' + u)) continue; AH.set(u, {}); } if (!AH.get(u).p) AQ.push(u); } pump(); };
export const rush = l => { for (const u of l) if (!cache.has(u) && !cache.has('i:' + u) && !AH.get(u)?.p) { const e = { c: new AbortController() }; e.p = raw(u, { signal: e.c.signal }).catch(() => null); AH.set(u, e); } };
export async function getBuf(u) { const e = AH.get(u); if (e) { AH.delete(u); const b = e.p && await e.p; if (b) return b; } for (let i = 0; ; i++) try { return await raw(u); } catch (e) { if (i > 2) throw e; await new Promise(r => setTimeout(r, 500 * (i + 1))); } }
// .msh/.wld container: 'MSH1' + u32 header length + JSON + meshopt chunks
export const mesh = u => once(u, async () => {
  const [b] = await Promise.all([getBuf(u), M.ready]); const n = new DataView(b).getUint32(4, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 8, n))), o = 8 + n;
  const dec = (c, s, d, f) => { const t = new Uint8Array(c * s); M[f](t, c, s, new Uint8Array(b, o + d[0], d[1])); return t; };
  for (const p of H.parts) { p.vb = dec(p.nv, p.stride, p.v, 'decodeVertexBuffer'); p.ib = new Uint32Array(dec(p.ni, 4, p.i, 'decodeIndexBuffer').buffer); if (p.nv < 65536) p.ib = new Uint16Array(p.ib); }
  for (const k in H.bins || {}) { const x = H.bins[k]; if (!x.n) { H.bins[k] = new Float32Array(0); continue; } const t = dec(x.cnt, 4, x.d, 'decodeVertexBuffer'); H.bins[k] = x.t == 'u1' ? new Uint8Array(t.buffer, 0, x.n) : x.t == 'u2' ? new Uint16Array(t.buffer, 0, x.n) : new Float32Array(t.buffer, 0, x.n); }
  return H; });
// Decoded pictures are large (16 MB for 2048 x 2048): each is closed as soon as the graphics card has it. On phones the big atlases load at half size.
export const small = { on: false, all: 0 }; const ALL = /^(tex|world|cock)\/(?!.*_(sdf|splat|d)\.)/, HALF = /^tex\/(lm_|b_|city_cars|site\.|graf|alps|karst|crowd|walk)|^car\/c\d+_body_n/, OWN = /^(tex\/stick\.|(car|cock|img)\/)/, LIVE = new Set();
export const own = t => (LIVE.add(t), t);
const shut = (k, im) => { cache.delete(k); im.close?.(); im._x = 1; };
export const image = (u, half = small.on && (HALF.test(u) || small.all && ALL.test(u))) => { const k = 'i:' + u + (half ? '@' : ''); return once(k, async () => { const b = await getBuf(u), o = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }, bl = new Blob([b], { type: 'image/webp' }); return pic(async () => { let im;
  try { im = await createImageBitmap(bl, o); if (half) try { const q = await createImageBitmap(im, { ...o, resizeWidth: im.width >> 1, resizeHeight: im.height >> 1, resizeQuality: 'high' }); im.close(); im = q; } catch { } } catch { im = new Image(); im.src = URL.createObjectURL(bl); await im.decode(); } im._k = k; return im; }); }); };
let aniso = 4; export const setAniso = a => aniso = a;
export async function tex(u, { srgb = false, repeat = false, flip = false, mip = true, half } = {}) { const im = await image(u, half); const t = new T.Texture(im); im._n = (im._n || 0) + 1; t.onUpdate = () => { t.onUpdate = null; if (!--im._n) shut(im._k, im); }; if (!OWN.test(u)) LIVE.add(t); t.flipY = false; t.premultiplyAlpha = false; t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.wrapS = t.wrapT = repeat ? T.RepeatWrapping : T.ClampToEdgeWrapping; t.generateMipmaps = mip; t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.anisotropy = aniso; if (flip) { t.wrapT = T.RepeatWrapping; t.repeat.set(1, -1); t.offset.set(0, 1); } t.needsUpdate = true; t.addEventListener('dispose', () => t._d = 1); if (R) setTimeout(() => { if (t.onUpdate && !t._d) try { R.initTexture(t); } catch { } }, 0); return t; }
// after a world is up: pictures that were only read, not shown
export const tidy = async () => { for (const k of [...cache.keys()]) if (/^world\/.*\.(wld|msh)$/.test(k)) cache.delete(k); for (const [k, p] of [...cache]) if (k.startsWith('i:')) { const im = await p.catch(() => 0); if (im && !im._n && !im._x) shut(k, im); } };
// after a world is left: its textures and files
export const wipe = () => { for (const t of LIVE) { t.dispose(); t.version = 0; } LIVE.clear(); for (const k of [...cache.keys()]) if (/^(i:)?(world|tex|sky)\//.test(k) && !/routes|sky\.json|mocap/.test(k)) cache.delete(k); };
export async function pixels(u, s) { const im = await image(u); const c = document.createElement('canvas'); c.width = s || im.width; c.height = s || im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, c.width, c.height); const d = x.getImageData(0, 0, c.width, c.height); c.width = c.height = 0; setTimeout(() => { if (!im._n && !im._x) shut(im._k, im); }, 0); return d; }
// texture array: rgb images + optional mask into alpha
export async function texArray(list, size, srgb) { const n = list.length, d = new Uint8Array(size * size * 4 * n);
  await Promise.all(list.map(async ([a, m], i) => { const p = await pixels(a, size); d.set(p.data, size * size * 4 * i); if (m) { const q = (await pixels(m, size)).data; for (let k = 0, o = size * size * 4 * i + 3; k < q.length; k += 4, o += 4) d[o] = q[k]; } }));
  const t = new T.DataArrayTexture(d, size, size, n); t.format = T.RGBAFormat; t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; t.needsUpdate = true; t.onUpdate = () => { t.onUpdate = null; t.source.data = { data: null, width: size, height: size, depth: n }; }; LIVE.add(t); return t; }
export const hdr = u => once(u, async () => { const p = new HDRLoader().parse(await getBuf(u)); const t = new T.DataTexture(p.data, p.width, p.height, T.RGBAFormat, p.type); t.colorSpace = T.LinearSRGBColorSpace; t.mapping = T.EquirectangularReflectionMapping; t.minFilter = t.magFilter = T.LinearFilter; t.flipY = true; t.needsUpdate = true; return t; });
export const json = u => once(u, async () => JSON.parse(new TextDecoder().decode(await getBuf(u))));
