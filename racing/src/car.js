// Car visual rig: PBR paint (user colour via baked paint mask), glass, lights, spinning/steering wheels.
import * as T from 'three';
import { mesh, tex } from './load.js';
export const PAINT = { gloss: [.0, .32, 1], metallic: [.75, .3, 1], matte: [.15, .62, .0], pearl: [.45, .24, 1], chrome: [1, .06, 1] };
// light / glass zones in car space (metres; z = forward, y = up), tuned per model
// t/h = tail/head lamp [x0,x1,y0,y1] relative to half height, tb = lamp glow without red texels, g = glass [zmin,zmax,ymin]
const ZN = {
  c0: { t: [.48, .78, -.06, .14], h: [.6, .84, -.10, .10], g: [-2.0, .9, .2] }, c1: { t: [.33, .77, .0, .2], h: [.36, .8, -.15, .01], g: [-1.62, .75, .2] },
  c2: { t: [.38, .84, .1, .24], h: [.55, .84, -.07, .22], g: [-1.62, .8, .22] }, c3: { t: [.40, .82, .185, .215], h: [.46, .79, -.09, .10], tb: .5 },
  c4: { t: [.43, .82, .15, .33], h: [.57, .85, -.1, .25], g: [-1.3, 1, .18], tb: .12 }, c5: { t: [.6, .92, .0, .27], h: [.62, .94, -.34, .12], g: [-.9, 1.2, .15] },
  c8: { t: [.74, .97, -.02, .20], h: [.60, .92, -.04, .12], g: [-1.2, 1.15, .2] }, c6: { t: [.55, .75, .02, .16], h: [.53, .83, -.1, .15], g: [-1.6, .35, .25] }, c7: { t: [.88, .97, -.28, .14], h: [.78, .99, -.42, .08], g: [-.2, 1.1, .1], tb: .5 } };
const zones = (id, m) => { const z = ZN[id], o = m.H / 2 - .04, b = (a, zc, zh) => [[(a[0] + a[1]) / 2, o + (a[2] + a[3]) / 2, zc], [(a[1] - a[0]) / 2, (a[3] - a[2]) / 2, zh]]; const [tl, ts] = b(z.t, -(m.L / 2 - .4), .5), [hl, hs] = b(z.h, m.L / 2 - .5, .6); return { tl, ts, hl, hs, tb: z.tb || .015, gl: z.g ? [z.g[0], z.g[1], o + z.g[2], m.H + 1] : null }; };
const geo = p => { const g = new T.BufferGeometry(), ib = new T.InterleavedBuffer(new Uint16Array(p.vb.buffer), 8), i8 = new T.InterleavedBuffer(new Int8Array(p.vb.buffer), 16);
  g.setAttribute('position', new T.InterleavedBufferAttribute(ib, 3, 0, true)); g.setAttribute('normal', new T.InterleavedBufferAttribute(i8, 3, 8, true)); g.setAttribute('uv', new T.InterleavedBufferAttribute(ib, 2, 6, true)); g.setIndex(new T.BufferAttribute(p.ib, 1));
  g.boundingSphere = new T.Sphere(new T.Vector3(.5, .5, .5), .9); g.boundingBox = new T.Box3(new T.Vector3(), new T.Vector3(1, 1, 1)); return g; };
export const lit = { light: { value: null }, area: { value: new T.Vector4() }, amt: { value: 0 }, y: { value: null } }; // shared night light map
export const pl = { p: { value: [new T.Vector4(), new T.Vector4()] }, c: { value: [new T.Vector3(), new T.Vector3()] }, on: 0 }; // flashing light bar of the nearest patrol car
export const LITPARS = `uniform sampler2D uLM; uniform vec4 uLA; uniform float uLK; uniform vec4 uPL[2]; uniform vec3 uPC[2];
  vec3 polLight(vec3 w,vec3 n){ vec3 r=vec3(0.); for(int i=0;i<2;i++) if(uPL[i].w>.01){ vec3 d=uPL[i].xyz-w; float q=dot(d,d); if(q<4200.) r+=uPC[i]*uPL[i].w*(.18+.82*max(dot(n,d)*inversesqrt(q),0.))*(1.-q/4200.)/(9.+q*.62); } return r; }
  vec3 polSpec(vec3 w,vec3 n,vec3 v,float e){ vec3 r=vec3(0.); for(int i=0;i<2;i++) if(uPL[i].w>.01){ vec3 d=uPL[i].xyz-w; float q=dot(d,d); if(q<4200.){ vec3 h=normalize(d*inversesqrt(q)+v); r+=uPC[i]*uPL[i].w*pow(max(dot(n,h),0.),e)*(1.-q/4200.)/(6.+q*.10); } } return r; }
  vec3 lampLight(vec3 w,vec3 n){ vec3 pv=polLight(w,n); vec2 q=(w.xz-uLA.xy)*uLA.zw; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return pv; vec3 c=texture2D(uLM,q).rgb; c*=c; c=mix(vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.1,.98,.82),c,.62); return pv+c*2.*uLK*(.45+.55*max(n.y,0.)); }`;
