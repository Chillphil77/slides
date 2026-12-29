// Renderer + HDR post pipeline: wet-road SSR, bloom, camera motion blur, grade.
import * as T from 'three';
export const TIERS = {
  low:   { dpr: 1.0, min: .6, msaa: 0, shadow: 1024, ssr: 0, mb: 0, cube: 0,   dist: 1400, bloom: 4, trees: .5, lod: 1 },
  mid:   { dpr: 1.5, min: .7, msaa: 2, shadow: 1536, ssr: 14, mb: 5, cube: 64,  dist: 2200, bloom: 5, trees: .8, lod: 1 },
  high:  { dpr: 1.75, min: .8, msaa: 4, shadow: 2048, ssr: 24, mb: 8, cube: 128, dist: 3400, bloom: 6, trees: 1, lod: 0 },
  ultra: { dpr: 2.0, min: .9, msaa: 4, shadow: 4096, ssr: 40, mb: 12, cube: 256, dist: 5000, bloom: 6, trees: 1, lod: 0 },
};
const VS = `out vec2 uv; void main(){ uv=vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position=vec4(uv*2.-1.,0.,1.); }`;
const pass = (fs, u, defines = {}) => new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: 'precision highp float;\n' + VS,
  fragmentShader: 'precision highp float; precision highp int; precision highp sampler2D; in vec2 uv; out vec4 o;\n' + fs, uniforms: u, defines, depthTest: false, depthWrite: false });
const U = v => ({ value: v });

