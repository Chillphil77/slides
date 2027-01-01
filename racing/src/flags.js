// Zurich flags: on house fronts, on tall masts along the bridges and the lake. The cloth blows with the wind of the city (see clo() in city.js)
import * as T from 'three'; import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const C = new T.Color(), BLUE = '#0b5fa8', WHITE = '#eceae2', RED = '#c9101c', CLOTH = .0012;
// a square of cloth in the yz plane, seamed edge, both sides; col(u, v) gives the colour, tri splits the cells on the diagonal
function cloth(h, n, y, z0, fn) {
  const P = [], N = [], A = [], w = h, put = (t, c) => { C.set(c); const g = .5 + .5 * 1; for (const s of [1, -1]) for (const [u, v] of s > 0 ? t : [t[0], t[2], t[1]]) { P.push(s * .003, y - v * h, z0 + u * w); N.push(s, 0, 0); const e = Math.min(u, 1 - u, v, 1 - v) < .012 ? .9 : 1; A.push(C.r * g * e, C.g * g * e, C.b * g * e, CLOTH); } };
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = [i / n, j / n], b = [(i + 1) / n, j / n], c = [(i + 1) / n, (j + 1) / n], d = [i / n, (j + 1) / n]; put([a, c, b], fn(i + .66, j + .33, n)); put([a, d, c], fn(i + .33, j + .66, n)); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('aC', new T.Float32BufferAttribute(A, 4)); return g; }
const ZH = (i, j) => i > j ? WHITE : BLUE, CH = (i, j, n) => { const u = Math.abs((Math.floor(i) + .5) / n - .5) * 32, v = Math.abs((Math.floor(j) + .5) / n - .5) * 32; return u < 10 && v < 3 || v < 10 && u < 3 ? WHITE : RED; };
const solid = (g, c, em = 0) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count, a = new Float32Array(n * 4); C.set(c); for (let i = 0; i < n; i++) a.set([C.r, C.g, C.b, em], i * 4); g.setAttribute('aC', new T.BufferAttribute(a, 4)); return g; };
const cyl = (r, R, h, x, y, z, c, n = 12) => solid(new T.CylinderGeometry(r, R, h, n).translate(x, y, z), c);
function mast(fn, H = 7.4) { const s = 1.7, r = [.036, .062]; return mergeGeometries([cyl(r[0], r[1], H, 0, H / 2, 0, '#d9dcdd'), cyl(.11, .125, .05, 0, .025, 0, '#8d9294', 16), cyl(.078, .09, .34, 0, .2, 0, '#b9bdbf'), solid(new T.SphereGeometry(.085, 14, 10).translate(0, H + .07, 0), '#c9a13a'), cyl(.012, .012, H * .78, .07, H * .58, 0, '#9fa3a4', 5), ...[H - .12, H - .12 - s].map(y => solid(new T.TorusGeometry(.055, .009, 6, 12).rotateX(Math.PI / 2).translate(0, y, .03), '#8f9496')), solid(new T.BoxGeometry(.05, .17, .05).translate(0, 1.15, .07), '#777c7e'), cloth(s, 16, H - .1, .055, fn)]); }
function arm(fn) { return mergeGeometries([solid(new T.CylinderGeometry(.021, .026, 1.95, 10).rotateX(Math.PI / 2).translate(0, .02, .92), '#d8d9d6'), solid(new T.SphereGeometry(.042, 10, 8).translate(0, .02, 1.92), '#c9a13a'), solid(new T.BoxGeometry(.13, .26, .03).translate(0, .0, -.02), '#6f7476'), cloth(1.25, 16, -.02, .42, fn)]); }
export const FL_REACH = { 68: 420, 74: 420, 76: 190, 77: 190 };
export const flagKits = () => ({ 68: mast(ZH), 74: mast(CH), 76: arm(ZH), 77: arm(CH) });
const BR = [[[124, 486], [-48, 531]], [[-49, 555], [142, 510]], [[-54, 264], [62, 158]], [[-45, -3], [1, -26]], [[-48, -598], [61, -580]], [[62, -604], [-42, -619]], [[-1, -810], [-78, -779]], [[-359, -697], [-483, -685]], [[-574, -549], [-509, -505]]];
export function placeFlags(W, by, add) {
  const t = W.track, hs = (x, z) => { const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5; return s - Math.floor(s); }, done = [];
  // every second house flag is now the one of the city, the others keep the white cross
  const old = by[21] || []; by[21] = []; for (const p of old) { const r = hs(p[0], p[2]); if (r > .72) continue; const k = r < .45 ? 76 : 77; p.t = k; (by[k] ||= []).push(p); } if (!by[21].length) delete by[21];
  // masts along the railings of the bridges: blue and white on the inner ones, the red one now and then
  let n = 0; for (const [a, b] of BR) { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, m = Math.max(2, Math.round(L / 24)); for (const s of [-1, 1]) for (let i = 0; i < m; i++) { const u = L * (i + .5) / m; let x = a[0] + ux * u, z = a[1] + uz * u, r = 0; while (r < 16 && t.sd(x, z, 1) > .42) { r += .12; x = a[0] + ux * u - uz * s * r; z = a[1] + uz * u + ux * s * r; }
    if (r >= 16 || r < 2 || t.sd(x, z, 0) < .5 || done.some(d => Math.hypot(d[0] - x, d[1] - z) < 14)) continue; done.push([x, z]); const p = add(n++ % 3 == 2 ? 74 : 68, x, z, 2.55 + hs(x, z) * .5); W.addSolid(p, .13); } }
  // the landing stage square at the lake and the square in front of the main station
  for (const [x0, z0, k, yaw, n2] of [[-128, 556, 11, 1.45, 5], [-188, -628, 9, 1.35, 4]]) for (let i = 0; i < n2; i++) { const e = (i - (n2 - 1) / 2) * k; let x = x0 + Math.sin(yaw) * e, z = z0 + Math.cos(yaw) * e; if (t.sd(x, z, 0) < .6 || t.sd(x, z, 1) < .6) continue; const p = add(i % 2 ? 74 : 68, x, z, 2.55 + hs(x, z) * .5); W.addSolid(p, .13); }
  W.flagN = [by[76]?.length, by[77]?.length, by[68]?.length, by[74]?.length]; }
