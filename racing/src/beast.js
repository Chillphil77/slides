// Four-legged animals with a real gait: every leg swings from hip and shoulder, folds at the knee and plants its foot,
// in the footfall order of the living animal (walk: four beats, faster: diagonal pairs). Runs in the vertex shader.
import * as T from 'three';
import { patch, WP } from './world.js'; import { LITPARS } from './car.js';
const f = (x, n = 3) => x < 0 ? '(' + (+x).toFixed(n) + ')' : (+x).toFixed(n);
// r/s: z of hind / fore leg; t: height of the joint; b: height below which everything is leg; k: knee height; w: half length of a leg along z
// A: swing angle when walking; hd: [z where the neck starts, z where the head ends, neck pivot height]; gz: how far the head goes down to graze; tail: [z, y]
export const KIND = {
  e: { r: -1.55, s: .45, t: 1.95, b: [1.45, .95], k: .72, w: [.95, .75], A: .25, fold: .42, hd: [.75, 1.35, 2.7], nod: .045, gz: .10, trunk: [1.72, 2.25, 1.9], ear: [.62, .85, 1.62], tail: [-2.2, 2.2], L: 2.5 },
  a: { r: -1.82, s: .58, t: 2.0, b: [1.45, .95], k: .72, w: [.62, .52], A: .25, fold: .42, hd: [.95, 1.45, 2.8], nod: .04, gz: .08, trunk: [2.12, 2.3, 2.0], ear: [.66, .7, 1.75], tail: [-2.6, 2.4], L: 2.7 },
  b: { r: -1.12, s: .27, t: 1.0, b: [.74, .52], k: .42, w: [.4, .34], A: .33, fold: .6, hd: [.55, 1.0, 1.2], nod: .05, gz: .75, tail: [-1.28, 1.2], L: 1.45 },
  c: { r: -1.02, s: .24, t: .98, b: [.70, .48], k: .40, w: [.36, .30], A: .33, fold: .6, hd: [.48, .85, 1.15], nod: .05, gz: .75, tail: [-1.12, 1.1], L: 1.4 },
  d: { r: -.42, s: .165, t: .40, b: [.30, .20], k: .155, w: [.13, .11], A: .46, fold: .9, hd: [.20, .36, .55], nod: .06, gz: .35, tail: [-.40, .5], wag: 1, L: .72 },
  m: { r: -.17, s: .24, t: .28, b: [.22, .12], k: .13, w: [.19, .22], A: .6, fold: .8, hd: [.30, .42, .42], nod: .05, gz: .25, tail: [-.33, .34], L: .62 },
  z: { r: -.88, s: .15, t: 1.02, b: [.74, .55], k: .44, w: [.30, .26], A: .42, fold: 1.0, hd: [.42, .85, 1.15], nod: .07, gz: .85, tail: [-1.08, 1.1], wag: .4, L: 1.6 },
  g: { r: -1.28, s: .22, t: 2.2, b: [1.85, 1.45], k: .95, w: [.42, .36], A: .28, fold: .9, hd: [.35, .95, 2.9], nod: .03, gz: .05, tail: [-1.47, 2.1], L: 3.1 },
  l: { r: -.62, s: .57, t: .78, b: [.50, .36], k: .29, w: [.32, .28], A: .42, fold: .8, hd: [.55, .85, 1.0], nod: .05, gz: .15, tail: [-.86, .9], L: 1.4 },
  h: { r: -1.42, s: .38, t: 1.0, b: [.64, .44], k: .32, w: [.42, .36], A: .30, fold: .7, hd: [.80, 1.2, 1.15], nod: .04, gz: .22, tail: [-1.8, 1.2], L: 1.8 },
  s: { r: -.54, s: .16, t: .82, b: [.66, .50], k: .33, w: [.22, .16], A: .46, fold: 1.1, hd: [.24, .42, .98], nod: .06, gz: .95, tail: [-.69, .95], wag: .5, L: 1.2 },
  o: { bird: 1, r: .08, s: 9, t: .95, b: [.82, .68], k: .47, w: [.55, .1], A: .52, fold: 1.3, hd: [.15, .4, 1.3], nod: .04, gz: .1, tail: [-9, 9], L: 1.7 }
};
export function gait(k, o = {}) { const p = { ...KIND[k], ...o }; return `
  vec3 beast(vec3 p,vec4 v,float tm,inout vec3 n){ float am=min(v.y,1.), run=smoothstep(1.,2.,v.y), sd=p.x>0.?1.:0.;
    float fr=step(abs(p.z-${f(p.s)}),abs(p.z-${f(p.r)})), lz=mix(${f(p.r)},${f(p.s)},fr), lw=mix(${f(p.w[0])},${f(p.w[1])},fr);
    float lg=smoothstep(${f(p.b[0])},${f(p.b[1])},p.y)*smoothstep(lw,lw*.82,abs(p.z-lz));
    float off=${p.bird ? '.5*sd' : 'mix(.5*sd+.25*fr, .5*abs(sd-fr)+.04*fr, run)'}; float q=fract(v.x+off), sw=mix(.64,.46,run), A=${f(p.A)}*(1.+run*.75);
    float st=q/sw, s2=clamp((q-sw)/(1.-sw),0.,1.); float an=(q<sw?mix(1.,-1.,st):mix(-1.,1.,s2*s2*(3.-2.*s2)))*A*am; float up=q<sw?0.:sin(3.1416*s2);
    if(lg>0.){ float kn=smoothstep(${f(p.k * 1.18)},${f(p.k * .82)},p.y); float fo=up*${f(p.fold)}*am*(1.+run*.5); vec3 a=p; { float c=cos(fo),s=sin(fo); vec2 u=vec2(p.y-${f(p.k)},p.z-lz); a=mix(p,vec3(p.x,${f(p.k)}+u.x*c+u.y*s,lz+u.y*c+u.x*s),kn); }
      float c=cos(an-up*fo*.18),s=sin(an-up*fo*.18); vec2 u=vec2(a.y-${f(p.t)},a.z-lz); vec3 r=vec3(a.x,${f(p.t)}+u.x*c+u.y*s,lz+u.y*c-u.x*s); p=mix(p,r,lg); vec3 m=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); n=mix(n,m,lg); }
    float w2=v.x*12.566; float bd=1.-lg; p.y+=(${f(p.t * .012)}*sin(w2+.6)*(1.-run)+run*${f(p.t * .06)}*sin(w2*.5))*am*bd+sin(tm*1.4+v.w)*${f(p.t * .003, 4)}*bd; p.x+=sin(w2*.5)*${f(p.t * .016, 4)}*am*bd;
    ${p.bird ? `float hd=smoothstep(1.35,1.75,p.y); p.z+=hd*sin(w2)*.05*am;` : `float hd=smoothstep(${f(p.hd[0])},${f(p.hd[1])},p.z)*(1.-lg); if(hd>0.){ float g=(v.z*${f(p.gz)}*smoothstep(-.35,.35,sin(tm*.23+v.w))+${f(p.nod)}*sin(w2+1.)*am)*hd; float c=cos(g),s=sin(g); vec2 u=vec2(p.y-${f(p.hd[2])},p.z-${f(p.hd[0])}); p.y=${f(p.hd[2])}+u.x*c-u.y*s; p.z=${f(p.hd[0])}+u.y*c+u.x*s; float t=(sin(tm*.31+v.w*1.7)*.16*(1.-am*.6))*hd; c=cos(t); s=sin(t); u=vec2(p.x,p.z-${f(p.hd[0])}); p.x=u.x*c+u.y*s; p.z=${f(p.hd[0])}+u.y*c-u.x*s; }`}
    ${p.trunk ? `float tr=smoothstep(${f(p.trunk[1])},.1,p.y)*smoothstep(${f(p.trunk[0] - .12)},${f(p.trunk[0] + .12)},p.z); if(tr>0.){ p.x+=sin(tm*1.15+v.w-tr*1.9)*tr*tr*.42; float cu=.5+.5*sin(tm*.37+v.w); p.z+=(sin(tm*.8+v.w*2.-tr*1.4)*.22-cu*.35)*tr*tr; p.y+=cu*tr*tr*.45; }
    float er=smoothstep(${f(p.ear[0])},${f(p.ear[0] + .35)},abs(p.x))*step(${f(p.ear[1])},p.z)*step(p.z,${f(p.ear[2])})*step(1.8,p.y); if(er>0.){ float fl=.5+.5*sin(tm*2.1+v.w); fl*=fl; p.z-=er*fl*.30; p.x+=(p.x>0.?1.:-1.)*er*fl*.16; }` : ''}
    float tl=smoothstep(${f(p.tail[0])},${f(p.tail[0] - .12)},p.z)*${p.wag ? '1.' : `smoothstep(${f(p.tail[1])},${f(p.tail[1] * .45)},p.y)`}; p.x+=tl*sin(tm*${p.wag ? '9.' : '1.9'}+v.w)*${f((p.wag || 1) * p.t * .10)}; return p; }`; }
