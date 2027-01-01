// Dust and mud that stay on the bodywork: fine powder settles on everything that faces up and in the wake at the back, the wheels throw it along the
// sills, clumps dry on the lower panels. It grows with every dusty metre and only rain (or deep water) takes it off again, in streaks.
import * as T from 'three';
// colour of the earth, as light really comes back from it (linear)
export const EARTH = { c_thai: [.40, .195, .095], c_safrica: [.40, .215, .115], c_arena: [.40, .33, .22], furka: [.27, .25, .21], bigsur: [.38, .30, .20], any: [.30, .27, .22] };
export const dusty = w => w == 'c_thai' || w == 'c_safrica';
export const earth = w => EARTH[w] || EARTH.any;
// shared by the traffic of a world: rgb, amount
export const dustT = { value: new T.Vector4(.4, .2, .1, 0) }, dustW = { value: 0 };
export const DUSTGL = `uniform vec4 uDu; uniform float uDw;
  float dh(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); } float dv(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec2 e=vec2(0.,1.); return mix(mix(mix(dh(i),dh(i+e.yxx),f.x),mix(dh(i+e.xyx),dh(i+e.yyx),f.x),f.y),mix(mix(dh(i+e.xxy),dh(i+e.yxy),f.x),mix(dh(i+e.xyy),dh(i+e.yyy),f.x),f.y),f.z); }
  /* p: metres in the car (x side, y up, z forward), up: how much the surface looks up, wz: z of the front and rear wheels, am: amount. Returns powder and clumps */
  vec2 roadDust(vec3 p,float up,vec2 wz,float am){ vec3 fn=abs(normalize(cross(dFdx(p),dFdy(p))+1e-9)); float n1=dv(p*vec3(2.1,3.1,1.7)+3.),n2=dv(p*vec3(9.,13.,7.)),n3=dv(p*61.),n=n1*.5+n2*.33+n3*.17;
    float low=smoothstep(1.15,.12,p.y),rear=smoothstep(-.7,-1.9,p.z)*mix(.35,1.,fn.z)*smoothstep(2.1,.5,p.y),top=smoothstep(.25,.95,up)*.62; float sp=0.; for(int i=0;i<2;i++){ float d=(i==0?wz.x:wz.y)-p.z; sp=max(sp,smoothstep(.12,.42,d)*smoothstep(2.1,.3,d)*smoothstep(.34+d*.34,.10+d*.14,p.y+.16*(n2-.5))*smoothstep(.3,.75,fn.x)); }
    float w=max(max(low*.80,rear*.95),max(top,sp*1.1)); float t=1.34-am*.86,c=smoothstep(t-.34,t+.30,w*.80+n*.74); c*=.80+.20*smoothstep(.35,.6,n3*.6+n2*.4); 
    float run=dv(vec3(p.x*31.,p.y*1.7,p.z*31.))*.65+dv(vec3(p.x*83.,p.y*3.,p.z*83.))*.35; c*=1.-uDw*smoothstep(.36,.60,run)*(1.-.5*up);
    float cl=dv(p*vec3(23.,21.,17.)+7.)*.55+dv(p*vec3(57.,49.,41.))*.45,mu=smoothstep(0.,.07,cl-1.06+max(sp*.62,max(low*.34,rear*.36))*(.35+.95*am))*smoothstep(.12,.4,am); return vec2(min(max(c*.90,.13*am*(.6+.8*n1)),.90)*smoothstep(.0,.06,am),mu); }
`;
