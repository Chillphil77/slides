// Stickers on street furniture: posts, hydrants, railings, benches, bins and the backs of signs. They live in the material, in the space of the object, so they move, fall and dent with it.
import * as T from 'three';
export const SU = { uSt: { value: null } };
export const STK_V = 'attribute vec4 aSt; flat varying vec4 vSt; varying vec3 vLp,vLn; flat varying float vSk;';
export const STK_B = 'vLp=position; vLn=normal; vSt=aSt; vSk=iD.y;\n#ifdef USE_INSTANCING\nif(vSk==0.) vSk=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*4375.5453);\n#endif\n';
// S = axis offset or half width, lowest and highest place, size (negative: flat on the two faces along z; half width below -9: only the back)
export const STK_P = `uniform sampler2D uSt; flat varying vec4 vSt; varying vec3 vLp,vLn; flat varying float vSk; float stK=0.;
  float skh(float a){ return fract(sin(a*127.1+3.7)*43758.5453); } float skn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float a=dot(i,vec2(1.,57.)); return mix(mix(skh(a),skh(a+1.),f.x),mix(skh(a+57.),skh(a+58.),f.x),f.y); }
  vec3 stk(vec3 c,vec4 S,float seed,float D,float dens){ stK=0.; if(S.z<=S.y||D>26.) return c; float fw=max(length(dFdx(vLp)),length(dFdy(vLp)));
    for(int i=0;i<4;i++){ float q=seed*61.7+float(i)*7.31; float h0=skh(q); if(h0>dens) continue; float h1=skh(q+1.1),h2=skh(q+2.3),h3=skh(q+3.9),h4=skh(q+5.2);
      float s=abs(S.w)*(1.+.7*h1),ox=S.x,a=h2*6.2832; vec2 d=vec2(sin(a),cos(a)); if(S.w<0.){ bool bk=S.x<-9.; float hw=bk?-S.x-10.:S.x; d=vec2(0.,bk||h2<.5?-1.:1.); ox=(h3*2.-1.)*max(hw-s*.6,0.); }
      if(dot(vLn.xz,d)<.22) continue; vec2 p=vec2((vLp.x-ox)*d.y-(S.w<0.?0.:vLp.z*d.x),vLp.y-mix(S.y,S.z,h4)); if(dot(p,p)>s*s*2.1) continue;
      float t=(h1-.5)*.8+(h0<.06?1.2:0.); p=mat2(cos(t),sin(t),-sin(t),cos(t))*p/s;
      float k=floor(skh(q+8.8)*17.99); vec4 R=k>12.5?vec4((k>16.5?0.:k-13.)*512.,2048.,512.,512.):k<4.?vec4(k*512.,0.,512.,512.):k<8.?vec4((k-4.)*512.,512.,512.,512.):k<9.?vec4(0.,1024.,512.,512.):k<10.?vec4(516.,1030.,508.,136.):k<11.?vec4(556.,1200.,460.,170.):k<12.?vec4(520.,1412.,500.,112.):vec4(0.);
      float old=h3*h3*.75+.25*h2,asp=R.z>0.?R.z/R.w:1.4+h1,ta; vec3 tc; vec2 uv=vec2(.5+.5*p.x,.5-.5*p.y*asp); if(min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))<0.) continue;
      if(R.z>0.){ vec4 tx=textureLod(uSt,(R.xy+1.+uv*(R.zw-2.))/vec2(2048.,2560.),max(0.,log2(fw/(2.*s)*R.z))); ta=asp>1.5?1.:smoothstep(.35,.65,tx.a); tc=tx.rgb; } else { ta=1.; old=max(old,.8); tc=vec3(.62,.60,.54); } /* the last kind is only the paper that stayed behind */
      float n=skn(p*2.1+q)*.62+skn(p*6.3+q*1.7)*.38,rip=smoothstep(0.,.05,n-(old-.18)*.72),gl=step(.46,skn(p*9.+q*3.)*.6+skn(p*23.+q)*.4);
      float lu=dot(tc,vec3(.3,.6,.1)); tc=mix(tc,vec3(lu)*.55+.28,old*.5)*mix(vec3(.92),vec3(.84,.78,.64),old); tc*=1.-.28*skn(p*3.3+q*2.)*(.4+old); float cr=smoothstep(.035,.0,abs(skn(p*3.7+q*5.)-.5))*old; tc=mix(tc,vec3(.66,.63,.56),cr*.6); // bleached, yellowed, cracked
      vec2 e=min(uv,1.-uv); tc*=mix(.62,1.,smoothstep(0.,.07,min(e.x*asp,e.y)+.02));
      c=mix(c,vec3(.56,.54,.48)*(.7+.5*skn(p*17.)),ta*(1.-rip)*gl*.8); c=mix(c,tc*.86,ta*rip); stK=max(stK,ta*max(rip,gl*.6)); }
    return c; }`;
export const stickD = W => ({ zurich: '.24', nyc: '.62', miami: '.50', rome: '.55', paris: '.52', tokyo: '.42', neo: '.6' }[W.id] || '.44');
// where stickers may sit on each kind of prop
const AT = { 0: [0, .9, 2.1, .062], 1: [0, .8, 2.1, .062], 2: [.8, .68, .86, -.075], 3: [0, .2, .55, .06], 4: [0, .35, .8, .085], 5: [.2, .9, 1.35, -.07], 7: [.4, .3, 1.5, -.09], 10: [0, .35, .8, .055], 11: [0, .9, 2.3, .10], 13: [0, .9, 2.2, .045], 22: [0, .9, 2.0, .045], 58: [.7, .6, .8, -.07], 59: [0, .5, 1.3, .09], 61: [-1, .25, .95, .05], 63: [-.98, .2, .68, .06] };
export function stickAt(k, t, zh) { for (const g of [k.hi, k.lo, k.isBufferGeometry && k]) { if (!g || g.attributes.aSt) continue; let a = AT[t]; if (zh && t >= 70) { g.computeBoundingBox(); const y = g.boundingBox.max.y; a = [-10 - Math.min(.3, g.boundingBox.max.x), y - .5, y - .18, -.075]; } if (a) g.setAttribute('aSt', new T.InstancedBufferAttribute(new Float32Array(a), 4, false, 1 << 20)); } }
