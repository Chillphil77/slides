// Scanned statues on the squares of the cities: real sculptures (Sketchfab, CC0 / CC BY 4.0), set on stone plinths beside the road.
import * as T from 'three'; import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { patch, WP, NOISE } from './world.js'; import { mesh, tex } from './load.js'; import { LITPARS } from './car.js'; import { bake } from './street.js';
const TAU = Math.PI * 2;
// which statue stands near which place: [place, statue, scale]
const PLAN = {
  zurich: [['Bürkliplatz', 'st_lion', 1.25], ['Bürkliplatz', 'st_lion', 1.25], ['Paradeplatz', 'st_hunt', 1], ['Opernhaus', 'st_poly', 1], ['Bahnhof', 'st_barye', 1.1]],
  paris: [['Concorde', 'st_barye', 1.4], ['Concorde', 'st_hunt', 1.1], ['Louvre', 'st_poly', 1.1], ['Louvre', 'st_barye', 1.3], ['Eiffel', 'st_lion', 1.3], ['Notre', 'st_poly', 1]],
  rome: [['Colosseo', 'st_poly', 1.15], ['Colosseo', 'st_lion', 1.3], ['Vittoriano', 'st_lion', 1.4], ['Vittoriano', 'st_barye', 1.3], ['San Pietro', 'st_poly', 1.2], ['Popolo', 'st_lion', 1.3]],
  nyc: [['Library', 'st_lion', 1.4], ['Bryant', 'st_lion', 1.4], ['Grand Central', 'st_poly', 1.1], ['Times', 'st_hunt', 1], ['Rockefeller', 'st_barye', 1.2]]
};
const PLINTH = { st_lion: [1.25, 1.9, 2.5], st_poly: [2.0, 1.5, 2.6], st_barye: [1.6, 1.7, 2.9], st_hunt: null };
function plinth(w, h, l) { const b = (x, y, z, y0) => new T.BoxGeometry(x, y, z).translate(0, y0 + y / 2, 0); return mergeGeometries([b(w + .75, .16, l + .75, 0), b(w + .45, .16, l + .45, .16), b(w + .24, .14, l + .24, .32), b(w, h - .74, l, .46), b(w + .16, .09, l + .16, h - .28), b(w + .3, .19, l + .3, h - .19)]); }
export async function statues(W) {
  const plan = PLAN[W.id], S = W.M.spots || []; if (!plan) return; const [H, map] = await Promise.all([mesh('world/stat.msh'), tex('tex/stat.webp', { srgb: true })]), t = W.track, nt = W.night ? 1 : 0;
  const lit = (m, k, g) => patch(m, 'sta' + k + nt, s => { WP(s); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; ${LITPARS} ${NOISE}`).replace('#include <map_fragment>', '#include <map_fragment>\n' + g).replace('#include <emissivemap_fragment>', `vec3 wn=inverseTransformDirection(normal,viewMatrix); totalEmissiveRadiance+=(lampLight(vW,wn)+${nt ? 'vec3(1.,.72,.42)*.32*max(0.,.45-wn.y*.55)' : 'vec3(0.)'})*diffuseColor.rgb;`); });
  const M = lit(new T.MeshStandardMaterial({ map, roughness: .74 }), 'm', ''), Q = lit(new T.MeshStandardMaterial({ color: 0xaaa294, roughness: .82 }), 'p', 'float gn=vn(vW.xz*46.+vW.y*61.),st=fbm(vec2(vW.x+vW.z,vW.y*.35)*1.7); diffuseColor.rgb*=.62+.34*fbm(vW.xz*1.3+vW.y*1.7)+.16*gn; diffuseColor.rgb*=1.-.34*smoothstep(.46,.78,st);');
  const P = n => H.parts.find(p => p.name == n), geo = {}, G = n => geo[n] ||= [bake(P(n)), bake(P(n + '_l'))], done = []; W.stat = done;
  const free = (x, z, r) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const p of W.solid.get((Math.floor(x / 8) + i) * 10007 + Math.floor(z / 8) + j) || []) if ((p[0] - x) ** 2 + (p[2] - z) ** 2 < (r + (p.r || .3) + .4) ** 2) return 0; return done.every(q => (q.x - x) ** 2 + (q.z - z) ** 2 > 196); };
  const wy = W.M.water?.y ?? W.M.water?.[0]?.y ?? -1e9;
  plan.forEach(([nm, k, sc], n) => { const q = S.find(s => s[0].includes(nm)); if (!q) return; const pl = PLINTH[k], R = (pl ? Math.max(pl[0], pl[2]) / 2 + .4 : 1.9) * sc; let best = null, bv = 1e9;
    for (let i = 0; i < 900; i++) { const a = i * 2.39996, r = 5 + 3.1 * Math.sqrt(i), x = q[1] + Math.sin(a) * r, z = q[2] + Math.cos(a) * r, d = t.sd(x, z, 0), w = t.sd(x, z, 1); if (d < R + 1.3 || w < R + 1.6) continue; const y = t.y(x, z); if (y < wy + .5) continue; if ([0, 1, 2, 3].some(j => Math.abs(t.y(x + Math.sin(j * TAU / 4) * R, z + Math.cos(j * TAU / 4) * R) - y) > .35) || !free(x, z, R)) continue; const v = r + Math.max(0, d - R - 5) * 4; if (v < bv) { bv = v; best = [x, y, z]; } }
    if (!best) return; const [x, y, z] = best, e = 1.5, h = Math.atan2(t.sd(x - e, z, 0) - t.sd(x + e, z, 0), t.sd(x, z - e, 0) - t.sd(x, z + e, 0)) + (k == 'st_lion' ? .25 : k == 'st_barye' || k == 'st_hunt' ? Math.PI / 2 : .4), g = new T.Group(); g.position.set(x, y - .12, z); g.rotation.y = h; g.scale.setScalar(sc);
    if (pl) { const m = new T.Mesh(geo['p' + k] ||= plinth(...pl), Q); m.castShadow = m.receiveShadow = true; g.add(m); } const L = new T.LOD(), y0 = pl ? pl[1] - .02 : 0; L.position.y = y0; G(k).forEach((b, i) => { const m = new T.Mesh(b, M); m.castShadow = m.receiveShadow = true; L.addLevel(m, i ? W.q.lod ? 16 : 34 : 0); }); g.add(L); W.group.add(g);
    const c = pl ? [pl[0] / 2 + .3, pl[2] / 2 + .3] : [1, 1.5]; for (const u of [-1, 0, 1]) { const o = u * Math.max(0, Math.max(...c) - Math.min(...c)) * sc, s = pl ? Math.sin(h) * o : Math.cos(h) * o, f = pl ? Math.cos(h) * o : -Math.sin(h) * o; W.addSolid(Object.assign([x + s, y, z + f, 0, 0], { t: 'tree' }), Math.min(...c) * sc); } done.push({ n: nm, k, x, z, h }); });
}