// material for an instanced animal; attribute iV = phase (cycles), pace (0 stand, 1 walk, 2 run), grazing 0..1, seed
export function beastMat(map, k, time, o) { const inj = (s, dep) => { s.uniforms.uTm = time; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 iV; uniform float uTm; ${gait(k, o)}`); if (dep) s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 bn=vec3(0.,1.,0.); vec3 transformed=beast(position,iV,uTm,bn);'); else s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 bn=normal; vec3 bp=beast(position,iV,uTm,bn); vec3 objectNormal=bn;').replace('#include <begin_vertex>', 'vec3 transformed=bp;'); };
  const m = patch(new T.MeshStandardMaterial({ map, roughness: .92 }), 'bst' + k, s => { WP(s); inj(s); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; ${LITPARS}`).replace('#include <map_fragment>', '#include <map_fragment>').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=min(lampLight(vW,normalize(vNormal)*.0+vec3(0.,.7,0.)),vec3(1.8))*diffuseColor.rgb;'); });
  const d = new T.MeshDepthMaterial(); d.onBeforeCompile = s => inj(s, 1); d.customProgramCacheKey = () => 'bstd' + k; m.dep = d; return m; }
// phase advance for a pace: one full cycle covers a stride that grows with speed
export const stride = (k, v, s = 1) => { const p = KIND[k]; return Math.max(p.L * s * (.55 + .45 * Math.min(1, v / (p.L * .55))), p.L * s * v / (p.L * 1.1 + v * .55)); };
export const pace = (k, v) => { const w = 1.63 * Math.sqrt(KIND[k].t); return v < w ? Math.min(1, v / w * 1.5) : 1 + Math.min(1, (v - w) / (w * 1.5)); };