export class Gfx {
  constructor(canvas, tier) {
    this.canvas = canvas; this.tier = tier; this.q = { ...TIERS[tier] };
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false, depth: false });
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = true; r.info.autoReset = false;
    r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace;
    this.scale = 1; this.fs = new T.Mesh(new T.BufferGeometry(), null); this.fs.geometry.setDrawRange(0, 3); this.fs.frustumCulled = false;
    this.fsScene = new T.Scene(); this.fsScene.add(this.fs); this.fsCam = new T.Camera();
    this.prevVP = new T.Matrix4(); this.vp = new T.Matrix4(); this.carInv = new T.Matrix4(); this.fx = { exposure: 1, wet: 0, blur: 1, bloom: .12, sat: 1.06, contrast: 1.04, tint: new T.Vector3(1, 1, 1), vig: .28, focus: 0, fade: 1, warp: 0 };
    this.mats(); this.resize();
  }
  mats() {
    const q = this.q;
    this.mDown = pass(`uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 s(vec2 d){ vec3 c=texture(t,uv+d*px).rgb; if(first>.5){ c=min(c,vec3(60.)); float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.9,2.6,l);} return c; }
      void main(){ vec3 a=s(vec2(-2,2)),b=s(vec2(0,2)),c=s(vec2(2,2)),d=s(vec2(-2,0)),e=s(vec2(0)),f=s(vec2(2,0)),g=s(vec2(-2,-2)),h=s(vec2(0,-2)),i=s(vec2(2,-2)),j=s(vec2(-1,1)),k=s(vec2(1,1)),l=s(vec2(-1,-1)),m=s(vec2(1,-1));
        o=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.); }`, { t: U(null), px: U(new T.Vector2()), first: U(0) });
    this.mUp = pass(`uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture(t,uv).rgb*4.; for(int i=0;i<4;i++){ vec2 d=vec2(i==0?-1.:i==1?1.:0.,i==2?-1.:i==3?1.:0.); c+=texture(t,uv+d*px).rgb*2.; c+=texture(t,uv+vec2(d.x+d.y,d.y-d.x)*px).rgb; } o=vec4(c/16.,1.); }`, { t: U(null), px: U(new T.Vector2()) });
    this.mUp.blending = T.AdditiveBlending; this.mUp.transparent = true;
    const recon = `uniform sampler2D tD; uniform mat4 iVP, VP, pVP; vec3 wpos(vec2 p,float d){ vec4 q=iVP*vec4(vec3(p,d)*2.-1.,1.); return q.xyz/q.w; }`;
    this.mSSR = pass(`uniform sampler2D tC; ${recon} uniform vec3 eye; uniform float near,far,time; 
      float h12(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
      void main(){ float a=texture(tC,uv).a; float rf=1.-a; if(rf<.02||rf>1.01){ o=vec4(0.); return; }
        float d=texture(tD,uv).r; vec3 P=wpos(uv,d); vec3 V=normalize(P-eye); 
        vec3 N=normalize(cross(dFdx(P),dFdy(P))); if(N.y<0.) N=-N; N=normalize(mix(N,vec3(0,1,0),.6));
        vec3 Rr=reflect(V,N); float dist=length(P-eye); float st=.35+dist*.035; float j=h12(gl_FragCoord.xy+fract(time)*61.); 
        vec3 q=P+N*.05; float t=0.; vec3 c=vec3(0.); float hit=0.; float ps=0.;
        for(int i=0;i<STEPS;i++){ float s=st*(i==0?(.3+j):1.); t+=s; q=P+N*.04+Rr*t; vec4 c4=VP*vec4(q,1.); if(c4.w<=0.) break; vec3 n=c4.xyz/c4.w*.5+.5; if(n.x<0.||n.x>1.||n.y<0.||n.y>1.) break;
          float sd=texture(tD,n.xy).r; float zs=2.*near*far/(far+near-(sd*2.-1.)*(far-near)); float th=c4.w-zs;
          if(sd<1. && th>0. && th<s*1.6+.4){ float lo=ps,hi=t; for(int k=0;k<4;k++){ float m=.5*(lo+hi); vec4 m4=VP*vec4(P+N*.04+Rr*m,1.); vec2 mu=m4.xy/m4.w*.5+.5; float md=texture(tD,mu).r; float mz=2.*near*far/(far+near-(md*2.-1.)*(far-near)); if(m4.w>mz) hi=m; else lo=m; n.xy=mu; }
            vec2 e=smoothstep(vec2(0.),vec2(.08),n.xy)*smoothstep(vec2(0.),vec2(.08),1.-n.xy); hit=e.x*e.y; c=min(texture(tC,n.xy).rgb,vec3(14.)); break; }
          ps=t; st*=1.16; }
        float fr=.05+.95*pow(1.-max(dot(-V,N),0.),4.); o=vec4(c*hit,hit)*rf*fr; }`,
      { tC: U(null), tD: U(null), iVP: U(new T.Matrix4()), VP: U(this.vp), pVP: U(null), eye: U(new T.Vector3()), near: U(.1), far: U(1), time: U(0) }, { STEPS: Math.max(1, q.ssr) });
    this.mBlur = pass(`uniform sampler2D t; uniform vec2 d; void main(){ vec4 c=texture(t,uv)*.28; c+=(texture(t,uv+d)+texture(t,uv-d))*.22; c+=(texture(t,uv+d*2.3)+texture(t,uv-d*2.3))*.14; o=c; }`, { t: U(null), d: U(new T.Vector2()) });
    this.mOut = pass(`uniform sampler2D tC,tB,tS; ${recon} uniform mat4 carInv; uniform vec3 carBox,tint; uniform vec2 px; uniform float exposure,bloom,blur,sat,contrast,vig,time,wet,fade,focus,near,far,warp;
      vec3 aces(vec3 v){ const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); v=a*v; vec3 p=v*(v+.0245786)-.000090537,q=v*(.983729*v+.432951)+.238081; return clamp(b*(p/q),0.,1.); }
      float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      vec3 tone(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); } vec3 itone(vec3 c){ return c/max(1e-3,1.-max(c.r,max(c.g,c.b))); }
      vec3 smp(vec2 p){ vec3 c=texture(tC,p).rgb;
        #ifdef SSR
        if(wet>0.){ vec4 s=texture(tS,p); c=c*(1.-min(s.a,.9)*.55)+s.rgb; }
        #endif
        return min(c,vec3(80.)); }
      void main(){ vec2 p=uv; vec3 c;
        #if MB > 0
        float d=texture(tD,uv).r; vec3 P=wpos(uv,d); vec3 L=abs((carInv*vec4(P,1.)).xyz)-carBox; float isCar=step(max(L.x,max(L.y,L.z)),0.);
        vec4 pp=pVP*vec4(P,1.); vec2 v=(uv-(pp.xy/pp.w*.5+.5))*blur*(1.-isCar); float l=length(v); v*=min(1.,.045/max(l,1e-5));
        float j=h12(gl_FragCoord.xy+time*13.)-.5; vec3 acc=vec3(0.); float w=0.;
        if(l>.0008){ for(int i=0;i<MB;i++){ float t=(float(i)+j+.5)/float(MB)-.5; vec2 q=uv+v*t; float sd=texture(tD,q).r; vec3 Q=wpos(q,sd); vec3 M=abs((carInv*vec4(Q,1.)).xyz)-carBox; float ww=max(M.x,max(M.y,M.z))<0.?0.:1.; acc+=tone(smp(q))*ww; w+=ww; } }
        c=w>0.?itone(acc/w):smp(uv);
        #else
        c=smp(uv);
        #endif
        #ifdef SHARP
        { vec3 n=smp(uv+vec2(px.x,0.))+smp(uv-vec2(px.x,0.))+smp(uv+vec2(0.,px.y))+smp(uv-vec2(0.,px.y)); vec3 k=tone(c),m=tone(n*.25); c=itone(clamp(k+(k-m)*.35,0.,.995)); }
        #endif
        c+=texture(tB,uv).rgb*bloom; vec2 q=uv-.5; float r=dot(q,q); 
        c*=tint*exposure*fade; c=aces(c); 
        float g=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(g),c,sat); c=(c-.5)*contrast+.5; c*=1.-vig*smoothstep(.12,.75,r*1.5);
        c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); c+=(h12(gl_FragCoord.xy+time*37.)-.5)*.018; o=vec4(c,1.); }`,
      { tC: U(null), tB: U(null), tS: U(null), tD: U(null), iVP: U(new T.Matrix4()), VP: U(this.vp), pVP: U(this.prevVP), carInv: U(this.carInv), carBox: U(new T.Vector3(1.15, 1.6, 2.6)), px: U(new T.Vector2()), time: U(0), near: U(.1), far: U(1), ...Object.fromEntries(Object.entries(this.fx).map(([k, v]) => [k, U(v)])) },
      { MB: q.mb, SHARP: 1, ...(q.ssr ? { SSR: 1 } : {}) });
  }
  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, this.q.dpr) * this.scale;
    this.w = Math.max(16, Math.round(w * d)); this.h = Math.max(16, Math.round(h * d)); this.r.setPixelRatio(1); this.r.setSize(this.w, this.h, false); this.aspect = w / h;
    for (const k of ['rt', 's0', 's1']) this[k]?.dispose(); this.b?.forEach(x => x.dispose());
    const mk = (w, h, o = {}) => new T.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, ...o });
    this.rt = mk(this.w, this.h, { depthBuffer: true, samples: this.q.msaa }); this.rt.depthTexture = new T.DepthTexture(this.w, this.h, T.UnsignedIntType); this.rt.depthTexture.minFilter = this.rt.depthTexture.magFilter = T.NearestFilter;
    if (this.q.ssr) { this.s0 = mk(this.w / 2, this.h / 2); this.s1 = mk(this.w / 2, this.h / 2); }
    this.b = []; let bw = this.w / 2, bh = this.h / 2; for (let i = 0; i < this.q.bloom; i++) { this.b.push(mk(bw, bh)); bw /= 2; bh /= 2; }
  }
  blit(m, rt) { this.fs.material = m; this.r.setRenderTarget(rt); this.r.render(this.fsScene, this.fsCam); }
  render(scene, cam, time) {
    const r = this.r; r.info.reset(); cam.aspect = this.aspect; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    r.setRenderTarget(this.rt); r.autoClear = true; r.setClearColor(0, 1); r.render(scene, cam); r.autoClear = false;
    this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const D = this.rt.depthTexture, C = this.rt.texture;
    const O = this.mOut.uniforms, iv = O.iVP.value.copy(this.vp).invert(), wet = this.fx.wet > .02 && this.q.ssr;
    if (wet) { const u = this.mSSR.uniforms; u.tC.value = C; u.tD.value = D; u.iVP.value = iv; u.eye.value.setFromMatrixPosition(cam.matrixWorld); u.near.value = cam.near; u.far.value = cam.far; u.time.value = time; this.blit(this.mSSR, this.s0);
      const b = this.mBlur.uniforms; b.t.value = this.s0.texture; b.d.value.set(0, 3.2 / this.h); this.blit(this.mBlur, this.s1); b.t.value = this.s1.texture; b.d.value.set(1.4 / this.w, 0); this.blit(this.mBlur, this.s0); }
    let src = C; const n = this.b.length; this.b.forEach((t, i) => { const u = this.mDown.uniforms; u.t.value = src; u.px.value.set(1 / (i ? this.b[i - 1].width : this.w), 1 / (i ? this.b[i - 1].height : this.h)); u.first.value = i ? 0 : 1; this.blit(this.mDown, t); src = t.texture; });
    for (let i = n - 2; i >= 0; i--) { const u = this.mUp.uniforms; u.t.value = this.b[i + 1].texture; u.px.value.set(1 / this.b[i + 1].width, 1 / this.b[i + 1].height); this.blit(this.mUp, this.b[i]); }
    O.tC.value = C; O.tD.value = D; O.tB.value = this.b[0].texture; O.tS.value = wet ? this.s0.texture : null; O.time.value = time % 10; O.px.value.set(1 / this.w, 1 / this.h);
    for (const k in this.fx) if (typeof this.fx[k] == 'number') O[k].value = this.fx[k]; O.wet.value = wet ? this.fx.wet : 0;
    if (this.cut) { this.prevVP.copy(this.vp); this.cut = false; }
    this.blit(this.mOut, null); this.prevVP.copy(this.vp);
  }
  // keep frame time in budget by adapting the internal resolution
  adapt(dt) { this.acc = (this.acc || 0) + dt; this.cnt = (this.cnt || 0) + 1; if (this.acc < 1.2) return; const ms = this.acc / this.cnt * 1000; this.acc = this.cnt = 0; let s = this.scale;
    if (ms > 21) s = Math.max(this.q.min * .75, s * .9); else if (ms < 17.4 && s < 1) { this.good = (this.good || 0) + 1; if (this.good > 4) { s = Math.min(1, s * 1.06); this.good = 0; } } else this.good = 0; if (Math.abs(s - this.scale) > .01) { this.scale = s; this.resize(); this.cut = true; } }
}
