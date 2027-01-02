// Renderer + HDR post pipeline: wet-road SSR, bloom, camera motion blur, grade.
import * as T from 'three';
export const TIERS = {
  low:   { dpr: 1.0, min: .6, msaa: 0, taa: 1, dof: 0, shadow: 1024, ssr: 0, mb: 0, ao: 0, cube: 0,   dist: 1400, bloom: 4, trees: .5, lod: 1 },
  mid:   { dpr: 1.5, min: .7, msaa: 2, taa: 2, dof: 11, shadow: 1536, ssr: 14, mb: 5, ao: 6, gi: 5, cs: 5, cube: 128,  dist: 2200, bloom: 5, trees: .8, lod: 1 },
  high:  { dpr: 1.75, min: .8, msaa: 4, taa: 2, dof: 17, shadow: 2048, ssr: 24, mb: 8, ao: 9, gi: 8, cs: 8, cube: 256, dist: 3400, bloom: 6, trees: 1, lod: 0 },
  ultra: { dpr: 2.0, min: .9, msaa: 4, taa: 2, dof: 24, shadow: 4096, ssr: 40, mb: 12, ao: 14, gi: 12, cs: 12, cube: 256, dist: 5000, bloom: 6, trees: 1, lod: 0 },
};
const VS = `out vec2 uv; void main(){ uv=vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position=vec4(uv*2.-1.,0.,1.); }`;
/* one broken value (not a number, infinite) in a single pixel would be smeared over the whole picture by the glow and kept for good by the history and the eye: read through these */
const SAFE = 'bool bad(float x){ return (floatBitsToUint(x)&0x7f800000u)==0x7f800000u; } float fin1(float x){ return bad(x)?(x>0.?40.:0.):clamp(x,0.,6e4); } vec3 fin(vec3 c){ return vec3(fin1(c.r),fin1(c.g),fin1(c.b)); }\n';
const pass = (fs, u, defines = {}) => new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: 'precision highp float;\n' + VS,
  fragmentShader: 'precision highp float; precision highp int; precision highp sampler2D; in vec2 uv; out vec4 o;\n' + SAFE + fs, uniforms: u, defines, depthTest: false, depthWrite: false });
const U = v => ({ value: v });
// colour grade per time of day, measured against the opening film: metering key, contrast, saturation, grain, tint of the shadows and of the lights
const LOOK = {
  morning: [[.185, 1.13, 1.24, .017], [.90, .99, 1.12], [1.07, 1.0, .89]], noon: [[.165, 1.17, 1.22, .015], [.92, 1.0, 1.09], [1.07, 1.0, .88]],
  golden: [[.150, 1.20, 1.27, .019], [.99, .98, 1.01], [1.16, 1.0, .74]], dusk: [[.150, 1.18, 1.22, .022], [.85, .98, 1.17], [1.13, 1.0, .82]],
  night: [[.200, 1.10, 1.26, .025], [.87, 1.0, 1.15], [1.09, 1.0, .88]], rain: [[.175, 1.12, 1.14, .020], [.90, 1.0, 1.10], [1.03, 1.0, .94]] };
const HAL = [[.5, .333], [.25, .667], [.75, .111], [.125, .444], [.625, .778], [.375, .222], [.875, .556], [.0625, .889]];