export const litUniforms = s => { s.uniforms.uLM = lit.light; s.uniforms.uLA = lit.area; s.uniforms.uLK = lit.amt; s.uniforms.uPL = pl.p; s.uniforms.uPC = pl.c; };
export async function loadCar(id, { lod = 0 } = {}) {
  const H = await mesh(`car/${id}.msh`), P = Object.fromEntries(H.parts.map(p => [p.name, p])), o = { srgb: true };
  const [b, bm, bn, w, wm, wn] = await Promise.all([tex(`car/${id}_body.webp`, o), tex(`car/${id}_body_m.webp`), tex(`car/${id}_body_n.webp`), tex(`car/${id}_wheel.webp`, o), tex(`car/${id}_wheel_m.webp`), tex(`car/${id}_wheel_n.webp`)]);
  return { id, meta: H.meta, P, t: { b, bm, bn, w, wm, wn }, g: Object.fromEntries(H.parts.map(p => [p.name, geo(p)])) };
}
const V3 = (a = [0, 0, 0]) => new T.Vector3(...a);
export class Car {
  static cube = { value: new T.CubeTexture() }; static cubeK = { value: 0 };
  constructor(D, { lod = 0, color = '#c8102e', finish = 'gloss', rim = 'stock', rimColor = null, player = false } = {}) {
    this.D = D; const M = D.meta, Z = this.Z = zones(D.id, M); this.root = new T.Group(); this.body = new T.Group(); this.root.add(this.body); this.W = M.W; this.H = M.H; this.L = M.L; this.player = player;
    const u = this.u = { uCol: { value: new T.Color() }, uBrake: { value: 0 }, uTail: { value: 0 }, uHead: { value: 0 }, uRev: { value: 0 }, uFin: { value: V3() }, uTb: { value: Z.tb }, uCube: Car.cube, uCk: Car.cubeK, uDirt: { value: 0 }, uDn: { value: Array.from({ length: 8 }, () => new T.Vector4(0, 0, 0, 0)) }, uLo: { value: V3() }, uSc: { value: 1 },
      uTl: { value: V3(Z.tl) }, uTs: { value: V3(Z.ts || [9, 9, 9]) }, uHl: { value: V3(Z.hl) }, uHs: { value: V3(Z.hs || [.01, .01, .01]) }, uGl: { value: new T.Vector4(...(Z.gl || [9, 9, 9, 9])) }, uGr: { value: new T.Vector4(...(Z.gr || [0, 1, 0, 1])) } };
    const mat = this.mat = new T.MeshPhysicalMaterial({ map: D.t.b, roughnessMap: D.t.bm, metalnessMap: D.t.bm, normalMap: D.t.bn, roughness: 1, metalness: 1, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1 }); mat.normalScale.set(.8, .8);
    mat.onBeforeCompile = s => { Object.assign(s.uniforms, u); litUniforms(s);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL; varying vec3 vWp; varying float vDk; uniform vec3 uLo; uniform float uSc; uniform vec4 uDn[8]; float dh(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec2 e=vec2(0.,1.); \n#define H(o) fract(sin(dot(i+o,vec3(12.9,78.2,37.7)))*4375.5)\n return mix(mix(mix(H(e.xxx),H(e.yxx),f.x),mix(H(e.xyx),H(e.yyx),f.x),f.y),mix(mix(H(e.xxy),H(e.yxy),f.x),mix(H(e.xyy),H(e.yyy),f.x),f.y),f.z); }').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=position*uSc+uLo; vDk=0.; { vec3 dp=vL,mv=vec3(0.); for(int i=0;i<8;i++){ vec4 d=uDn[i]; if(d.w>.002){ float r=distance(dp,d.xyz)/(.42+d.w*1.8); float f=1.-smoothstep(0.,1.,r); if(f>0.){ vec3 dr=normalize(vec3(-d.x,-.12,-d.z*.8)); mv+=dr*d.w*f*(.7+.6*dh(dp*5.+d.xyz*3.))+vec3(dh(dp*8.)-.5,dh(dp*7.+4.)-.5,0.)*d.w*f*.22; vDk=max(vDk,f*min(d.w*5.,1.)); } } } transformed+=mv/uSc; } vWp=(modelMatrix*vec4(transformed,1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vL; varying vec3 vWp; varying float vDk; uniform vec3 uCol,uFin,uTl,uTs,uHl,uHs; uniform vec4 uGl,uGr; uniform samplerCube uCube; uniform float uCk; uniform float uTb,uBrake,uTail,uHead,uRev,uDirt; float gPaint,gGlass; ${LITPARS}
        float hsh(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec2 e=vec2(0.,1.); return mix(mix(mix(hsh(i),hsh(i+e.yxx),f.x),mix(hsh(i+e.xyx),hsh(i+e.yyx),f.x),f.y),mix(mix(hsh(i+e.xxy),hsh(i+e.yxy),f.x),mix(hsh(i+e.xyy),hsh(i+e.yyy),f.x),f.y),f.z); } float gSc,gDst;`)
      .replace('#include <map_fragment>', `vec4 tx=texture2D(map,vMapUv); gPaint=smoothstep(.25,.75,tx.a); vec3 alb=tx.rgb; float lm=dot(alb,vec3(.33)); float ls=dot(texture2D(map,vMapUv,3.).rgb,vec3(.33)); float lp=mix(max(ls,.36),lm,smoothstep(.07,.26,ls-lm)); float nv0=clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.);
        alb=mix(alb,uCol*clamp(lp*2.05,.0,1.06)*mix(.42,1.,smoothstep(.0,.75,nv0)),gPaint); 
        float inC=step(uGl.x,vL.z)*step(vL.z,uGl.y)*step(uGl.z,vL.y)*step(vL.y,uGl.w)*(1.-gPaint); gGlass=inC*(1.-smoothstep(.12,.3,lm)); alb=mix(alb,vec3(.008),gGlass); gSc=0.; if(vDk>.02){ float s1=vn3(vL*vec3(16.,55.,7.)),s2=vn3(vL*vec3(9.,9.,9.)+5.); gSc=smoothstep(.62,.78,s1*.6+s2*.4+vDk*.22)*smoothstep(.04,.35,vDk); alb=mix(alb,mix(vec3(.03,.028,.026),vec3(.21,.21,.215),s2),gSc*gPaint*.9); alb*=1.-.5*vDk*s2; float ck=min(abs(vn3(vL*13.)-.5),abs(vn3(vL*21.+3.)-.5)); alb=mix(alb,vec3(.55,.6,.62),gGlass*smoothstep(.05,.012,ck)*smoothstep(.08,.4,vDk)); } diffuseColor.rgb=alb;`)
      .replace('#include <roughnessmap_fragment>', `vec4 mr=texture2D(roughnessMap,vRoughnessMapUv); float roughnessFactor=mix(max(mr.g,.12),uFin.y,gPaint); roughnessFactor=mix(roughnessFactor,.03,gGlass); roughnessFactor=mix(roughnessFactor,.8,uDirt*.6*smoothstep(.55,.1,vL.y)); roughnessFactor=mix(roughnessFactor,.62,gSc); { float dn=vn3(vL*vec3(5.,9.,4.))*.6+vn3(vL*23.)*.4; gDst=(smoothstep(.62,.05,vL.y+.22*(dn-.5))*.42+.10*smoothstep(.5,.85,dn))*(1.-gGlass*.7)*(.35+dn); roughnessFactor=mix(roughnessFactor,.75,gDst); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.075,.062),gDst*.55); }`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor=mix(min(mr.b,.95)*smoothstep(.02,.35,lm),uFin.x,gPaint)*(1.-gGlass);`)
      .replace('#include <clearcoat_normal_fragment_begin>', '#include <clearcoat_normal_fragment_begin>\nif(vDk>.02){ vec3 fn=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))); fn*=sign(dot(fn,normal)); float k=min(vDk*1.1,.62); normal=normalize(mix(normal,fn,k)); clearcoatNormal=normalize(mix(clearcoatNormal,fn,k)); }')
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>\nmaterial.clearcoat*=gPaint*uFin.z*(1.-gSc*.9)*(1.-gDst*.8); material.clearcoat=max(material.clearcoat,gGlass); { float kb=mix(1.,mix(.22,.55,uFin.x),gPaint*uFin.z); material.specularColor*=kb; material.specularColorBlended*=mix(kb,1.,metalnessFactor); }`)
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
        vec3 rv=inverseTransformDirection(reflect(-geometryViewDir,geometryClearcoatNormal),viewMatrix); { float hz=smoothstep(-.30,.10,rv.y); clearcoatRadiance*=mix(.16,1.,hz); radiance*=mix(.45,1.,hz); if(uFin.x>.3&&uFin.z>.5){ float fz=length(vViewPosition); float sp=step(.972,hsh(floor(vL*820.)))*smoothstep(9.,2.,fz)*gPaint; radiance*=1.+sp*5.*hsh(floor(vL*820.)+3.); } }
        if(uCk>0.){ vec3 cb=textureLod(uCube,vec3(-rv.x,rv.yz),gPaint>.5?.6:1.2).rgb; clearcoatRadiance=mix(clearcoatRadiance,min(cb,vec3(24.)),uCk*max(gPaint*uFin.z,gGlass)); }`)
      .replace('#include <emissivemap_fragment>', `vec3 al=vec3(abs(vL.x),vL.y,vL.z); 
        vec3 qt=abs(al-uTl)/uTs; float inT=step(max(qt.x,max(qt.y,qt.z)),1.)*(1.-gPaint); float red=smoothstep(.06,.3,tx.r-max(tx.g,tx.b)*1.15); float brk=1.-smoothstep(.3,.55,vDk); inT*=brk;
        totalEmissiveRadiance+=inT*(red+uTb)*vec3(1.,.035,.02)*(uTail*1.8+uBrake*16.);
        vec3 qh=abs(al-uHl)/uHs; float inH=step(max(qh.x,max(qh.y,qh.z)),1.)*(1.-gPaint)*brk; totalEmissiveRadiance+=inH*smoothstep(.12,.6,lm)*vec3(1.,.96,.88)*uHead*14.;
        vec3 wn=inverseTransformDirection(normal,viewMatrix); vec3 LL=lampLight(vWp,wn); totalEmissiveRadiance+=LL*alb*(.35+.5*(1.-gGlass))+LL*.05*(gPaint+gGlass)*pow(1.-abs(dot(normalize(vViewPosition),normal)),3.)+polSpec(vWp,wn,normalize(cameraPosition-vWp),160.)*(gPaint*uFin.z+gGlass)*.8;`); };
    mat.customProgramCacheKey = () => 'car' ;
    const bp = D.P[lod ? 'body1' : 'body'], bg = D.g[lod ? 'body1' : 'body']; u.uLo.value.set(...bp.lo); u.uSc.value = bp.sc;
    const add = (g, p, m, par) => { const x = new T.Mesh(g, m); x.position.set(...p.lo); x.scale.setScalar(p.sc); x.castShadow = true; x.receiveShadow = true; par.add(x); return x; };
    this.bodyMesh = add(bg, bp, mat, this.body); this.bodyMesh.castShadow = false; const sh = this.shMesh = add(D.g.body2, D.P.body2, new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), this.body); sh.receiveShadow = false; sh.castShadow = true;
    // wheels
    const wmat = this.wmat = new T.MeshStandardMaterial({ map: D.t.w, roughnessMap: D.t.wm, metalnessMap: D.t.wm, normalMap: D.t.wn, metalness: 1, roughness: 1, side: T.DoubleSide }); this.wu = { uRim: { value: new T.Color(0, 0, 0) }, uRk: { value: 0 }, uSpin: { value: 0 } };
    wmat.onBeforeCompile = s => { litUniforms(s); Object.assign(s.uniforms, this.wu); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWp; uniform vec3 uRim; uniform float uRk; ${LITPARS}`).replace('#include <map_fragment>', '#include <map_fragment>\nfloat wl=dot(diffuseColor.rgb,vec3(.33)); float rimM=smoothstep(.05,.16,wl); diffuseColor.rgb=mix(diffuseColor.rgb,uRim*(.35+wl*1.4),rimM*uRk);').replace('#include <emissivemap_fragment>', 'vec3 wn=inverseTransformDirection(normal,viewMatrix); totalEmissiveRadiance+=lampLight(vWp,wn)*diffuseColor.rgb*.8;'); };
    const wp = D.P[lod ? 'wheel1' : 'wheel'], wg = D.g[lod ? 'wheel1' : 'wheel'], wf = M.wheels.f, wr = M.wheels.r; const dark = new T.MeshStandardMaterial({ color: 0x040405, roughness: .95, side: T.DoubleSide }), glowM = this.discMat = new T.MeshBasicMaterial({ color: 0 });
    this.wheels = [[wf, 1], [wf, -1], [wr, 1], [wr, -1]].map(([k, s], i) => { const st = new T.Group(), sp = new T.Group(), kr = k.r / wf.r, x = (k.xi + k.xo) / 2; st.position.set(x * s, k.r, -k.y); st.userData = { x: x * s, y: k.r, z: -k.y, r: k.r }; this.root.add(st); st.add(sp);
      const m = add(wg, wp, wmat, sp); const wd = (k.xo - k.xi) / (wf.xo - wf.xi); const g = new T.Group(); g.scale.set(wd * s, kr, kr * s); sp.add(g); g.add(m); 
      const back = new T.Mesh(new T.CircleGeometry(k.r * .93, 24), dark); back.rotation.y = -s * Math.PI / 2; back.position.x = -s * (k.xo - k.xi) * .36; sp.add(back);
      if (!lod) { const well = new T.Mesh(new T.CylinderGeometry(k.r * 1.13, k.r * 1.13, .42, 20, 1, true, Math.PI, Math.PI), dark); well.rotation.z = Math.PI / 2; well.rotation.y = 0; well.position.set((x - .12) * s, k.r + .01, -k.y); this.body.add(well);
        const disc = new T.Mesh(new T.RingGeometry(k.r * .2, k.r * .56, 28), glowM); disc.rotation.y = s * Math.PI / 2; disc.position.x = -s * .035; st.add(disc); }
      return { st, sp, r: k.r, s, front: i < 2, y0: k.r }; });
    // soft contact shadow
    this.blob = new T.Mesh(new T.PlaneGeometry(M.W * 1.5, M.L * 1.2), Car.blobMat()); this.blob.rotation.x = -Math.PI / 2; this.blob.position.y = .03; this.blob.renderOrder = 1; this.root.add(this.blob);
    this.paint(color, finish); this.rims(rimColor);
  }
  static blobMat() { if (!Car._b) { Car._b = new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, blending: T.CustomBlending, blendSrc: T.ZeroFactor, blendDst: T.SrcColorFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor, vertexShader: 'varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; void main(){ vec2 a=abs(v); float d=length(max(a-vec2(.5,.66),0.)/vec2(.5,.34)); gl_FragColor=vec4(vec3(mix(.13,1.,smoothstep(0.,1.,d))),1.); }' }); } return Car._b; }
  paint(c, f = this.fin) { this.fin = f; this.u.uCol.value.set(c); this.u.uFin.value.set(...PAINT[f]); this.color = c; }
  rims(c) { if (c) { this.wu.uRim.value.set(c); this.wu.uRk.value = 1; } else this.wu.uRk.value = 0; }
  lights(head, brake, rev = 0) { this.u.uHead.value = head ? 1 : 0; this.u.uTail.value = head ? 1 : 0; this.u.uBrake.value = brake; }
  // a knock at a point in car space pushes the body in and stays until it is repaired
  dent(x, y, z, d) { const D = this.u.uDn.value; x = Math.max(-this.W / 2, Math.min(this.W / 2, x)); z = Math.max(-this.L / 2, Math.min(this.L / 2, z)); let b = null, m = 1e9; for (const v of D) if (v.w > 0 && Math.hypot(v.x - x, v.z - z) < .55) b = v; if (b) { b.w = Math.min(.36, b.w + d * .6); b.x += (x - b.x) * .3; b.z += (z - b.z) * .3; return; } for (const v of D) if (v.w < m) { m = v.w; b = v; } if (m < d) b.set(x, y, z, Math.min(.32, d)); }
  heal() { for (const v of this.u.uDn.value) v.set(0, 0, 0, 0); }
  dispose() { this.mat.dispose(); this.wmat.dispose(); }
}