// behaviour: R solid circles [z, radius]; v walking speed; f flight distance (0 = does not care); vf flight speed; far = draw distance; w = how often it walks on instead of grazing
const ACT = {
  e: { R: [[-1.2, 1.05], [.7, 1.05], [1.7, .6]], v: 1.25, f: 0, far: 420, w: .7, tr: .55 }, a: { R: [[-1.3, 1.1], [.7, 1.1], [1.9, .6]], v: 1.35, f: 0, far: 480, w: .7, tr: .55 },
  b: { R: [[-.6, .55], [.45, .55]], v: .7, f: 0, far: 260, w: .35, tr: .8 }, c: { R: [[-.5, .5], [.4, .5]], v: .6, f: 0, far: 260, w: .3, tr: .8 }, h: { R: [[-.9, .7], [.7, .7]], v: .9, f: 0, far: 380, w: .5, tr: .8 },
  d: { R: 0, v: 1.7, f: 5, vf: 5.5, far: 130, w: .6, tr: 3 }, m: { R: 0, v: 1.2, f: 7, vf: 7, far: 150, w: .5, tr: 6 }, l: { R: 0, v: 1.1, f: 6, vf: 7, far: 300, w: .35, tr: 1.6 },
  z: { R: 0, v: 1.1, f: 15, vf: 11, far: 340, w: .4, tr: 2 }, g: { R: 0, v: 1.6, f: 11, vf: 8.5, far: 480, w: .5, tr: .9 }, s: { R: 0, v: 1.0, f: 19, vf: 14, far: 280, w: .4, tr: 3 }, o: { R: 0, v: 1.3, f: 15, vf: 12, far: 300, w: .5, tr: 2.4 }
};
const cl = (x, a, b) => x < a ? a : x > b ? b : x, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), M4 = new T.Matrix4(), Q = new T.Quaternion(), Q2 = new T.Quaternion(), V = new T.Vector3(), S = new T.Vector3(), Y = new T.Vector3(0, 1, 0), X1 = new T.Vector3(1, 0, 0);
export class Beasts {
  // defs: { key: { g: geometry, l: simplified geometry, map, n: how many can be seen at once } }
  constructor(W, defs, big) { this.W = W; this.big = big; this.L = []; this.K = {}; this.nx = 9; this.solid = [];
    for (const k in defs) { const d = defs[k], m = beastMat(d.map, k, W.time), mk = (g, n, sh) => { const x = new T.InstancedMesh(g, m, n); x.count = 0; x.frustumCulled = false; x.castShadow = sh; x.receiveShadow = true; x.customDepthMaterial = m.dep; x.v = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); g.setAttribute('iV', x.v); W.group.add(x); return x; }; this.K[k] = { hi: d.l ? mk(d.g, Math.min(d.n, big ? 12 : 6), true) : null, lo: mk(d.l || d.g, d.n, true) }; } }
  add(k, x, z, o = {}) { const a = { k, x, z, h: Math.random() * 6.28, s: 1, v: 0, vt: 0, t: Math.random() * 6, ph: Math.random(), g: 1, sd: Math.random() * 60, home: [x, z], hr: 24, ...o }; a.th = a.h; this.L.push(a); return a; }
  free(x, z, r) { return this.W.track.sd(x, z, 1) > r; }
  // a group walks across the road ahead of the player
  cross(k, me, n, o = {}) { const t = this.W.track, sp = Math.max(me.speed, 4), f = [me.vx / me.speed, me.vz / me.speed], r = 1.2;
    for (let q = 0; q < 6; q++) { const L = (o.L || Math.max(62, sp * 4.6)) + q * 9, x = me.x + f[0] * L, z = me.z + f[1] * L, e = this.W.traffic.nearest(x, z); if (!e || e.d > 60 || e.e.cs < 1) continue; const O = e.o, w = e.w || e.e.w || 3; let sd = Math.random() < .5 ? 1 : -1;
      for (let j = 0; j < 2; j++, sd = -sd) { const nx = -O.tz * sd, nz = O.tx * sd, a = w + 7; let ok = true; for (let u = -a - n * 3.2; u <= a + 10; u += 2.2) if (!this.free(O.x + nx * u, O.z + nz * u, r)) { ok = false; break; } if (!ok) continue; const G = []; for (let i = 0; i < n; i++) G.push(this.add(k, O.x - nx * (a + i * (k == 'e' || k == 'a' ? 5.2 : 2.6)) + O.tx * (Math.random() - .5) * 2, O.z - nz * (a + i * (k == 'e' || k == 'a' ? 5.2 : 2.6)) + O.tz * (Math.random() - .5) * 2, { h: Math.atan2(nx, nz), s: i == 1 && n > 1 ? .52 : .88 + Math.random() * .2, x0: 1, g: 0, D: a * 2 + 16 + i * 5, vc: (ACT[k].v || 1) * (1.05 + Math.random() * .06) })); return G; } } return null; }
  step(dt, me) { const t = this.W.track, sp = me.speed; this.solid.length = 0; let hit = null;
    for (let i = this.L.length - 1; i >= 0; i--) { const a = this.L[i], A = ACT[a.k], dx = a.x - me.x, dz = a.z - me.z, d = Math.hypot(dx, dz); if (a.x0 && d > 260) { this.L.splice(i, 1); continue; } if (d > A.far + 40) continue; if (a.held) { a.v = 0; a.vt = 0; continue; }
      a.t -= dt; const fd = A.f * (a.brave || 1) + (A.f ? sp * .3 : 0); let run = 0;
      if (a.hurt) { a.vt = 0; a.g = 0; }
      else if (fd && d < fd && sp > 1.2) { run = 1; const s = Math.sin(me.h), c = Math.cos(me.h), lat = dx * c - dz * s; a.th = d < 6 ? me.h + (lat > 0 ? 1.35 : -1.35) : Math.atan2(dx, dz) + Math.sin(a.sd + this.W.time.value * .7) * .4; a.vt = A.vf; a.t = 1.2 + Math.random(); a.g = 0; if (!a.al) { a.al = 1; this.W.onBeast?.(a.k, a, d); } }
      else if (a.D > 0) { a.vt = a.vc; a.D -= a.v * dt; if (sp > 3 && d < 24 && A.R && !a.al) { a.al = 1; this.W.onBeast?.(a.k, a, d); } if (a.D <= 0) { a.t = 0; a.home = [a.x, a.z]; } }
      else if (a.t < 0) { a.al = 0; const go = Math.random() < A.w; a.t = go ? 4 + Math.random() * 9 : 3 + Math.random() * 8; a.vt = go ? A.v * (.75 + Math.random() * .4) : 0; a.g = go ? 0 : Math.random() < .75 ? 1 : 0; if (go) { const hx = a.home[0] - a.x, hz = a.home[1] - a.z; a.th = hx * hx + hz * hz > a.hr * a.hr ? Math.atan2(hx, hz) : a.h + (Math.random() - .5) * 2.2; } }
      a.v += (a.vt - a.v) * Math.min(1, dt * (run ? 3.2 : 1.6)); const gz = a.g * (a.v < .15 ? 1 : 0); a.gz = (a.gz || 0) + (gz - (a.gz || 0)) * Math.min(1, dt * 1.1);
      if (a.v > .02) { const r = A.R ? A.R[0][1] + .2 : .35, L = A.R ? 2.4 : .8 + a.v * .25, ax = a.x + Math.sin(a.h) * L, az = a.z + Math.cos(a.h) * L, w = t.sd(ax, az, 1); if (w < r + .5) { const [gx, gz2] = t.grad(ax, az), b = Math.atan2(gx, gz2); a.th = a.h + cl(wrap(b - a.h), -1.2, 1.2) || a.h + 1.5; if (a.D > 0) a.D = 0; } else if (this.W.wetAt?.(ax, az) || !a.x0 && !run && A.R && !a.D && t.sd(ax, az, 0) < 1.2 && t.sd(a.x, a.z, 0) > 0) a.th = a.h + 1.1;
        a.h += cl(wrap(a.th - a.h), -A.tr * dt * (run ? 2.2 : 1), A.tr * dt * (run ? 2.2 : 1)); const nx = a.x + Math.sin(a.h) * a.v * dt, nz = a.z + Math.cos(a.h) * a.v * dt; if (t.sd(nx, nz, 1) > Math.min(r, t.sd(a.x, a.z, 1))) { a.x = nx; a.z = nz; } a.ph += a.v * dt / stride(a.k, a.v / a.s, 1) / a.s; }
      if (A.R && d < 60) { const s = Math.sin(a.h), c = Math.cos(a.h); this.solid.push({ x: a.x, z: a.z, h: a.h, Ln: 4.2 * a.s, W: 1.9 * a.s, vx: 0, vz: 0 });
        if (d < 9) for (const [z0, r0] of A.R) { const x = a.x + s * z0 * a.s, z = a.z + c * z0 * a.s, r = r0 * a.s, S1 = Math.sin(me.h), C1 = Math.cos(me.h), ex = x - me.x, ez = z - me.z, F = ex * S1 + ez * C1, l = ex * C1 - ez * S1, px = cl(F, -me.Ln / 2, me.Ln / 2), py = cl(l, -me.W / 2, me.W / 2), qx = F - px, qy = l - py, e = Math.hypot(qx, qy); if (e < r && e > .001) { const nx = -(qx * S1 + qy * C1) / e, nz = -(qx * C1 - qy * S1) / e, h = me.impulse(x, z, nx, nz, .08, .1); me.x += nx * (r - e); me.z += nz * (r - e); if (h > .8 && (!hit || h > hit[0])) hit = [h, x, z]; a.vt = A.v * 1.5; a.t = 3; a.g = 0; } } }
      else if (!A.R && d < 5 && sp > 2 && !a.hurt) { const s = Math.sin(me.h), c = Math.cos(me.h), F = dx * s + dz * c, l = dx * c - dz * s; if (F > -2.5 && Math.abs(l) < 1.7) { const k = (l > 0 ? 1 : -1) * (1.9 - Math.abs(l)) * Math.min(1, dt * 9); a.x += c * k; a.z -= s * k; a.jp = 1; } } a.jp = Math.max(0, (a.jp || 0) - dt * 2.4); }
    return hit; }
  draw(c) { const n = {}, t = this.W.track; for (const k in this.K) n[k] = [0, 0]; for (const a of this.L) { const K = this.K[a.k], A = ACT[a.k], d2 = (a.x - c.x) ** 2 + (a.z - c.z) ** 2, far = A.far * (this.big ? 1 : .7); if (d2 > far * far || a.hide) continue; const N = n[a.k], hi = K.hi && d2 < (a.k == 'e' || a.k == 'a' || a.k == 'g' ? 1600 : 600) && N[1] < K.hi.v.count, m = hi ? K.hi : K.lo, i = hi ? N[1] : N[0]; if (i >= m.v.count) continue; N[hi ? 1 : 0]++; const y = (a.y ?? t.tri(a.x, a.z)) + (a.jp ? Math.sin(a.jp * 3.14) * .45 : 0), L = KIND[a.k].L * a.s * .4, s = Math.sin(a.h), co = Math.cos(a.h), sl = a.y != null ? 0 : Math.atan2(t.tri(a.x + s * L, a.z + co * L) - t.tri(a.x - s * L, a.z - co * L), 2 * L); Q.setFromAxisAngle(Y, a.h).multiply(Q2.setFromAxisAngle(X1, -sl * .8)); if (a.lie) Q.multiply(Q2.setFromAxisAngle(V.set(0, 0, 1), a.lie)); m.setMatrixAt(i, M4.compose(V.set(a.x, y + (a.lie ? .22 * a.s : 0), a.z), Q, S.setScalar(a.s))); m.v.array.set([a.ph % 64, pace(a.k, a.v / a.s), a.gz || 0, a.sd], i * 4); }
    for (const k in n) for (const [m, i] of [[this.K[k].lo, n[k][0]], [this.K[k].hi, n[k][1]]]) if (m) { m.count = i; m.instanceMatrix.needsUpdate = m.v.needsUpdate = true; } }
}
if (typeof window != 'undefined') window.STR = stride;