export class Gfx {
  constructor(canvas, tier) {
    this.canvas = canvas; this.tier = tier; this.q = { ...TIERS[tier] };
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false, depth: false });
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = true; r.info.autoReset = false;
    r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace;
    this.scale = 1; this.fs = new T.Mesh(new T.BufferGeometry(), null); this.fs.geometry.setDrawRange(0, 3); this.fs.frustumCulled = false;
    this.fsScene = new T.Scene(); this.fsScene.add(this.fs); this.fsCam = new T.Camera();
    this.sv = new T.Vector3(); this.sp4 = new T.Vector4(); this.prevVP = new T.Matrix4(); this.vp = new T.Matrix4(); this.carInv = new T.Matrix4(); this.fx = { exposure: 1, wet: 0, blur: 1, bloom: .12, sat: 1.06, contrast: 1.04, tint: new T.Vector3(1, 1, 1), vig: .28, focus: 0, fade: 1, warp: 0, drop: 0, glass: 0, shaft: 0, flash: 0, ae: 0, night: 0, dof: 0, streak: 0 }; this.lk = U(new T.Vector4(.21, 1, 1, .018)); this.tS = U(new T.Vector3(1, 1, 1)); this.tH = U(new T.Vector3(1, 1, 1)); this.carM = new T.Matrix4(); this.carP = new T.Matrix4(); this.vpU = new T.Matrix4(); this.fn = 0; this.sun = new T.Vector3(0, 1, 0);
    this.mats(); this.resize();
  }
  mats() {
    const q = this.q;
    this.mDown = pass(`uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 s(vec2 d){ vec3 c=fin(texture(t,uv+d*px).rgb); if(first>.5){ c=min(c,vec3(60.)); float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.9,2.6,l);} return c; }
      float W(vec3 c){ return 1./(1.+.35*max(c.r,max(c.g,c.b))); }
      void main(){ vec3 a=s(vec2(-2,2)),b=s(vec2(0,2)),c=s(vec2(2,2)),d=s(vec2(-2,0)),e=s(vec2(0)),f=s(vec2(2,0)),g=s(vec2(-2,-2)),h=s(vec2(0,-2)),i=s(vec2(2,-2)),j=s(vec2(-1,1)),k=s(vec2(1,1)),l=s(vec2(-1,-1)),m=s(vec2(1,-1));
        if(first>.5){ vec3 A=(a+b+d+e)*.25,B=(b+c+e+f)*.25,C=(d+e+g+h)*.25,D=(e+f+h+i)*.25,M=(j+k+l+m)*.25; float wa=W(A)*.125,wb=W(B)*.125,wc=W(C)*.125,wd=W(D)*.125,wm=W(M)*.5; o=vec4((A*wa+B*wb+C*wc+D*wd+M*wm)/(wa+wb+wc+wd+wm),1.); return; }
        o=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.); }`, { t: U(null), px: U(new T.Vector2()), first: U(0) });
    this.mUp = pass(`uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture(t,uv).rgb*4.; for(int i=0;i<4;i++){ vec2 d=vec2(i==0?-1.:i==1?1.:0.,i==2?-1.:i==3?1.:0.); c+=texture(t,uv+d*px).rgb*2.; c+=texture(t,uv+vec2(d.x+d.y,d.y-d.x)*px).rgb; } o=vec4(c/16.,1.); }`, { t: U(null), px: U(new T.Vector2()) });
    this.mUp.blending = T.AdditiveBlending; this.mUp.transparent = true;
    const recon = `uniform sampler2D tD; uniform mat4 iVP, VP, pVP; vec3 wpos(vec2 p,float d){ vec4 q=iVP*vec4(vec3(p,d)*2.-1.,1.); return q.xyz/q.w; }`;
    // every frame is drawn a fraction of a pixel aside and laid over the ones before: edges and fine texture come out as soft as on film
    /* other moving bodies: box on the ground (centre, heading), size, and how far each moved since the last picture */
    const NB = this.NB = q.taa > 1 || q.mb > 6 ? 10 : 6, vs = () => Array.from({ length: NB }, () => new T.Vector4()); this.bo = { a: vs(), b: vs(), c: vs(), n: U(0) };
    const BOD = `uniform vec4 bA[${NB}],bB[${NB}],bC[${NB}]; uniform int bN;
      int bod(vec3 P){ for(int i=0;i<${NB};i++){ if(i>=bN) break; vec2 e=P.xz-bA[i].xy; float s=bA[i].z,c=bA[i].w; if(abs(e.x*c-e.y*s)<bB[i].x&&abs(e.x*s+e.y*c)<bB[i].y&&P.y>bB[i].z&&P.y<bB[i].w) return i; } return -1; }
      vec3 was(int i,vec3 P){ vec2 e=P.xz-bA[i].xy; float a=bC[i].z; return vec3(bA[i].x-bC[i].x+e.x-a*e.y,P.y-bC[i].w,bA[i].y-bC[i].y+e.y+a*e.x); }`, bu = { bA: U(this.bo.a), bB: U(this.bo.b), bC: U(this.bo.c), bN: this.bo.n };
    this.mTAA = pass(`uniform sampler2D tC,tH; ${recon} ${BOD} uniform mat4 VPu,carInv,carMv; uniform vec3 carBox; uniform vec2 px; uniform float k;
      vec3 tn(vec3 c){ c=fin(c); return c/(1.+max(c.r,max(c.g,c.b))); } vec3 it(vec3 c){ return c/max(1e-3,1.-max(c.r,max(c.g,c.b))); }
      void main(){ vec4 c0=texture(tC,uv); c0.rgb=fin(c0.rgb); if(bad(c0.a)) c0.a=1.; vec3 c=tn(min(c0.rgb,vec3(300.))); if(k>=1.){ o=vec4(it(min(c,.9966)),c0.a); return; }
        float d=texture(tD,uv).r; vec2 du=vec2(0.); for(int i=0;i<4;i++){ vec2 e=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.)*px; float z=texture(tD,uv+e).r; if(z<d){ d=z; du=e; } }
        vec3 P=wpos(uv+du,d),Q=P; vec3 L=abs((carInv*vec4(P,1.)).xyz)-carBox; if(max(L.x,max(L.y,L.z))<0.) Q=(carMv*vec4(P,1.)).xyz; else { int b=bod(P); if(b>=0) Q=was(b,P); }
        vec4 a=VPu*vec4(P,1.),b=pVP*vec4(Q,1.); vec2 v=(a.xy/a.w-b.xy/b.w)*.5,h=uv-v; if(b.w<=0.||h.x<0.||h.y<0.||h.x>1.||h.y>1.){ o=c0; return; }
        vec3 m=c,s=c*c; float n=1.,mx=0.,l;
        #ifdef FULL
        for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ if(x==0&&y==0) continue; vec3 t=tn(min(texture(tC,uv+vec2(x,y)*px).rgb,vec3(300.))); m+=t; s+=t*t; n+=1.; mx=max(mx,max(t.r,max(t.g,t.b))); }
        vec2 ip=h/px,f=fract(ip-.5),p1=(floor(ip-.5)+.5)*px; vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,t0=p1-px,t3=p1+2.*px,t12=p1+w2/w12*px;
        vec4 H=texture(tH,vec2(t12.x,t0.y))*w12.x*w0.y+texture(tH,vec2(t0.x,t12.y))*w0.x*w12.y+texture(tH,t12)*w12.x*w12.y+texture(tH,vec2(t3.x,t12.y))*w3.x*w12.y+texture(tH,vec2(t12.x,t3.y))*w12.x*w3.y; H/=w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y; H=max(H,0.);
        #else
        for(int i=0;i<4;i++){ vec3 t=tn(min(texture(tC,uv+vec2(i==0?-1.:i==1?1.:0.,i==2?-1.:i==3?1.:0.)*px).rgb,vec3(300.))); m+=t; s+=t*t; n+=1.; mx=max(mx,max(t.r,max(t.g,t.b))); } vec4 H=texture(tH,h);
        #endif
        /* one lone pixel much brighter than all its neighbours is a speck of glare, not a lamp: bring it down to them */
        l=max(c.r,max(c.g,c.b)); mx=mx*1.06+.02; if(l>mx){ vec3 k=c*(mx/l); m+=k-c; s+=k*k-c*c; c=k; }
        if(bad(H.r+H.g+H.b+H.a)){ o=c0; return; } m/=n; s=sqrt(max(s/n-m*m,0.))*1.25+.0015; vec3 g=tn(H.rgb),e=g-m; vec3 r=abs(e/s); float q=max(r.x,max(r.y,r.z)); if(q>1.) g=m+e/q;
        float w=mix(k,.32,clamp(length(v/px)/40.,0.,1.)); o=vec4(it(clamp(mix(g,c,w),0.,.9966)),mix(H.a,c0.a,w)); }`,
      { ...bu, tC: U(null), tH: U(null), tD: U(null), iVP: U(new T.Matrix4()), VP: U(this.vp), VPu: U(this.vpU), pVP: U(this.prevVP), carInv: U(this.carInv), carMv: U(new T.Matrix4()), carBox: U(new T.Vector3(1.25, 1.7, 2.9)), px: U(new T.Vector2()), k: U(1) }, q.taa > 1 ? { FULL: 1 } : {});
    // lens: the car is in focus, what lies far behind or right at the camera goes soft
    this.mDof = pass(`uniform sampler2D tC,tD; uniform vec2 px; uniform float near,far,zf,A,asp,cor; float zl(vec2 u){ return near*far/(far-texture(tD,u).r*(far-near)); } float cc(float z){ return A*clamp(z>zf*1.25?1.-zf*1.25/z:z<zf*.55?(zf*.55/z-1.)*.9:0.,0.,1.); }
      void main(){ float z=zl(uv),r=cc(z); vec2 e=uv-.5; r=max(r,cor*smoothstep(.16,.5,dot(e,e))*A); vec3 s=min(texture(tC,uv).rgb,vec3(20.)); float w=1.; float a0=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(r>px.y*.35) for(int i=0;i<DOF;i++){ float k=sqrt((float(i)+.6)/float(DOF)),a=a0+float(i)*2.39996; vec2 q=uv+vec2(cos(a)/asp,sin(a))*k*r; float zq=zl(q),t=cc(zq); float g=zq>z*.96?1.:smoothstep(k*r*.5,k*r,t); s+=min(texture(tC,q).rgb,vec3(20.))*g; w+=g; }
        o=vec4(s/w,smoothstep(.45,1.5,r/px.y)); }`, { tC: U(null), tD: U(null), px: U(new T.Vector2()), near: U(.1), far: U(1), zf: U(6), A: U(0), asp: U(1), cor: U(1) }, { DOF: Math.max(1, q.dof || 0) });
    // wide-screen lens: bright lamps draw a thin line of light across the picture
    this.mStk = pass(`uniform sampler2D t; uniform vec2 d; uniform float cut; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-8;i<9;i++){ float g=exp(-abs(float(i))*.30); vec3 c=min(texture(t,uv+d*float(i)).rgb,vec3(24.)); if(cut>0.){ float l=max(c.r,max(c.g,c.b)); c*=max(0.,l-cut)/max(l,1e-3); } s+=c*g; w+=g; } o=vec4(s/w,1.); }`, { t: U(null), d: U(new T.Vector2()), cut: U(0) });
    this.mSSR = pass(`uniform sampler2D tC; ${recon} uniform vec3 eye; uniform float near,far,time,fr; 
      float h12(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
      void main(){ float a=texture(tC,uv).a; float rf=1.-a; if(rf<.02||rf>1.01){ o=vec4(0.); return; }
        float d=texture(tD,uv).r; vec3 P=wpos(uv,d); vec3 V=normalize(P-eye); 
        vec3 N=normalize(cross(dFdx(P),dFdy(P))); if(dot(N,V)>0.) N=-N; float fl=smoothstep(.6,.8,N.y); N=normalize(mix(N,vec3(0,1,0),.6*fl)); float dist=length(P-eye); if(rf<.3&&dist>70.||fl<.5&&dist>60.){ o=vec4(0.); return; } float ro=(1.-rf)*(1.-rf); { float h1=h12(gl_FragCoord.yx+fr*7.13)-.5,h2=h12(gl_FragCoord.xy*1.7+fr*3.77)-.5; N=normalize(N+vec3(h1,0.,h2)*ro*.17*fl); }
        vec3 Rr=reflect(V,N); float st=.35+dist*.035; float j=h12(gl_FragCoord.xy+fract(time)*61.); 
        vec3 q=P+N*.05; float t=0.; vec3 c=vec3(0.); float hit=0.; float ps=0.;
        for(int i=0;i<STEPS;i++){ float s=st*(i==0?(.3+j):1.); t+=s; q=P+N*.04+Rr*t; vec4 c4=VP*vec4(q,1.); if(c4.w<=0.) break; vec3 n=c4.xyz/c4.w*.5+.5; if(n.x<0.||n.x>1.||n.y<0.||n.y>1.) break;
          float sd=texture(tD,n.xy).r; float zs=2.*near*far/(far+near-(sd*2.-1.)*(far-near)); float th=c4.w-zs;
          if(sd<1. && th>0. && th<s*1.6+.4){ float lo=ps,hi=t; for(int k=0;k<4;k++){ float m=.5*(lo+hi); vec4 m4=VP*vec4(P+N*.04+Rr*m,1.); vec2 mu=m4.xy/m4.w*.5+.5; float md=texture(tD,mu).r; float mz=2.*near*far/(far+near-(md*2.-1.)*(far-near)); if(m4.w>mz) hi=m; else lo=m; n.xy=mu; }
            vec2 e=smoothstep(vec2(0.),vec2(.08),n.xy)*smoothstep(vec2(0.),vec2(.08),1.-n.xy); hit=e.x*e.y; c=min(texture(tC,n.xy).rgb,vec3(14.)); break; }
          ps=t; st*=1.16; }
        float fr=.05+.95*pow(1.-max(dot(-V,N),0.),4.); o=vec4(c*hit,hit)*rf*fr; }`,
      { tC: U(null), tD: U(null), iVP: U(new T.Matrix4()), VP: U(this.vp), pVP: U(null), eye: U(new T.Vector3()), near: U(.1), far: U(1), time: U(0), fr: U(0) }, { STEPS: Math.max(1, q.ssr) });
    // half-resolution light pass: r ambient occlusion, g fine shadow towards the sun, b/a light bounced off lit things nearby (brightness, warmth)
    this.mAO = pass(`${recon} uniform sampler2D tC; uniform vec3 eye; uniform vec2 px; uniform float ph,fr; uniform vec4 sun;
      float h12(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
      void main(){ float d=texture(tD,uv).r; o=vec4(1.,1.,0.,0.); if(d>=1.) return; vec3 P=wpos(uv,d); float z=length(P-eye); if(z>220.) return;
        vec3 l=wpos(uv-vec2(px.x,0.),texture(tD,uv-vec2(px.x,0.)).r)-P,r=wpos(uv+vec2(px.x,0.),texture(tD,uv+vec2(px.x,0.)).r)-P,b=wpos(uv-vec2(0.,px.y),texture(tD,uv-vec2(0.,px.y)).r)-P,t=wpos(uv+vec2(0.,px.y),texture(tD,uv+vec2(0.,px.y)).r)-P;
        vec3 X=dot(l,l)<dot(r,r)?-l:r,Y=dot(b,b)<dot(t,t)?-b:t; vec3 N=normalize(cross(X,Y)); if(dot(N,P-eye)>0.) N=-N;
        float n0=h12(gl_FragCoord.xy+fr*5.588238),n1=fract(n0*7.77+fr*.618),a0=n0*6.2831853,asp=px.x/px.y;
        if(z<130.){ // horizons to both sides of each slice: how much of the sky over this spot is really open
          float R=1.5+z*.016,sr=min(R*ph/z,.20),s=0.; vec3 V3=(eye-P)/z,cx=normalize(wpos(uv+vec2(.01,0.),d)-P),cy=normalize(wpos(uv+vec2(0.,.01),d)-P); float bi=.018+z*.0007;
          for(int i=0;i<SL;i++){ float f=(float(i)+n0)*3.14159/float(SL); vec2 om=vec2(cos(f),sin(f)); vec3 D3=cx*om.x+cy*om.y,ax=normalize(cross(D3,V3)),oD=D3-dot(D3,V3)*V3,pN=N-ax*dot(N,ax); float pl=length(pN)+1e-5,cn=clamp(dot(pN,V3)/pl,0.,1.),n=sign(dot(oD,pN))*acos(cn); vec2 h=vec2(0.);
            for(int e=0;e<2;e++){ float sg=e==0?-1.:1.,lo=cos(n+sg*1.5708),hc=lo; for(int j=0;j<ST;j++){ float k=(float(j)+.25+.75*n1)/float(ST); k*=k; vec2 q=uv+sg*vec2(om.x*asp,om.y)*max(sr*k,px.y*(1.+float(j))); if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) break; vec3 v=wpos(q,texture(tD,q).r)-P; float l2=length(v)+1e-4,w=clamp((1.-l2/R)*1.7,0.,1.); hc=max(hc,mix(lo,dot(v,V3)/l2-bi,w)); } float a=sg*acos(clamp(hc,-1.,1.)); h[e]=n+clamp(a-n,-1.5708,1.5708); }
            s+=pl*.25*(2.*cn+2.*(h.x+h.y)*sin(n)-cos(2.*h.x-n)-cos(2.*h.y-n)); }
          o.r=mix(clamp(s/float(SL)*1.04,0.,1.),1.,smoothstep(70.,125.,z)); }
        #if GI > 0
        { float R=5.+z*.05,sr=min(R*ph/z,.42); vec3 g=vec3(0.);
          for(int i=0;i<GI;i++){ float k=(float(i)+fract(n0*7.31+.13))/float(GI); float a=a0*1.7+float(i)*2.39996; vec2 q=uv+vec2(cos(a)*asp,sin(a))*sr*(.06+.94*k*k); if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) continue; float qd=texture(tD,q).r; if(qd>=1.) continue; vec3 v=wpos(q,qd)-P; float vv=dot(v,v),c=dot(v,N)/(sqrt(vv)+.02); g+=min(texture(tC,q).rgb,vec3(5.))*max(0.,c-.06)*max(0.,1.-vv/(R*R*2.))*(.35+.65*k); }
          g*=2.6/float(GI); o.b=dot(g,vec3(.33)); o.a=(g.r-g.b)*.5; }
        #endif
        #if CS > 0
        if(sun.w>0.){ float nl=dot(N,sun.xyz); if(nl>.02){ float L=.32+z*.022; vec3 p0=P+N*(.012+z*.0011); float jt=fract(n0*3.17+.4); for(int i=0;i<CS;i++){ float k=(float(i)+.35+jt*.65)/float(CS); vec4 c=VP*vec4(p0+sun.xyz*L*k*k,1.); if(c.w<=0.) break; vec2 q=c.xy/c.w*.5+.5; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) break; float zq=length(wpos(q,texture(tD,q).r)-eye),zp=length(p0+sun.xyz*L*k*k-eye); float th=zp-zq; if(th>.006+z*.0012&&th<.22+z*.02){ o.g=1.-smoothstep(0.,.10,nl)*(1.-smoothstep(150.,215.,z))*(1.-.45*k); break; } } } }
        #endif
      }`, { tC: U(null), tD: U(null), iVP: U(new T.Matrix4()), VP: U(this.vp), pVP: U(null), eye: U(new T.Vector3()), px: U(new T.Vector2()), ph: U(1), fr: U(0), sun: U(new T.Vector4()) }, { SL: q.ao > 10 ? 3 : 2, ST: q.ao > 10 ? 4 : q.ao > 7 ? 3 : 2, GI: q.gi || 0, CS: q.cs || 0 });
    // the same for the half-size passes: each frame looks in other directions, the frames before fill in the rest
    this.mTmp = pass(`uniform sampler2D tN,tO; ${recon} uniform vec2 px; uniform vec4 nv; uniform float k; void main(){ vec4 c=texture(tN,uv); if(bad(c.r+c.g+c.b+c.a)) c=nv; if(k>=1.){ o=c; return; } vec4 a=c,b=c,m=c,s=c*c; for(int i=0;i<8;i++){ float f=float(i)*.7854; vec4 t=texture(tN,uv+vec2(cos(f),sin(f))*px*1.6); m+=t; s+=t*t; } m/=9.; s=sqrt(max(s/9.-m*m,0.))*1.5+.004; vec4 p=pVP*vec4(wpos(uv,texture(tD,uv).r),1.); vec2 q=p.xy/p.w*.5+.5; if(p.w<=0.||q.x<0.||q.y<0.||q.x>1.||q.y>1.){ o=m; return; } vec4 h=texture(tO,q); if(bad(h.r+h.g+h.b+h.a+m.r+m.g+m.b+m.a)){ o=c; return; } o=mix(clamp(h,m-s,m+s),c,k); }`, { nv: U(new T.Vector4()), tN: U(null), tO: U(null), tD: U(null), iVP: U(new T.Matrix4()), VP: U(this.vp), pVP: U(this.prevVP), px: U(new T.Vector2()), k: U(1) });
    this.mAB = pass(`uniform sampler2D t,tD; uniform vec2 d; uniform vec2 nf; float zl(vec2 u){ return nf.x*nf.y/(nf.y-texture(tD,u).r*(nf.y-nf.x)); } void main(){ vec4 s=texture(t,uv)*.3; float z=zl(uv),w=.3; for(int i=1;i<4;i++){ float g=i==1?.24:i==2?.16:.10; for(int j=-1;j<2;j+=2){ vec2 q=uv+d*float(i*j); float k=g*max(0.,1.-abs(zl(q)-z)/(.25+z*.03)); s+=texture(t,q)*k; w+=k; } } o=s/w; }`, { t: U(null), tD: U(null), d: U(new T.Vector2()), nf: U(new T.Vector2(.1, 1)) });
    // light shafts: bright sky smeared away from the sun
    this.mRay = pass(`uniform sampler2D tC,tD; uniform vec3 sp; uniform float time; void main(){ vec2 d=sp.xy-uv; float l=length(d); d*=min(1.,.55/max(l,1e-4))/14.; float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec3 c=vec3(0.); float w=1.,s=0.; for(int i=0;i<14;i++){ vec2 q=uv+d*(float(i)+j); s+=w; if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.&&texture(tD,q).r>=1.){ vec3 k=min(texture(tC,q).rgb,vec3(5.)); c+=k*w*smoothstep(.55,.0,distance(q,sp.xy)); } w*=.93; } o=vec4(c/s*sp.z*smoothstep(1.15,.1,l),1.); }`, { tC: U(null), tD: U(null), sp: U(new T.Vector3()), time: U(0) });
    this.mBlur = pass(`uniform sampler2D t; uniform vec2 d; void main(){ vec4 c=texture(t,uv)*.28; c+=(texture(t,uv+d)+texture(t,uv-d))*.22; c+=(texture(t,uv+d*2.3)+texture(t,uv-d*2.3))*.14; o=c; }`, { t: U(null), d: U(new T.Vector2()) });
    // the eye of the camera: metered average of the scene, slowly adapting (rgb: mean colour for a little white balance)
    this.mEye = pass(`uniform sampler2D tC,tD,tP; uniform float near,far,k; void main(){ vec3 s=vec3(0.); float w=0.; for(int y=0;y<9;y++) for(int x=0;x<14;x++){ vec2 q=vec2((float(x)+.5)/14.,(float(y)+.5)/9.); float d=texture(tD,q).r; if(near*far/(far-d*(far-near))<2.5) continue; vec3 c=min(fin(texture(tC,q).rgb),vec3(6.)); float g=(q.y<.68?1.:.35)*(1.-.5*abs(q.x-.5)); s+=log(c+.004)*g; w+=g; } vec3 p=texture(tP,vec2(.5)).rgb,a=w>0.?exp(s/w):p; if(bad(a.r+a.g+a.b)) a=vec3(.18); o=vec4(bad(p.r+p.g+p.b)?a:mix(p,a,k),1.); }`, { tC: U(null), tD: U(null), tP: U(null), near: U(.1), far: U(1), k: U(1) });
    this.e ||= [0, 1].map(() => new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: false, minFilter: T.NearestFilter, magFilter: T.NearestFilter }));
    this.mOut = pass(`uniform sampler2D tC,tB,tS,tA,tR,tE,tG,tK,tDu,tF,tL; uniform vec4 lk; uniform vec3 cs,ch; uniform float dof,streak; uniform vec4 gm; uniform vec3 ge; uniform float ae,kr; ${recon} ${BOD} uniform float bW[${NB}]; uniform mat4 carInv; uniform vec3 carBox,tint; uniform vec2 px; uniform float exposure,bloom,blur,sat,contrast,vig,time,wet,fade,focus,near,far,warp,drop,glass,shaft,flash,asp; uniform vec2 film; uniform float night; float cab(vec2 u){ float d=texture(tD,u).r; return near*far/(far-d*(far-near)); }
      // cockpit: depth along the interior plate's own axis (it ends at 1.5 m), so nothing inside the cabin counts as glass wherever the driver looks
      uniform mat4 cI; const vec3 PF=vec3(0.,-.12187,.99255); float pane(vec2 u){ vec3 q=(cI*vec4(wpos(u,texture(tD,u).r),1.)).xyz-ge; return max(smoothstep(1.52,1.60,dot(q,PF)),smoothstep(3.6,4.4,length(q))); }
      vec3 aces(vec3 v){ const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); v=a*v; vec3 p=v*(v+.0245786)-.000090537,q=v*(.983729*v+.432951)+.238081; return clamp(b*(p/q),0.,1.); }
      float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      vec3 tone(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); } vec3 itone(vec3 c){ return c/max(1e-3,1.-max(c.r,max(c.g,c.b))); }
      vec3 smp(vec2 p){ vec3 c=fin(texture(tC,p).rgb);
        #ifdef SSR
        if(wet>0.){ vec4 s=texture(tS,p); if(!bad(s.r+s.g+s.b+s.a)) c=c*(1.-min(s.a,.9)*.55)+s.rgb; }
        #endif
        
        #ifdef DOF
        if(dof>0.){ vec4 f=texture(tF,p); if(!bad(f.r+f.g+f.b+f.a)) c=mix(c,f.rgb,f.a); }
        #endif
        return min(c,vec3(80.)); }
      // rain on the lens: resting beads and streaks that run down
      vec2 rnd2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
      vec2 lens(vec2 u){ vec2 g=vec2(u.x*asp,u.y),n=vec2(0.); for(int i=0;i<2;i++){ float s=i==0?9.:17.; vec2 q=g*s+float(i)*7.3; vec2 id=floor(q),f=fract(q)-.5; vec2 h=rnd2(id); float drop=gm.x>.5?.95:drop; float t=fract(time*.1+h.x*7.+h.y); float k=step(h.y,.42*drop)*smoothstep(0.,.05,t)*smoothstep(1.,.35,t); vec2 e=f-(h-.5)*.55; float r=.045+.15*pow(fract(h.x*17.),2.5); e+=.02*sin(e.yx*31.+h*9.); float dd=length(e*vec2(1.,.8))/r; if(dd<1.) n+=e/r*k*(1.-smoothstep(.45,1.,dd))*(i==0?.034:.020); }
        { vec2 q=vec2(g.x*7.,g.y*1.6); float id=floor(q.x); vec2 h=rnd2(vec2(id,3.)); float sp=time*(.10+.16*h.x)*(h.y>.5?1.:1.6); q.y+=sp*1.6+h.y*5.; float iy=floor(q.y); vec2 h2=rnd2(vec2(id,iy)); vec2 f=vec2(fract(q.x)-.5,fract(q.y)); float wx=.18*sin(f.y*9.+h2.x*6.)+(h2.x-.5)*.4; float on=step(h2.y,.38*(gm.x>.5?.9:drop)); vec2 e=vec2((f.x-wx)*1.,(f.y-.18)*4.4); float dd=length(e)/.15; if(dd<1.) n+=e/.15*on*(1.-smoothstep(.5,1.,dd))*.034; float tr=smoothstep(.09,.03,abs(f.x-wx))*step(.18,f.y)*smoothstep(.95,.2,f.y)*on; n.x+=(f.x-wx)*tr*.10; } return n; }
      const float WA=768./288.; float arc(vec2 q,vec3 p){ vec2 e=q-p.xy; float r=length(e),a=atan(e.y,e.x); return smoothstep(p.z,p.z-.012,r)*smoothstep(.16*p.z,.2*p.z,r)*smoothstep(.03,.07,a)*smoothstep(1.88,1.84,a); }
      vec2 blade(vec2 q,vec3 p,float th){ vec2 e=q-p.xy,d=vec2(cos(th),sin(th)); float l=dot(e,d),n=dot(e,vec2(-d.y,d.x)); float b=smoothstep(.011,.006,abs(n))*step(.16*p.z,l)*step(l,p.z),a=smoothstep(.012,.007,abs(n+.012-.02*l))*step(0.,l)*step(l,p.z*.62); return vec2(max(a,b),smoothstep(.05,.0,abs(n-.02))*step(.16*p.z,l)*step(l,p.z)); }
      void main(){ vec2 uv=uv; vec2 ln=vec2(0.); vec2 gu=uv; vec4 gt=vec4(0.); float vis=0.; vec3 kk=vec3(0.);
        if(gm.x>.5){ vis=1.; if(gm.x<1.5){ vis=pane(uv); vec3 gl=(cI*vec4(wpos(uv,.5),1.)).xyz-ge; vis*=step(.05,gl.z); gl/=max(gl.z,.05); gu=vec2(.42-gl.x*.42,.30+gl.y*1.12); vis*=smoothstep(1.30,1.08,gu.x)*smoothstep(-.32,-.08,gu.x); }
          gt=texture(tG,gu)*vis; float f=gt.g; if(f>.02&&vis>0.){ vec2 q=gu*vec2(WA,1.); vec2 w=vec2(sin(q.y*19.+sin(q.x*41.+time*1.3)*1.6+q.x*63.),cos(q.x*57.+sin(q.y*21.+time*3.1)*2.+q.y*11.)); w*=.5+.5*sin(q.x*13.+sin(q.y*7.+time)*2.); ln+=w*.0045*smoothstep(.45,1.,f)+(lens(vec2(q.x/asp,q.y)*.9)+lens(vec2(q.x/asp+.37,q.y*1.1+.21)*1.7)*.7)*min(f*2.5,1.)*1.3; vec2 u2=clamp(uv-ln*vec2(1./asp,1.)*2.2,.002,.998); ln*=vis; if(gm.x>1.5||pane(u2)>.99) uv=mix(uv,u2,vis); else ln*=.4; }
          if(kr>.5&&vis>0.){ vec2 k1=vec2(1./1200.,0.),k2=vec2(0.,1./450.); kk=vec3(texture(tK,gu).r,texture(tK,gu+k1).r-texture(tK,gu-k1).r,texture(tK,gu+k2).r-texture(tK,gu-k2).r)*vis; vec2 u2=clamp(uv-kk.yz*.012,.002,.998); if(pane(u2)>.99) uv=u2; } }
        else if(drop>.01){ ln=lens(uv); vec2 u2=clamp(uv-ln*vec2(1./asp,1.)*2.2,.002,.998); if(glass>.5&&min(cab(uv),cab(u2))<1.6) ln=vec2(0.); else uv=u2; } vec2 p=uv; vec3 c;
        #if MB > 0
        float d=texture(tD,uv).r; vec3 P=wpos(uv,d); vec3 L=abs((carInv*vec4(P,1.)).xyz)-carBox; float isCar=step(max(L.x,max(L.y,L.z)),0.); bool ck=gm.x>.5&&gm.x<1.5; if(ck) isCar=max(isCar,1.-pane(uv));
        int bi=isCar>.5?-1:bod(P); vec4 pp=pVP*vec4(bi<0?P:was(bi,P),1.); vec2 v=(uv-(pp.xy/pp.w*.5+.5))*blur*(1.-isCar); float l=length(v); v*=min(1.,.045*max(1.,blur/.5)/max(l,1e-5));
        float j=h12(gl_FragCoord.xy+time*13.)-.5; vec3 acc=vec3(0.); float w=0.;
        if(l>.0008){ for(int i=0;i<MB;i++){ float t=(float(i)+j+.5)/float(MB)-.5; vec2 q=uv+v*t; float sd=texture(tD,q).r; vec3 Q=wpos(q,sd); vec3 M=abs((carInv*vec4(Q,1.)).xyz)-carBox; float ww=max(M.x,max(M.y,M.z))<0.?0.:1.; if(ww>0.){ int b=bod(Q); if(b>=0&&b!=bi) ww=bW[b]; } if(ck) ww*=pane(q); acc+=tone(smp(q))*ww; w+=ww; } }
        c=w>0.?itone(acc/w):smp(uv);
        #else
        c=smp(uv);
        #endif
        if(vis>0.){ vec3 amb=texture(tB,clamp(gu*.5+.25,0.,1.)).rgb*.35+texture(tB,uv).rgb*.65; amb=min(amb,vec3(1.6)/max(exposure,.2)); vec2 q=gu*vec2(WA,1.); float du=texture(tDu,q*.9).r; float ins=gm.x<1.5?max(arc(q,vec3(.80,-.02,.99)),arc(q,vec3(1.76,-.02,.90))):1.; float dm=mix(gm.z,gm.w,ins)*vis; c=mix(c,amb*vec3(.95,.88,.76),clamp(dm*(.10+du*1.1),0.,.72));
          float m=smoothstep(.10,.55,gt.r); if(m>0.){ vec2 e=vec2(1./768.,1./288.); float hx=texture(tG,gu+vec2(e.x,0.)).r-texture(tG,gu-vec2(e.x,0.)).r,hy=texture(tG,gu+vec2(0.,e.y)).r-texture(tG,gu-vec2(0.,e.y)).r; vec3 mc=vec3(.40,.27,.165)*(.25+gt.b*.85)*(dot(amb,vec3(.33))*.55+.012)*(1.+clamp(hx*.8-hy*1.4,-.6,1.2)); c=mix(c*mix(vec3(1.),vec3(.72,.55,.38),min(gt.r*3.,1.)),mc,m*.96); }
          if(kk.x>.01){ float g=dot(amb,vec3(.33)); c=mix(c,vec3(g*1.55+.02),kk.x*.80); c*=1.+clamp(kk.y-kk.z,-.8,1.2)*.8; }
          if(gm.x<1.5&&gm.y>0.){ vec2 b=max(blade(q,vec3(.80,-.02,.99),gm.y),blade(q,vec3(1.76,-.02,.90),gm.y)); c*=1.-b.y*.12*vis; c=mix(c,amb*.035,b.x*vis*.97); } }
        #ifdef SHARP
        { vec3 n=smp(uv+vec2(px.x,0.))+smp(uv-vec2(px.x,0.))+smp(uv+vec2(0.,px.y))+smp(uv-vec2(0.,px.y)); vec3 k=tone(c),m=tone(n*.25); c=itone(clamp(k+(k-m)*.05,0.,.995)); }
        #endif
        #ifdef AOC
        { vec4 A=texture(tA,uv); float a=A.r,cl=dot(c,vec3(.25))*exposure; float lit=smoothstep(.03,.22,cl); a=mix(a*a*.55+a*.45,1.,clamp(cl-.25,0.,.55)); c*=vec3(a)+vec3(.05,.03,.0)*(1.-a); c*=mix(vec3(1.),mix(vec3(.80,.82,.85),vec3(.44,.47,.54),lit),1.-A.g); vec3 gb=max(vec3(0.),A.b+A.a*vec3(1.,-.15,-1.)); { float nb=dot(texture(tB,uv).rgb,vec3(.33)); vec3 al=clamp(c/(nb*1.9+.015),vec3(.05),vec3(1.)); c+=gb*al*.62*(1.-.4*lit); } c+=texture(tR,uv).rgb*shaft; }
        #endif
        c*=1.+dot(ln,vec2(-9.,16.)); c+=vec3(.55,.62,.8)*flash*.22; c*=1.+flash*1.1;
        vec3 bl=fin(texture(tB,uv).rgb); vec2 q=uv-.5; float r=dot(q,q); c+=bl*bloom*vec3(1.22,.97,.86);
        #ifdef DOF
        if(streak>0.){ vec3 k=texture(tL,uv).rgb; c+=mix(k,dot(k,vec3(.33))*vec3(.45,.75,1.5),.55)*streak; }
        #endif
        
        if(ae>0.){ vec3 a=texture(tE,vec2(.5)).rgb; if(bad(a.r+a.g+a.b)) a=vec3(.18); a=max(a,vec3(.004)); float l=dot(a,vec3(.3,.5,.2)); c*=clamp(pow(lk.x/(l*exposure),ae),.62,1.+1.5*ae); float wb=clamp(sqrt(a.b/a.r),.80,1.22); wb=mix(1.,wb,ae*.55); c*=vec3(wb,1.,1./wb); }
        c*=tint*exposure*fade; { float q=dot(c,vec3(.2126,.7152,.0722)); c*=clamp(pow(max(q,1e-4)/.17,lk.y-1.),.45,1.35); } c=aces(c); 
        float g=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(g),c,sat*lk.z*mix(1.,.84,smoothstep(.55,1.,g))); { float sh=1.-smoothstep(0.,.42,g),hi=smoothstep(.35,.95,g); c*=mix(vec3(1.),film.x>0.?cs:vec3(1.),sh*abs(film.x)); c*=mix(vec3(1.),ch,hi*abs(film.x)); c=max(c,0.); c=c*(1.-film.y)+film.y*vec3(.92,1.,1.12)*.6*(1.-c); } { float mx=max(c.r,c.b),kg=clamp((c.g-mx)/max(c.g,.02)*2.2,0.,1.)*clamp((c.r-c.b)/max(c.g,.02)*3.2-.1,0.,1.)*.5,kb=clamp((c.b-max(c.r,c.g))/max(c.b,.02)*1.5,0.,1.)*.36; c=mix(c,vec3(c.g*.84,c.g*.80,c.b*.7+c.g*.09),kg); float g2=dot(c,vec3(.2126,.7152,.0722)); c=mix(c,g2*vec3(.80,1.,1.24),kb*(1.-night)); }
        c*=1.-vig*smoothstep(.12,.75,r*1.5);
        c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),(contrast-1.)*3.+.03); c+=(h12(gl_FragCoord.xy+time*37.)+h12(gl_FragCoord.yx*1.3+time*23.)-1.)*lk.w*(1.-.72*dot(c,vec3(.33))); o=vec4(c,1.); }`,
      { ...bu, bW: U(this.bo.w = new Array(NB).fill(0)), tC: U(null), tB: U(null), tS: U(null), tA: U(null), tR: U(null), tE: U(null), tG: U(null), tK: U(null), tDu: U(null), tF: U(null), tL: U(null), lk: this.lk, cs: this.tS, ch: this.tH, gm: U(new T.Vector4(0, -1, 0, 0)), ge: U(new T.Vector3()), cI: U(new T.Matrix4()), kr: U(0), film: U(new T.Vector2(.85, .012)), asp: U(1), tD: U(null), iVP: U(new T.Matrix4()), VP: U(this.vp), pVP: U(this.prevVP), carInv: U(this.carInv), carBox: U(new T.Vector3(1.15, 1.6, 2.6)), px: U(new T.Vector2()), time: U(0), near: U(.1), far: U(1), ...Object.fromEntries(Object.entries(this.fx).map(([k, v]) => [k, U(v)])) },
      { MB: q.mb, SHARP: 1, ...(q.ssr ? { SSR: 1 } : {}), ...(q.ao ? { AOC: 1 } : {}), ...(q.dof ? { DOF: 1 } : {}) });
  }
  // the colours of the hour
  look(tod) { const L = LOOK[tod]; if (!L) { this.lk.value.set(.21, 1, 1, .018); this.tS.value.set(.90, 1, 1.10); this.tH.value.set(1.045, 1, .93); return; } this.lk.value.set(...L[0]); this.tS.value.set(...L[1]); this.tH.value.set(...L[2]); }
  // phones report a turned screen before the page has its new shape: compare with what the canvas really measures
  stale() { const w = this.canvas.clientWidth, h = this.canvas.clientHeight; return w > 0 && h > 0 && (Math.abs(w - this.cw) > 1 || Math.abs(h - this.ch) > 1); }
  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, this.q.dpr) * this.scale; this.cw = w; this.ch = h;
    this.w = Math.max(16, Math.round(w * d)); this.h = Math.max(16, Math.round(h * d)); this.r.setPixelRatio(1); this.r.setSize(this.w, this.h, false); this.aspect = w / h;
    for (const k of ['rt', 's0', 's1', 's2', 's3', 'a0', 'a1', 'a2', 'a3', 'g0', 'g1', 'h0', 'h1', 'f0', 'k0', 'k1']) this[k]?.dispose(); this.b?.forEach(x => x.dispose());
    const mk = (w, h, o = {}) => new T.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, ...o });
    this.rt = mk(this.w, this.h, { depthBuffer: true, samples: this.q.msaa }); this.rt.depthTexture = new T.DepthTexture(this.w, this.h, T.UnsignedIntType); this.rt.depthTexture.minFilter = this.rt.depthTexture.magFilter = T.NearestFilter;
    if (this.q.taa) { this.h0 = mk(this.w, this.h); this.h1 = mk(this.w, this.h); this.hk = 0; } if (this.q.dof) { this.f0 = mk(this.w / 2, this.h / 2); this.k0 = mk(this.w / 8, this.h / 8); this.k1 = mk(this.w / 8, this.h / 8); }
    if (this.q.ssr) { this.s0 = mk(this.w / 2, this.h / 2); this.s1 = mk(this.w / 2, this.h / 2); this.s2 = mk(this.w / 2, this.h / 2); this.s3 = mk(this.w / 2, this.h / 2); }
    if (this.q.ao) { this.a0 = mk(this.w / 2, this.h / 2); this.a1 = mk(this.w / 2, this.h / 2); this.a2 = mk(this.w / 2, this.h / 2); this.a3 = mk(this.w / 2, this.h / 2); this.g0 = mk(this.w / 5, this.h / 5); this.g1 = mk(this.w / 5, this.h / 5); }
    this.b = []; let bw = this.w / 2, bh = this.h / 2; for (let i = 0; i < this.q.bloom; i++) { this.b.push(mk(bw, bh)); bw /= 2; bh /= 2; }
  }
  blit(m, rt) { this.fs.material = m; this.r.setRenderTarget(rt); this.r.render(this.fsScene, this.fsCam); }
  /* a broken number in the camera or the look must never reach the picture: the last good one is used instead */
  sane(cam) { const p = cam.position, q = cam.quaternion, S = this.ok_ ||= { p: p.clone(), q: q.clone(), f: 60, x: {} }, X = this.fx; if (Number.isFinite(p.x + p.y + p.z + q.x + q.y + q.z + q.w + cam.fov) && cam.fov > 1) { S.p.copy(p); S.q.copy(q); S.f = cam.fov; } else { Number.isFinite(S.p.x + S.p.y + S.p.z) || S.p.set(0, 5, 0); Number.isFinite(S.q.x + S.q.y + S.q.z + S.q.w) || S.q.identity(); p.copy(S.p); q.copy(S.q); cam.fov = S.f; this.cut = true; this.lost = 1; } for (const k in X) if (typeof X[k] == 'number') { if (Number.isFinite(X[k])) S.x[k] = X[k]; else X[k] = S.x[k] ?? 0; } }
  render(scene, cam, time) {
    this.sane(cam);
    const r = this.r; r.info.reset(); cam.aspect = this.aspect; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); this.vpU.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const taa = this.q.taa; this.carM.copy(this.carInv).invert(); if (this.cut) { this.prevVP.copy(this.vpU); this.carP.copy(this.carM); this.hk = 0; }
    if (taa) { const j = HAL[this.fn++ % 8], e = cam.projectionMatrix.elements; e[8] += (j[0] - .5) * 2 / this.w; e[9] += (j[1] - .5) * 2 / this.h; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); }
    r.setRenderTarget(this.rt); r.autoClear = true; r.setClearColor(0, 1); r.render(scene, cam); r.autoClear = false;
    this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const D = this.rt.depthTexture; let C = this.rt.texture;
    const O = this.mOut.uniforms, iv = O.iVP.value.copy(this.vp).invert(), wet = !!this.q.ssr, fr = taa ? this.fn % 16 : 0, old = this.cut ? 0 : 1, acc = (src, a, b, k) => { const u = this.mTmp.uniforms; u.nv.value.set(a[0] == 'a' ? 1 : 0, a[0] == 'a' ? 1 : 0, 0, 0); u.tN.value = src.texture; u.tO.value = this[a].texture; u.tD.value = D; u.iVP.value = iv; u.px.value.set(2 / this.w, 2 / this.h); u.k.value = old && this.acN > 1 ? k : 1; this.blit(this.mTmp, this[b]); [this[a], this[b]] = [this[b], this[a]]; return this[a].texture; }; this.acN = old ? (this.acN || 0) + 1 : 1;
    if (taa) { const u = this.mTAA.uniforms; u.tC.value = C; u.tH.value = this.h0.texture; u.tD.value = D; u.iVP.value = iv; u.carMv.value.multiplyMatrices(this.carP, this.carInv); u.px.value.set(1 / this.w, 1 / this.h); u.k.value = Math.max(.09, 1 / ++this.hk); this.blit(this.mTAA, this.h1); [this.h0, this.h1] = [this.h1, this.h0]; C = this.h0.texture; }
    const lens = this.q.dof && this.fx.dof > 0; if (lens) { const u = this.mDof.uniforms; u.tC.value = C; u.tD.value = D; u.px.value.set(1 / this.w, 1 / this.h); u.near.value = cam.near; u.far.value = cam.far; u.zf.value = this.fx.focus || 6; u.A.value = this.fx.dof; u.asp.value = this.aspect; this.blit(this.mDof, this.f0); O.tF.value = this.f0.texture; }
    if (wet) { const u = this.mSSR.uniforms; u.tC.value = C; u.tD.value = D; u.iVP.value = iv; u.eye.value.setFromMatrixPosition(cam.matrixWorld); u.near.value = cam.near; u.far.value = cam.far; u.time.value = taa ? 0 : time; u.fr.value = fr; this.blit(this.mSSR, this.s0); const sr = acc(this.s0, 's2', 's3', .14);
      const b = this.mBlur.uniforms; b.t.value = sr; b.d.value.set(0, 3.2 / this.h); this.blit(this.mBlur, this.s1); b.t.value = this.s1.texture; b.d.value.set(1.4 / this.w, 0); this.blit(this.mBlur, this.s0); }
    if (this.q.ao) { const u = this.mAO.uniforms; u.tC.value = C; u.tD.value = D; u.sun.value.set(this.sun.x, this.sun.y, this.sun.z, this.sunL?.intensity > 3 ? 1 : 0); u.iVP.value = iv; u.eye.value.setFromMatrixPosition(cam.matrixWorld); u.px.value.set(1.5 / this.w, 1.5 / this.h); u.ph.value = .5 / Math.tan(cam.fov * Math.PI / 360); u.fr.value = fr; this.blit(this.mAO, this.a0); const ar = acc(this.a0, 'a2', 'a3', .12); const b = this.mAB.uniforms; b.tD.value = D; b.nf.value.set(cam.near, cam.far); b.t.value = ar; b.d.value.set(2 / this.w, 0); this.blit(this.mAB, this.a1); b.t.value = this.a1.texture; b.d.value.set(0, 2 / this.h); this.blit(this.mAB, this.a0); O.tA.value = this.a0.texture;
      const g = this.mRay.uniforms, S = this.sv.copy(this.sun).transformDirection(cam.matrixWorldInverse); const on = this.fx.shaft > .01 && S.z < -.2; this.sp4.set(S.x, S.y, S.z, 0).applyMatrix4(cam.projectionMatrix); g.sp.value.set(this.sp4.x / this.sp4.w * .5 + .5, this.sp4.y / this.sp4.w * .5 + .5, on ? Math.min(1, (-S.z - .2) * 3) : 0); if (on) { g.tC.value = C; g.tD.value = D; this.blit(this.mRay, this.g0); const b = this.mBlur.uniforms; b.t.value = this.g0.texture; b.d.value.set(5 / this.w, 0); this.blit(this.mBlur, this.g1); b.t.value = this.g1.texture; b.d.value.set(0, 5 / this.h); this.blit(this.mBlur, this.g0); } O.tR.value = on ? this.g0.texture : null; this.raysOn = on; }
    let src = C; const n = this.b.length; this.b.forEach((t, i) => { const u = this.mDown.uniforms; u.t.value = src; u.px.value.set(1 / (i ? this.b[i - 1].width : this.w), 1 / (i ? this.b[i - 1].height : this.h)); u.first.value = i ? 0 : 1; this.blit(this.mDown, t); src = t.texture; });
    const stk = this.q.dof && this.fx.streak > 0; if (stk) { const u = this.mStk.uniforms, s = this.b[2]; u.t.value = s.texture; u.cut.value = 1.4; u.d.value.set(1.3 / s.width, 0); this.blit(this.mStk, this.k0); u.t.value = this.k0.texture; u.cut.value = 0; u.d.value.set(5.2 / s.width, 0); this.blit(this.mStk, this.k1); O.tL.value = this.k1.texture; }
    for (let i = n - 2; i >= 0; i--) { const u = this.mUp.uniforms; u.t.value = this.b[i + 1].texture; u.px.value.set(1 / this.b[i + 1].width, 1 / this.b[i + 1].height); this.blit(this.mUp, this.b[i]); }
    O.tC.value = C; O.tD.value = D; O.tB.value = this.b[0].texture; O.tS.value = wet ? this.s0.texture : null; O.time.value = time % 1000; O.px.value.set(1 / this.w, 1 / this.h);
    for (const k in this.fx) if (typeof this.fx[k] == 'number') O[k].value = this.fx[k]; if (!this.raysOn) O.shaft.value = 0; O.asp.value = this.aspect; O.near.value = cam.near; O.far.value = cam.far; O.wet.value = wet ? 1 : 0;
    if (this.fx.ae > 0) { const u = this.mEye.uniforms, dt = Math.min(.1, Math.max(0, time - (this.et || 0))); u.tC.value = C; u.tD.value = D; u.near.value = cam.near; u.far.value = cam.far; u.tP.value = this.e[0].texture; u.k.value = this.cut || !this.eon ? 1 : 1 - Math.exp(-dt * 1.7); this.eon = 1; this.blit(this.mEye, this.e[1]); this.e.reverse(); O.tE.value = this.e[0].texture; } else this.eon = 0; this.et = time;
    if (!lens) O.dof.value = 0; if (!stk) O.streak.value = 0; this.cut = false;
    this.blit(this.mOut, null); this.prevVP.copy(this.vpU); this.carP.copy(this.carM);
  }
  // what else moves: l = [[key, x, y, z, heading, width, length, height], ...]. A car as fast as the camera stands still in the picture and stays sharp, an oncoming one streaks.
  /* room around the player's own machine that moves with it; a rider needs more of it than a car */
  own(bk) { const a = this.mTAA?.uniforms.carBox, b = this.mOut?.uniforms.carBox; if (a) a.value.set(bk ? 2 : 1.25, bk ? 2.5 : 1.7, 2.9); if (b) b.value.set(bk ? 2 : 1.15, bk ? 2.5 : 1.6, 2.6); }
  bodies(l, cam, vx, vz, dt) {
    const B = this.bo, p = cam.position, f = this.bf = (this.bf || 0) + 1; for (const e of l) e[8] = (e[1] - p.x) ** 2 + (e[3] - p.z) ** 2; l.sort((a, b) => a[8] - b[8]); let n = 0;
    for (const e of l) { const k = e[0], m = k.mb_ ||= { f: 0 }, ok = m.f == f - 1, dx = ok ? e[1] - m.x : 0, dz = ok ? e[3] - m.z : 0, dy = ok ? e[2] - m.y : 0; let dh = ok ? e[4] - m.h : 0; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); m.f = f; m.x = e[1]; m.y = e[2]; m.z = e[3]; m.h = e[4];
      if (n >= this.NB || e[8] > 14400 || dx * dx + dz * dz > 16) continue; B.a[n].set(e[1], e[3], Math.sin(e[4]), Math.cos(e[4])); const tw = e[5] < 1.2 && e[6] < 2.7; /* two wheels: the rider sits above the machine and leans out */ B.b[n].set(tw ? 1.1 : e[5] / 2 + .12, e[6] / 2 + .15, e[2] + .1, e[2] + (tw ? 2.2 : e[7] + .2)); B.c[n].set(dx, dz, dh, dy); const rv = Math.hypot(dx / dt - vx, dz / dt - vz); B.w[n] = Math.max(0, Math.min(1, (rv - 9) / 16)); n++; }
    B.n.value = n; }
  // keep frame time in budget by adapting the internal resolution
  adapt(dt) { this.acc = (this.acc || 0) + dt; this.cnt = (this.cnt || 0) + 1; if (this.acc < 1.2) return; const ms = this.acc / this.cnt * 1000; this.acc = this.cnt = 0; let s = this.scale;
    if (ms > 21) s = Math.max(this.q.min * .75, s * .9); else if (ms < 17.4 && s < 1) { this.good = (this.good || 0) + 1; if (this.good > 4) { s = Math.min(1, s * 1.06); this.good = 0; } } else this.good = 0; if (Math.abs(s - this.scale) > .01) { this.scale = s; this.resize(); this.cut = true; } }
}
