// Road dressing: one ribbon per street, drawn as a multiply layer over the lit road. Edge lines, centre lines, polished wheel tracks, repairs, cracks, covers and litter are computed in the shader.
import * as T from 'three'; import { tex } from './load.js'; import { NOISE } from './world.js'; import { arrows } from './arrows.js';
const cl = (x, a, b) => x < a ? a : x > b ? b : x;
export async function lanes(W) { await strips(W); arrows(W); }
async function strips(W) { if (W.id == 'safrica') { await run(W, true, e => e.cs < 4); return run(W, false, e => e.cs >= 4); } return run(W, W.id == 'thai'); }
async function run(W, thai, ok) {
  const id = W.id, tr = W.traffic, t = W.track, lod = W.q.lod; if (!tr?.G.E.length || id == 'neo' || id == 'arena') return;
  const [dec, road] = thai ? [null, null] : await Promise.all([tex('tex/r_decal.webp', { srgb: true }), tex('tex/r_road.webp', { srgb: true, repeat: true })]); if (dec) { dec.anisotropy = lod ? 2 : 8; road.anisotropy = lod ? 2 : 8; }
  const CH = new Map(), yel = id == 'nyc' ? 1 : 0;
  for (const e of tr.G.E) { if (e.w < 1.6 || ok && !ok(e)) continue; const w = e.w, a = e.ta + (e.sa ? .3 : 0), b = e.L - e.tb - (e.sb ? .3 : 0); if (b - a < 3) continue; const n = e.ow ? e.ln : Math.max(1, e.ln >> 1);
    const has = !e.ow && w >= 3.3 && e.cs >= 1 && !(id == 'zurich' && e.cs <= 2) && !thai && id != 'safrica', k = e.ow ? 0 : has ? 0 : w >= 2.5 && e.cs >= 1 ? 1 : 0; // centre line still missing?
    const S = [a]; for (const p of e.P) if (p[2] > a + .4 && p[2] < b - .4) S.push(p[2]); S.push(b); const Q = []; for (let i = 0; i < S.length - 1; i++) { const m = Math.max(1, Math.ceil((S[i + 1] - S[i]) / 7)); for (let j = 0; j < m; j++) Q.push(S[i] + (S[i + 1] - S[i]) * j / m); } Q.push(b);
    let cur = null; for (let i = 0; i < Q.length; i++) { const o = tr.at(e, Q[i]), p = tr.at(e, Math.max(0, Q[i] - .8)), q = tr.at(e, Math.min(e.L, Q[i] + .8)); let tx = p.tx + q.tx, tz = p.tz + q.tz; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; const key = Math.floor(o.x / 260) * 997 + Math.floor(o.z / 260); let c = CH.get(key); if (!c) CH.set(key, c = { p: [], u: [], v: [], h: [], i: [] });
      const put = c => { for (const s of [-1, 1]) { const x = o.x - tz * w * s, z = o.z + tx * w * s; c.p.push(x, t.tri(x, z) + .02, z); c.u.push(w * s, Q[i], w, e.i % 251); c.h.push(cl((t.sd(x, z, 0) + 1.5) / .9, 0, 1)); c.v.push(n, e.ow ? 1 : 0, k * (1 + yel), e.cs); } return c.p.length / 3 - 2; };
      const j = put(c); if (cur) { const f = cur.c == c ? cur.j : (() => { const s = i; i = s - 1; const O = tr.at(e, Q[i]); o.x = O.x; o.z = O.z; tx = O.tx; tz = O.tz; const r = put(c); i = s; return r; })(); c.i.push(f, j, f + 1, f + 1, j, j + 1); } cur = { c, j }; } }
  const m = W.lnm = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -14, blending: T.CustomBlending, blendSrc: T.DstColorFactor, blendDst: T.ZeroFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor, defines: { [thai ? 'DIRT' : 'ASPH']: 1, ...(lod ? {} : { FINE: 1 }) }, uniforms: { uD: { value: dec }, uR: { value: road }, uC: { value: { zurich: 0, nyc: 1, tokyo: 2, paris: 3, rome: 4, miami: 1 }[id] ?? 0 } },
    vertexShader: 'attribute vec4 u,v; attribute float h; varying float H; varying vec4 U; flat varying vec4 K; varying vec3 P; void main(){ H=h; U=u; K=v; P=position; vec4 m=viewMatrix*vec4(position,1.); m.xyz*=.9955; gl_Position=projectionMatrix*m; }',
    fragmentShader: `varying float H; varying vec4 U; flat varying vec4 K; varying vec3 P; uniform sampler2D uD,uR; uniform float uC; ${NOISE}
      float ln(float x,float w){ float a=max(fwidth(x),1e-4); return clamp((w+a*.5-abs(x))/a,0.,1.)*min(1.,2.*w/a+.12); }
      void main(){ float ID=floor(U.w+.5); float x=U.x,s=U.y,w=U.z,ds=distance(P,cameraPosition); float fd=smoothstep(330.,120.,ds); if(fd<=0.) discard; vec3 f=vec3(1.); float n=K.x,lw=K.y>.5?2.*w/n:w/n; float lx=K.y>.5?x+w:abs(x); float li=floor(lx/lw); float c=mod(lx,lw)-lw*.5; vec2 q=P.xz; float mid=vn(q*.35);
        #ifdef DIRT
        if(w<2.5) c=abs(x)-0.; float r=min(abs(c-.86),abs(c+.86)); r+=(vn(vec2(s*.23,ID))-.5)*.3; float rt=smoothstep(.34,.08,r),cr=smoothstep(.62,.40,r)*(1.-rt); f*=mix(1.,.56+.14*mid,rt*.95); f*=1.+cr*.16; float tm=.5+.5*sin(s*38.+sign(c)*x*20.); f*=1.-rt*.13*tm*smoothstep(16.,5.,ds);
        #else
        float r=min(abs(c-.78),abs(c+.78)); f*=1.-.24*smoothstep(.42,.05,r)*(.6+.5*mid); f*=1.-.10*smoothstep(.5,.0,abs(c))*(.4+.6*vn(vec2(s*.12,li)));
        vec3 rd=texture2D(uR,q*.118+vn(q*.013)*.2).rgb/vec3(.136,.133,.122); float rg=smoothstep(.38,.66,vn(q*.045+7.)); f*=mix(vec3(1.),clamp(rd,.2,1.9),.35+.55*rg);
        #ifdef FINE
        const int L=2;
        #else
        const int L=1;
        #endif
        vec2 g=vec2(x+w,s),gx=dFdx(g),gy=dFdy(g); if(ds<90.) for(int i=0;i<L;i++){ float cz=i==0?7.:11.; vec2 id=vec2(li+float(i)*9.+(K.y>.5?0.:step(0.,x)*4.),floor(s/cz+float(i)*.5)); float h=h21(id+ID*.37),h2=h21(id.yx+ID*.71),h3=h21(id*1.7+ID); if(h>.62) continue; float t=h/.62*16.; float col=mod(floor(t),4.),row=floor(t/4.);
          float sz=row<.5?1.35:row<1.5?1.25:row<2.5?2.3:1.9; if(row<.5&&col>2.5) sz=1.; vec2 ctr=vec2((li+.5+(h2-.5)*.5)*lw,(id.y-float(i)*.5+.5+(h3-.5)*.4)*cz); if(K.y<.5&&x<0.) ctr.x=-ctr.x; if(K.y<.5) ctr.x+=w; if(row>2.5&&col>.5&&col<2.5||row<.5&&col>2.5) ctr.x=(h2<.5?.55:2.*w-.55); 
          vec2 d=(g-ctr)/sz,dx=gx/sz*.25,dy=gy/sz*.25; if(row>1.5){ float an=(h3-.5)*(row>2.5?6.:.5),ca=cos(an),sa=sin(an); mat2 M=mat2(ca,-sa,sa,ca); d=M*d; dx=M*dx; dy=M*dy; } if(abs(d.x)>.49||abs(d.y)>.49) continue; vec2 uv=(vec2(col,row)+d+.5)*.25; float e=smoothstep(.49,.40,max(abs(d.x),abs(d.y))); vec3 tx=textureGrad(uD,uv,dx,dy).rgb/vec3(.195,.185,.178); f=mix(f,(row>1.5&&row<2.5||row>2.5&&col<.5?f*tx:tx),e*smoothstep(80.,25.,ds)); }
        float we=.55+.45*smoothstep(.22,.5,fbm(q*2.1)+.16); vec3 wh=vec3(5.6,5.5,5.2),yl=vec3(5.6,3.3,.35); float a=0.; vec3 pc=wh;
        float ed=w-abs(x); if(K.w>.5||w>2.6) a=max(a,ln(ed-.30,.055)*.9*smoothstep(.6,1.,H)); if(K.z>.5){ float dsh=step(fract(s/(uC==1.?7.5:6.)),.5); if(K.z>1.5){ a=max(a,max(ln(x-.14,.05),ln(x+.14,.05))); if(abs(x)<.4) pc=yl; } else a=max(a,ln(x,.06)*dsh); }
        f=mix(f,pc*(.8+.3*mid),a*we);
        #endif
        gl_FragColor=vec4(mix(vec3(1.),f,fd),1.); }` });
  for (const c of CH.values()) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(c.p, 3)); g.setAttribute('u', new T.Float32BufferAttribute(c.u, 4)); g.setAttribute('v', new T.Float32BufferAttribute(c.v, 4)); g.setAttribute('h', new T.Float32BufferAttribute(c.h, 1)); g.setIndex(c.i); const o = new T.Mesh(g, m); o.renderOrder = 1.5; o.matrixAutoUpdate = false; W.group.add(o); }
}
