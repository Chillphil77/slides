// Lettering on the traffic: white vinyl on rear windows and the names of (invented) firms on vans.
// carlet.webp: 2 x 4 strips of 1024 x 200 for windows, below them 3 x 3 fields of 682 x 416 for vans.
// The instance value iG carries the choice as a negative number: -(1 + strip + 8 * car), or -(101 + field) for a van.
export const LU = { uLt: { value: null } };
// where the rear window lies: middle height, middle z, direction upwards along the glass (y, z)
const CAR = { taxi: 0, suv: 1, sedan: 2, hatch: 3, estate: 4 };
export const LETGL = `uniform sampler2D uLt; const vec4 LRW[5]=vec4[5](vec4(1.19,-1.52,.60,.80),vec4(1.57,-2.07,.75,.66),vec4(1.20,-1.50,.355,.935),vec4(1.215,-1.73,.54,.84),vec4(1.215,-2.10,.82,.57));
  vec4 lett(vec3 p,float g,float gls){ float n=-g-1.; vec2 q,o,s; float on; bool van=n>99.5;
    if(!van){ float c=floor(n/8.),k=n-c*8.; vec4 r=LRW[int(c+.5)]; q=vec2(-p.x/1.20+.5,dot(p.yz-r.xy,r.zw)/.234+.5); o=vec2(mod(k,2.)*.5,floor(k*.5+.01)*.09765625); s=vec2(.5,.09765625); on=step(.5,gls)*step(p.z,-.95); }
    else { float k=n-100.; bool re=p.z<-2.70; float S=sign(p.x); q=re?vec2(-p.x/1.36+.5,(p.y-.92)/.83):vec2(-S*(p.z+1.02)/2.75+.5,(p.y-.72)/1.677); o=vec2(mod(k,3.)*.3330078,.390625+floor(k/3.+.01)*.203125); s=vec2(.3330078,.203125); on=(1.-gls)*(re?1.:step(.6,abs(p.x))); }
    vec2 t=o+vec2(q.x,1.-q.y)*s; vec4 c=textureGrad(uLt,t,dFdx(q)*vec2(s.x,-s.y),dFdy(q)*vec2(s.x,-s.y)); c.a*=on*step(.004,q.x)*step(q.x,.996)*step(.01,q.y)*step(q.y,.99);
    float w=fract(sin(dot(floor(p*vec3(90.,90.,90.)),vec3(12.9,78.2,37.7)))*4375.5); c.a*=van?.97:.90-.10*w*smoothstep(.45,.0,q.y); c.rgb*=van?.80:.62; return c; }`;
const FIRM = { zurich: [3, 4], nyc: [5], safrica: [5], paris: [6], rome: [7], tokyo: [8] };
// paint of the vans (linear-ish, as the other traffic colours)
const INK = [[.035, .036, .04], [.05, .30, .16], [.62, .07, .05], [.92, .93, .94], [.94, .86, .70], [.07, .14, .42], [.80, .88, .82], [.95, .90, .78], [.09, .13, .36]];
const WIN = [0, 0, 1, 1, 2, 3, 4, 5, 6, 6, 7], R = Math.random;
export const letter = (b, id) => { if (!LU.uLt.value) return 0;
  if (b.k == 'van') { if (R() > .55) return 0; const f = FIRM[id] || [], k = R() < .5 && f.length ? f[R() * f.length | 0] : R() * 3 | 0; b.col = INK[k]; return -101 - k; }
  const c = CAR[b.k]; return c === undefined || R() > .2 ? 0 : -1 - (WIN[R() * WIN.length | 0] + 8 * c); };
