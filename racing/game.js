var ip=Object.defineProperty;var np=(r,t,e)=>t in r?ip(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var Ui=(r,t,e)=>np(r,typeof t!="symbol"?t+"":t,e);var md=0,lh=1,gd=2;var As=1,vd=2,dr=3,Qn=0,qe=1,Ae=2,Es=0,fr=1,Rs=2,hh=3,uh=4,Si=5;var Cs=100,xd=101,bd=102,_d=103,yd=104,ui=200,Ue=201,qo=202,Md=203,Ps=204,fn=205,wd=206,Sd=207,Td=208,Ad=209,Ed=210,Rd=211,Cd=212,Pd=213,Id=214,oo=0,co=1,lo=2,Qs=3,ho=4,uo=5,fo=6,po=7,dh=0,Ld=1,Dd=2,Gi=0,fh=1,ph=2,mh=3,gh=4,vh=5,xh=6,bh=7;var _h=300,Dn=301,ts=302,Is=303,ha=304,an=1e3,Ti=1001,mo=1002,De=1003,Xo=1004;var yh=1005;var Me=1006,Fd=1007;var Fi=1008;var Ei=1009,Mh=1010,wh=1011,pr=1012,jo=1013,Ni=1014,oi=1015,Xe=1016,$o=1017,Ko=1018,Ls=1020,Sh=35902,Th=35899,Ah=1021,Eh=1022,Ri=1023,on=1026,pn=1027,Yo=1028,Jo=1029,mn=1030,Zo=1031;var Qo=1033,ua=33776,da=33777,fa=33778,pa=33779,tc=35840,ec=35841,ic=35842,nc=35843,sc=36196,rc=37492,ac=37496,oc=37488,cc=37489,ma=37490,lc=37491,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,vc=37815,xc=37816,bc=37817,_c=37818,yc=37819,Mc=37820,wc=37821,Sc=36492,Tc=36494,Ac=36495,Ec=36283,Rc=36284,ga=36285,Cc=36286;var Gr=2300,go=2301,ro=2302,$l=2303,Kl=2400,Yl=2401,Jl=2402;var Nd=3200;var Pc=0,Ud=1,Vi="",Ne="srgb",Ji="srgb-linear",Vr="linear",we="srgb";var ao=7680;var kd=519,Od=512,zd=513,Bd=514,Rh=515,Gd=516,Vd=517,Ch=518,Ph=519,Ih=35044,Fn=35048;var va="300 es",Oi=2e3,Xn=2001;function sp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var rp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rp.Float16Array=Float16Array);function ap(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Hr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Hd(){let r=Hr("canvas");return r.style.display="block",r}var Eu={},tr=null;function Wr(...r){let t="THREE."+r.shift();tr?tr("log",t,...r):console.log(t,...r)}function Wd(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Vt(...r){r=Wd(r);let t="THREE."+r.shift();if(tr)tr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function qt(...r){r=Wd(r);let t="THREE."+r.shift();if(tr)tr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function zi(...r){let t=r.join(" ");t in Eu||(Eu[t]=!0,Vt(...r))}function qd(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Xd={[oo]:oo,[lo]:fo,[ho]:ho,[Qs]:uo,[co]:co,[fo]:lo,[po]:po,[uo]:Qs},cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _l=Math.PI/180,qr=180/Math.PI;function es(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gi[r&255]+gi[r>>8&255]+gi[r>>16&255]+gi[r>>24&255]+"-"+gi[t&255]+gi[t>>8&255]+"-"+gi[t>>16&15|64]+gi[t>>24&255]+"-"+gi[e&63|128]+gi[e>>8&255]+"-"+gi[e>>16&255]+gi[e>>24&255]+gi[i&255]+gi[i>>8&255]+gi[i>>16&255]+gi[i>>24&255]).toLowerCase()}function ce(r,t,e){return Math.max(t,Math.min(e,r))}function op(r,t){return(r%t+t)%t}function yl(r,t,e){return(1-e)*r+e*t}function Ic(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Lc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jd(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function $d(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var kh=class kh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kh.prototype.isVector2=!0;var mt=kh,He=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(u!==x||c!==d||l!==f||h!==p){let m=c*d+l*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),_=Math.sin(b);g=Math.sin(g*b)/_,o=Math.sin(o*b)/_,c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+x*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+x*o;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(s/2),d=c(i/2),f=c(n/2),p=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-l)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-s*c,this._y=n*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-s*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oh=class Oh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=n+c*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-s*o,this.y=s*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ml.copy(this).projectOnVector(t),this.sub(Ml)}reflect(t){return this.sub(Ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oh.prototype.isVector3=!0;var F=Oh,Ml=new F,Ru=new He,zh=class zh{constructor(t,e,i,n,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,c,l)}set(t,e,i,n,s,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],b=n[1],_=n[4],y=n[7],A=n[2],M=n[5],v=n[8];return s[0]=a*x+o*b+c*A,s[3]=a*m+o*_+c*M,s[6]=a*g+o*y+c*v,s[1]=l*x+h*b+u*A,s[4]=l*m+h*_+u*M,s[7]=l*g+h*y+u*v,s[2]=d*x+f*b+p*A,s[5]=d*m+f*_+p*M,s[8]=d*g+f*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*s*h+i*o*c+n*s*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(n*l-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*c)*x,t[5]=(n*s-o*e)*x,t[6]=f*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wl.makeScale(t,e)),this}rotate(t){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zh.prototype.isMatrix3=!0;var ee=zh,wl=new ee,Cu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let r={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===we&&(n.r=In(n.r),n.g=In(n.g),n.b=In(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(n.r=Zs(n.r),n.g=Zs(n.g),n.b=Zs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Vi?Vr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Ji]:{primaries:t,whitePoint:i,transfer:Vr,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:we,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),r}var me=cp();function In(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Zs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Os,vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Os===void 0&&(Os=Hr("canvas")),Os.width=t.width,Os.height=t.height;let n=Os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Os}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=In(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(In(e[i]/255)*255):e[i]=In(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lp=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Sl(n[a].image)):s.push(Sl(n[a]))}else s=Sl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Sl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?vo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var hp=0,Tl=new F,li=class r extends cn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Ti,n=Ti,s=Me,a=Fi,o=Ri,c=Ei,l=r.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=es(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case an:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case an:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=_h;li.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(f+1)/2,A=(g+1)/2,M=(h+d)/4,v=(u+x)/4,w=(p+m)/4;return _>y&&_>A?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=M/i,s=v/i):y>A?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=M/n,s=w/n):A<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(A),i=v/s,n=w/s),this.set(i,n,s,e),this}let b=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var de=Bh,xo=class extends cn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new li({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new er(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends xo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fs=class extends li{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=De,this.minFilter=De,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends li{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=De,this.minFilter=De,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wo=class Wo{constructor(t,e,i,n,s,a,o,c,l,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,c,l,h,u,d,f,p,x,m)}set(t,e,i,n,s,a,o,c,l,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/zs.setFromMatrixColumn(t,0).length(),s=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(up,t,dp)}lookAt(t,e,i){let n=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Vn.crossVectors(i,Ci),Vn.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Vn.crossVectors(i,Ci)),Vn.normalize(),Ea.crossVectors(Ci,Vn),n[0]=Vn.x,n[4]=Ea.x,n[8]=Ci.x,n[1]=Vn.y,n[5]=Ea.y,n[9]=Ci.y,n[2]=Vn.z,n[6]=Ea.z,n[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],b=i[3],_=i[7],y=i[11],A=i[15],M=n[0],v=n[4],w=n[8],S=n[12],T=n[1],I=n[5],E=n[9],C=n[13],L=n[2],N=n[6],z=n[10],B=n[14],V=n[3],G=n[7],j=n[11],nt=n[15];return s[0]=a*M+o*T+c*L+l*V,s[4]=a*v+o*I+c*N+l*G,s[8]=a*w+o*E+c*z+l*j,s[12]=a*S+o*C+c*B+l*nt,s[1]=h*M+u*T+d*L+f*V,s[5]=h*v+u*I+d*N+f*G,s[9]=h*w+u*E+d*z+f*j,s[13]=h*S+u*C+d*B+f*nt,s[2]=p*M+x*T+m*L+g*V,s[6]=p*v+x*I+m*N+g*G,s[10]=p*w+x*E+m*z+g*j,s[14]=p*S+x*C+m*B+g*nt,s[3]=b*M+_*T+y*L+A*V,s[7]=b*v+_*I+y*N+A*G,s[11]=b*w+_*E+y*z+A*j,s[15]=b*S+_*C+y*B+A*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],b=c*f-l*d,_=o*f-l*u,y=o*d-c*u,A=a*f-l*h,M=a*d-c*h,v=a*u-o*h;return e*(x*b-m*_+g*y)-i*(p*b-m*A+g*M)+n*(p*_-x*A+g*v)-s*(p*y-x*M+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(s*h-o*c)+n*(s*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],b=e*o-i*a,_=e*c-n*a,y=e*l-s*a,A=i*c-n*o,M=i*l-s*o,v=n*l-s*c,w=h*x-u*p,S=h*m-d*p,T=h*g-f*p,I=u*m-d*x,E=u*g-f*x,C=d*g-f*m,L=b*C-_*E+y*I+A*T-M*S+v*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return t[0]=(o*C-c*E+l*I)*N,t[1]=(n*E-i*C-s*I)*N,t[2]=(x*v-m*M+g*A)*N,t[3]=(d*M-u*v-f*A)*N,t[4]=(c*T-a*C-l*S)*N,t[5]=(e*C-n*T+s*S)*N,t[6]=(m*y-p*v-g*_)*N,t[7]=(h*v-d*y+f*_)*N,t[8]=(a*E-o*T+l*w)*N,t[9]=(i*T-e*E-s*w)*N,t[10]=(p*M-x*y+g*b)*N,t[11]=(u*y-h*M-f*b)*N,t[12]=(o*S-a*I-c*w)*N,t[13]=(e*I-i*S+n*w)*N,t[14]=(x*_-p*A-m*b)*N,t[15]=(h*A-u*_+d*b)*N,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,p=s*u,x=a*h,m=a*u,g=o*u,b=c*l,_=c*h,y=c*u,A=i.x,M=i.y,v=i.z;return n[0]=(1-(x+g))*A,n[1]=(f+y)*A,n[2]=(p-_)*A,n[3]=0,n[4]=(f-y)*M,n[5]=(1-(d+g))*M,n[6]=(m+b)*M,n[7]=0,n[8]=(p+_)*v,n[9]=(m-b)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=zs.set(n[0],n[1],n[2]).length(),o=zs.set(n[4],n[5],n[6]).length(),c=zs.set(n[8],n[9],n[10]).length();s<0&&(a=-a),Xi.copy(this);let l=1/a,h=1/o,u=1/c;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,e.setFromRotationMatrix(Xi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,n,s,a,o=Oi,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,x;if(c)p=s/(a-s),x=a*s/(a-s);else if(o===Oi)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Xn)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Oi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,x;if(c)p=1/(a-s),x=a/(a-s);else if(o===Oi)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Xn)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Wo.prototype.isMatrix4=!0;var Kt=Wo,zs=new F,Xi=new Kt,up=new F(0,0,0),dp=new F(1,1,1),Vn=new F,Ea=new F,Ci=new F,Iu=new Kt,Lu=new He,Zi=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Iu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fp=0,Du=new F,Bs=new He,Sn=new Kt,Ra=new F,Ir=new F,pp=new F,mp=new He,Fu=new F(1,0,0),Nu=new F(0,1,0),Uu=new F(0,0,1),ku={type:"added"},gp={type:"removed"},Gs={type:"childadded",child:null},Al={type:"childremoved",child:null},El=!0,Rl=!0,si=class r extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new F,e=new Zi,i=new He,n=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ee}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=El,this.matrixWorldAutoUpdate=Rl,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Fu,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Uu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fu,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ra.copy(t):Ra.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Ir,Ra,this.up):Sn.lookAt(Ra,Ir,this.up),this.quaternion.setFromRotationMatrix(Sn),n&&(Sn.extractRotation(n.matrixWorld),Bs.setFromRotationMatrix(Sn),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gp),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(s(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rl=t}};si.DEFAULT_UP=new F(0,1,0);var Ge=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},os={h:0,s:0,l:0};function Cl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Pt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=me.workingColorSpace){if(t=op(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Cl(a,s,t+1/3),this.g=Cl(a,s,t),this.b=Cl(a,s,t-1/3)}return me.colorSpaceToWorking(this,n),this}setStyle(t,e=Ne){function i(s){s!==void 0&&parseFloat(s)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=Kd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return me.workingToColorSpace(vi.copy(this),t),Math.round(ce(vi.r*255,0,255))*65536+Math.round(ce(vi.g*255,0,255))*256+Math.round(ce(vi.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(vi.copy(this),e);let i=vi.r,n=vi.g,s=vi.b,a=Math.max(i,n,s),o=Math.min(i,n,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(vi.copy(this),e),t.r=vi.r,t.g=vi.g,t.b=vi.b,t}getStyle(t=Ne){me.workingToColorSpace(vi.copy(this),t);let e=vi.r,i=vi.g,n=vi.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(os),ji.s===0&&(ji.h=os.h),os.s===0&&(os.h=ji.h);let i=yl(ji.h,os.h,e),n=yl(ji.s,os.s,e),s=yl(ji.l,os.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new Pt;Pt.NAMES=Kd;var jr=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ln=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new F,Tn=new F,Pl=new F,An=new F,Vs=new F,Hs=new F,Ou=new F,Il=new F,Ll=new F,Dl=new F,Fl=new de,Nl=new de,Ul=new de,$r=class r{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),$i.subVectors(t,e),n.cross($i);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){$i.subVectors(n,e),Tn.subVectors(i,e),Pl.subVectors(t,e);let a=$i.dot($i),o=$i.dot(Tn),c=$i.dot(Pl),l=Tn.dot(Tn),h=Tn.dot(Pl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,i,n,s,a,o,c){return this.getBarycoord(t,e,i,n,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,An.x),c.addScaledVector(a,An.y),c.addScaledVector(o,An.z),c)}static getInterpolatedAttribute(t,e,i,n,s,a){return Fl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Fl.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,i),Ul.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Fl,s.x),a.addScaledVector(Nl,s.y),a.addScaledVector(Ul,s.z),a}static isFrontFacing(t,e,i,n){return $i.subVectors(i,e),Tn.subVectors(t,e),$i.cross(Tn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),$i.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;Vs.subVectors(n,i),Hs.subVectors(s,i),Il.subVectors(t,i);let c=Vs.dot(Il),l=Hs.dot(Il);if(c<=0&&l<=0)return e.copy(i);Ll.subVectors(t,n);let h=Vs.dot(Ll),u=Hs.dot(Ll);if(h>=0&&u<=h)return e.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(Vs,a);Dl.subVectors(t,s);let f=Vs.dot(Dl),p=Hs.dot(Dl);if(p>=0&&f<=p)return e.copy(s);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Hs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Ou.subVectors(s,n),o=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(Ou,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(Vs,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ki):Ki.fromBufferAttribute(s,a),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ca.copy(i.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Lr),Pa.subVectors(this.max,Lr),Ws.subVectors(t.a,Lr),qs.subVectors(t.b,Lr),Xs.subVectors(t.c,Lr),!kl(xp,Ws,qs,Xs,Pa)))return!1;Hn.subVectors(qs,Ws),Wn.subVectors(Xs,qs),cs.subVectors(Ws,Xs);let e=[0,-Hn.z,Hn.y,0,-Wn.z,Wn.y,0,-cs.z,cs.y,Hn.z,0,-Hn.x,Wn.z,0,-Wn.x,cs.z,0,-cs.x,-Hn.y,Hn.x,0,-Wn.y,Wn.x,0,-cs.y,cs.x,0];return kl(e,Ws,qs,Xs,Pa)?(Ia.crossVectors(Hn,Wn),e=[Ia.x,Ia.y,Ia.z],kl(e,Ws,qs,Xs,Pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new F,new F,new F,new F,new F,new F,new F,new F],Ki=new F,Ca=new xi,Ws=new F,qs=new F,Xs=new F,Hn=new F,Wn=new F,cs=new F,Lr=new F,Pa=new F,Ia=new F,ls=new F,xp=[1,0,0,0,1,0,0,0,1];function kl(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){ls.fromArray(r,s);let o=n.x*Math.abs(ls.x)+n.y*Math.abs(ls.y)+n.z*Math.abs(ls.z),c=t.dot(ls),l=e.dot(ls),h=i.dot(ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var $e=new F,La=new mt,bp=0,le=class extends cn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ih,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Lc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.array)}};var nr=class extends le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var sr=class extends le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ht=class extends le{constructor(t,e,i){super(new Float32Array(t),e,i)}},_p=new xi,Dr=new F,Ol=new F,bi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_p.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Dr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(Ol)),this.expandByPoint(Dr.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yp=0,ki=new Kt,zl=new si,js=new F,Pi=new xi,Fr=new xi,sn=new F,Da=new F,Fa=new F,te=class r extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sp(t)?sr:nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ee().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ki.makeRotationFromQuaternion(t),this.applyMatrix4(ki),this}rotateX(t){return ki.makeRotationX(t),this.applyMatrix4(ki),this}rotateY(t){return ki.makeRotationY(t),this.applyMatrix4(ki),this}rotateZ(t){return ki.makeRotationZ(t),this.applyMatrix4(ki),this}translate(t,e,i){return ki.makeTranslation(t,e,i),this.applyMatrix4(ki),this}scale(t,e,i){return ki.makeScale(t,e,i),this.applyMatrix4(ki),this}lookAt(t){return zl.lookAt(t),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Pi.setFromBufferAttribute(s),this.morphTargetsRelative?(Da.addVectors(this.boundingBox.min,Pi.min),Fa.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Da),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Da.addVectors(Pi.min,Fr.min),Fa.addVectors(Pi.max,Fr.max),Pi.expandByPoint(Da),Pi.expandByPoint(Fa)):(Pi.expandByPoint(Fr.min),Pi.expandByPoint(Fr.max))}Pi.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)sn.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(sn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)sn.fromBufferAttribute(o,l),c&&(js.fromBufferAttribute(t,l),sn.add(js)),n=Math.max(n,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let S=0;S<i.count;S++)o[S]=new F,c[S]=new F;let h=new F,u=new F,d=new F,f=new mt,p=new mt,x=new mt,m=new F,g=new F;function b(S,T,I){l[S]=l[T]=l[I]=1,h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,I),f.fromBufferAttribute(s,S),p.fromBufferAttribute(s,T),x.fromBufferAttribute(s,I),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let E=1/(p.x*x.y-x.x*p.y);isFinite(E)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(E),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(E),o[S].add(m),o[T].add(m),o[I].add(m),c[S].add(g),c[T].add(g),c[I].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let S=0,T=_.length;S<T;++S){let I=_[S],E=I.start,C=I.count;for(let L=E,N=Math.min(t.count,E+C);L<N;L+=3)b(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new F,A=new F,M=new F,v=new F;function w(S){M.fromBufferAttribute(n,S),v.copy(M);let T=o[S];y.copy(T),y.sub(M.multiplyScalar(M.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),A.crossVectors(v,T);let E=A.dot(c[S])<0?-1:1;a.setXYZW(S,y.x,y.y,y.z,E)}for(let S=0,T=i.count;S<T;++S)l[S]&&w(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new F,s=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new le(d,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ih,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function zu(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=es()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Mi=new F,ri=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Lc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Mi.fromBufferAttribute(this,e),Mi.applyMatrix4(t),this.setXYZ(e,Mi.x,Mi.y,Mi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mi.fromBufferAttribute(this,e),Mi.applyNormalMatrix(t),this.setXYZ(e,Mi.x,Mi.y,Mi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mi.fromBufferAttribute(this,e),Mi.transformDirection(t),this.setXYZ(e,Mi.x,Mi.y,Mi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.data.array)}},Bl=new F,Mp=new F,wp=new ee,Yi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Bl.subVectors(i,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Bl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wp.getNormalMatrix(t),n=this.coplanarPoint(Bl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sp=0,hn=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=es(),this.name="",this.type="Material",this.blending=fr,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ps,this.blendDst=fn,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Yi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Rn=new F,Gl=new F,Na=new F,Ua=new F,rr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Gl.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Ua.copy(this.origin).sub(Gl);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Na),o=Ua.dot(this.direction),c=-Ua.dot(Na),l=Ua.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Gl).addScaledVector(Na,d),f}intersectSphere(t,e){if(t.radius<0)return null;Rn.subVectors(t.center,this.origin);let i=Rn.dot(this.direction),n=Rn.dot(Rn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,b=i.y-a.y,_=i.z-a.z,y=Math.abs(c),A=Math.abs(l),M=Math.abs(h),v,w,S,T,I,E,C,L,N,z,B,V;if(y>=A&&y>=M?(S=c,E=u,N=p,V=g,c>=0?(v=l,w=h,T=d,I=f,C=x,L=m,z=b,B=_):(v=h,w=l,T=f,I=d,C=m,L=x,z=_,B=b)):A>=M?(S=l,E=d,N=x,V=b,l>=0?(v=h,w=c,T=f,I=u,C=m,L=p,z=_,B=g):(v=c,w=h,T=u,I=f,C=p,L=m,z=g,B=_)):(S=h,E=f,N=m,V=_,h>=0?(v=c,w=l,T=u,I=d,C=p,L=x,z=g,B=b):(v=l,w=c,T=d,I=u,C=x,L=p,z=b,B=g)),S===0)return null;let G=v/S,j=w/S,nt=1/S,st=T-G*E,St=I-j*E,X=C-G*N,lt=L-j*N,ft=z-G*V,It=B-j*V,vt=ft*lt-It*X,Ot=st*It-St*ft,ge=X*St-lt*st;if(n){if(vt<0||Ot<0||ge<0)return null}else if((vt<0||Ot<0||ge<0)&&(vt>0||Ot>0||ge>0))return null;let zt=vt+Ot+ge;if(zt===0)return null;let Zt=nt*(vt*E+Ot*N+ge*V);return(zt>0?Zt<0:Zt>0)?null:this.at(Zt/zt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bu=new Kt,hs=new rr,ka=new bi,Gu=new F,Oa=new F,za=new F,Ba=new F,Vu=new F,Hu=new F,Wu=new F,Ga=new mt,Va=new mt,Ha=new mt,Vl=new de,Wa=new de,qu=new F,qa=new F,Ct=class extends si{constructor(t=new te,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(a&&c){Wa.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Vl.fromBufferAttribute(a[l],e),o?Wa.addScaledVector(Vl,u):Wa.addScaledVector(Vl.sub(i),u))}i.add(Wa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(s),hs.copy(t.ray).recast(t.near),!(ka.containsPoint(hs.origin)===!1&&(hs.intersectSphere(ka,Gu)===null||hs.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Bu.copy(s).invert(),hs.copy(t.ray).applyMatrix4(Bu),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,A=_;y<A;y+=3){let M=o.getX(y),v=o.getX(y+1),w=o.getX(y+2);n=Xa(this,g,t,i,l,h,u,M,v,w),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let b=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);n=Xa(this,a,t,i,l,h,u,b,_,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,A=_;y<A;y+=3){let M=y,v=y+1,w=y+2;n=Xa(this,g,t,i,l,h,u,M,v,w),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let b=m,_=m+1,y=m+2;n=Xa(this,a,t,i,l,h,u,b,_,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Tp(r,t,e,i,n,s,a,o){let c;if(t.side===qe?c=i.intersectTriangle(a,s,n,!0,o):c=i.intersectTriangle(n,s,a,t.side===Qn,o),c===null)return null;qa.copy(o),qa.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(qa);return l<e.near||l>e.far?null:{distance:l,point:qa.clone(),object:r}}function Xa(r,t,e,i,n,s,a,o,c,l){r.getVertexAttribute("position",o,Oa),r.getVertexAttribute("position",c,za),r.getVertexAttribute("position",l,Ba);let h=Tp(r,t,e,i,Oa,za,Ba,qu);if(h){let u=new F;$r.getBarycoord(qu,Oa,za,Ba,u),n&&(r.getVertexAttribute("uv",o,Ga),r.getVertexAttribute("uv",c,Va),r.getVertexAttribute("uv",l,Ha),h.uv=new mt().addScaledVector(Ga,u.x).addScaledVector(Va,u.y).addScaledVector(Ha,u.z)),s&&(r.getVertexAttribute("uv1",o,Ga),r.getVertexAttribute("uv1",c,Va),r.getVertexAttribute("uv1",l,Ha),h.uv1=new mt().addScaledVector(Ga,u.x).addScaledVector(Va,u.y).addScaledVector(Ha,u.z)),a&&(r.getVertexAttribute("normal",o,Vu),r.getVertexAttribute("normal",c,Hu),r.getVertexAttribute("normal",l,Wu),h.normal=new F().addScaledVector(Vu,u.x).addScaledVector(Hu,u.y).addScaledVector(Wu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new F,materialIndex:0};$r.getNormal(Oa,za,Ba,d.normal),h.face=d,h.barycoord=u}return h}var Qi=class extends li{constructor(t=null,e=1,i=1,n,s,a,o,c,l=De,h=De,u,d){super(null,a,o,c,l,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class extends le{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new Kt,Xu=new Kt,ja=[],ju=new xi,Ap=new Kt,Nr=new Ct,Ur=new bi,Ai=class extends Ct{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),ju.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Ur.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),t.ray.intersectsSphere(Ur)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,$s),Xu.multiplyMatrices(i,$s),Nr.matrixWorld=Xu,Nr.raycast(t,ja);for(let a=0,o=ja.length;a<o;a++){let c=ja[a];c.instanceId=s,c.object=this,e.push(c)}ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(n*this.count),n,this.count,Yo,oi));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*t;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new bi,Ep=new mt(.5,.5),$a=new F,un=class{constructor(t=new Yi,e=new Yi,i=new Yi,n=new Yi,s=new Yi,a=new Yi){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],b=s[12],_=s[13],y=s[14],A=s[15];if(n[0].setComponents(l-a,f-h,g-p,A-b).normalize(),n[1].setComponents(l+a,f+h,g+p,A+b).normalize(),n[2].setComponents(l+o,f+u,g+x,A+_).normalize(),n[3].setComponents(l-o,f-u,g-x,A-_).normalize(),i)n[4].setComponents(c,d,m,y).normalize(),n[5].setComponents(l-c,f-d,g-m,A-y).normalize();else if(n[4].setComponents(l-c,f-d,g-m,A-y).normalize(),e===Oi)n[5].setComponents(l+c,f+d,g+m,A+y).normalize();else if(e===Xn)n[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=Ep.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if($a.x=n.normal.x>0?t.max.x:t.min.x,$a.y=n.normal.y>0?t.max.y:t.min.y,$a.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$u=new Kt,_o=class r{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];$u.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new un),i[n].setFromProjectionMatrix($u,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new un),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var ar=class extends hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yo=new F,Mo=new F,Ku=new Kt,kr=new rr,Ka=new bi,Hl=new F,Yu=new F,wo=class extends si{constructor(t=new te,e=new ar){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)yo.fromBufferAttribute(e,n-1),Mo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=yo.distanceTo(Mo);t.setAttribute("lineDistance",new Ht(i,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(n),Ka.radius+=s,t.ray.intersectsSphere(Ka)===!1)return;Ku.copy(n).invert(),kr.copy(t.ray).applyMatrix4(Ku);let o=s/n.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=l){let g=h.getX(x),b=h.getX(x+1),_=Ya(this,t,kr,c,g,b,x);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Ya(this,t,kr,c,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=l){let g=Ya(this,t,kr,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Ya(this,t,kr,c,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ya(r,t,e,i,n,s,a){let o=r.geometry.attributes.position;if(yo.fromBufferAttribute(o,n),Mo.fromBufferAttribute(o,s),e.distanceSqToSegment(yo,Mo,Hl,Yu)>i)return;Hl.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Hl);if(!(l<t.near||l>t.far))return{distance:l,point:Yu.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Ju=new F,Zu=new F,ps=class extends wo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)Ju.fromBufferAttribute(e,n),Zu.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Ju.distanceTo(Zu);t.setAttribute("lineDistance",new Ht(i,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var So=class extends hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qu=new Kt,Zl=new rr,Ja=new bi,Za=new F,dn=class extends si{constructor(t=new te,e=new So){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(n),Ja.radius+=s,t.ray.intersectsSphere(Ja)===!1)return;Qu.copy(n).invert(),Zl.copy(t.ray).applyMatrix4(Qu);let o=s/n.getMaxScaleOnAxis(),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=l.getX(p);Za.fromBufferAttribute(u,m),td(Za,m,c,n,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Za.fromBufferAttribute(u,p),td(Za,p,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function td(r,t,e,i,n,s,a){let o=Zl.distanceSqToPoint(r);if(o<e){let c=new F;Zl.closestPointToPoint(r,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ms=class extends li{constructor(t=[],e=Dn,i,n,s,a,o,c,l,h){super(t,e,i,n,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tn=class extends li{constructor(t,e,i,n,s,a,o,c,l){super(t,e,i,n,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var en=class extends li{constructor(t,e,i=Ni,n,s,a,o=De,c=De,l,h=on,u=1){if(h!==on&&h!==pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Kr=class extends en{constructor(t,e=Ni,i=Dn,n,s,a=De,o=De,c,l=on){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yr=class extends li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Re=class r extends te{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function p(x,m,g,b,_,y,A,M,v,w,S){let T=y/v,I=A/w,E=y/2,C=A/2,L=M/2,N=v+1,z=w+1,B=0,V=0,G=new F;for(let j=0;j<z;j++){let nt=j*I-C;for(let st=0;st<N;st++){let St=st*T-E;G[x]=St*b,G[m]=nt*_,G[g]=L,l.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(st/v),u.push(1-j/w),B+=1}}for(let j=0;j<w;j++)for(let nt=0;nt<v;nt++){let st=d+nt+N*j,St=d+nt+N*(j+1),X=d+(nt+1)+N*(j+1),lt=d+(nt+1)+N*j;c.push(st,St,lt),c.push(St,X,lt),V+=6}o.addGroup(f,V,S),f+=V,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gs=class r extends te{constructor(t=1,e=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=i*2+s,x=n+1,m=new F,g=new F;for(let b=0;b<=p;b++){let _=0,y=0,A=0,M=0;if(b<=i){let S=b/i,T=S*Math.PI/2;y=-h-t*Math.cos(T),A=t*Math.sin(T),M=-t*Math.cos(T),_=S*u}else if(b<=i+s){let S=(b-i)/s;y=-h+S*e,A=t,M=0,_=u+S*d}else{let S=(b-i-s)/i,T=S*Math.PI/2;y=h+t*Math.sin(T),A=t*Math.cos(T),M=t*Math.sin(T),_=u+d+S*u}let v=Math.max(0,Math.min(1,_/f)),w=0;b===0?w=-.5/n:b===p&&(w=.5/n);for(let S=0;S<=n;S++){let T=S/n,I=T*Math.PI*2,E=Math.sin(I),C=Math.cos(I);g.x=-A*C,g.y=y,g.z=A*E,o.push(g.x,g.y,g.z),m.set(-A*C,M,A*E),m.normalize(),c.push(m.x,m.y,m.z),l.push(T+w,v)}if(b>0){let S=(b-1)*x;for(let T=0;T<n;T++){let I=S+T,E=S+T+1,C=b*x+T,L=b*x+T+1;a.push(I,E,C),a.push(E,L,C)}}}this.setIndex(a),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Bi=class r extends te{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],a=[],o=[],c=[],l=new F,h=new mt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(o,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wi=class r extends te{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,x=[],m=i/2,g=0;b(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function b(){let y=new F,A=new F,M=0,v=(e-t)/i;for(let w=0;w<=s;w++){let S=[],T=w/s,I=T*(e-t)+t;for(let E=0;E<=n;E++){let C=E/n,L=C*c+o,N=Math.sin(L),z=Math.cos(L);A.x=I*N,A.y=-T*i+m,A.z=I*z,u.push(A.x,A.y,A.z),y.set(N,v,z).normalize(),d.push(y.x,y.y,y.z),f.push(C,1-T),S.push(p++)}x.push(S)}for(let w=0;w<n;w++)for(let S=0;S<s;S++){let T=x[S][w],I=x[S+1][w],E=x[S+1][w+1],C=x[S][w+1];(t>0||S!==0)&&(h.push(T,I,C),M+=3),(e>0||S!==s-1)&&(h.push(I,E,C),M+=3)}l.addGroup(g,M,0),g+=M}function _(y){let A=p,M=new mt,v=new F,w=0,S=y===!0?t:e,T=y===!0?1:-1;for(let E=1;E<=n;E++)u.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),p++;let I=p;for(let E=0;E<=n;E++){let L=E/n*c+o,N=Math.cos(L),z=Math.sin(L);v.x=S*z,v.y=m*T,v.z=S*N,u.push(v.x,v.y,v.z),d.push(0,T,0),M.x=N*.5+.5,M.y=z*.5*T+.5,f.push(M.x,M.y),p++}for(let E=0;E<n;E++){let C=A+E,L=I+E;y===!0?h.push(L,L+1,C):h.push(L+1,L,C),w+=3}l.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),l=i[n]-a,l<0)o=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===a)return n/(s-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),c=e||(a.isVector2?new mt:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,n=[],s=[],a=[],o=new F,c=new Kt;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new F)}s[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ce(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(ce(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends Li{constructor(t=0,e=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new mt){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);let o=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},To=class extends or{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lh(){let r=0,t=0,e=0,i=0;function n(s,a,o,c){r=s,t=o,e=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){n(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return r+t*s+e*a+i*o}}}var ed=new F,id=new F,Wl=new Lh,ql=new Lh,Xl=new Lh,Ao=class extends Li{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new F){let i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=n[(o-1)%s]:(id.subVectors(n[0],n[1]).add(n[0]),l=id);let u=n[o%s],d=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(ed.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=ed),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Wl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,x,m),ql.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,x,m),Xl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ql.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Xl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Wl.calc(c),ql.calc(c),Xl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new F().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nd(r,t,e,i,n){let s=(i-t)*.5,a=(n-e)*.5,o=r*r,c=r*o;return(2*e-2*i+s+a)*c+(-3*e+3*i-2*s-a)*o+s*r+e}function Rp(r,t){let e=1-r;return e*e*t}function Cp(r,t){return 2*(1-r)*r*t}function Pp(r,t){return r*r*t}function zr(r,t,e,i){return Rp(r,t)+Cp(r,e)+Pp(r,i)}function Ip(r,t){let e=1-r;return e*e*e*t}function Lp(r,t){let e=1-r;return 3*e*e*r*t}function Dp(r,t){return 3*(1-r)*r*r*t}function Fp(r,t){return r*r*r*t}function Br(r,t,e,i,n){return Ip(r,t)+Lp(r,e)+Dp(r,i)+Fp(r,n)}var Jr=class extends Li{constructor(t=new mt,e=new mt,i=new mt,n=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new mt){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Br(t,n.x,s.x,a.x,o.x),Br(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Eo=class extends Li{constructor(t=new F,e=new F,i=new F,n=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new F){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Br(t,n.x,s.x,a.x,o.x),Br(t,n.y,s.y,a.y,o.y),Br(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zr=class extends Li{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends Li{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends Li{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(zr(t,n.x,s.x,a.x),zr(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends Li{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(zr(t,n.x,s.x,a.x),zr(t,n.y,s.y,a.y),zr(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(nd(o,c.x,l.x,h.x,u.x),nd(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new mt().fromArray(n))}return this}},Ql=Object.freeze({__proto__:null,ArcCurve:To,CatmullRomCurve3:Ao,CubicBezierCurve:Jr,CubicBezierCurve3:Eo,EllipseCurve:or,LineCurve:Zr,LineCurve3:Ro,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:Co,SplineCurve:ta}),Po=class extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Ql[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ea=class extends Po{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Zr(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new Qr(this.currentPoint.clone(),new mt(t,e),new mt(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,a){let o=new Jr(this.currentPoint.clone(),new mt(t,e),new mt(i,n),new mt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ta(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,n,s,a),this}absarc(t,e,i,n,s,a){return this.absellipse(t,e,i,i,n,s,a),this}ellipse(t,e,i,n,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,s,a,o,c),this}absellipse(t,e,i,n,s,a,o,c){let l=new or(t,e,i,n,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},cr=class extends ea{constructor(t){super(t),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new ea().fromJSON(n))}return this}};function Np(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=Yd(r,0,n,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(i&&(s=Bp(r,t,s,e)),r.length>80*e){o=r[0],c=r[1];let h=o,u=c;for(let d=e;d<n;d+=e){let f=r[d],p=r[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ia(s,a,e,o,c,l,0),a}function Yd(r,t,e,i,n){let s;if(n===Jp(r,t,e,i)>0)for(let a=t;a<e;a+=i)s=sd(a/i|0,r[a],r[a+1],s);else for(let a=e-i;a>=t;a-=i)s=sd(a/i|0,r[a],r[a+1],s);return s&&lr(s,s.next)&&(sa(s),s=s.next),s}function vs(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(lr(e,e.next)||Be(e.prev,e,e.next)===0)){if(sa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ia(r,t,e,i,n,s,a){if(!r)return;!a&&s&&qp(r,i,n,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?kp(r,i,n,s):Up(r)){t.push(c.i,r.i,l.i),sa(r),r=l.next,o=l.next;continue}if(r=l,r===o){a?a===1?(r=Op(vs(r),t),ia(r,t,e,i,n,s,2)):a===2&&zp(r,t,e,i,n,s):ia(vs(r),t,e,i,n,s,1);break}}}function Up(r){let t=r.prev,e=r,i=r.next;if(Be(t,e,i)>=0)return!1;let n=t.x,s=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(n,s,a),u=Math.min(o,c,l),d=Math.max(n,s,a),f=Math.max(o,c,l),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Or(n,o,s,c,a,l,p.x,p.y)&&Be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function kp(r,t,e,i){let n=r.prev,s=r,a=r.next;if(Be(n,s,a)>=0)return!1;let o=n.x,c=s.x,l=a.x,h=n.y,u=s.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),x=Math.max(o,c,l),m=Math.max(h,u,d),g=th(f,p,t,e,i),b=th(x,m,t,e,i),_=r.prevZ,y=r.nextZ;for(;_&&_.z>=g&&y&&y.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Or(o,h,c,u,l,d,_.x,_.y)&&Be(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&Or(o,h,c,u,l,d,y.x,y.y)&&Be(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Or(o,h,c,u,l,d,_.x,_.y)&&Be(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&Or(o,h,c,u,l,d,y.x,y.y)&&Be(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Op(r,t){let e=r;do{let i=e.prev,n=e.next.next;!lr(i,n)&&Zd(i,e,e.next,n)&&na(i,n)&&na(n,i)&&(t.push(i.i,e.i,n.i),sa(e),sa(e.next),e=r=n),e=e.next}while(e!==r);return vs(e)}function zp(r,t,e,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$p(a,o)){let c=Qd(a,o);a=vs(a,a.next),c=vs(c,c.next),ia(a,t,e,i,n,s,0),ia(c,t,e,i,n,s,0);return}o=o.next}a=a.next}while(a!==r)}function Bp(r,t,e,i){let n=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*i,c=s<a-1?t[s+1]*i:r.length,l=Yd(r,o,c,i,!1);l===l.next&&(l.steiner=!0),n.push(jp(l))}n.sort(Gp);for(let s=0;s<n.length;s++)e=Vp(n[s],e);return e}function Gp(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Vp(r,t){let e=Hp(r,t);if(!e)return t;let i=Qd(e,r);return vs(i,i.next),vs(e,e.next)}function Hp(r,t){let e=t,i=r.x,n=r.y,s=-1/0,a;if(lr(r,e))return e;do{if(lr(r,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Jd(n<l?i:s,n,c,l,n<l?s:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);na(e,r)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Wp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Wp(r,t){return Be(r.prev,r,t.prev)<0&&Be(t.next,r,r.next)<0}function qp(r,t,e,i){let n=r;do n.z===0&&(n.z=th(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,Xp(n)}function Xp(r){let t,e=1;do{let i=r,n;r=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,c--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=a}s.nextZ=null,e*=2}while(t>1);return r}function th(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function jp(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Jd(r,t,e,i,n,s,a,o){return(n-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(n-a)*(i-o)}function Or(r,t,e,i,n,s,a,o){return!(r===a&&t===o)&&Jd(r,t,e,i,n,s,a,o)}function $p(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Kp(r,t)&&(na(r,t)&&na(t,r)&&Yp(r,t)&&(Be(r.prev,r,t.prev)||Be(r,t.prev,t))||lr(r,t)&&Be(r.prev,r,r.next)>0&&Be(t.prev,t,t.next)>0)}function Be(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function lr(r,t){return r.x===t.x&&r.y===t.y}function Zd(r,t,e,i){let n=to(Be(r,t,e)),s=to(Be(r,t,i)),a=to(Be(e,i,r)),o=to(Be(e,i,t));return!!(n!==s&&a!==o||n===0&&Qa(r,e,t)||s===0&&Qa(r,i,t)||a===0&&Qa(e,r,i)||o===0&&Qa(e,t,i))}function Qa(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function to(r){return r>0?1:r<0?-1:0}function Kp(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Zd(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function na(r,t){return Be(r.prev,r,r.next)<0?Be(r,t,r.next)>=0&&Be(r,r.prev,t)>=0:Be(r,t,r.prev)<0||Be(r,r.next,t)<0}function Yp(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function Qd(r,t){let e=eh(r.i,r.x,r.y),i=eh(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function sd(r,t,e,i){let n=eh(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function sa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function eh(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jp(r,t,e,i){let n=0;for(let s=t,a=e-i;s<e;s+=i)n+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return n}var ih=class{static triangulate(t,e,i=2){return Np(t,e,i)}},ds=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];rd(t),ad(i,t);let a=t.length;e.forEach(rd);for(let c=0;c<e.length;c++)n.push(a),a+=e[c].length,ad(i,e[c]);let o=ih.triangulate(i,n);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function rd(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function ad(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var ra=class r extends te{constructor(t=new cr([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Ht(n,3)),this.setAttribute("uv",new Ht(s,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Zp,_,y=!1,A,M,v,w;if(g){_=g.getSpacedPoints(h),y=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,Q),M=new F,v=new F,w=new F}d||(m=0,f=0,p=0,x=0);let S=o.extractPoints(l),T=S.shape,I=S.holes;!ds.isClockWise(T)&&(T=T.reverse());for(let Q=0,ot=I.length;Q<ot;Q++){let et=I[Q];ds.isClockWise(et)&&(I[Q]=et.reverse())}function C(Q){let et=10000000000000001e-36,ct=Q[0];for(let ht=1;ht<=Q.length;ht++){let Xt=ht%Q.length,Dt=Q[Xt],Yt=Dt.x-ct.x,re=Dt.y-ct.y,fe=Yt*Yt+re*re,k=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(ct.x),Math.abs(ct.y)),Pe=et*k*k;if(fe<=Pe){Q.splice(Xt,1),ht--;continue}ct=Dt}}C(T),I.forEach(C);let L=I.length,N=T;for(let Q=0;Q<L;Q++){let ot=I[Q];T=T.concat(ot)}function z(Q,ot,et){return ot||qt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ot,et)}let B=T.length;function V(Q,ot,et){let ct,ht,Xt,Dt=Q.x-ot.x,Yt=Q.y-ot.y,re=et.x-Q.x,fe=et.y-Q.y,k=Dt*Dt+Yt*Yt,Pe=Dt*fe-Yt*re;if(Math.abs(Pe)>Number.EPSILON){let se=Math.sqrt(k),xe=Math.sqrt(re*re+fe*fe),ut=ot.x-Yt/se,Fe=ot.y+Dt/se,Gt=et.x-fe/xe,jt=et.y+re/xe,D=((Gt-ut)*fe-(jt-Fe)*re)/(Dt*fe-Yt*re);ct=ut+Dt*D-Q.x,ht=Fe+Yt*D-Q.y;let R=ct*ct+ht*ht;if(R<=2)return new mt(ct,ht);Xt=Math.sqrt(R/2)}else{let se=!1;Dt>Number.EPSILON?re>Number.EPSILON&&(se=!0):Dt<-Number.EPSILON?re<-Number.EPSILON&&(se=!0):Math.sign(Yt)===Math.sign(fe)&&(se=!0),se?(ct=-Yt,ht=Dt,Xt=Math.sqrt(k)):(ct=Dt,ht=Yt,Xt=Math.sqrt(k/2))}return new mt(ct/Xt,ht/Xt)}let G=[];for(let Q=0,ot=N.length,et=ot-1,ct=Q+1;Q<ot;Q++,et++,ct++)et===ot&&(et=0),ct===ot&&(ct=0),G[Q]=V(N[Q],N[et],N[ct]);let j=[],nt,st=G.concat();for(let Q=0,ot=L;Q<ot;Q++){let et=I[Q];nt=[];for(let ct=0,ht=et.length,Xt=ht-1,Dt=ct+1;ct<ht;ct++,Xt++,Dt++)Xt===ht&&(Xt=0),Dt===ht&&(Dt=0),nt[ct]=V(et[ct],et[Xt],et[Dt]);j.push(nt),st=st.concat(nt)}let St;if(m===0)St=ds.triangulateShape(N,I);else{let Q=[],ot=[];for(let et=0;et<m;et++){let ct=et/m,ht=f*Math.cos(ct*Math.PI/2),Xt=p*Math.sin(ct*Math.PI/2)+x;for(let Dt=0,Yt=N.length;Dt<Yt;Dt++){let re=z(N[Dt],G[Dt],Xt);Ot(re.x,re.y,-ht),ct===0&&Q.push(re)}for(let Dt=0,Yt=L;Dt<Yt;Dt++){let re=I[Dt];nt=j[Dt];let fe=[];for(let k=0,Pe=re.length;k<Pe;k++){let se=z(re[k],nt[k],Xt);Ot(se.x,se.y,-ht),ct===0&&fe.push(se)}ct===0&&ot.push(fe)}}St=ds.triangulateShape(Q,ot)}let X=St.length,lt=p+x;for(let Q=0;Q<B;Q++){let ot=d?z(T[Q],st[Q],lt):T[Q];y?(v.copy(A.normals[0]).multiplyScalar(ot.x),M.copy(A.binormals[0]).multiplyScalar(ot.y),w.copy(_[0]).add(v).add(M),Ot(w.x,w.y,w.z)):Ot(ot.x,ot.y,0)}for(let Q=1;Q<=h;Q++)for(let ot=0;ot<B;ot++){let et=d?z(T[ot],st[ot],lt):T[ot];y?(v.copy(A.normals[Q]).multiplyScalar(et.x),M.copy(A.binormals[Q]).multiplyScalar(et.y),w.copy(_[Q]).add(v).add(M),Ot(w.x,w.y,w.z)):Ot(et.x,et.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let ot=Q/m,et=f*Math.cos(ot*Math.PI/2),ct=p*Math.sin(ot*Math.PI/2)+x;for(let ht=0,Xt=N.length;ht<Xt;ht++){let Dt=z(N[ht],G[ht],ct);Ot(Dt.x,Dt.y,u+et)}for(let ht=0,Xt=I.length;ht<Xt;ht++){let Dt=I[ht];nt=j[ht];for(let Yt=0,re=Dt.length;Yt<re;Yt++){let fe=z(Dt[Yt],nt[Yt],ct);y?Ot(fe.x,fe.y+_[h-1].y,_[h-1].x+et):Ot(fe.x,fe.y,u+et)}}}ft(),It();function ft(){let Q=n.length/3;if(d){let ot=0,et=B*ot;for(let ct=0;ct<X;ct++){let ht=St[ct];ge(ht[2]+et,ht[1]+et,ht[0]+et)}ot=h+m*2,et=B*ot;for(let ct=0;ct<X;ct++){let ht=St[ct];ge(ht[0]+et,ht[1]+et,ht[2]+et)}}else{for(let ot=0;ot<X;ot++){let et=St[ot];ge(et[2],et[1],et[0])}for(let ot=0;ot<X;ot++){let et=St[ot];ge(et[0]+B*h,et[1]+B*h,et[2]+B*h)}}i.addGroup(Q,n.length/3-Q,0)}function It(){let Q=n.length/3,ot=0;vt(N,ot),ot+=N.length;for(let et=0,ct=I.length;et<ct;et++){let ht=I[et];vt(ht,ot),ot+=ht.length}i.addGroup(Q,n.length/3-Q,1)}function vt(Q,ot){let et=Q.length;for(;--et>=0;){let ct=et,ht=et-1;ht<0&&(ht=Q.length-1);for(let Xt=0,Dt=h+m*2;Xt<Dt;Xt++){let Yt=B*Xt,re=B*(Xt+1),fe=ot+ct+Yt,k=ot+ht+Yt,Pe=ot+ht+re,se=ot+ct+re;zt(fe,k,Pe,se)}}}function Ot(Q,ot,et){c.push(Q),c.push(ot),c.push(et)}function ge(Q,ot,et){Zt(Q),Zt(ot),Zt(et);let ct=n.length/3,ht=b.generateTopUV(i,n,ct-3,ct-2,ct-1);Qt(ht[0]),Qt(ht[1]),Qt(ht[2])}function zt(Q,ot,et,ct){Zt(Q),Zt(ot),Zt(ct),Zt(ot),Zt(et),Zt(ct);let ht=n.length/3,Xt=b.generateSideWallUV(i,n,ht-6,ht-3,ht-2,ht-1);Qt(Xt[0]),Qt(Xt[1]),Qt(Xt[3]),Qt(Xt[1]),Qt(Xt[2]),Qt(Xt[3])}function Zt(Q){n.push(c[Q*3+0]),n.push(c[Q*3+1]),n.push(c[Q*3+2])}function Qt(Q){s.push(Q.x),s.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Qp(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Ql[n.type]().fromJSON(n)),new r(i,t.options)}},Zp={generateTopUV:function(r,t,e,i,n){let s=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[n*3],h=t[n*3+1];return[new mt(s,a),new mt(o,c),new mt(l,h)]},generateSideWallUV:function(r,t,e,i,n,s){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],p=t[n*3+2],x=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new mt(a,1-c),new mt(l,1-u),new mt(d,1-p),new mt(x,1-g)]:[new mt(o,1-c),new mt(h,1-u),new mt(f,1-p),new mt(m,1-g)]}};function Qp(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qe=class r extends te{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let b=g*d-a;for(let _=0;_<l;_++){let y=_*u-s;p.push(y,-b,0),x.push(0,0,1),m.push(_/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<o;b++){let _=b+l*g,y=b+l*(g+1),A=b+1+l*(g+1),M=b+1+l*g;f.push(_,y,M),f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Ln=class r extends te{constructor(t=.5,e=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/n,f=new F,p=new mt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=s+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let b=g+m,_=b,y=b+i+1,A=b+i+2,M=b+1;o.push(_,y,M),o.push(y,A,M)}}this.setIndex(o),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var aa=class r extends te{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,d=new F,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let b=[],_=g/i,y=a+_*o,A=t*Math.cos(y),M=Math.sqrt(t*t-A*A),v=0;g===0&&a===0?v=.5/e:g===i&&c===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let S=w/e,T=n+S*s;u.x=-M*Math.cos(T),u.y=A,u.z=M*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+v,1-_),b.push(l++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<e;b++){let _=h[g][b+1],y=h[g][b],A=h[g+1][b],M=h[g+1][b+1];(g!==0||a>0)&&f.push(_,y,M),(g!==i-1||c<Math.PI)&&f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xs=class r extends te{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],h=[],u=[],d=new F,f=new F,p=new F;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=n;g++){let b=g/n*s;f.x=(t+e*Math.cos(m))*Math.cos(b),f.y=(t+e*Math.cos(m))*Math.sin(b),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,b=(n+1)*(x-1)+m-1,_=(n+1)*(x-1)+m,y=(n+1)*x+m;c.push(g,b,y),c.push(b,_,y)}this.setIndex(c),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ds(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(od(n))n.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(od(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function _i(r){let t={};for(let e=0;e<r.length;e++){let i=Ds(r[e]);for(let n in i)t[n]=i[n]}return t}function od(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function tm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Dh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var tf={clone:Ds,merge:_i},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Pt().setHex(n.value);break;case"v2":this.uniforms[i].value=new mt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new F().fromArray(n.value);break;case"v4":this.uniforms[i].value=new de().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Kt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hr=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ne=class extends hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bs=class extends ne{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Io=class extends hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ks(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function eo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var jn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends jn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yl:s=t,o=2*e-i;break;case Jl:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Yl:a=t,c=2*i-e;break;case Jl:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,_=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let A=0;A!==o;++A)s[A]=g*a[h+A]+b*a[l+A]+_*a[c+A]+y*a[u+A];return s}},Fo=class extends jn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},No=class extends jn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Uo=class extends jn{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==o;++m)s[m]=a[l+m]*x+a[c+m]*p;return s}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=f*d+p*2,b=u[g],_=u[g+1],y=t*d+p*2,A=h[y],M=h[y+1],v=sm(i,e,b,A,n);s[p]=ef(v,x,_,M,m)}return s}};function ef(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function nm(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function sm(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=ef(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let c=nm(s,t,e,i,n);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var Di=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),eo(t.settings)&&(i.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Uo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case go:e=this.InterpolantFactoryMethodLinear;break;case ro:e=this.InterpolantFactoryMethodSmooth;break;case $l:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;eo(this.settings)&&(cd(this.settings.inTangents,t),cd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;eo(this.settings)&&(ld(this.settings.inTangents,t),ld(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){qt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){qt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&ap(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ro,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(n)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,eo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cd(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function ld(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=go;var $n=class extends Di{constructor(t,e,i){super(t,e,i)}};$n.prototype.ValueTypeName="bool";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=Gr;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};ko.prototype.ValueTypeName="color";var Oo=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};Oo.prototype.ValueTypeName="number";var zo=class extends jn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)He.slerpFlat(s,0,a,l-o,a,l,c);return s}},oa=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends Di{constructor(t,e,i){super(t,e,i)}};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Gr;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};Bo.prototype.ValueTypeName="vector";var nh={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(hd(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!hd(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function hd(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Go=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nf=new Go,ur=class{constructor(t){this.manager=t!==void 0?t:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cn={},sh=class extends Error{constructor(t,e){super(t),this.response=e}},Vo=class extends ur{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=nh.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(Cn[t]!==void 0){Cn[t].push({onLoad:e,onProgress:i,onError:n});return}Cn[t]=[],Cn[t].push({onLoad:e,onProgress:i,onError:n});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Vt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Cn[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){b();function b(){u.read().then(({done:_,value:y})=>{if(_)g.close();else{x+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let M=0,v=h.length;M<v;M++){let w=h[M];w.onProgress&&w.onProgress(A)}g.enqueue(y),b()}},_=>{g.error(_)})}}});return new Response(m)}else throw new sh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{nh.add(`file:${t}`,l);let h=Cn[t];delete Cn[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Cn[t];if(h===void 0)throw this.manager.itemError(t),l;delete Cn[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ca=class extends ur{constructor(t){super(t)}load(t,e,i,n){let s=this,a=new Qi,o=new Vo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(t,function(c){let l;try{l=s.parse(c)}catch(h){n!==void 0?n(h):qt(h);return}s._applyTexData(a,l),e&&e(a,l)},i,n),a}createDataTexture(t){let e=new Qi;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Ti,t.wrapT=e.wrapT!==void 0?e.wrapT:Ti,t.magFilter=e.magFilter!==void 0?e.magFilter:Me,t.minFilter=e.minFilter!==void 0?e.minFilter:Me,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Fi),e.mipmapCount===1&&(t.minFilter=Me),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}};var Yn=class extends si{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},la=class extends Yn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jl=new Kt,ud=new F,dd=new F,_s=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new un,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(jl,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,c=n?n.x/s.x:0,l=n?n.y/s.y:0;t.coordinateSystem===Xn||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},io=new F,no=new He,rn=new F,ys=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(io,no,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,no,rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(io,no,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,no,rn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},qn=new F,fd=new mt,pd=new mt,Ze=class extends ys{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,fd,pd),e.subVectors(pd,fd)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_l*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rh=class extends _s{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=qr*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ms=class extends Yn{constructor(t,e,i=0,n=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new rh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},ah=class extends _s{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0}},ws=class extends Yn{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ss=class extends ys{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ts=class extends te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ys=-90,Js=1,Jn=class extends si{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ze(Ys,Js,t,e);n.layers=this.layers,this.add(n);let s=new Ze(Ys,Js,t,e);s.layers=this.layers,this.add(s);let a=new Ze(Ys,Js,t,e);a.layers=this.layers,this.add(a);let o=new Ze(Ys,Js,t,e);o.layers=this.layers,this.add(o);let c=new Ze(Ys,Js,t,e);c.layers=this.layers,this.add(c);let l=new Ze(Ys,Js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,c]=e;for(let l of e)this.remove(l);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xn)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ho=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",rm=new RegExp("["+Fh+"]","g"),Nh="[^"+Fh+"]",am="[^"+Fh.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",Nh),cm=/(WCOD+)?/.source.replace("WCOD",am),lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),um=new RegExp("^"+om+cm+lm+hm+"$"),dm=["material","materials","bones","map"],so=["__proto__","constructor","prototype"],oh=class{constructor(t,e,i){let n=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(t){let e=um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);dm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(so.includes(i)||so.includes(e.objectIndex)||so.includes(n)||so.includes(s)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=oh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bb=new Float32Array(1);var Gh=class Gh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};Gh.prototype.isMatrix2=!0;var ch=Gh;var Pn=fm();function fm(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,n[c]=24,n[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,n[c]=-l-1,n[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,n[c]=13,n[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,n[c]=24,n[c|256]=24):(i[c]=31744,i[c|256]=64512,n[c]=13,n[c|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}function pm(r){Math.abs(r)>65504&&Vt("DataUtils.toHalfFloat(): Value out of range."),r=ce(r,-65504,65504),Pn.floatView[0]=r;let t=Pn.uint32View[0],e=t>>23&511;return Pn.baseTable[e]+((t&8388607)>>Pn.shiftTable[e])}function mm(r){let t=r>>10;return Pn.uint32View[0]=Pn.mantissaTable[Pn.offsetTable[t]+(r&1023)]+Pn.exponentTable[t],Pn.floatView[0]}var Zn=class{static toHalfFloat(t){return pm(t)}static fromHalfFloat(t){return mm(t)}};function Uh(r,t,e,i){let n=gm(i);switch(e){case Ah:return r*t;case Yo:return r*t/n.components*n.byteLength;case Jo:return r*t/n.components*n.byteLength;case mn:return r*t*2/n.components*n.byteLength;case Zo:return r*t*2/n.components*n.byteLength;case Eh:return r*t*3/n.components*n.byteLength;case Ri:return r*t*4/n.components*n.byteLength;case Qo:return r*t*4/n.components*n.byteLength;case ua:case da:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fa:case pa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ec:case nc:return Math.max(r,16)*Math.max(t,8)/4;case tc:case ic:return Math.max(r,8)*Math.max(t,8)/2;case sc:case rc:case oc:case cc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ac:case ma:case lc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case _c:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case yc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Sc:case Tc:case Ac:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ec:case Rc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ga:case Cc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gm(r){switch(r){case Ei:case Mh:return{byteLength:1,components:1};case pr:case wh:case Xe:return{byteLength:2,components:1};case $o:case Ko:return{byteLength:2,components:4};case Ni:case jo:case oi:return{byteLength:4,components:1};case Sh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tf(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Mm(r){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,h){let u=l.array,d=l.updateRanges;if(r.bindBuffer(h,c),d.length===0)r.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];r.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(r.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:s,remove:a,update:o}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Um=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,km=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_g=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,yg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Lg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,o0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,v0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,C0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,P0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,I0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,N0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,k0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,G0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,H0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,W0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,j0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,J0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Z0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ev=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ie={alphahash_fragment:wm,alphahash_pars_fragment:Sm,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Em,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Pm,batching_pars_vertex:Im,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:Fm,bsdfs:Nm,iridescence_fragment:Um,bumpmap_pars_fragment:km,clipping_planes_fragment:Om,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:Hm,color_pars_vertex:Wm,color_vertex:qm,common:Xm,defaultnormal_vertex:jm,displacementmap_pars_vertex:$m,displacementmap_vertex:Km,emissivemap_fragment:Ym,emissivemap_pars_fragment:Jm,colorspace_fragment:Zm,colorspace_pars_fragment:Qm,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ig,envmap_pars_vertex:ng,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:ag,fog_fragment:og,fog_pars_fragment:cg,gradientmap_pars_fragment:lg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:dg,lights_pars_begin:fg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:vg,lights_phong_pars_fragment:xg,lights_physical_fragment:bg,lights_physical_pars_fragment:_g,lights_fragment_begin:yg,lights_fragment_maps:Mg,lights_fragment_end:wg,lightprobes_pars_fragment:Sg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Ag,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Pg,map_particle_fragment:Ig,map_particle_pars_fragment:Lg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Ng,morphcolor_vertex:Ug,morphnormal_vertex:kg,morphtarget_pars_vertex:Og,morphtarget_vertex:zg,normal_fragment_begin:Bg,normal_fragment_maps:Gg,normal_pars_fragment:Vg,normal_pars_vertex:Hg,normal_vertex:Wg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:Kg,opaque_fragment:Yg,packing:Jg,premultiplied_alpha_fragment:Zg,project_vertex:Qg,dithering_fragment:t0,dithering_pars_fragment:e0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:r0,shadowmap_vertex:a0,shadowmask_pars_fragment:o0,skinbase_vertex:c0,skinning_pars_vertex:l0,skinning_vertex:h0,skinnormal_vertex:u0,specularmap_fragment:d0,specularmap_pars_fragment:f0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:v0,uv_pars_fragment:x0,uv_pars_vertex:b0,uv_vertex:_0,worldpos_vertex:y0,background_vert:M0,background_frag:w0,backgroundCube_vert:S0,backgroundCube_frag:T0,cube_vert:A0,cube_frag:E0,depth_vert:R0,depth_frag:C0,distance_vert:P0,distance_frag:I0,equirect_vert:L0,equirect_frag:D0,linedashed_vert:F0,linedashed_frag:N0,meshbasic_vert:U0,meshbasic_frag:k0,meshlambert_vert:O0,meshlambert_frag:z0,meshmatcap_vert:B0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:H0,meshphong_vert:W0,meshphong_frag:q0,meshphysical_vert:X0,meshphysical_frag:j0,meshtoon_vert:$0,meshtoon_frag:K0,points_vert:Y0,points_frag:J0,shadow_vert:Z0,shadow_frag:Q0,sprite_vert:tv,sprite_frag:ev},Fs=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ms(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Re(5,5,5),s=new ye({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:Es});s.uniforms.tEquirect.value=e;let a=new Ct(n,s),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Me),new Jn(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},Nc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Jn(1,10,null),this._boxMesh=new Ct(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Dn||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Uc(r,t,e){return new Fs(r,{minFilter:Fi,generateMipmaps:t,type:Xe,colorSpace:Ji,depthBuffer:e})}function gr(r,t,e){return new ye({name:r,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:qe,blending:Es,depthTest:!1,depthWrite:!1})}function sf(r){return gr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function rf(r){return gr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var iv=256,af=256,nv=512,Wh=class{constructor(t){this._cubeMapGenerator=new Nc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Ic(6/s),16),iv),o=Math.min(2*a,af),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Uc(a,!1,!1),i.texture.minFilter=Me);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Dn||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Ic(n),af),nv);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uc(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sv(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Et={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},vn={basic:{uniforms:_i([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:_i([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:_i([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:_i([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:_i([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:_i([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:_i([Et.points,Et.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:_i([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:_i([Et.common,Et.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:_i([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:_i([Et.sprite,Et.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:_i([Et.common,Et.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:_i([Et.lights,Et.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};vn.physical={uniforms:_i([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Dc={r:0,b:0,g:0},rv=new Kt,Af=new ee;Af.set(-1,0,0,0,1,0,0,0,1);function av(r,t,e,i,n,s){let a=new Pt(0),o=n===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,p=null;function x(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Dn||v===ts||v===Is||v===ha)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(A):M=t.get(M)}return M}function m(A){let M=A.background,v=f.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(A,v));let w=A.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==w){let S=M.image;if(!(S&&(M.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;p===null&&(p=new Wh(r)),v.renderTarget=p.fromTexture(M,w,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function g(A){let M=!1,v=x(A);v===null?_(a,o):v&&v.isColor&&(_(v,1),M=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function b(A,M){let v=x(M);v&&v.isCubeTexture?(l===void 0&&(l=new Ct(new Re(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Ds(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Af),l.material.toneMapped=me.getTransfer(v.colorSpace)!==we,(h!==v||u!==v.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=r.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ct(new Qe(2,2),new ye({name:"BackgroundMaterial",uniforms:Ds(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=me.getTransfer(v.colorSpace)!==we,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=r.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function _(A,M){A.getRGB(Dc,Dh(r)),e.buffers.color.setClear(Dc.r,Dc.g,Dc.b,M,s)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,_(a,o)},render:g,addToRenderList:b,dispose:y}}function ov(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,a=!1;function o(I,E,C,L,N){let z=!1,B=u(I,L,C,E);s!==B&&(s=B,l(s.object)),z=f(I,L,C,N),z&&p(I,L,C,N),N!==null&&t.update(N,r.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(I,E,C,L),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return r.createVertexArray()}function l(I){return r.bindVertexArray(I)}function h(I){return r.deleteVertexArray(I)}function u(I,E,C,L){let N=L.wireframe===!0,z=i[E.id];z===void 0&&(z={},i[E.id]=z);let B=I.isInstancedMesh===!0?I.id:0,V=z[B];V===void 0&&(V={},z[B]=V);let G=V[C.id];G===void 0&&(G={},V[C.id]=G);let j=G[N];return j===void 0&&(j=d(c()),G[N]=j),j}function d(I){let E=[],C=[],L=[];for(let N=0;N<e;N++)E[N]=0,C[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:L,object:I,attributes:{},index:null}}function f(I,E,C,L){let N=s.attributes,z=E.attributes,B=0,V=C.getAttributes();for(let G in V)if(V[G].location>=0){let nt=N[G],st=z[G];if(st===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(st=I.instanceColor)),nt===void 0||nt.attribute!==st||st&&nt.data!==st.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function p(I,E,C,L){let N={},z=E.attributes,B=0,V=C.getAttributes();for(let G in V)if(V[G].location>=0){let nt=z[G];nt===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor));let st={};st.attribute=nt,nt&&nt.data&&(st.data=nt.data),N[G]=st,B++}s.attributes=N,s.attributesNum=B,s.index=L}function x(){let I=s.newAttributes;for(let E=0,C=I.length;E<C;E++)I[E]=0}function m(I){g(I,0)}function g(I,E){let C=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;C[I]=1,L[I]===0&&(r.enableVertexAttribArray(I),L[I]=1),N[I]!==E&&(r.vertexAttribDivisor(I,E),N[I]=E)}function b(){let I=s.newAttributes,E=s.enabledAttributes;for(let C=0,L=E.length;C<L;C++)E[C]!==I[C]&&(r.disableVertexAttribArray(C),E[C]=0)}function _(I,E,C,L,N,z,B){B===!0?r.vertexAttribIPointer(I,E,C,N,z):r.vertexAttribPointer(I,E,C,L,N,z)}function y(I,E,C,L){x();let N=L.attributes,z=C.getAttributes(),B=E.defaultAttributeValues;for(let V in z){let G=z[V];if(G.location>=0){let j=N[V];if(j===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let nt=j.normalized,st=j.itemSize,St=t.get(j);if(St===void 0)continue;let X=St.buffer,lt=St.type,ft=St.bytesPerElement,It=lt===r.INT||lt===r.UNSIGNED_INT||j.gpuType===jo;if(j.isInterleavedBufferAttribute){let vt=j.data,Ot=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,ge=j.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let zt=0;zt<G.locationSize;zt++)g(G.location+zt,vt.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let zt=0;zt<G.locationSize;zt++)m(G.location+zt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let zt=0;zt<G.locationSize;zt++)_(G.location+zt,st/G.locationSize,lt,nt,Ot*ft,(ge+st/G.locationSize*zt)*ft,It)}else{if(j.isInstancedBufferAttribute){for(let vt=0;vt<G.locationSize;vt++)g(G.location+vt,j.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let vt=0;vt<G.locationSize;vt++)m(G.location+vt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let vt=0;vt<G.locationSize;vt++)_(G.location+vt,st/G.locationSize,lt,nt,st*ft,st/G.locationSize*vt*ft,It)}}else if(B!==void 0){let nt=B[V];if(nt!==void 0)switch(nt.length){case 2:r.vertexAttrib2fv(G.location,nt);break;case 3:r.vertexAttrib3fv(G.location,nt);break;case 4:r.vertexAttrib4fv(G.location,nt);break;default:r.vertexAttrib1fv(G.location,nt)}}}}b()}function A(){S();for(let I in i){let E=i[I];for(let C in E){let L=E[C];for(let N in L){let z=L[N];for(let B in z)h(z[B].object),delete z[B];delete L[N]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;let E=i[I.id];for(let C in E){let L=E[C];for(let N in L){let z=L[N];for(let B in z)h(z[B].object),delete z[B];delete L[N]}}delete i[I.id]}function v(I){for(let E in i){let C=i[E];for(let L in C){let N=C[L];if(N[I.id]===void 0)continue;let z=N[I.id];for(let B in z)h(z[B].object),delete z[B];delete N[I.id]}}}function w(I){for(let E in i){let C=i[E],L=I.isInstancedMesh===!0?I.id:0,N=C[L];if(N!==void 0){for(let z in N){let B=N[z];for(let V in B)h(B[V].object),delete B[V];delete N[z]}delete C[L],Object.keys(C).length===0&&delete i[E]}}}function S(){T(),a=!0,s!==n&&(s=n,l(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:S,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function cv(r,t,e){let i;function n(c){i=c}function s(c,l){r.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(r.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function lv(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==Ri&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Xe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ei&&v!==oi&&!w&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Vt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,maxSamples:A,samples:M}}function hv(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Yi,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=r.get(u);if(!n||p===null||p.length===0||s&&!m)s?h(null):l();else{let b=s?0:i,_=b*4,y=g.clippingState||null;c.value=y,y=h(p,d,_,f);for(let A=0;A!==_;++A)y[A]=e[A];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,y=f;_!==x;++_,y+=4)a.copy(u[_]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var of=256,uv=3,dv=20,Ef=256,Rf=16,fv=3,pv=new F,mv=new Pt,is=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=pv}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(mv));let m=new Jn(i,n,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(of,Ic(t))}_fromTexture(t,e){t.mapping===Dn||t.mapping===ts?this._setSize(t.image.length===0?of:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Uc(t,!1,!1),i=Math.log2(t)-uv;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Uc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gv(),this._integrationMaterial=vv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Rf);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-fv)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Ef*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xv());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function gv(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ef}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vv(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xv(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bv(r){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Is||f===ha)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Fs(p.height);return x.fromEquirectangularTexture(r,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Is||f===ha,x=f===Dn||f===ts;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new is(r)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return p&&b&&b.height>0||x&&b&&c(b)?(i===null&&(i=new is(r)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Is?d.mapping=Dn:f===ha&&(d.mapping=ts),d}function c(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function _v(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&zi("WebGLRenderer: "+i+" extension not supported."),n}}}function yv(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],r.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=x!==null?x.count:m.count-1,_=m.count>=65535?sr:nr,y=new _(Math.ceil(b/3)*6,1),A=y.array;if(x!==null){let v=x.array;g=x.version;for(let w=0,S=0;w<b;w+=3){let T=v[w+0],I=v[w+1],E=v[w+2];A[S++]=T,A[S++]=I,A[S++]=I,A[S++]=E,A[S++]=E,A[S++]=T}}else{g=m.version;for(let v=0,w=0;v<b;v+=3){let S=v+0,T=v+1,I=v+2;A[w++]=S,A[w++]=T,A[w++]=T,A[w++]=I,A[w++]=I,A[w++]=S}}y.version=g;let M=s.get(p);M&&t.remove(M),s.set(p,y)}function d(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in n){let x=n[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Mv(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,d){r.drawElements(i,d,s,u*a),e.update(d,i,1)}function l(u,d,f){f!==0&&(r.drawElementsInstanced(i,d,s,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function wv(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Sv(r,t,e){let i=new WeakMap,n=new de;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let S=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*A*4*u),v=new fs(M,y,A,u);v.type=oi,v.needsUpdate=!0;let w=_*4;for(let T=0;T<u;T++){let I=m[T],E=g[T],C=b[T],L=y*A*4*T;for(let N=0;N<I.count;N++){let z=N*w;f===!0&&(n.fromBufferAttribute(I,N),M[L+z+0]=n.x,M[L+z+1]=n.y,M[L+z+2]=n.z,M[L+z+3]=0),p===!0&&(n.fromBufferAttribute(E,N),M[L+z+4]=n.x,M[L+z+5]=n.y,M[L+z+6]=n.z,M[L+z+7]=0),x===!0&&(n.fromBufferAttribute(C,N),M[L+z+8]=n.x,M[L+z+9]=n.y,M[L+z+10]=n.z,M[L+z+11]=C.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new mt(y,A)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",p),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Tv(r,t,e,i,n){let s=new WeakMap;function a(l){let h=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Av={[fh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[gh]:"ACES_FILMIC_TONE_MAPPING",[xh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};function Ev(r,t,e,i,n,s){let a=new hi(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new te;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let u=new hr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ct(h,u),f=new Ss(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,b=null,_=[],y=!1,A=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),c!==null&&c.setSize(M,v);for(let w=0;w<_.length;w++){let S=_[w];S.setSize&&S.setSize(M,v)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let v=a.width,w=a.height;_.length>0&&o===null&&(o=new hi(v,w,{type:Xe,depthBuffer:!1,stencilBuffer:!1}),c=new hi(v,w,{type:Xe,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&_.some(T=>T.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new en(v,w),s===!0&&(l.format=pn,l.type=Ls)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let T=0;T<_.length;T++){let I=_[T];I.setSize&&I.setSize(v,w),S&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(M,v){if(m||M.toneMapping===Gi&&_.length===0)return!1;if(b=v,v!==null){let w=v.width,S=v.height;(a.width!==w||a.height!==S)&&this.setSize(w,S)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Gi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let v=performance.now(),w=(v-A)/1e3;A=v;let S=a,T=o;for(let I=0;I<_.length;I++){let E=_[I];E.enabled!==!1&&(E.render(M,T,S,w),E.needsSwap!==!1&&(S=T,T=T===o?c:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},me.getTransfer(p)===we&&(u.defines.SRGB_TRANSFER="");let I=Av[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(b),M.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Cf=new li,Pf=new en(1,1),If=new Kr(1),Lf=new fs,Df=new bo,Ff=new ms,cf=[],lf=[],hf=new Float32Array(16),uf=new Float32Array(9),df=new Float32Array(4);function vr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=cf[n];if(s===void 0&&(s=new Float32Array(n),cf[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function ti(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ei(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Oc(r,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Rv(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Cv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;r.uniform2fv(this.addr,t),ei(e,t)}}function Pv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;r.uniform3fv(this.addr,t),ei(e,t)}}function Iv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;r.uniform4fv(this.addr,t),ei(e,t)}}function Lv(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;df.set(i),r.uniformMatrix2fv(this.addr,!1,df),ei(e,i)}}function Dv(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;uf.set(i),r.uniformMatrix3fv(this.addr,!1,uf),ei(e,i)}}function Fv(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;hf.set(i),r.uniformMatrix4fv(this.addr,!1,hf),ei(e,i)}}function Nv(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Uv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;r.uniform2iv(this.addr,t),ei(e,t)}}function kv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;r.uniform3iv(this.addr,t),ei(e,t)}}function Ov(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;r.uniform4iv(this.addr,t),ei(e,t)}}function zv(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Bv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;r.uniform2uiv(this.addr,t),ei(e,t)}}function Gv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;r.uniform3uiv(this.addr,t),ei(e,t)}}function Vv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;r.uniform4uiv(this.addr,t),ei(e,t)}}function zc(r){return r.version===0&&(r.compareFunction=Ph,r.needsUpdate=!0),r}function Hv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=zc(Pf):s=Cf,e.setTexture2D(t||s,n)}function Wv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Df,n)}function qv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=zc(If):s=Ff,e.setTextureCube(t||s,n)}function Xv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Lf,n)}function jv(r){switch(r){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Dv;case 35676:return Fv;case 5124:case 35670:return Nv;case 35667:case 35671:return Uv;case 35668:case 35672:return kv;case 35669:case 35673:return Ov;case 5125:return zv;case 36294:return Bv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Xv}}function $v(r,t){r.uniform1fv(this.addr,t)}function Kv(r,t){let e=vr(t,this.size,2);r.uniform2fv(this.addr,e)}function Yv(r,t){let e=vr(t,this.size,3);r.uniform3fv(this.addr,e)}function Jv(r,t){let e=vr(t,this.size,4);r.uniform4fv(this.addr,e)}function Zv(r,t){let e=vr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Qv(r,t){let e=vr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function tx(r,t){let e=vr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function ex(r,t){r.uniform1iv(this.addr,t)}function ix(r,t){r.uniform2iv(this.addr,t)}function nx(r,t){r.uniform3iv(this.addr,t)}function sx(r,t){r.uniform4iv(this.addr,t)}function rx(r,t){r.uniform1uiv(this.addr,t)}function ax(r,t){r.uniform2uiv(this.addr,t)}function ox(r,t){r.uniform3uiv(this.addr,t)}function cx(r,t){r.uniform4uiv(this.addr,t)}function lx(r,t,e){let i=this.cache,n=t.length,s=Oc(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=zc(Pf):a=Cf;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function hx(r,t,e){let i=this.cache,n=t.length,s=Oc(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Df,s[a])}function ux(r,t,e){let i=this.cache,n=t.length,s=Oc(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=zc(If):a=Ff;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function dx(r,t,e){let i=this.cache,n=t.length,s=Oc(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Lf,s[a])}function fx(r){switch(r){case 5126:return $v;case 35664:return Kv;case 35665:return Yv;case 35666:return Jv;case 35674:return Zv;case 35675:return Qv;case 35676:return tx;case 5124:case 35670:return ex;case 35667:case 35671:return ix;case 35668:case 35672:return nx;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ax;case 36295:return ox;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}var qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jv(e.type)}},Xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fx(e.type)}},jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function ff(r,t){r.seq.push(t),r.map[t.id]=t}function px(r,t,e){let i=r.name,n=i.length;for(Vh.lastIndex=0;;){let s=Vh.exec(i),a=Vh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){ff(e,l===void 0?new qh(o,r,t):new Xh(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new jh(o),ff(e,u)),e=u}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);px(o,c,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function pf(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var mx=37297,gx=0;function vx(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var mf=new ee;function xx(r){me._getMatrix(mf,me.workingColorSpace,r);let t=`mat3( ${mf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(r)){case Vr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function gf(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+vx(r.getShaderSource(t),o)}else return s}function bx(r,t){let e=xx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _x={[fh]:"Linear",[ph]:"Reinhard",[mh]:"Cineon",[gh]:"ACESFilmic",[xh]:"AgX",[bh]:"Neutral",[vh]:"Custom"};function yx(r,t){let e=_x[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fc=new F;function Mx(){me.getLuminanceCoefficients(Fc);let r=Fc.x.toFixed(4),t=Fc.y.toFixed(4),e=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function Sx(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Tx(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function ba(r){return r!==""}function vf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(r){return r.replace(Ax,Ex)}function Ex(r,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $h(e)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(r){return r.replace(Rx,Cx)}function Cx(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function _f(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Px={[As]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function Ix(r){return Px[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lx={[ts]:"ENVMAP_MODE_REFRACTION"};function Dx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Lx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fx={[dh]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Dd]:"ENVMAP_BLENDING_ADD"};function Nx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Fx[r.combine]||"ENVMAP_BLENDING_NONE"}function Ux(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ix(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dx(e),u=Nx(e),d=wx(e),f=Sx(s),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ba).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ba).join(`
`),m.length>0&&(m+=`
`)):(x=[_f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),m=[_f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Gi?yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,bx("linearToOutputTexel",e.outputColorSpace),Mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),a=$h(a),a=vf(a,e),a=xf(a,e),o=$h(o),o=vf(o,e),o=xf(o,e),a=bf(a),o=bf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+x+a,_=g+m+o,y=pf(n,n.VERTEX_SHADER,b),A=pf(n,n.FRAGMENT_SHADER,_);n.attachShader(p,y),n.attachShader(p,A),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(T){if(r.debug.checkShaderErrors){let I=n.getProgramInfoLog(p)||"",E=n.getShaderInfoLog(y)||"",C=n.getShaderInfoLog(A)||"",L=I.trim(),N=E.trim(),z=C.trim(),B=!0,V=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,y,A);else{let G=gf(n,y,"vertex"),j=gf(n,A,"fragment");qt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+G+`
`+j)}else L!==""?Vt("WebGLProgram: Program Info Log:",L):(N===""||z==="")&&(V=!1);V&&(T.diagnostics={runnable:B,programLog:L,vertexShader:{log:N,prefix:x},fragmentShader:{log:z,prefix:m}})}n.deleteShader(y),n.deleteShader(A),v=new mr(n,p),w=Tx(n,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(p,mx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var kx=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yh(t),e.set(t,i)),i}},Yh=class{constructor(t){this.id=kx++,this.code=t,this.usedTimes=0}};function Ox(r){return r===mn||r===ma||r===ga}function zx(r,t,e,i,n,s){let a=new Xr,o=new Kh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,w,S,T,I,E){let C=T.fog,L=I.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||N,z),V=d[v.type],G=i.precision;v.precision!==null&&(G=i.getMaxPrecision(v.precision),G!==v.precision&&Vt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=j!==void 0?j.length:0,st=0;L.morphAttributes.position!==void 0&&(st=1),L.morphAttributes.normal!==void 0&&(st=2),L.morphAttributes.color!==void 0&&(st=3);let St,X,lt,ft;if(V){let At=vn[V];St=At.vertexShader,X=At.fragmentShader}else{St=v.vertexShader,X=v.fragmentShader;let At=o.getVertexShaderStage(v),oe=o.getFragmentShaderStage(v);o.update(v,At,oe),lt=At.id,ft=oe.id}let It=r.getRenderTarget(),vt=r.state.buffers.depth.getReversed(),Ot=I.isInstancedMesh===!0,ge=I.isBatchedMesh===!0,zt=!!v.map,Zt=!!v.matcap,Qt=!!B,Q=Qt&&B.isPMREMTexture===!0,ot=!!v.aoMap,et=!!v.lightMap,ct=!!v.bumpMap&&v.wireframe===!1,ht=!!v.normalMap,Xt=!!v.displacementMap,Dt=!!v.emissiveMap,Yt=!!v.metalnessMap,re=!!v.roughnessMap,fe=v.anisotropy>0,k=v.clearcoat>0,Pe=v.diffuseRoughness>0,se=v.dispersion>0,xe=v.retroreflectivity>0,ut=v.iridescence>0,Fe=v.sheen>0,Gt=v.transmission>0,jt=fe&&!!v.anisotropyMap,D=k&&!!v.clearcoatMap,R=k&&!!v.clearcoatNormalMap,H=k&&!!v.clearcoatRoughnessMap,it=Pe&&!!v.diffuseRoughnessMap,tt=ut&&!!v.iridescenceMap,pt=ut&&!!v.iridescenceThicknessMap,xt=Fe&&!!v.sheenColorMap,J=Fe&&!!v.sheenRoughnessMap,Z=!!v.specularMap,bt=!!v.specularColorMap,Lt=!!v.specularIntensityMap,U=Gt&&!!v.transmissionMap,Y=Gt&&!!v.thicknessMap,rt=!!v.gradientMap,dt=!!v.alphaMap,_t=v.alphaTest>0,Tt=!!v.alphaHash,$t=!!v.extensions,at=Gi;v.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(at=r.toneMapping);let ae=Q?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,kt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:St,fragmentShader:X,defines:v.defines,customVertexShaderID:lt,customFragmentShaderID:ft,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:ge,batchingColor:ge&&I._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&I.instanceColor!==null,instancingMorph:Ot&&I.morphTexture!==null,outputColorSpace:It===null?r.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:Zt,envMap:Qt,envMapMode:Qt&&B.mapping,envMapPMREM:Q,envMapMaxLod:Q?ae.length-1:null,envMapSize:Q?ae[0].width:null,aoMap:ot,lightMap:et,bumpMap:ct,normalMap:ht,displacementMap:Xt,emissiveMap:Dt,normalMapObjectSpace:ht&&v.normalMapType===Ud,normalMapTangentSpace:ht&&v.normalMapType===Pc,packedNormalMap:ht&&v.normalMapType===Pc&&Ox(v.normalMap.format),metalnessMap:Yt,roughnessMap:re,anisotropy:fe,anisotropyMap:jt,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:H,diffuseRoughness:Pe,diffuseRoughnessMap:it,dispersion:se,retroreflection:xe,iridescence:ut,iridescenceMap:tt,iridescenceThicknessMap:pt,sheen:Fe,sheenColorMap:xt,sheenRoughnessMap:J,specularMap:Z,specularColorMap:bt,specularIntensityMap:Lt,transmission:Gt,transmissionMap:U,thicknessMap:Y,gradientMap:rt,opaque:v.transparent===!1&&v.blending===fr&&v.alphaToCoverage===!1,alphaMap:dt,alphaTest:_t,alphaHash:Tt,combine:v.combine,mapUv:zt&&f(v.map.channel),aoMapUv:ot&&f(v.aoMap.channel),lightMapUv:et&&f(v.lightMap.channel),bumpMapUv:ct&&f(v.bumpMap.channel),normalMapUv:ht&&f(v.normalMap.channel),displacementMapUv:Xt&&f(v.displacementMap.channel),emissiveMapUv:Dt&&f(v.emissiveMap.channel),metalnessMapUv:Yt&&f(v.metalnessMap.channel),roughnessMapUv:re&&f(v.roughnessMap.channel),anisotropyMapUv:jt&&f(v.anisotropyMap.channel),clearcoatMapUv:D&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(v.sheenRoughnessMap.channel),specularMapUv:Z&&f(v.specularMap.channel),specularColorMapUv:bt&&f(v.specularColorMap.channel),specularIntensityMapUv:Lt&&f(v.specularIntensityMap.channel),transmissionMapUv:U&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:dt&&f(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ht||fe),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(zt||dt),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&ht===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:st,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:E.filter(At=>At.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&S.length>0,shadowMapType:r.shadowMap.type,toneMapping:at,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&me.getTransfer(v.map.colorSpace)===we,decodeVideoTextureEmissive:Dt&&v.emissiveMap.isVideoTexture===!0&&me.getTransfer(v.emissiveMap.colorSpace)===we,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ae,flipSided:v.side===qe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let S in v.defines)w.push(S),w.push(v.defines[S]);return v.isRawShaderMaterial===!1&&(m(w,v),g(w,v)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let w=d[v.type],S;if(w){let T=vn[w];S=tf.clone(T.uniforms)}else S=v.uniforms;return S}function _(v,w){let S=h.get(w);return S!==void 0?++S.usedTimes:(S=new Ux(r,w,v,n),l.push(S),h.set(w,S)),S}function y(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:_,releaseProgram:y,releaseShaderCache:A,programs:l,dispose:M}}function Bx(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Gx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function yf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Mf(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let b=r[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},r[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=m,b.group=g),t++,b}function c(d,f,p,x,m,g,b){b.reversedDepth===!0&&(m=-m);let _=o(d,f,p,x,m,g);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):e.push(_)}function l(d,f,p,x,m,g){let b=o(d,f,p,x,m,g);p.transmission>0?i.unshift(b):p.transparent===!0?n.unshift(b):e.unshift(b)}function h(d,f){e.length>1&&e.sort(d||Gx),i.length>1&&i.sort(f||yf),n.length>1&&n.sort(f||yf)}function u(){for(let d=t,f=r.length;d<f;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:c,unshift:l,finish:u,sort:h}}function Vx(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new Mf,r.set(i,[a])):n>=s.length?(a=new Mf,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Hx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Pt};break;case"SpotLight":e={position:new F,direction:new F,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new F,halfWidth:new F,halfHeight:new F};break}return r[t.id]=e,e}}}function Wx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var qx=0;function Xx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function jx(r){let t=new Hx,e=Wx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new F,s=new Kt,a=new Kt;function o(l){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,b=0,_=0,y=0,A=0,M=0,v=0,w=0,S=0;l.sort(Xx);for(let I=0,E=l.length;I<E;I++){let C=l[I],L=C.color,N=C.intensity,z=C.distance,B=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===mn?B=C.shadow.map.texture:B=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=L.r*N,u+=L.g*N,d+=L.b*N;else if(C.isSunLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,j=e.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=j,i.sunShadowMap[p]=B;let nt=G.getViewportCount();for(let st=0;st<nt;st++)i.sunShadowMatrix[x+st]=G.getMatrix(st),i.sunShadowCascade[x+st]=G._cascadeData[st];x+=nt,p++}i.sun[f]=V,f++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,j=e.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=C.shadow.matrix,A++}i.directional[m]=V,m++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(L).multiplyScalar(N),V.distance=z,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[b]=V;let G=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,G.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[b]=G.matrix,C.castShadow){let j=e.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,i.spotShadow[b]=j,i.spotShadowMap[b]=B,v++}b++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(L).multiplyScalar(N),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=V,_++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let G=C.shadow,j=e.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=C.shadow.matrix,M++}i.point[g]=V,g++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(N),V.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[y]=V,y++}}_>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==b||T.rectAreaLength!==_||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==A||T.numPointShadows!==M||T.numSpotShadows!==v||T.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=_,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-S,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=S,T.sunLength=f,T.directionalLength=m,T.pointLength=g,T.spotLength=b,T.rectAreaLength=_,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=A,T.numPointShadows=M,T.numSpotShadows=v,T.numSpotMaps=w,i.version=qx++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let b=0,_=l.length;b<_;b++){let y=l[b];if(y.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(g),d++}else if(y.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function wf(r){let t=new jx(r),e=[],i=[],n=[];function s(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function $x(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new wf(r),t.set(n,[o])):s>=a.length?(o=new wf(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Zx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Sf=new Kt,xa=new F,Hh=new F;function Qx(r,t,e){let i=new un,n=new mt,s=new mt,a=new de,o=new Io,c=new Lo,l={},h=e.maxTextureSize,u={[Qn]:qe,[qe]:Qn,[Ae]:Ae},d=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Kx,fragmentShader:Yx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new te;p.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ct(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let g=this.type;this.render=function(M,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===vd&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let S=r.getRenderTarget(),T=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),E=r.state;E.setBlending(Es),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let C=g!==this.type;C&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=M.length;L<N;L++){let z=M[L],B=z.shadow;if(B===void 0){Vt("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let V=B.getFrameExtents();n.multiply(V),s.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/V.x),n.x=s.x*V.x,B.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/V.y),n.y=s.y*V.y,B.mapSize.y=s.y));let G=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||C===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===dr){if(z.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new hi(n.x,n.y,{format:mn,type:Xe,minFilter:Me,magFilter:Me,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new en(n.x,n.y,oi),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=on,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=De,B.map.depthTexture.magFilter=De}else z.isPointLight?(B.map=new Fs(n.x),B.map.depthTexture=new Kr(n.x,Ni)):(B.map=new hi(n.x,n.y),B.map.depthTexture=new en(n.x,n.y,Ni)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=on,this.type===As?(B.map.depthTexture.compareFunction=G?Ch:Rh,B.map.depthTexture.minFilter=Me,B.map.depthTexture.magFilter=Me):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=De,B.map.depthTexture.magFilter=De);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();z.isPointLight!==!0&&B.updateMatrices(z,w);let nt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let st=0;st<j;st++){let St=B.getCamera(st);if(z.isPointLight){let X=B.camera,lt=B.matrix,ft=z.distance||X.far;ft!==X.far&&(X.far=ft,X.updateProjectionMatrix()),xa.setFromMatrixPosition(z.matrixWorld),X.position.copy(xa),Hh.copy(X.position),Hh.add(Jx[st]),X.up.copy(Zx[st]),X.lookAt(Hh),X.updateMatrixWorld(),lt.makeTranslation(-xa.x,-xa.y,-xa.z),Sf.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Sf,X.coordinateSystem,X.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,st),r.clear();else{st===0&&(r.setRenderTarget(B.map),r.clear());let X=B.getViewport(st);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),E.viewport(a)}i=B.getFrustum(st),y(v,w,St,z,nt,this.type)}B.isPointLightShadow!==!0&&this.type===dr&&b(B,w),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(S,T,I)};function b(M,v){let w=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new hi(n.x,n.y,{format:mn,type:Xe}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(v,null,w,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(v,null,w,f,x,null)}function _(M,v,w,S){let T=null,I=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)T=I;else if(T=w.isPointLight===!0?c:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let E=T.uuid,C=v.uuid,L=l[E];L===void 0&&(L={},l[E]=L);let N=L[C];N===void 0&&(N=T.clone(),L[C]=N,v.addEventListener("dispose",A)),T=N}if(T.visible=v.visible,T.wireframe=v.wireframe,S===dr?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:u[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let E=r.properties.get(T);E.light=w}return T}function y(M,v,w,S,T,I){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===dr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let L=t.update(M),N=M.material;if(Array.isArray(N)){let z=L.groups;for(let B=0,V=z.length;B<V;B++){let G=z[B],j=N[G.materialIndex];if(j&&j.visible){let nt=_(M,j,S,I);M.onBeforeShadow(r,M,v,w,L,nt,G),r.renderBufferDirect(w,null,L,nt,M,G),M.onAfterShadow(r,M,v,w,L,nt,G)}}}else if(N.visible){let z=_(M,N,S,I);M.onBeforeShadow(r,M,v,w,L,z,null),r.renderBufferDirect(w,null,L,z,M,null),M.onAfterShadow(r,M,v,w,L,z,null)}}let C=M.children;for(let L=0,N=C.length;L<N;L++)y(C[L],v,w,S,T,I)}function A(M){M.target.removeEventListener("dispose",A);for(let w in l){let S=l[w],T=M.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function tb(r,t){function e(){let U=!1,Y=new de,rt=null,dt=new de(0,0,0,0);return{setMask:function(_t){rt!==_t&&!U&&(r.colorMask(_t,_t,_t,_t),rt=_t)},setLocked:function(_t){U=_t},setClear:function(_t,Tt,$t,at,ae){ae===!0&&(_t*=at,Tt*=at,$t*=at),Y.set(_t,Tt,$t,at),dt.equals(Y)===!1&&(r.clearColor(_t,Tt,$t,at),dt.copy(Y))},reset:function(){U=!1,rt=null,dt.set(-1,0,0,0)}}}function i(){let U=!1,Y=!1,rt=null,dt=null,_t=null;return{setReversed:function(Tt){if(Y!==Tt){let $t=t.get("EXT_clip_control");Tt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),Y=Tt;let at=_t;_t=null,this.setClear(at)}},getReversed:function(){return Y},setTest:function(Tt){Tt?vt(r.DEPTH_TEST):Ot(r.DEPTH_TEST)},setMask:function(Tt){rt!==Tt&&!U&&(r.depthMask(Tt),rt=Tt)},setFunc:function(Tt){if(Y&&(Tt=Xd[Tt]),dt!==Tt){switch(Tt){case oo:r.depthFunc(r.NEVER);break;case co:r.depthFunc(r.ALWAYS);break;case lo:r.depthFunc(r.LESS);break;case Qs:r.depthFunc(r.LEQUAL);break;case ho:r.depthFunc(r.EQUAL);break;case uo:r.depthFunc(r.GEQUAL);break;case fo:r.depthFunc(r.GREATER);break;case po:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}dt=Tt}},setLocked:function(Tt){U=Tt},setClear:function(Tt){_t!==Tt&&(_t=Tt,Y&&(Tt=1-Tt),r.clearDepth(Tt))},reset:function(){U=!1,rt=null,dt=null,_t=null,Y=!1}}}function n(){let U=!1,Y=null,rt=null,dt=null,_t=null,Tt=null,$t=null,at=null,ae=null;return{setTest:function(kt){U||(kt?vt(r.STENCIL_TEST):Ot(r.STENCIL_TEST))},setMask:function(kt){Y!==kt&&!U&&(r.stencilMask(kt),Y=kt)},setFunc:function(kt,At,oe){(rt!==kt||dt!==At||_t!==oe)&&(r.stencilFunc(kt,At,oe),rt=kt,dt=At,_t=oe)},setOp:function(kt,At,oe){(Tt!==kt||$t!==At||at!==oe)&&(r.stencilOp(kt,At,oe),Tt=kt,$t=At,at=oe)},setLocked:function(kt){U=kt},setClear:function(kt){ae!==kt&&(r.clearStencil(kt),ae=kt)},reset:function(){U=!1,Y=null,rt=null,dt=null,_t=null,Tt=null,$t=null,at=null,ae=null}}}let s=new e,a=new i,o=new n,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,b=null,_=null,y=null,A=null,M=null,v=null,w=new Pt(0,0,0),S=0,T=!1,I=null,E=null,C=null,L=null,N=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,V=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=V>=2);let j=null,nt={},st=r.getParameter(r.SCISSOR_BOX),St=r.getParameter(r.VIEWPORT),X=new de().fromArray(st),lt=new de().fromArray(St);function ft(U,Y,rt,dt){let _t=new Uint8Array(4),Tt=r.createTexture();r.bindTexture(U,Tt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $t=0;$t<rt;$t++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(Y,0,r.RGBA,1,1,dt,0,r.RGBA,r.UNSIGNED_BYTE,_t):r.texImage2D(Y+$t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_t);return Tt}let It={};It[r.TEXTURE_2D]=ft(r.TEXTURE_2D,r.TEXTURE_2D,1),It[r.TEXTURE_CUBE_MAP]=ft(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[r.TEXTURE_2D_ARRAY]=ft(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),It[r.TEXTURE_3D]=ft(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(r.DEPTH_TEST),a.setFunc(Qs),ht(!1),Xt(lh),vt(r.CULL_FACE),et(Es);function vt(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Ot(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function ge(U,Y){return U===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===Y&&d[r.READ_FRAMEBUFFER]===Y?!1:(r.bindFramebuffer(r.FRAMEBUFFER,Y),d[r.DRAW_FRAMEBUFFER]=Y,d[r.READ_FRAMEBUFFER]=Y,!0):d[U]===Y?!1:(r.bindFramebuffer(U,Y),d[U]=Y,!0)}function zt(U){return U===r.FRAMEBUFFER&&(U=r.DRAW_FRAMEBUFFER),d[U]||null}function Zt(U,Y){let rt=p,dt=!1;if(U){rt=f.get(Y),rt===void 0&&(rt=[],f.set(Y,rt));let _t=U.textures;if(rt.length!==_t.length||rt[0]!==r.COLOR_ATTACHMENT0){for(let Tt=0,$t=_t.length;Tt<$t;Tt++)rt[Tt]=r.COLOR_ATTACHMENT0+Tt;rt.length=_t.length,dt=!0}}else rt[0]!==r.BACK&&(rt[0]=r.BACK,dt=!0);dt&&r.drawBuffers(rt)}function Qt(U){return x!==U?(r.useProgram(U),x=U,!0):!1}let Q={[Cs]:r.FUNC_ADD,[xd]:r.FUNC_SUBTRACT,[bd]:r.FUNC_REVERSE_SUBTRACT};Q[_d]=r.MIN,Q[yd]=r.MAX;let ot={[ui]:r.ZERO,[Ue]:r.ONE,[qo]:r.SRC_COLOR,[Ps]:r.SRC_ALPHA,[Ed]:r.SRC_ALPHA_SATURATE,[Td]:r.DST_COLOR,[wd]:r.DST_ALPHA,[Md]:r.ONE_MINUS_SRC_COLOR,[fn]:r.ONE_MINUS_SRC_ALPHA,[Ad]:r.ONE_MINUS_DST_COLOR,[Sd]:r.ONE_MINUS_DST_ALPHA,[Rd]:r.CONSTANT_COLOR,[Cd]:r.ONE_MINUS_CONSTANT_COLOR,[Pd]:r.CONSTANT_ALPHA,[Id]:r.ONE_MINUS_CONSTANT_ALPHA};function et(U,Y,rt,dt,_t,Tt,$t,at,ae,kt){if(U===Es){m===!0&&(Ot(r.BLEND),m=!1);return}if(m===!1&&(vt(r.BLEND),m=!0),U!==Si){if(U!==g||kt!==T){if((b!==Cs||A!==Cs)&&(r.blendEquation(r.FUNC_ADD),b=Cs,A=Cs),kt)switch(U){case fr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Rs:r.blendFunc(r.ONE,r.ONE);break;case hh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case uh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:qt("WebGLState: Invalid blending: ",U);break}else switch(U){case fr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Rs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case hh:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",U);break}_=null,y=null,M=null,v=null,w.set(0,0,0),S=0,g=U,T=kt}return}_t=_t||Y,Tt=Tt||rt,$t=$t||dt,(Y!==b||_t!==A)&&(r.blendEquationSeparate(Q[Y],Q[_t]),b=Y,A=_t),(rt!==_||dt!==y||Tt!==M||$t!==v)&&(r.blendFuncSeparate(ot[rt],ot[dt],ot[Tt],ot[$t]),_=rt,y=dt,M=Tt,v=$t),(at.equals(w)===!1||ae!==S)&&(r.blendColor(at.r,at.g,at.b,ae),w.copy(at),S=ae),g=U,T=!1}function ct(U,Y){U.side===Ae?Ot(r.CULL_FACE):vt(r.CULL_FACE);let rt=U.side===qe;Y&&(rt=!rt),ht(rt),U.blending===fr&&U.transparent===!1?et(Es):et(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let dt=U.stencilWrite;o.setTest(dt),dt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?vt(r.SAMPLE_ALPHA_TO_COVERAGE):Ot(r.SAMPLE_ALPHA_TO_COVERAGE)}function ht(U){I!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),I=U)}function Xt(U){U!==md?(vt(r.CULL_FACE),U!==E&&(U===lh?r.cullFace(r.BACK):U===gd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ot(r.CULL_FACE),E=U}function Dt(U){U!==C&&(B&&r.lineWidth(U),C=U)}function Yt(U,Y,rt){U?(vt(r.POLYGON_OFFSET_FILL),(L!==Y||N!==rt)&&(L=Y,N=rt,a.getReversed()&&(Y=-Y,rt=-rt),r.polygonOffset(Y,rt))):Ot(r.POLYGON_OFFSET_FILL)}function re(U){U?vt(r.SCISSOR_TEST):Ot(r.SCISSOR_TEST)}function fe(U){U===void 0&&(U=r.TEXTURE0+z-1),j!==U&&(r.activeTexture(U),j=U)}function k(U,Y,rt){rt===void 0&&(j===null?rt=r.TEXTURE0+z-1:rt=j);let dt=nt[rt];dt===void 0&&(dt={type:void 0,texture:void 0},nt[rt]=dt),(dt.type!==U||dt.texture!==Y)&&(j!==rt&&(r.activeTexture(rt),j=rt),r.bindTexture(U,Y||It[U]),dt.type=U,dt.texture=Y)}function Pe(){let U=nt[j];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function se(){try{r.compressedTexImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function xe(){try{r.compressedTexImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function ut(){try{r.texSubImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function Fe(){try{r.texSubImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function Gt(){try{r.compressedTexSubImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function jt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function D(){try{r.texStorage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function R(){try{r.texStorage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function H(){try{r.texImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function it(){try{r.texImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function tt(U){return u[U]!==void 0?u[U]:r.getParameter(U)}function pt(U,Y){u[U]!==Y&&(r.pixelStorei(U,Y),u[U]=Y)}function xt(U){X.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function J(U){lt.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),lt.copy(U))}function Z(U,Y){let rt=l.get(Y);rt===void 0&&(rt=new WeakMap,l.set(Y,rt));let dt=rt.get(U);dt===void 0&&(dt=r.getUniformBlockIndex(Y,U.name),r.uniformBlockBinding(Y,dt,dt),rt.set(U,dt))}function bt(U,Y,rt){let _t=l.get(Y).get(U);c[_t]!==rt&&(r.bindBufferBase(r.UNIFORM_BUFFER,_t,rt),c[_t]=rt)}function Lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,nt={},d={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,b=null,_=null,y=null,A=null,M=null,v=null,w=new Pt(0,0,0),S=0,T=!1,I=null,E=null,C=null,L=null,N=null,X.set(0,0,r.canvas.width,r.canvas.height),lt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:vt,disable:Ot,bindFramebuffer:ge,getBoundFramebuffer:zt,drawBuffers:Zt,useProgram:Qt,setBlending:et,setMaterial:ct,setFlipSided:ht,setCullFace:Xt,setLineWidth:Dt,setPolygonOffset:Yt,setScissorTest:re,activeTexture:fe,bindTexture:k,unbindTexture:Pe,compressedTexImage2D:se,compressedTexImage3D:xe,texImage2D:H,texImage3D:it,pixelStorei:pt,getParameter:tt,updateUBOMapping:Z,uniformBlockBinding:bt,texStorage2D:D,texStorage3D:R,texSubImage2D:ut,texSubImage3D:Fe,compressedTexSubImage2D:Gt,compressedTexSubImage3D:jt,scissor:xt,viewport:J,reset:Lt}}function eb(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return m?new OffscreenCanvas(D,R):Hr("canvas")}function b(D,R,H){let it=1,tt=jt(D);if((tt.width>H||tt.height>H)&&(it=H/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let pt=Math.floor(it*tt.width),xt=Math.floor(it*tt.height);d===void 0&&(d=g(pt,xt));let J=R?g(pt,xt):d;return J.width=pt,J.height=xt,J.getContext("2d").drawImage(D,0,0,pt,xt),Vt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+pt+"x"+xt+")."),J}else return"data"in D&&Vt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function _(D){return D.type===oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function y(D){r.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(D,R,H,it,tt,pt=!1){if(D!==null){if(r[D]!==void 0)return r[D];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xt;it&&(xt=t.get("EXT_texture_norm16"),xt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=R;if(R===r.RED&&(H===r.FLOAT&&(J=r.R32F),H===r.HALF_FLOAT&&(J=r.R16F),H===r.UNSIGNED_BYTE&&(J=r.R8),H===r.UNSIGNED_SHORT&&xt&&(J=xt.R16_EXT),H===r.SHORT&&xt&&(J=xt.R16_SNORM_EXT)),R===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(J=r.R8UI),H===r.UNSIGNED_SHORT&&(J=r.R16UI),H===r.UNSIGNED_INT&&(J=r.R32UI),H===r.BYTE&&(J=r.R8I),H===r.SHORT&&(J=r.R16I),H===r.INT&&(J=r.R32I)),R===r.RG&&(H===r.FLOAT&&(J=r.RG32F),H===r.HALF_FLOAT&&(J=r.RG16F),H===r.UNSIGNED_BYTE&&(J=r.RG8),H===r.UNSIGNED_SHORT&&xt&&(J=xt.RG16_EXT),H===r.SHORT&&xt&&(J=xt.RG16_SNORM_EXT)),R===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(J=r.RG8UI),H===r.UNSIGNED_SHORT&&(J=r.RG16UI),H===r.UNSIGNED_INT&&(J=r.RG32UI),H===r.BYTE&&(J=r.RG8I),H===r.SHORT&&(J=r.RG16I),H===r.INT&&(J=r.RG32I)),R===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(J=r.RGB8UI),H===r.UNSIGNED_SHORT&&(J=r.RGB16UI),H===r.UNSIGNED_INT&&(J=r.RGB32UI),H===r.BYTE&&(J=r.RGB8I),H===r.SHORT&&(J=r.RGB16I),H===r.INT&&(J=r.RGB32I)),R===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),H===r.UNSIGNED_INT&&(J=r.RGBA32UI),H===r.BYTE&&(J=r.RGBA8I),H===r.SHORT&&(J=r.RGBA16I),H===r.INT&&(J=r.RGBA32I)),R===r.RGB&&(H===r.UNSIGNED_SHORT&&xt&&(J=xt.RGB16_EXT),H===r.SHORT&&xt&&(J=xt.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),R===r.RGBA){let Z=pt?Vr:me.getTransfer(tt);H===r.FLOAT&&(J=r.RGBA32F),H===r.HALF_FLOAT&&(J=r.RGBA16F),H===r.UNSIGNED_BYTE&&(J=Z===we?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&xt&&(J=xt.RGBA16_EXT),H===r.SHORT&&xt&&(J=xt.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(D,R){let H;return D?R===null||R===Ni||R===Ls?H=r.DEPTH24_STENCIL8:R===oi?H=r.DEPTH32F_STENCIL8:R===pr&&(H=r.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ni||R===Ls?H=r.DEPTH_COMPONENT24:R===oi?H=r.DEPTH_COMPONENT32F:R===pr&&(H=r.DEPTH_COMPONENT16),H}function w(D,R){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==De&&D.minFilter!==Me?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function S(D){let R=new WeakRef(D);i.get(D).__ref=R,p.add(R),x.register(D,R,R)}function T(D){let R=i.get(D).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function I(D){C(D.target)}function E(D){L(D.target)}function C(D){D.removeEventListener("dispose",I),T(D),z(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function L(D){D.removeEventListener("dispose",E),T(D),V(D)}function N(){for(let D of p){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):C(R))}p.clear(),u.clear()}function z(D){let R=i.get(D);if(R.__webglInit===void 0)return;let H=D.source,it=f.get(H);if(it){let tt=it[R.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&B(D),Object.keys(it).length===0&&f.delete(H)}i.remove(D)}function B(D){let R=i.get(D);r.deleteTexture(R.__webglTexture);let H=D.source,it=f.get(H);delete it[R.__cacheKey],a.memory.textures--}function V(D){let R=i.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let H=D.depthTexture;if(H&&H.renderTarget===D&&C(H),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let pt=0;pt<R.__webglFramebuffer[tt].length;pt++)r.deleteFramebuffer(R.__webglFramebuffer[tt][pt]);else r.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)r.deleteFramebuffer(R.__webglFramebuffer[tt]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let it=D.textures;for(let tt=0,pt=it.length;tt<pt;tt++){let xt=i.get(it[tt]);xt.__webglTexture&&(r.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(it[tt])}i.remove(D)}let G=0;function j(){G=0}function nt(){return G}function st(D){G=D}function St(){let D=G;return D>=n.maxTextures&&Vt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,D}function X(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function lt(D,R){let H=i.get(D);if(D.isVideoTexture&&Fe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&H.__version!==D.version){let it=D.image;if(it===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{et(H,D,R);return}}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+R)}function ft(D,R){let H=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){et(H,D,R);return}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+R)}function It(D,R){let H=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){et(H,D,R);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+R)}function vt(D,R){let H=i.get(D);if(D.version>0&&H.__version!==D.version){ct(H,D,R);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+R)}let Ot={[an]:r.REPEAT,[Ti]:r.CLAMP_TO_EDGE,[mo]:r.MIRRORED_REPEAT},ge={[De]:r.NEAREST,[Xo]:r.NEAREST_MIPMAP_NEAREST,[yh]:r.NEAREST_MIPMAP_LINEAR,[Me]:r.LINEAR,[Fd]:r.LINEAR_MIPMAP_NEAREST,[Fi]:r.LINEAR_MIPMAP_LINEAR},zt={[Od]:r.NEVER,[Ph]:r.ALWAYS,[zd]:r.LESS,[Rh]:r.LEQUAL,[Bd]:r.EQUAL,[Ch]:r.GEQUAL,[Gd]:r.GREATER,[Vd]:r.NOTEQUAL};function Zt(D,R){let H=R.magFilter,it=R.minFilter;if(R.type===oi&&R.format!==on&&R.format!==pn&&t.has("OES_texture_float_linear")===!1&&((H!==De||it!==De&&it!==Xo)&&zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=De,it=it!==De&&it!==Me&&R.mipmaps.length>0?Xo:De),r.texParameteri(D,r.TEXTURE_WRAP_S,Ot[R.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,Ot[R.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,Ot[R.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,ge[H]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,ge[it]),R.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,zt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===De||R.minFilter!==yh&&R.minFilter!==Fi||R.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(D,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,n.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Qt(D,R){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",I),S(R));let it=R.source,tt=f.get(it);tt===void 0&&(tt={},f.set(it,tt));let pt=X(R);if(pt!==D.__cacheKey){tt[pt]===void 0&&(tt[pt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[pt].usedTimes++;let xt=tt[D.__cacheKey];xt!==void 0&&(tt[D.__cacheKey].usedTimes--,xt.usedTimes===0&&B(R)),D.__cacheKey=pt,D.__webglTexture=tt[pt].texture}return H}function Q(D,R,H){return Math.floor(Math.floor(D/H)/R)}function ot(D,R,H,it){let pt=D.updateRanges;if(pt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,H,it,R.data);else{pt.sort((Lt,U)=>Lt.start-U.start);let xt=0;for(let Lt=1;Lt<pt.length;Lt++){let U=pt[xt],Y=pt[Lt],rt=U.start+U.count,dt=Q(Y.start,R.width,4),_t=Q(U.start,R.width,4);Y.start<=rt+1&&dt===_t&&Q(Y.start+Y.count-1,R.width,4)===dt?U.count=Math.max(U.count,Y.start+Y.count-U.start):(++xt,pt[xt]=Y)}pt.length=xt+1;let J=e.getParameter(r.UNPACK_ROW_LENGTH),Z=e.getParameter(r.UNPACK_SKIP_PIXELS),bt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,R.width);for(let Lt=0,U=pt.length;Lt<U;Lt++){let Y=pt[Lt],rt=Math.floor(Y.start/4),dt=Math.ceil(Y.count/4),_t=rt%R.width,Tt=Math.floor(rt/R.width),$t=dt,at=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(r.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(r.TEXTURE_2D,0,_t,Tt,$t,at,H,it,R.data)}D.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,J),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(r.UNPACK_SKIP_ROWS,bt)}}function et(D,R,H){let it=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(it=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(it=r.TEXTURE_3D);let tt=Qt(D,R),pt=R.source;e.bindTexture(it,D.__webglTexture,r.TEXTURE0+H);let xt=i.get(pt);if(pt.version!==xt.__version||tt===!0){if(e.activeTexture(r.TEXTURE0+H),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let at=me.getPrimaries(me.workingColorSpace),ae=R.colorSpace===Vi?null:me.getPrimaries(R.colorSpace),kt=R.colorSpace===Vi||at===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment);let Z=b(R.image,!1,n.maxTextureSize);Z=Gt(R,Z);let bt=s.convert(R.format,R.colorSpace),Lt=s.convert(R.type),U=M(R.internalFormat,bt,Lt,R.normalized,R.colorSpace,R.isVideoTexture);Zt(it,R);let Y,rt=R.mipmaps,dt=R.isVideoTexture!==!0,_t=xt.__version===void 0||tt===!0,Tt=pt.dataReady,$t=w(R,Z);if(R.isDepthTexture)U=v(R.format===pn,R.type),_t&&(dt?e.texStorage2D(r.TEXTURE_2D,1,U,Z.width,Z.height):e.texImage2D(r.TEXTURE_2D,0,U,Z.width,Z.height,0,bt,Lt,null));else if(R.isDataTexture)if(rt.length>0){dt&&_t&&e.texStorage2D(r.TEXTURE_2D,$t,U,rt[0].width,rt[0].height);for(let at=0,ae=rt.length;at<ae;at++)Y=rt[at],dt?Tt&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,Y.width,Y.height,bt,Lt,Y.data):e.texImage2D(r.TEXTURE_2D,at,U,Y.width,Y.height,0,bt,Lt,Y.data);R.generateMipmaps=!1}else dt?(_t&&e.texStorage2D(r.TEXTURE_2D,$t,U,Z.width,Z.height),Tt&&ot(R,Z,bt,Lt)):e.texImage2D(r.TEXTURE_2D,0,U,Z.width,Z.height,0,bt,Lt,Z.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){dt&&_t&&e.texStorage3D(r.TEXTURE_2D_ARRAY,$t,U,rt[0].width,rt[0].height,Z.depth);for(let at=0,ae=rt.length;at<ae;at++)if(Y=rt[at],R.format!==Ri)if(bt!==null)if(dt){if(Tt)if(R.layerUpdates.size>0){let kt=Uh(Y.width,Y.height,R.format,R.type);for(let At of R.layerUpdates){let oe=Y.data.subarray(At*kt/Y.data.BYTES_PER_ELEMENT,(At+1)*kt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,At,Y.width,Y.height,1,bt,oe)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,Z.depth,bt,Y.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,at,U,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Tt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,Z.depth,bt,Lt,Y.data):e.texImage3D(r.TEXTURE_2D_ARRAY,at,U,Y.width,Y.height,Z.depth,0,bt,Lt,Y.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{dt&&_t&&e.texStorage2D(r.TEXTURE_2D,$t,U,rt[0].width,rt[0].height);for(let at=0,ae=rt.length;at<ae;at++)Y=rt[at],R.format!==Ri?bt!==null?dt?Tt&&e.compressedTexSubImage2D(r.TEXTURE_2D,at,0,0,Y.width,Y.height,bt,Y.data):e.compressedTexImage2D(r.TEXTURE_2D,at,U,Y.width,Y.height,0,Y.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Tt&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,Y.width,Y.height,bt,Lt,Y.data):e.texImage2D(r.TEXTURE_2D,at,U,Y.width,Y.height,0,bt,Lt,Y.data)}else if(R.isDataArrayTexture)if(dt){if(_t&&e.texStorage3D(r.TEXTURE_2D_ARRAY,$t,U,Z.width,Z.height,Z.depth),Tt)if(R.layerUpdates.size>0){let at=Uh(Z.width,Z.height,R.format,R.type);for(let ae of R.layerUpdates){let kt=Z.data.subarray(ae*at/Z.data.BYTES_PER_ELEMENT,(ae+1)*at/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ae,Z.width,Z.height,1,bt,Lt,kt)}R.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,bt,Lt,Z.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,U,Z.width,Z.height,Z.depth,0,bt,Lt,Z.data);else if(R.isData3DTexture)dt?(_t&&e.texStorage3D(r.TEXTURE_3D,$t,U,Z.width,Z.height,Z.depth),Tt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,bt,Lt,Z.data)):e.texImage3D(r.TEXTURE_3D,0,U,Z.width,Z.height,Z.depth,0,bt,Lt,Z.data);else if(R.isFramebufferTexture){if(_t)if(dt)e.texStorage2D(r.TEXTURE_2D,$t,U,Z.width,Z.height);else{let at=Z.width,ae=Z.height;for(let kt=0;kt<$t;kt++)e.texImage2D(r.TEXTURE_2D,kt,U,at,ae,0,bt,Lt,null),at>>=1,ae>>=1}}else if(R.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let at=r.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==at){at.appendChild(Z),u.add(R),at.onpaint=oe=>{let je=oe.changedElements;for(let Wi of u)je.includes(Wi.image)&&(Wi.needsUpdate=!0)},at.requestPaint();return}let ae;try{ae=at.getElementImageDefaultSize(Z)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;at.requestPaint();return}let kt=Math.ceil(ae.width),At=Math.ceil(ae.height);if(kt===0||At===0)return;(_t||D.__width!==kt||D.__height!==At)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,kt,At,0,r.RGBA,r.UNSIGNED_BYTE,null),D.__width=kt,D.__height=At),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Z,{width:kt,height:At}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(rt.length>0){if(dt&&_t){let at=jt(rt[0]);e.texStorage2D(r.TEXTURE_2D,$t,U,at.width,at.height)}for(let at=0,ae=rt.length;at<ae;at++)Y=rt[at],dt?Tt&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,bt,Lt,Y):e.texImage2D(r.TEXTURE_2D,at,U,bt,Lt,Y);R.generateMipmaps=!1}else if(dt){if(_t){let at=jt(Z);e.texStorage2D(r.TEXTURE_2D,$t,U,at.width,at.height)}Tt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,bt,Lt,Z)}else e.texImage2D(r.TEXTURE_2D,0,U,bt,Lt,Z);_(R)&&R.mipmapsAutoUpdate===!0&&y(it),xt.__version=pt.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ct(D,R,H){if(R.image.length!==6)return;let it=Qt(D,R),tt=R.source;e.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+H);let pt=i.get(tt);if(tt.version!==pt.__version||it===!0){e.activeTexture(r.TEXTURE0+H);let xt=me.getPrimaries(me.workingColorSpace),J=R.colorSpace===Vi?null:me.getPrimaries(R.colorSpace),Z=R.colorSpace===Vi||xt===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let bt=R.isCompressedTexture||R.image[0].isCompressedTexture,Lt=R.image[0]&&R.image[0].isDataTexture,U=[];for(let At=0;At<6;At++)!bt&&!Lt?U[At]=b(R.image[At],!0,n.maxCubemapSize):U[At]=Lt?R.image[At].image:R.image[At],U[At]=Gt(R,U[At]);let Y=U[0],rt=s.convert(R.format,R.colorSpace),dt=s.convert(R.type),_t=M(R.internalFormat,rt,dt,R.normalized,R.colorSpace),Tt=R.isVideoTexture!==!0,$t=pt.__version===void 0||it===!0,at=tt.dataReady,ae=w(R,Y);Zt(r.TEXTURE_CUBE_MAP,R);let kt;if(R.isDepthTexture){if(_t=v(R.format===pn,R.type),$t)if(Tt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,_t,Y.width,Y.height);else for(let At=0;At<6;At++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,Y.width,Y.height,0,rt,dt,null)}else if(bt){Tt&&$t&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ae,_t,Y.width,Y.height);for(let At=0;At<6;At++){kt=U[At].mipmaps;for(let oe=0;oe<kt.length;oe++){let je=kt[oe];R.format!==Ri?rt!==null?Tt?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe,0,0,je.width,je.height,rt,je.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe,_t,je.width,je.height,0,je.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe,0,0,je.width,je.height,rt,dt,je.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe,_t,je.width,je.height,0,rt,dt,je.data)}}}else{if(kt=R.mipmaps,Tt&&$t){kt.length>0&&ae++;let At=jt(U[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ae,_t,At.width,At.height)}for(let At=0;At<6;At++)if(Lt){Tt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,U[At].width,U[At].height,rt,dt,U[At].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,U[At].width,U[At].height,0,rt,dt,U[At].data);for(let oe=0;oe<kt.length;oe++){let Wi=kt[oe].image[At].image;Tt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe+1,0,0,Wi.width,Wi.height,rt,dt,Wi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe+1,_t,Wi.width,Wi.height,0,rt,dt,Wi.data)}}else{Tt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,rt,dt,U[At]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,rt,dt,U[At]);for(let oe=0;oe<kt.length;oe++){let je=kt[oe];Tt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe+1,0,0,rt,dt,je.image[At]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe+1,_t,rt,dt,je.image[At])}}}_(R)&&R.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),pt.__version=tt.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ht(D,R,H,it,tt,pt){let xt=s.convert(H.format,H.colorSpace),J=s.convert(H.type),Z=M(H.internalFormat,xt,J,H.normalized,H.colorSpace),bt=i.get(R),Lt=i.get(H);if(Lt.__renderTarget=R,!bt.__hasExternalTextures){let U=Math.max(1,R.width>>pt),Y=Math.max(1,R.height>>pt);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,pt,Z,U,Y,R.depth,0,xt,J,null):e.texImage2D(tt,pt,Z,U,Y,0,xt,J,null)}e.bindFramebuffer(r.FRAMEBUFFER,D),ut(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,it,tt,Lt.__webglTexture,0,xe(R)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,it,tt,Lt.__webglTexture,pt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Xt(D,R,H){if(r.bindRenderbuffer(r.RENDERBUFFER,D),R.depthBuffer){let it=R.depthTexture,tt=it&&it.isDepthTexture?it.type:null,pt=v(R.stencilBuffer,tt),xt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ut(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,xe(R),pt,R.width,R.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,xe(R),pt,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,pt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xt,r.RENDERBUFFER,D)}else{let it=R.textures;for(let tt=0;tt<it.length;tt++){let pt=it[tt],xt=s.convert(pt.format,pt.colorSpace),J=s.convert(pt.type),Z=M(pt.internalFormat,xt,J,pt.normalized,pt.colorSpace);ut(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,xe(R),Z,R.width,R.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,xe(R),Z,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Z,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Dt(D,R,H){let it=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(R.depthTexture);tt.__renderTarget=R;let pt=it?R.depthTexture.image[0]:R.depthTexture.image;(!tt.__webglTexture||pt.width!==R.width||pt.height!==R.height)&&(pt.width=R.width,pt.height=R.height,R.depthTexture.needsUpdate=!0),it?vt(R.depthTexture,0):lt(R.depthTexture,0);let xt=tt.__webglTexture,J=xe(R),Z=it?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,bt=R.depthTexture.format===pn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(R.depthTexture.format===on)ut(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,bt,Z,xt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,bt,Z,xt,0);else if(R.depthTexture.format===pn)ut(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,bt,Z,xt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,bt,Z,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(D){let R=i.get(D),H=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let it=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),it){let tt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),R.__depthDisposeCallback=tt}R.__boundDepthTexture=it}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)Dt(R.__webglFramebuffer[it],D,it);else D.texture.mipmaps.length>0?Dt(R.__webglFramebuffer[0],D,0):Dt(R.__webglFramebuffer,D,0);else if(H){R.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[it]),R.__webglDepthbuffer[it]===void 0)R.__webglDepthbuffer[it]=r.createRenderbuffer(),Xt(R.__webglDepthbuffer[it],D,!1);else{let tt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer[it];r.bindRenderbuffer(r.RENDERBUFFER,pt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,pt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),Xt(R.__webglDepthbuffer,D,!1);else{let tt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,pt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,pt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function re(D,R,H){let it=i.get(D);R!==void 0&&ht(it.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Yt(D)}function fe(D){let R=D.texture,H=i.get(D),it=i.get(R);D.addEventListener("dispose",E),S(D);let tt=D.textures,pt=D.isWebGLCubeRenderTarget===!0,xt=tt.length>1;if(xt||(it.__webglTexture===void 0&&(it.__webglTexture=r.createTexture()),it.__version=R.version,a.memory.textures++),pt){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(R.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let Z=0;Z<R.mipmaps.length;Z++)H.__webglFramebuffer[J][Z]=r.createFramebuffer()}else H.__webglFramebuffer[J]=r.createFramebuffer()}else{if(R.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<R.mipmaps.length;J++)H.__webglFramebuffer[J]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(xt)for(let J=0,Z=tt.length;J<Z;J++){let bt=i.get(tt[J]);bt.__webglTexture===void 0&&(bt.__webglTexture=r.createTexture(),a.memory.textures++)}if(D.samples>0&&ut(D)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let Z=tt[J];H.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let bt=s.convert(Z.format,Z.colorSpace),Lt=s.convert(Z.type),U=M(Z.internalFormat,bt,Lt,Z.normalized,Z.colorSpace,D.isXRRenderTarget===!0),Y=xe(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,U,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,H.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Xt(H.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pt){e.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture),Zt(r.TEXTURE_CUBE_MAP,R);for(let J=0;J<6;J++)if(R.mipmaps.length>0)for(let Z=0;Z<R.mipmaps.length;Z++)ht(H.__webglFramebuffer[J][Z],D,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else ht(H.__webglFramebuffer[J],D,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);_(R)?y(r.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let J=0,Z=tt.length;J<Z;J++){let bt=tt[J],Lt=i.get(bt),U=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(U=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(U,Lt.__webglTexture),Zt(U,bt),ht(H.__webglFramebuffer,D,bt,r.COLOR_ATTACHMENT0+J,U,0),_(bt)&&y(U)}e.unbindTexture()}else{let J=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(J=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),Zt(J,R),R.mipmaps.length>0)for(let Z=0;Z<R.mipmaps.length;Z++)ht(H.__webglFramebuffer[Z],D,R,r.COLOR_ATTACHMENT0,J,Z);else ht(H.__webglFramebuffer,D,R,r.COLOR_ATTACHMENT0,J,0);_(R)?y(J):R.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Yt(D)}function k(D){let R=D.textures;for(let H=0,it=R.length;H<it;H++){let tt=R[H];if(_(tt)&&tt.mipmapsAutoUpdate===!0){let pt=A(D),xt=i.get(tt).__webglTexture;e.bindTexture(pt,xt),y(pt),e.unbindTexture()}}}let Pe=[];function se(D){if(D.samples>0){if(ut(D)===!1){let R=D.textures,H=D.width,it=D.height,tt=r.COLOR_BUFFER_BIT,pt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xt=i.get(D),J=R.length>1;if(J)for(let bt=0;bt<R.length;bt++)e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let bt=0;bt<R.length;bt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xt.__webglColorRenderbuffer[bt]);let Lt=i.get(R[bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Lt,0)}r.blitFramebuffer(0,0,H,it,0,0,H,it,tt,r.NEAREST),c===!0&&(Pe.length=0,Pe.push(r.COLOR_ATTACHMENT0+bt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Pe.push(pt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let bt=0;bt<R.length;bt++){e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,xt.__webglColorRenderbuffer[bt]);let Lt=i.get(R[bt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,Lt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let R=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function xe(D){return Math.min(n.maxSamples,D.samples)}function ut(D){let R=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Fe(D){let R=a.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function Gt(D,R){let H=D.colorSpace,it=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==Ji&&H!==Vi&&(me.getTransfer(H)===we?(it!==Ri||tt!==Ei)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",H)),R}function jt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=St,this.resetTextureUnits=j,this.getTextureUnits=nt,this.setTextureUnits=st,this.setTexture2D=lt,this.setTexture2DArray=ft,this.setTexture3D=It,this.setTextureCube=vt,this.rebindTextures=re,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=ut,this.dispose=N}function ib(r,t){function e(i,n=Vi){let s,a=me.getTransfer(n);if(i===Ei)return r.UNSIGNED_BYTE;if(i===$o)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ko)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Sh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Th)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mh)return r.BYTE;if(i===wh)return r.SHORT;if(i===pr)return r.UNSIGNED_SHORT;if(i===jo)return r.INT;if(i===Ni)return r.UNSIGNED_INT;if(i===oi)return r.FLOAT;if(i===Xe)return r.HALF_FLOAT;if(i===Ah)return r.ALPHA;if(i===Eh)return r.RGB;if(i===Ri)return r.RGBA;if(i===on)return r.DEPTH_COMPONENT;if(i===pn)return r.DEPTH_STENCIL;if(i===Yo)return r.RED;if(i===Jo)return r.RED_INTEGER;if(i===mn)return r.RG;if(i===Zo)return r.RG_INTEGER;if(i===Qo)return r.RGBA_INTEGER;if(i===ua||i===da||i===fa||i===pa)if(a===we)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tc||i===ec||i===ic||i===nc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ec)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ic)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sc||i===rc||i===ac||i===oc||i===cc||i===ma||i===lc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sc||i===rc)return a===we?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ac)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===oc)return s.COMPRESSED_R11_EAC;if(i===cc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ma)return s.COMPRESSED_RG11_EAC;if(i===lc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===vc||i===xc||i===bc||i===_c||i===yc||i===Mc||i===wc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_c)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wc)return a===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sc||i===Tc||i===Ac)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Sc)return a===we?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ac)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ec||i===Rc||i===ga||i===Cc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ec)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Rc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ga)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ye({vertexShader:nb,fragmentShader:sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ct(new Qe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends cn{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Jh,g={},b=e.getContextAttributes(),_=null,y=null,A=[],M=[],v=new mt,w=null,S=null,T=new Ze;T.viewport=new de;let I=new Ze;I.viewport=new de;let E=[T,I],C=new Ho,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let lt=A[X];return lt===void 0&&(lt=new ir,A[X]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(X){let lt=A[X];return lt===void 0&&(lt=new ir,A[X]=lt),lt.getGripSpace()},this.getHand=function(X){let lt=A[X];return lt===void 0&&(lt=new ir,A[X]=lt),lt.getHandSpace()};function z(X){let lt=M.indexOf(X.inputSource);if(lt===-1)return;let ft=A[lt];ft!==void 0&&(ft.update(X.inputSource,X.frame,l||a),ft.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",V);for(let X=0;X<A.length;X++){let lt=M[X];lt!==null&&(M[X]=null,A[X].disconnect(lt))}L=null,N=null,m.reset();for(let X in g)delete g[X];if(t.setRenderTarget(_),f=null,d=null,u=null,n=null,y=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),S!==null){let X=S.camera;X.fov=S.fov,X.zoom=S.zoom,X.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",B),n.addEventListener("inputsourceschange",V),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,It=null,vt=null;b.depth&&(vt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=b.stencil?pn:on,It=b.stencil?Ls:Ni);let Ot={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ot),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new hi(d.textureWidth,d.textureHeight,{format:Ri,type:Ei,depthTexture:new en(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,ft),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hi(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),St.setContext(n),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(X){for(let lt=0;lt<X.removed.length;lt++){let ft=X.removed[lt],It=M.indexOf(ft);It>=0&&(M[It]=null,A[It].disconnect(ft))}for(let lt=0;lt<X.added.length;lt++){let ft=X.added[lt],It=M.indexOf(ft);if(It===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=M.length){M.push(ft),It=Ot;break}else if(M[Ot]===null){M[Ot]=ft,It=Ot;break}if(It===-1)break}let vt=A[It];vt&&vt.connect(ft)}}function G(X,lt){lt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(lt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let lt=X.near,ft=X.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),C.near=I.near=T.near=lt,C.far=I.far=T.far=ft,(L!==C.near||N!==C.far)&&(n.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,N=C.far),C.layers.mask=X.layers.mask|6,T.layers.mask=C.layers.mask&-5,I.layers.mask=C.layers.mask&-3;let It=X.parent,vt=C.cameras;G(C,It);for(let Ot=0;Ot<vt.length;Ot++)G(vt[Ot],It);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),S===null&&X.isPerspectiveCamera&&(S={camera:X,fov:X.fov,zoom:X.zoom}),j(X,C,It)};function j(X,lt,ft){ft===null?X.matrix.copy(lt.matrixWorld):(X.matrix.copy(ft.matrixWorld),X.matrix.invert(),X.matrix.multiply(lt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(lt.projectionMatrix),X.projectionMatrixInverse.copy(lt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=qr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(X){return g[X]};let nt=null;function st(X,lt){if(h=lt.getViewerPose(l||a),p=lt,h!==null){let ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let It=!1;ft.length!==C.cameras.length&&(C.cameras.length=0,It=!0);for(let zt=0;zt<ft.length;zt++){let Zt=ft[zt],Qt=null;if(f!==null)Qt=f.getViewport(Zt);else{let ot=u.getViewSubImage(d,Zt);Qt=ot.viewport,zt===0&&(t.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(y))}let Q=E[zt];Q===void 0&&(Q=new Ze,Q.layers.enable(zt),Q.viewport=new de,E[zt]=Q),Q.matrix.fromArray(Zt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Zt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),zt===0&&(C.matrix.copy(Q.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),It===!0&&C.cameras.push(Q)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let zt=u.getDepthInformation(ft[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,n.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let zt=0;zt<ft.length;zt++){let Zt=ft[zt].camera;if(Zt){let Qt=g[Zt];Qt||(Qt=new Yr,g[Zt]=Qt);let Q=u.getCameraImage(Zt);Qt.sourceTexture=Q}}}}for(let ft=0;ft<A.length;ft++){let It=M[ft],vt=A[ft];It!==null&&vt!==void 0&&vt.update(It,lt,l||a)}nt&&nt(X,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),p=null}let St=new Tf;St.setAnimationLoop(st),this.setAnimationLoop=function(X){nt=X},this.dispose=function(){}}},rb=new Kt,Nf=new ee;Nf.set(-1,0,0,0,1,0,0,0,1);function ab(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Dh(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,b,_,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,b,_):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===qe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===qe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),_=b.envMap,y=b.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(rb.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,b,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function ob(r,t,e,i){let n={},s={};function a(b,_){let y=_.program;i.uniformBlockBinding(b,y,n[b.id])}function o(b,_){let y=n[b.id];y===void 0&&(p(b),y=c(b),n[b.id]=y,b.addEventListener("dispose",m));let A=_.program;i.updateUBOMapping(b,A);let M=t.render.frame;s[b.id]!==M&&(l(b),s[b.id]=M)}function c(b){let _=r.createBuffer(),y=b.__size,A=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,y,A),r.bindBuffer(r.UNIFORM_BUFFER,null),_}function l(b){let _=n[b.id],y=b.uniforms,A=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let M=0,v=y.length;M<v;M++){let w=y[M];if(Array.isArray(w))for(let S=0,T=w.length;S<T;S++)h(w[S],M,S,A);else h(w,M,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(b,_,y,A){if(d(b,_,y,A)===!0){let M=b.__offset,v=b.value;if(Array.isArray(v)){let w=0;for(let S=0;S<v.length;S++){let T=v[S],I=x(T,!0);u(T,b.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,b.__data)}}function u(b,_,y){typeof b=="number"||typeof b=="boolean"?_[y]=b:b.isMatrix3?(_[y]=b.elements[0],_[y+1]=b.elements[1],_[y+2]=b.elements[2],_[y+3]=0,_[y+4]=b.elements[3],_[y+5]=b.elements[4],_[y+6]=b.elements[5],_[y+7]=0,_[y+8]=b.elements[6],_[y+9]=b.elements[7],_[y+10]=b.elements[8],_[y+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-y),y):b.toArray(_,y)}function d(b,_,y,A){let M=b.value,v=_+"_"+y;if(Array.isArray(M)){A[v]===void 0&&(A[v]=[]);let w=A[v],S=!1;for(let T=0;T<M.length;T++)f(M[T],w,T)===!0&&(S=!0);return S}return f(M,A,v)}function f(b,_,y){if(_[y]===void 0)return typeof b=="number"||typeof b=="boolean"?_[y]=b:ArrayBuffer.isView(b)?_[y]=b.slice():_[y]=b.clone(),!0;{let A=_[y];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return _[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function p(b){let _=b.uniforms,y=0,A=16;for(let v=0,w=_.length;v<w;v++){let S=Array.isArray(_[v])?_[v]:[_[v]];for(let T=0,I=S.length;T<I;T++){let E=S[T],C=Array.isArray(E.value)?E.value:[E.value],L=Array.isArray(_[v])||Array.isArray(E.value),N=y;for(let B=0,V=C.length;B<V;B++){let G=C[B],j=x(G,L),nt=y%A,st=nt%j.boundary,St=nt+st;y+=st,St!==0&&A-St<j.storage&&(y+=A-St),B===0&&(N=y),y+=j.storage}let z=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new z((y-N)/Float32Array.BYTES_PER_ELEMENT),E.__offset=N}}let M=y%A;return M>0&&(y+=A-M),b.__size=y,b.__cache={},this}function x(b,_){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(b){let _=b.target;_.removeEventListener("dispose",m),r.deleteBuffer(n[_.id]),delete n[_.id],delete s[_.id]}function g(){for(let b in n)r.deleteBuffer(n[b]);n={},s={}}return{bind:a,update:o,dispose:g}}var cb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gn=null;function lb(){return gn===null&&(gn=new Qi(cb,16,16,mn,Xe),gn.name="DFG_LUT",gn.minFilter=Me,gn.magFilter=Me,gn.wrapS=Ti,gn.wrapT=Ti,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}var kc=class{constructor(t={}){let{canvas:e=Hd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ei}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Qo,Zo,Jo]),g=new Set([Ei,Ni,pr,Ls,$o,Ko]),b=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,v=[],w=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,E=null,C=null,L=null,N=null;this._outputColorSpace=Ne;let z=0,B=0,V=null,G=-1,j=null,nt=new de,st=new de,St=null,X=new Pt(0),lt=0,ft=e.width,It=e.height,vt=1,Ot=null,ge=null,zt=new de(0,0,ft,It),Zt=new de(0,0,ft,It),Qt=!1,Q=new un,ot=new _o,et=!1,ct=!1,ht=new Kt,Xt=new F,Dt=new de,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function fe(){return V===null?vt:1}let k=i;function Pe(P,O){return e.getContext(P,O)}let se,xe,ut,Fe,Gt,jt,D,R,H,it,tt,pt,xt,J,Z,bt,Lt,U,Y,rt,dt,_t,Tt;try{let P={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",At,!1),k===null){let O="webgl2";if(k=Pe(O,P),k===null)throw Pe(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(P){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),qt("WebGLRenderer: "+P.message),P}function $t(){se=new _v(k),se.init(),dt=new ib(k,se),xe=new lv(k,se,t,dt),ut=new tb(k,se),xe.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),C=k.createFramebuffer(),L=k.createFramebuffer(),N=k.createFramebuffer(),Fe=new wv(k),Gt=new Bx,jt=new eb(k,se,ut,Gt,xe,dt,Fe),D=new bv(T),R=new Mm(k),_t=new ov(k,R),H=new yv(k,R,Fe,_t),it=new Tv(k,H,R,_t,Fe),U=new Sv(k,xe,jt),Z=new hv(Gt),tt=new zx(T,D,se,xe,_t,Z),pt=new ab(T,Gt),xt=new Vx,J=new $x(se),Lt=new av(T,D,ut,it,p,c),bt=new Qx(T,it,xe),Tt=new ob(k,Fe,xe,ut),Y=new cv(k,se,Fe),rt=new Mv(k,se,Fe),Fe.programs=tt.programs,T.capabilities=xe,T.extensions=se,T.properties=Gt,T.renderLists=xt,T.shadowMap=bt,T.state=ut,T.info=Fe}x!==Ei&&(S=new Ev(x,e.width,e.height,o,n,s));let at=new Zh(T,k);this.xr=at,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let P=se.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=se.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(P){P===void 0||P===vt||(vt=P,this.setSize(ft,It,!1))},this.getSize=function(P){return P.set(ft,It)},this.setSize=function(P,O,$=!0){if(at.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=P,It=O,e.width=Math.floor(P*vt),e.height=Math.floor(O*vt),$===!0&&(e.style.width=P+"px",e.style.height=O+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,P,O)},this.getDrawingBufferSize=function(P){return P.set(ft*vt,It*vt).floor()},this.setDrawingBufferSize=function(P,O,$){ft=P,It=O,vt=$,e.width=Math.floor(P*$),e.height=Math.floor(O*$),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,P,O)},this.setEffects=function(P){if(x===Ei){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let O=0;O<P.length;O++)if(P[O].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(nt)},this.getViewport=function(P){return P.copy(zt)},this.setViewport=function(P,O,$,W){P.isVector4?zt.set(P.x,P.y,P.z,P.w):zt.set(P,O,$,W),ut.viewport(nt.copy(zt).multiplyScalar(fe()).round())},this.getScissor=function(P){return P.copy(Zt)},this.setScissor=function(P,O,$,W){P.isVector4?Zt.set(P.x,P.y,P.z,P.w):Zt.set(P,O,$,W),ut.scissor(st.copy(Zt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(P){ut.setScissorTest(Qt=P)},this.setOpaqueSort=function(P){Ot=P},this.setTransparentSort=function(P){ge=P},this.getClearColor=function(P){return P.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(P=!0,O=!0,$=!0){let W=0;if(P){let q=!1;if(V!==null){let yt=V.texture.format;q=m.has(yt)}if(q){let yt=V.texture.type,Ft=g.has(yt),Mt=Lt.getClearColor(),Rt=Lt.getClearAlpha(),Bt=Mt.r,Jt=Mt.g,pe=Mt.b;Ft?(b[0]=Bt,b[1]=Jt,b[2]=pe,b[3]=Rt,k.clearBufferuiv(k.COLOR,0,b)):(_[0]=Bt,_[1]=Jt,_[2]=pe,_[3]=Rt,k.clearBufferiv(k.COLOR,0,_))}else W|=k.COLOR_BUFFER_BIT}O&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),E=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),S!==null&&S.dispose(),Lt.dispose(),xt.dispose(),J.dispose(),jt.dispose(),Gt.dispose(),D.dispose(),it.dispose(),H.dispose(),_t.dispose(),Tt.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",vu),at.removeEventListener("sessionend",xu),ss.stop()};function ae(P){P.preventDefault(),Wr("WebGLRenderer: Context Lost."),I=!0}function kt(){Wr("WebGLRenderer: Context Restored."),I=!1;let P=Fe.autoReset,O=bt.enabled,$=bt.autoUpdate,W=bt.needsUpdate,q=bt.type;$t(),Fe.autoReset=P,bt.enabled=O,bt.autoUpdate=$,bt.needsUpdate=W,bt.type=q}function At(P){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function oe(P){let O=P.target;O.removeEventListener("dispose",oe),je(O)}function je(P){Wi(P),Gt.remove(P)}function Wi(P){let O=Gt.get(P).programs;O!==void 0&&(O.forEach(function($){tt.releaseProgram($)}),(P.isShaderMaterial||P.isNodeMaterial)&&tt.releaseShaderCache(P))}this.renderBufferDirect=function(P,O,$,W,q,yt){O===null&&(O=Yt);let Ft=q.isMesh&&q.matrixWorld.determinantAffine()<0,Mt=Qf(P,O,$,W,q);ut.setMaterial(W,Ft);let Rt=$.index,Bt=1;if(W.wireframe===!0){if(Rt=H.getWireframeAttribute($),Rt===void 0)return;Bt=2}let Jt=$.drawRange,pe=$.attributes.position,Ut=Jt.start*Bt,ue=(Jt.start+Jt.count)*Bt;yt!==null&&(Ut=Math.max(Ut,yt.start*Bt),ue=Math.min(ue,(yt.start+yt.count)*Bt)),Rt!==null?(Ut=Math.max(Ut,0),ue=Math.min(ue,Rt.count)):pe!=null&&(Ut=Math.max(Ut,0),ue=Math.min(ue,pe.count));let Ve=ue-Ut;if(Ve<0||Ve===1/0)return;_t.setup(q,W,Mt,$,Rt);let Ee,Te=Y;if(Rt!==null&&(Ee=R.get(Rt),Te=rt,Te.setIndex(Ee)),q.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*fe()),Te.setMode(k.LINES)):Te.setMode(k.TRIANGLES);else if(q.isLine){let pi=W.linewidth;pi===void 0&&(pi=1),ut.setLineWidth(pi*fe()),q.isLineSegments?Te.setMode(k.LINES):q.isLineLoop?Te.setMode(k.LINE_LOOP):Te.setMode(k.LINE_STRIP)}else q.isPoints?Te.setMode(k.POINTS):q.isSprite&&Te.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Te.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let pi=q._multiDrawStarts,Nt=q._multiDrawCounts,yi=q._multiDrawCount,_e=Rt?R.get(Rt).bytesPerElement:1,rs=Gt.get(W).currentProgram.getUniforms();for(let mi=0;mi<yi;mi++)rs.setValue(k,"_gl_DrawID",mi),Te.render(pi[mi]/_e,Nt[mi])}else if(q.isInstancedMesh)Te.renderInstances(Ut,Ve,q.count);else if($.isInstancedBufferGeometry){let pi=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Nt=Math.min($.instanceCount,pi);Te.renderInstances(Ut,Ve,Nt)}else Te.render(Ut,Ve)};function gu(P,O,$,W){E!==null&&P.isNodeMaterial&&E.setObject(W,P),et===!0&&Z.setState(P,$,!1),P.transparent===!0&&P.side===Ae&&P.forceSinglePass===!1?(P.side=qe,P.needsUpdate=!0,Pr(P,O,W),P.side=Qn,P.needsUpdate=!0,Pr(P,O,W),P.side=Ae):Pr(P,O,W)}this.compile=function(P,O,$=null){$===null&&($=P),E!==null&&E.renderStart(P,O,$),M=J.get($),M.init(O),w.push(M),$.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),P!==$&&P.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),E!==null&&E.updateLights(M.state.lightsArray),ct=this.localClippingEnabled,et=Z.init(this.clippingPlanes,ct),et===!0&&Z.setGlobalState(this.clippingPlanes,O),E!==null&&bt.render(M.state.shadowsArray,$,O);let W=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let yt=q.material;if(yt)if(Array.isArray(yt))for(let Ft=0;Ft<yt.length;Ft++){let Mt=yt[Ft];gu(Mt,$,O,q),W.add(Mt)}else gu(yt,$,O,q),W.add(yt)}),M=w.pop(),E!==null&&E.renderEnd(),W},this.compileAsync=function(P,O,$=null){let W=this.compile(P,O,$);return new Promise(q=>{function yt(){if(W.forEach(function(Ft){let Rt=Gt.get(Ft).currentProgram;(Rt===void 0||Rt.isReady())&&W.delete(Ft)}),W.size===0){q(P);return}setTimeout(yt,10)}se.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let xl=null;function Jf(P){xl&&xl(P)}function vu(){ss.stop()}function xu(){ss.start()}let ss=new Tf;ss.setAnimationLoop(Jf),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(P){xl=P,at.setAnimationLoop(P),P===null?ss.stop():ss.start()},at.addEventListener("sessionstart",vu),at.addEventListener("sessionend",xu),this.render=function(P,O){if(O!==void 0&&O.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;E!==null&&E.renderStart(P,O);let $=at.enabled===!0&&at.isPresenting===!0,W=S!==null&&(V===null||$)&&S.begin(T,V);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,O,V),M=J.get(P,w.length),M.init(O),M.state.textureUnits=jt.getTextureUnits(),w.push(M),ht.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ot.setFromArrayCamera(O):Q.setFromProjectionMatrix(ht,Oi,O.reversedDepth),ct=this.localClippingEnabled,et=Z.init(this.clippingPlanes,ct),A=xt.get(P,v.length),A.init(),v.push(A),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ft=T.xr.getDepthSensingMesh();Ft!==null&&bl(Ft,O,-1/0,T.sortObjects)}bl(P,O,0,T.sortObjects),A.finish(),E!==null&&E.updateLights(M.state.lightsArray),T.sortObjects===!0&&A.sort(Ot,ge),re=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,re&&Lt.addToRenderList(A,P),this.info.autoReset===!0&&this.info.reset(),et===!0&&Z.beginShadows();let q=M.state.shadowsArray;if(bt.render(q,P,O),et===!0&&Z.endShadows(),(W&&S.hasRenderPass())===!1){let Ft=A.opaque,Mt=A.transmissive;if(M.setupLights(),O.isArrayCamera){let Rt=O.cameras;if(Mt.length>0)for(let Bt=0,Jt=Rt.length;Bt<Jt;Bt++){let pe=Rt[Bt];_u(Ft,Mt,P,pe)}re&&Lt.render(P);for(let Bt=0,Jt=Rt.length;Bt<Jt;Bt++){let pe=Rt[Bt];bu(A,P,pe,pe.viewport)}}else Mt.length>0&&_u(Ft,Mt,P,O),re&&Lt.render(P),bu(A,P,O)}V!==null&&B===0&&(jt.updateMultisampleRenderTarget(V),jt.updateRenderTargetMipmap(V)),W&&S.end(T),P.isScene===!0&&P.onAfterRender(T,P,O),_t.resetDefaultState(),G=-1,j=null,w.pop(),w.length>0?(M=w[w.length-1],jt.setTextureUnits(M.state.textureUnits),et===!0&&Z.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,E!==null&&E.renderEnd()};function bl(P,O,$,W){if(P.visible===!1)return;if(P.layers.test(O.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(O);else if(P.isLight)M.pushLight(P),P.castShadow&&M.pushShadow(P);else if(P.isSprite){let Ft=O.isArrayCamera?ot:Q;if(!P.frustumCulled||P.intersectsFrustum(Ft)){W&&Dt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ht);let Mt=it.update(P),Rt=P.material;Rt.visible&&A.push(P,Mt,Rt,$,Dt.z,null,O)}}else if(P.isMesh||P.isLine||P.isPoints){let Ft=O.isArrayCamera?ot:Q;if(!P.frustumCulled||P.intersectsFrustum(Ft)){let Mt=it.update(P),Rt=P.material;if(W&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Dt.copy(P.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Dt.copy(Mt.boundingSphere.center)),Dt.applyMatrix4(P.matrixWorld).applyMatrix4(ht)),Array.isArray(Rt)){let Bt=Mt.groups;for(let Jt=0,pe=Bt.length;Jt<pe;Jt++){let Ut=Bt[Jt],ue=Rt[Ut.materialIndex];ue&&ue.visible&&A.push(P,Mt,ue,$,Dt.z,Ut,O)}}else Rt.visible&&A.push(P,Mt,Rt,$,Dt.z,null,O)}}}let yt=P.children;for(let Ft=0,Mt=yt.length;Ft<Mt;Ft++)bl(yt[Ft],O,$,W)}function bu(P,O,$,W){let{opaque:q,transmissive:yt,transparent:Ft}=P;M.setupLightsView($),et===!0&&Z.setGlobalState(T.clippingPlanes,$),W&&ut.viewport(nt.copy(W)),q.length>0&&Ta(q,O,$),yt.length>0&&Ta(yt,O,$),Ft.length>0&&Ta(Ft,O,$),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function _u(P,O,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Ut=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new hi(1,1,{generateMipmaps:!0,type:Ut?Xe:Ei,minFilter:Fi,samples:Math.max(4,xe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let yt=M.state.transmissionRenderTarget[W.id],Ft=W.viewport||nt;yt.setSize(Ft.z*T.transmissionResolutionScale,Ft.w*T.transmissionResolutionScale);let Mt=T.getRenderTarget(),Rt=T.getActiveCubeFace(),Bt=T.getActiveMipmapLevel();T.setRenderTarget(yt),T.getClearColor(X),lt=T.getClearAlpha(),lt<1&&T.setClearColor(16777215,.5),T.clear(),re&&Lt.render($);let Jt=T.toneMapping;T.toneMapping=Gi;let pe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),et===!0&&Z.setGlobalState(T.clippingPlanes,W),Ta(P,$,W),jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ue=0,Ve=O.length;ue<Ve;ue++){let Ee=O[ue],{object:Te,geometry:pi,material:Nt,group:yi}=Ee;if(Nt.side===Ae&&Te.layers.test(W.layers)){let _e=Nt.side;Nt.side=qe,Nt.needsUpdate=!0,yu(Te,$,W,pi,Nt,yi),Nt.side=_e,Nt.needsUpdate=!0,Ut=!0}}Ut===!0&&(jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt))}T.setRenderTarget(Mt,Rt,Bt),T.setClearColor(X,lt),pe!==void 0&&(W.viewport=pe),T.toneMapping=Jt}function Ta(P,O,$){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,yt=P.length;q<yt;q++){let Ft=P[q],{object:Mt,geometry:Rt,group:Bt}=Ft,Jt=Ft.material;Jt.allowOverride===!0&&W!==null&&(Jt=W),Mt.layers.test($.layers)&&yu(Mt,O,$,Rt,Jt,Bt)}}function yu(P,O,$,W,q,yt){E!==null&&q.isNodeMaterial&&E.setObject(P,q),P.onBeforeRender(T,O,$,W,q,yt),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(T,O,$,W,P,yt),q.transparent===!0&&q.side===Ae&&q.forceSinglePass===!1?(q.side=qe,q.needsUpdate=!0,T.renderBufferDirect($,O,W,q,P,yt),q.side=Qn,q.needsUpdate=!0,T.renderBufferDirect($,O,W,q,P,yt),q.side=Ae):T.renderBufferDirect($,O,W,q,P,yt),P.onAfterRender(T,O,$,W,q,yt)}function Mu(P){let O=0;for(let $ of P)$.texture!==null&&O++;return O}function Pr(P,O,$){O.isScene!==!0&&(O=Yt);let W=Gt.get(P),q=M.state.lights,yt=M.state.shadowsArray,Ft=q.state.version,Mt=tt.getParameters(P,q.state,yt,O,$,M.state.lightProbeGridArray),Rt=tt.getProgramCacheKey(Mt),Bt=W.programs;W.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Jt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;W.envMap=D.get(P.envMap||W.environment,Jt),W.envMapRotation=W.environment!==null&&P.envMap===null?O.environmentRotation:P.envMapRotation,Bt===void 0&&(P.addEventListener("dispose",oe),Bt=new Map,W.programs=Bt,W.programVariants=new Map);let pe=Bt.get(Rt);if(pe!==void 0){if(W.currentProgram===pe&&W.lightsStateVersion===Ft)return Su(P,Mt),pe}else Mt.uniforms=tt.getUniforms(P),E!==null&&P.isNodeMaterial&&E.build(P,$,Mt),P.onBeforeCompile(Mt,T),pe=tt.acquireProgram(Mt,Rt),Bt.set(Rt,pe),W.uniforms=Mt.uniforms;let Ut=W.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ut.clippingPlanes=Z.uniform),Su(P,Mt),W.needsLights=ep(P),W.lightsStateVersion=Ft,W.needsLights&&(Ut.ambientLightColor.value=q.state.ambient,Ut.sunLights.value=q.state.sun,Ut.sunLightShadows.value=q.state.sunShadow,Ut.directionalLights.value=q.state.directional,Ut.directionalLightShadows.value=q.state.directionalShadow,Ut.spotLights.value=q.state.spot,Ut.spotLightShadows.value=q.state.spotShadow,Ut.rectAreaLights.value=q.state.rectArea,Ut.ltc_1.value=q.state.rectAreaLTC1,Ut.ltc_2.value=q.state.rectAreaLTC2,Ut.pointLights.value=q.state.point,Ut.pointLightShadows.value=q.state.pointShadow,Ut.hemisphereLights.value=q.state.hemi,Ut.sunShadowMatrix.value=q.state.sunShadowMatrix,Ut.sunShadowCascade.value=q.state.sunShadowCascade,Ut.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ut.spotLightMatrix.value=q.state.spotLightMatrix,Ut.spotLightMap.value=q.state.spotLightMap,Ut.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Mu(M.state.lightProbeGridArray),W.currentProgram=pe,W.uniformsList=null,pe}function Zf(P,O,$,W,q){let yt=Gt.get(P),Ft=yt.currentProgram.id+","+W+","+q,Mt=yt.programVariants.get(Ft);return Mt===void 0?(Mt=Pr(P,O,$),yt.programVariants.set(Ft,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=W,yt.toneMapping=q),Mt}function wu(P){if(P.uniformsList===null){let O=P.currentProgram.getUniforms();P.uniformsList=mr.seqWithValue(O.seq,P.uniforms)}return P.uniformsList}function Su(P,O){let $=Gt.get(P);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function Qf(P,O,$,W,q){O.isScene!==!0&&(O=Yt),jt.resetTextureUnits();let yt=O.fog,Ft=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,Mt=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:me.workingColorSpace,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Bt=D.get(W.envMap||Ft,Rt),Jt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pe=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!$.morphAttributes.position,ue=!!$.morphAttributes.normal,Ve=!!$.morphAttributes.color,Ee=Gi;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ee=T.toneMapping);let Te=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pi=Te!==void 0?Te.length:0,Nt=Gt.get(W),yi=M.state.lights;if(et===!0&&(ct===!0||P!==j)){let Ie=P===j&&W.id===G;Z.setState(W,P,Ie)}let _e=!1,rs=!1;W.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==yi.state.version||q.isBatchedMesh&&Nt.batching===!1||!q.isBatchedMesh&&Nt.batching===!0||q.isBatchedMesh&&Nt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Nt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Nt.instancing===!1||!q.isInstancedMesh&&Nt.instancing===!0||q.isSkinnedMesh&&Nt.skinning===!1||!q.isSkinnedMesh&&Nt.skinning===!0||q.isInstancedMesh&&Nt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Nt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Nt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Nt.instancingMorph===!1&&q.morphTexture!==null||Nt.envMap!==Bt||W.fog===!0&&Nt.fog!==yt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Z.numPlanes||Nt.numIntersection!==Z.numIntersection)||Nt.vertexAlphas!==Jt||Nt.vertexTangents!==pe||Nt.morphTargets!==Ut||Nt.morphNormals!==ue||Nt.morphColors!==Ve||Nt.morphTargetsCount!==pi||Nt.numLightProbeGrids!==Mu(M.state.lightProbeGridArray)?_e=!0:(Nt.outputColorSpace!==Mt||Nt.toneMapping!==Ee)&&(rs=!0):(_e=!0,Nt.__version=W.version);let mi=Nt.currentProgram;(_e===!0||rs===!0)&&(mi=rs===!0?Zf(W,O,q,Mt,Ee):Pr(W,O,q),E&&W.isNodeMaterial&&E.onUpdateProgram(W,mi,Nt));let Aa=!1,Gn=!1,as=!1,ve=mi.getUniforms(),ni=Nt.uniforms;if(ut.useProgram(mi.program)&&(Aa=!0,Gn=!0,as=!0),W.id!==G&&(G=W.id,Gn=!0),Aa||j!==P){ut.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ve.setValue(k,"projectionMatrix",P.projectionMatrix),ve.setValue(k,"viewMatrix",P.matrixWorldInverse);let Je=ve.map.cameraPosition;Je!==void 0&&Je.setValue(k,Xt.setFromMatrixPosition(P.matrixWorld)),xe.logarithmicDepthBuffer&&ve.setValue(k,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(k,"isOrthographic",P.isOrthographicCamera===!0),j!==P&&(j=P,Gn=!0,as=!0)}if(Nt.needsLights&&(yi.state.sunShadowMap.length>0&&ve.setValue(k,"sunShadowMap",yi.state.sunShadowMap,jt),yi.state.directionalShadowMap.length>0&&ve.setValue(k,"directionalShadowMap",yi.state.directionalShadowMap,jt),yi.state.spotShadowMap.length>0&&ve.setValue(k,"spotShadowMap",yi.state.spotShadowMap,jt),yi.state.pointShadowMap.length>0&&ve.setValue(k,"pointShadowMap",yi.state.pointShadowMap,jt)),q.isSkinnedMesh){ve.setOptional(k,q,"bindMatrix"),ve.setOptional(k,q,"bindMatrixInverse");let Ie=q.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ve.setValue(k,"boneTexture",Ie.boneTexture,jt))}q.isBatchedMesh&&(ve.setOptional(k,q,"batchingTexture"),ve.setValue(k,"batchingTexture",q._matricesTexture,jt),ve.setOptional(k,q,"batchingIdTexture"),ve.setValue(k,"batchingIdTexture",q._indirectTexture,jt),ve.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(k,"batchingColorTexture",q._colorsTexture,jt));let qi=$.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&U.update(q,$,mi),(Gn||Nt.receiveShadow!==q.receiveShadow)&&(Nt.receiveShadow=q.receiveShadow,ve.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(ni.envMapIntensity.value=O.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=lb()),Gn){if(ve.setValue(k,"toneMappingExposure",T.toneMappingExposure),Nt.needsLights&&tp(ni,as),yt&&W.fog===!0&&pt.refreshFogUniforms(ni,yt),pt.refreshMaterialUniforms(ni,W,vt,It,M.state.transmissionRenderTarget[P.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Ie=y,Je=0;for(let nn of M.state.lightProbeGridArray)nn.texture!==null&&(Ie.textures[Je]=nn.texture,Ie.min[Je]=nn.boundingBox.min,Ie.max[Je]=nn.boundingBox.max,Ie.resolution[Je]=nn.resolution,Ie.intensity[Je]=nn.intensity,Je++);for(let nn in Ie)Ie[nn].length=Je;ni.probesSH.value=Ie.textures,ni.probesMin.value=Ie.min,ni.probesMax.value=Ie.max,ni.probesResolution.value=Ie.resolution,ni.probesIntensity.value=Ie.intensity}mr.upload(k,wu(Nt),ni,jt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(mr.upload(k,wu(Nt),ni,jt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(k,"center",q.center),ve.setValue(k,"modelViewMatrix",q.modelViewMatrix),ve.setValue(k,"normalMatrix",q.normalMatrix),ve.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ie=W.uniformsGroups;for(let Je=0,nn=Ie.length;Je<nn;Je++){let Au=Ie[Je];Tt.update(Au,mi),Tt.bind(Au,mi)}}return mi}function tp(P,O){P.ambientLightColor.needsUpdate=O,P.sunLights.needsUpdate=O,P.sunLightShadows.needsUpdate=O,P.directionalLights.needsUpdate=O,P.directionalLightShadows.needsUpdate=O,P.pointLights.needsUpdate=O,P.pointLightShadows.needsUpdate=O,P.spotLights.needsUpdate=O,P.spotLightShadows.needsUpdate=O,P.rectAreaLights.needsUpdate=O,P.hemisphereLights.needsUpdate=O}function ep(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(P,O,$){let W=Gt.get(P);W.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Gt.get(P.texture).__webglTexture=O,Gt.get(P.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,O){let $=Gt.get(P);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(P,O=0,$=0){V=P,z=O,B=$;let W=null,q=!1,yt=!1;if(P){let Mt=Gt.get(P);if(Mt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(k.FRAMEBUFFER,Mt.__webglFramebuffer),nt.copy(P.viewport),st.copy(P.scissor),St=P.scissorTest,ut.viewport(nt),ut.scissor(st),ut.setScissorTest(St),G=-1;return}else if(Mt.__webglFramebuffer===void 0)jt.setupRenderTarget(P);else if(Mt.__hasExternalTextures)jt.rebindTextures(P,Gt.get(P.texture).__webglTexture,Gt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Jt=P.depthTexture;if(Mt.__boundDepthTexture!==Jt){if(Jt!==null&&Gt.has(Jt)&&(P.width!==Jt.image.width||P.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(P)}}let Rt=P.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(yt=!0);let Bt=Gt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Bt[O])?W=Bt[O][$]:W=Bt[O],q=!0):P.samples>0&&jt.useMultisampledRTT(P)===!1?W=Gt.get(P).__webglMultisampledFramebuffer:Array.isArray(Bt)?W=Bt[$]:W=Bt,nt.copy(P.viewport),st.copy(P.scissor),St=P.scissorTest}else nt.copy(zt).multiplyScalar(vt).round(),st.copy(Zt).multiplyScalar(vt).round(),St=Qt;if($!==0&&(W=C),ut.bindFramebuffer(k.FRAMEBUFFER,W)&&ut.drawBuffers(P,W),ut.viewport(nt),ut.scissor(st),ut.setScissorTest(St),q){let Mt=Gt.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,$)}else if(yt){let Mt=O;for(let Rt=0;Rt<P.textures.length;Rt++){let Bt=Gt.get(P.textures[Rt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Rt,Bt.__webglTexture,$,Mt)}}else if(P!==null&&$!==0){let Mt=Gt.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mt.__webglTexture,$)}G=-1};function Tu(P){let O=Gt.get(P);return(O.__readFormat!==P.format||O.__readType!==P.type)&&(O.__readFormat=P.format,O.__readType=P.type,O.__formatReadable=xe.textureFormatReadable(P.format),O.__typeReadable=xe.textureTypeReadable(P.type)),O}this.readRenderTargetPixels=function(P,O,$,W,q,yt,Ft,Mt=0){if(!(P&&P.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(Rt=Rt[Ft]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Bt=ut.getBoundFramebuffer(k.READ_FRAMEBUFFER);ut.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);try{let Jt=P.textures[Mt],pe=Jt.format,Ut=Jt.type;P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Mt);let ue=Tu(Jt);if(ue.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=P.width-W&&$>=0&&$<=P.height-q&&k.readPixels(O,$,W,q,dt.convert(pe),dt.convert(Ut),yt)}finally{ut.bindFramebuffer(k.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(P,O,$,W,q,yt,Ft,Mt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(Rt=Rt[Ft]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(O>=0&&O<=P.width-W&&$>=0&&$<=P.height-q){let Bt=ut.getBoundFramebuffer(k.READ_FRAMEBUFFER);ut.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);let Jt=P.textures[Mt],pe=Jt.format,Ut=Jt.type;P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Mt);let ue=Tu(Jt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ve),k.bufferData(k.PIXEL_PACK_BUFFER,yt.byteLength,k.STREAM_READ),k.readPixels(O,$,W,q,dt.convert(pe),dt.convert(Ut),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(k.READ_FRAMEBUFFER,Bt);let Ee=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await qd(k,Ee,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ve),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,yt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ve),k.deleteSync(Ee),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,O=null,$=0){let W=Math.pow(2,-$),q=Math.floor(P.image.width*W),yt=Math.floor(P.image.height*W),Ft=O!==null?O.x:0,Mt=O!==null?O.y:0;jt.setTexture2D(P,0),ut.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Ft,Mt,q,yt),ut.unbindTexture()},this.copyTextureToTexture=function(P,O,$=null,W=null,q=0,yt=0){let Ft,Mt,Rt,Bt,Jt,pe,Ut,ue,Ve,Ee=P.isCompressedTexture?P.mipmaps[yt]:P.image;if($!==null)Ft=$.max.x-$.min.x,Mt=$.max.y-$.min.y,Rt=$.isBox3?$.max.z-$.min.z:1,Bt=$.min.x,Jt=$.min.y,pe=$.isBox3?$.min.z:0;else{let ve=Math.pow(2,-q);Ft=Math.floor(P.width*ve),Mt=Math.floor(P.height*ve),P.isDataArrayTexture?Rt=Ee.depth:P.isData3DTexture?Rt=Math.floor(Ee.depth*ve):Rt=1,Bt=0,Jt=0,pe=0}W!==null?(Ut=W.x,ue=W.y,Ve=W.z):(Ut=0,ue=0,Ve=0);let Te=dt.convert(O.format),pi=dt.convert(O.type),Nt;O.isData3DTexture?(jt.setTexture3D(O,0),Nt=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(jt.setTexture2DArray(O,0),Nt=k.TEXTURE_2D_ARRAY):(jt.setTexture2D(O,0),Nt=k.TEXTURE_2D),ut.activeTexture(k.TEXTURE0),ut.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),ut.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ut.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let yi=ut.getParameter(k.UNPACK_ROW_LENGTH),_e=ut.getParameter(k.UNPACK_IMAGE_HEIGHT),rs=ut.getParameter(k.UNPACK_SKIP_PIXELS),mi=ut.getParameter(k.UNPACK_SKIP_ROWS),Aa=ut.getParameter(k.UNPACK_SKIP_IMAGES);ut.pixelStorei(k.UNPACK_ROW_LENGTH,Ee.width),ut.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ee.height),ut.pixelStorei(k.UNPACK_SKIP_PIXELS,Bt),ut.pixelStorei(k.UNPACK_SKIP_ROWS,Jt),ut.pixelStorei(k.UNPACK_SKIP_IMAGES,pe);let Gn=P.isDataArrayTexture||P.isData3DTexture,as=O.isDataArrayTexture||O.isData3DTexture;if(P.isDepthTexture){let ve=Gt.get(P),ni=Gt.get(O),qi=Gt.get(ve.__renderTarget),Ie=Gt.get(ni.__renderTarget);ut.bindFramebuffer(k.READ_FRAMEBUFFER,qi.__webglFramebuffer),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Je=0;Je<Rt;Je++)Gn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gt.get(P).__webglTexture,q,pe+Je),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gt.get(O).__webglTexture,yt,Ve+Je)),k.blitFramebuffer(Bt,Jt,Bt+Ft,Jt+Mt,Ut,ue,Ut+Ft,ue+Mt,k.DEPTH_BUFFER_BIT,k.NEAREST);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||P.isRenderTargetTexture||Gt.has(P)){let ve=Gt.get(P),ni=Gt.get(O);ut.bindFramebuffer(k.READ_FRAMEBUFFER,L),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let qi=0;qi<Rt;qi++)Gn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ve.__webglTexture,q,pe+qi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ve.__webglTexture,q),as?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ni.__webglTexture,yt,Ve+qi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ni.__webglTexture,yt),q!==0?k.blitFramebuffer(Bt,Jt,Bt+Ft,Jt+Mt,Ut,ue,Ut+Ft,ue+Mt,k.COLOR_BUFFER_BIT,k.NEAREST):as?k.copyTexSubImage3D(Nt,yt,Ut,ue,Ve+qi,Bt,Jt,Ft,Mt):k.copyTexSubImage2D(Nt,yt,Ut,ue,Bt,Jt,Ft,Mt);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else as?P.isDataTexture||P.isData3DTexture?k.texSubImage3D(Nt,yt,Ut,ue,Ve,Ft,Mt,Rt,Te,pi,Ee.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Nt,yt,Ut,ue,Ve,Ee.width,Ee.height,Rt,Te,Ee.data):k.texSubImage3D(Nt,yt,Ut,ue,Ve,Ft,Mt,Rt,Te,pi,Ee):P.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,yt,Ut,ue,Ft,Mt,Te,pi,Ee.data):P.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,yt,Ut,ue,Ee.width,Ee.height,Te,Ee.data):k.texSubImage2D(k.TEXTURE_2D,yt,Ut,ue,Ft,Mt,Te,pi,Ee);ut.pixelStorei(k.UNPACK_ROW_LENGTH,yi),ut.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_e),ut.pixelStorei(k.UNPACK_SKIP_PIXELS,rs),ut.pixelStorei(k.UNPACK_SKIP_ROWS,mi),ut.pixelStorei(k.UNPACK_SKIP_IMAGES,Aa),yt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Nt),ut.unbindTexture()},this.initRenderTarget=function(P){Gt.get(P).__webglFramebuffer===void 0&&jt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?jt.setTextureCube(P,0):P.isData3DTexture?jt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?jt.setTexture2DArray(P,0):jt.setTexture2D(P,0),ut.unbindTexture()},this.resetState=function(){z=0,B=0,V=null,ut.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Qh={low:{dpr:1,min:.6,msaa:0,shadow:1024,ssr:0,mb:0,cube:0,dist:1400,bloom:4,trees:.5,lod:1},mid:{dpr:1.5,min:.7,msaa:2,shadow:1536,ssr:14,mb:5,cube:64,dist:2200,bloom:5,trees:.8,lod:1},high:{dpr:1.75,min:.8,msaa:4,shadow:2048,ssr:24,mb:8,cube:128,dist:3400,bloom:6,trees:1,lod:0},ultra:{dpr:2,min:.9,msaa:4,shadow:4096,ssr:40,mb:12,cube:256,dist:5e3,bloom:6,trees:1,lod:0}},hb="out vec2 uv; void main(){ uv=vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position=vec4(uv*2.-1.,0.,1.); }",_a=(r,t,e={})=>new hr({glslVersion:va,vertexShader:`precision highp float;
`+hb,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; in vec2 uv; out vec4 o;
`+r,uniforms:t,defines:e,depthTest:!1,depthWrite:!1}),Se=r=>({value:r}),Bc=class{constructor(t,e){this.canvas=t,this.tier=e,this.q={...Qh[e]};let i=this.r=new kc({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1});i.shadowMap.enabled=!0,i.shadowMap.type=As,i.shadowMap.autoUpdate=!0,i.info.autoReset=!1,i.toneMapping=Gi,i.outputColorSpace=Ji,this.scale=1,this.fs=new Ct(new te,null),this.fs.geometry.setDrawRange(0,3),this.fs.frustumCulled=!1,this.fsScene=new ln,this.fsScene.add(this.fs),this.fsCam=new ys,this.prevVP=new Kt,this.vp=new Kt,this.carInv=new Kt,this.fx={exposure:1,wet:0,blur:1,bloom:.12,sat:1.06,contrast:1.04,tint:new F(1,1,1),vig:.28,focus:0,fade:1,warp:0},this.mats(),this.resize()}mats(){let t=this.q;this.mDown=_a(`uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 s(vec2 d){ vec3 c=texture(t,uv+d*px).rgb; if(first>.5){ c=min(c,vec3(60.)); float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.9,2.6,l);} return c; }
      void main(){ vec3 a=s(vec2(-2,2)),b=s(vec2(0,2)),c=s(vec2(2,2)),d=s(vec2(-2,0)),e=s(vec2(0)),f=s(vec2(2,0)),g=s(vec2(-2,-2)),h=s(vec2(0,-2)),i=s(vec2(2,-2)),j=s(vec2(-1,1)),k=s(vec2(1,1)),l=s(vec2(-1,-1)),m=s(vec2(1,-1));
        o=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.); }`,{t:Se(null),px:Se(new mt),first:Se(0)}),this.mUp=_a("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture(t,uv).rgb*4.; for(int i=0;i<4;i++){ vec2 d=vec2(i==0?-1.:i==1?1.:0.,i==2?-1.:i==3?1.:0.); c+=texture(t,uv+d*px).rgb*2.; c+=texture(t,uv+vec2(d.x+d.y,d.y-d.x)*px).rgb; } o=vec4(c/16.,1.); }",{t:Se(null),px:Se(new mt)}),this.mUp.blending=Rs,this.mUp.transparent=!0;let e="uniform sampler2D tD; uniform mat4 iVP, VP, pVP; vec3 wpos(vec2 p,float d){ vec4 q=iVP*vec4(vec3(p,d)*2.-1.,1.); return q.xyz/q.w; }";this.mSSR=_a(`uniform sampler2D tC; ${e} uniform vec3 eye; uniform float near,far,time; 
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
        float fr=.05+.95*pow(1.-max(dot(-V,N),0.),4.); o=vec4(c*hit,hit)*rf*fr; }`,{tC:Se(null),tD:Se(null),iVP:Se(new Kt),VP:Se(this.vp),pVP:Se(null),eye:Se(new F),near:Se(.1),far:Se(1),time:Se(0)},{STEPS:Math.max(1,t.ssr)}),this.mBlur=_a("uniform sampler2D t; uniform vec2 d; void main(){ vec4 c=texture(t,uv)*.28; c+=(texture(t,uv+d)+texture(t,uv-d))*.22; c+=(texture(t,uv+d*2.3)+texture(t,uv-d*2.3))*.14; o=c; }",{t:Se(null),d:Se(new mt)}),this.mOut=_a(`uniform sampler2D tC,tB,tS; ${e} uniform mat4 carInv; uniform vec3 carBox,tint; uniform vec2 px; uniform float exposure,bloom,blur,sat,contrast,vig,time,wet,fade,focus,near,far,warp;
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
        c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); c+=(h12(gl_FragCoord.xy+time*37.)-.5)*.018; o=vec4(c,1.); }`,{tC:Se(null),tB:Se(null),tS:Se(null),tD:Se(null),iVP:Se(new Kt),VP:Se(this.vp),pVP:Se(this.prevVP),carInv:Se(this.carInv),carBox:Se(new F(1.15,1.6,2.6)),px:Se(new mt),time:Se(0),near:Se(.1),far:Se(1),...Object.fromEntries(Object.entries(this.fx).map(([i,n])=>[i,Se(n)]))},{MB:t.mb,SHARP:1,...t.ssr?{SSR:1}:{}})}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,i=Math.min(devicePixelRatio||1,this.q.dpr)*this.scale;this.w=Math.max(16,Math.round(t*i)),this.h=Math.max(16,Math.round(e*i)),this.r.setPixelRatio(1),this.r.setSize(this.w,this.h,!1),this.aspect=t/e;for(let o of["rt","s0","s1"])this[o]?.dispose();this.b?.forEach(o=>o.dispose());let n=(o,c,l={})=>new hi(Math.max(1,o|0),Math.max(1,c|0),{type:Xe,depthBuffer:!1,minFilter:Me,magFilter:Me,...l});this.rt=n(this.w,this.h,{depthBuffer:!0,samples:this.q.msaa}),this.rt.depthTexture=new en(this.w,this.h,Ni),this.rt.depthTexture.minFilter=this.rt.depthTexture.magFilter=De,this.q.ssr&&(this.s0=n(this.w/2,this.h/2),this.s1=n(this.w/2,this.h/2)),this.b=[];let s=this.w/2,a=this.h/2;for(let o=0;o<this.q.bloom;o++)this.b.push(n(s,a)),s/=2,a/=2}blit(t,e){this.fs.material=t,this.r.setRenderTarget(e),this.r.render(this.fsScene,this.fsCam)}render(t,e,i){let n=this.r;n.info.reset(),e.aspect=this.aspect,e.updateProjectionMatrix(),e.updateMatrixWorld(),n.setRenderTarget(this.rt),n.autoClear=!0,n.setClearColor(0,1),n.render(t,e),n.autoClear=!1,this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let s=this.rt.depthTexture,a=this.rt.texture,o=this.mOut.uniforms,c=o.iVP.value.copy(this.vp).invert(),l=this.fx.wet>.02&&this.q.ssr;if(l){let d=this.mSSR.uniforms;d.tC.value=a,d.tD.value=s,d.iVP.value=c,d.eye.value.setFromMatrixPosition(e.matrixWorld),d.near.value=e.near,d.far.value=e.far,d.time.value=i,this.blit(this.mSSR,this.s0);let f=this.mBlur.uniforms;f.t.value=this.s0.texture,f.d.value.set(0,3.2/this.h),this.blit(this.mBlur,this.s1),f.t.value=this.s1.texture,f.d.value.set(1.4/this.w,0),this.blit(this.mBlur,this.s0)}let h=a,u=this.b.length;this.b.forEach((d,f)=>{let p=this.mDown.uniforms;p.t.value=h,p.px.value.set(1/(f?this.b[f-1].width:this.w),1/(f?this.b[f-1].height:this.h)),p.first.value=f?0:1,this.blit(this.mDown,d),h=d.texture});for(let d=u-2;d>=0;d--){let f=this.mUp.uniforms;f.t.value=this.b[d+1].texture,f.px.value.set(1/this.b[d+1].width,1/this.b[d+1].height),this.blit(this.mUp,this.b[d])}o.tC.value=a,o.tD.value=s,o.tB.value=this.b[0].texture,o.tS.value=l?this.s0.texture:null,o.time.value=i%10,o.px.value.set(1/this.w,1/this.h);for(let d in this.fx)typeof this.fx[d]=="number"&&(o[d].value=this.fx[d]);o.wet.value=l?this.fx.wet:0,this.cut&&(this.prevVP.copy(this.vp),this.cut=!1),this.blit(this.mOut,null),this.prevVP.copy(this.vp)}adapt(t){if(this.acc=(this.acc||0)+t,this.cnt=(this.cnt||0)+1,this.acc<1.2)return;let e=this.acc/this.cnt*1e3;this.acc=this.cnt=0;let i=this.scale;e>21?i=Math.max(this.q.min*.75,i*.9):e<17.4&&i<1?(this.good=(this.good||0)+1,this.good>4&&(i=Math.min(1,i*1.06),this.good=0)):this.good=0,Math.abs(i-this.scale)>.01&&(this.scale=i,this.resize(),this.cut=!0)}};function Gc(r,t=!1){let e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,c=new te;c.morphTargetsRelative=o;let l=0;for(let h=0;h<r.length;++h){let u=r[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=r[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Uf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Uf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Uf(r){let t,e,i,n=-1,s=0;for(let l=0;l<r.length;++l){let h=r[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?oi:h.gpuType;if(n===-1&&(n=u),n!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new le(a,e,i),c=0;for(let l=0;l<r.length;++l){let h=r[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,c);c+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var ub=new Float64Array(1),U1=new Int32Array(ub.buffer);var Vc=new Kt,tu=new Kt,eu=new F,Hc=new F,Hi=new F,iu=[new F,new F,new F,new F],nu=[new F,new F,new F,new F],xr=[new F,new F,new F,new F,new F,new F,new F,new F],Un=2,db=.1,Wc=class extends _s{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(Un+1).fill(0),this._cascadeData=[],this._viewportCount=Un,this._frameExtents.set(2,1);for(let t=0;t<Un;t++)this._cameras.push(new Ss),this._matrices.push(new Kt),this._frustums.push(new un),this._cascadeData.push(new de);for(;this._viewports.length<Un;)this._viewports.push(new de)}getCamera(t=0){return this._cameras[t]}getMatrix(t=0){return this._matrices[t]}getFrustum(t=0){return this._frustums[t]}updateMatrices(t,e){if(e===void 0)return;let i=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let m=0;m<Un;m++)this._viewports[m].set(m+i,n,1-2*i,1-2*n);let s=this.mapSize.x*(1-2*i),a=this.mapSize.y*(1-2*n),o=Math.min(s,a),c=this.camera,l=e.near,h=Math.max(l+1e-6,Math.min(c.far,e.far)),u=this._cascadeSplits;u[0]=l;for(let m=1;m<Un;m++){let g=m/Un,b=l+(h-l)*g,_=l>0?l*Math.pow(h/l,g):b;u[m]=(b+_)*.5}u[Un]=h,eu.setFromMatrixPosition(t.matrixWorld).negate().normalize(),Hc.set(0,1,0),Math.abs(Hc.dot(eu))>.99&&Hc.set(0,0,1),Vc.lookAt(Hi.set(0,0,0),eu,Hc),tu.copy(Vc).transpose().multiply(e.matrixWorld);let d=e.reversedDepth?1:e.coordinateSystem===Xn?0:-1,f=e.projectionMatrixInverse,p=-1/0;for(let m=0;m<4;m++){let g=m===0||m===1?1:-1,b=m===0||m===3?1:-1,_=iu[m].set(g,b,d).applyMatrix4(f),y=nu[m];e.isPerspectiveCamera===!0?y.copy(_).multiplyScalar(h/l):y.set(_.x,_.y,-h),_.applyMatrix4(tu),y.applyMatrix4(tu),p=Math.max(p,_.z,y.z)}p+=h;let x=c.near;for(let m=0;m<Un;m++){let g=m===0?u[0]:this._cascadeData[m-1].z,b=u[m+1],_=b-db*(b-u[m]);this._cascadeData[m].set(m===0?-1e10:g,b,_,0);let y=(g-l)/(h-l),A=(b-l)/(h-l);Hi.set(0,0,0);for(let T=0;T<4;T++)xr[T*2].lerpVectors(iu[T],nu[T],y),xr[T*2+1].lerpVectors(iu[T],nu[T],A),Hi.add(xr[T*2]).add(xr[T*2+1]);Hi.multiplyScalar(1/8);let M=0,v=1/0;for(let T=0;T<8;T++)M=Math.max(M,xr[T].distanceToSquared(Hi)),v=Math.min(v,xr[T].z);let w=Math.sqrt(M);if(o>1){w/=1-1/o;let T=2*w/s,I=2*w/a;Hi.x=Math.round(Hi.x/T)*T,Hi.y=Math.round(Hi.y/I)*I}Hi.z=p+x,Hi.applyMatrix4(Vc);let S=this._cameras[m];S.position.copy(Hi),S.quaternion.setFromRotationMatrix(Vc),S.left=-w,S.right=w,S.top=w,S.bottom=-w,S.near=x,S.far=p-v+2*x,S.coordinateSystem=c.coordinateSystem,S._reversedDepth=c.reversedDepth,S.updateProjectionMatrix(),S.updateMatrixWorld(),this._updateMatrix(S,this._matrices[m],this._frustums[m],this._viewports[m])}}};var qc=class extends Yn{constructor(t,e){super(t,e),this.isSunLight=!0,this.type="SunLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.shadow=new Wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e}};var Xc=class extends ca{constructor(t){super(t),this.type=Xe}parse(t){let a=function(w,S){switch(w){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},u=function(w,S,T){S=S||1024;let E=w.pos,C=-1,L=0,N="",z=String.fromCharCode.apply(null,new Uint16Array(w.subarray(E,E+128)));for(;0>(C=z.indexOf(`
`))&&L<S&&E<w.byteLength;)N+=z,L+=z.length,E+=128,z=String.fromCharCode.apply(null,new Uint16Array(w.subarray(E,E+128)));return-1<C?(T!==!1&&(w.pos+=L+C+1),N+z.slice(0,C)):!1},d=function(w){let S=/^#\?(\S+)/,T=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*FORMAT=(\S+)\s*$/,C=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},N,z;for((w.pos>=w.byteLength||!(N=u(w)))&&a(1,"no header found"),(z=N.match(S))||a(3,"bad initial token"),L.valid|=1,L.programtype=z[1],L.string+=N+`
`;N=u(w),N!==!1;){if(L.string+=N+`
`,N.charAt(0)==="#"){L.comments+=N+`
`;continue}if((z=N.match(T))&&(L.gamma=parseFloat(z[1])),(z=N.match(I))&&(L.exposure=parseFloat(z[1])),(z=N.match(E))&&(L.valid|=2,L.format=z[1]),(z=N.match(C))&&(L.valid|=4,L.height=parseInt(z[1],10),L.width=parseInt(z[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||a(3,"missing format specifier"),L.valid&4||a(3,"missing image size specifier"),L},f=function(w,S,T){let I=S;if(I<8||I>32767||w[0]!==2||w[1]!==2||w[2]&128)return new Uint8Array(w);I!==(w[2]<<8|w[3])&&a(3,"wrong scanline width");let E=new Uint8Array(4*S*T);E.length||a(4,"unable to allocate buffer space");let C=0,L=0,N=4*I,z=new Uint8Array(4),B=new Uint8Array(N),V=T;for(;V>0&&L<w.byteLength;){L+4>w.byteLength&&a(1),z[0]=w[L++],z[1]=w[L++],z[2]=w[L++],z[3]=w[L++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=I)&&a(3,"bad rgbe scanline format");let G=0,j;for(;G<N&&L<w.byteLength;){j=w[L++];let st=j>128;if(st&&(j-=128),(j===0||G+j>N)&&a(3,"bad scanline data"),st){let St=w[L++];for(let X=0;X<j;X++)B[G++]=St}else B.set(w.subarray(L,L+j),G),G+=j,L+=j}let nt=I;for(let st=0;st<nt;st++){let St=0;E[C]=B[st+St],St+=I,E[C+1]=B[st+St],St+=I,E[C+2]=B[st+St],St+=I,E[C+3]=B[st+St],C+=4}V--}return E},p=function(w,S,T,I){let E=w[S+3],C=Math.pow(2,E-128)/255;T[I+0]=w[S+0]*C,T[I+1]=w[S+1]*C,T[I+2]=w[S+2]*C,T[I+3]=1},x=function(w,S,T,I){let E=w[S+3],C=Math.pow(2,E-128)/255;T[I+0]=Zn.toHalfFloat(Math.min(w[S+0]*C,65504)),T[I+1]=Zn.toHalfFloat(Math.min(w[S+1]*C,65504)),T[I+2]=Zn.toHalfFloat(Math.min(w[S+2]*C,65504)),T[I+3]=Zn.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let g=d(m),b=g.width,_=g.height,y=f(m.subarray(m.pos),b,_),A,M,v;switch(this.type){case oi:v=y.length/4;let w=new Float32Array(v*4);for(let T=0;T<v;T++)p(y,T*4,w,T*4);A=w,M=oi;break;case Xe:v=y.length/4;let S=new Uint16Array(v*4);for(let T=0;T<v;T++)x(y,T*4,S,T*4);A=S,M=Xe;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:b,height:_,data:A,header:g.string,gamma:g.gamma,exposure:g.exposure,type:M,colorSpace:Ji,minFilter:Me,magFilter:Me,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var su=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(e)?o(t):o(r),s,a=WebAssembly.instantiate(n,{}).then(function(g){s=g.instance,s.exports.__wasm_call_ctors()});function o(g){for(var b=new Uint8Array(g.length),_=0;_<g.length;++_){var y=g.charCodeAt(_);b[_]=y>96?y-97:y>64?y-39:y+4}for(var A=0,_=0;_<g.length;++_)b[A++]=b[_]<60?i[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,A)}function c(g,b,_,y,A,M,v){var w=g.exports.sbrk,S=y+3&-4,T=w(S*A),I=w(M.length),E=new Uint8Array(g.exports.memory.buffer);E.set(M,I);var C=b(T,y,A,I,M.length);if(C==0&&v&&v(T,S,A),_.set(E.subarray(T,T+y*A)),w(T-w(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(g){var b={object:new Worker(g),pending:0,requests:{}};return b.object.onmessage=function(_){var y=_.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function p(g){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(_),A=u.length;A<g;++A)u[A]=f(y);for(var A=g;A<u.length;++A)u[A].object.postMessage({});u.length=g,URL.revokeObjectURL(y)}function x(g,b,_,y,A){for(var M=u[0],v=1;v<u.length;++v)u[v].pending<M.pending&&(M=u[v]);return new Promise(function(w,S){var T=new Uint8Array(_),I=++d;M.pending+=g,M.requests[I]={resolve:w,reject:S},M.object.postMessage({id:I,count:g,size:b,source:T,mode:y,filter:A},[T.buffer])})}function m(g){var b=g.data;self.ready.then(function(_){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);c(_,_.exports[b.mode],y,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(A){self.postMessage({id:b.id,count:b.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,b,_,y,A){c(s,s.exports.meshopt_decodeVertexBuffer,g,b,_,y,s.exports[l[A]])},decodeIndexBuffer:function(g,b,_,y){c(s,s.exports.meshopt_decodeIndexBuffer,g,b,_,y)},decodeIndexSequence:function(g,b,_,y){c(s,s.exports.meshopt_decodeIndexSequence,g,b,_,y)},decodeGltfBuffer:function(g,b,_,y,A,M){c(s,s.exports[h[A]],g,b,_,y,s.exports[l[M]])},decodeGltfBufferAsync:function(g,b,_,y,A){return u.length>0?x(g,b,_,h[y],l[A]):a.then(function(){var M=new Uint8Array(g*b);return c(s,s.exports[h[y]],M,g,b,_,s.exports[l[A]]),M})}}})();var Ns=new URL("./assets/",document.baseURI).href,br=new Map,xn={n:0,d:0,cb:null},fb=r=>(xn.n++,xn.cb?.(),r.finally(()=>{xn.d++,xn.cb?.()})),$c=(r,t)=>(br.has(r)||br.set(r,fb(t()).catch(e=>{throw br.delete(r),e})),br.get(r)),kf=r=>{for(let t of[...br.keys()])t.startsWith(r)&&br.delete(t)};async function _r(r){for(let t=0;;t++){let e=/\.(msh|wld|hdr)$/.test(r);try{let i=await fetch(Ns+r+(e?".json":""));if(!i.ok)throw Error(r+" "+i.status);if(!e)return await i.arrayBuffer();let n=atob(await i.json()),s=new Uint8Array(n.length);for(let a=0;a<n.length;a++)s[a]=n.charCodeAt(a);return s.buffer}catch(i){if(t>2)throw i;await new Promise(n=>setTimeout(n,500*(t+1)))}}}var bn=r=>$c(r,async()=>{let[t]=await Promise.all([_r(r),su.ready]),e=new DataView(t).getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,e))),n=8+e,s=(a,o,c,l)=>{let h=new Uint8Array(a*o);return su[l](h,a,o,new Uint8Array(t,n+c[0],c[1])),h};for(let a of i.parts)a.vb=s(a.nv,a.stride,a.v,"decodeVertexBuffer"),a.ib=new Uint32Array(s(a.ni,4,a.i,"decodeIndexBuffer").buffer),a.nv<65536&&(a.ib=new Uint16Array(a.ib));for(let a in i.bins||{}){let o=i.bins[a];if(!o.n){i.bins[a]=new Float32Array(0);continue}let c=s(o.cnt,4,o.d,"decodeVertexBuffer");i.bins[a]=o.t=="u2"?new Uint16Array(c.buffer,0,o.n):new Float32Array(c.buffer,0,o.n)}return i}),Of=r=>$c("i:"+r,async()=>{let t=await _r(r),e=new Blob([t],{type:"image/webp"});try{return await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let i=new Image;return i.src=URL.createObjectURL(e),await i.decode(),i}}),ru=4,zf=r=>ru=r;async function Ce(r,{srgb:t=!1,repeat:e=!1,flip:i=!1,mip:n=!0}={}){let s=await Of(r),a=new li(s);return a.flipY=!1,a.premultiplyAlpha=!1,a.colorSpace=t?Ne:Vi,a.wrapS=a.wrapT=e?an:Ti,a.generateMipmaps=n,a.minFilter=n?Fi:Me,a.anisotropy=ru,i&&(a.wrapT=an,a.repeat.set(1,-1),a.offset.set(0,1)),a.needsUpdate=!0,a}async function jc(r,t){let e=await Of(r),i=document.createElement("canvas");i.width=t||e.width,i.height=t||e.height;let n=i.getContext("2d",{willReadFrequently:!0});return n.drawImage(e,0,0,i.width,i.height),n.getImageData(0,0,i.width,i.height)}async function Bf(r,t,e){let i=r.length,n=new Uint8Array(t*t*4*i);await Promise.all(r.map(async([a,o],c)=>{let l=await jc(a,t);if(n.set(l.data,t*t*4*c),o){let h=(await jc(o,t)).data;for(let u=0,d=t*t*4*c+3;u<h.length;u+=4,d+=4)n[d]=h[u]}}));let s=new fs(n,t,t,i);return s.format=Ri,s.colorSpace=e?Ne:Vi,s.wrapS=s.wrapT=an,s.minFilter=Fi,s.magFilter=Me,s.generateMipmaps=!0,s.anisotropy=ru,s.needsUpdate=!0,s}var Kc=r=>$c(r,async()=>{let t=new Xc().parse(await _r(r)),e=new Qi(t.data,t.width,t.height,Ri,t.type);return e.colorSpace=Ji,e.mapping=Is,e.minFilter=e.magFilter=Me,e.flipY=!0,e.needsUpdate=!0,e}),Yc=r=>$c(r,async()=>JSON.parse(new TextDecoder().decode(await _r(r))));var au={gloss:[0,.32,1],metallic:[.75,.3,1],matte:[.15,.62,0],pearl:[.45,.24,1],chrome:[1,.06,1]},pb={c0:{t:[.48,.78,-.06,.14],h:[.6,.84,-.1,.1],g:[-2,.9,.2]},c1:{t:[.33,.77,0,.2],h:[.36,.8,-.15,.01],g:[-1.62,.75,.2]},c2:{t:[.38,.84,.1,.24],h:[.55,.84,-.07,.22],g:[-1.62,.8,.22]},c3:{t:[.4,.82,.185,.215],h:[.46,.79,-.09,.1],tb:.5},c4:{t:[.43,.82,.15,.33],h:[.57,.85,-.1,.25],g:[-1.3,1,.18],tb:.12},c5:{t:[.6,.92,0,.27],h:[.62,.94,-.34,.12],g:[-.9,1.2,.15]},c6:{t:[.55,.75,.02,.16],h:[.53,.83,-.1,.15],g:[-1.6,.35,.25]},c7:{t:[.88,.97,-.28,.14],h:[.78,.99,-.42,.08],g:[-.2,1.1,.1],tb:.5}},mb=(r,t)=>{let e=pb[r],i=t.H/2-.04,n=(l,h,u)=>[[(l[0]+l[1])/2,i+(l[2]+l[3])/2,h],[(l[1]-l[0])/2,(l[3]-l[2])/2,u]],[s,a]=n(e.t,-(t.L/2-.4),.5),[o,c]=n(e.h,t.L/2-.5,.6);return{tl:s,ts:a,hl:o,hs:c,tb:e.tb||.015,gl:e.g?[e.g[0],e.g[1],i+e.g[2],t.H+1]:null}},gb=r=>{let t=new te,e=new We(new Uint16Array(r.vb.buffer),8),i=new We(new Int8Array(r.vb.buffer),16);return t.setAttribute("position",new ri(e,3,0,!0)),t.setAttribute("normal",new ri(i,3,8,!0)),t.setAttribute("uv",new ri(e,2,6,!0)),t.setIndex(new le(r.ib,1)),t.boundingSphere=new bi(new F(.5,.5,.5),.9),t.boundingBox=new xi(new F,new F(1,1,1)),t},di={light:{value:null},area:{value:new de},amt:{value:0},y:{value:null}},ii="uniform sampler2D uLM; uniform vec4 uLA; uniform float uLK; vec3 lampLight(vec3 w,vec3 n){ vec2 q=(w.xz-uLA.xy)*uLA.zw; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return vec3(0.); vec3 c=texture2D(uLM,q).rgb; c*=c; c=mix(vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.1,.98,.82),c,.62); return c*2.*uLK*(.45+.55*max(n.y,0.)); }",Jc=r=>{r.uniforms.uLM=di.light,r.uniforms.uLA=di.area,r.uniforms.uLK=di.amt};async function Zc(r,{lod:t=0}={}){let e=await bn(`car/${r}.msh`),i=Object.fromEntries(e.parts.map(u=>[u.name,u])),n={srgb:!0},[s,a,o,c,l,h]=await Promise.all([Ce(`car/${r}_body.webp`,n),Ce(`car/${r}_body_m.webp`),Ce(`car/${r}_body_n.webp`),Ce(`car/${r}_wheel.webp`,n),Ce(`car/${r}_wheel_m.webp`),Ce(`car/${r}_wheel_n.webp`)]);return{id:r,meta:e.meta,P:i,t:{b:s,bm:a,bn:o,w:c,wm:l,wn:h},g:Object.fromEntries(e.parts.map(u=>[u.name,gb(u)]))}}var yr=(r=[0,0,0])=>new F(...r),_n=class _n{constructor(t,{lod:e=0,color:i="#c8102e",finish:n="gloss",rim:s="stock",rimColor:a=null,player:o=!1}={}){this.D=t;let c=t.meta,l=this.Z=mb(t.id,c);this.root=new Ge,this.body=new Ge,this.root.add(this.body),this.W=c.W,this.H=c.H,this.L=c.L,this.player=o;let h=this.u={uCol:{value:new Pt},uBrake:{value:0},uTail:{value:0},uHead:{value:0},uRev:{value:0},uFin:{value:yr()},uTb:{value:l.tb},uCube:_n.cube,uCk:_n.cubeK,uDirt:{value:0},uLo:{value:yr()},uSc:{value:1},uTl:{value:yr(l.tl)},uTs:{value:yr(l.ts||[9,9,9])},uHl:{value:yr(l.hl)},uHs:{value:yr(l.hs||[.01,.01,.01])},uGl:{value:new de(...l.gl||[9,9,9,9])},uGr:{value:new de(...l.gr||[0,1,0,1])}},u=this.mat=new bs({map:t.t.b,roughnessMap:t.t.bm,metalnessMap:t.t.bm,normalMap:t.t.bn,roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1});u.normalScale.set(.8,.8),u.onBeforeCompile=v=>{Object.assign(v.uniforms,h),Jc(v),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL; varying vec3 vWp; uniform vec3 uLo; uniform float uSc;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position*uSc+uLo; vWp=(modelMatrix*vec4(position,1.)).xyz;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vL; varying vec3 vWp; uniform vec3 uCol,uFin,uTl,uTs,uHl,uHs; uniform vec4 uGl,uGr; uniform samplerCube uCube; uniform float uCk; uniform float uTb,uBrake,uTail,uHead,uRev,uDirt; float gPaint,gGlass; ${ii}
        float hsh(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }`).replace("#include <map_fragment>",`vec4 tx=texture2D(map,vMapUv); gPaint=smoothstep(.25,.75,tx.a); vec3 alb=tx.rgb; float lm=dot(alb,vec3(.33)); 
        alb=mix(alb,uCol*clamp(lm*2.05,.0,1.25),gPaint); 
        float inC=step(uGl.x,vL.z)*step(vL.z,uGl.y)*step(uGl.z,vL.y)*step(vL.y,uGl.w)*(1.-gPaint); gGlass=inC*(1.-smoothstep(.12,.3,lm)); alb=mix(alb,vec3(.008),gGlass); diffuseColor.rgb=alb;`).replace("#include <roughnessmap_fragment>","vec4 mr=texture2D(roughnessMap,vRoughnessMapUv); float roughnessFactor=mix(max(mr.g,.12),uFin.y,gPaint); roughnessFactor=mix(roughnessFactor,.03,gGlass); roughnessFactor=mix(roughnessFactor,.8,uDirt*.6*smoothstep(.55,.1,vL.y));").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(min(mr.b,.95)*smoothstep(.02,.35,lm),uFin.x,gPaint)*(1.-gGlass);").replace("#include <clearcoat_normal_fragment_begin>","#include <clearcoat_normal_fragment_begin>").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=gPaint*uFin.z; material.clearcoat=max(material.clearcoat,gGlass);`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
        if(uCk>0.){ vec3 rv=inverseTransformDirection(reflect(-geometryViewDir,geometryClearcoatNormal),viewMatrix); vec3 cb=textureLod(uCube,vec3(-rv.x,rv.yz),gPaint>.5?.6:1.2).rgb; clearcoatRadiance=mix(clearcoatRadiance,min(cb,vec3(24.)),uCk*max(gPaint*uFin.z,gGlass)); }`).replace("#include <emissivemap_fragment>",`vec3 al=vec3(abs(vL.x),vL.y,vL.z); 
        vec3 qt=abs(al-uTl)/uTs; float inT=step(max(qt.x,max(qt.y,qt.z)),1.)*(1.-gPaint); float red=smoothstep(.06,.3,tx.r-max(tx.g,tx.b)*1.15); 
        totalEmissiveRadiance+=inT*(red+uTb)*vec3(1.,.035,.02)*(uTail*1.8+uBrake*16.);
        vec3 qh=abs(al-uHl)/uHs; float inH=step(max(qh.x,max(qh.y,qh.z)),1.)*(1.-gPaint); totalEmissiveRadiance+=inH*smoothstep(.12,.6,lm)*vec3(1.,.96,.88)*uHead*14.;
        vec3 wn=inverseTransformDirection(normal,viewMatrix); vec3 LL=lampLight(vWp,wn); totalEmissiveRadiance+=LL*alb*(.35+.5*(1.-gGlass))+LL*.05*(gPaint+gGlass)*pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);`)},u.customProgramCacheKey=()=>"car";let d=t.P[e?"body1":"body"],f=t.g[e?"body1":"body"];h.uLo.value.set(...d.lo),h.uSc.value=d.sc;let p=(v,w,S,T)=>{let I=new Ct(v,S);return I.position.set(...w.lo),I.scale.setScalar(w.sc),I.castShadow=!0,I.receiveShadow=!0,T.add(I),I};this.bodyMesh=p(f,d,u,this.body),this.bodyMesh.castShadow=!1;let x=p(t.g.body2,t.P.body2,new ai({colorWrite:!1,depthWrite:!1}),this.body);x.receiveShadow=!1,x.castShadow=!0;let m=this.wmat=new ne({map:t.t.w,roughnessMap:t.t.wm,metalnessMap:t.t.wm,normalMap:t.t.wn,metalness:1,roughness:1,side:Ae});this.wu={uRim:{value:new Pt(0,0,0)},uRk:{value:0},uSpin:{value:0}},m.onBeforeCompile=v=>{Jc(v),Object.assign(v.uniforms,this.wu),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform vec3 uRim; uniform float uRk; ${ii}`).replace("#include <map_fragment>",`#include <map_fragment>
float wl=dot(diffuseColor.rgb,vec3(.33)); float rimM=smoothstep(.05,.16,wl); diffuseColor.rgb=mix(diffuseColor.rgb,uRim*(.35+wl*1.4),rimM*uRk);`).replace("#include <emissivemap_fragment>","vec3 wn=inverseTransformDirection(normal,viewMatrix); totalEmissiveRadiance+=lampLight(vWp,wn)*diffuseColor.rgb*.8;")};let g=t.P[e?"wheel1":"wheel"],b=t.g[e?"wheel1":"wheel"],_=c.wheels.f,y=c.wheels.r,A=new ne({color:263173,roughness:.95,side:Ae}),M=this.discMat=new ai({color:0});this.wheels=[[_,1],[_,-1],[y,1],[y,-1]].map(([v,w],S)=>{let T=new Ge,I=new Ge,E=v.r/_.r,C=(v.xi+v.xo)/2;T.position.set(C*w,v.r,-v.y),T.userData={x:C*w,y:v.r,z:-v.y,r:v.r},this.root.add(T),T.add(I);let L=p(b,g,m,I),N=(v.xo-v.xi)/(_.xo-_.xi),z=new Ge;z.scale.set(N*w,E,E*w),I.add(z),z.add(L);let B=new Ct(new Bi(v.r*.93,24),A);if(B.rotation.y=-w*Math.PI/2,B.position.x=-w*(v.xo-v.xi)*.36,I.add(B),!e){let V=new Ct(new wi(v.r*1.13,v.r*1.13,.42,20,1,!0,Math.PI,Math.PI),A);V.rotation.z=Math.PI/2,V.rotation.y=0,V.position.set((C-.12)*w,v.r+.01,-v.y),this.body.add(V);let G=new Ct(new Ln(v.r*.2,v.r*.56,28),M);G.rotation.y=w*Math.PI/2,G.position.x=-w*.035,T.add(G)}return{st:T,sp:I,r:v.r,s:w,front:S<2,y0:v.r}}),this.blob=new Ct(new Qe(c.W*1.5,c.L*1.2),_n.blobMat()),this.blob.rotation.x=-Math.PI/2,this.blob.position.y=.03,this.blob.renderOrder=1,this.root.add(this.blob),this.paint(i,n),this.rims(a)}static blobMat(){return _n._b||(_n._b=new ye({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:Si,blendSrc:ui,blendDst:qo,blendSrcAlpha:ui,blendDstAlpha:Ue,vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ vec2 a=abs(v); float d=length(max(a-vec2(.5,.66),0.)/vec2(.5,.34)); gl_FragColor=vec4(vec3(mix(.13,1.,smoothstep(0.,1.,d))),1.); }"})),_n._b}paint(t,e=this.fin){this.fin=e,this.u.uCol.value.set(t),this.u.uFin.value.set(...au[e]),this.color=t}rims(t){t?(this.wu.uRim.value.set(t),this.wu.uRk.value=1):this.wu.uRk.value=0}lights(t,e,i=0){this.u.uHead.value=t?1:0,this.u.uTail.value=t?1:0,this.u.uBrake.value=e}dispose(){this.mat.dispose(),this.wmat.dispose()}};Ui(_n,"cube",{value:new ms}),Ui(_n,"cubeK",{value:0});var yn=_n;var Qc=class{constructor(t,e){let i=this.n=t.n;this.loop=t.loop,this.hw=t.hw,this.ds=t.ds,this.L=t.L,this.X=new Float64Array(i),this.Y=new Float64Array(i),this.Z=new Float64Array(i),this.B=new Uint8Array(i);for(let c=0;c<i;c++)this.X[c]=e[c*4],this.Y[c]=e[c*4+1],this.Z[c]=e[c*4+2],this.B[c]=e[c*4+3];let n=this.TX=new Float64Array(i),s=this.TZ=new Float64Array(i),a=this.K=new Float64Array(i),o=this.G=new Float64Array(i);for(let c=0;c<i;c++){let l=this.w(c-1),h=this.w(c+1),u=this.X[h]-this.X[l],d=this.Z[h]-this.Z[l],f=Math.hypot(u,d)||1;n[c]=u/f,s[c]=d/f,o[c]=(this.Y[h]-this.Y[l])/f}for(let c=0;c<i;c++){let l=this.w(c-1),h=this.w(c+1),u=Math.atan2(n[l]*s[h]-s[l]*n[h],n[l]*n[h]+s[l]*s[h]);a[c]=u/(2*this.ds)}this.smooth(a,2),this.limit=this.hw+.55,this.grid(),this.line()}w(t){return this.loop?(t%this.n+this.n)%this.n:t<0?0:t>=this.n?this.n-1:t}smooth(t,e){for(let i=0;i<e;i++){let n=t.slice();for(let s=0;s<this.n;s++)t[s]=(n[this.w(s-1)]+2*n[s]+n[this.w(s+1)])/4}}grid(){this.cs=24,this.cell=new Map;for(let t=0;t<this.n;t++){let e=Math.floor(this.X[t]/24)+","+Math.floor(this.Z[t]/24);(this.cell.get(e)||this.cell.set(e,[]).get(e)).push(t)}}nearest(t,e){let i=1e18,n=0,s=Math.floor(t/24),a=Math.floor(e/24);for(let o=1;o<5;o++){for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){let h=this.cell.get(s+c+","+(a+l));if(h)for(let u of h){let d=(this.X[u]-t)**2+(this.Z[u]-e)**2;d<i&&(i=d,n=u)}}if(i<1e17)return n}for(let o=0;o<this.n;o+=2){let c=(this.X[o]-t)**2+(this.Z[o]-e)**2;c<i&&(i=c,n=o)}return n}proj(t,e,i,n){let s=i;s<0&&(s=this.nearest(t,e));let a=(this.X[s]-t)**2+(this.Z[s]-e)**2;for(let _=0;_<60;_++){let y=this.w(s-1),A=this.w(s+1),M=(this.X[y]-t)**2+(this.Z[y]-e)**2,v=(this.X[A]-t)**2+(this.Z[A]-e)**2;if(M<a&&M<=v)s=y,a=M;else if(v<a)s=A,a=v;else break}let c=(t-this.X[s])*this.TX[s]+(e-this.Z[s])*this.TZ[s]>=0?s:this.w(s-1),l=this.w(c+1),h=this.X[l]-this.X[c],u=this.Z[l]-this.Z[c],d=h*h+u*u||1,f=((t-this.X[c])*h+(e-this.Z[c])*u)/d;(this.loop||c>0&&l<this.n-1)&&(f=f<0?0:f>1?1:f);let p=this.TX[c]+(this.TX[l]-this.TX[c])*f,x=this.TZ[c]+(this.TZ[l]-this.TZ[c])*f,m=Math.hypot(p,x)||1;p/=m,x/=m;let g=this.X[c]+h*f,b=this.Z[c]+u*f;return n.i=s,n.s=(c+f)*this.ds,n.tx=p,n.tz=x,n.d=(t-g)*-x+(e-b)*p,n.y=this.Y[c]+(this.Y[l]-this.Y[c])*f,n.g=this.G[c]+(this.G[l]-this.G[c])*f,n}at(t,e=0,i={}){let n=t/this.ds;this.loop?n=(n%this.n+this.n)%this.n:n=Math.max(0,Math.min(this.n-1.001,n));let s=Math.floor(n),a=this.w(s+1),o=n-s,c=this.TX[s]+(this.TX[a]-this.TX[s])*o,l=this.TZ[s]+(this.TZ[a]-this.TZ[s])*o,h=Math.hypot(c,l)||1;return c/=h,l/=h,i.tx=c,i.tz=l,i.x=this.X[s]+(this.X[a]-this.X[s])*o-l*e,i.z=this.Z[s]+(this.Z[a]-this.Z[s])*o+c*e,i.y=this.Y[s]+(this.Y[a]-this.Y[s])*o,i.i=s,i.g=this.G[s],i}line(){let t=this.n,e=this.off=new Float64Array(t),i=this.hw-1.55,n=o=>this.X[o]-this.TZ[o]*e[o],s=o=>this.Z[o]+this.TX[o]*e[o];for(let o=0;o<900;o++){let c=o<500?5:o<750?3:1;for(let l=0;l<t;l++){if(!this.loop&&(l<c||l>=t-c))continue;let h=this.w(l-c),u=this.w(l+c),d=(n(h)+n(u))/2,f=(s(h)+s(u))/2,p=(d-this.X[l])*-this.TZ[l]+(f-this.Z[l])*this.TX[l];e[l]+=(Math.max(-i,Math.min(i,p))-e[l])*.55}}this.smooth(e,3);let a=this.RK=new Float64Array(t);for(let o=0;o<t;o++){let c=this.w(o-2),l=this.w(o+2),h=n(o)-n(c),u=s(o)-s(c),d=n(l)-n(o),f=s(l)-s(o),p=(Math.hypot(h,u)+Math.hypot(d,f))/2||1;a[o]=Math.atan2(h*f-u*d,h*d+u*f)/p}this.smooth(a,3)}profile(t,e,i,n=0){let s=this.n,a=new Float64Array(s),o=9.81;for(let c=0;c<s;c++){let h=Math.abs(this.RK[c])+1e-5-t*n;a[c]=Math.min(i,h>1e-4?Math.sqrt(t*o/h):i)}for(let c=0;c<2;c++)for(let l=s-1;l>=0;l--){let h=this.w(l+1);if(h<=l&&!this.loop)continue;let u=Math.sqrt(a[h]*a[h]+2*e*this.ds);a[l]>u&&(a[l]=u)}return a}};var Mr={uFogSun:{value:new Pt(0,0,0)},uSunV:{value:new F(0,1,0)}};ie.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogP;
#endif`;ie.fog_vertex=`#ifdef USE_FOG
vFogP=mvPosition.xyz;
#endif`;ie.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor; varying vec3 vFogP; uniform float fogDensity; uniform vec3 uFogSun,uSunV;
#endif`;ie.fog_fragment=`#ifdef USE_FOG
{ float fd=length(vFogP); float ff=1.-exp(-fd*fogDensity); vec3 fc=fogColor+uFogSun*pow(max(dot(vFogP/fd,uSunV),0.),6.); gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,ff); }
#endif`;var vb=r=>{r.uniforms.uFogSun=Mr.uFogSun,r.uniforms.uSunV=Mr.uSunV},ou={morning:{sky:"morning",sun:[1,.86,.68],I:6.5,el:14,exp:.74,fog:[.8,.84,.9],fs:[.55,.38,.2],fd:1,env:1,lamp:0,win:.08,head:0,wet:0},noon:{sky:"noon",sun:[1,.955,.88],I:12.5,exp:.66,skyM:1.7,fog:[.66,.77,.92],fs:[.25,.22,.18],fd:.55,env:1.15,lamp:0,win:0,head:0,wet:0},golden:{sky:"golden",sun:[1,.62,.32],I:10,el:9,exp:.78,fog:[.62,.52,.5],fs:[1.5,.75,.3],fd:.9,env:1.6,lamp:.12,win:.2,head:1,wet:0,skyM:.72},dusk:{sky:"dusk",sun:[1,.55,.42],I:1.6,el:6,exp:.8,fog:[.3,.27,.4],fs:[.9,.4,.3],fd:.8,env:.75,lamp:2.2,win:.42,head:1,wet:.55},night:{sky:"night",sun:[.55,.68,1],I:.32,el:38,exp:1.12,fog:[.05,.05,.072],fs:[0,0,0],fd:.9,env:.19,lamp:4.2,win:.5,head:1,wet:.8,skyK:.1},rain:{sky:"overcast",sun:[.9,.95,1],I:1.2,el:45,exp:.7,fog:[.5,.54,.6],fs:[0,0,0],fd:2.3,env:.85,lamp:.35,win:.3,head:1,wet:1}},xb={mc_belle:[5,4,3.3,3.6],mc_ochre:[5,4,3.1,3.4],mc_tower:[4,5,4.2,3.1],ny_brick:[5,4,2.9,3.4],ny_deco:[5,5,2.8,3.7],ny_bronze:[6,6,2.4,3.9],ny_glass:[6,6,3,4],tk_fin:[6,6,3.2,4],tk_resi:[4,5,4.2,3],tk_tile:[4,5,4,3.5],zh_old:[4,4,2.5,3],zh_bank:[5,4,3,3.9],zh_belle:[5,4,2.7,3.5],zh_mod:[5,5,2.9,3.4],tk_multi:[4,5,3.7,3.4],zh_prime:[6,6,2.7,3.7]},Ke=(r,t,e)=>(r.onBeforeCompile=i=>{vb(i),Jc(i),e(i)},r.customProgramCacheKey=()=>t,r),ci=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`)},Mn="float h21(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); } float fbm(vec2 p){ return vn(p)*.5+vn(p*2.13+7.)*.27+vn(p*4.31+3.)*.15+vn(p*9.1)*.08; }",wr=class{constructor(t,e,i){this.name=t,this.tod=e,this.q=i,this.scene=new ln,this.time={value:0},this.group=new Ge,this.scene.add(this.group)}async load(t){let e=this.C=ou[this.tod],i=this.scene,n=["monaco","nyc","tokyo"].includes(this.name),s={monaco:"mc",nyc:"ny",tokyo:"tk"}[this.name],a=(E,C=!0)=>Ce(`tex/g_${E}.webp`,{srgb:C,repeat:!0}),[o,c,l,h,u,d,f,p,x,m,g,b,_]=await Promise.all([bn(`world/${this.name}.wld`),Yc("sky/sky.json"),Ce(`sky/sky_${e.sky}.webp`),Kc(`sky/env_${e.sky}.hdr`),Ce(`world/${this.name}_splat.webp`),Ce(`world/${this.name}_light.webp`),a("asphalt"),a("asphalt_n",0),a(n?"paver":"gravel"),a(this.name=="bigsur"?"grass2":"grass"),a(this.name=="bigsur"?"grass2_n":"grass_n",0),a(this.name=="bigsur"?"cliff":"rock"),a(this.name=="bigsur"?"cliff_n":"rock_n",0)]),y=this.M=o.meta,A=o.bins;this.track=new Qc(y,A.c),this.city=n;let M=y.grid;di.light.value=d,di.area.value.set(M.x0,M.z0,1/((M.nx-1)*M.res),1/((M.nz-1)*M.res)),di.amt.value=e.lamp,this.wet=e.wet,this.sky(t,{sj:c,sky:l,env:h,city:n});let v=A.h,w=(E,C)=>v[Math.max(0,Math.min(M.nz-1,C))*M.nx+Math.max(0,Math.min(M.nx-1,E))]/16-100;this.hAt=(E,C)=>{let L=(E-M.x0)/M.res,N=(C-M.z0)/M.res,z=Math.floor(L),B=Math.floor(N),V=L-z,G=N-B;return(w(z,B)*(1-V)+w(z+1,B)*V)*(1-G)+(w(z,B+1)*(1-V)+w(z+1,B+1)*V)*G};let S={uSp:{value:u},uA:{value:f},uP:{value:x},uG:{value:m},uGn:{value:g},uR:{value:b},uRn:{value:_},uK:{value:new de(n?1:0,this.name=="furka"?1:0,e.wet,this.name=="bigsur"?1:0)}},T=this.terrMat=Ke(new ne({roughness:.95,metalness:0}),"terr",E=>{Object.assign(E.uniforms,S),ci(E),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uSp,uA,uP,uG,uGn,uR,uRn; uniform vec4 uK; float gWet; ${ii} ${Mn}
        vec3 two(sampler2D t,vec2 p){ return texture2D(t,p).rgb*.62+texture2D(t,p.yx*.173+.37).rgb*.38; }`).replace("#include <map_fragment>",`vec3 gn=normalize(cross(dFdx(vW),dFdy(vW))); if(gn.y<0.) gn=-gn; vec2 q=vW.xz; float ds=length(vViewPosition); vec2 sq=(q-uLA.xy)*uLA.zw; vec3 sp=texture2D(uSp,sq).rgb; bool ins=sq.x>0.&&sq.y>0.&&sq.x<1.&&sq.y<1.; if(!ins) sp=vec3(0.,1.,1.);
        float big=fbm(q*.006),mid=fbm(q*.045); vec3 G=mix(two(uG,q*.19),texture2D(uG,q*.013).rgb*.6+texture2D(uG,q*.0037).rgb*.4,smoothstep(60.,420.,ds))*(.72+.6*mid); vec3 R3; { vec3 w=pow(abs(gn),vec3(4.)); w/=w.x+w.y+w.z; R3=texture2D(uR,vW.zy*.07).rgb*w.x+texture2D(uR,q*.07).rgb*w.y+texture2D(uR,vW.xy*.07).rgb*w.z; R3*=.7+.5*texture2D(uR,vW.xz*.011+vW.y*.013).r; }
        vec3 col; float ro=.95; gWet=0.;
        if(uK.x>.5){ vec3 P=texture2D(uP,q*.22).rgb*.95; vec3 A=two(uA,q*.21)*.95; float as=smoothstep(.35,.6,sp.r+.08*(mid-.5)); col=mix(P*vec3(.92,.91,.9)*(.8+.35*mid),G*vec3(.62,.72,.5),smoothstep(.3,.7,sp.g)); col=mix(col,A,as); if(!ins) col=G*.7; col=mix(col,R3*.9,smoothstep(.75,.6,gn.y)*(1.-as)*step(sp.r,.3)); col*=mix(.45,1.,sp.b); gWet=uK.z*max(as,.6*(1.-sp.g)); }
        else { float rock=smoothstep(.86,.70,gn.y+.16*(mid-.5)); if(uK.y>.5){ col=mix(G*vec3(.80,.86,.66),G*vec3(1.05,.92,.68),smoothstep(.35,.7,big)); float al=smoothstep(2150.,2550.,vW.y+180.*(big-.5)); rock=max(rock,al*.75*smoothstep(.35,.6,mid)); col=mix(col,R3*vec3(.86,.88,.92),rock); float sn=smoothstep(2480.,2760.,vW.y+260.*(mid-.5)+120.*gn.y)*smoothstep(.55,.8,gn.y); col=mix(col,vec3(.86,.9,.96),sn); ro=mix(ro,.6,sn); }
          else { vec3 dry=vec3(.60,.50,.30)*(.55+.7*texture2D(uG,q*.19).g*1.6); col=mix(G*vec3(1.0,1.06,.66),dry*.8,smoothstep(.42,.62,big+.15*(mid-.5))); col=mix(col,R3*vec3(.95,.84,.72)*.95,rock); col=mix(col,vec3(.70,.62,.50),smoothstep(5.,1.5,vW.y)*(1.-rock)); }
          gWet=uK.z*.4; }
        col*=mix(1.,.62,gWet); diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(ro,.32,gWet);").replace("#include <normal_fragment_maps>","{ float fa=1.-smoothstep(60.,240.,ds); vec3 tn=(uK.x>.5?vec3(0.,0.,1.):texture2D(uGn,q*.19).xyz*2.-1.); vec3 rn=texture2D(uRn,(abs(gn.x)>abs(gn.z)?vW.zy:vW.xy)*.07).xyz*2.-1.; float rk2=smoothstep(.86,.70,gn.y); vec3 wn=inverseTransformDirection(normal,viewMatrix); wn=normalize(wn+(1.-rk2)*vec3(tn.x,0.,-tn.y)*.8*fa+rk2*(abs(gn.x)>abs(gn.z)?vec3(0.,rn.y,rn.x):vec3(rn.x,rn.y,0.))*1.1); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,inverseTransformDirection(normal,viewMatrix))*diffuseColor.rgb;").replace("#include <dithering_fragment>","gl_FragColor.a=1.-gWet*.55*smoothstep(.75,.95,gn.y);")}),I=(E,C,L,N,z,B,V,G,j)=>{for(let st=0;st<C-1;st+=32)for(let St=0;St<E-1;St+=32){let X=Math.min(32,E-1-St),lt=Math.min(32,C-1-st),ft=new Float32Array((X+1)*(lt+1)*3),It=new Int8Array((X+1)*(lt+1)*4),vt=[],Ot=1e9,ge=-1e9;for(let Qt=0;Qt<=lt;Qt++)for(let Q=0;Q<=X;Q++){let ot=Qt*(X+1)+Q,et=St+Q,ct=st+Qt,ht=B(et,ct);ft[ot*3]=L+et*z,ft[ot*3+1]=ht,ft[ot*3+2]=N+ct*z;let Xt=B(et-1,ct)-B(et+1,ct),Dt=B(et,ct-1)-B(et,ct+1),Yt=Math.hypot(Xt,2*z,Dt);It[ot*4]=Xt/Yt*127,It[ot*4+1]=2*z/Yt*127,It[ot*4+2]=Dt/Yt*127,Ot=Math.min(Ot,ht),ge=Math.max(ge,ht)}if(ge<-5)continue;for(let Qt=0;Qt<lt;Qt++)for(let Q=0;Q<X;Q++){let ot=Qt*(X+1)+Q,et=ot+1,ct=ot+X+1,ht=ct+1;Math.abs(ft[ot*3+1]-ft[ht*3+1])<Math.abs(ft[et*3+1]-ft[ct*3+1])?vt.push(ot,ct,ht,ot,ht,et):vt.push(ot,ct,et,et,ct,ht)}let zt=new te;zt.setAttribute("position",new le(ft,3)),zt.setAttribute("normal",new le(It,4,!0)),zt.setIndex(vt),zt.computeBoundingSphere();let Zt=new Ct(zt,G);Zt.receiveShadow=!0,Zt.castShadow=!n,this.group.add(Zt)}};if(I(M.nx,M.nz,M.x0,M.z0,M.res,w,1,T),y.far){let E=y.far,C=A.far;I(E.n,E.n,E.x0,E.z0,E.res,(L,N)=>C[Math.max(0,Math.min(E.n-1,N))*E.n+Math.max(0,Math.min(E.n-1,L))]/8-100,1,T)}else{let E=new Ct(new Ln(700,9e3,48,1),T);E.rotation.x=-Math.PI/2,E.position.set(M.x0+M.nx*M.res/2,this.track.Y.reduce((C,L)=>C+L)/this.track.n-7,M.z0+M.nz*M.res/2),this.group.add(E)}if(await this.buildings(o,s),this.road(f,p,x),await this.props(A,s),y.sea&&this.water(),this.name=="bigsur"){this.bridges();let E=this.group.children.filter(L=>L.geometry?.type=="BoxGeometry"&&L.material.color?.getHex()==10722446),C=new Map;for(let L of E){L.updateMatrix(),L.geometry.applyMatrix4(L.matrix);let N=Math.round(L.geometry.attributes.position.getZ(0)/260);(C.get(N)||C.set(N,[]).get(N)).push(L.geometry),this.group.remove(L)}for(let L of C.values()){let N=new Ct(Gc(L),E[0].material);N.castShadow=N.receiveShadow=!0,this.group.add(N)}}return this}sky(t,e){let{sj:i,sky:n,env:s,city:a}=e,o=this.C,c=this.scene,l=i[o.sky],[h,u,d]=l.sun,f=e.el||o.el;if(f){let M=Math.hypot(h,d),v=f*Math.PI/180;h*=Math.cos(v)/M,d*=Math.cos(v)/M,u=Math.sin(v)}let p=0,x=e.az||(this.name=="bigsur"&&["golden","dusk"].includes(this.tod)?[-.6,.8]:null);if(x){p=Math.atan2(d,h)-Math.atan2(x[1],x[0]);let M=Math.cos(p),v=Math.sin(p);[h,d]=[h*M+d*v,-h*v+d*M]}c.environmentRotation.set(0,p,0);let m=this.sunDir=new F(h,u,d).normalize(),g=o.skyK||1,b=new is(t);c.environment=b.fromEquirectangular(s).texture,b.dispose(),this.envI=c.environmentIntensity=o.env*(e.fill||1);let _=this.sun=new qc(new Pt(...o.sun),o.I);_.position.copy(m),_.castShadow=!0,_.shadow.mapSize.set(this.q.shadow,this.q.shadow),_.shadow.camera.far=a?260:360,_.shadow.bias=-4e-4,_.shadow.normalBias=.06,_.shadow.radius=1.6,c.add(_);let y=new Pt(...o.fog);c.fog=new jr(y,o.fd*(e.fog||(a?62e-5:16e-5))),Mr.uFogSun.value.setRGB(...o.fs);let A=this.dome=new Ct(new aa(1,48,32),new ye({side:qe,depthWrite:!1,depthTest:!1,uniforms:{t:{value:n},ry:{value:new mt(Math.cos(p),Math.sin(p))},k:{value:l.scale*g*(o.env>.5?o.env:1)*(o.skyM||1)},sd:{value:m},sc:{value:new Pt(...o.sun).multiplyScalar(o.I*(this.tod=="night"?0:26))},f:{value:y},fs:Mr.uFogSun,hz:{value:this.tod=="rain"?.3:this.tod=="night"?.16:.07},night:{value:this.tod=="night"?1:0}},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform float k,hz,night; uniform vec3 sd,sc,f,fs; uniform vec2 ry; void main(){ vec3 n=normalize(d); vec2 h2=vec2(n.x*ry.x-n.z*ry.y,n.x*ry.y+n.z*ry.x); vec2 q=vec2(atan(h2.y,h2.x)/6.2831853+.5,acos(clamp(n.y,-1.,1.))/3.14159265/.52); vec3 c=textureGrad(t,vec2(q.x,min(q.y,.955)),vec2(.0002,0.),vec2(0.,.0004)).rgb; c=c*c*k; c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.55,.75,1.35),night*.8);
        float m=dot(n,sd); c+=sc*smoothstep(.99985,.99996,m); c+=sc*.0011*pow(max(m,0.),900.); vec3 fc=f+fs*pow(max(m,0.),6.); c=mix(fc,c,smoothstep(-.005,hz,n.y)); gl_FragColor=vec4(c,1.); }`}));A.renderOrder=-10,A.frustumCulled=!1,c.add(A)}async buildings(t,e,i){let n=this.free,s=t.meta.layers.length,a=this.C,o=await Bf(await this.layers(t,e,i),this.q.shadow<1500?512:1024,!0),l=t.meta.layers.map(u=>xb[u]),h=Ke(new ne({roughness:.8,metalness:0}),"bld"+(n?this.id:""),u=>{Object.assign(u.uniforms,{uF:{value:o},uMap:{value:this.lmap},uGrd:{value:l.map(d=>new de(...d))},uWin:{value:a.win},uNight:{value:a.lamp},uShop:{value:this.shop},uEI:{value:this.tod=="night"?1:this.tod=="dusk"?1.2:1.5},uWet:{value:a.wet},uTl:{value:this.tile}}),ci(u),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float aL,aS,aT; attribute vec2 aU; varying vec2 vU; flat varying vec3 vI;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aU/32.; vI=vec3(aL,aS,aT);`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; varying vec3 vW; varying vec2 vU; flat varying vec3 vI; uniform sampler2DArray uF; uniform sampler2D uTl; uniform float uMap[${s}]; uniform vec4 uGrd[${s}]; uniform float uWin,uNight,uShop,uEI,uWet; float gW; vec3 gE; ${ii} ${Mn}`).replace("#include <map_fragment>",`gW=0.; gE=vec3(0.); float ds=length(vViewPosition); vec3 col; float sd=vI.y/255.; int li=int(vI.x+.5); float ly0=vI.z;
        ${n?`if(vI.z>2.5&&vI.z<3.5){ vec3 tl=texture2D(uTl,vU/vec2(3.1)).rgb; float m=fbm(vW.xz*.4+vW.y*.6); float r=fract(sd*17.3); col=mix(tl,vec3(dot(tl,vec3(.4)))*vec3(1.05,.98,.92),r*.7)*(.55+.6*m)*(.8+.4*fract(sd*5.1)); }
        else if(vI.z>3.5&&vI.z<4.5){ float st=step(.5,fract(vU.x/.62)); float r=fract(sd*9.7); vec3 a=r<.3?vec3(.50,.035,.03):r<.55?vec3(.03,.13,.10):r<.75?vec3(.03,.06,.17):r<.9?vec3(.62,.58,.48):vec3(.06); col=mix(a,vec3(.72,.70,.64),st*step(.45,fract(sd*3.3)))*(.75+.4*vn(vW.xz*3.)); }
        else if(vI.z>4.5){ vec2 qv=vec2(.5/uGrd[li].x,-.06/uGrd[li].y); vec3 a=textureGrad(uF,vec3(qv,uMap[li]),vec2(.05),vec2(.05)).rgb; col=mix(vec3(dot(a,vec3(.33))),a,.6)*(.95+.3*fbm(vW.xz*.7))*(ly0<.4?1.:1.15); }
        else `:""}if(vI.z>1.5||li>200){ col=vec3(.30,.29,.28)*(.55+.5*fbm(vW.xz*.35+sd*9.))*(li>200?1.25:${n?".8":"1."}); }
        else { vec4 G=uGrd[li]; float ly=uMap[li]; vec2 cell=vec2(vU.x/G.z,(vU.y-${n?"5.05":"4.4"}*step(.5,vI.z)${n?"-.5*step(vI.z,.5)":""})/G.w); vec4 t; 
          if(vI.z>.5&&vU.y<${n?"4.75":"4.4"}){ ${n?"vec2 q=vec2(vU.x/15.6+sd*7.,clamp(1.-(vU.y-.5)/4.25,.012,.985)); q.y=(q.y+step(.6,fract(sd*31.7)))*.5;":"vec2 q=vec2(vU.x/18.4+sd*.75,1.-(vU.y/4.4));"} t=texture(uF,vec3(q.x,q.y,uShop)); col=t.rgb*.8; gE=t.rgb*t.rgb*t.a*(uNight*3.2+.25); gW=t.a*.5; }
          else { vec2 q=vec2(cell.x/G.x+floor(sd*5.)/G.x,-cell.y/G.y); t=texture(uF,vec3(q,ly)); vec3 tint=mix(vec3(1.),mix(vec3(1.06,.97,.88),vec3(.9,.97,1.05),sd),.5)*(.82+.32*fract(sd*7.3)); col=t.rgb*tint; gW=t.a; 
            vec2 id=floor(cell); float r1=h21(id+vI.y*1.7),r2=h21(id*1.31+vI.y+3.),gl=(ly<.5&&uShop<-1.)?1.:0.; float big=(ly>-1.&&G.z<3.05&&G.w>3.6)?.55:1.; float on=step(r1,uWin*(.35+.75*fract(sd*3.7))*big); vec2 cf=fract(cell); float inn=(.35+.65*smoothstep(0.,.9,cf.y))*(.55+.45*vn(vec2(cell.x*7.,id.y*3.+sd*9.)))*(.35+1.3*dot(t.rgb,vec3(.4))); vec3 lc=r2<.62?vec3(1.,.67,.34):r2<.86?vec3(1.,.86,.66):vec3(.72,.86,1.); 
            float fd=smoothstep(700.,200.,ds); gE=lc*t.a*mix(uWin*.22,on*(.25+1.2*r2*r2)*inn,fd)*uEI*1.25; }
          col*=mix(.72,1.,smoothstep(0.,7.,vU.y)); }
        diffuseColor.rgb=col*mix(1.,.05,gW*.85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86-.25*uWet,.07,smoothstep(.2,.7,gW));").replace("#include <metalnessmap_fragment>","float metalnessFactor=0.;").replace("#include <normal_fragment_maps>","if(gW>.2&&vI.z<1.5){ vec2 id=floor(vU/vec2(1.6,2.)); vec3 j=vec3(h21(id+vI.y),h21(id+7.7),h21(id+3.1))-.5; normal=normalize(normal+j*.05*smoothstep(500.,80.,length(vViewPosition))); }").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularColor=mix(material.specularColor,vec3(.09,.1,.115),smoothstep(.2,.7,gW));`).replace("#include <emissivemap_fragment>","vec3 wn=inverseTransformDirection(normal,viewMatrix); totalEmissiveRadiance+=gE+lampLight(vW,wn)*diffuseColor.rgb*exp(-max(vU.y-3.,0.)*.11)*step(vI.z,1.5)*1.3;")});if(this.bmat=h,this.free){for(let u of t.parts)this.put(u,h,null,!0);return}for(let u of t.parts){let d=new te,f=u.vb.buffer,p=new We(new Uint16Array(f),8),x=new We(new Int16Array(f),8),m=new We(u.vb,16),g=new We(new Int8Array(f),16),b=(y,A,M,v)=>new ri(y,A,M,v);d.setAttribute("position",b(p,3,0,!0)),d.setAttribute("normal",b(g,3,8,!0)),d.setAttribute("aL",b(m,1,6,!1)),d.setAttribute("aS",b(m,1,7,!1)),d.setAttribute("aT",b(m,1,11,!1)),d.setAttribute("aU",b(x,2,6,!1)),d.setIndex(new le(u.ib,1)),d.boundingBox=new xi(new F,new F(1,1,1)),d.boundingSphere=new bi(new F(.5,.3,.5),.87);let _=new Ct(d,h);_.position.set(...u.lo),_.scale.setScalar(u.sc),_.castShadow=_.receiveShadow=!0,this.group.add(_)}}async layers(t,e,i){let n=t.meta.layers,s=new Set;for(let c of t.parts)for(let l=0;l<c.nv;l++)c.vb[l*16+6]<200&&s.add(c.vb[l*16+6]);let a=[...s];this.lmap=n.map((c,l)=>Math.max(0,a.indexOf(l)));let o=a.map(c=>[`tex/f_${n[c]}.webp`,`tex/f_${n[c]}_m.webp`]);return this.shop=-1,i&&(this.shop=o.length,o.push([i+".webp",i+"_m.webp"])),e&&(this.shop=o.length,o.push([`tex/s_${e}.webp`,`tex/s_${e}_m.webp`])),o.length?o:[["tex/f_mc_ochre.webp"]]}strip(t,e,{from:i=0,to:n=this.track.n,side:s=1,step:a=1,filter:o,limit:c=0,mir:l=1}={}){let h=this.track,u=[],d=[],f=[],p=[],x=t.length,m=0,g=!1,b=h.loop&&n==h.n&&i==0?n+1:n;for(let A=i;A<b;A+=a){let M=h.w(A);if(!(!o||o(M))){g=!1;continue}let w=h.K[M];for(let[S,T,I]of t){let E=S*s;c&&Math.abs(w)>.01&&Math.sign(E)==Math.sign(w)&&(E=Math.sign(E)*Math.min(Math.abs(E),.86/Math.abs(w))),u.push(h.X[M]-h.TZ[M]*E,h.Y[M]+T,h.Z[M]+h.TX[M]*E),d.push(I??S,A*h.ds*l),f.push(h.off[M],h.K[M])}if(g)for(let S=0;S<x-1;S++){let T=(m-1)*x+S,I=T+1,E=T+x,C=E+1;s>0?p.push(T,I,E,I,C,E):p.push(T,E,I,I,E,C)}g=!0,m++}let _=new te;_.setAttribute("position",new Ht(u,3)),_.setAttribute("uv",new Ht(d,2)),_.setAttribute("aX",new Ht(f,2)),_.setIndex(p),_.computeVertexNormals();let y=new Ct(_,e);return y.receiveShadow=!0,y.frustumCulled=!1,this.group.add(y),y}road(t,e,i){let n=this.track,s=this.hwR=n.hw+1,a=this.city,o=this.name,c=this.C,l={monaco:0,nyc:1,tokyo:2,furka:3,bigsur:4}[o];this.rainU={value:this.tod=="rain"?1:0};let h=Ke(new ne({roughness:.9}),"road",p=>{Object.assign(p.uniforms,{uA:{value:t},uN:{value:e},uHw:{value:n.hw},uSt:{value:l},uWet:{value:c.wet},uL:{value:n.L},uTm:this.time,uRain:this.rainU,uLoop:{value:n.loop?1:0}}),ci(p),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aX; varying vec2 vR; varying vec2 vX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=uv; vX=aX;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec2 vR,vX; uniform sampler2D uA,uN; uniform float uHw,uSt,uWet,uL,uTm,uRain,uLoop; float gR; vec3 gN; ${ii} ${Mn} float ln(float x,float c,float w){ float a=fwidth(x)+.004; return 1.-smoothstep(w,w+a,abs(x-c)); }`).replace("#include <map_fragment>",`vec2 q=vW.xz; float d=vR.x,s=vR.y,ad=abs(d); float ds=length(vViewPosition); vec3 a1=texture2D(uA,q*.31).rgb,a2=texture2D(uA,vec2(q.y,-q.x)*.083+.3).rgb; float mid=fbm(q*.16),big=fbm(q*.021);
        vec3 col=(a1*.55+a2*.45)*vec3(.93,.92,.93)*(.74+.42*mid)*(.86+.28*big); 
        float seam=ln(ad,uHw*.33,.012)*.5*vn(vec2(s*.3,d)); col*=1.-seam*.5; float patchy=smoothstep(.60,.64,vn(vec2(s*.05,d*.21+3.)))*.14; col*=1.-patchy;
        float cv=smoothstep(.004,.02,abs(vX.y)); float rl=exp(-pow((d-vX.x)/1.35,2.)); col*=1.-rl*(.16+.34*cv); col*=1.-.22*smoothstep(uHw*.7,uHw+.6,ad)*mid; 
        vec3 W3=vec3(.74,.74,.72)*(.72+.35*mid); float wear=smoothstep(.12,.55,fbm(q*2.3)+.18); float mk=0.; vec3 mc=W3;
        if(uSt<.5||uSt>1.5) mk=max(mk,ln(ad,uHw-.28,.075)); 
        if(uSt>.5&&uSt<1.5){ mk=max(mk,ln(ad,uHw*.36,.07)*step(fract(s/9.),.34)); mk=max(mk,ln(ad,uHw-.3,.07)); }
        if(uSt>1.5&&uSt<2.5) mk=max(mk,ln(d,0.,.07)*step(fract(s/10.),.5));
        if(uSt>2.5&&uSt<3.5) mk=max(mk,ln(d,0.,.07)*step(fract(s/9.),.4));
        if(uSt>3.5){ float y=max(ln(d,.14,.055),ln(d,-.14,.055)); if(y>mk*.5&&ad<1.){ mk=y; mc=vec3(.80,.52,.10)*(.7+.4*mid); } }
        col=mix(col,mc,mk*wear*.92);
        if(uSt<2.5){ float ks=smoothstep(.010,.016,abs(vX.y)); float kb=step(uHw-.95,ad)*step(ad,uHw+.12)*ks; vec3 kc=mix(vec3(.62,.028,.03),vec3(.78),step(.5,fract(s/2.4))); col=mix(col,kc*(.62+.45*mid)*(1.-.25*rl),kb*step(.5,ks)); }
        float s0=uLoop>.5?(s>uL*.5?s-uL:s):(s>uL*.5?s-uL+120.:s-70.); if(ad<uHw-.35){ float ch=step(0.,s0)*step(s0,1.6); vec2 cc=floor(vec2(d/.4,s0/.4)); col=mix(col,mix(vec3(.03),vec3(.8),mod(cc.x+cc.y,2.)),ch*.95); 
          float gs=-s0-3.; float gi=floor(gs/8.); float gx=mod(gi,2.)<.5?-uHw*.42:uHw*.42; float gl=gs-gi*8.; float bx=ln(gl,.6,.06)*step(abs(d-gx),1.25)+ln(abs(d-gx),1.25,.05)*step(.6,gl)*step(gl,2.4); col=mix(col,vec3(.75),clamp(bx,0.,1.)*step(0.,gs)*step(gi,7.5)*(uLoop<.5?step(s,uL*.5):1.)*.9); }
        float pud=smoothstep(.40,.62,fbm(q*.13+11.)+.10*uRain-.25*rl*.6); gR=uWet*mix(.42,1.,pud); col*=mix(1.,.50,min(gR*1.2,1.)); diffuseColor.rgb=col;
        gN=texture2D(uN,q*.31).xyz*2.-1.; gN.xy*=(1.-smoothstep(12.,70.,ds))*mix(.9,.05,pud*uWet);
        if(uRain>.5&&ds<40.){ for(int k=0;k<2;k++){ vec2 g=q*(1.7+float(k)*.9),id=floor(g),f=fract(g)-.5; float h=h21(id+float(k)*17.),tt=fract(uTm*1.4+h); vec2 o=(vec2(h21(id+3.),h21(id+9.))-.5)*.5; float r=length(f-o); gN.xy+=normalize(f-o+1e-4)*sin((r-tt*.42)*42.)*exp(-abs(r-tt*.42)*20.)*(1.-tt)*.55*pud; } }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86-.12*rl,.09,smoothstep(.2,.95,gR));").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(gN.x,0.,-gN.y,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,vec3(0.,1.,0.))*(diffuseColor.rgb+vec3(.012)*gR);").replace("#include <dithering_fragment>","gl_FragColor.a=1.-min(gR,.98);")});this.roadMat=h;let u=n.hw;this.strip([[-s-.5,-.02],[-u,0],[-u*.5,.015],[0,.03],[u*.5,.015],[u,0],[s+.5,-.02]],h,{limit:1});let d=Ke(new ne({roughness:.85}),"verge"+a,p=>{Object.assign(p.uniforms,{uP:{value:i},uG:{value:(this.terrMat,null)},uWet:{value:c.wet}}),ci(p),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=uv;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec2 vR; uniform sampler2D uP; uniform float uWet; ${ii} ${Mn}`).replace("#include <map_fragment>",`float mid=fbm(vW.xz*.2); vec3 col=texture2D(uP,${a?"vec2(vR.x,vR.y)*.25":"vW.xz*.42"}).rgb*(.72+.45*mid)*${a?"vec3(.90,.89,.88)":o=="bigsur"?"vec3(.92,.80,.62)*.8":"vec3(.8,.8,.78)*.8"}; ${a?"col=mix(col,vec3(.5,.49,.47)*(.8+.3*mid),step(vR.x,"+(s+.85).toFixed(2)+"));":""} col*=1.-.4*uWet; diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.88,.35,uWet);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,vec3(0.,1.,0.))*diffuseColor.rgb;").replace("#include <dithering_fragment>","gl_FragColor.a=1.-uWet*.35;")}),f=p=>!n.B[p];for(let p of[-1,1])this.strip(a?[[s+.3,-.05],[s+.32,.14],[s+.85,.15],[u+6.4,.16],[u+6.6,-1.2]]:[[s,-.03],[s+1.2,-.02],[s+2.6,-.14],[s+4.2,-.9]],d,{side:p,limit:1,filter:f});this.barriers(s)}barriers(t){let e=this.track,i=this.city,n=this.name,s=document.createElement("canvas");s.width=2048,s.height=128;let a=s.getContext("2d");[["#0b0d12","#fff","MERIDIAN"],["#e4002b","#fff","VANTA TYRES"],["#f4f4f2","#0b0d12","NOEMA"],["#0a49c4","#fff","HELIOS OIL"],["#0b0d12","#ffd400","LUMO"],["#f4f4f2","#e4002b","KESTREL"]].forEach(([h,u,d],f)=>{let p=341.3333333333333;a.fillStyle=h,a.fillRect(f*p,0,p,128),a.fillStyle=u,a.font='italic 900 62px "Helvetica Neue",Arial,sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(d,f*p+p/2,68,p-30)});let c=new tn(s);c.colorSpace=Ne,c.wrapS=an,c.anisotropy=8;let l=(h,u,d={})=>Ke(new ne({side:Ae,roughness:.7,...d}),h,f=>{f.uniforms.uB={value:c},ci(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=uv;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec2 vR; uniform sampler2D uB; ${ii} ${Mn}`).replace("#include <map_fragment>",u).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,vec3(0.,.6,0.))*diffuseColor.rgb;")});if(i){let h=this.barMat=l("barC","float m=fbm(vW.xz*.8+vW.y*2.); vec3 col=vec3(.56,.55,.53)*(.7+.4*m); float jt=1.-smoothstep(.02,.05,abs(fract(vR.y/4.)-.5)*4.-1.98+2.*0.); vec2 q=vec2(vR.y/27.,(vR.x-.18)/.62); if(q.y>0.&&q.y<1.) col=texture2D(uB,q).rgb*(.72+.3*m); if(vR.x<.18) col*=.62; col*=.55+.45*smoothstep(0.,.25,vR.x); diffuseColor.rgb=col;"),u=this.fenMat=l("fence","vec2 g=abs(fract(vec2(vR.y,vR.x)/.13)-.5); float fw=max(fwidth(vR.y),fwidth(vR.x))/.13; float l=max(smoothstep(.42-fw*.5,.46,g.x),smoothstep(.42-fw*.5,.46,g.y)); float cov=mix(l,.16,smoothstep(.25,1.1,fw)); float post=step(abs(fract(vR.y/4.)-.5)*4.,.045); float top=step(abs(vR.x-3.1),.04); diffuseColor=vec4(vec3(.30,.31,.33),max(cov*.75,max(post,top))); ",{transparent:!0,depthWrite:!1,roughness:.4,metalness:.6});for(let d of[-1,1]){let f=this.strip([[t-.06,0,0],[t+.1,.25,.25],[t+.16,.92,.92],[t+.34,.92,.95],[t+.42,0,1]],h,{side:d,limit:1,mir:-d});f.castShadow=!0;let p=this.strip([[t+.26,.92,1],[t+.26,2.7,2.7],[t+.1,3.12,3.14]],u,{side:d,limit:1});p.renderOrder=3,p.receiveShadow=!1}}else{let h=this.barMat=l("rail","float m=fbm(vec2(vR.y*.7,vR.x*8.)); vec3 col=vec3(.62,.64,.66)*(.75+.35*m); diffuseColor.rgb=col;",{roughness:.42,metalness:.85}),u=l("wall","float m=fbm(vec2(vR.y*1.1,vR.x*2.3)); vec2 id=floor(vec2(vR.y/.62+.5*step(.5,fract(vR.x/.5)),vR.x/.25)); vec2 f=abs(fract(vec2(vR.y/.62+.5*step(.5,fract(vR.x/.5)),vR.x/.25))-.5); vec3 col=vec3(.42,.39,.35)*(.6+.6*h21(id))*(.7+.5*m); col*=1.-.6*smoothstep(.42,.49,max(f.x,f.y)); diffuseColor.rgb=col;"),d=(p,x)=>{let m=(e.hw+9)*p,g=this.hAt(e.X[x]-e.TZ[x]*m,e.Z[x]+e.TX[x]*m);return e.Y[x]-g},f=[-1,1].map(p=>{let x=new Uint8Array(e.n);for(let m=0;m<e.n;m++)x[m]=1;return x});this.rails=f;for(let p of[-1,1]){let x=b=>!e.B[b],m=n=="furka"&&p>0,g=m?this.strip([[t,0,0],[t+.02,.62,.62],[t+.4,.66,.9],[t+.42,-.6,2]],u,{side:p,limit:1,filter:x}):this.strip([[t+.1,.42,0],[t+.03,.49,.1],[t+.1,.56,.2],[t+.1,.6,.24],[t+.03,.67,.34],[t+.1,.74,.44]],h,{side:p,limit:1,filter:x});if(g.castShadow=!0,!m){let b=new Re(.1,.95,.14),_=[],y=new Kt;for(let M=0;M<e.n;M+=2)if(x(M)){let v=(t+.18)*p,w=e.K[M];if(Math.abs(w)>.01&&Math.sign(w)==p&&Math.abs(v)>.86/Math.abs(w))continue;_.push(y.clone().makeRotationY(Math.atan2(e.TX[M],e.TZ[M])).setPosition(e.X[M]-e.TZ[M]*v,e.Y[M]+.24,e.Z[M]+e.TX[M]*v))}let A=new Ai(b,new ne({color:7171952,roughness:.6,metalness:.5}),_.length);_.forEach((M,v)=>A.setMatrixAt(v,M)),A.frustumCulled=!1,this.group.add(A)}}}}async props(t,e){let i=this.track,n=this.C,s=n.lamp>.3,a=this.scene,o=new Kt,c=new He,l=new F(0,1,0),h=new F,u=new F(1,1,1),d=this.M.treeTypes,f={palm:[.992,.65],plane:[.991,.82],spruce:[.991,.49],cypress:[.626,.99],zelkova:[.991,.82],pine:[.747,.99]},p=t.tree.length/5;this.treeMats=[];let x={noon:[1.15,1.25,1.4],morning:[1.05,1.08,1.12],golden:[1.15,1,1.02],dusk:[.42,.38,.52],night:[.016,.02,.034],rain:[.95,1,1.06]}[this.tod];for(let g=0;g<d.length;g++){let b=await Ce(`tex/t_${d[g]}.webp`,{srgb:!0}),_=[];for(let S=0;S<p;S++)t.tree[S*5+4]==g&&S%10/10<this.q.trees+.01&&_.push(t.tree[S*5],t.tree[S*5+1],t.tree[S*5+2],t.tree[S*5+3]/f[d[g]][0]);if(!_.length)continue;let y=new Ts;y.setAttribute("position",new Ht([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),y.setAttribute("uv",new Ht([0,1,1,1,1,0,0,0],2)),y.setIndex([0,1,2,0,2,3]),y.setAttribute("iP",new Ii(new Float32Array(_),4)),y.instanceCount=_.length/4;let A=S=>`attribute vec4 iP; varying vec2 vUv; varying vec3 vFogP; varying vec3 vW; varying vec3 vC; varying float vH; uniform float tm; void main(){ vUv=uv; vH=fract(iP.x*.37+iP.z*.71); if(vH>.5) vUv.x=1.-vUv.x; vec3 r=${S?"normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]))":"normalize(vec3(-(cameraPosition.z-iP.z),0.,cameraPosition.x-iP.x))*-1."}; float sw=sin(tm*1.3+iP.x)*.012*position.y*position.y*iP.w; vec3 p=iP.xyz+r*(position.x*iP.w*(.92+.16*vH)+sw)+vec3(0.,position.y*iP.w,0.); vW=p; vC=vec3(0.); vec4 mv=viewMatrix*vec4(p,1.); vFogP=mv.xyz; gl_Position=projectionMatrix*mv; }`,M={map:{value:b},tm:this.time,amb:{value:new F(...x)},sc:{value:new F(...n.sun).multiplyScalar(n.I*.36)},sd:{value:this.sunDir},fogColor:{value:a.fog.color},fogDensity:{value:a.fog.density},...Mr,uLM:di.light,uLA:di.area,uLK:di.amt},v=new ye({uniforms:M,side:Ae,vertexShader:A(0),fragmentShader:`varying vec2 vUv; varying vec3 vFogP,vW; varying float vH; uniform sampler2D map; uniform vec3 amb,sc,sd,fogColor,uFogSun,uSunV; uniform float fogDensity; ${ii} void main(){ vec4 t=texture2D(map,vUv); float a=t.a; float lod=length(fwidth(vUv))*1024.; a=(a-.45)/max(fwidth(a),.08)+.5; if(a<.4) discard; vec3 V=normalize(cameraPosition-vW); vec3 R=normalize(vec3(-V.z,0.,V.x)); float x=(vUv.x*2.-1.)*(vH>.5?-1.:1.); vec3 n=normalize(V*(1.-.7*x*x)+R*-x*.9+vec3(0.,.9-1.5*vUv.y+.5,0.)); float l=dot(n,sd); float dl=max(l*.65+.35,0.); float tr=pow(max(dot(-V,sd),0.),4.)*.5; vec3 al=t.rgb*(.82+.36*vH); al=mix(al,al*al*1.6,.35); vec3 c=al*(amb*(.55+.45*n.y+.3)+sc*(dl*dl+tr)); vec3 lp=lampLight(vW,vec3(0.,.4,0.)); c+=al*lp*1.4*exp(-max(vUv.y<.0?0.:(1.-vUv.y)*6.-3.,0.)*.4);
        float fd=length(vFogP),ff=1.-exp(-fd*fogDensity); c=mix(c,fogColor+uFogSun*pow(max(dot(vFogP/fd,uSunV),0.),6.),ff); gl_FragColor=vec4(c,1.); }`});v.isTree=!0;let w=new Ct(y,v);w.frustumCulled=!1,w.castShadow=this.tod!="night",w.customDepthMaterial=new ye({uniforms:M,side:Ae,vertexShader:A(1),fragmentShader:"varying vec2 vUv; uniform sampler2D map; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(1.); }"}),this.group.add(w)}let m=t.lamp.length/4;if(m>4){let g=new wi(.055,.09,7.6,8);g.translate(0,3.8,0);let b=new Re(.07,.07,2.3);b.translate(0,7.55,1.1);let _=new Re(.26,.09,.75);_.translate(0,7.5,2.1);let y=Ke(new ne({color:2369323,roughness:.5,metalness:.7}),"pole",v=>0),A=new ai({color:s?new Pt(...{mc:[1,.72,.42],ny:[1,.8,.55],tk:[.92,.95,1]}[e]||[1,.8,.6]).multiplyScalar(18):new Pt(.5,.5,.5)}),M=[];for(let[v,w]of[[g,y],[b,y],[_,A]]){let S=new Ai(v,w,m);for(let T=0;T<m;T++)c.setFromAxisAngle(l,t.lamp[T*4+3]),S.setMatrixAt(T,o.compose(h.set(t.lamp[T*4],t.lamp[T*4+1],t.lamp[T*4+2]),c,u));S.castShadow=w==y&&!s,S.frustumCulled=!1,this.group.add(S)}if(s){for(let v=0;v<m;v++){let w=t.lamp[v*4+3];M.push(t.lamp[v*4]+Math.sin(w)*2.1,t.lamp[v*4+1]+7.4,t.lamp[v*4+2]+Math.cos(w)*2.1)}this.glow(M,A.color.clone().multiplyScalar(.02),2.6)}}if(t.board.length){let g=["noema","neon","tour","lumo","vanta"],b=t.board.length/7;for(let _=0;_<5;_++){let y=[];for(let S=0;S<b;S++)t.board[S*7+6]==_&&y.push(S);if(!y.length)continue;let A=await Ce(`tex/b_${g[_]}.webp`,{srgb:!0,flip:!0}),M=new ai({map:A,color:new Pt().setScalar(s?2.6:1.5*Math.min(1,n.env))}),v=new Ai(new Qe(1,1),M,y.length),w=new Ai(new Re(1.03,1.04,1),new ne({color:723982,roughness:.6}),y.length);y.forEach((S,T)=>{let[I,E,C,L,N,z]=t.board.subarray(S*7,S*7+7);c.setFromAxisAngle(l,L),v.setMatrixAt(T,o.compose(h.set(I,E,C),c,new F(N,z,1))),w.setMatrixAt(T,o.compose(h.set(I-Math.sin(L)*.22,E,C-Math.cos(L)*.22),c,new F(N,z,.4)))}),v.frustumCulled=w.frustumCulled=!1,this.group.add(v,w)}}await this.start(),this.name=="monaco"&&await this.harbour()}glow(t,e,i){let n=new te;n.setAttribute("position",new Ht(t,3));let s=new ye({transparent:!0,depthWrite:!1,blending:Rs,uniforms:{c:{value:e},s:{value:i},h:{value:900}},vertexShader:"uniform float s,h; void main(){ vec4 m=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(s*h/-m.z,220.); gl_Position.z-=.002*gl_Position.w; }",fragmentShader:"uniform vec3 c; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=pow(max(1.-r,0.),2.6); gl_FragColor=vec4(c*a*14.,0.); }"}),a=new dn(n,s);return a.frustumCulled=!1,a.renderOrder=5,this.group.add(a),a}frame(t,e,i=0){let n=this.track.at(t,e);return{p:new F(n.x,n.y+i,n.z),a:Math.atan2(n.tx,n.tz)}}async start(t){let e=this.track,i=this.hwR;!e.loop&&t===void 0&&await this.start(e.L-120);let n=t??(e.loop?0:70),s=new Ge,a=this.frame(n+1,0);s.position.copy(a.p),s.rotation.y=a.a+Math.PI,this.group.add(s);let o=new ne({color:1382172,roughness:.45,metalness:.8}),c=this.C.lamp>.3,l=(m,g,b,_,y,A,M=o)=>{let v=new Ct(new Re(m,g,b),M);return v.position.set(_,y,A),v.castShadow=v.receiveShadow=!0,s.add(v),v},h=i+1.1;for(let m of[-1,1])for(let g of[-.45,.45])for(let b of[0,.7])l(.09,7.6,.09,m*(h+b),3.8,g);for(let m of[6.1,7.6])for(let g of[-.45,.45])l(h*2+1.5,.09,.09,0,m,g);for(let m=-h;m<=h;m+=1.3){let g=l(.05,1.95,.05,m+.6,6.85,.45);g.rotation.z=.72;let b=l(.05,1.95,.05,m+.6,6.85,-.45);b.rotation.z=-.72}let u=document.createElement("canvas");u.width=1024,u.height=128;let d=u.getContext("2d");d.fillStyle="#05060a",d.fillRect(0,0,1024,128);let f=d.createLinearGradient(0,0,1024,0);f.addColorStop(0,"#ff2d2d"),f.addColorStop(1,"#ff9a2d"),d.fillStyle=f,d.fillRect(0,118,1024,10),d.fillStyle="#fff",d.font='italic 900 88px "Helvetica Neue",Arial,sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillText("MERIDIAN  GRAND TOUR",512,62,980);let p=new tn(u);p.colorSpace=Ne;let x=new ai({map:p,color:new Pt().setScalar(c?2:1.3)});for(let m of[.55,-.55]){let g=new Ct(new Qe(h*2-.4,(h*2-.4)/8),x);g.position.set(0,6.9,m),m<0&&(g.rotation.y=Math.PI),s.add(g)}t===void 0&&(this.lampsR=[]);for(let m=0;m<5&&t===void 0;m++){l(.62,.95,.28,(m-2)*.85,5.35,.5);let g=new ai({color:1704450}),b=new Ct(new Bi(.23,20),g);b.position.set((m-2)*.85,5.35,.65),s.add(b),this.lampsR.push(g)}if(this.city)try{let m=await Ce("tex/crowd.webp",{srgb:!0,repeat:!0,flip:!0}),g=Ke(new ne({map:m,roughness:1,side:Ae}),"crowd",_=>{ci(_),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; ${ii}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=(lampLight(vW,vec3(0.,.6,0.))*1.2+vec3(.18,.17,.2)*min(uLK,1.))*diffuseColor.rgb;")}),b=this.name=="nyc"?[-34,20,70]:[-40,-8];for(let _ of[-1,1])for(let y of b){let A=e.at(n+y,_*(i+1.6)),M=Math.atan2(A.tx,A.tz),v=new Ge;v.position.set(A.x,A.y,A.z),v.rotation.y=M+(_>0?Math.PI/2:-Math.PI/2);let w=26,S=new Ct(new Qe(w,5.6),g);S.geometry.attributes.uv.array.forEach((C,L,N)=>{L%2==0&&(N[L]=C*2)}),S.rotation.x=-.62,S.position.set(0,3.5,-2.1),v.add(S),new Ct(new Re(w,1.1,.1),this.barMat||o).position.set(0,.7,-.05);let I=new Ct(new Re(w,6.2,.12),o);I.position.set(0,3.1,-4.2);let E=new Ct(new Re(w,.1,4.6),o);E.position.set(0,7.6,-2.4),E.rotation.x=.08;for(let C of[-w/2,0,w/2]){let L=new Ct(new Re(.12,7.6,.12),o);L.position.set(C,3.8,-4.1),v.add(L)}I.castShadow=E.castShadow=!0,v.add(I,E),this.group.add(v)}}catch(m){console.warn("crowd",m.message)}}startLights(t){this.lampsR?.forEach((e,i)=>e.color.setRGB(...i<t?[16,.35,.2]:[.05,.004,.004]))}water(){let t=this.C,e=this.seaMat=Ke(new ne({color:new Pt(...this.tod=="night"?[.004,.008,.014]:this.name=="monaco"?[.012,.075,.105]:[.012,.06,.085]),roughness:.06,metalness:0,envMapIntensity:1}),"sea",s=>{s.uniforms.tm=this.time,ci(s),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float tm; ${Mn} float wv(vec2 p){ float a=0.; a+=vn(p*.10+vec2(tm*.16,tm*.09))*1.5; a+=vn(p*.27-vec2(tm*.21,-tm*.13))*.7; a+=vn(p*.8+vec2(-tm*.5,tm*.4))*.26; a+=vn(p*2.3+tm*.7)*.09; return a; }`).replace("#include <normal_fragment_maps>","{ float ds=length(vViewPosition),e=.12+ds*.002; vec2 p=vW.xz; float h=wv(p); vec3 n=normalize(vec3(h-wv(p+vec2(e,0.)),e*2.6,h-wv(p+vec2(0.,e)))); n=normalize(mix(n,vec3(0,1,0),smoothstep(300.,2600.,ds)*.82)); normal=normalize((viewMatrix*vec4(n,0.)).xyz); }").replace("#include <roughnessmap_fragment>","float roughnessFactor=.05+.22*smoothstep(80.,1500.,length(vViewPosition));").replace("#include <dithering_fragment>","gl_FragColor.a=1.;")}),i=this.track,n=new Ct(new Bi(14e3,64),e);n.rotation.x=-Math.PI/2,n.position.set(i.X[0],.15,i.Z[0]),n.receiveShadow=!1,this.group.add(n)}bridges(){let t=this.track,e=this.hwR,i=Ke(new ne({color:10722446,roughness:.85}),"conc",s=>{ci(s),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; ${Mn}`).replace("#include <map_fragment>","diffuseColor.rgb*=.62+.5*fbm(vW.xz*.25+vW.y*.3)-.12*vn(vec2(vW.x+vW.z,vW.y*.08)*1.6);")});this.strip([[-e-.5,-1.6,0],[-e-.7,-.1,1],[-e-.5,.95,2],[-e-.15,.95,3],[-e-.1,0,4]],i,{filter:s=>t.B[s]}).castShadow=!0,this.strip([[e+.1,0,0],[e+.15,.95,1],[e+.5,.95,2],[e+.7,-.1,3],[e+.5,-1.6,4]],i,{filter:s=>t.B[s]}).castShadow=!0,this.strip([[e+.5,-1.6,0],[-e-.5,-1.6,1]],i,{filter:s=>t.B[s]});let n=0;for(;n<t.n;){if(!t.B[n]){n++;continue}let s=n;for(;n<t.n&&t.B[n];)n++;let a=n-1,o=(a-s)*t.ds,c=[];for(let m=s;m<=a;m++)c.push(this.hAt(t.X[m],t.Z[m]));let l=Math.min(...c),h=t.Y[s+a>>1],u=o*.52,d=(s+a)/2*t.ds,f=Math.min(h-l-14,u*.42),p=m=>h-2.6-f*Math.pow(Math.abs(m),2.05),x=(m,g,b,_,y,A)=>{if(_-b<.5)return;let M=t.at(m,g),v=new Ct(new Re(y,_-b,A),i);v.position.set(M.x,(b+_)/2,M.z),v.rotation.y=Math.atan2(M.tx,M.tz),v.castShadow=v.receiveShadow=!0,this.group.add(v)};for(let m=s*t.ds+3;m<a*t.ds;m+=6.6){let g=(m-d)/(u*.5),b=t.at(m),_=this.hAt(b.x,b.z)-2,y=Math.abs(g)<1?p(g):_;for(let A of[-e+.9,e-.9])x(m,A,y,b.y-1.5,.9,.7);x(m,0,b.y-2.5,b.y-1.5,e*2-1,.5)}for(let m of[-e+.9,e-.9])for(let g=-20;g<20;g++){let b=g/20,_=(g+1)/20,y=d+b*u/2,A=d+_*u/2,M=t.at(y,m,{}),v=t.at(A,m,{}),w=p(b),S=p(_),T=Math.hypot(v.x-M.x,S-w,v.z-M.z),I=new Ct(new Re(1.5,1.7+.8*Math.abs(b),T+.3),i);I.position.set((M.x+v.x)/2,(w+S)/2,(M.z+v.z)/2),I.lookAt(v.x,S,v.z),I.castShadow=!0,this.group.add(I)}for(let m of[-1,1])for(let g of[-e+.9,e-.9]){let b=d+m*u/2,_=t.at(b,g);x(b,g,this.hAt(_.x,_.z)-3,_.y-1.5,2.2,3)}}}async harbour(){try{let t=await bn("world/yacht.msh"),e=t.parts[0],i=await Ce("world/yacht.webp",{srgb:!0}),n=new te,s=new We(new Uint16Array(e.vb.buffer),8),a=new We(new Int8Array(e.vb.buffer),16);n.setAttribute("position",new ri(s,3,0,!0)),n.setAttribute("normal",new ri(a,3,8,!0)),n.setAttribute("uv",new ri(s,2,6,!0)),n.setIndex(new le(e.ib,1));let o=[],c=this.track,l=[38,46,30,54,34,62,42];for(let m=0;m<c.n&&o.length<34;m+=9)for(let g of[-1,1])for(let b of[58,104]){let _=c.at(m*c.ds,b*g),y=l[o.length%7],A=(S,T)=>this.hAt(S,T)<-3;if(!A(_.x,_.z)||o.some(S=>(S[0]-_.x)**2+(S[1]-_.z)**2<46**2))continue;let M=Math.atan2(_.tx,_.tz)+(b>80?.25:Math.PI/2),v=Math.sin(M)*y*.55,w=Math.cos(M)*y*.55;A(_.x+v,_.z+w)&&A(_.x-v,_.z-w)&&o.push([_.x,_.z,y,M])}if(!o.length)return;let h=Ke(new ne({map:i,roughness:.3,metalness:.05,emissiveMap:i,emissive:this.C.lamp>.3?3813926:0}),"yacht",m=>0),u=new Ai(n,h,o.length),d=new Kt,f=new He,p=new F(0,1,0),x=new F(...e.lo);o.forEach(([m,g,b,_],y)=>{f.setFromAxisAngle(p,_+Math.PI/2+(y%2?Math.PI:0));let A=b/t.meta.L;d.compose(x.clone().multiplyScalar(A).applyQuaternion(f).add(new F(m,0,g)),f,new F().setScalar(e.sc*A)),u.setMatrixAt(y,d)}),u.castShadow=!0,u.frustumCulled=!1,this.group.add(u)}catch(t){console.warn("yacht",t.message)}}update(t,e){this.time.value+=t,this.dome.position.copy(e.position),Mr.uSunV.value.copy(this.sunDir).transformDirection(e.matrixWorldInverse)}dispose(){this.scene.traverse(t=>{if(t.geometry?.dispose(),t.material)for(let e of[].concat(t.material))e.dispose?.()}),this.sun?.dispose(),this.scene.environment?.dispose()}};var Ye=(r,t,e)=>r<t?t:r>e?e:r,bb=(r,t,e)=>r+(t-r)*e,_b=r=>{let t=1.55*r;return Math.sin(1.42*Math.atan(t-.12*(t-Math.atan(t))))},ke=[{id:"c0",name:"Stallion 390",cls:"Vintage",year:1967,price:0,m:1420,kw:239,tq:579,idle:800,red:6e3,gears:[2.78,1.93,1.36,1,.82],fd:3.45,mu:1.12,cd:.82,clA:-.05,dr:1,fb:.55,h:.54,brk:9.2,cyl:8,snd:"v8",turbo:0,colors:["#8a0f14","#0c1f3f","#0f3a24","#c9a227","#e9e6dd","#111214"]},{id:"c6",name:"Albion GT",cls:"Vintage",year:1961,price:9e3,m:1230,kw:230,tq:420,idle:850,red:6200,gears:[2.95,1.86,1.28,1,.84],fd:3.31,mu:1.14,cd:.68,clA:-.04,dr:1,fb:.5,h:.5,brk:9.4,cyl:6,snd:"i6",turbo:0,colors:["#123524","#7d1a1f","#b9bec3","#1b2a49","#d8c9a3","#0b0b0c"]},{id:"c1",name:"Kaido RZ",cls:"Tuner",year:1998,price:18e3,m:1390,kw:405,tq:610,idle:950,red:8200,gears:[3.21,1.93,1.37,1.05,.82,.68],fd:3.7,mu:1.32,cd:.78,clA:1,dr:.62,fb:.55,h:.47,brk:11,cyl:6,snd:"i6",turbo:1,colors:["#5a1fb0","#0b57d0","#e8ecef","#ff5a00","#101114","#a5f01d"]},{id:"c2",name:"Falke RS",cls:"Sport",year:2023,price:42e3,m:1435,kw:385,tq:480,idle:950,red:9e3,gears:[3.75,2.38,1.72,1.34,1.08,.88],fd:3.8,mu:1.45,cd:.72,clA:1.6,dr:1,fb:.39,h:.45,brk:12.4,cyl:6,snd:"flat6",turbo:0,colors:["#1fa35b","#f2f2ee","#ffc400","#d0121b","#2b6fd6","#17181b"]},{id:"c4",name:"Vento S",cls:"Supercar",year:2020,price:68e3,m:1410,kw:530,tq:770,idle:900,red:8e3,gears:[3.08,2.19,1.63,1.29,1.03,.84,.69],fd:4.1,mu:1.47,cd:.7,clA:1.5,dr:1,fb:.42,h:.44,brk:12.8,cyl:8,snd:"v8f",turbo:1,colors:["#c1121f","#f6c700","#e8e8e6","#0a2a66","#5b0a12","#101012"]},{id:"c3",name:"Tormenta V12",cls:"Supercar",year:2022,price:95e3,m:1550,kw:574,tq:720,idle:1e3,red:8700,gears:[3.91,2.44,1.81,1.46,1.19,.97,.84],fd:3.55,mu:1.5,cd:.74,clA:1.9,dr:.68,fb:.43,h:.44,brk:13,cyl:12,snd:"v12",turbo:0,colors:["#9bd400","#ff7a00","#f2d400","#f1f1ee","#5b2aa8","#0e0f11"]},{id:"c5",name:"Nyx Hyper",cls:"Hypercar",year:2031,price:165e3,m:1180,kw:860,tq:1050,idle:1100,red:11e3,gears:[3.6,2.4,1.8,1.44,1.2,1.02,.88],fd:3.9,mu:1.62,cd:.82,clA:3.4,dr:.8,fb:.44,h:.37,brk:15,cyl:12,snd:"v12",turbo:0,colors:["#0e7c86","#c8ced6","#b0171f","#1a1b20","#d9a441","#3a49ff"]},{id:"c7",name:"LM-X",cls:"Prototype",year:2030,price:24e4,m:1030,kw:520,tq:700,idle:1200,red:9400,gears:[3,2.15,1.68,1.37,1.14,.97,.85],fd:3.7,mu:1.75,cd:.92,clA:4.6,dr:1,fb:.47,h:.34,brk:17,cyl:8,snd:"v8f",turbo:1,colors:["#e30613","#f4f4f2","#0b3fa8","#111215","#ff8a00","#00a19b"]}],Tr={engine:[2500,7e3,16e3],turbo:[4e3,11e3,24e3],gearbox:[2e3,5500],tyres:[2200,6500,14e3],brakes:[1800,5e3],weight:[3e3,9e3,2e4],aero:[2800,8e3],nitro:[5e3,12e3]};function kn(r,t={}){let e={...r,gears:[...r.gears]},i=s=>t[s]||0,n=1+.07*i("engine")+.08*i("turbo");return e.kw*=n,e.tq*=1+.05*i("engine")+.09*i("turbo"),e.red*=1+.015*i("engine"),e.m*=1-.035*i("weight"),e.mu*=1+.045*i("tyres"),e.brk*=1+.08*i("brakes")+.03*i("tyres"),e.clA+=.45*i("aero"),e.cd+=.012*i("aero"),e.shift=[.24,.13,.06][i("gearbox")],e.nitro=i("nitro"),i("turbo")&&(e.turbo=1),e.pi=Math.round(yb(e)),e}var yb=r=>100*(1.9*Math.log2(1+r.kw/r.m*2.2)+2.2*(r.mu-.8)+.14*r.clA+.05*r.brk),cu=r=>Math.cbrt(2*r.kw*900/(1.2*r.cd))*3.6,tl=class{constructor(t,e,i){this.sp=t,this.tr=i;let n=e.wheels.f.y,s=e.wheels.r.y,a=Math.abs(n-s);this.a=a*(1-t.fb),this.b=a*t.fb,this.wb=a,this.off=-(n+s)/2-(this.b-this.a)/2,this.tw=e.wheels.f.xi+e.wheels.f.xo,this.Rf=e.wheels.f.r,this.Rr=e.wheels.r.r,this.W=e.W,this.Ln=e.L,this.Iz=t.m*(this.a*this.b)*.92,this.wI=1.3,this.w=[0,0,0,0],this.sl=[0,0,0,0],this.sk=[0,0,0,0],this.Fz=[0,0,0,0],this.p={},this.x=this.z=this.y=this.h=this.vx=this.vz=this.r=0,this.yv=0,this.ax=this.ay=0,this.gear=1,this.rpm=t.idle,this.sh=0,this.thr=this.brk=this.st=this.hb=0,this.steer=0,this.auto=!0,this.assist=1,this.nos=1,this.useNos=!1,this.boost=0,this.pitch=this.roll=this.pv=this.rv=this.heave=this.hv=0,this.wet=0,this.hit=0,this.i=-1,this.lap=0,this.gvy=0,this.lf=1,this.air=!1,this.sf=0}place(t,e){let i=this.tr.at(t,e);this.x=i.x,this.z=i.z,this.y=i.y,this.h=Math.atan2(i.tx,i.tz),this.vx=this.vz=this.r=this.yv=0,this.w.fill(0),this.gear=1,this.rpm=this.sp.idle,this.i=i.i,this.tr.proj(this.x,this.z,this.i,this.p),this.pg=void 0,this.steer=0,this.sh=0}get speed(){return Math.hypot(this.vx,this.vz)}torque(t){let e=this.sp,i=t/e.red,n=e.turbo?.55:.68,s=i<n?bb(e.turbo?.45:.62,1,Math.pow(Ye(i/n,0,1),e.turbo?1.8:1)):1,a=t*Math.PI/30,o=e.kw*1e3/Math.max(a,1);return s=Math.min(s*e.tq,o*(i>.93?1-(i-.93)*1.2:1)),e.turbo&&(s*=.72+.28*this.boost),this.nosOn&&(s*=1.32+.1*e.nitro),i>1.005?0:s}step(t){let e=this.sp,i=this.tr,n=this.p,s=Math.sin(this.h),a=Math.cos(this.h),o=this.vx*s+this.vz*a,c=this.vx*a-this.vz*s,l=Math.abs(o);i.proj(this.x,this.z,this.i,n),this.i=n.i;let h=e.mu*(1-.26*this.wet),u=.6*e.clA*o*o,d=h*(9.81+u/e.m),f=Math.min(.58,this.wb*d/Math.max(o*o,9)+(this.assist?.085:.14)),p=this.st*f,x=l>4&&o>0?Math.atan2(c,o):0;this.assist&&(p+=Ye(x,-.5,.5)*.75);let m=(4.2-2.2*Math.min(l/70,1))*t;this.steer+=Ye(Ye(p,-.62,.62)-this.steer,-m,m);let g=this.Rr,b=e.dr>=1?(this.w[2]+this.w[3])/2:(this.w[0]+this.w[1]+this.w[2]+this.w[3])/4,_=this.gear>0?e.gears[this.gear-1]*e.fd:this.gear<0?-3.2*e.fd:0,y=Math.abs(b*_)*30/Math.PI;this.sh>0&&(this.sh-=t,this.sh<=0&&(this.sf=1));let A=Math.min(e.red*.55,4800),M=this.thr,v=this.brk;if(this.locked?this.rpm+=(e.idle+M*(e.red*.62-e.idle)-this.rpm)*Math.min(1,t*5):this.sh>0?this.rpm+=(Math.max(y,e.idle)-this.rpm)*Math.min(1,t*14):this.rpm=Math.max(y,e.idle+M*Math.max(0,A-e.idle)*(l<14?1:0)),this.rpm=Math.min(this.rpm,e.red*1.03),this.auto&&this.sh<=0&&!this.locked){let et=o/g*30/Math.PI*e.fd;this.gear>0&&this.gear<e.gears.length&&(et*e.gears[this.gear-1]>e.red*(M>.6?.955:.62)||y>e.red*.985&&et*e.gears[this.gear-1]>e.red*.72)?this.shift(1):this.gear>1&&et*e.gears[this.gear-2]<e.red*(M>.8?.8:v>.3?.72:.5)&&this.shift(-1)}this.boost+=((e.turbo?M*Ye((this.rpm-2200)/2500,0,1):0)-this.boost)*Math.min(1,t*(M>.3?3.2:7)),this.nosOn=this.useNos&&e.nitro&&this.nos>0&&M>.5,this.nosOn?this.nos=Math.max(0,this.nos-t/(3+1.5*e.nitro)):this.nos=Math.min(1,this.nos+t/26);let S=(this.sh>0||this.locked?0:this.torque(this.rpm)*M-(1-M)*(.1+.16*this.rpm/e.red)*e.tq*.55*(this.gear&&l>2?1:0))*_*.9,T=n.g*(s*n.tx+a*n.tz),I=n.g*(this.vx*n.tx+this.vz*n.tz);this.pg===void 0&&(this.pg=I);let E=(I-this.pg)/t;this.pg=I,this.gvy+=(Ye(E,-30,30)-this.gvy)*Math.min(1,t*14),this.air?(this.yv-=9.81*t,this.y+=this.yv*t,this.y<=n.y&&(this.y=n.y,this.hv-=Math.min(3,Math.abs(this.yv-I))*.5,this.land=Math.abs(this.yv-I),this.air=!1)):(this.y=n.y,this.yv=I,this.gvy<-9.81*1.05&&l>15&&(this.air=!0));let C=this.lf=this.air?0:Ye(1+this.gvy/9.81,.15,2.2),L=e.m*9.81*C,N=e.m*this.ax*e.h/this.wb,z=e.m*this.ay*e.h/this.tw,B=u*.44,V=u*.56,G=.56,j=L*e.fb+B-N,nt=L*(1-e.fb)+V+N,st=this.Fz;st[0]=j/2-z*G,st[1]=j/2+z*G,st[2]=nt/2-z*(1-G),st[3]=nt/2+z*(1-G);let St=0,X=0,lt=0,ft=Math.cos(this.steer),It=Math.sin(this.steer),vt=1-e.dr,Ot=v*e.brk*e.m*this.Rf*.5,ge=[0,0];ge[0]=(this.w[0]-this.w[1])*60,ge[1]=(this.w[2]-this.w[3])*90;let zt=0;for(let et=0;et<4;et++){let ct=et<2,ht=et%2==0,Xt=ct?this.a:-this.b,Dt=(ht?1:-1)*this.tw/2,Yt=ct?this.Rf:g,re=this.air?0:Math.max(st[et],0),fe=o-this.r*Dt,k=c+this.r*Xt,Pe=ct?ft*fe+It*k:fe,se=ct?ft*k-It*fe:k,xe=Math.max(Math.abs(Pe),2.5),ut=(this.w[et]*Yt-Pe)/xe,Fe=se/xe,Gt=h*(1.03-.035*(re/(e.m*2.45)-1))*(ct?1:1.035),jt=.105,D=ct?.125:.115,R=ut/jt,H=Fe/D,it=Math.hypot(R,H)+1e-6,tt=Gt*re*_b(it),pt=tt*R/it,xt=-tt*H/it;l<1.2&&Math.abs(se)<1.2&&(xt=-se*re*.25);let J=S*(ct?vt:e.dr)/2;this.assist&&J*ut>0&&Math.abs(ut)>.085&&l>2&&(J*=Ye(1-(Math.abs(ut)-.085)*11,.06,1)),J-=(ct?vt?ge[0]:0:ge[1])*(ht?1:-1);let Z=Ot*(ct?.64:.36)*.5*2;this.assist>-1&&ut<-.1&&l>4&&(Z*=Ye(1+(ut+.1)*9,.1,1)),this.hb&&!ct&&(Z=5200);let bt=this.wI+(ct?vt?.4:0:.5)+(this.sh>0||!_?0:.09*_*_/4*(ct?vt:e.dr)),Lt=Math.max(0,tt/(it*jt*xe)*Yt),U=this.w[et]+t*(J-Yt*pt)/(bt+t*Yt*Lt),Y=Z*t/bt,rt=Pe/Yt;Z>0&&(Math.abs(U)<=Y&&Math.abs(Pe)<1?U=0:U-=Ye(U,-Y,Y)),this.w[et]=U,this.locked&&(pt=0,this.w[et]=0),this.sl[et]=it,this.sk[et]=re>50?Math.max(0,Math.hypot(ut*xe,se)-1.2)*Ye((it-1)*1.6,0,1):0;let dt=ct?pt*ft-xt*It:pt,_t=ct?pt*It+xt*ft:xt;St+=dt,X+=_t,lt+=Xt*_t-Dt*dt}if(Mb(v,M,l)&&(St-=o*e.m*6,X-=c*e.m*6,this.r*=1-6*t),St-=.6*e.cd*o*Math.abs(o)+(this.locked?0:190*Math.tanh(o))+e.m*9.81*T*(this.air||this.locked?0:1),X-=1.1*c*Math.abs(c),this.assist&&l>6){let et=Ye(this.steer*o/this.wb,-d/Math.max(o,5)*1.05,d/Math.max(o,5)*1.05);lt+=(et-this.r)*this.Iz*(2.2+1.5*Math.abs(x))}let Zt=St/e.m,Qt=X/e.m;this.ax+=(Zt-this.ax)*Math.min(1,t*16),this.ay+=(Qt-this.ay)*Math.min(1,t*16),this.vx+=(Zt*s+Qt*a)*t,this.vz+=(Zt*a-Qt*s)*t,this.r+=lt/this.Iz*t,this.locked&&(this.vx=this.vz=this.r=0),this.x+=this.vx*t,this.z+=this.vz*t,this.h+=this.r*t,this.u=o,this.v=c,this.beta=x;let Q=95,ot=11;this.pv+=(-Q*this.pitch-ot*this.pv-this.ax*.165)*t,this.pitch+=this.pv*t,this.rv+=(-Q*this.roll-ot*this.rv+this.ay*.21)*t,this.roll+=this.rv*t,this.hv+=(-140*this.heave-13*this.hv-(C-1)*3.2-u/e.m*.25)*t,this.heave=Ye(this.heave+this.hv*t,-.07,.1),this.walls()}shift(t){let e=this.gear+t;return this.sh>0||e>this.sp.gears.length||e<-1||t<0&&e>0&&Math.abs(this.speed/this.Rr*30/Math.PI*this.sp.fd*this.sp.gears[e-1])>this.sp.red*1.06?!1:(this.gear=e,this.sh=this.sp.shift||.24,this.shifted=t,!0)}impulse(t,e,i,n,s,a,o){let c=t-this.x,l=e-this.z,h=this.vx+this.r*l,u=this.vz-this.r*c,d=h*i+u*n;if(d>=0)return 0;let f=l*i-c*n,p=this.sp.m,x=-(1+s)*d/(1/p+f*f/this.Iz);this.vx+=x*i/p,this.vz+=x*n/p,this.r+=x*f/this.Iz;let m=-n,g=i,b=h*m+u*g,_=l*m-c*g,y=Ye(-b/(1/p+_*_/this.Iz),-a*x,a*x);return this.vx+=y*m/p,this.vz+=y*g/p,this.r+=y*_/this.Iz,-d}walls(){let t=this.p,e=this.tr,i=e.limit;if(Math.abs(t.d)<i-this.Ln*.56)return;let n=Math.sin(this.h),s=Math.cos(this.h),a=this.Ln*.46,o=this.W*.5;for(let[c,l]of[[a,o],[a,-o],[-a,o],[-a,-o]]){let h=this.x+n*c+s*l,u=this.z+s*c-n*l,d=e.proj(h,u,this.i,this._q||(this._q={})),f=Math.abs(d.d)-i;if(f>0){let p=Math.sign(d.d),x=d.tz*p,m=-d.tx*p,g=this.impulse(h,u,x,m,.18,.22);this.x+=x*f,this.z+=m*f,g>.6&&(this.hit=Math.max(this.hit,g),this.hx=h,this.hz=u),this.scr=Math.max(this.scr||0,this.speed>4?1:0),this.sx=h,this.sz=u}}if(!e.loop){let c=t.s;if(c<6||c>e.L-10){let l=c<6?1:-1,h=(this.vx*t.tx+this.vz*t.tz)*l;h<0&&(this.vx-=t.tx*h*l*1.1,this.vz-=t.tz*h*l*1.1)}}}},Mb=(r,t,e)=>e<.6&&r>.05&&t<.05;function Ar(r,t){let e=t.x-r.x,i=t.z-r.z;if(e*e+i*i>36)return 0;let n=0,s=x=>{let m=Math.sin(x.h),g=Math.cos(x.h),b=x.W*.5,_=x.Ln/2-b;return[[x.x+m*_,x.z+g*_,b],[x.x,x.z,b],[x.x-m*_,x.z-g*_,b]]},a=0,o;for(let x of s(r))for(let m of s(t)){let g=m[0]-x[0],b=m[1]-x[1],_=Math.hypot(g,b),y=x[2]+m[2]-_;y>a&&(a=y,o=[g/(_||1),b/(_||1),x[0]+g/2,x[1]+b/2])}if(!o)return 0;let[c,l,h,u]=o;r.x-=c*a*.5,r.z-=l*a*.5,t.x+=c*a*.5,t.z+=l*a*.5;let d=[r.vx+r.r*(u-r.z),r.vz-r.r*(h-r.x)],f=[t.vx+t.r*(u-t.z),t.vz-t.r*(h-t.x)],p=(f[0]-d[0])*c+(f[1]-d[1])*l;if(p<0){let x=(u-r.z)*c-(h-r.x)*l,m=(u-t.z)*c-(h-t.x)*l,g=-1.12*p/(1/r.sp.m+1/t.sp.m+x*x/r.Iz+m*m/t.Iz);r.vx-=g*c/r.sp.m,r.vz-=g*l/r.sp.m,r.r-=g*x/r.Iz*.6,t.vx+=g*c/t.sp.m,t.vz+=g*l/t.sp.m,t.r+=g*m/t.Iz*.6,n=-p}return[n,h,u]}var Sr=class{constructor(t,e,i){this.c=t,this.k=e;let n=t.sp,s=1-.26*t.wet;this.pr=t.tr.profile(n.mu*s*(.7+.22*e),n.brk*.72*s,110,.6*n.clA/n.m*.8),this.o=0,this.seed=i,this.t=i*7,this.stuck=0}update(t,e,i=1){let n=this.c,s=n.tr,a=n.p,o=n.speed;this.t+=t;let c=5+o*.42,l=a.s+c,h=0,u=1;for(let T of e){if(T===n||!T.p.tx)continue;let I=T.p.s-a.s;s.loop&&(I>s.L/2&&(I-=s.L),I<-s.L/2&&(I+=s.L));let E=o-T.speed;if(I>-4.5&&I<7+Math.max(0,E)*1.6+o*.16){let C=a.d-T.p.d,L=(n.W+T.W)/2+.55;if(Math.abs(C)<L+.7){let N=Math.abs(C)>.25?Math.sign(C):T.p.d>0?-1:1;h+=N*(L+.5-Math.abs(C))*1.3,I>3.5&&I<6+Math.max(0,E)*.7&&Math.abs(C)<L-.4&&E>-1&&(u=Math.min(u,.86))}}}this.o+=(Ye(h,-4.5,4.5)-this.o)*Math.min(1,t*3);let d=Math.floor(l/s.ds),f=s.w(d),p=s.hw-1,x=Ye(s.off[f]+this.o+Math.sin(this.t*.37+this.seed)*.22,-p,p),m=s.at(l,x,this.q||(this.q={})),b=Math.atan2(m.x-n.x,m.z-n.z)-n.h;b=Math.atan2(Math.sin(b),Math.cos(b));let _=Math.hypot(m.x-n.x,m.z-n.z),y=Math.atan2(2*n.wb*Math.sin(b),_),A=n.sp.mu*(1-.26*n.wet),M=Math.min(.58,n.wb*A*9.81/Math.max(o*o,9)+.085);n.st=Ye(y/M*1.15,-1,1);let v=s.w(Math.floor((a.s+o*.12)/s.ds)),S=this.pr[v]*u*i*(1+.012*Math.sin(this.t*.23+this.seed*3))-o;n.thr=S>0?Ye(S*.55+.25,0,1):0,n.brk=S<-.8?Ye(-S*.22,0,1):0,n.useNos=!1,Math.abs(b)>1.2||o<1.5&&!n.locked?this.stuck+=t:this.stuck=Math.max(0,this.stuck-t*2),this.stuck>3&&(n.place(a.s,Ye(s.off[a.i],-p,p)),this.stuck=0)}};var On=(r,t,e)=>r<t?t:r>e?e:r,lu=Math.PI*2,hu=r=>Math.atan2(Math.sin(r),Math.cos(r)),el=[[.62,.63,.65],[.05,.05,.055],[.78,.78,.77],[.16,.17,.19],[.3,.03,.035],[.03,.07,.2],[.1,.13,.12],[.35,.33,.29],[.24,.3,.36],[.45,.1,.04]].map(r=>r.map(t=>t*1.9)),Gf={taxi:[4.95,2.02,1750],hatch:[4.3,1.9,1250],suv:[5.35,2.1,2200],van:[5.9,2.2,2600],bus:[11.6,2.6,12e3],tktaxi:[4.4,1.8,1500],tram:[21,2.4,6e4]},uu={zurich:[["hatch",.46],["suv",.24],["van",.16],["bus",.07],["taxi",0]],nyc:[["taxi",.42],["suv",.24],["hatch",.14],["van",.12],["bus",.08]],tokyo:[["hatch",.36],["tktaxi",.3],["van",.16],["suv",.1],["bus",.08]]},sl=class{constructor(t,e){this.W=t,this.t=t.track,this.left=t.M.left?-1:1;let i=t.B,n=!t.q.lod;this.max=n?46:26,this.maxP=n?84:40,this.R=n?330:240,this.G=this.graph(i.nd,i.ed,i.pt),i.tnd&&(this.TG=this.graph(i.tnd,i.ted,i.tpt)),this.cars=[],this.peds=[],this.loose=[],this.trams=[],this.tm=0,this.sig=nl,this.fr=0,this.cell=new Map;for(let s of this.G.E)for(let a=0;a<s.L;a+=9){let o=this.at(s,a),c=Math.floor(o.x/40)*10007+Math.floor(o.z/40),l=this.cell.get(c);l||this.cell.set(c,l=[]),l.push([o.x,o.z,s,a])}this.xw=[];for(let s=0;s<i.xw.length;s+=5)this.xw.push([...i.xw.subarray(s,s+5)]);this.xc=new Map,this.xw.forEach((s,a)=>{for(let o of[0,2]){let c=Math.floor(s[o]/12)*10007+Math.floor(s[o+1]/12);(this.xc.get(c)||this.xc.set(c,[]).get(c)).push([a,o])}}),this.meshes(e),this.parkInit()}graph(t,e,i){let n=[];for(let a=0;a<t.length;a+=4)n.push({x:t[a],z:t[a+1],c:t[a+2],a:t[a+3],e:[]});let s=[];for(let a=0;a<e.length;a+=13){let[o,c,l,h,u,d,f,p,x,m,g,b,_]=e.subarray(a,a+13),y=[],A=0;for(let v=0;v<h;v++){let w=i[(l+v)*2],S=i[(l+v)*2+1];v&&(A+=Math.hypot(w-y[v-1][0],S-y[v-1][1])),y.push([w,S,A])}if(A<.5)continue;let M={i:s.length,a:o,b:c,P:y,L:A,w:u,ln:d,ow:f,nm:p,cs:x,sa:m,sb:g,ta:Math.min(b,A*.45),tb:Math.min(_,A*.45)};s.push(M),f>=0&&n[o].e.push([M,1]),f<=0&&n[c].e.push([M,-1])}return{N:n,E:s}}at(t,e,i={}){let n=t.P;e=On(e,0,t.L);let s=1;for(;s<n.length-1&&n[s][2]<e;)s++;let a=n[s-1],o=n[s],c=o[2]-a[2]||1,l=(e-a[2])/c;return i.x=a[0]+(o[0]-a[0])*l,i.z=a[1]+(o[1]-a[1])*l,i.tx=(o[0]-a[0])/c,i.tz=(o[1]-a[1])/c,i}nearest(t,e,i){let n=1e9,s;for(let a=1;a<6&&!s;a++)for(let o=Math.floor(t/40)-a;o<=Math.floor(t/40)+a;o++)for(let c=Math.floor(e/40)-a;c<=Math.floor(e/40)+a;c++){let l=this.cell.get(o*10007+c);if(l)for(let h of l){let u=(h[0]-t)**2+(h[1]-e)**2+(h[2].cs?0:60)+(i===void 0?0:(()=>{let d=this.at(h[2],h[3]),f=d.tx*Math.sin(i)+d.tz*Math.cos(i);return(1-Math.abs(f))*900+(h[2].ow&&f*h[2].ow<0?400:0)})());u<n&&(n=u,s=h)}}return s&&{e:s[2],o:this.at(s[2],s[3]),ow:s[2].ow,w:s[2].w,d:Math.sqrt(n),s:s[3]}}name(t,e){let i=this.nearest(t,e);return i&&i.d<34&&i.e.nm>=0?this.W.M.names[i.e.nm]:""}per(t){return t.ow?t.ln:Math.max(1,t.ln>>1)}off(t,e){let i=this.per(t);if(t.w<2.7&&!t.ow)return 0;let n=t.ow?2*t.w/i:t.w/i,s=(t.ow?-t.w:0)+n*(e+.5),a=this.W.id!="tokyo"&&e==i-1&&i>1?.35:0;return(s-a)*this.left}lane(t,e,i,n,s={}){this.at(t,e>0?n:t.L-n,s);let a=s.tx*e,o=s.tz*e,c=this.off(t,i);return s.tx=a,s.tz=o,s.x-=o*c,s.z+=a*c,s}meshes(t){let e=this.W,i=e.night,n=!e.q.lod,s=new Set(uu[e.id].filter(f=>f[1]).map(f=>f[0]).concat(e.id=="zurich"?["tram"]:[])),a=Ke(new ne({map:t.carT,roughness:.34,metalness:.1}),"tcar",f=>{ci(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iV; varying vec4 vV; varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vV=iV; vL=position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW,vL; varying vec4 vV; ${ii}`).replace("#include <map_fragment>",`#include <map_fragment>
float mx=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),mn=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)); float gls=1.-smoothstep(.015,.05,mx); float pnt=smoothstep(.10,.22,mx)*(1.-smoothstep(.12,.3,mx-mn)); diffuseColor.rgb*=mix(vec3(1.),vV.yzw,pnt*step(.001,vV.y));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.36,.08,gls);").replace("#include <emissivemap_fragment>",`vec3 wn=inverseTransformDirection(normal,viewMatrix); totalEmissiveRadiance+=lampLight(vW,wn)*(diffuseColor.rgb+.02*gls)*.8; ${i?"totalEmissiveRadiance+=vec3(1.,.82,.6)*step(1.5,vV.x)*step(vV.x,2.5)*gls*.5*step(1.1,vL.y);":""}`)});this.vm=a;let o=f=>{let p=e.modelGeo(f),x=p.attributes.position.data.array,m=f.nv,g=new Float32Array(m*3);for(let b=0;b<m;b++)for(let _=0;_<3;_++)g[b*3+_]=f.lo[_]+x[b*8+_]/65535*f.sc;return p.setAttribute("position",new le(g,3)),p};this.T={};let c=(f,p,x,m)=>{let g=new Ai(f,p,x);return g.count=0,g.frustumCulled=!1,g.castShadow=m,g.receiveShadow=!0,g.v=new Ii(new Float32Array(x*4),4),f.setAttribute("iV",g.v),e.group.add(g),g},l=f=>t.cars.parts.find(p=>p.name==f);for(let f of s)this.T[f]={hi:c(o(l(f)),a,n?40:16,!0),lo:c(o(l(f+"_l")),a,n?240:110,n)};let h=Ke(new ne({map:t.pplT,roughness:.85}),"ped",f=>{ci(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iV;`).replace("#include <begin_vertex>","vec3 transformed=position; { float sd=position.x>0.?1.:-1.; float a=sin(iV.x)*iV.y; float leg=smoothstep(.95,.72,position.y); float arm=smoothstep(.17,.24,abs(position.x))*smoothstep(.75,.85,position.y)*smoothstep(1.5,1.35,position.y); float an=a*sd*(leg-arm*.8); float py=mix(1.42,.92,leg); float c=cos(an),s2=sin(an); vec3 q=vec3(position.x,position.y-py,position.z); vec3 r=vec3(q.x,q.y*c-q.z*s2,q.y*s2+q.z*c); transformed=mix(position,vec3(r.x,r.y+py,r.z),max(leg,arm)); transformed.y+=abs(sin(iV.x))*.03*iV.y; }"),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; ${ii}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,vec3(0.,.8,0.))*diffuseColor.rgb;")});this.PM=t.ppl.parts.filter(f=>!f.name.endsWith("_l")).map(f=>({hi:c(o(f),h,12,!0),lo:c(o(t.ppl.parts.find(p=>p.name==f.name+"_l")),h,60,n)}));let u=700;this.gp=new Float32Array(u*3),this.gc=new Float32Array(u*3);let d=new te;if(d.setAttribute("position",new le(this.gp,3)),d.setAttribute("c",new le(this.gc,3)),this.pts=new dn(d,new ye({transparent:!0,depthWrite:!1,blending:Si,blendSrc:Ue,blendDst:Ue,blendSrcAlpha:ui,blendDstAlpha:Ue,uniforms:{h:{value:900}},vertexShader:"attribute vec3 c; varying vec3 vc; uniform float h; void main(){ vc=c; vec4 m=viewMatrix*vec4(position,1.); m.z+=.35; gl_Position=projectionMatrix*m; gl_PointSize=clamp(.85*h/-m.z,2.,120.); }",fragmentShader:"varying vec3 vc; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vc*(pow(max(1.-r,0.),3.)+smoothstep(.3,.12,r)*1.4),0.); }"})),this.pts.frustumCulled=!1,this.pts.renderOrder=6,e.group.add(this.pts),i){let f=new Qe(4.6,13).rotateX(-Math.PI/2).translate(0,.05,8.6);this.pool=new Ai(f,new ye({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12,blending:Si,blendSrc:Ue,blendDst:Ue,blendSrcAlpha:ui,blendDstAlpha:Ue,vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; void main(){ float x=abs(u.x-.5)*2.; float y=1.-u.y; float a=exp(-x*x*3.5)*smoothstep(1.,.2,y)*smoothstep(0.,.18,y); gl_FragColor=vec4(vec3(1.,.9,.72)*a*.075,0.); }"}),90),this.pool.count=0,this.pool.frustumCulled=!1,this.pool.renderOrder=3,e.group.add(this.pool)}if(e.steam.length){let f=e.steam,p=new Ts;p.setAttribute("position",new Ht([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),p.setIndex([0,1,2,0,2,3]);let x=Math.min(f.length,90)*5,m=new Float32Array(x*4);for(let b=0;b<x;b++){let _=f[(b/5|0)%f.length];m.set([_[0],_[1],_[2],b%5/5+b*.37%1*.1],b*4)}p.setAttribute("p",new Ii(m,4)),p.instanceCount=x;let g=new Ct(p,new ye({transparent:!0,depthWrite:!1,uniforms:{tm:e.time,c:{value:new Pt().setScalar({night:.05,dusk:.22,golden:.5}[e.tod]||.55)}},vertexShader:"attribute vec4 p; uniform float tm; varying vec2 u; varying float a; void main(){ float t=fract(tm*.16+p.w+p.x*.13); u=position.xy; a=t; vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]); vec3 q=p.xyz+vec3(t*t*1.4,t*4.2,t*.6)+r*position.x*(.7+t*2.8)+vec3(0.,(position.y-.3)*(.8+t*2.6),0.); gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }",fragmentShader:"varying vec2 u; varying float a; uniform vec3 c; void main(){ float r=length(u-vec2(0.,.5))*2.; gl_FragColor=vec4(c,smoothstep(1.,.1,r)*smoothstep(0.,.12,a)*(1.-a)*.34); }",blending:Si,blendSrc:Ps,blendDst:fn,blendSrcAlpha:ui,blendDstAlpha:Ue}));g.frustumCulled=!1,g.renderOrder=7,e.group.add(g)}}parkInit(){let t=this.W.parked,e=this.W.id,i=e=="nyc"?["hatch","suv","suv","van","hatch","suv"]:e=="tokyo"?["hatch","van","tktaxi","hatch"]:["hatch","suv","hatch","van","hatch","suv","hatch"];this.pc=new Map;for(let n of t){let s=n[4];n.k=i[s%i.length],n.col=el[(s>>4)%el.length],n.k=="tktaxi"&&(n.col=[0,0,0]);let a=Math.floor(n[0]/30)*10007+Math.floor(n[2]/30);(this.pc.get(a)||this.pc.set(a,[]).get(a)).push(n)}this.vis=[]}parkFill(t,e){let i=this.W.q.lod?105:210,n=this.vis=[];for(let s=Math.floor((t-i)/30);s<=Math.floor((t+i)/30);s++)for(let a=Math.floor((e-i)/30);a<=Math.floor((e+i)/30);a++){let o=this.pc.get(s*10007+a);if(o)for(let c of o)!c.body&&(c[0]-t)**2+(c[2]-e)**2<i*i&&n.push(c)}}body(t,e,i,n){let[s,a,o]=Gf[t];return{k:t,Ln:s,W:a,x:e,z:i,h:n,vx:0,vz:0,r:0,y:this.t.tri(e,i),Iz:o*(s*s+a*a)/12,sp:{m:o},col:[0,0,0]}}mixPick(){let t=Math.random()*uu[this.W.id].reduce((e,i)=>e+i[1],0);for(let[e,i]of uu[this.W.id])if((t-=i)<=0)return e;return"hatch"}spawn(t,e,i){for(let n=0;n<12;n++){let s=Math.random()*lu,a=i?25+Math.random()*(this.R-40):this.R*(.62+.3*Math.random()),o=this.nearest(t+Math.sin(s)*a,e+Math.cos(s)*a);if(!o||o.e.cs<2||o.e.w<2.6||o.e.L<16)continue;let c=o.e,l=c.ow?c.ow:Math.random()<.5?1:-1,h=Math.floor(Math.random()*this.per(c)),u=On(l>0?o.s:c.L-o.s,4,c.L-6),d=this.lane(c,l,h,u),f=Math.hypot(d.x-t,d.z-e);if(f<(i?22:70)||!i&&f<150&&this.inView(d.x,d.z)||this.cars.some(m=>(m.x-d.x)**2+(m.z-d.z)**2<260)||this.trams.some(m=>(m.x-d.x)**2+(m.z-d.z)**2<700))continue;let p=this.mixPick();if(p=="bus"&&c.cs<3)continue;let x=this.body(p,d.x,d.z,Math.atan2(d.tx,d.tz));return p!="taxi"&&p!="bus"&&p!="tktaxi"&&(x.col=el[Math.random()*el.length|0]),p=="bus"&&this.W.id=="zurich"&&(x.col=[0,0,0]),Object.assign(x,{e:c,d:l,l:h,u,v:6,max:[6,7,9,12,13,14,15][c.cs]*(.85+.3*Math.random()),st:"lane",wait:0,brk:0}),this.choose(x),this.cars.push(x),x}}inView(t,e){let i=this.cam;if(!i)return!1;let n=this.fw;return(t-i.x)*n.x+(e-i.z)*n.z>0}choose(t){let e=t.e,i=this.G.N[t.d>0?e.b:e.a],n=this.at(e,t.d>0?e.L:0),s=n.tx*t.d,a=n.tz*t.d,o=[],c=0;for(let[f,p]of i.e){if(f==e||f.cs<1||f.w<2.5)continue;let x=this.at(f,p>0?Math.min(3,f.L):Math.max(f.L-3,0)),m=x.tx*p*s+x.tz*p*a;if(m<-.8)continue;let g=(m>.8?3:1)*(1+f.cs)*(f.L<9?.6:1);c+=g,o.push([f,p,g,m])}if(!o.length){t.nx=null;return}let l=Math.random()*c,h=o[0];for(let f of o)if((l-=f[2])<=0){h=f;break}let u=this.per(h[0]),d=s*(this.at(h[0],0).tz*h[1])-a*(this.at(h[0],0).tx*h[1]);t.nx={e:h[0],d:h[1],l:On(Math.round((t.l+.5)/this.per(e)*u-.5),0,u-1),c:h[3]}}turn(t){let e=t.nx;if(!e)return!1;let i=t.e,n=Math.min(t.u,i.L),s=this.lane(i,t.d,t.l,n),a=Math.min(e.d>0?e.e.ta:e.e.tb,e.e.L*.5),o=this.lane(e.e,e.d,e.l,a),c=Math.hypot(o.x-s.x,o.z-s.z),l=Math.max(c*.42,.5);return t.bz=[s.x,s.z,s.x+s.tx*l,s.z+s.tz*l,o.x-o.tx*l,o.z-o.tz*l,o.x,o.z],t.bL=Math.max(c*(1.02+.13*(1-e.c)),.4),t.bu=0,t.u1=a,t.st="turn",!0}bez(t,e,i){let n=t.bz,s=1-e;for(let o of[0,1]){let c=s*s*s*n[o]+3*s*s*e*n[2+o]+3*s*e*e*n[4+o]+e*e*e*n[6+o],l=3*s*s*(n[2+o]-n[o])+6*s*e*(n[4+o]-n[2+o])+3*e*e*(n[6+o]-n[4+o]);o?(i.z=c,i.tz=l):(i.x=c,i.tx=l)}let a=Math.hypot(i.tx,i.tz)||1;return i.tx/=a,i.tz/=a,i}red(t,e,i,n){let s=e>0?t.sb:t.sa;if(!s)return 1e9;let a=this.G.N[e>0?t.b:t.a];if(a.c<0)return 1e9;let o=this.at(t,e>0?t.L:0),c=Math.abs(Math.cos(Math.atan2(o.tz*e,o.tx*e)-a.a))>.7071?0:1,l=nl(this.W.time.value,a.c*2+c);if(l==2)return 1e9;let h=t.L-s-i-n/2-.4;return h<-1.5||l==1&&h<9?1e9:Math.max(h,0)}drive(t,e,i,n){let s=t.o||(t.o={}),a=60,o=0,c=Math.sin(t.h),l=Math.cos(t.h),h=v=>{let w=v.x-t.x,S=v.z-t.z,T=w*c+S*l;if(T<0||T>45)return;let I=Math.abs(w*l-S*c),E=Math.cos(v.h-t.h),C=(t.W+Math.abs(E)*v.W+(1-Math.abs(E))*v.Ln*.8)/2+.15,L=C;if(t.st=="turn"&&(L+=.2),I>L||E<-.3&&t.st=="lane"&&I>C-.5||t.st=="turn"&&E<.2&&T>9&&v.st)return;let N=T-t.Ln/2-(Math.abs(E)*v.Ln+(1-Math.abs(E))*v.W)/2;N<a&&(a=N,o=Math.max(0,v.vx*c+v.vz*l))};for(let v of n)v!==t&&h(v);h(i);for(let v of this.peds){let w=v.x-t.x,S=v.z-t.z,T=w*c+S*l;T>0&&T<22&&Math.abs(w*l-S*c)<t.W/2+.5&&T-t.Ln/2-.8<a&&(a=T-t.Ln/2-.8,o=0)}if(t.st=="lane"){let v=this.red(t.e,t.d,t.u,t.Ln);v<a&&(a=v+1.4,o=0)}let u=t.max,d=t.st=="lane"?t.e.L-(t.d>0?t.e.tb:t.e.ta)-t.u:0,f=t.nx?t.nx.c>.92?13:t.nx.c>.6?8:4.6:0;t.st=="turn"?u=Math.min(u,f||4):d<40&&(u=Math.min(u,Math.sqrt(f*f+2*2.6*Math.max(d,0))));let p=2.2+t.v*1.05,x=a<45?1.8*(1-(t.v/u)**4)-1.8*((p+t.v*(t.v-o)/5)/Math.max(a,.6))**2*(a<p*6?1:0):1.8*(1-(t.v/Math.max(u,.5))**4),m=On(x,-9,2.1);t.v=Math.max(0,t.v+m*e),a<1.2&&(t.v=0),t.brk+=((m<-.6||t.v<.3?1:0)-t.brk)*Math.min(1,e*10),t.wait=t.v<.3?t.wait+e:0;let g=t.v*e;if(t.st=="lane"){t.u+=g;let v=t.e.L-(t.d>0?t.e.tb:t.e.ta);t.u>=v&&(t.u=Math.min(t.u,t.e.L),this.turn(t)||(t.dead=!this.inView(t.x,t.z)||t.wait>12,t.v=0)),this.lane(t.e,t.d,t.l,t.u,s)}if(t.st=="turn")if(t.bu+=g/t.bL,t.bu>=1){let v=t.nx;t.e=v.e,t.d=v.d,t.l=v.l,t.u=t.u1,t.max=[6,7,9,12,13,14,15][t.e.cs]*(.85+.3*Math.random()),t.st="lane",this.choose(t),this.lane(t.e,t.d,t.l,t.u,s)}else this.bez(t,t.bu,s);let b=Math.atan2(s.tx,s.tz),_=hu(b-t.h);t.h+=_*Math.min(1,e*(3+t.v*.7));let y=s.x,A=s.z,M=t.back?Math.min(1,e*1.6):1;t.vx=Math.sin(t.h)*t.v,t.vz=Math.cos(t.h)*t.v,t.x+=(y-t.x)*M,t.z+=(A-t.z)*M,t.back&&(y-t.x)**2+(A-t.z)**2<.02&&(t.back=0),t.wait>22&&this.stuckRm&&!this.inView(t.x,t.z)&&(t.dead=1)}slide(t,e){let i=Math.sin(t.h),n=Math.cos(t.h),s=t.vx*i+t.vz*n,a=t.vx*n-t.vz*i;s-=On(s,-5*e,5*e),a-=On(a,-9*e,9*e),t.vx=i*s+n*a,t.vz=n*s-i*a,t.r*=Math.exp(-e*2.6),t.x+=t.vx*e,t.z+=t.vz*e,t.h+=t.r*e;let o=this.t;for(let[c,l]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let h=t.x+i*c*t.Ln*.46+n*l*t.W*.45,u=t.z+n*c*t.Ln*.46-i*l*t.W*.45,d=o.sd(h,u,1)-.1;if(d<0){let[f,p]=o.grad(h,u),x=t.vx*f+t.vz*p;t.x-=f*d,t.z-=p*d,x<0&&(t.vx-=f*x*1.2,t.vz-=p*x*1.2,t.r*=.5)}}}tramAt(t,e,i){let n=t.tr,s=n.length-1,a=t.D-e;for(;s>1&&n[s-1][2]>a;)s--;let o=n[s-1],c=n[s]||o,l=c[2]-o[2]||1,h=On((a-o[2])/l,0,1);return i.x=o[0]+(c[0]-o[0])*h,i.z=o[1]+(c[1]-o[1])*h,i}tramSpawn(t,e,i){let n=this.TG.E;for(let s=0;s<20;s++){let a=n[Math.random()*n.length|0];if(a.L<50)continue;let o=this.at(a,a.L/2),c=Math.hypot(o.x-t,o.z-e);if(c>this.R*1.25||c<(i?45:120)||!i&&this.inView(o.x,o.z)&&c<220||this.trams.some(d=>(d.x-o.x)**2+(d.z-o.z)**2<8100))continue;let l=a.ow?a.ow:Math.random()<.5?1:-1,h={e:a,d:l,u:a.L*.5,v:6,D:0,tr:[],hold:0,next:120+Math.random()*100,un:[this.body("tram",o.x,o.z,0),this.body("tram",o.x,o.z,0)],x:o.x,z:o.z},u=Math.atan2(o.tx*l,o.tz*l);for(let d=-48;d<=0;d+=2){let f=a.L*.5+d,p=f>0?this.at(a,l>0?f:a.L-f):{x:o.x+Math.sin(u)*d,z:o.z+Math.cos(u)*d};h.tr.push([p.x,p.z,d])}this.trams.push(h);return}}tramStep(t,e,i){let n=90,s=t.un[0],a=Math.sin(s.h),o=Math.cos(s.h),c=(f,p)=>{let x=f.x-t.x,m=f.z-t.z,g=x*a+m*o;g>0&&g<60&&Math.abs(x*o-m*a)<1.4+p&&(n=Math.min(n,g-(f.Ln||.5)/2))};c(i,1);for(let f of this.cars)c(f,.7);for(let f of this.trams)if(f!=t)for(let p of f.un)Math.cos(p.h-s.h)>.3&&c(p,0);for(let f of this.peds)c(f,.1);if(n<12&&n>0&&t.v>3&&!t.bell&&(t.bell=4,this.onBell?.(t)),t.bell=Math.max(0,(t.bell||0)-e),t.hold>0){t.hold-=e,t.v=0;return}t.next-=t.v*e;let l=Math.min(t.next<45?Math.sqrt(Math.max(t.next,0)*1.8)+.4:11,Math.sqrt(Math.max(n-3,0)*3));t.v+=On(l-t.v,-3.2*e,1.1*e),t.next<=.5&&(t.hold=7,t.next=230+Math.random()*120);let h=t.v*e;for(t.D+=h,t.u+=h;t.u>t.e.L;){t.u-=t.e.L;let f=this.TG.N[t.d>0?t.e.b:t.e.a],p=this.at(t.e,t.d>0?t.e.L:0),x=f.e.filter(([b,_])=>{if(b==t.e)return!1;let y=this.at(b,_>0?0:b.L);return y.tx*_*p.tx*t.d+y.tz*_*p.tz*t.d>.55});if(!x.length){t.u=t.e.L,t.v=0,t.end=(t.end||0)+e;break}let[m,g]=x[Math.random()*x.length|0];t.e=m,t.d=g}let u=this.at(t.e,t.d>0?t.u:t.e.L-t.u);t.x=u.x,t.z=u.z;let d=t.tr[t.tr.length-1];t.D-d[2]>.7&&(t.tr.push([u.x,u.z,t.D]),t.tr.length>110&&t.tr.shift())}tramPose(t){let e={},i={};t.un.forEach((n,s)=>{this.tramAt(t,3.5+s*21.4,e),this.tramAt(t,17.5+s*21.4,i),n.x=(e.x+i.x)/2,n.z=(e.z+i.z)/2,n.h=Math.atan2(e.x-i.x,e.z-i.z),n.vx=Math.sin(n.h)*t.v,n.vz=Math.cos(n.h)*t.v,n.r=0})}pedSpawn(t,e,i){for(let n=0;n<8;n++){let s=Math.random()*lu,a=i?8+Math.random()*90:60+Math.random()*60,o=t+Math.sin(s)*a,c=e+Math.cos(s)*a,l=this.t.sd(o,c,0);if(!(l<.7||l>7||this.t.sd(o,c,1)<.6)&&!(!i&&this.inView(o,c)&&a<85)){this.peds.push({x:o,z:c,k:Math.random()*4|0,h:Math.random()*lu,dir:Math.random()<.5?1:-1,v:1.05+Math.random()*.6,off:1.2+Math.random()*2.2,ph:Math.random()*6,y:this.t.y(o,c),s:.93+Math.random()*.13,Ln:.5,c:0,vx:0,vz:0,cd:Math.random()*6});return}}}ped(t,e,i){let n=this.t,s=t.x-i.x,a=t.z-i.z,o=Math.hypot(s,a),c=i.speed,l=t.v,h;if(t.run>0&&(t.run-=e),o<4+c*.55&&c>2){let b=(s*i.vx+a*i.vz)/(c||1),_=(s*i.vz-a*i.vx)/(c||1);if(b>-2&&Math.abs(_)<2.6){let y=_>=0?1:-1;t.run=.7,t.rh=Math.atan2(i.vz/c*y,-i.vx/c*y),!t.scr&&this.onScare&&(t.scr=1,this.onScare(t))}}if(t.run>0)h=t.rh,l=5.4;else if(t.x1){let[b,_]=t.x1,y=Math.hypot(b-t.x,_-t.z);h=Math.atan2(b-t.x,_-t.z),y<.5&&(t.x1=null,t.cd=9,t.dir=Math.random()<.5?1:-1),l*=1.15}else if(t.wt){let b=this.xw[t.wt[0]],_=t.wt[1];h=Math.atan2(b[2-_]-b[_],b[3-_]-b[_+1]),l=0;let y=b[4];(y<0||nl(this.W.time.value,y)==0||(t.wt[2]+=e)>30)&&(y<0&&(this.cars.some(M=>M.v>1&&(M.x-b[0])**2+(M.z-b[1])**2<260)||c>3&&o<26)||(t.x1=[b[2-_]+(Math.random()-.5)*2,b[3-_]+(Math.random()-.5)*2],t.wt=null))}else{let _=n.sd(t.x,t.z,0),y=(n.sd(t.x+.8,t.z,0)-n.sd(t.x-.8,t.z,0))/(2*.8),A=(n.sd(t.x,t.z+.8,0)-n.sd(t.x,t.z-.8,0))/(2*.8),M=Math.hypot(y,A);if(M>.2){let v=y/M,w=A/M,S=On((t.off-_)*.8,-1,1),T=-w*t.dir+v*S,I=v*t.dir+w*S;if(n.sd(t.x+T*.8,t.z+I*.8,1)<.55){let[C,L]=n.grad(t.x,t.z);T+=C*1.6,I+=L*1.6,t.stk=(t.stk||0)+e,t.stk>1.5&&(t.dir*=-1,t.stk=0)}h=Math.atan2(T,I)}else h=t.h;if(t.cd-=e,t.cd<0){t.cd=.5;let v=this.xc.get(Math.floor(t.x/12)*10007+Math.floor(t.z/12));if(v)for(let[w,S]of v){let T=this.xw[w];if((T[S]-t.x)**2+(T[S+1]-t.z)**2<16){Math.random()<.5?t.wt=[w,S,0]:t.cd=7;break}}}}t.h+=hu(h-t.h)*Math.min(1,e*(t.run>0?14:5));let u=t.wt?0:l;t.am=(t.am||0)+(u-(t.am||0))*Math.min(1,e*8);let d=t.x+Math.sin(t.h)*t.am*e,f=t.z+Math.cos(t.h)*t.am*e;if(this.t.sd(d,f,1)<.3){let[b,_]=this.t.grad(d,f);d+=b*.06,f+=_*.06}t.x=d,t.z=f,t.ph+=t.am*e*4.1;let p=Math.sin(i.h),x=Math.cos(i.h),m=(t.x-i.x)*p+(t.z-i.z)*x,g=(t.x-i.x)*x-(t.z-i.z)*p;if(Math.abs(m)<i.Ln/2+.3&&Math.abs(g)<i.W/2+.35){let b=(i.W/2+.4-Math.abs(g))*Math.sign(g||1);t.x+=x*b,t.z-=p*b,t.run=.8}t.y+=(this.t.y(t.x,t.z)-t.y)*Math.min(1,e*12)}hits(t){let e=null,i=(n,s)=>{let a=n.x-t.x,o=n.z-t.z,c=(n.Ln+t.Ln)/2+.6;if(a*a+o*o>c*c)return;let l=n.Ln>8?[-.36,-.12,.12,.36]:[0],h=[n.x,n.z,n.Ln];for(let u of l){let d=Math.sin(n.h),f=Math.cos(n.h),p=n.x,x=n.z;l.length>1&&(n.x=h[0]+d*u*h[2],n.z=h[1]+f*u*h[2],n.Ln=h[2]*.27);let m=n.x,g=n.z,b=Ar(t,n);l.length>1&&(n.x=h[0],n.z=h[1],n.Ln=h[2],s=="tram"&&(n.r=0)),b&&(!e||b[0]>e[0])&&(e=[b[0],b[1],b[2],s]),b&&b[0]>.5&&s=="car"&&n.Ln<8?n.loose=2.6+Math.random():b&&n.Ln<8&&!n.loose&&(n.loose=1.2)}};for(let n of this.cars)i(n,"car");for(let n of this.trams)for(let s of n.un)i(s,"tram");for(let n of this.loose)i(n,"park");for(let n of this.vis){if(n.body)continue;let s=n[0]-t.x,a=n[2]-t.z;if(s*s+a*a>36)continue;let o=this.body(n.k,n[0],n[2],n[3]);o.sp.m*=1.1;let c=Ar(t,o);c&&(o.col=n.col,n.body=o,o.park=1,this.loose.push(o),(!e||c[0]>e[0])&&(e=[c[0],c[1],c[2],"park"]))}return e}step(t,e,i){this.me=e;let n=e.x,s=e.z;if(this.tm+=t,!this.seeded){this.seeded=1;for(let c=0;c<this.max;c++)this.spawn(n,s,!0);for(let c=0;c<this.maxP;c++)this.pedSpawn(n,s,!0);if(this.TG)for(let c=0;c<3;c++)this.tramSpawn(n,s,!0)}if((this.fr++&7)==0){let c=(l,h)=>(l.x-n)**2+(l.z-s)**2>h*h;this.cars=this.cars.filter(l=>!l.dead&&!c(l,this.R)),this.peds=this.peds.filter(l=>!c(l,135)),this.trams=this.trams.filter(l=>!c(l,this.R*1.5)&&!(l.end>1&&!this.inView(l.x,l.z))),this.loose.length>24&&(this.loose=this.loose.filter(l=>!c(l,200))),this.cars.length<this.max&&this.spawn(n,s),this.peds.length<this.maxP&&this.pedSpawn(n,s),this.TG&&this.trams.length<3&&this.tramSpawn(n,s),this.stuckRm=1}let a=this.cars.concat(this.loose);for(let c of this.trams)a.push(...c.un);for(let c of this.cars)if(c.loose>0){if(this.slide(c,t),c.brk=1,Math.abs(c.vx)+Math.abs(c.vz)<.3&&(c.loose-=t,c.loose<=0)){c.back=1,c.v=0;let l=c.o||{};((l.x-c.x)**2+(l.z-c.z)**2>90||Math.abs(hu(Math.atan2(l.tx,l.tz)-c.h))>1.6)&&(c.loose=6,this.inView(c.x,c.z)||(c.dead=1))}}else this.drive(c,t,e,a);for(let c of this.loose)Math.abs(c.vx)+Math.abs(c.vz)+Math.abs(c.r)>.05&&this.slide(c,t);for(let c of this.trams)this.tramStep(c,t,e),this.tramPose(c);for(let c of this.peds)this.ped(c,t,e);let o=this.cars.filter(c=>c.loose>0).concat(this.loose);for(let c of o)for(let l of a)if(c!==l&&(c.x-l.x)**2+(c.z-l.z)**2<36&&l.Ln<8){let h=Ar(c,l);h&&h[0]>.6&&l.st&&!l.loose&&(l.loose=2)}return i?null:this.hits(e)}pose(t,e){let i=this.t,n=Math.sin(t.h),s=Math.cos(t.h),a=t.Ln*.34,o=i.y(t.x+n*a,t.z+s*a),c=i.y(t.x-n*a,t.z-s*a),l=-Math.atan2(o-c,2*a);return ya.set(l,t.h,0,"YXZ"),il.setFromEuler(ya),t.y=(o+c)/2,t.g=l,e.compose(Vf.set(t.x,t.y,t.z),il,wb)}update(t,e){if(this.cam=e.position,this.fw=e.getWorldDirection(this.fw||new F),!this.me)return;let i=e.position.x,n=e.position.z,s=this.W.night,a=this.W.q.lod?32:60;for(let x in this.T)this.T[x].hi.n=this.T[x].lo.n=0;for(let x of this.PM)x.hi.n=x.lo.n=0;let o=0,c=0,l=this.gp,h=this.gc,u=(x,m,g,b,_,y)=>{o>698||(l[o*3]=x,l[o*3+1]=m,l[o*3+2]=g,h[o*3]=b,h[o*3+1]=_,h[o*3+2]=y,o++)},d=(x,m,g,b,_)=>{let y=this.T[x];if(!y)return;let A=g<a*a&&y.hi.n<y.hi.instanceMatrix.count?y.hi:y.lo;A.n>=A.instanceMatrix.count||(A.setMatrixAt(A.n,m),A.v.array.set([_,b[0],b[1],b[2]],A.n*4),A.n++)},f=(x,m)=>{let g=Math.sin(x.h),b=Math.cos(x.h),_=i-x.x,y=n-x.z,A=Math.hypot(_,y),M=(_*g+y*b)/(A||1);if(A>330)return;let v=x.Ln*.49,w=x.W*.36,S=m=="bus"||m=="tram"||m=="van"?.85:.68,T=x.y+S;if(M>.05&&(s||this.W.C.head)){let I=Math.pow(M,1.5)*(s?2.6:1.1);for(let E of[-1,1])u(x.x+g*v+b*w*E,T-Math.sin(x.g||0)*v,x.z+b*v-g*w*E,I,I*.93,I*.78)}else if(M<-.05){let I=-M*((s?.5:0)+(x.brk>.3?1.6:0));if(I>.02)for(let E of[-1,1])u(x.x-g*v+b*w*E,T+.2+Math.sin(x.g||0)*v,x.z-b*v-g*w*E,I,I*.035,I*.02)}this.pool&&A<200&&c<90&&this.pool.setMatrixAt(c++,wn)};for(let x of this.cars)this.pose(x,wn),d(x.k,wn,(x.x-i)**2+(x.z-n)**2,x.col,x.k=="bus"?2:1),f(x,x.k);for(let x of this.loose)this.pose(x,wn),d(x.k,wn,(x.x-i)**2+(x.z-n)**2,x.col,0);for(let x of this.trams)x.un.forEach((m,g)=>{m.x&&(this.pose(m,wn),d("tram",wn,1e9*((m.x-i)**2+(m.z-n)**2>14400),[0,0,0],2),m.brk=x.v<1?1:0,f(m,"tram"))});for(let x of this.vis)x.body||(ya.set(0,x[3],0,"YXZ"),x.g===void 0&&(x.b={x:x[0],z:x[2],h:x[3],Ln:Gf[x.k][0]},this.pose(x.b,wn),x.g=wn.clone()),d(x.k,x.g,(x[0]-i)**2+(x[2]-n)**2,x.col,0));for(let x of this.peds){let m=this.PM[x.k],g=(x.x-i)**2+(x.z-n)**2,b=g<484&&m.hi.n<12?m.hi:m.lo;b.n>=b.instanceMatrix.count||(ya.set(0,x.h,0,"YXZ"),il.setFromEuler(ya),b.setMatrixAt(b.n,wn.compose(Vf.set(x.x,x.y,x.z),il,Sb.setScalar(x.s))),b.v.array.set([x.ph,Math.min(.62,(x.am||0)*.42),0,0],b.n*4),b.n++)}for(let x of[...Object.values(this.T),...this.PM])for(let m of[x.hi,x.lo])m.count=m.n,m.visible=m.n>0,m.instanceMatrix.needsUpdate=m.v.needsUpdate=!0;let p=this.pts.geometry;p.setDrawRange(0,o),p.attributes.position.needsUpdate=p.attributes.c.needsUpdate=!0,this.pool&&(this.pool.count=c,this.pool.instanceMatrix.needsUpdate=!0)}},wn=new Kt,il=new He,ya=new Zi,Vf=new F,wb=new F(1,1,1),Sb=new F;var Us=(r,t,e)=>r<t?t:r>e?e:r,Hf=.13,rl=new F(0,1,0),Ma=26,nl=(r,t)=>{let e=Math.floor(t/2),i=t%2,n=(r+e*7.3)%Ma;return i&&(n=(n+Ma/2)%Ma),n<10.4?2:n<12.2?1:0},du=class{constructor(t,e,i){Ui(this,"K",[0]);Ui(this,"off",[0]);Ui(this,"TX",[0]);Ui(this,"TZ",[1]);Ui(this,"B_",[0]);this.free=!0,this.M=t,this.B=e,this.loop=!1,this.hw=7,this.limit=1e9,this.L=1e6,this.n=1,this.ds=1,this.X=[0],this.Y=[2],this.Z=[0];let n=this.g=t.grid,s=this.H=new Float32Array(e.h.length);for(let c=0;c<s.length;c++)s[c]=e.h[c]/64-20;let[a,o]=t.sdf;this.sx=a,this.sz=o,this.D=new Uint8Array(a*o*2);for(let c=0,l=a*o;c<l;c++)this.D[c*2]=i.data[c*4],this.D[c*2+1]=i.data[c*4+1];this.kx=a/t.ext[2],this.kz=o/t.ext[3],this.spawn={x:0,y:0,z:0,tx:0,tz:1,i:0},this.hitProp=null}w(){return 0}profile(){return[40]}tri(t,e,i){let n=this.g,s=this.H,a=Us((t-n.x0)/n.res,0,n.nx-1.001),o=Us((e-n.z0)/n.res,0,n.nz-1.001),c=a|0,l=o|0,h=a-c,u=o-l,d=l*n.nx+c,f=s[d],p=s[d+1],x=s[d+n.nx],m=s[d+n.nx+1];return h>=u?(i&&(i.gx=(p-f)/n.res,i.gz=(m-p)/n.res),f+(p-f)*h+(m-p)*u):(i&&(i.gx=(m-x)/n.res,i.gz=(x-f)/n.res),f+(m-x)*h+(x-f)*u)}sd(t,e,i){let n=Us((t-this.M.ext[0])*this.kx-.5,0,this.sx-1.001),s=Us((e-this.M.ext[1])*this.kz-.5,0,this.sz-1.001),a=n|0,o=s|0,c=n-a,l=s-o,h=(o*this.sx+a)*2+i,u=this.D,d=this.sx*2;return((u[h]*(1-c)+u[h+2]*c)*(1-l)+(u[h+d]*(1-c)+u[h+d+2]*c)*l-128)/12}y(t,e){let i=this.sd(t,e,0);return this.tri(t,e)+Hf*Us(i*.9+.5,0,1)}proj(t,e,i,n={}){let s=this.tri(t,e,n),a=Math.hypot(n.gx,n.gz);return n.i=0,n.s=0,n.d=0,n.g=a,n.tx=a>1e-5?n.gx/a:0,n.tz=a>1e-5?n.gz/a:1,n.y=s+Hf*Us(this.sd(t,e,0)*.9+.5,0,1),n}at(t,e,i={}){return Object.assign(i,this.spawn)}grad(t,e){let n=this.sd(t+1.1,e,1)-this.sd(t-1.1,e,1),s=this.sd(t,e+1.1,1)-this.sd(t,e-1.1,1),a=Math.hypot(n,s)||1;return[n/a,s/a]}walls(t){let e=Math.sin(t.h),i=Math.cos(t.h),n=t.Ln*.47,s=t.W*.5;if(!(this.sd(t.x,t.z,1)>n+s+.4))for(let[a,o]of[[n,s],[n,-s],[-n,s],[-n,-s],[n,0],[0,s],[0,-s]]){let c=t.x+e*a+i*o,l=t.z+i*a-e*o,h=this.sd(c,l,1)-.12;if(h>=0)continue;let[u,d]=this.grad(c,l),f=t.impulse(c,l,u,d,.16,.2);t.x-=u*h*.7,t.z-=d*h*.7,f>.6&&(t.hit=Math.max(t.hit,f),t.hx=c,t.hz=l),t.scr=Math.max(t.scr||0,t.speed>4?1:0),t.sx=c,t.sz=l}}ray(t,e,i=.45){for(let s=1;s<=14;s++){let a=s/14;if(this.sd(t.x+(e.x-t.x)*a,t.z+(e.z-t.z)*a,1)<i)return Math.max((s-1)/14,.12)}return 1}},al=new Pt,hl=(r,t,e=0)=>{r=r.index?r.toNonIndexed():r,r.deleteAttribute("uv");let i=r.attributes.position.count,n=new Float32Array(i*4);al.set(t);for(let s=0;s<i;s++)n.set([al.r,al.g,al.b,e],s*4);return r.setAttribute("aC",new le(n,4)),r},gt=(r,t,e,i,n,s,a,o)=>hl(new Re(r,t,e).translate(i,n,s),a,o),Wt=(r,t,e,i,n,s,a,o,c=8)=>hl(new wi(r,t,e,c).translate(i,n,s),a,o),Tb=(r,t)=>r.rotateZ(t),be=r=>Gc(r),ol=(r,t,e,i,n,s=.11)=>hl(new Bi(s,10).rotateY(Math.PI).translate(r,t,e),i,n);function Ab(r,t){let e=r=="zurich",i=r=="nyc",n={},s="#23262a",a="#7d8388",o=(m,g,b,_,y)=>[gt(.34,_,.22,m,g,b,y),gt(.52,_+.22,.03,m,g,b+.12,e?"#111":y)],c=(m,g,b)=>[ol(m,g+.3,b-.125,"#ff2412",2),ol(m,g,b-.125,"#ffa70f",3),ol(m,g-.3,b-.125,i?"#1affa0":r=="tokyo"?"#10e0c0":"#1bff6a",4)],l=(m,g,b)=>[gt(.26,.5,.16,m,g,b,s),gt(.17,.17,.02,m,g+.12,b-.09,"#ff2412",6),gt(.17,.17,.02,m,g-.12,b-.09,i?"#ffffff":"#1bff6a",5)];if(n[0]=be(e?[Wt(.05,.085,7.4,0,3.7,0,"#3a3f42"),gt(.06,.06,1.7,0,7.35,.8,"#3a3f42"),gt(.3,.1,.7,0,7.3,1.75,"#30353a"),gt(.24,.03,.55,0,7.24,1.75,"#ffd9a8",1)]:i?[Wt(.07,.12,8.4,0,4.2,0,"#8d9296"),Wt(.16,.2,.8,0,.4,0,"#8d9296"),Tb(gt(.07,.07,.1,0,0,0,"#8d9296"),0),gt(.07,.07,2.4,0,8.45,1.1,"#8d9296"),gt(.3,.12,.8,0,8.42,2.4,"#8d9296"),gt(.24,.03,.6,0,8.35,2.4,"#ffd7a6",1)]:[Wt(.06,.09,7.2,0,3.6,0,"#b9bdc0"),gt(.07,.07,1.6,0,7.2,.75,"#b9bdc0"),gt(.28,.09,.75,0,7.18,1.7,"#b9bdc0"),gt(.22,.03,.6,0,7.12,1.7,"#eef4ff",1)]),n["0b"]=be([Wt(.05,.05,.5,0,6.85,0,s),Wt(.12,.42,.22,0,6.5,0,"#2b2f33",0,12),Wt(.3,.3,.05,0,6.38,0,"#ffd9a8",1,12)]),e)n[1]=be([Wt(.05,.06,3.3,0,1.65,0,"#6f757a"),...o(0,2.95,-.1,.95,"#15171a"),...c(0,2.95,-.1),...l(.32,2.35,0),gt(.16,.26,.14,0,1.15,-.08,"#ffb400")]);else if(i)n[1]=be([Wt(.09,.13,6,0,3,0,"#8d9296"),gt(4.6*t,.1,.1,2.3*t,5.85,0,"#8d9296").translate(0,0,0),...o(4.3*t,5.6,-.12,.98,"#e2a500"),...c(4.3*t,5.6,-.12),...o(1.9*t,5.6,-.12,.98,"#e2a500"),...c(1.9*t,5.6,-.12),...l(0,2.6,-.16)]);else{let m=[gt(1.25,.42,.2,3.6*t,5.3,-.1,"#dfe3e6")];[["#10e0c0",4],["#ffa70f",3],["#ff2412",2]].forEach(([g,b],_)=>m.push(ol((3.2+_*.4)*t,5.3,-.21,g,b,.15))),n[1]=be([Wt(.08,.1,5.6,0,2.8,0,"#dfe3e6"),gt(3.4,.09,.09,1.7*t,5.4,0,"#dfe3e6"),...m,...l(0,2.6,-.15)])}let h="#7a4a26",u="#b3140f";n[2]=be([gt(1.8,.05,.5,0,.46,0,h),gt(1.8,.34,.05,0,.78,-.24,h),gt(.06,.46,.5,-.7,.23,0,s),gt(.06,.46,.5,.7,.23,0,s)]),n[3]=be([Wt(.13,.16,.6,0,.3,0,i?"#1b1d1f":u),Wt(.06,.14,.16,0,.67,0,i?"#b9bdc0":u),gt(.42,.12,.12,0,.46,0,i?"#b9bdc0":u)]),n[4]=be(e?[Wt(.24,.24,.95,0,.5,0,"#8f979c",0,10),Wt(.26,.26,.06,0,1,0,"#4b5156",0,10)]:[Wt(.3,.25,.9,0,.45,0,i?"#1f4a32":"#5a6066",0,10),Wt(.31,.31,.05,0,.92,0,"#15181a",0,10)]),n[5]=be(e?[gt(.46,.62,.34,0,1.15,0,"#ffcc00"),Wt(.04,.04,.85,0,.42,0,s),gt(.32,.04,.02,0,1.3,.18,"#222")]:i?[gt(.56,.95,.55,0,.72,0,"#143a7c"),Wt(.27,.27,.56,0,0,0,"#143a7c",0,12).rotateZ(Math.PI/2).translate(0,1.2,0),gt(.08,.25,.08,-.2,.12,.2,s),gt(.08,.25,.08,.2,.12,.2,s),gt(.08,.25,.08,-.2,.12,-.2,s),gt(.08,.25,.08,.2,.12,-.2,s)]:[Wt(.24,.24,1.05,0,.62,0,"#c51a12",0,14),Wt(.27,.27,.08,0,1.18,0,"#c51a12",0,14),Wt(.28,.3,.12,0,.06,0,"#333",0,14)]),n[6]=be([gt(3.6,.1,1.5,0,2.5,-.3,"#2b3035"),gt(.07,2.5,.07,-1.7,1.25,-.95,a),gt(.07,2.5,.07,1.7,1.25,-.95,a),gt(3.4,1.7,.03,0,1.35,-1,"#8fa6ad"),gt(1.1,1.75,.12,1.65,1.3,-.2,s),gt(.98,1.6,.02,1.65,1.32,-.13,"#e9f1f5",1.6),gt(1.7,.05,.38,-.5,.5,-.75,h),Wt(.04,.04,3,-2.1,1.5,.5,a),gt(.5,.5,.05,-2.1,2.85,.5,e||i?"#0b4ea2":"#0a7a4a")]),n[7]=be([gt(1,1.83,.72,0,.92,0,r=="tokyo"?"#a8b4bb":"#8d2320"),gt(.86,1,.02,0,1.22,.37,"#dff1ff",1.8),...[0,1,2].flatMap(m=>[0,1,2,3,4].map(g=>gt(.11,.22,.03,-.32+g*.16,.9+m*.32,.385,["#d3202a","#1b6fd1","#1e9e4a","#f0b400","#7a3fd0"][(g+m*2)%5],.5))),gt(.5,.16,.02,0,.36,.37,"#20242a")]);let d=(m,g)=>hl(new xs(.33,.022,4,14).rotateY(Math.PI/2).translate(m,.34,g),"#111"),f=(m,g)=>[d(m,-.5),d(m,.5),gt(.035,.035,.62,m,.62,.05,g),gt(.035,.5,.035,m,.58,-.2,g),gt(.035,.5,.035,m,.62,.42,g),gt(.42,.03,.03,m,.92,.42,s),gt(.12,.05,.24,m,.86,-.22,"#111")];n[8]=be([...f(-.7,"#c33"),...f(-.2,"#2a6"),...f(.35,"#27c"),...f(.8,"#ddd"),gt(2.1,.05,.05,0,.74,0,a),gt(.05,.74,.05,-1.05,.37,0,a),gt(.05,.74,.05,1.05,.37,0,a)]),n[9]=be([Wt(.95,.85,.62,0,.31,0,"#9a978f",0,16),Wt(.8,.8,.04,0,.6,0,"#2f5d68",0,16),Wt(.16,.22,1.5,0,1,0,"#a5a29a",0,10),Wt(.3,.1,.3,0,1.8,0,"#a5a29a",0,10),gt(.04,.04,.5,0,1.25,.35,"#6d5a30")]),n[10]=be(e||i?[Wt(.075,.09,.92,0,.46,0,"#2b3034"),Wt(.08,.08,.06,0,.8,0,"#cfd3d6")]:[Wt(.05,.05,.82,0,.41,0,"#d86a14"),Wt(.053,.053,.1,0,.66,0,"#f4f4f4"),Wt(.053,.053,.1,0,.42,0,"#f4f4f4")]),n[11]=be([Wt(.13,.19,9.4,0,4.7,0,"#8a8882"),gt(1.7,.1,.1,0,8.55,0,"#6d6f70"),gt(1.1,.08,.08,0,7.8,0,"#6d6f70"),Wt(.26,.26,.85,.42,7.1,0,"#9da1a3",0,10),Wt(.05,.05,.2,-.7,8.7,0,"#eee"),Wt(.05,.05,.2,.7,8.7,0,"#eee"),Wt(.2,.2,1.5,0,1.6,0,"#e6c400",0,8)]),n[12]=be([gt(2.5,.34,.12,0,.78,0,"#f3f3f0"),gt(.45,.345,.125,-.9,.78,0,"#d2201a"),gt(.45,.345,.125,0,.78,0,"#d2201a"),gt(.45,.345,.125,.9,.78,0,"#d2201a"),gt(.08,.8,.5,-1.05,.4,0,s),gt(.08,.8,.5,1.05,.4,0,s),Wt(.08,.08,.14,-1.05,1.02,0,"#ff9a1f",3.3),Wt(.08,.08,.14,1.05,1.02,0,"#ff9a1f",3.3)]),n[13]=be([Wt(.035,.035,i?3.6:2.8,0,i?1.8:1.4,0,a)]),n[14]=be([gt(.42,.95,.4,-.46,.6,0,"#c81e1e"),gt(.42,.95,.4,0,.6,0,"#1f57b8"),gt(.42,.95,.4,.46,.6,0,"#d9a400"),gt(.34,.38,.02,-.46,.8,.21,"#dfe6ea"),gt(.34,.38,.02,0,.8,.21,"#dfe6ea"),gt(.34,.38,.02,.46,.8,.21,"#dfe6ea")]),n[17]=be([gt(1.9,1,1.6,0,.5,0,"#8e8d88"),gt(6.8,.09,1.7,0,.94,0,"#8e8d88")]),n[18]=be([gt(2.6,2.3,.06,0,1.15,0,e?"#d7d3c8":i?"#1d5b36":"#e9ecee"),gt(.09,2.45,.12,-1.28,1.2,0,a),gt(2.6,.16,.07,0,1.7,0,e?"#b51a16":i?"#e8e8e2":"#e8b400")]);let p=(m,g)=>[gt(.4,.04,.4,m,.45,g,"#8a5a30"),gt(.4,.4,.04,m,.68,g+Math.sign(g)*.19,"#8a5a30"),gt(.34,.44,.34,m,.22,g,s)];n[19]=be([Wt(.38,.38,.03,0,.74,0,"#e8e4da",0,12),Wt(.03,.03,.74,0,.37,0,s),...p(0,.62),...p(0,-.62),Wt(.03,.03,2.4,0,1.2,0,"#ddd"),Wt(.05,1.5,.5,0,2.45,0,"#b3201b",0,8)]);let x=e?[gt(.03,.9,.9,0,-.5,.85,"#d4121a"),gt(.04,.54,.17,0,-.5,.85,"#fff"),gt(.04,.17,.54,0,-.5,.85,"#fff")]:[...Array.from({length:7},(m,g)=>gt(.03,.1,1.5,0,-.1-g*.13,1,g%2?"#fff":"#b01c2a")),gt(.04,.45,.62,0,-.27,.56,"#1b2f5e")];return n[21]=be([gt(.05,.05,1.9,0,.02,.9,"#ccc"),...x]),n[22]=be(e?[Wt(.03,.03,2.5,0,1.25,0,a),gt(.5,.5,.03,0,2.3,0,"#0b4ea2"),gt(.1,.32,.035,-.07,2.3,0,"#fff"),gt(.17,.16,.035,.04,2.38,0,"#fff")]:i?[Wt(.03,.03,2.6,0,1.3,0,a),gt(.32,.46,.03,0,2.3,0,"#f2f2ee"),gt(.26,.1,.035,0,2.42,0,"#c4161c"),gt(.26,.04,.035,0,2.22,0,"#c4161c")]:[Wt(.03,.03,2.7,0,1.35,0,a),Wt(.3,.3,.03,0,0,0,"#c4161c",0,16).rotateX(Math.PI/2).translate(0,2.35,0),Wt(.23,.23,.035,0,0,0,"#1b4fb0",0,16).rotateX(Math.PI/2).translate(0,2.35,0)]),n[23]=be([gt(1.9,1,1,0,.85,0,"#c9ced1"),gt(1.7,.4,.02,0,.95,.51,"#d4a514"),Wt(.03,.03,2.4,0,1.6,0,"#ddd"),Wt(.06,1.35,.45,0,2.6,0,"#e0a800",0,8),Wt(.2,.2,.1,-.7,.3,.5,"#111").rotateX(0),Wt(.2,.2,.1,.7,.3,.5,"#111")]),n}var Eb={0:300,"0b":230,1:230,2:90,3:85,4:90,5:95,6:170,7:150,8:95,9:150,10:90,11:230,12:200,13:100,14:85,17:900,18:260,19:100,21:160,22:120,23:130},Wf={0:.16,1:.16,2:.6,3:.2,4:.3,5:.3,6:.3,7:.5,8:.7,9:.95,10:.12,11:.2,13:.08,14:.5,19:.5,22:.08,23:.9,12:1.1},ll=class ll{constructor(t,e,i,n,s,{cap:a=1200,cell:o=40,mk:c,shadow:l=!0}={}){this.items=n,this.reach=s,this.mk=c;let h=this.m=new Ai(e,i,Math.min(a,n.length));this.cap=h.count,h.count=0,h.frustumCulled=!1,h.castShadow=l,h.receiveShadow=!0,this.v=new Ii(new Float32Array(this.cap*4),4),h.geometry.setAttribute("iV",this.v),this.cell=o,this.C=new Map,n.forEach((u,d)=>{let f=Math.floor(u[0]/o)*10007+Math.floor(u[2]/o),p=this.C.get(f);p||this.C.set(f,p=[]),p.push(d)}),t.group.add(h)}near(t,e,i,n){let s=this.cell;for(let a=Math.floor((t-i)/s);a<=Math.floor((t+i)/s);a++)for(let o=Math.floor((e-i)/s);o<=Math.floor((e+i)/s);o++){let c=this.C.get(a*10007+o);if(c)for(let l of c){let h=this.items[l];!h.off&&(h[0]-t)**2+(h[2]-e)**2<i*i&&n(h,l)}}}fill(t,e,i=1){let n=0,s=ll.M,a=this.v.array;this.near(t,e,this.reach*i,o=>{n>=this.cap||(this.mk(o,s),this.m.setMatrixAt(n,s),a[n*4]=o[4]||0,o.c&&(a[n*4+1]=o.c[0],a[n*4+2]=o.c[1],a[n*4+3]=o.c[2]),n++)}),this.m.count=n,this.m.instanceMatrix.needsUpdate=!0,this.v.needsUpdate=!0}};Ui(ll,"M",new Kt);var ks=ll,Rb={zurich:"CAF\xC9|B\xC4CKEREI|APOTHEKE|KONDITOREI|BUCHHANDLUNG|UHREN|BIJOUTERIE|CONFISERIE|WEINBAR|RESTAURANT|BLUMEN|OPTIK|COIFFEUR|MODE|SCHUHE|K\xC4SEREI|CHOCOLATIER|GALERIE|PAPETERIE|VELO|REFORMHAUS|KIOSK|BAR|METZGEREI",nyc:"PIZZA|DELI|DINER|COFFEE|BAGELS|LIQUORS|PHARMACY|JEWELRY|STEAKHOUSE|BOOKS|FLOWERS|TAILOR|HOTEL|SALON|GYM|ELECTRONICS|SNEAKERS|RECORDS|CIGARS|HOT DOGS|TACOS|NOODLES|DONUTS|THEATRE",tokyo:"\u5C45\u9152\u5C4B|\u30E9\u30FC\u30E1\u30F3|\u5BFF\u53F8|\u30AB\u30E9\u30AA\u30B1|\u85AC\u5C40|\u55AB\u8336\u5E97|\u713C\u8089|\u9152\u5834|\u66F8\u5E97|\u30B2\u30FC\u30E0|\u30AB\u30D5\u30A7|\u7F8E\u5BB9\u5BA4|\u725B\u4E3C|\u3046\u3069\u3093|\u305D\u3070\u51E6|\u5929\u3077\u3089|\u53E4\u7740|\u9774\u5C02\u9580|\u6642\u8A08|\u773C\u93E1|\u30DB\u30C6\u30EB|\u8CEA\u5C4B|\u82B1\u5C4B|\u96FB\u5668"};function Cb(r,t){let e=Rb[r].split("|"),i=document.createElement("canvas"),n=t?1:.5;i.width=2048*n,i.height=1664*n;let s=i.getContext("2d");s.scale(n,n);let a=r=="tokyo"?[["#d81f26","#fff"],["#fff","#c11"],["#ffd21f","#111"],["#0f3fa8","#fff"],["#0b7d3e","#fff"],["#111","#ffe14d"],["#e6358a","#fff"],["#f5f0e2","#5a1010"]]:r=="nyc"?[["#0b0b0d","#ffcf3f"],["#b3121d","#fff"],["#0d4b2c","#f3e6bf"],["#133a80","#fff"],["#f3efe4","#a01018"],["#1a1a1d","#ff5a3c"],["#e8b100","#111"],["#3b0d3f","#ffd0ff"]]:[["#1b1d20","#efe6cf"],["#5d1318","#f4e8cf"],["#143528","#efe0b0"],["#f2ede0","#2a2018"],["#16294d","#f1ead8"],["#7a5a1f","#fff7e0"],["#2b2b2e","#fff"],["#e9e4d6","#8a1218"]];s.textAlign="center",s.textBaseline="middle";let o=r=="zurich"?"600 40px Georgia,serif":r=="nyc"?'800 42px "Helvetica Neue",Arial,sans-serif':'800 46px "Hiragino Sans","Noto Sans JP",sans-serif';for(let h=0;h<48;h++){let[u,d]=a[(h*5+(h>>3))%8],f=h%4*512,p=(h>>2)*64;s.fillStyle=u,s.fillRect(f,p,512,64),s.strokeStyle=d,s.globalAlpha=.5,s.lineWidth=2,s.strokeRect(f+5,p+5,502,54),s.globalAlpha=1,s.fillStyle=d,s.font=o,s.fillText(r=="tokyo"?e[h%24]+"  "+e[(h*7+3)%24]:e[h%24],f+256,p+35,470)}for(let h=0;h<32;h++){let[u,d]=a[(h*3+1)%8],f=h*64;s.fillStyle=u,s.fillRect(f,768,64,512),s.strokeStyle=d,s.lineWidth=2,s.globalAlpha=.6,s.strokeRect(f+4,772,56,504),s.globalAlpha=1,s.fillStyle=d;let p=[...e[h*5%24]],x=Math.min(56,470/p.length);s.font=`800 ${Math.min(50,x*.92)}px "Hiragino Sans","Noto Sans JP",Arial,sans-serif`,p.forEach((m,g)=>s.fillText(m,f+32,1024+(g-(p.length-1)/2)*x*1.35,54))}let c=r=="zurich"?["\u2615","\u271A","BAR","\u266B","\u2702","\u231A","\u2740","VELO"]:["BAR","\u271A","OPEN","24h","\u2702","\u266B","\u2605","EAT"];for(let h=0;h<48;h++){let[u,d]=a[h*3%8],f=h%16*128,p=1280+(h>>4)*128;s.fillStyle=u,s.fillRect(f,p,128,128),s.strokeStyle=d,s.lineWidth=5,s.strokeRect(f+8,p+8,112,112),s.fillStyle=h%8==1?"#19c14f":d;let x=c[h%8];s.font=`800 ${x.length>1?38:74}px Arial,sans-serif`,s.fillText(x,f+64,p+68,100)}let l=new tn(i);return l.colorSpace=Ne,l.flipY=!1,l.anisotropy=4,l}function Pb(r,t,e){let i=Math.max(r.length,1),n=Math.ceil(i/8),s=document.createElement("canvas"),a=e?1:.75;s.width=2048*a,s.height=n*40*a;let o=s.getContext("2d");o.scale(a,a),o.textAlign="center",o.textBaseline="middle",r.forEach((l,h)=>{let u=h%8*256,d=(h>>3)*40;o.fillStyle=t=="zurich"?"#0b3f8f":t=="nyc"?"#0a6b3c":"#0b4fa8",o.fillRect(u,d,256,40),o.fillStyle="#fff",o.font='600 25px "Helvetica Neue","Hiragino Sans",Arial,sans-serif',o.fillText(l,u+128,d+21,240)});let c=new tn(s);return c.colorSpace=Ne,c.flipY=!1,c.anisotropy=4,[c,n]}var cl=class extends wr{constructor(t,e,i){super(t,e,i),this.id=t.slice(2),this.free=!0,this.S={value:0}}async load(t){let e=this.C=ou[this.tod],i=(L,N=!0)=>Ce(`tex/g_${L}.webp`,{srgb:N,repeat:!0}),n=this.id,s=this.name,[a,o,c,l,h,u,d,f,p,x,m,g,b,_,y,A,M]=await Promise.all([bn(`world/${s}.wld`),Yc("sky/sky.json"),Ce(`sky/sky_${e.sky}.webp`),Kc(`sky/env_${e.sky}.hdr`),Ce(`world/${s}_splat.webp`),Ce(`world/${s}_light.webp`),jc(`world/${s}_sdf.webp`),i("asphalt"),i("asphalt_n",0),i("paver"),i("cobble"),i("tile"),i("grass"),bn("world/city_cars.msh"),Ce("tex/city_cars.webp",{srgb:!0}),bn("world/city_ppl.msh"),Ce("tex/city_ppl.webp",{srgb:!0})]),v=this.M=a.meta,w=this.B=a.bins;this.city=!0,this.track=new du(v,w,d),this.hAt=(L,N)=>this.track.tri(L,N),di.light.value=u,di.area.value.set(v.ext[0],v.ext[1],1/v.ext[2],1/v.ext[3]),di.amt.value=e.lamp,this.wet=e.wet,this.night=e.lamp>.3;let S=v.start[0],T=this.h0=Math.PI-S[2]*Math.PI/180,I=T+(this.tod=="noon"?2.5:.5);this.sky(t,{sj:o,sky:c,env:l,city:!0,fog:n=="zurich"?3e-4:45e-5,az:[Math.sin(I),Math.cos(I)],el:{golden:17,morning:24,dusk:8}[this.tod],fill:{golden:1.15,morning:1.5,noon:2.1,rain:1.25,dusk:1.1,night:1.35}[this.tod]});let E={noon:[.62,.74,1,1.5],morning:[.75,.8,1,.9],golden:[1,.74,.55,.75],rain:[.8,.88,1,.5]}[this.tod];E&&this.scene.add(new la(new Pt(E[0],E[1],E[2]),new Pt(.42,.37,.31),E[3]));let C=L=>a.parts.filter(N=>N.k==L);return this.ground(C("g"),C("m"),{splat:h,asp:f,aspN:p,pav:x,cob:m,gr:b}),await this.bld(a,C("b"),g),this.around(b),v.water&&this.water(),this.furniture(),await this.trees(w),await this.boards(),await this.landmarks(),n=="zurich"&&await this.alps(),this.traffic=new sl(this,{cars:_,carT:y,ppl:A,pplT:M}),this.setSpawn(S[0],S[1],T),this}setSpawn(t,e,i){let n=this.track,s=this.traffic.nearest(t,e,i);if(s){let a=s.o,o=Math.atan2(a.tx,a.tz);i!==void 0&&Math.cos(o-i)<0&&(o+=Math.PI);let c=!s.ow,l=(this.M.left?-1:1)*(c?s.w*.5:0);t=a.x-Math.cos(o)*l,e=a.z+Math.sin(o)*l,i=o}n.spawn={x:t,z:e,y:n.y(t,e),tx:Math.sin(i||0),tz:Math.cos(i||0),i:0}}geo(t,e){let i=new te,n=t.vb.buffer,s=t.vb.byteOffset,a=new We(new Uint16Array(n,s),8),o=new We(new Int16Array(n,s),8),c=new We(t.vb,16),l=new We(new Int8Array(n,s),16),h=(x,m,g,b)=>new ri(x,m,g,b);i.setAttribute("position",h(a,3,0,!0)),i.setAttribute("normal",h(l,3,8,!0)),i.setAttribute("aL",h(c,1,6,!1)),i.setAttribute("aS",h(c,1,7,!1)),i.setAttribute("aT",h(c,1,11,!1)),i.setAttribute("aU",h(o,2,6,!1)),i.setIndex(new le(e||t.ib,1));let u=0,d=0,f=0,p=a.array;for(let x=0;x<t.nv;x++)u=Math.max(u,p[x*8]),d=Math.max(d,p[x*8+1]),f=Math.max(f,p[x*8+2]);return i.boundingBox=new xi(new F,new F(u,d,f).divideScalar(65535)),i.boundingSphere=i.boundingBox.getBoundingSphere(new bi),i}put(t,e,i,n){let s=new Ct(this.geo(t,i),e);return s.position.set(...t.lo),s.scale.setScalar(t.sc),s.receiveShadow=!0,s.castShadow=n,s.matrixAutoUpdate=!1,s.updateMatrix(),this.group.add(s),s}ground(t,e,i){let n=this.C,s=this.track,a=new Qi(s.D,s.sx,s.sz,mn);a.minFilter=a.magFilter=Me,a.unpackAlignment=1,a.needsUpdate=!0,this.rainU={value:this.tod=="rain"?1:0};let o={zurich:0,nyc:1,tokyo:2}[this.id],c={uSd:{value:a},uSp:{value:i.splat},uA:{value:i.asp},uN:{value:i.aspN},uP:{value:i.pav},uCo:{value:i.cob},uG:{value:i.gr},uWet:{value:n.wet},uTm:this.time,uRain:this.rainU},l=f=>Ke(new ne({roughness:.9,polygonOffset:f,polygonOffsetFactor:-2,polygonOffsetUnits:-8}),"cgr"+o,p=>{Object.assign(p.uniforms,c),ci(p),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute float aL,aS; attribute vec2 aU; varying vec2 vU; flat varying vec2 vK;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aU/60.; vK=vec2(aL,aS);`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
#define CS ${o}
varying vec3 vW; varying vec2 vU; flat varying vec2 vK; uniform sampler2D uSd,uSp,uA,uN,uP,uCo,uG; uniform float uWet,uTm,uRain; float gR; vec3 gN; ${ii} ${Mn}
        float jnt(vec2 p,float w){ vec2 f=abs(fract(p)-.5),a=fwidth(p); vec2 j=smoothstep(.5-w-a,vec2(.5-w*.4),f)*clamp(w*3./max(a,vec2(1e-4)),0.,1.); return max(j.x,j.y); }`).replace("#include <map_fragment>",`int k=int(vK.x+.5); int c=int(vK.y+.5); vec2 q=vW.xz; vec2 sq=(q-uLA.xy)*uLA.zw; vec3 sp=texture2D(uSp,sq).rgb; float dr=(texture2D(uSd,sq).r*255.-128.)/12.; float ds=length(vViewPosition); float mid=fbm(q*.16),big=vn(q*.021); vec3 col; float ro=.9; float flat_=1.; gN=vec3(0.,0.,1.);
        if(k==0||k>=6&&k<8){ vec3 a1=texture2D(uA,q*.31).rgb,a2=texture2D(uA,vec2(q.y,-q.x)*.083+.3).rgb; col=(a1*.55+a2*.45)*vec3(.93,.92,.94)*(.72+.42*mid)*(.84+.32*big); float pt=smoothstep(.62,.64,vn(q*.17+3.))*.16; col*=1.-pt; float cr=smoothstep(.045,.0,abs(vn(q*.33+9.)-.5))*.35*smoothstep(60.,10.,ds); col*=1.-cr;
          #if CS==0
          if(k==0) col=mix(col,texture2D(uCo,q*.36).rgb*(.55+.5*mid),smoothstep(.35,.65,sp.r+.2*(mid-.5)));
          #endif
          float gut=smoothstep(-.75,-.1,dr); if(k==0){ col*=1.-.38*gut*(.6+.6*mid); }
          if(k==6){ vec3 mc=vec3(.80,.80,.78)*(.66+.4*mid); float wr=smoothstep(.16,.5,fbm(q*2.3)+.2); vec3 as=col;
            if(c==0) col=mix(as,mc,wr*.93); else if(c==1) col=mix(as,vec3(.86,.55,.05)*(.72+.4*mid),wr*.95); else if(c==2){ float r=length(vU); float gd=max(step(.62,fract(vU.x*5.)),step(.62,fract(vU.y*5.))); col=r<1.?mix(vec3(.13),vec3(.23),gd)*(r>.86?.6:1.):as; ro=r<1.?.5:ro; } else if(c==3){ col=vec3(.42,.42,.43); ro=.28; } else if(c==4){ col=mix(as,vec3(.38,.375,.36)*(.7+.5*mid),.55); col*=1.-.4*jnt(vec2(vU.x/6.,.25),.004); } else if(c==5) col=mix(as,vec3(.36,.075,.06)*(.7+.6*mid),.85*wr); else if(c==6) col=texture2D(uCo,q*.9).rgb*vec3(.55,.48,.42)*(.5+.6*mid)*(abs(vU.y-1.5)<1.3&&fract(vU.x/.62)<.36?1.5:.8); }
          if(k==7){ float e=min(vU.y,8.6-vU.y); float l=(1.-smoothstep(.07,.1,abs(e-.55)))+(1.-smoothstep(.07,.1,abs(e-4.3)))*step(fract(vU.x/12.),.5); col=mix(col,vec3(.75),clamp(l,0.,1.)*.85); }
          float pud=smoothstep(.40,.62,fbm(q*.13+11.)+.10*uRain+.12*gut); gR=uWet*mix(.40,1.,pud); if(k==6&&c==3) gR=0.; col*=mix(1.,.50,min(gR*1.2,1.)); gN=texture2D(uN,q*.31).xyz*2.-1.; gN.xy*=(1.-smoothstep(12.,70.,ds))*mix(.9,.05,pud*uWet);
          if(uRain>.5&&ds<40.){ for(int i=0;i<2;i++){ vec2 g=q*(1.7+float(i)*.9),id=floor(g),f=fract(g)-.5; float h=h21(id+float(i)*17.),tt=fract(uTm*1.4+h); vec2 o=(vec2(h21(id+3.),h21(id+9.))-.5)*.5; float r=length(f-o); gN.xy+=normalize(f-o+1e-4)*sin((r-tt*.42)*42.)*exp(-abs(r-tt*.42)*20.)*(1.-tt)*.55*pud; } } ro=mix(ro-.04,.09,smoothstep(.2,.95,gR)); }
        else if(k==1){
          #if CS==0
          vec3 side=(texture2D(uA,q*.55).rgb*.6+texture2D(uA,q.yx*.13).rgb*.4)*vec3(1.28,1.27,1.25)*(.78+.36*mid); vec3 pl=texture2D(uCo,q*.36).rgb*(.72+.5*mid)*1.05; col=mix(side,pl,smoothstep(.35,.65,sp.r+.2*(mid-.5)));
          #elif CS==1
          vec2 sl=q*mat2(.8746,-.4848,.4848,.8746)/1.52; col=vec3(.50,.49,.47)*(.62+.45*mid)*(.86+.24*h21(floor(sl)))*(.8+.35*texture2D(uA,q*.6).g*2.); col*=1.-.55*jnt(sl,.012); col*=1.-.25*smoothstep(.62,.7,vn(q*3.1));
          #else
          vec3 pv=texture2D(uP,q*.28).rgb*(.72+.42*mid); vec2 tl=q/vec2(.6,.3); tl.x+=.5*mod(floor(tl.y),2.); vec3 br=mix(vec3(.46,.42,.39),vec3(.40,.31,.27),h21(floor(tl)))*(.7+.45*mid); br*=1.-.4*jnt(tl,.02); col=mix(pv*.95,br,step(.45,vn(q*.012+4.))); float ty=step(abs(dr-1.15),.16); vec2 bp=fract(q/.075)-.5; col=mix(col,vec3(.80,.56,.05)*(.75+.35*mid)*(1.-.22*smoothstep(.34,.2,length(bp))*smoothstep(20.,6.,ds)),ty*step(sp.g,.4));
          #endif
          vec3 gs=(texture2D(uG,q*.19).rgb*.6+texture2D(uG,q.yx*.043).rgb*.4)*vec3(.74,.92,.52)*(.7+.6*mid); col=mix(col,gs,smoothstep(.35,.65,sp.g+.25*(mid-.5))*smoothstep(.3,.5,dr)); float cb=1.-smoothstep(.26,.30,dr); vec3 gn3=vec3(.55,.54,.52)*(.66+.36*mid)*(.85+.3*vn(q*9.)); col=mix(col,gn3,cb); col*=mix(.5,1.,sp.b); gR=uWet*.55*(1.-smoothstep(.3,.6,sp.g)); col*=1.-.42*gR; ro=mix(.9,.3,gR); gR*=.7; }
        else { flat_=0.; gR=0.; if(k==2){ col=vec3(.50,.49,.47)*(.6+.45*mid); col*=1.-.5*jnt(vec2(vU.x/1.,.25),.01); } else if(k==3){ vec2 b=vec2(vU.x/.9+.5*mod(floor(vU.y/.42),2.),vU.y/.42); col=vec3(.44,.42,.38)*(.55+.5*mid)*(.8+.35*h21(floor(b))); col*=1.-.5*jnt(b,.03); col*=mix(.5,1.,smoothstep(.1,1.1,vW.y)); } else col=vec3(.47,.46,.44)*(.6+.5*fbm(vW.xz*.3+vW.y*.4))*(k==4?.55:1.); }
        diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=ro;").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(gN.x,0.,-gN.y,0.)).xyz*flat_);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,flat_>.5?vec3(0.,1.,0.):inverseTransformDirection(normal,viewMatrix))*(diffuseColor.rgb+vec3(.012)*gR);").replace("#include <dithering_fragment>","gl_FragColor.a=1.-min(gR*flat_,.98);")}),h=this.gmat=l(!1),u=l(!0),d=Ke(new ne({color:2896952,roughness:.5,metalness:.4,side:Ae}),"crail",f=>{ci(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aU; varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aU/60.;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec2 vU; ${ii}`).replace("#include <map_fragment>","float w=fwidth(vU.x); float bar=max(step(abs(fract(vU.x/.14)-.5),.09+min(w*1.2,.12)),step(abs(fract(vU.x/3.)-.5),.012)); if(vU.y>.07&&vU.y<.9&&bar<.5) discard;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,vec3(0.,.6,0.))*diffuseColor.rgb;")});for(let f of t){let p=[],x=[],m=f.ib,g=f.vb;for(let _=0;_<m.length;_+=3)(g[m[_]*16+6]==5?x:p).push(m[_],m[_+1],m[_+2]);let b=f.nv>65535?Uint32Array:Uint16Array;p.length&&this.put(f,h,new b(p),!1),x.length&&this.put(f,d,new b(x),!1)}for(let f of e){let p=this.put(f,u,null,!1);p.renderOrder=1}}async bld(t,e,i){let n={meta:t.meta,parts:e,bins:t.bins};this.tile=i,await this.buildings(n,null,`tex/sc_${this.id=="zurich"?"zh":this.id}`)}around(t){let e=Ke(new ne({roughness:.95}),"cfar",a=>{a.uniforms.uG={value:t},ci(a),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uG; ${Mn}`).replace("#include <map_fragment>",`vec2 q=vW.xz; float b=fbm(q*.0055),h=vn(q*.045); vec3 g=texture2D(uG,q*.02).rgb*.5+texture2D(uG,q*.0041).rgb*.5; vec3 wood=g*vec3(.36,.52,.30),fld=g*vec3(.85,1.02,.55),town=mix(vec3(.21,.19,.17),vec3(.10,.14,.07),smoothstep(.4,.6,h))*(.75+.5*mix(h21(floor(q/14.)),.5,smoothstep(500.,1800.,length(vViewPosition)))); vec3 col=mix(fld,wood,smoothstep(.45,.6,b+vW.y*.0009)); ${this.id=="zurich"?"col=mix(town,col,smoothstep(20.,130.,vW.y+90.*(b-.5)));":"col=town*.8;"} col=mix(col,vec3(.62,.66,.72),smoothstep(1100.,1700.,vW.y)); diffuseColor.rgb=col;`)}),i=this.M,n=this.B,s=(a,o)=>{let c=a.nx||a.n,l=a.nz||a.n,h=32;for(let u=0;u<l-1;u+=h)for(let d=0;d<c-1;d+=h){let f=Math.min(h,c-1-d),p=Math.min(h,l-1-u),x=new Float32Array((f+1)*(p+1)*3),m=[],g=-99;for(let _=0;_<=p;_++)for(let y=0;y<=f;y++){let A=(_*(f+1)+y)*3,M=o[(u+_)*c+d+y]/16-20;x[A]=a.x0+(d+y)*a.res,x[A+1]=M,x[A+2]=a.z0+(u+_)*a.res,g=Math.max(g,M)}if(g<-7)continue;for(let _=0;_<p;_++)for(let y=0;y<f;y++){let A=_*(f+1)+y,M=A+1,v=A+f+1;x[A*3+1]<-15&&x[M*3+1]<-15&&x[v*3+1]<-15||m.push(A,v,M,M,v,v+1)}let b=new te;b.setAttribute("position",new le(x,3)),b.setIndex(m),b.computeVertexNormals(),this.group.add(new Ct(b,e))}};if(s(i.near,n.near),i.far&&s(i.far,n.far),!i.far){let a=new Ct(new Ln(1500,12e3,40,1),e);a.rotation.x=-Math.PI/2,a.position.y=1,this.group.add(a)}}propMat(){let t=this.night;return this.pmat||=Ke(new ne({roughness:.55,metalness:.1}),"prop",e=>{Object.assign(e.uniforms,{uTm:this.time,uGl:{value:t?1:.22}}),ci(e),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aC,iV; varying vec4 vC; varying float vV;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=aC; vV=iV.x;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec4 vC; varying float vV; uniform float uTm,uGl; ${ii}
      float sig(float v){ float c=floor(v*.5+.01),g=v-c*2.; float t=mod(uTm+c*7.3+(g>.5?${Ma/2}.:0.),${Ma}.); return t<10.4?2.:t<12.2?1.:0.; }`).replace("#include <map_fragment>","float em=0.; diffuseColor.rgb=vC.rgb; if(vC.a>.01){ if(vC.a<1.05) em=uGl>.5?16.:.5; else if(vC.a<1.95) em=uGl*1.6+.15; else { float s=sig(vV); if(vC.a<2.5) em=s<.5?5.:.06; else if(vC.a<3.2) em=abs(s-1.)<.5?5.:.06; else if(vC.a<3.5) em=step(.5,fract(uTm*1.2))*6.; else if(vC.a<4.5) em=s>1.5?5.:.06; else if(vC.a<5.5) em=s<.5?4.:.05; else em=s>.5?4.:.05; em*=uGl>.5?1.:.75; if(em<.1) diffuseColor.rgb*=.12; } }").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,vec3(0.,.6,0.))*diffuseColor.rgb+vC.rgb*em;")})}furniture(){let t=this.B.prop,e=t.length/6,i={},n=this.id,s=this.M.left?-1:1,a=Ab(n,s),o=this.q.lod?.62:1;this.pools=[],this.solid=new Map,this.parked=[];let c=new Kt,l=new He,h=new He,u=new F,d=new F,f=new F(1,1,1);for(let S=0;S<e;S++){let T=S*6,I=t[T],E=[t[T+1],t[T+2],t[T+3],t[T+4],t[T+5]];if(I==15){E.t=15,this.parked.push(E);continue}I==0&&E[4]==1&&(I="0b"),E.t=I,(i[I]||=[]).push(E),Wf[I]&&this.addSolid(E,Wf[I])}let p=(S,T)=>{l.setFromAxisAngle(rl,S[3]),S.fall&&(h.setFromAxisAngle(u.set(S.fall[1],0,-S.fall[0]),S.fall[2]),l.premultiply(h)),T.compose(d.set(S[0],S[1],S[2]),l,f)};for(let S in i){if(!a[S])continue;let T=p;S=="17"&&(T=(E,C)=>{l.setFromAxisAngle(rl,E[3]),C.compose(d.set(E[0],E[1],E[2]),l,u.set(1,E[4],1))});let I=new ks(this,a[S],this.propMat(),i[S],Eb[S]||100,{mk:T,cap:S==0?420:500,shadow:!this.night||S==18});I.k=+S>1&&+S!=17&&+S!=11?o:Math.max(o,.75),this.pools.push(I)}if(this.lampPool=i[0]||[],this.steam=i[16]||[],i[13]){let[S,T]=Pb(this.M.names,n,!this.q.lod),I=n=="nyc"?1.25:1.1,E=.2,C=n=="nyc"?3.4:2.65,L=new te,N=.03;L.setAttribute("position",new Ht([N,C-E,I,N,C-E,0,N,C,0,N,C,I,-N,C-E,0,-N,C-E,I,-N,C,I,-N,C,0],3)),L.setAttribute("uv",new Ht([0,1,1,1,1,0,0,0,0,1,1,1,1,0,0,0],2)),L.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),L.computeVertexNormals();let z=this.atlasMat(S,`vec2(mod(iV.x,8.)+uv.x,floor(iV.x/8.+.001)+uv.y)/vec2(8.,${T}.)`,this.night?.5:0,"nm"+T);this.pools.push(Object.assign(new ks(this,L,z,i[13],95,{mk:p,cap:260,shadow:!1}),{k:1}))}let x=this.B.sgn,m=[],g=[];for(let S=0;S<x.length;S+=8){let T=[x[S],x[S+1],x[S+2],x[S+3],x[S+6]];T.w=x[S+4],T.h=x[S+5],(x[S+7]?g:m).push(T)}let b=Cb(n,!this.q.lod),_=new Re(1,1,1),y=(S,T,I)=>this.atlasMat(b,S,I,T),A=this.night?n=="zurich"?1.1:2.1:.12,M=(S,T)=>{l.setFromAxisAngle(rl,S[3]),T.compose(d.set(S[0],S[1],S[2]),l,u.set(S.w,S.h,.16))};m.length&&this.pools.push(Object.assign(new ks(this,_.clone(),y("vec2(mod(iV.x,4.)+uv.x,floor(iV.x/4.+.001)+1.-uv.y)*vec2(512.,64.)/vec2(2048.,1664.)","sgH",A),m,240,{mk:M,cap:1500,shadow:!1}),{k:o})),g.length&&this.pools.push(Object.assign(new ks(this,_.clone(),n=="tokyo"?y("(vec2(mod(iV.x,32.)*64.,768.)+vec2(uv.x*64.,(1.-uv.y)*512.))/vec2(2048.,1664.)","sgV",A*1.15):y("(vec2(mod(iV.x,16.),floor(iV.x/16.+.001))*128.+vec2(0.,1280.)+vec2(uv.x,1.-uv.y)*128.)/vec2(2048.,1664.)","sgQ",A),g,260,{mk:M,cap:1300,shadow:!1}),{k:o}));let v=this.B.wire,w=[];for(let S=0;S<v.length;S+=7){let I=v[S+6];for(let E=0;E<6;E++)for(let C of[E/6,(E+1)/6])w.push(v[S]+(v[S+3]-v[S])*C,v[S+1]+(v[S+4]-v[S+1])*C-I*4*C*(1-C),v[S+2]+(v[S+5]-v[S+2])*C)}if(w.length){let S=new te;S.setAttribute("position",new Ht(w,3));let T=new ps(S,new ar({color:this.night?329226:1513756}));this.group.add(T)}if(this.night){let S=[],T=n=="zurich"?1.75:n=="nyc"?2.4:1.7,I=n=="zurich"?7.2:n=="nyc"?8.3:7.1;for(let C of i[0]||[])S.push(C[0]+Math.sin(C[3])*T,C[1]+I,C[2]+Math.cos(C[3])*T);for(let C of i["0b"]||[])S.push(C[0],C[1]+6.35,C[2]);let E=n=="tokyo"?[.92,.95,1]:[1,.78,.5];S.length&&this.glow(S,new Pt(...E).multiplyScalar(.3),2.3)}}atlasMat(t,e,i,n){return Ke(new ne({map:t,roughness:.5}),"atl"+n,s=>{ci(s),s.uniforms.uE={value:i},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iV; varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=${e};`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec2 vQ; uniform float uE; ${ii}`).replace("#include <map_fragment>","vec4 tq=texture2D(map,vQ); diffuseColor.rgb=tq.rgb;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,vec3(0.,.6,0.))*diffuseColor.rgb+diffuseColor.rgb*uE;")})}addSolid(t,e){t.r=e;let i=Math.floor(t[0]/8)*10007+Math.floor(t[2]/8),n=this.solid.get(i);n||this.solid.set(i,n=[]),n.push(t)}bumpProps(t){let e=0,i=0,n=0,s=Math.sin(t.h),a=Math.cos(t.h),o=Math.floor(t.x/8),c=Math.floor(t.z/8),l=t.speed;for(let h=o-1;h<=o+1;h++)for(let u=c-1;u<=c+1;u++){let d=this.solid.get(h*10007+u);if(d)for(let f of d){if(f.fall||f.off)continue;let p=f[0]-t.x,x=f[2]-t.z,m=p*s+x*a,g=p*a-x*s,b=Math.abs(m)-t.Ln*.5,_=Math.abs(g)-t.W*.5;if(b>f.r||_>f.r)continue;if(f.t=="tree"||f.t==11||f.t==9||f.t==12||(f.t==0||f.t==1||f.t==6)&&l<11){let A,M,v;if(b>_){let S=Math.sign(m);A=-s*S,M=-a*S,v=f.r-b}else{let S=Math.sign(g);A=-a*S,M=s*S,v=f.r-_}let w=t.impulse(f[0],f[2],A,M,.15,.2);t.x+=A*v,t.z+=M*v,w>e&&(e=w,i=f[0],n=f[2])}else if(l>1){let A=f.t==0||f.t==1||f.t==6?.82:.965;t.vx*=A,t.vz*=A;let M=Math.hypot(t.vx,t.vz)||1;f.fall=[t.vx/M,t.vz/M,.02,.6+l*.12],(this.falling||=[]).push(f),this.dirty=!0,e=Math.max(e,Math.min(l*.3,5)),i=f[0],n=f[2]}}}return[e,i,n]}async trees(t){let e=t.tree;for(let s=0;s<e.length;s+=5)this.addSolid(Object.assign([e[s],e[s+1],e[s+2],0,0],{t:"tree"}),.22);let i=this.start;this.start=()=>0;let n={tree:e,lamp:[],board:[]};await this.props(n,null)}async boards(){let t=this.B.board,e=[],i=[],n=await Ce("tex/b_city.webp",{srgb:!0}),s={zurich:[1,4,1,4,0],nyc:[0,1,4,2,1],tokyo:[2,3,0,2,3]}[this.id];for(let p=0;p<t.length;p+=7){let x=[t[p],t[p+1],t[p+2],t[p+3],0],m=t[p+6];x.w=t[p+4],x.h=t[p+5],m>=100?(x[4]=m%5,e.push(x)):(x[4]=s[m%5],i.push(x))}let a=new He,o=new F,c=new F,l=(p,x)=>{a.setFromAxisAngle(rl,p[3]),x.compose(o.set(p[0],p[1],p[2]),a,c.set(p.w,p.h,.4))},h=new Re(1,1,1),u=h.attributes.uv,d=h.attributes.normal;for(let p=0;p<u.count;p++)d.getZ(p)<.5&&u.setXY(p,.004,.996);let f=this.night?1.5:.45;for(let[p,x,m]of[[e,"(vec2(mod(iV.x,3.)*682.,floor(iV.x/3.+.001)*384.)+vec2(uv.x*681.,(1.-uv.y)*383.))/vec2(2048.,1504.)","bL"],[i,"(vec2(iV.x*409.,768.)+vec2(uv.x*408.,(1.-uv.y)*727.))/vec2(2048.,1504.)","bP"]])p.length&&this.pools.push(Object.assign(new ks(this,h.clone(),this.atlasMat(n,x,f,m),p,620,{mk:l,cap:700,shadow:!1}),{k:1}))}async landmarks(){let t=this.M.models;if(!t.length)return;let[e,i]=await Promise.all([bn(`world/lm_${this.id}.msh`),Ce(`tex/lm_${this.id}.webp`,{srgb:!0})]),n=Ke(new ne({map:i,roughness:.78}),"lmk",a=>{ci(a),a.uniforms.uNi={value:this.night?.16:0},a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uNi; ${ii}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,inverseTransformDirection(normal,viewMatrix))*diffuseColor.rgb+diffuseColor.rgb*vec3(1.,.8,.55)*uNi;")}),s={gross:["z",1,0],peter:["z",1,0],frau:["x",1,0],opera:["x",0,1],gc:["z",0,1],109:["z",1,0],hb:["x",1,0],chry:["z",0,1]};this.lm={};for(let a of t){let o=e.parts.find(C=>C.name==a.id);if(!o)continue;let c=this.modelGeo(o);c.computeBoundingBox();let l=c.boundingBox.getSize(new F).multiplyScalar(o.sc),[h,u,d]=s[a.id],[f,p,x,m,g]=a.foot,b=a.id=="gc"||a.id=="109"?Math.abs(Math.sin(g)*u+Math.cos(g)*d)>.7?g:g+Math.PI/2:g,_=b==g?x:m,y=b==g?m:x,A=b;Math.sin(A)*u+Math.cos(A)*d<0&&(A+=Math.PI);let M,v,w=a.H/l.y,S=a.y;if(h=="z"?(v=_/l.z,M=y/l.x):(M=_/l.x,v=y/l.z,A=A-Math.PI/2),a.id=="hb"){let C=[Math.sin(A),Math.cos(A)];M=190/l.x,v=38/l.z,a.hb?[f,p]=a.hb:(f+=C[0]*(m/2+6),p+=C[1]*(m/2+6))}a.id=="chry"&&(M=v=33/Math.max(l.x,l.z),S=a.y+199,A=.5061);let T=new Ct(c,n);T.position.set(f,S-.1,p),T.rotation.y=A,T.scale.set(M,w,v).multiplyScalar(1);let I=new Ct(c,n);I.position.set(...o.lo),I.scale.setScalar(o.sc),I.castShadow=I.receiveShadow=!0;let E=new Ge;E.position.copy(T.position),E.rotation.y=A,E.scale.copy(T.scale),E.add(I),this.group.add(E),this.lm[a.id]=E,this.stamp(f,p,A,l.x*M/2,l.z*v/2,a.id)}}stamp(t,e,i,n,s,a){if(a=="chry")return;let o=this.track,c=Math.sin(i),l=Math.cos(i),h=Math.hypot(n,s)+10,u=o.M;for(let d=Math.max(0,(e-h-u.ext[1])*o.kz|0);d<Math.min(o.sz,(e+h-u.ext[1])*o.kz);d++)for(let f=Math.max(0,(t-h-u.ext[0])*o.kx|0);f<Math.min(o.sx,(t+h-u.ext[0])*o.kx);f++){let p=(f+.5)/o.kx+u.ext[0]-t,x=(d+.5)/o.kz+u.ext[1]-e,m=Math.abs(p*l-x*c)-n,g=Math.abs(p*c+x*l)-s,b=m>0||g>0?Math.hypot(Math.max(m,0),Math.max(g,0)):Math.max(m,g),_=(d*o.sx+f)*2+1;o.D[_]=Math.min(o.D[_],Us(Math.round(b*12+128),0,255))}}modelGeo(t){let e=new te,i=t.vb.buffer,n=t.vb.byteOffset,s=new We(new Uint16Array(i,n),8),a=new We(new Int8Array(i,n),16);return e.setAttribute("position",new ri(s,3,0,!0)),e.setAttribute("normal",new ri(a,3,8,!0)),e.setAttribute("uv",new ri(s,2,6,!0)),e.setIndex(new le(t.ib,1)),e}async alps(){let t=await Ce("tex/alps.webp",{srgb:!0}),e=13500,i=new wi(e,e,3300,48,1,!0,-.62,1.24),n=this.C,s={noon:[1.5,1.55,1.7],morning:[1.1,1.05,1.1],golden:[1.35,.95,.8],dusk:[.42,.32,.42],night:[.012,.016,.03],rain:[.55,.58,.62]}[this.tod],a=new ye({side:qe,transparent:!0,depthWrite:!1,uniforms:{map:{value:t},k:{value:new F(...s)},f:{value:this.scene.fog.color},fk:{value:this.tod=="rain"?.9:this.tod=="morning"?.5:.3}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D map; uniform vec3 k,f; uniform float fk; void main(){ float x=1.-u.x; vec3 c=texture2D(map,vec2(x,mix(.565,.36,u.y))).rgb; float s=texture2D(map,vec2(x,.30)).b; float sky=smoothstep(.05,.14,c.b-c.r)*smoothstep(.42,.62,u.y); float a=(1.-sky)*smoothstep(.95,.7,u.y)*smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x); c=mix(c*k,f,fk+.35*(1.-u.y)); gl_FragColor=vec4(c,a); }"}),o=new Ct(i,a);o.position.set(600,1050,300),o.rotation.y=.18,o.renderOrder=-5,o.frustumCulled=!1,this.group.add(o),this.alp=o}refresh(t,e){let i=this.lastP;if(!(!e&&!this.dirty&&i&&(i.x-t.x)**2+(i.z-t.z)**2<100)){this.lastP={x:t.x,z:t.z},this.dirty=!1;for(let n of this.pools)n.fill(t.x,t.z,n.k);this.traffic?.parkFill(t.x,t.z)}}update(t,e){super.update(t,e);let i=this.falling;if(i?.length&&t){for(let n of i)n.fall[3]+=t*5,n.fall[2]+=n.fall[3]*t,n.fall[2]>=1.5&&(n.fall[2]=1.5,n.dn=1);this.falling=i.filter(n=>!n.dn),this.dirty=!0}this.refresh(e.position),this.traffic&&this.traffic.update(t,e)}};var ul=[["Sunrise Drive","Happy Deep House"],["Riviera Feeling","Happy Deep House"],["Golden Lane","Happy Deep House"],["Palm Boulevard","Happy Deep House"],["Late Summer","Happy Deep House"],["Block Heater","Hip-Hop"],["Sky Full of Roads","Stadium Pop-Rock"],["Iron Apex","Heavy Metal"]],wa=ul,Ib={v8:[0,90,270,360,450,540,630,180],v8f:[0,90,180,270,360,450,540,630],i6:[0,120,240,360,480,600],flat6:[0,120,240,360,480,600],v12:[0,60,120,180,240,300,360,420,480,540,600,660]},Lb={v8:[.62,105,260,640,.9],v8f:[.45,210,720,1650,.7],i6:[.5,165,520,1350,.65],flat6:[.48,190,610,1900,.75],v12:[.4,260,980,2500,.6]},Db=()=>new Promise(r=>setTimeout(r)),dl=class{constructor(){this.vol={master:.9,music:.5,fx:.9,voice:1},this.buf={},this.idx=0,this.on=!1}async unlock(){if(this.c){this.c.state!="running"&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t({latencyHint:"interactive"});try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let i=s=>{let a=e.createGain();return a.gain.value=s,a};this.out=i(this.vol.master);let n=e.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=5,n.attack.value=.004,n.release.value=.18,this.out.connect(n).connect(e.destination),this.fx=i(this.vol.fx),this.mus=i(this.vol.music),this.vo=i(this.vol.voice*1.25);for(let s of[this.fx,this.mus,this.vo])s.connect(this.out);this.el=new Audio,this.el.preload="auto",this.el.onended=()=>this.next(1);try{e.createMediaElementSource(this.el).connect(this.mus),this.routed=!0}catch{}e.resume(),this.noise=this.mkNoise(),this.pre()}mkNoise(){let t=this.c,e=t.createBuffer(1,t.sampleRate*2,t.sampleRate),i=e.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;return e}async load(t,e="mp3"){if(this.c){if(this.buf[t])return this.buf[t];try{let i=await _r(`snd/${t}.${e}`);return this.buf[t]=await new Promise((n,s)=>this.c.decodeAudioData(i,n,s))}catch(i){return console.warn("snd",t,i),null}}}pre(){for(let t of["screech","crash","bov","pops","start","crowd"])this.load(t)}voicePre(t,e){if(this.c)for(let i of[0,1,2,3,4,5,e])this.load(t+"_"+i)}set(t,e){if(this.vol[t]=e,!this.c)return;({master:this.out,music:this.mus,fx:this.fx,voice:this.vo})[t].gain.setTargetAtTime(t=="voice"?e*1.25:e,this.c.currentTime,.05),t=="music"&&!this.routed&&(this.el.volume=e)}play(t,{g:e=1,r:i=1,out:n=this.fx,at:s=0,off:a=0,dur:o}={}){let c=this.buf[t];if(!c||!this.c)return;let l=this.c.createBufferSource(),h=this.c.createGain();return l.buffer=c,l.playbackRate.value=i,h.gain.value=e,l.connect(h).connect(n),l.start(this.c.currentTime+s,a,o),l}voice(t){if(!this.buf[t])return this.load(t).then(e=>e&&this.voice(t));this.duck(1.8),this.play(t,{out:this.vo})}duck(t){if(!this.c)return;let e=this.mus.gain,i=this.c.currentTime;e.cancelScheduledValues(i),e.setTargetAtTime(this.vol.music*.35,i,.08),e.setTargetAtTime(this.vol.music,i+t,.4)}horn(t=0,e=.2){if(!this.c||e<.004)return;let i=this.c,n=i.currentTime,s=t==2,a=[[410,512],[330,415],[1320,2093]][t],o=i.createGain(),c=i.createBiquadFilter(),l=s?1.1:.32+Math.random()*.4;if(c.type="lowpass",c.frequency.value=s?6e3:2300,o.gain.setValueAtTime(1e-4,n),o.connect(c).connect(this.fx),s)for(let h of[0,.34])o.gain.setValueAtTime(e*.8,n+h),o.gain.exponentialRampToValueAtTime(e*.06,n+h+.3);else o.gain.exponentialRampToValueAtTime(e*.5,n+.02),o.gain.setValueAtTime(e*.5,n+l-.05);o.gain.exponentialRampToValueAtTime(1e-4,n+l);for(let h of a){let u=i.createOscillator();u.type=s?"sine":"sawtooth",u.frequency.value=h,u.connect(o),u.start(n),u.stop(n+l+.05)}}count(t){let i=[[0,1.15],[1.2,1.15],[2.4,1.15],[3.6,1.15]][t],n=this.c?.createOscillator?.();if(!n)return;let s=this.c.createGain(),a=this.c.currentTime;n.frequency.value=t==3?1046:523,s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(.16,a+.01),s.gain.exponentialRampToValueAtTime(1e-4,a+(t==3?.8:.28)),n.connect(s).connect(this.fx),n.start(),n.stop(a+1),this.play("en_0",{out:this.vo,off:i[0],dur:i[1]})}ui(t=0){if(!this.c)return;let e=this.c.currentTime,i=this.c.createOscillator(),n=this.c.createGain();i.type="triangle",i.frequency.setValueAtTime([620,880,220][t],e),i.frequency.exponentialRampToValueAtTime([740,1320,160][t],e+.07),n.gain.setValueAtTime(.07,e),n.gain.exponentialRampToValueAtTime(1e-4,e+.12),i.connect(n).connect(this.fx),i.start(),i.stop(e+.13)}cash(){[880,1174,1760].forEach((t,e)=>{if(!this.c)return;let i=this.c.currentTime+e*.07,n=this.c.createOscillator(),s=this.c.createGain();n.frequency.value=t,s.gain.setValueAtTime(.09,i),s.gain.exponentialRampToValueAtTime(1e-4,i+.3),n.connect(s).connect(this.fx),n.start(i),n.stop(i+.32)})}wrench(){if(this.c)for(let t=0;t<9;t++){let e=this.c.createBufferSource(),i=this.c.createBiquadFilter(),n=this.c.createGain(),s=this.c.currentTime+t*.045;e.buffer=this.noise,i.type="bandpass",i.frequency.value=2300+t*60,i.Q.value=7,n.gain.setValueAtTime(.5,s),n.gain.exponentialRampToValueAtTime(.001,s+.035),e.connect(i).connect(n).connect(this.fx),e.start(s,t*.1,.05)}}music(t=this.idx){if(!this.el)return;this.idx=(t+ul.length)%ul.length;let e=Ns+`mus/m${this.idx}.mp3`;this.el.src!=e&&(this.el.src=e),this.el.play().catch(()=>{}),this.on=!0,this.cb?.(ul[this.idx])}next(t){this.music(this.idx+t)}toggle(){this.el&&(this.on?(this.el.pause(),this.on=!1,this.cb?.(null)):this.music())}async cycle(t,e,i){let n=t+e+i;if(this.buf[n])return this.buf[n];let s=24e3,a=Ib[t],[o,c,l,h,u]=Lb[t],d=120/e,f=Math.max(4,Math.round(1.1/d)),p=Math.round(f*d*s),x=new Float32Array(p),m=7,g=()=>(m=m*16807%2147483647)/2147483647,b=a.map(()=>1+(g()-.5)*.22);for(let M=0;M<f;M++)a.forEach((v,w)=>{let S=(M+v/720)*d*s+(g()-.5)*s*4e-4*u,T=b[w]*(1+(g()-.5)*.16*u),I=Math.min(d*s/a.length*1.5,s*.011)*(i?.85:1.1),E=Math.ceil(I*3);for(let C=0;C<E;C++){let L=C/I,N=Math.exp(-L*2.6)*(1-Math.exp(-L*26)),z=N*Math.cos(L*3.6)+(i?.3:.13)*N*(g()*2-1);x[(Math.round(S)+C+p)%p]+=T*z}});let _=new Float32Array(p);for(let[M,v,w]of[[c,2.2,1],[l,3.2,i?.85:.5],[h,3.5,i?.5:.16]]){let S=2*Math.PI*M/s,T=Math.sin(S)/(2*v),I=1+T,E=T/I,C=-2*Math.cos(S)/I,L=(1-T)/I,N=0,z=0,B=0,V=0;for(let G=0;G<2;G++)for(let j=0;j<p;j++){let nt=E*(x[j]-z)-C*B-L*V;z=N,N=x[j],V=B,B=nt,G&&(_[j]+=nt*w*2.4)}}let y=0;for(let M=0;M<p;M++)_[M]=Math.tanh((_[M]+x[M]*o*.5)*(i?1.7:1.1)),y=Math.max(y,Math.abs(_[M]));for(let M=0;M<p;M++)_[M]*=.8/y;let A=this.c.createBuffer(1,p,s);return A.copyToChannel(_,0),await Db(),this.buf[n]=A}xloop(t,e=.25){let i=this.c,n=t.sampleRate,s=t.length,a=Math.floor(e*n),o=t.getChannelData(0),c=i.createBuffer(1,s-a,n),l=c.getChannelData(0);for(let h=0;h<s-a;h++)l[h]=h<a?o[h]*Math.sqrt(h/a)+o[s-a+h]*Math.sqrt(1-h/a):o[h];return c}async engine(t,e=!0){if(!this.c)return null;let i=this.c,n=t.snd,s=e?[1200,3200,5600,8200]:[4500],a=i.createGain(),o=i.createBiquadFilter(),c=i.createStereoPanner?i.createStereoPanner():i.createGain();o.type="lowpass",o.frequency.value=3e3,a.gain.value=0,a.connect(o).connect(c).connect(this.fx);let l=[],h=(f,p,x)=>{let m=i.createBufferSource(),g=i.createGain();m.buffer=f,m.loop=!0,g.gain.value=0,m.connect(g).connect(a),m.start(0,Math.random()*.5),l.push({s:m,g,r0:p,ld:x})};for(let f of s)h(await this.cycle(n,f,1),f,1),e&&h(await this.cycle(n,f,0),f,0);if(e){let f=n=="v8"?["v8",945.75]:n=="flat6"||n=="v8f"||n=="v12"?["flat6",4040]:null;if(f){let p=await this.load(f[0],"wav");p&&h(this.buf[f[0]+"x"]||=this.xloop(p),n=="v8"?1950*2:n=="flat6"?4040:n=="v12"?5200:4600,2)}}let u;if(e&&t.turbo){let f=i.createOscillator(),p=i.createGain();f.type="sine",p.gain.value=0,f.connect(p).connect(this.fx),f.start(),u={s:f,g:p}}return{set:(f,p,x,m=0,g=1,b=0,_=1)=>{let y=i.currentTime,A=(M,v,w=.03)=>M.setTargetAtTime(v,y,w);for(let M of l){A(M.s.playbackRate,Math.min(4,Math.max(.2,f/M.r0*g)),.015);let v=1;if(e&&M.ld<2){let w=s.indexOf(M.r0),S=s[w-1]??0,T=s[w+1]??1e9;v=f<M.r0?w?Math.max(0,(f-S)/(M.r0-S)):1:w<s.length-1?Math.max(0,1-(f-M.r0)/(T-M.r0)):1,v=Math.sqrt(v)}A(M.g.gain,v*(M.ld==2?(.18+.5*p)*(n=="v8"||n=="flat6"?.75:.38):e?M.ld?.12+.88*p:.55*(1-p):1))}A(a.gain,x*(.42+.58*p)*(.55+.45*Math.min(1,f/t.red))),A(o.frequency,(700+7500*Math.pow(f/t.red,1.3)*(.35+.65*p))*_+200),c.pan&&A(c.pan,Math.max(-1,Math.min(1,m))),u&&(A(u.s.frequency,2400+b*5200+f*.2,.08),A(u.g.gain,b*b*.022*x))},stop:()=>{a.gain.setTargetAtTime(0,i.currentTime,.08),u&&u.g.gain.setTargetAtTime(0,i.currentTime,.05),setTimeout(()=>{l.forEach(f=>{try{f.s.stop()}catch{}});try{u?.s.stop()}catch{}c.disconnect()},500)}}}async bed(t,e){if(this.unbed(),!this.c)return;let i=this.c,n=this.beds=[],s=(l,h,u="lowpass",d=.7)=>{let f=i.createBufferSource(),p=i.createGain(),x=i.createBiquadFilter();f.buffer=l,f.loop=!0,x.type=u,x.frequency.value=h,x.Q.value=d,p.gain.value=0,f.connect(x).connect(p).connect(this.fx),f.start(0,Math.random());let m={s:f,g:p,l:x};return n.push(m),m};this.wind=s(this.noise,500,"bandpass",.6),this.roll=s(this.noise,240),this.spray=s(this.noise,5200,"highpass"),this.rain=e>.9?s(this.noise,2600,"bandpass",.4):null,this.rain?.g.gain.setTargetAtTime(.09,i.currentTime,1);let a=await this.load("screech"),o=await this.load({monaco:"sea",nyc:"city",tokyo:"city",furka:"mountain",bigsur:"sea"}[t]||"city"),c=await this.load("crowd");if(this.beds===n){if(a&&(this.scr=s(this.buf.scx||=this.xloop(this.cut(a,1,5),.4),6e3)),o){let l=s(this.buf[t+"x"]||=this.xloop(o,1.5),9e3);l.g.gain.setTargetAtTime(.32,i.currentTime,1),this.amb=l}c&&(this.crowd=s(this.buf.crx||=this.xloop(c,1.5),8e3))}}cut(t,e,i){let n=t.sampleRate,s=this.c.createBuffer(1,(i-e)*n,n);return s.copyToChannel(t.getChannelData(0).subarray(e*n,i*n),0),s}tick(t,e,i,n,s=0){if(!this.c||!this.beds)return;let a=this.c.currentTime,o=(l,h,u=.06)=>l&&l.g.gain.setTargetAtTime(h,a,u),c=Math.min(t/75,1.2);o(this.wind,c*c*.34+s),this.wind?.l.frequency.setTargetAtTime(300+c*900,a,.1),o(this.roll,c*.3),o(this.spray,i*c*.13),o(this.scr,Math.min(e,1)*(1-i*.75)*.5,.04),this.scr?.s.playbackRate.setTargetAtTime(.85+e*.22,a,.05),o(this.crowd,n*.5,.3)}unbed(){this.beds?.forEach(t=>{try{t.g.gain.setTargetAtTime(0,this.c.currentTime,.1),setTimeout(()=>{try{t.s.stop()}catch{}t.g.disconnect()},600)}catch{}}),this.beds=null,this.wind=this.roll=this.spray=this.scr=this.amb=this.crowd=this.rain=null}};var fl=class{constructor(t,e,i=420){this.w=t,this.n=i,this.i=0;let n=this.g=new te;this.P=new Float32Array(i*3),this.V=new Float32Array(i*3),this.A=new Float32Array(i*4),this.C=new Float32Array(i*4),this.L=new Float32Array(i*3),n.setAttribute("position",new le(this.P,3).setUsage(Fn)),n.setAttribute("a",new le(this.A,4).setUsage(Fn)),n.setAttribute("c",new le(this.C,4).setUsage(Fn));let s=t.C,a={noon:.95,morning:.85,golden:.75,dusk:.4,night:.07,rain:.55}[t.tod];this.amb=a,this.m=new ye({transparent:!0,depthWrite:!1,blending:Si,blendSrc:Ue,blendDst:fn,blendSrcAlpha:ui,blendDstAlpha:Ue,uniforms:{h:{value:800}},vertexShader:"attribute vec4 a,c; uniform float h; varying vec4 vC; varying float vR,vK; void main(){ vC=c; vR=a.y; vK=a.z; vec4 m=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=c.a<=0.?0.:clamp(a.x*h/-m.z,1.,700.); vC.a*=smoothstep(.4,2.2,-m.z); }",fragmentShader:"varying vec4 vC; varying float vR,vK; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); } void main(){ vec2 p=gl_PointCoord*2.-1.; float r=length(p); if(r>1.) discard; float a; if(vK>.5){ a=pow(1.-r,1.5)*vC.a; gl_FragColor=vec4(vC.rgb*a,0.); return; } float c=cos(vR),s=sin(vR); p=mat2(c,s,-s,c)*p; float d=n(p*2.2+vR*9.)*.6+n(p*5.1+vR*3.)*.4; a=smoothstep(1.,.15,r)*smoothstep(.18,.8,d+(1.-r)*.35)*vC.a; gl_FragColor=vec4(vC.rgb*(.75+.35*d)*a,a); }"}),this.pts=new dn(n,this.m),this.pts.frustumCulled=!1,this.pts.renderOrder=8,t.scene.add(this.pts);let o=this.K=900;this.sp=new Float32Array(o*12),this.sa=new Float32Array(o*4);let c=this.sg=new te;c.setAttribute("position",new le(this.sp,3).setUsage(Fn)),c.setAttribute("a",new le(this.sa,1).setUsage(Fn));let l=[];for(let p=0;p<o;p++)l.push(p*4,p*4+1,p*4+2,p*4+1,p*4+3,p*4+2);c.setIndex(l);let h=new Ct(c,new ye({transparent:!0,depthWrite:!1,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:Si,blendSrc:ui,blendDst:fn,blendSrcAlpha:ui,blendDstAlpha:Ue,vertexShader:"attribute float a; varying float v; void main(){ v=a; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying float v; void main(){ gl_FragColor=vec4(0.,0.,0.,v); }"}));h.frustumCulled=!1,h.renderOrder=1,t.scene.add(h),this.si=0,this.last=new Map,this.F=new Float32Array(192),this.FC=new Float32Array(256);let u=this.fg=new te;u.setAttribute("position",new le(this.F,3).setUsage(Fn)),u.setAttribute("c",new le(this.FC,4).setUsage(Fn));let d=this.fm=new ye({transparent:!0,depthWrite:!1,blending:Si,blendSrc:Ue,blendDst:Ue,blendSrcAlpha:ui,blendDstAlpha:Ue,uniforms:{h:{value:800}},vertexShader:"attribute vec4 c; uniform float h; varying vec3 v; void main(){ v=c.rgb; vec4 m=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_Position.z-=.35/-m.z*gl_Position.w*.02; gl_PointSize=clamp(c.a*h/-m.z,0.,260.); }",fragmentShader:"varying vec3 v; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=length(p); float a=pow(max(1.-r,0.),3.)+.25*pow(max(1.-abs(p.y)*9.,0.),2.)*pow(max(1.-abs(p.x),0.),2.); gl_FragColor=vec4(v*a,0.); }"}),f=new dn(u,d);if(f.frustumCulled=!1,f.renderOrder=9,t.scene.add(f),t.tod=="rain"){let x=new Float32Array(15600),m=new Float32Array(2600*2);for(let _=0;_<2600;_++){let y=Math.random(),A=Math.random(),M=Math.random();x.set([y,A,M,y,A,M],_*6),m[_*2+1]=1}let g=new te;g.setAttribute("position",new le(x,3)),g.setAttribute("k",new le(m,1)),this.rm=new ye({transparent:!0,depthWrite:!1,blending:Si,blendSrc:Ue,blendDst:Ue,blendSrcAlpha:ui,blendDstAlpha:Ue,uniforms:{t:{value:0},v:{value:new F}},vertexShader:"attribute float k; uniform float t; uniform vec3 v; varying float a; void main(){ vec3 b=vec3(26.,16.,26.); vec3 w=position*b+vec3(1.5,-13.,.8)*t; vec3 c=cameraPosition; w=c+mod(w-c,b)-b*.5; w+=k*(vec3(1.5,-13.,.8)-v)*-.022; a=(1.-k)*.6+.1; vec4 m=viewMatrix*vec4(w,1.); a*=smoothstep(.5,3.,-m.z)*smoothstep(15.,6.,-m.z); gl_Position=projectionMatrix*m; }",fragmentShader:"varying float a; void main(){ gl_FragColor=vec4(vec3(.42,.46,.52)*a*.55,0.); }"});let b=new ps(g,this.rm);b.frustumCulled=!1,b.renderOrder=10,t.scene.add(b)}}emit(t,e,i,n,s,a,o,c,l,h,u,d,f,p=0){let x=this.i=(this.i+1)%this.n;this.P.set([t,e,i],x*3),this.V.set([n,s,a],x*3),this.A.set([o,Math.random()*6.3,p,c],x*4),this.C.set([h,u,d,f],x*4),this.L.set([l,l,f],x*3)}smoke(t,e,i,n,s,a){let o=this.amb;this.emit(t+(Math.random()-.5)*.3,e+.15,i+(Math.random()-.5)*.3,s*.25+(Math.random()-.5),.5+Math.random()*.7,a*.25+(Math.random()-.5),.5,2.6,.9+Math.random()*.7,.8*o,.8*o,.82*o,.3*n)}spray(t,e,i,n,s,a){let o=this.amb*.9+.05;this.emit(t+(Math.random()-.5)*.3,e+.1,i+(Math.random()-.5)*.3,s*.55+(Math.random()-.5)*2,1.2+Math.random()*1.6,a*.55+(Math.random()-.5)*2,.35,3.4,.45+Math.random()*.4,.72*o,.77*o,.84*o,.17*n)}spark(t,e,i,n,s,a=6){for(let o=0;o<a;o++)this.emit(t,e+.3+Math.random()*.3,i,n*(.4+Math.random()*.5)+(Math.random()-.5)*5,1+Math.random()*3.5,s*(.4+Math.random()*.5)+(Math.random()-.5)*5,.07,-.05,.25+Math.random()*.4,14,6.5,1.8,1,1)}skid(t,e,i,n,s,a,o,c){let l=this.last.get(t);if(c<.08){this.last.delete(t);return}let h=[e-a*s,i+.035,n-o*s,e+a*s,i+.035,n+o*s,c];if(l){if((l[0]-h[0])**2+(l[2]-h[2])**2<.12)return;if((l[0]-h[0])**2+(l[2]-h[2])**2<16){let u=this.si=(this.si+1)%this.K;this.sp.set([...l.slice(0,6),...h.slice(0,6)],u*12),this.sa.set([l[6]*.55,l[6]*.55,c*.55,c*.55],u*4),this.sd=1}}this.last.set(t,h)}flare(t,e,i,n,s,a,o,c){this.F.set([e,i,n],t*3),this.FC.set([s,a,o,c],t*4)}update(t,e,i){this.m.uniforms.h.value=this.fm.uniforms.h.value=e;let{P:n,V:s,A:a,C:o,L:c}=this;for(let l=0;l<this.n;l++){let h=c[l*3];if(h<=0){o[l*4+3]=0;continue}let u=c[l*3]=h-t,d=Math.max(0,u/c[l*3+1]),f=a[l*4+2]>.5,p=Math.exp(-t*(f?.6:2.2));s[l*3]*=p,s[l*3+2]*=p,s[l*3+1]+=f?-9.8*t:-.2*t,n[l*3]+=s[l*3]*t,n[l*3+1]+=s[l*3+1]*t,n[l*3+2]+=s[l*3+2]*t,a[l*4]=Math.max(.02,a[l*4]+a[l*4+3]*t),o[l*4+3]=c[l*3+2]*(f?d:d*d*Math.min(1,(1-d)*8))}for(let l of["position","a","c"])this.g.attributes[l].needsUpdate=!0;this.sd&&(this.sg.attributes.position.needsUpdate=this.sg.attributes.a.needsUpdate=!0,this.sd=0),this.fg.attributes.position.needsUpdate=this.fg.attributes.c.needsUpdate=!0,this.rm&&(this.rm.uniforms.t.value+=t,this.rm.uniforms.v.value.set(i[0],0,i[1]))}};var pl=class{constructor(){this.k={},this.st=this.thr=this.brk=0,this.t={st:0,thr:0,brk:0,hb:0,nos:0},this.ev=[],this.mode="pad",this.autoGas=!1,this.touch=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,this.tilt=0,this.sens=1,addEventListener("keydown",t=>{if(t.target.tagName=="INPUT"||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),t.repeat))return;this.k[t.code]=1;let e={KeyE:"up",KeyQ:"down",KeyC:"cam",Escape:"pause",KeyP:"pause",KeyR:"reset",KeyM:"radio",KeyN:"next",KeyH:"horn",KeyV:"car"}[t.code];e&&this.ev.push(e)}),addEventListener("keyup",t=>this.k[t.code]=0),addEventListener("blur",()=>this.k={})}tiltOn(){let t=n=>{let s=screen.orientation?.angle??window.orientation??0,a=Math.abs(s)==90||s==270?(s==90?1:-1)*n.beta:n.gamma;this.tilt=Math.max(-1,Math.min(1,(a||0)/28))},e=()=>{this._t||(this._t=t,addEventListener("deviceorientation",t))},i=()=>{try{if(DeviceOrientationEvent.requestPermission)return DeviceOrientationEvent.requestPermission().then(n=>(n=="granted"&&e(),n=="granted")).catch(()=>!1)}catch{return Promise.resolve(!1)}return e(),new Promise(n=>setTimeout(()=>n(this.seen!==!1),1200))};return this.seen=!1,addEventListener("deviceorientation",()=>this.seen=!0,{once:!0}),window.claude?.use?Promise.race([claude.use("permissions").then(n=>n?n.request(["motion"]):null).then(i,()=>!1),new Promise(n=>setTimeout(()=>n(!1),3e4))]):i()}bind(t){let e=u=>t.querySelector(u),i=this.t,n=e("#pad"),s=e("#knob"),a=null,o=0,c=u=>{let d=n.clientWidth*.34;i.st=Math.max(-1,Math.min(1,(u-o)/d)),s.style.transform=`translate(calc(-50% + ${i.st*d}px),-50%)`};n.addEventListener("pointerdown",u=>{u.preventDefault(),a=u.pointerId,n.setPointerCapture(a);let d=n.getBoundingClientRect();o=Math.max(d.left+d.width*.3,Math.min(d.right-d.width*.3,u.clientX)),e("#rail").style.left=o-d.left+"px",n.classList.add("on"),c(u.clientX)}),n.addEventListener("pointermove",u=>u.pointerId==a&&c(u.clientX));let l=u=>{u.pointerId==a&&(a=null,i.st=0,n.classList.remove("on"),s.style.transform="translate(-50%,-50%)")};n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l);let h=(u,d)=>{let f=e(u),p=null;f.addEventListener("pointerdown",m=>{m.preventDefault(),p=m.pointerId,f.setPointerCapture(p),i[d]=1,f.classList.add("on")});let x=m=>{m.pointerId==p&&(i[d]=0,f.classList.remove("on"))};f.addEventListener("pointerup",x),f.addEventListener("pointercancel",x)};h("#gas","thr"),h("#brake","brk"),h("#hb","hb"),h("#nos","nos"),h("#left","l"),h("#right","r");for(let[u,d]of[["#gup","up"],["#gdn","down"],["#cam","cam"],["#pau","pause"],["#rad","next"],["#cab","car"],["#rst","reset"]])e(u).addEventListener("pointerdown",f=>{f.preventDefault(),this.ev.push(d)})}update(t){let e=this.k,i=this.t,n=0,s=0,a=0,o=!1,c=e.ArrowLeft||e.KeyA||i.l,l=e.ArrowRight||e.KeyD||i.r;c||l?(n=(l?1:0)-(c?1:0),o=!0):this.touch&&this.mode=="tilt"&&!i.st?n=this.tilt:i.st&&(n=Math.sign(i.st)*Math.pow(Math.abs(i.st),1.35)),s=e.ArrowUp||e.KeyW||i.thr?1:0,a=e.ArrowDown||e.KeyS||i.brk?1:0,this.hb=!!(e.Space||i.hb),this.nos=!!(e.ShiftLeft||e.ShiftRight||i.nos);let h=navigator.getGamepads&&[...navigator.getGamepads()].find(p=>p&&p.connected&&p.axes.length>1);if(h){let p=h.axes[0],x=.08;Math.abs(p)>x&&(n=Math.sign(p)*Math.pow((Math.abs(p)-x)/(1-x),1.5),o=!1);let m=b=>h.buttons[b]?.value||0;s=Math.max(s,m(7)),a=Math.max(a,m(6)),this.hb||=m(0)>.5,this.nos||=m(2)>.5;let g=(b,_)=>{let y=m(b)>.5;y&&!this["g"+b]&&this.ev.push(_),this["g"+b]=y};g(5,"up"),g(4,"down"),g(3,"cam"),g(9,"pause")}this.touch&&this.autoGas&&!a&&(s=1),n*=this.sens>1?Math.min(1.3,this.sens):this.sens;let u=o?Math.sign(n)!=Math.sign(this.st)||!n?6.5:3.4:14,d=Math.max(-1,Math.min(1,n))-this.st;this.st+=Math.max(-u*t,Math.min(u*t,d)),this.thr+=(s-this.thr)*Math.min(1,t*11),this.brk+=(a-this.brk)*Math.min(1,t*13);let f=this.ev;return this.ev=[],f}};var ml=class{constructor(t,e,i,n){let s=this.g=new Ge,a=t.H;this.eye=new F(.36,a-.3,-.18);let o=this.eye,c=new ne({color:1513499,roughness:.82}),l=new ne({color:10133670,roughness:.3,metalness:1}),h=new ne({color:4853770,roughness:.7}),u=new ne({color:328966,roughness:.5}),d=new cr;d.moveTo(0,0),d.quadraticCurveTo(.02,.13,.16,.14),d.lineTo(.62,.07),d.lineTo(.62,-.4),d.lineTo(.1,-.4),d.closePath();let f=new ra(d,{depth:1.44,bevelEnabled:!1,curveSegments:10});f.rotateY(-Math.PI/2),f.translate(.72,0,0);let p=new Ct(f,c);p.position.set(0,o.y-.4,o.z+.56),s.add(p);let x=(E,C,L,N,z,B,V,G=0,j=0,nt=0)=>{let st=new Ct(new Re(E,C,L),V);return st.position.set(N,z,B),st.rotation.set(G,nt,j),s.add(st),st};x(1.36,.012,.02,0,o.y-.335,o.z+.575,h),x(.24,.3,.5,0,o.y-.62,o.z+.4,c,-.25),x(.05,.09,.05,0,o.y-.44,o.z+.3,l);for(let E of[-1,1]){x(.028,1,.05,E*(E>0?.8:.86),o.y+.04,o.z+.62,c,-.86,E*.34),x(.05,.34,1.3,E*.8,o.y-.47,o.z-.05,c),x(.052,.025,1.2,E*.785,o.y-.3,o.z-.05,h);for(let C of[.42,-.42])if(E*C<0){let L=new Ct(new wi(.045,.045,.03,20),u);L.rotation.x=Math.PI/2,L.position.set(C*1.05,o.y-.33,o.z+.575),s.add(L)}}x(1.25,.05,.5,0,a-.03,o.z+.12,u),x(.27,.078,.02,0,o.y+.165,o.z+.5,u,0,0,-.28),x(.02,.09,.02,0,o.y+.23,o.z+.5,u);let m;n?(this.rt=new hi(384,108,{type:Xe}),this.mc=new Ze(17,384/108,.3,900),m=new ai({map:this.rt.texture})):m=new ne({color:9214116,metalness:1,roughness:.12});let g=new Qe(.25,.064);{let E=g.attributes.uv;for(let C=0;C<E.count;C++)E.setX(C,1-E.getX(C))}let b=new Ct(g,m);b.position.set(.003,o.y+.165,o.z+.488),b.rotation.y=Math.PI-.28,s.add(b);{let E=t.L*.5-o.z-.5,C=14,L=16,N=[],z=[],B=t.W*.43;for(let j=0;j<=L;j++)for(let nt=0;nt<=C;nt++){let st=nt/C*2-1,St=j/L,X=B*(1-.16*St*St),lt=o.y-(e?.335:.385)-.05*St-.17*St*St*St-.06*Math.pow(Math.abs(st),3)+(e?.016*Math.exp(-Math.pow((Math.abs(st)-.28)*9,2)):.03*Math.exp(-Math.pow((Math.abs(st)-.82)*7,2)));if(N.push(st*X,lt,o.z+.72+St*E),nt&&j){let ft=j*(C+1)+nt;z.push(ft-C-2,ft-1,ft-C-1,ft-C-1,ft-1,ft)}}let V=new te;V.setAttribute("position",new Ht(N,3)),V.setIndex(z),V.computeVertexNormals();let G=new Ct(V,new bs({color:i,roughness:.38,metalness:.25,clearcoat:1,clearcoatRoughness:.05,side:Ae}));s.add(G)}let _=this.cv=document.createElement("canvas");_.width=1024,_.height=384,this.x=_.getContext("2d"),this.t=new tn(_),this.t.colorSpace=Ne,this.t.anisotropy=4;let y=new Ct(new Qe(.5,.1875),new ai({map:this.t,color:new Pt(2.1,2.1,2.1)}));y.position.set(o.x,o.y-.215,o.z+.56),y.rotation.set(0,Math.PI,0),y.rotateX(-.18),s.add(y),this.scr=y;let A=x(.53,.016,.12,o.x,o.y-.114,o.z+.565,c,.1);A.renderOrder=0,x(.53,.2,.03,o.x,o.y-.217,o.z+.59,u,.18);let M=this.w=new Ge;M.position.set(o.x,o.y-.285,o.z+.4);let v=this.tl=new Ge;v.rotation.x=.3,v.add(M),M.position.set(0,0,0),v.position.set(o.x,o.y-.4,o.z+.4),s.add(v);let w=new Ct(new xs(.172,e?.011:.0165,12,48),e?new ne({color:5975570,roughness:.35}):c);M.add(w);for(let E of e?[0,2.09,4.19]:[0,Math.PI,-Math.PI/2]){let C=new Ct(new Re(.13,.026,.008),l);C.position.set(Math.cos(E)*.1,Math.sin(E)*.1,.006),C.rotation.z=E,M.add(C)}let S=new Ct(new wi(.045,.05,.03,24),u);S.rotation.x=Math.PI/2,M.add(S);let T=new Ct(new Re(.016,.032,.034),new ne({color:13214247,roughness:.6}));T.position.y=.172,M.add(T);let I=new ne({color:1776672,roughness:.9});for(let E of[-1,1]){let C=new Ct(new gs(.032,.05,6,12),I);C.position.set(E*.172,.02,-.008),M.add(C);let L=new Ct(new gs(.011,.045,4,8),I);L.position.set(E*.148,.05,-.02),L.rotation.z=E*.9,M.add(L);let N=new Ct(new gs(.042,.3,6,12),new ne({color:8002064,roughness:.85}));N.position.set(E*.21,-.09,-.19),N.rotation.set(1.15,0,E*.15),M.add(N)}this.lamp=new ws(12571903,.25,1.6,2),this.lamp.position.set(o.x,o.y-.1,o.z+.35),s.add(this.lamp),s.traverse(E=>{E.isMesh&&(E.receiveShadow=!1)})}mirror(t,e,i){let n=this.mc;i.body.localToWorld(n.position.set(0,this.eye.y+.1,-1.2));let s=i.body.localToWorld(new F(0,this.eye.y-.15,-30));n.lookAt(s),n.updateMatrixWorld();let a=i.root.visible,o=e.dome.position.clone();i.root.visible=!1,e.dome.position.copy(n.position);let c=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.autoClear=!0,t.setRenderTarget(this.rt),t.render(e.scene,n),t.setRenderTarget(null),t.shadowMap.autoUpdate=c,e.dome.position.copy(o),i.root.visible=a}draw(t){let e=this.x,i=1024,n=384,s="Archivo,Arial,sans-serif";e.fillStyle="#050709",e.fillRect(0,0,i,n);let a=512,o=214,c=168,l=Math.PI*.78,h=Math.PI*2.22,u=Math.min(1,t.rpm/t.red),d=b=>l+(h-l)*b;e.lineWidth=15,e.strokeStyle="#20252c",e.beginPath(),e.arc(a,o,c,l,h),e.stroke(),e.strokeStyle="#6b1408",e.beginPath(),e.arc(a,o,c,d(.9),h),e.stroke(),e.strokeStyle=u>.92?"#ff3b1a":"#f4f0e8",e.beginPath(),e.arc(a,o,c,l,d(u)),e.stroke(),e.fillStyle="#c9ccd1",e.textAlign="center",e.textBaseline="middle",e.font="600 20px "+s;let f=Math.ceil(t.red/1e3);for(let b=0;b<=f;b++){let _=b*1e3/t.red;if(_>1.02)break;let y=d(_);e.fillText(b,a+Math.cos(y)*(c-27),o+Math.sin(y)*(c-27))}e.fillStyle="#fff",e.font="800 104px "+s,e.fillText(Math.round(t.kmh),a,o+6),e.font="600 21px "+s,e.fillStyle="#9aa1ab",e.fillText("km/h",a,o+66),e.font="800 60px "+s,e.fillStyle=u>.92?"#ff5a36":"#ffc53a",e.fillText(t.gear,a,o-78),e.textAlign="left";let p=(b,_,y,A,M="#fff",v=38)=>{e.font="650 24px "+s,e.fillStyle="#b4bac3",e.fillText(b,y,A-3),e.font=`760 ${v}px `+s,e.fillStyle=M,e.fillText(_,y,A+33)};p(t.l[0],t.pos,40,48,"#ffc53a",46),p(t.l[1],t.lap,190,48),p(t.l[2],t.time,40,142),p(t.l[3],t.best,40,232,"#63d2a1",32);let x=(b,_,y,A)=>{e.font="650 22px "+s,e.fillStyle="#b4bac3",e.fillText(b,772,y),e.fillStyle="#20252c",e.fillRect(772,y+15,214,11),e.fillStyle=A,e.fillRect(772,y+15,214*Math.max(0,Math.min(1,_)),11)};x(t.l[4],t.thr,46,"#63d2a1"),x(t.l[5],t.brk,96,"#ff5a36"),x(t.turbo?"Boost "+(t.boost*1.4).toFixed(1)+" bar":t.l[6]+" 96 \xB0C",t.turbo?t.boost:.55,146,"#4cc3ff"),t.nos>=0&&x("Nitro",t.nos,196,"#4cc3ff");let m=830,g=296;e.strokeStyle="#39404a",e.lineWidth=2;for(let b of[24,48])e.beginPath(),e.arc(m,g,b,0,7),e.stroke();e.fillStyle="#ffc53a",e.beginPath(),e.arc(m+Math.max(-52,Math.min(52,t.gx*30)),g+Math.max(-52,Math.min(52,t.gy*30)),8,0,7),e.fill(),e.font="700 30px "+s,e.fillStyle="#fff",e.fillText(Math.hypot(t.gx,t.gy).toFixed(1)+" g",900,g),e.font="600 20px "+s,e.fillStyle="#9aa1ab",e.fillText(t.place,40,326),this.t.needsUpdate=!0}};var Fb={city:["Stadtfahrt","City drive"],chcar:["Auto wechseln","Change car"],chmus:["Musik","Music"],travel:["Schnellreise","Fast travel"],musoff:["Musik aus","Music off"],found:["Entdeckt","Discovered"],godrive:["Freie Fahrt","Free roam"],loadcar:["Auto wird geladen","Loading car"],sights:["Orte","Sights"],resetpos:["Auto zur\xFCck auf die Strasse","Put car back on the road"],restcar:["Neustart mit diesem Auto","Restarts with this car"],freeall:["In der Stadt sind alle Autos frei","Every car is free to drive in the city"],needbuy:["Dieses Auto kannst du in der Garage kaufen. In der Stadtfahrt ist es gratis.","Buy this car in the garage. It is free to drive in the city."],c_zurich:["Z\xFCrich","Zurich"],c_nyc:["New York","New York"],c_tokyo:["Tokio","Tokyo"],c_zurich_s:["Bahnhofstrasse, Paradeplatz, Prime Tower","Bahnhofstrasse, Paradeplatz, Prime Tower"],c_nyc_s:["Times Square, Broadway, 5th Avenue","Times Square, Broadway, 5th Avenue"],c_tokyo_s:["Shibuya, Harajuku, Omotesando","Shibuya, Harajuku, Omotesando"],start:["Tippen zum Starten","Tap to start"],load:["L\xE4dt","Loading"],name:["Dein Fahrername","Your driver name"],go:["Los geht\u2019s","Let\u2019s go"],career:["Karriere","Career"],quick:["Schnelles Rennen","Quick race"],trial:["Zeitfahren","Time trial"],free:["Freie Fahrt","Free drive"],garage:["Garage","Garage"],shop:["Tuning-Shop","Tuning shop"],ranks:["Rangliste","Standings"],opts:["Einstellungen","Settings"],back:["Zur\xFCck","Back"],buy:["Kaufen","Buy"],sel:["Ausw\xE4hlen","Select"],seld:["Ausgew\xE4hlt","Selected"],paint:["Farbe","Colour"],fin:["Lack","Finish"],rims:["Felgen","Rims"],power:["Leistung","Power"],accel:["Beschleunigung","Acceleration"],grip:["Grip","Grip"],brake:["Bremsen","Braking"],top:["Topspeed","Top speed"],race:["Rennen starten","Start race"],where:["Strecke","Track"],when:["Tageszeit","Time of day"],laps:["Runden","Laps"],opp:["Gegner","Rivals"],pos:["Platz","Position"],lap:["Runde","Lap"],time:["Zeit","Time"],best:["Bestzeit","Best"],pause:["Pause","Paused"],resume:["Weiterfahren","Resume"],restart:["Neu starten","Restart"],quit:["Rennen verlassen","Leave race"],cont:["Weiter","Continue"],earned:["Verdient","Earned"],wrong:["Falsche Richtung","Wrong way"],locked:["Sterne n\xF6tig","stars needed"],maxed:["Maximal","Maxed"],level:["Stufe","Level"],fine:["Gratis","Free"],nomoney:["Zu wenig Credits. Fahr ein Rennen und hol dir mehr.","Not enough credits. Run a race to earn more."],gfx:["Grafik","Graphics"],music:["Musik","Music"],sfx:["Effekte","Effects"],voice:["Sprecher","Announcer"],gear:["Getriebe","Gearbox"],auto:["Automatik","Automatic"],manual:["Manuell","Manual"],assist:["Fahrhilfen","Assists"],on:["An","On"],off:["Aus","Off"],diff:["Gegnerst\xE4rke","Rival skill"],easy:["Leicht","Easy"],med:["Mittel","Medium"],hard:["Schwer","Hard"],steer:["Touch-Lenkung","Touch steering"],pad:["Schieben","Slide"],btn:["Tasten","Buttons"],tilt:["Neigen","Tilt"],agas:["Auto-Gas","Auto throttle"],lang:["Sprache","Language"],units:["km/h","km/h"],rot:["Dreh dein Handy quer","Turn your phone sideways"],rot2:["Im Querformat f\xE4hrt es sich am besten.","Landscape is the best way to drive."],anyway:["Trotzdem hochkant","Stay in portrait"],credits:["Quellen & Dank","Credits"],newbest:["Neue Bestzeit","New best time"],win:["Sieg","Victory"],podium:["Podium","Podium"],done:["Im Ziel","Finished"],skip:["\xDCberspringen","Skip"],final:["Letzte Runde","Final lap"],reset:["Spielstand l\xF6schen","Erase progress"],sure:["Nochmal tippen zum L\xF6schen","Tap again to erase"],keys:["Tastatur: Pfeile oder WASD \xB7 Leertaste Handbremse \xB7 Shift Nitro \xB7 Q/E schalten \xB7 C Kamera \xB7 R zur\xFCcksetzen \xB7 V Auto wechseln \xB7 N n\xE4chster Song \xB7 M Musik an/aus \xB7 H Hupe","Keyboard: arrows or WASD \xB7 Space handbrake \xB7 Shift nitro \xB7 Q/E gears \xB7 C camera \xB7 R reset \xB7 V change car \xB7 N next song \xB7 M music on/off \xB7 H horn"],you:["Du","You"],points:["Punkte","Points"],notilt:["Neigungssensor nicht verf\xFCgbar","Tilt sensor unavailable"],clean:["Saubere Fahrt","Clean race"],drift:["Drift","Drift"],owned:["Deine Autos","Your cars"],stock:["Serie","Stock"],engine:["Motor","Engine"],turbo:["Turbolader","Turbo"],gearbox:["Renngetriebe","Race gearbox"],tyres:["Reifen","Tyres"],brakes:["Bremsanlage","Brakes"],weight:["Leichtbau","Weight reduction"],aero:["Aerodynamik","Aero kit"],nitro:["Nitro","Nitro"],engine_d:["Mehr Leistung und Drehzahl","More power and revs"],turbo_d:["Kr\xE4ftiger Schub aus der Mitte","Stronger mid-range pull"],gearbox_d:["Schnellere Schaltvorg\xE4nge","Faster shifts"],tyres_d:["Mehr Haftung in Kurven","More cornering grip"],brakes_d:["K\xFCrzerer Bremsweg","Shorter stopping distance"],weight_d:["Weniger Gewicht, wendiger","Lighter and more agile"],aero_d:["Mehr Anpressdruck bei Tempo","More downforce at speed"],nitro_d:["Kurzer Extraschub auf Knopfdruck","Short burst of extra thrust"],monaco:["Monte Carlo","Monte Carlo"],nyc:["New York City","New York City"],tokyo:["Tokio","Tokyo"],furka:["Furkapass","Furka Pass"],bigsur:["Big Sur","Big Sur"],monaco_s:["Monaco","Monaco"],nyc_s:["Midtown Manhattan","Midtown Manhattan"],tokyo_s:["Shibuya & Aoyama","Shibuya & Aoyama"],furka_s:["Schweizer Alpen","Swiss Alps"],bigsur_s:["Highway 1, Kalifornien","Highway 1, California"],morning:["Morgen","Morning"],noon:["Mittag","Midday"],golden:["Sonnenuntergang","Sunset"],dusk:["D\xE4mmerung","Dusk"],night:["Nacht","Night"],rain:["Regen","Rain"],gloss:["Glanz","Gloss"],metallic:["Metallic","Metallic"],pearl:["Perleffekt","Pearl"],matte:["Matt","Matte"],chrome:["Chrom","Chrome"],low:["Niedrig","Low"],mid:["Mittel","Medium"],high:["Hoch","High"],ultra:["Ultra","Ultra"],gauto:["Automatisch","Automatic"]},qf=0,gl=r=>qf=r=="en"?1:0,K=r=>Fb[r]?.[qf]??r;var wt=(r,t=document)=>t.querySelector(r),Er=r=>String(r).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),zn=r=>Math.round(r).toLocaleString("de-CH"),Nb={cam:'<path d="M3 7h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.6"/>',mus:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',car:'<path d="M3 16v-4l2.5-1L8 7h8l3 4 2 1v4z"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>',rst:'<path d="M4 11a8 8 0 1 1 2 6"/><path d="M4 5v6h6"/>',pau:'<path d="M8 5v14M16 5v14"/>'},Sa=r=>`<svg viewBox="0 0 24 24">${Nb[r]}</svg>`,Ub={train:["Training","Training"],train_d:["Allein auf der Strecke mit farbiger Ideallinie: Gr\xFCn Gas, Gelb Achtung, Rot bremsen.","Alone on track with a coloured racing line: green go, amber careful, red brake."],race_d:["Gegen andere Fahrer um Platz und Credits.","Against rivals for position and credits."],city_d:["Fahr frei durch die echte Stadt, mit Verkehr, Trams und Sehensw\xFCrdigkeiten. Alle Autos sind frei.","Drive freely through the real city with traffic, trams and sights. Every car is free."],trial_d:["Allein gegen die Uhr.","Alone against the clock."],free_d:["Einfach fahren, ohne Ziel und Zeitdruck.","Just drive, no goal and no clock."],codes:["Codes","Codes"],code_h:["Code eingeben","Enter a code"],code_ok:["Code aktiv","Code active"],code_off:["Code ausgeschaltet","Code switched off"],code_no:["Diesen Code gibt es nicht.","That code does not exist."],replay:["Replay ansehen","Watch replay"],rec:["Video aufnehmen","Record video"],stop:["Aufnahme stoppen","Stop recording"],save:["Video sichern","Save video"],vready:["Dein Video ist fertig","Your video is ready"],view:["Ansicht","View"],car:["Auto","Car"],select:["Strecke w\xE4hlen","Choose track"],mode:["Modus","Mode"],chase:["Aussen","Chase"],far:["Aussen weit","Far chase"],hood:["Motorhaube","Bonnet"],cockpit:["Innen","Cockpit"],side:["Seite","Side"],drone:["Drohne","Drone"],wheel:["Am Rad","Wheel"],director:["Regie","Director"],tv:["Streckenrand","Trackside"],orbit:["Rundflug","Orbit"],heli:["Helikopter","Helicopter"],front:["Front","Front"],stars:["Sterne","Stars"],next:["N\xE4chstes Rennen","Next race"],raceM:["Rennen","Race"],endt:["Training beenden","End session"]},Oe=r=>Ub[r]?.[document.documentElement.lang=="en"?1:0]??K(r),Xf={MILLION:["Unbegrenzt Credits","Unlimited credits","cash"],NITRO:["Endlos Nitro","Endless nitro","nitro"],OPEN:["Alle Autos und Rennen offen","All cars and races unlocked","open"],GHOST:["Keine Zusammenst\xF6sse","No collisions","ghost"],GRIP:["Mehr Haftung","Extra grip","grip"]},ns=class r{static ft(t){if(!t&&t!==0)return"\u2013:\u2013\u2013.\u2013\u2013";let e=Math.floor(t/60),i=t-e*60;return e+":"+(i<10?"0":"")+i.toFixed(2)}constructor(t){this.g=t,this.root=wt("#ui"),this.sel={w:"c_zurich",tod:"golden",laps:2,mode:"city",opp:5},document.documentElement.lang=t.save.opt.lang,this.build(),addEventListener("pointerdown",()=>{t.snd.unlock()},{capture:!0}),this.root.addEventListener("click",l=>{let h=l.target.closest("button"),u=h?.dataset.m;u!==void 0&&(t.snd.unlock(),u=="0"?t.snd.toggle():u[0]=="t"?t.snd.music(+u.slice(1)):t.snd.next(+u),t.save.opt.music||(t.save.opt.music=.5,t.snd.set("music",.5),t.persist())),h&&t.snd.ui(h.classList.contains("cta")?1:0)}),document.addEventListener("dblclick",l=>l.preventDefault()),document.addEventListener("gesturestart",l=>l.preventDefault()),document.addEventListener("touchmove",l=>{l.target.closest(".scroll,.side,input")||l.preventDefault()},{passive:!1}),document.addEventListener("contextmenu",l=>l.preventDefault());let e=wt("#c"),i=()=>["menu","garage","shop"].includes(this.cur),n=new Map,s=0,a=l=>{!i()||l.target.closest("button,.side,input")||(n.set(l.pointerId,[l.clientX,l.clientY]),t.drag=!0)},o=l=>{let h=n.get(l.pointerId);if(!h)return;let u=l.clientX-h[0],d=l.clientY-h[1];if(n.set(l.pointerId,[l.clientX,l.clientY]),n.size==2){let[f,p]=[...n.values()],x=Math.hypot(f[0]-p[0],f[1]-p[1]);s&&(t.gd=Math.max(3.9,Math.min(8.5,t.gd*s/x))),s=x}else t.gy-=u*.008,t.gh=Math.max(-.35,Math.min(3,(t.gh??.55)+d*.008))},c=l=>{n.delete(l.pointerId),s=0,n.size||(t.drag=!1)};addEventListener("pointerdown",a),addEventListener("pointermove",o),addEventListener("pointerup",c),addEventListener("pointercancel",c),addEventListener("wheel",l=>{i()&&!l.target.closest(".side")&&(t.gd=Math.max(3.9,Math.min(8.5,t.gd*(1+l.deltaY*.001))))},{passive:!0}),this.orient()}build(){let t=this.root;t.innerHTML=`
<section class="scr on" id="boot"><h1 class="disp">MERIDIAN</h1><p>Grand Tour</p><div class="bar"><i></i></div><button class="cta" id="bgo" disabled style="align-self:flex-start">${K("load")}</button></section>
<section class="scr" id="name"><form><h2 class="disp">${K("name")}</h2><input maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" aria-label="${K("name")}"><button class="cta">${K("go")}</button></form></section>
<section class="scr" id="menu"></section><section class="scr" id="garage"></section><section class="scr" id="shop"></section><section class="scr" id="ev"></section><section class="scr" id="op"></section><section class="scr" id="rk"></section><section class="scr" id="cr"></section><section class="scr" id="res"></section>
<div id="hud"><div class="tl"><div class="pos disp num"><span id="hp">1</span><sup id="hn">/6</sup></div></div><canvas id="map"></canvas><div class="tc"><b class="num" id="ht"></b><div id="hl" class="num"></div></div><div class="tr num" id="hg"></div><div id="spd"><div class="sr"><span class="g num" id="hgr">N</span><span class="v disp num" id="hv">0</span><span class="kh">km/h</span></div><div id="rpm"><i></i></div><div id="nb"><i></i></div></div><div id="now"></div></div>
<div id="msg" class="disp"></div><div id="cnt" class="disp" style="pointer-events:none;z-index:8"></div><div class="tin" id="tin"><h2 class="disp"></h2><p></p></div><button class="gho" id="skip">${K("skip")}</button>
<div id="ctl"><div class="t" id="pad"><div id="rail"><div id="knob"></div></div></div><button class="t ped" id="left">\u25C0</button><button class="t ped" id="right">\u25B6</button><button class="t ped" id="gas">Gas</button><button class="t ped" id="brake">${K("brake").replace(/en$/,"e")}</button><button class="t ped" id="hb">HB</button><button class="t ped" id="nos">N\u2082O</button><button class="t" id="gup">+</button><button class="t" id="gdn">\u2013</button><button class="ib" id="cam" aria-label="${Oe("view")}">${Sa("cam")}</button><button class="ib" id="pau" aria-label="Pause">${Sa("pau")}</button><button class="ib" id="rad" aria-label="${K("chmus")}">${Sa("mus")}</button><button class="ib" id="cab" aria-label="${K("chcar")}">${Sa("car")}</button><button class="ib" id="rst" aria-label="${K("resetpos")}">${Sa("rst")}</button></div>
<section class="scr" id="pm"></section><section class="scr" id="rp"></section><section class="scr" id="rot"><h2 class="disp">${K("rot")}</h2><p>${K("rot2")}</p><button class="gho">${K("anyway")}</button></section><div id="fade"><div><h2 class="disp"></h2><p></p></div><div class="bar"></div></div><div id="toast" role="status"></div>`,this.g.in.bind(t),wt("#skip").onclick=()=>this.g.skip(),wt("#rot button").onclick=()=>{this.noRot=!0,this.orient()},wt("#name form").onsubmit=e=>{e.preventDefault(),this.g.save.name=wt("#name input").value.trim()||(this.g.save.opt.lang=="en"?"Driver":"Fahrer"),this.g.persist(),wt("#name input").blur(),this.show("menu")},this.g.snd.cb=e=>{this.root.querySelectorAll("[data-mus]").forEach(n=>n.outerHTML=this.mus()),this.root.querySelectorAll("[data-tr]").forEach(n=>n.classList.toggle("on",!!e&&+n.dataset.tr==this.g.snd.idx));let i=wt("#now");if(!e){i.classList.remove("on");return}i.textContent="\u266A "+e[0]+", "+e[1],i.classList.add("on"),clearTimeout(this.nt),this.nt=setTimeout(()=>i.classList.remove("on"),4500)},this.ctl()}orient(){let t=innerHeight>innerWidth*1.05&&this.g.in.touch&&!this.noRot;wt("#rot")?.classList.toggle("on",t)}prog(t){let e=wt("#boot .bar i");e&&(e.style.width=t*100+"%");let i=wt("#fade .bar");i&&(i.style.width=t*100+"%")}ready(){let t=wt("#bgo");t.disabled=!1,t.textContent=K("start"),wt("#boot .bar").style.visibility="hidden",t.onclick=()=>{this.g.snd.unlock(),this.g.save.opt.music>0&&this.g.snd.music(0),this.g.in.touch&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{}),this.show(this.g.save.name?"menu":"name")}}show(t){this.cur=t,this.root.querySelectorAll(".scr").forEach(i=>{i.id!="rot"&&i.classList.toggle("on",i.id==t)});let e=this["r_"+t];e&&e.call(this),t&&!["pm","rp"].includes(t)&&this.hud(0)}top(t,e="menu"){let i=this.g.save;return`<div class="topb"><button class="gho" data-b="${e}">\u2039 ${K("back")}</button><div class="wal"><b class="num">${i.codes.cash?"\u221E":zn(i.cash)} Cr</b><span class="star">\u2605 ${this.stars()}</span></div></div>`+(t?`<h2 class="disp h1">${t}</h2>`:"")}stars(){return Object.values(this.g.save.stars).reduce((t,e)=>t+e,0)}back(t){t.querySelectorAll("[data-b]").forEach(e=>e.onclick=()=>{this.g.gid!=this.g.save.car&&this.g.garage(this.g.save.car),this.show(e.dataset.b)})}r_menu(){let t=wt("#menu"),e=this.g.save,i=ke.find(n=>n.id==e.car);t.innerHTML=`<div class="topb"><span class="logo disp">MERIDIAN</span><div class="wal"><span>${Er(e.name)}</span><b class="num">${e.codes.cash?"\u221E":zn(e.cash)} Cr</b><span class="star">\u2605 ${this.stars()}</span></div></div><nav><button class="mi" data-q="city">${K("city")}</button><button class="mi" data-g="ev">${K("career")}</button><button class="mi" data-q="race">${K("quick")}</button><button class="mi" data-q="train">${Oe("train")}</button><button class="mi" data-g="garage">${K("garage")}</button><button class="mi" data-g="shop">${K("shop")}</button><div class="sm"><button data-g="rk">${K("ranks")}</button><button data-g="op">${K("opts")}</button><button data-c>${Oe("codes")}</button></div></nav><div class="car"><b class="disp">${i.name}</b><span class="dim">${this.kw(e.car)}</span><div class="swc"><button class="gho" data-d="-1" aria-label="\u2039">\u2039</button><button class="cta" data-g="garage">${K("chcar")}</button><button class="gho" data-d="1" aria-label="\u203A">\u203A</button></div>${this.mus()}</div>`,this.gi=e.car,t.querySelectorAll("[data-d]").forEach(n=>n.onclick=()=>{this.gi=ke[(ke.indexOf(i)+ +n.dataset.d+ke.length)%ke.length].id,this.show("garage")}),t.querySelectorAll("[data-g]").forEach(n=>n.onclick=()=>this.show(n.dataset.g)),t.querySelectorAll("[data-q]").forEach(n=>n.onclick=()=>{this.sel.mode=n.dataset.q,this.show("cr")}),wt("[data-c]",t).onclick=()=>{this.opTab=1,this.show("op")}}mus(){let t=this.g.snd,e=wa[t.idx];return`<div class="mus" data-mus><button data-m="-1" aria-label="\u2039">\u2039</button><button data-m="0" class="tt"><b>${t.on?"\u266A "+e[0]:K("musoff")}</b><span>${t.on?e[1]:e[0]}</span></button><button data-m="1" aria-label="\u203A">\u203A</button></div>`}tracks(){let t=this.g.snd;return`<div class="seg trk">${wa.map((e,i)=>`<button data-m="t${i}" data-tr="${i}" class="${t.on&&t.idx==i?"on":""}">${e[0]}<small>${e[1]}</small></button>`).join("")}</div>`}carRow(t,e){let i=this.g.save;return`<div class="cars scroll">${ke.map(n=>{let s=!e&&!i.own[n.id]&&!i.codes.open;return`<button data-car="${n.id}" class="${n.id==t?"on":""} ${s?"lk":""}"><img src="${Ns}img/car_${n.id}.webp" alt="" draggable="false"><b>${n.name}</b><span>${s?zn(n.price)+" Cr":n.cls}</span></button>`}).join("")}</div>`}kw(t){let e=kn(ke.find(i=>i.id==t),this.g.save.own[t]?.up);return Math.round(e.kw*1.36)+" PS, "+Math.round(cu(e))+" km/h"}r_cr(){let t=wt("#cr"),e=this.sel,i=["city","race","train","trial","free"],n=e.mode=="city",s=n?jf:fu,a={city:K("city"),race:Oe("raceM"),train:Oe("train"),trial:K("trial"),free:K("free")},o=(d,f,p=x=>x)=>`<div class="seg" data-k="${d}">${f.map(x=>`<button data-v="${x}" class="${e[d]==x?"on":""}">${p(x)}</button>`).join("")}</div>`;s.includes(e.w)||(e.w=s[0]);let c=this.g.save,l=n&&e.car||c.car;t.innerHTML=this.top(n?K("city"):Oe("select"))+`<div class="scroll"><div class="row" style="margin-bottom:14px">${o("mode",i,d=>a[d])}<span class="dim">${Oe(e.mode+"_d")}</span></div><div class="evs ${n?"c3":""}">${s.map(d=>`<button class="evc ${e.w==d?"on":""}" data-w="${d}" style="background-image:url(${Ns}img/t_${d}.webp)"><b>${K(d)}</b><span>${K(d+"_s")}</span></button>`).join("")}</div><div class="lab">${K("chcar")}${n?`<span class="dim" style="font-weight:500;margin-left:10px">${K("freeall")}</span>`:""}</div>${this.carRow(l,n)}</div><div class="foot"><div class="grp"><div><div class="lab">${K("when")}</div>${o("tod",$f,K)}</div>${e.mode=="race"?`<div><div class="lab">${K("opp")}</div>${o("opp",[1,3,5,7])}</div>`:""}${e.mode=="race"||e.mode=="trial"?["furka","bigsur"].includes(e.w)?"":`<div><div class="lab">${K("laps")}</div>${o("laps",[1,2,3,5])}</div>`:""}</div><button class="cta" id="cgo">${e.mode=="race"?K("race"):K("go")}</button></div>`,this.back(t);let h=wt(".scroll",t);h.scrollTop=this.scy||0,t.querySelectorAll(".seg").forEach(d=>d.onclick=f=>{let p=f.target.closest("button");if(!p)return;this.scy=h.scrollTop;let x=d.dataset.k;e[x]=isNaN(+p.dataset.v)?p.dataset.v:+p.dataset.v,this.r_cr()}),t.querySelectorAll("[data-w]").forEach(d=>d.onclick=()=>{this.scy=h.scrollTop,e.w=d.dataset.w,this.r_cr()});let u=wt(".cars",t);u.scrollLeft=this.scx??Math.max(0,ke.findIndex(d=>d.id==l)*128-150),u.querySelectorAll("[data-car]").forEach(d=>d.onclick=()=>{let f=d.dataset.car;if(this.scx=u.scrollLeft,this.scy=h.scrollTop,n)e.car=f,c.own[f]&&(c.car=f);else if(c.own[f]||c.codes.open)c.own[f]||={color:ke.find(p=>p.id==f).colors[0],fin:"gloss",rim:null,up:{}},c.car=f,this.g.persist();else return this.toast(K("needbuy"));this.r_cr()}),wt("#cgo").onclick=()=>{let d={...e,sk:.72};n?d.car=l:delete d.car,this.g.start(d)}}r_ev(){let t=wt("#ev"),e=this.g.save,i=this.stars();t.innerHTML=this.top(K("career"))+`<div class="scroll"><div class="evs">${vl.map(n=>{let s=n.need>i&&!e.codes.open,a=e.stars[n.i]||0;return`<button class="evc ${s?"lk":""}" data-i="${n.i}" ${s?'aria-disabled="true"':""} style="background-image:url(${Ns}img/t_${n.w}.webp)"><span class="s">${s?"":"\u2605".repeat(a)+"\u2606".repeat(3-a)}</span><b>${K(n.w)}</b><span>${K(n.tod)}${n.laps>1?", "+n.laps+" "+K("laps"):""}</span><span class="dim">${s?n.need+" "+K("locked"):zn(n.cash)+" Cr"}</span></button>`}).join("")}</div></div>`,this.back(t),t.querySelectorAll("[data-i]").forEach(n=>n.onclick=()=>{let s=vl[n.dataset.i];if(s.need>i&&!e.codes.open)return this.toast(s.need+" "+K("locked"));this.g.start({...s,ev:s.i,mode:"race",opp:this.g.gfx.q.lod?5:7})})}bars(t,e){let i=kn(ke.find(o=>o.id==t),e),n=(o,c,l)=>`<span>${o}</span><i style="--v:${Math.max(4,Math.min(100,c*100))}%"></i><span class="num">${l}</span>`,s=i.kw*1.36,a=cu(i);return`<div class="st">${n(K("power"),s/1300,Math.round(s)+" PS")}${n(K("top"),(a-120)/330,Math.round(a))}${n(K("grip"),(i.mu-.8)/1.1,i.mu.toFixed(2)+" g")}${n(K("weight")=="Leichtbau"?"Gewicht":"Weight",1-(i.m-800)/1200,Math.round(i.m)+" kg")}</div>`}r_garage(){let t=wt("#garage"),e=this.g,i=e.save,n=this.gi??=i.car,s=ke.find(m=>m.id==n),a=i.own[n];e.gid!=n&&e.garage(n);let o=kn(s,a?.up);t.innerHTML=this.top()+`<button class="arr l" aria-label="\u2039">\u2039</button><button class="arr r" aria-label="\u203A">\u203A</button><div class="side"><div><span class="dim">${s.cls}, ${s.year}</span><h2 class="disp">${s.name}</h2><span class="pi num" style="display:inline-block;margin-top:8px">PI ${Math.round(o.pi)}</span></div>${this.bars(n,a?.up)}<div><div class="lab">${K("paint")}</div><div class="sw" data-c>${s.colors.map(m=>`<button style="background:${m}" data-v="${m}" aria-label="${m}"></button>`).join("")}<label><input type="color" value="${a?.color||s.colors[0]}"></label></div></div><div><div class="lab">${K("fin")}</div><div class="seg" data-f>${Object.keys(au).map(m=>`<button data-v="${m}">${K(m)}</button>`).join("")}</div></div><div><div class="lab">${K("rims")}</div><div class="sw" data-r>${["#b9bdc3","#17181a","#b08a3c","#f2f2f0","#a4161a"].map(m=>`<button style="background:${m}" data-v="${m}" aria-label="${m}"></button>`).join("")}</div></div>${a||i.codes.open?`<button class="cta" id="gsel">${i.car==n?K("seld"):K("sel")}</button>`:`<button class="cta" id="gbuy">${K("buy")}: ${zn(s.price)} Cr</button>`}</div>`,this.back(t);let c=ke.indexOf(s),l=m=>{this.gi=ke[(c+m+ke.length)%ke.length].id,this.r_garage()};wt(".arr.l",t).onclick=()=>l(-1),wt(".arr.r",t).onclick=()=>l(1);let h=this.lk=a?{color:a.color,fin:a.fin,rim:a.rim}:{color:s.colors[0],fin:"gloss",rim:null},u=()=>{e.gcar?.paint(h.color,h.fin),h.rim&&e.gcar?.rims(h.rim),d(),a&&(Object.assign(a,h),e.persist())},d=()=>{t.querySelectorAll("[data-c] button").forEach(m=>m.classList.toggle("on",m.dataset.v==h.color)),t.querySelectorAll("[data-f] button").forEach(m=>m.classList.toggle("on",m.dataset.v==h.fin)),t.querySelectorAll("[data-r] button").forEach(m=>m.classList.toggle("on",m.dataset.v==h.rim))};d(),wt("[data-c]",t).onclick=m=>{m.target.dataset.v&&(h.color=m.target.dataset.v,u())},wt("[data-c] input",t).oninput=m=>{h.color=m.target.value,u()},wt("[data-f]",t).onclick=m=>{m.target.dataset.v&&(h.fin=m.target.dataset.v,u())},wt("[data-r]",t).onclick=m=>{m.target.dataset.v&&(h.rim=m.target.dataset.v,u())};let f=()=>{i.own[n]||={...h,up:{}},i.car=n,e.persist(),this.gi=n,this.r_garage()},p=wt("#gsel"),x=wt("#gbuy");p&&(p.onclick=()=>{let m=i.car==n&&a;f(),e.gspin=0,m&&this.show("menu")}),x&&(x.onclick=()=>{this.pay(s.price)&&(e.snd.cash(),f(),e.gspin=0)})}pay(t){let e=this.g.save;return e.codes.cash?!0:e.cash<t?(this.toast(K("nomoney")),!1):(e.cash-=t,!0)}r_shop(){let t=wt("#shop"),e=this.g,i=e.save,n=ke.find(l=>l.id==i.car),s=i.own[i.car];e.gid!=i.car&&e.garage(i.car);let a=wt(".side",t)?.scrollTop||0,o=Math.max(1,Math.pow(n.price/2e4,.35)),c=(l,h)=>Math.round(Tr[l][h]*o/100)*100;t.innerHTML=this.top()+`<div class="side"><div><h2 class="disp">${n.name}</h2><span class="pi num" style="display:inline-block;margin-top:8px">PI ${Math.round(kn(n,s.up).pi)}</span></div>${this.bars(i.car,s.up)}<div>${Object.keys(Tr).map(l=>{let h=s.up[l]||0,u=Tr[l].length;return`<div class="part"><b>${K(l)}<span class="pip">${Tr[l].map((d,f)=>`<i class="${f<h?"f":""}"></i>`).join("")}</span></b><small>${K(l+"_d")}</small><button class="gho" data-p="${l}" ${h>=u?"disabled":""}>${h>=u?K("maxed"):zn(c(l,h))}</button></div>`}).join("")}</div></div>`,wt(".side",t).scrollTop=a,this.back(t),t.querySelectorAll("[data-p]").forEach(l=>l.onclick=()=>{let h=l.dataset.p,u=s.up[h]||0;u>=Tr[h].length||!this.pay(c(h,u))||(s.up[h]=u+1,e.persist(),e.snd.wrench(),e.gspin=.35,this.r_shop())})}r_rk(){let t=wt("#rk"),e=this.g.save,i={...e.pts},n=Object.entries({"Mara Voss":0,"Kenji Arata":0,"Luca Ferri":0,"Noor Haddad":0,"Erik Lindh":0,"Sofia Reyes":0,"*":0,...i}).sort((s,a)=>a[1]-s[1]);t.innerHTML=this.top(K("ranks"))+`<div class="scroll"><div class="grp"><div style="flex:1;min-width:280px"><table>${n.map(([s,a],o)=>`<tr class="${s=="*"?"me":""}"><td class="num">${o+1}</td><td>${s=="*"?Er(e.name):s}</td><td class="num">${a} ${K("points")}</td></tr>`).join("")}</table></div><div style="flex:1;min-width:260px"><table>${fu.map(s=>`<tr><td>${K(s)}</td><td class="num">${r.ft(e.best[s])}</td></tr>`).join("")}</table></div></div></div>`,this.back(t)}r_op(){let t=wt("#op"),e=this.g,i=e.save.opt,n=(o,c)=>`<div class="seg" data-k="${o}">${c.map(([l,h])=>`<button data-v="${l}" class="${i[o]==l?"on":""}">${h}</button>`).join("")}</div>`,s=o=>`<input type="range" min="0" max="1" step=".05" value="${i[o]}" data-r="${o}" aria-label="${o}">`;if(t.innerHTML=this.top(this.opTab?Oe("codes"):K("opts"))+`<div class="scroll">${this.opTab?`<form class="row" id="cf" style="margin-bottom:16px"><input id="ci" placeholder="${Oe("code_h")}" autocapitalize="characters" autocomplete="off" spellcheck="false" style="font:750 22px Archivo,sans-serif;background:none;border:0;border-bottom:2px solid;color:inherit;padding:8px 0;border-radius:0;width:260px;user-select:text;-webkit-user-select:text"><button class="cta">OK</button></form><table>${Object.entries(Xf).map(([o,c])=>`<tr class="${e.save.codes[c[2]]?"me":""}"><td><b>${o}</b></td><td>${c[i.lang=="en"?1:0]}</td><td><button class="gho" data-x="${o}">${e.save.codes[c[2]]?K("on"):K("off")}</button></td></tr>`).join("")}</table>`:`<div class="opt"><span>${K("steer")}</span>${n("steer",[["pad",K("pad")],["btn",K("btn")],["tilt",K("tilt")]])}<span>${K("agas")}</span>${n("agas",[[0,K("off")],[1,K("on")]])}<span>${K("gear")}</span>${n("manual",[[0,K("auto")],[1,K("manual")]])}<span>${K("assist")}</span>${n("assist",[[1,K("on")],[0,K("off")]])}<span>${K("diff")}</span>${n("diff",[[0,K("easy")],[1,K("med")],[2,K("hard")]])}<span>${K("gfx")}</span>${n("gfx",["gauto","low","mid","high","ultra"].map(o=>[o,K(o)]))}<span>${K("music")}</span>${s("music")}<span></span>${this.tracks()}<span>${K("sfx")}</span>${s("fx")}<span>${K("voice")}</span>${s("voice")}<span>${K("lang")}</span>${n("lang",[["de","Deutsch"],["en","English"]])}<span></span><button class="gho" id="ers" style="justify-self:start">${K("reset")}</button></div><p class="dim" style="max-width:720px">${K("keys")}</p><p class="dim" style="max-width:720px;margin:14px 0 24px;font-size:13px">${K("credits")}: Map data \xA9 OpenStreetMap contributors (ODbL), Overture Maps. Terrain: Mapzen/AWS Terrain Tiles. Textures and skies: Poly Haven (CC0). three.js (MIT). Font: Archivo (OFL).</p>`}</div>`,this.back(t),wt("[data-b]",t).addEventListener("click",()=>this.opTab=0),this.opTab){let o=c=>{let l=Xf[c];if(!l)return this.toast(Oe("code_no"));let h=e.save.codes;h[l[2]]=!h[l[2]],e.persist(),e.snd.cash(),this.toast(Oe(h[l[2]]?"code_ok":"code_off")+": "+l[i.lang=="en"?1:0]),this.r_op()};wt("#cf").onsubmit=c=>{c.preventDefault(),o(wt("#ci").value.trim().toUpperCase())},t.querySelectorAll("[data-x]").forEach(c=>c.onclick=()=>o(c.dataset.x));return}t.querySelectorAll(".seg").forEach(o=>o.onclick=async c=>{let l=c.target.closest("button");if(!l)return;let h=o.dataset.k;if(i[h]=isNaN(+l.dataset.v)?l.dataset.v:+l.dataset.v,h=="lang"&&(gl(i.lang),document.documentElement.lang=i.lang),h=="gfx"&&e.setTier(),h=="steer"&&i.steer=="tilt"&&!await e.in.tiltOn()&&(i.steer="pad",this.toast(K("notilt"))),e.persist(),h=="lang"){let u=this.cur;this.root.querySelectorAll("#skip").forEach(d=>d.textContent=K("skip")),this.cur=u}this.ctl(),this.r_op()}),t.querySelectorAll("[data-r]").forEach(o=>o.oninput=()=>{let c=o.dataset.r,l=i[c];i[c]=+o.value,e.snd.set(c,i[c]),c=="music"&&!l&&i[c]&&e.snd.music(0),e.persist()});let a=wt("#ers");a.onclick=()=>{if(!a.dataset.s){a.dataset.s=1,a.textContent=K("sure");return}try{localStorage.removeItem("meridian1")}catch{}location.reload()}}ctl(){let t=this.g,e=t.save.opt,i=document.body.classList;i.toggle("tch",t.in.touch);for(let n of["pad","btn","tilt"])i.toggle("m-"+n,e.steer==n);i.toggle("noman",!e.manual),t.in.mode=e.steer,t.in.autoGas=!!e.agas,e.steer=="tilt"&&t.in.tiltOn()}hud(t){if(wt("#hud").classList.toggle("on",!!t),wt("#ctl").classList.toggle("on",!!t),t){let e=this.g.me.v,i=e.sp.nitro||this.g.save.codes.nitro;document.body.classList.toggle("nonos",!i),document.body.classList.toggle("citym",!!this.g.world?.free),wt("#nb").style.display=i?"block":"none",wt(".tl").style.visibility=this.g.o.mode=="race"?"":"hidden",this.mapInit()}}hudSet(t){let e=(n,s)=>{let a=this["_"+n]||=wt("#"+n);a._v!==s&&(a._v=s,a.textContent=s)};e("hp",t.p),e("hn","/"+t.n),e("ht",r.ft(t.T)),e("hl",t.ww?K("wrong"):(this.g.track.loop?K("lap")+" ":"")+t.lap+(this.g.track.loop&&t.lt!=t.T?",  "+r.ft(t.lt):"")),e("hv",Math.round(t.kmh)),e("hgr",t.gear);let i=this._r||=wt("#rpm i");if(i.style.transform=`scaleX(${Math.min(1,t.rpm)})`,(this._rp||=wt("#rpm")).classList.toggle("red",t.rpm>.93),t.nos>=0&&((this._n||=wt("#nb i")).style.transform=`scaleX(${t.nos})`),(this.hc=(this.hc||0)+1)%12==0){let n=(s,a)=>s?`${Er(s[0])} <b>${a}${s[1].toFixed(1)}</b><br>`:"";wt("#hg").innerHTML=n(t.ahead,"\u2212")+n(t.behind,"+")+(t.best?`${K("best")} ${r.ft(t.best)}`:"")}this.hc%2==0&&this.map()}cityHud(t){let e=(n,s)=>{let a=this["_"+n]||=wt("#"+n);a._v!==s&&(a._v=s,a.textContent=s)};e("ht",t.street||K(this.g.o.w)),e("hl","\u2605 "+t.spots+" "+K("sights")),e("hv",Math.round(t.kmh)),e("hgr",t.gear),(this._r||=wt("#rpm i")).style.transform=`scaleX(${Math.min(1,t.rpm)})`,(this._rp||=wt("#rpm")).classList.toggle("red",t.rpm>.93),t.nos>=0&&((this._n||=wt("#nb i")).style.transform=`scaleX(${t.nos})`);let i=t.next;if((this.hc=(this.hc||0)+1)%10==0){let n=this.g.me.v,s=i?Math.atan2(Math.sin(n.h-i[2]),Math.cos(n.h-i[2])):0;wt("#hg").innerHTML=i?`<span class="arw" style="transform:rotate(${(s*57.3).toFixed(0)}deg)">\u2191</span> ${Er(i[0])} <b>${i[1]>999?(i[1]/1e3).toFixed(1)+" km":Math.round(i[1]/10)*10+" m"}</b>`:""}this.hc%2==0&&this.cmap()}cmapInit(){let t=wt("#map"),e=this.g.world,i=Math.min(2,devicePixelRatio||1),n=e.M.ext;t.width=t.height=Math.max(90,t.clientWidth||130)*i;let s=.5,a=this.mo=document.createElement("canvas");a.width=n[2]*s,a.height=n[3]*s;let o=a.getContext("2d");o.translate(-n[0]*s,-n[1]*s),o.scale(s,s),o.lineCap=o.lineJoin="round";let c=(l,h)=>{o.strokeStyle=h;for(let u of e.traffic.G.E)o.beginPath(),u.P.forEach((d,f)=>o[f?"lineTo":"moveTo"](d[0],d[1])),o.lineWidth=l(u),o.stroke()};if(c(l=>l.w*2+9,"rgba(8,9,12,.75)"),c(l=>Math.max(l.w*2,5),"rgba(238,238,235,.95)"),e.traffic.TG){o.strokeStyle="#3d86e8",o.lineWidth=2.5;for(let l of e.traffic.TG.E)o.beginPath(),l.P.forEach((h,u)=>o[u?"lineTo":"moveTo"](h[0],h[1])),o.stroke()}this.mp={D:i,k:s,w:t.width,q:t.width/330}}cmap(){let t=wt("#map"),e=t.getContext("2d"),i=this.mp,n=this.g.world,s=this.g.me.s,a=n.M.ext,o=i.w/2,c=i.q;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,i.w,i.w),e.save(),e.beginPath(),e.arc(o,o,o-1,0,7),e.clip(),e.fillStyle="rgba(14,16,20,.62)",e.fillRect(0,0,i.w,i.w),e.translate(o,o*1.25),e.rotate(s.h+Math.PI),e.scale(c,c),e.translate(-s.x,-s.z),e.drawImage(this.mo,a[0],a[1],a[2],a[3]);let l=this.g.save.spots[this.g.o.w]||[];for(let p of n.traffic.cars)e.fillStyle="#9fb3c8",e.fillRect(p.x-2.5,p.z-2.5,5,5);e.restore();let h=Math.cos(s.h+Math.PI),u=Math.sin(s.h+Math.PI);for(let[p,x,m]of n.M.spots){let g=l.includes(p),b=(x-s.x)*c,_=(m-s.z)*c,y=b*h-_*u,A=b*u+_*h+o*.25,M=Math.hypot(y,A),v=o-5*i.D;if(M>v){if(g||this.g.nextSpot?.[0]!=p)continue;y*=v/M,A*=v/M}e.beginPath(),e.arc(o+y,o+A,4*i.D,0,7),e.fillStyle=g?"#7e858f":"#ffc53a",e.fill(),e.lineWidth=1.2*i.D,e.strokeStyle="#0a0b0d",e.stroke()}e.beginPath();let d=6*i.D,f=o*1.25;e.moveTo(o,f-d*1.3),e.lineTo(o+d*.85,f+d),e.lineTo(o,f+d*.5),e.lineTo(o-d*.85,f+d),e.closePath(),e.fillStyle="#ff4b1f",e.fill(),e.lineWidth=1.5*i.D,e.strokeStyle="#fff",e.stroke()}mapInit(){if(this.g.world?.free)return this.cmapInit();let t=wt("#map"),e=this.g.track,i=Math.min(2,devicePixelRatio||1),n=t.width=t.height=Math.max(90,t.clientWidth||130)*i,s=1e9,a=-1e9,o=1e9,c=-1e9;for(let p=0;p<e.n;p++)s=Math.min(s,e.X[p]),a=Math.max(a,e.X[p]),o=Math.min(o,e.Z[p]),c=Math.max(c,e.Z[p]);let l=(n-16*i)/Math.max(a-s,c-o),h=n/2-(s+a)/2*l,u=n/2-(o+c)/2*l;this.mp={k:l,ox:h,oy:u,D:i};let d=this.mo=document.createElement("canvas");d.width=d.height=n;let f=d.getContext("2d");f.beginPath();for(let p=0;p<e.n;p+=3)f[p?"lineTo":"moveTo"](e.X[p]*l+h,e.Z[p]*l+u);e.loop&&f.closePath(),f.lineJoin="round",f.lineWidth=6*i,f.strokeStyle="rgba(0,0,0,.45)",f.stroke(),f.lineWidth=2.6*i,f.strokeStyle="rgba(255,255,255,.92)",f.stroke()}map(){let t=wt("#map"),e=t.getContext("2d"),i=this.mp;e.clearRect(0,0,t.width,t.height),e.drawImage(this.mo,0,0);for(let n of[...this.g.cars].reverse())e.beginPath(),e.arc(n.s.x*i.k+i.ox,n.s.z*i.k+i.oy,(n.me?5.2:3.8)*i.D,0,7),e.fillStyle=n.me?"#ff4b1f":"#4cc3ff",e.fill(),e.lineWidth=1.5*i.D,e.strokeStyle="#0a0b0d",e.stroke()}msg(t,e=2){let i=wt("#msg");i.textContent=t,i.classList.add("on"),clearTimeout(this.mt),this.mt=setTimeout(()=>i.classList.remove("on"),e*1e3)}camName(t){this.msg(Oe(t),.9)}count(t){let e=wt("#cnt");e.textContent=t,e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}title(t,e){let i=wt("#tin");i.classList.toggle("on",!!t),wt("#skip").classList.toggle("on",!!t),document.body.classList.toggle("bars",!!t),t&&(wt("h2",i).textContent=t,wt("p",i).textContent=e)}fade(t,e="",i=""){let n=wt("#fade");t&&(wt("h2",n).textContent=e,wt("p",n).textContent=i,wt(".bar",n).style.width=0),n.classList.toggle("on",!!t)}toast(t){let e=wt("#toast");e.textContent=t,e.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove("on"),2800)}pmCars(){this.pt="car",this.r_pm()}r_pm(){let t=wt("#pm"),e=this.g,i=e.o.mode=="city",n=this.pt||"car",s=["train","free","city"].includes(e.o.mode),a=`<div class="pmr"><div class="seg">${[["car",K("chcar")],["mus",K("chmus")],...i?[["go",K("travel")]]:[]].map(([c,l])=>`<button data-t="${c}" class="${n==c?"on":""}">${l}</button>`).join("")}</div>${n=="car"?this.carRow(i?e.cid:e.save.car,i)+`<p class="dim">${i?K("freeall"):K("restcar")}</p>`:n=="mus"?this.mus()+this.tracks():`<div class="seg scroll spt">${e.world.M.spots.map(([c],l)=>`<button data-s="${l}">${(e.save.spots[e.o.w]||[]).includes(c)?"\u2605 ":""}${Er(c)}</button>`).join("")}</div>`}</div>`;t.innerHTML=`<div class="pml"><h2 class="disp h1">${K("pause")}</h2><button data-a="r">${K("resume")}</button><button data-a="c">${Oe("view")}: ${Oe(Bn[e.camMode])}</button>${s?`<button data-a="v">${Oe("replay")}</button>`:""}<button data-a="${i?"z":"s"}">${i?K("resetpos"):K("restart")}</button><button data-a="q">${s?Oe("endt"):K("quit")}</button></div>`+a;let o=wt(".cars",t);o&&(o.scrollLeft=Math.max(0,ke.findIndex(c=>c.id==(i?e.cid:e.save.car))*128-60)),t.onclick=c=>{let l=c.target.closest("button"),h=l?.dataset.a,u=e.save;if(l?.dataset.t)return this.pt=l.dataset.t,this.r_pm();if(l?.dataset.car){let d=l.dataset.car;return i?(e.pause(0),e.swapCar(d)):!u.own[d]&&!u.codes.open?this.toast(K("needbuy")):d==u.car?e.pause(0):(u.own[d]||={color:ke.find(f=>f.id==d).colors[0],fin:"gloss",rim:null,up:{}},u.car=d,e.persist(),e.restart())}if(l?.dataset.s){let d=e.world.M.spots[l.dataset.s];e.world.setSpawn(d[1],d[2]),e.me.v.place(0,0),e.cp=null,e.pause(0);return}h=="z"&&(e.pause(0),e.event("reset")),h=="r"&&e.pause(0),h=="c"&&(e.camMode=(e.camMode+1)%Bn.length,this.r_pm()),h=="s"&&e.restart(),h=="q"&&e.toMenu(),h=="v"&&(e.res={p:1,time:e.T,cash:0,mode:e.o.mode,best:e.me.bl,rows:[]},e.replay())}}results(t){this.show("res");let e=wt("#res"),i=this.g,n=t.mode=="race",s=i.o.ev!=null&&vl[i.o.ev+1],a=s&&t.stars&&(s.need<=this.stars()||i.save.codes.open);e.innerHTML=`<div class="topb"><span></span><div class="wal"><b class="num">${i.save.codes.cash?"\u221E":zn(i.save.cash)} Cr</b><span class="star">\u2605 ${this.stars()}</span></div></div><h2 class="disp h1">${n?t.p==1?K("win"):K("pos")+" "+t.p:t.nb?K("newbest"):K("done")}${t.stars?` <span class="star">${"\u2605".repeat(t.stars)}</span>`:""}</h2><div class="scroll"><div class="grp"><div style="flex:2;min-width:300px">${n?`<table>${t.rows.map((o,c)=>`<tr class="${o.me?"me":""}"><td class="num">${c+1}</td><td>${Er(o.n)}</td><td class="dim">${o.c}</td><td class="num">${c?"+"+(o.t-t.rows[0].t).toFixed(2):r.ft(o.t)}</td></tr>`).join("")}</table>`:`<p class="disp num" style="font-size:52px">${r.ft(t.time)}</p>`}</div><div style="flex:1;min-width:210px"><p>${K("earned")}</p><p class="disp num" style="font-size:44px">${zn(t.cash)} Cr</p>${t.cb?`<p class="dim">${K("clean")}: +${zn(t.cb)}</p>`:""}${t.best?`<p style="margin-top:10px">${K("best")}: <b class="num">${r.ft(t.best)}</b></p>`:""}</div></div></div><div class="foot"><div class="row"><button class="gho" data-a="v">\u25B6 ${Oe("replay")}</button><button class="gho" data-a="s">${K("restart")}</button></div><div class="row">${a?`<button class="gho" data-a="n">${Oe("next")}</button>`:""}<button class="cta" data-a="q">${K("cont")}</button></div></div>`,e.onclick=o=>{let c=o.target.closest("[data-a]")?.dataset.a;c=="v"&&i.replay(),c=="s"&&i.restart(),c=="q"&&i.toMenu(),c=="n"&&i.start({...s,ev:s.i,mode:"race",opp:i.o.opp})}}r_rp(){let t=wt("#rp"),e=this.g;t.style.cssText="background:none;flex-direction:column;justify-content:space-between;pointer-events:none",t.innerHTML=`<div class="row" style="justify-content:space-between;pointer-events:auto"><button class="gho" data-a="x">\u2039 ${K("back")}</button><div class="row"><button class="gho" data-a="f"></button><button class="gho" data-a="rec"></button></div></div><div style="pointer-events:auto"><div class="seg scroll" data-cams style="flex-wrap:nowrap;margin-bottom:10px;flex:none">${pu.map((n,s)=>`<button data-i="${s}" style="background:rgba(10,11,13,.55);white-space:nowrap">${Oe(n)}</button>`).join("")}</div><div class="row" style="flex-wrap:nowrap"><button class="gho" data-a="p" style="width:58px">\u275A\u275A</button><input type="range" min="0" max="1000" value="0" style="flex:1;width:auto" aria-label="Replay"><span class="num" data-t></span><button class="gho num" data-a="sp">1\xD7</button></div></div>`;let i=()=>e.rp;t.onclick=n=>{let s=n.target.closest("button");if(!s)return;s.dataset.i&&(i().cam=+s.dataset.i,i().cut=0,e.rpCut=1);let a=s.dataset.a;if(a=="x")return e.endReplay();a=="p"&&(i().play=!i().play),a=="sp"&&(i().sp={1:.5,.5:.25,.25:2,2:1}[i().sp]),a=="f"&&(i().foc=(i().foc+1)%e.cars.length,e.rpCut=1),a=="rec"&&(e.vid?e.stopVideo():e.startVideo()),this.rpSync()},wt("input",t).oninput=n=>{i().t=n.target.value/1e3*(e.rec.length-2)*.05,e.rpCut=1}}rpSync(){let t=wt("#rp"),e=this.g,i=e.rp;if(!i||!t.innerHTML)return;let n=s=>wt(`[data-a="${s}"]`,t);t.querySelectorAll("[data-i]").forEach(s=>{let a=+s.dataset.i==i.cam;s.classList.toggle("on",a),s.style.background=a?"":"rgba(10,11,13,.55)"}),n("p").textContent=i.play?"\u275A\u275A":"\u25B6",n("sp").textContent=i.sp+"\xD7",n("f").textContent=Oe("car")+": "+e.cars[i.foc].name,n("rec").textContent=e.vid?"\u25A0 "+Oe("stop"):"\u25CF "+Oe("rec"),n("rec").style.background=e.vid?"#c81e0c":""}rpTime(t,e){let i=wt("#rp");if((this.rc=(this.rc||0)+1)%6)return;let n=wt("input",i);n&&document.activeElement!=n&&(n.value=t/e*1e3);let s=wt("[data-t]",i);s&&(s.textContent=r.ft(t))}video(t){let e=URL.createObjectURL(t),i=wt("#vid");i||(i=document.createElement("div"),i.id="vid",i.style.cssText="position:absolute;inset:0;z-index:32;background:rgba(7,8,10,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px",this.root.append(i)),i.innerHTML=`<h2 class="disp" style="font-size:28px">${Oe("vready")}</h2><video src="${e}" controls playsinline style="max-width:80vw;max-height:58vh;background:#000"></video><div class="row"><button class="cta">${Oe("save")}</button><button class="gho">${K("back")}</button></div>`;let[n,s]=i.querySelectorAll("button");n.onclick=async()=>{try{let o=window.claude?.use&&await Promise.race([claude.use("downloads"),new Promise(c=>setTimeout(c,4e3))]);if(o)return await o.save({filename:t.name,data:t})}catch{return}try{if(navigator.canShare?.({files:[t]}))return await navigator.share({files:[t]})}catch(o){if(o.name=="AbortError")return}let a=document.createElement("a");a.href=e,a.download=t.name,a.click()},s.onclick=()=>{i.remove(),URL.revokeObjectURL(e)}}};var fi=(r,t,e)=>r<t?t:r>e?e:r,ze=(r,t,e)=>r+(t-r)*e,he=(r=0,t=0,e=0)=>new F(r,t,e),Rr=r=>r*r*(3-2*r),jf=["c_zurich","c_nyc","c_tokyo"],fu=["monaco","nyc","tokyo","furka","bigsur"],$f=["morning","noon","golden","dusk","night","rain"],vl=[["bigsur","golden",1,1800,0,.45],["monaco","noon",1,2200,0,.5],["furka","morning",1,2600,2,.55],["nyc","night",2,3400,4,.6],["tokyo","dusk",2,3800,6,.64],["monaco","golden",2,4600,9,.7],["bigsur","noon",1,5200,11,.75],["furka","rain",1,6200,14,.8],["tokyo","night",3,7800,17,.86],["nyc","rain",2,8800,20,.9],["furka","golden",1,10500,23,.95],["monaco","night",3,16e3,27,1]].map(([r,t,e,i,n,s],a)=>({i:a,w:r,tod:t,laps:e,cash:i,need:n,sk:s})),Kf=["Mara Voss","Kenji Arata","Luca Ferri","Noor Haddad","Erik Lindh","Sofia Reyes","Tom Brandt","Ayla Demir","Jules Moreau","Priya Nair"],kb=[25,18,15,12,10,8,6,4],Yf="meridian1",Bn=["chase","far","hood","cockpit","side","drone","wheel"],pu=["director","tv","drone","side","orbit","heli","wheel","cockpit","chase","front"],Cr=class Cr{constructor(){this.save={name:"",cash:6e3,own:{c0:{color:"#8a0f14",fin:"gloss",rim:null,up:{}}},car:"c0",stars:{},best:{},pts:{},opt:{lang:(navigator.language||"de").startsWith("en")?"en":"de",gfx:"gauto",music:.5,fx:.9,voice:1,manual:0,assist:1,diff:1,steer:"pad",agas:0,sens:1},codes:{},races:0,spots:{}};try{let t=JSON.parse(localStorage.getItem(Yf));if(t){let e={...this.save.opt,...t.opt};Object.assign(this.save,t),this.save.opt=e}}catch{}gl(this.save.opt.lang),this.in=new pl,this.snd=new dl;for(let t of["music","fx","voice"])this.snd.vol[t]=this.save.opt[t];this.state="boot",this.cam=new Ze(60,1,.12,3e4),this.look=he(),this.shake=0,this.camMode=0,this.time=0,this.cars=[],this.mkGfx(),this.ui=new ns(this),xn.cb=()=>this.ui.prog(xn.d/Math.max(xn.n,1)),addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.state=="race"&&this.pause(1),this.snd.c?.suspend(),this.snd.el?.pause()):(this.snd.c?.resume(),this.snd.on&&this.snd.el.play().catch(()=>{}))}),this.last=performance.now(),requestAnimationFrame(t=>this.frame(t)),this.boot().catch(t=>{console.error(t),this.ui.toast("Laden fehlgeschlagen. Bitte Seite neu laden.")})}persist(){try{localStorage.setItem(Yf,JSON.stringify(this.save))}catch{}}get tier(){let t=this.save.opt.gfx;if(t!="gauto")return t;let e=this.in?.touch??matchMedia("(pointer:coarse)").matches,i=0;try{i=sessionStorage.mLow}catch{}return i?"low":e?"mid":"high"}mkGfx(){this.gfx=new Bc(document.getElementById("c"),this.tier),zf(this.tier=="low"?2:this.tier=="mid"?4:8),this.gfx.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault();try{sessionStorage.mLow="1"}catch{}setTimeout(()=>location.reload(),300)}),this.setCube()}setCube(){let t=this.gfx.q.cube;if(this.cube?.renderTarget?.dispose(),!t){this.cube=null,yn.cubeK.value=0;return}let e=new Fs(t,{type:Xe,generateMipmaps:!0,minFilter:Fi});this.cube=new Jn(.6,900,e),this.cube.coordinateSystem=this.gfx.r.coordinateSystem,this.cube.updateCoordinateSystem(),this.cf=0,yn.cube.value=e.texture}resize(){clearTimeout(this.rz),this.rz=setTimeout(()=>{this.gfx.resize(),this.gfx.cut=!0,this.ui.orient()},60),this.gfx.resize()}setTier(){let t=this.gfx,e=this.tier;e!=t.tier&&(t.tier=e,t.q={...Qh[e]},t.scale=1,t.mats(),t.resize(),this.setCube())}async boot(){await this.garage(this.save.car,!0),this.ui.ready()}spec(t=this.save.car,e=this.save.own[t]?.up){return kn(ke.find(i=>i.id==t),e)}mkGarage(){let t=new ln,e=this.gfx.r,i=new ne({color:855568,roughness:.55}),n=new ln;n.background=new Pt(.012,.013,.016);let s=(p,x,m,g,b,_,y=[1,1,1])=>{let A=new Ct(new Qe(p,x),new ai({color:new Pt(...y).multiplyScalar(_),side:Ae}));return A.position.set(m,g,b),A.lookAt(0,.6,0),A},a=[[7,1.1,0,5,0,9],[1,7,-3.4,4.6,0,3],[1,7,3.4,4.6,0,3],[9,.28,0,1.6,8,7,[1,.55,.32]],[9,.28,0,1.6,-8,7,[.55,.72,1]],[.5,4,8,2.4,3,4],[.5,4,-8,2.4,3,4],[.5,4,8,2.4,-4,3],[.5,4,-8,2.4,-4,3]];a.forEach(p=>n.add(s(...p)));let o=new Ct(new Qe(40,40),new ai({color:526602}));o.rotation.x=-Math.PI/2,n.add(o);let c=new is(e);t.environment=c.fromScene(n,.012).texture,c.dispose(),t.environmentIntensity=1.05,t.background=new Pt(.006,.0065,.008);let l=new Ct(new Bi(19,64),new ne({color:1710878,roughness:.34,metalness:.1}));l.material.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.2)))*4375.5);} float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} `).replace("#include <map_fragment>","float m=n(vW.xz*1.3)*.5+n(vW.xz*4.7)*.3+n(vW.xz*17.)*.2; diffuseColor.rgb*=.6+.8*m; vec2 g=abs(fract(vW.xz/3.2)-.5); float jt=smoothstep(.494,.498,max(g.x,g.y)); diffuseColor.rgb*=1.-.7*jt; diffuseColor.rgb*=mix(.35,1.,smoothstep(17.,4.,length(vW.xz)));").replace("#include <roughnessmap_fragment>","float roughnessFactor=.24+.3*m;").replace("#include <dithering_fragment>","gl_FragColor.a=.30+.45*m;")},l.rotation.x=-Math.PI/2,l.receiveShadow=!0,t.add(l),a.slice(3).forEach(p=>{let x=s(...p);x.material.color.multiplyScalar(.4),t.add(x)});let h=s(7,1.1,0,5,0,5);t.add(h);let u=new Ct(new wi(19,19,13,64,1,!0),new ye({side:qe,vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; void main(){ float h=(p.y+6.5)/13.; float a=atan(p.x,p.z); vec3 c=mix(vec3(.16,.052,.022),vec3(.022,.05,.10),smoothstep(-.9,.9,sin(a+.6))); float g=exp(-h*3.6); float rib=.72+.28*smoothstep(.06,.14,abs(fract(a*7.64)-.5)); gl_FragColor=vec4(c*g*rib*1.5+vec3(.004),1.); }"}));u.position.y=6.4,t.add(u);let d=new Ms(16777215,190,18,.62,.8,1.6);d.position.set(2.5,6,3),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),d.shadow.bias=-5e-4,d.shadow.radius=5,t.add(d,d.target);let f=new Ms(16751472,90,18,.7,1,1.6);f.position.set(-6,3,-5),t.add(f,f.target),this.gar=t}async garage(t,e){this.gar||this.mkGarage(),this.gid=t;let i=await Zc(t);if(this.gid!=t)return;let n=this.save.own[t]||{color:ke.find(a=>a.id==t).colors[0],fin:"gloss"};this.gcar&&(this.gar.remove(this.gcar.root),this.gcar.dispose()),this.gcar=new yn(i,{color:n.color,finish:n.fin,rimColor:n.rim}),this.gar.add(this.gcar.root),this.gcar.lights(1,0),this.gfx.cut=!0,this.gspin=0,(e||this.state!="race")&&(this.state="garage",this.gy??=.7,this.gd??=7),di.amt.value=0,yn.cubeK.value=0;let s=this.gfx.fx;Object.assign(s,{exposure:1,wet:1,blur:0,bloom:.14,vig:.4,sat:1.05,fade:1})}garCam(t){this.gspin=Math.min(1,this.gspin+t*.8),this.drag||(this.gy+=t*.12);let e=this.gy+(1-Rr(this.gspin))*1.1,i=this.gfx.aspect<1,n=this.ui.cur=="garage"||this.ui.cur=="shop",s=n?Math.min(390,innerWidth*.44)/innerWidth:0,a=this.gd*(i?1.75:n?.72/(1-s):1)+(1-Rr(this.gspin))*2,o=.55+(this.gh??.55);this.cam.position.set(Math.sin(e)*a,o+.35,Math.cos(e)*a),this.cam.fov=34;let c=this.cam;c.lookAt(0,.55,0);let l=i?0:n?-s/2:.17;this.gsx=ze(this.gsx??l,l,Math.min(1,t*4)),c.setViewOffset(1e3,1e3,-this.gsx*1e3,i?190:0,1e3,1e3)}async start(t){this.ui.fade(1,K(t.w),K(t.w+"_s")+" \xB7 "+K(t.tod)),this.state="load",await new Promise(e=>setTimeout(e,450)),this.clear(),this.o=t,xn.n=xn.d=0;try{await this.build(t)}catch(e){return console.error(e),this.ui.fade(0),this.ui.toast(String(e.message||e)),this.toMenu()}this.ui.fade(0),this.intro()}async build(t){let e=this.gfx.q,i=this.save,n=t.mode=="city",s=this.cid=n&&t.car||i.car,a=this.spec(s),o=t.mode=="race",c=this.world=new(n?cl:wr)(t.w,t.tod,e),l=o?t.opp:0,h=E=>Math.sin((t.ev??i.races)*91.7+E*37.3)*43758.5%1,u=ke.map(E=>({c:E,d:Math.abs(kn(E).pi-a.pi)})).sort((E,C)=>E.d-C.d).slice(0,4).map(E=>E.c),d=[];for(let E=0;E<l;E++)d.push(u[(E+(t.ev??0))%u.length]);let f=[...new Set([s,...d.map(E=>E.id)])],[p,...x]=await Promise.all([c.load(this.gfx.r),...f.map(E=>Zc(E))]),m=Object.fromEntries(x.map(E=>[E.id,E])),g=this.track=c.track,b=this.gfx.fx,_=c.C;Object.assign(b,{exposure:_.exp,wet:_.wet,blur:1,bloom:t.tod=="night"?.16:.11,vig:.3,sat:t.tod=="golden"?1.12:1.06,fade:1}),this.cam.clearViewOffset(),di.amt.value=_.lamp,this.goal=n?1/0:g.loop?t.laps*g.L:g.L-120;let y=E=>[g.loop?g.L-6-8*E:64-8*E,(E%2?-1:1)*g.hw*.42],A=o?l:0,M=i.opt.diff,v=0,w=(E,C,L,N,z,B)=>{let V=new tl(E,C.meta,g);g.free&&(V.walls=()=>g.walls(V)),V.wet=_.wet*.85,V.place(...y(N)),V.locked=!0;let G=new yn(C,{...L,lod:B?0:e.lod});if(c.scene.add(G.root),_.lamp>1)for(let nt of[G.mat,G.wmat])nt.envMap=c.scene.environment,nt.envMapRotation.copy(c.scene.environmentRotation),nt.envMapIntensity=_.env*(t.tod=="night"?3.6:1.5),nt.needsUpdate=!0;let j={v:V,vis:G,name:z,me:B,prog:g.loop?V.p.s-g.L:V.p.s,ls:V.p.s,lap:0,lt:0,zc:-C.meta.wheels.f.y-V.a,wa:[0,0,0,0],s:{},geo:C.meta};return this.cars.push(j),j};this.addCar=w;let S=this.mine(s,m[s],A),T=this.look2(s),I=fi((t.sk??.7)+[-.22,0,.16][M],.2,1.12);if(d.forEach((E,C)=>{let L=kn(E),N=fi(a.pi/L.pi,.72,1.45);L.kw*=Math.pow(N,1.5),L.tq*=Math.pow(N,1.3),L.mu*=Math.pow(N,.35),L.shift=.15;let z=Kf[(C+(t.ev??i.races)*3)%Kf.length],B=E.colors.filter(G=>G!=T.color),V=w(L,m[E.id],{color:B[(C*2+1+(t.ev??0))%B.length],finish:C%3?"gloss":"metallic"},C,z);V.drv=new Sr(V.v,I+((l-C)/l-.5)*.12,C+1)}),this.fx=new fl(c,e,e.lod?300:460),_.head){let E=this.head=new Ms(16773596,t.tod=="golden"?160:620,110,.52,.75,1.5);c.scene.add(E,E.target),_.lamp>.3&&e.lod==0&&(this.bl=new ws(16717832,0,9,2),c.scene.add(this.bl))}this.mkCock(S,T),t.mode=="train"&&this.lineMesh(),this.cube&&_.head|1&&(yn.cubeK.value=0),this.rec=[],this.recT=0,this.T=0,this.fin=[],this.clean=!0,this.newBest=!1,this.bestKey=t.w,this.lapStart=0,this.done=!1;for(let E of this.cars)this.live(E),this.apply(E,E.s,0);if(n&&c.traffic.step(0,S.v),this.snd.c){this.snd.voicePre("en",t.w),n&&this.snd.load("en_spot"),this.snd.bed(t.w,_.wet);for(let E of this.cars)this.snd.engine(E.v.sp,E.me).then(C=>{this.cars.includes(E)?E.snd=C:C?.stop()})}this.cam.position.copy(S.vis.root.position).add(he(0,3,-8)),this.cam.lookAt(S.vis.root.position),this.world.update(0,this.cam);try{await this.gfx.r.compileAsync(c.scene,this.cam)}catch{}this.gfx.cut=!0}look2(t){return this.save.own[t]||{color:ke.find(e=>e.id==t).colors[0],fin:"gloss",rim:null}}mine(t,e,i){let n=this.save,s=this.look2(t),a=this.me=this.addCar(this.spec(t),e,{color:s.color,finish:s.fin,rimColor:s.rim,player:!0},i,n.name||K("you"),!0);return n.codes.grip&&(a.v.sp.mu*=1.25),a.v.auto=!n.opt.manual,a.v.assist=n.opt.assist?1:0,a.ai=new Sr(a.v,.8,3),a}mkCock(t,e){this.cock=new ml(t.vis,/vint/i.test(t.v.sp.cls),e.color,this.gfx.q.lod==0),this.cock.g.visible=!1,t.vis.body.add(this.cock.g)}async swapCar(t){if(!(this.swp||t==this.cid)){this.swp=1;try{this.ui.toast(K("loadcar"));let e=await Zc(t),i=this.me,n=i.v,s=this.world;if(!s||!this.o||this.o.mode!="city")return;this.cars.splice(this.cars.indexOf(i),1),i.snd?.stop(),s.scene.remove(i.vis.root),i.vis.dispose(),this.cid=this.o.car=t,this.save.own[t]&&(this.save.car=t,this.persist());let a=this.mine(t,e,0),o=a.v;o.x=n.x,o.z=n.z,o.h=n.h,o.y=s.track.y(n.x,n.z),o.locked=!1,this.mkCock(a,this.look2(t)),this.rec=[],this.live(a),this.apply(a,a.s,0),this.cp=null,this.vf=null,this.gfx.cut=!0,this.snd.c&&(this.snd.play("start",{g:.7}),this.snd.engine(o.sp,!0).then(c=>{this.cars.includes(a)?a.snd=c:c?.stop()}))}catch(e){console.error(e),this.ui.toast(String(e.message||e))}finally{this.swp=0}}}roam(t){let e=this.world,i=this.me.v,n=e.traffic.step(t,i);n&&n[0]>.8&&(this.bump(n[0],n[1],n[2]),n[3]!="park"&&n[0]>1.5&&this.snd.horn(n[3]=="tram"?2:Math.floor(Math.random()*2),.16));let s=e.bumpProps(i);if(s[0]>.8&&this.bump(s[0],s[1],s[2]),this.jam=i.speed<.5&&e.traffic.cars.some(c=>c.wait>5&&(c.x-i.x)**2+(c.z-i.z)**2<90)?(this.jam||0)+t:0,this.jam>4&&(this.jam=-5,this.snd.horn(Math.random()*2|0,.1)),this.dist=(this.dist||0)+i.speed*t,this.dist>1e3&&(this.dist-=1e3,this.save.cash+=60,this.persist(),this.ui.msg("+60 Cr",1.2)),(this.sf=(this.sf||0)+t)<.3)return;this.sf=0,this.street=e.traffic.name(i.x,i.z)||this.street||"";let a=this.save.spots[this.o.w]||=[],o=1e9;this.nextSpot=null;for(let[c,l,h]of e.M.spots){if(a.includes(c))continue;let u=Math.hypot(l-i.x,h-i.z);u<48?(a.push(c),this.save.cash+=500,this.persist(),this.ui.msg(c,3),this.ui.toast(K("found")+" "+a.length+"/"+e.M.spots.length+", +500 Cr"),this.snd.cash(),this.snd.voice("en_spot")):u<o&&(o=u,this.nextSpot=[c,u,Math.atan2(l-i.x,h-i.z),l,h])}}lineMesh(){let t=this.track,e=new Sr(this.me.v,1,0).pr;this.lineV=e;let i=[],n=[],s=[],a=t.loop?t.n+1:t.n;for(let l=0;l<a;l++){let h=t.w(l);for(let u of[-.22,.22]){let d=t.off[h]+u;i.push(t.X[h]-t.TZ[h]*d,t.Y[h]+.055,t.Z[h]+t.TX[h]*d),n.push(e[h],l*t.ds)}if(l){let u=l*2;s.push(u-2,u-1,u,u-1,u+1,u)}}let o=new te;o.setAttribute("position",new Ht(i,3)),o.setAttribute("a",new Ht(n,2)),o.setIndex(s),this.lu={v:{value:0},k:{value:this.world.tod=="night"?.35:1}};let c=new Ct(o,new ye({side:Ae,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:this.lu,blending:Si,blendSrc:Ps,blendDst:fn,blendSrcAlpha:ui,blendDstAlpha:Ue,vertexShader:"attribute vec2 a; varying vec2 q; varying float z; void main(){ q=a; vec4 m=viewMatrix*vec4(position,1.); z=-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:"varying vec2 q; varying float z; uniform float v,k; void main(){ float r=v/max(q.x,1.); vec3 c=mix(vec3(.05,.9,.35),vec3(1.,.75,.05),smoothstep(.92,1.02,r)); c=mix(c,vec3(1.,.06,.03),smoothstep(1.04,1.18,r)); float s=fract(q.y/3.); float a=step(s,.72)*.8*smoothstep(190.,90.,z)*smoothstep(3.,8.,z); gl_FragColor=vec4(c*2.2*k,a); }"}));c.frustumCulled=!1,c.renderOrder=2,this.world.scene.add(c)}clear(){for(let t of this.cars)t.snd?.stop(),t.vis.dispose();this.cars=[],this.snd.unbed(),this.stopVideo(),this.world&&(this.world.dispose(),this.world=null,kf("i:world")),this.head=this.bl=this.lu=this.fx=this.cock=null}intro(){this.state="intro",this.it=0,this.ot=0,this.cn=-1,this.view=null,this.tv=null,this.back=!1;let t=this.me,e=this.o;if(this.ui.show(null),this.ui.title(K(e.w),K(e.w+"_s")+" \xB7 "+K(e.tod)),this.snd.voice("en_"+e.w),this.street="",this.dist=0,this.world.free){let i=this.me.s;this.T=0}!this.snd.on&&this.save.opt.music>0&&this.snd.music(Math.floor(Math.random()*wa.length)),this.snd.play("start",{g:.8,at:3.6}),this.gfx.cut=!0}skip(){this.state=="intro"&&this.it<9.6?(this.it=9.6,this.gfx.cut=!0):this.state=="replay"&&this.endReplay()}introCam(t){if(this.it+=t,this.world.free)return this.cityCam(t);let e=this.me.s,i=this.track,n=this.it,s=this.cam,a=he(Math.sin(e.h),0,Math.cos(e.h)),o=he(a.z,0,-a.x),c=he(e.x,e.y,e.z);if(n<3.4){let l=Rr(n/3.4),h=(i.loop?0:70)+ze(150,22,l),u=i.at(h,ze(-3,2,l));s.position.set(u.x,u.y+ze(34,4.4,l),u.z),s.fov=52,s.up.set(0,1,0),s.lookAt(c.x,c.y+ze(6,1,l),c.z),this.ot=0}else if(n<9.6){let l=(n-3.4)/6.2,h=ze(.35,Math.PI+.02,Rr(l))*1,u=this.me.geo.L*ze(.98,1.25,Math.abs(l-.4)),d=ze(.45,1.55,l*l),f=he().addScaledVector(a,Math.cos(h)*u).addScaledVector(o,Math.sin(h)*Math.min(u*.82,i.hw*.4+2.6));this.ot!=1&&(this.ot=1,this.gfx.cut=!0),s.fov=ze(38,50,l),s.position.copy(c).add(f),s.position.y+=d,s.lookAt(c.x,c.y+.62,c.z)}else{this.ot!=2&&(this.ot=2,this.chaseInit(),this.ui.title(),this.ui.hud(1)),this.camera(t,this.me.s,Bn[this.camMode]),this.hud();let l=Math.floor(n-10);if(l!=this.cn&&l>=0&&l<4&&(this.cn=l,this.ui.count(l<3?3-l:"GO"),this.snd.count(l),this.world.startLights(l<3?[2,4,5][l]:0),l==3)){this.state="race",this.cn=-1;for(let h of this.cars)h.v.locked=!1,h.v.pg=void 0}}}cityCam(t){let e=this.me.s,i=this.it,n=this.cam,s=he(Math.sin(e.h),0,Math.cos(e.h)),a=he(s.z,0,-s.x),o=he(e.x,e.y,e.z),c=this.track;if(n.up.set(0,1,0),i<4.2){let l=Rr(i/4.2);n.position.copy(o).addScaledVector(s,ze(-150,-26,l)).addScaledVector(a,ze(16,0,l)),n.position.y+=ze(105,7,l),n.fov=54;let h=o.clone().addScaledVector(s,ze(120,10,l));n.lookAt(h.x,o.y+ze(8,1,l),h.z),this.ot=0}else if(i<9.6){let l=(i-4.2)/5.4,h=ze(.4,Math.PI,Rr(l)),u=this.me.geo.L*ze(1.02,1.25,Math.abs(l-.4)),d=o.clone().addScaledVector(s,Math.cos(h)*u).addScaledVector(a,Math.sin(h)*Math.min(u*.8,3.6)),f=c.ray(o,d,.3);d.x=ze(o.x,d.x,f),d.z=ze(o.z,d.z,f),this.ot!=1&&(this.ot=1,this.gfx.cut=!0),n.fov=ze(40,50,l),n.position.copy(d),n.position.y=Math.max(o.y+ze(.5,1.5,l*l),c.y(d.x,d.z)+.3),n.lookAt(o.x,o.y+.62,o.z)}else{this.ot=2,this.chaseInit(),this.ui.title(),this.ui.hud(1),this.state="race";for(let l of this.cars)l.v.locked=!1,l.v.pg=void 0;this.ui.msg(K("godrive"),2.2),this.camera(t,this.me.s,Bn[this.camMode])}}chaseInit(){let t=this.me.s;this.cp=null,this.gfx.cut=!0}pause(t){if(t&&this.state=="race"){this.state="pause",this.ui.show("pm"),this.ui.hud(0);for(let e of this.cars)e.snd?.set(800,0,0);this.snd.tick(0,0,0,0)}else!t&&this.state=="pause"&&(this.gfx.cut=!0,this.state="race",this.ui.show(null),this.ui.hud(1),this.last=performance.now())}finish(t){if(t.ft||(t.ft=this.T,this.fin.push(t),!t.me))return;let e=this.o;this.done=!0;let i=this.fin.length,n=this.save,s=n.opt.lang;t.v.auto=!0,t.v.assist=1,this.ft=0;let a=this.res={p:i,time:this.T,cash:0,best:t.bl,mode:e.mode},o=e.w+(this.track.loop,""),c=this.track.loop?t.bl:this.T;c&&(!n.best[o]||c<n.best[o])&&(n.best[o]=c,this.newBest=!0),a.nb=this.newBest;let l=e.cash||1100+700*e.laps+(this.track.L>6e3?700:0);if(e.mode=="race"){if(a.cash=Math.round(l*([1,.72,.56,.42,.34,.28,.22,.18][i-1]||.15)*[.8,1,1.3][n.opt.diff]/10)*10,this.clean&&(a.cash+=a.cb=Math.round(l*.12/10)*10),n.races++,e.ev!=null){let h=i==1?3:i==2?2:i==3?1:0;a.stars=h,n.stars[e.ev]=Math.max(n.stars[e.ev]||0,h),this.order().forEach((u,d)=>n.pts[u.me?"*":u.name]=(n.pts[u.me?"*":u.name]||0)+(kb[d]||0))}}else a.cash=this.newBest?900:350;n.cash+=a.cash,this.persist(),this.snd.voice("en_"+(e.mode!="race"?this.newBest?5:4:i==1?2:i<=3?3:4)),this.ui.msg(i==1&&e.mode=="race"?K("win"):i<=3&&e.mode=="race"?K("podium"):K("done"),3),this.snd.play("crowd",{g:.8})}order(){return[...this.cars].sort((t,e)=>t.ft&&e.ft?t.ft-e.ft:t.ft?-1:e.ft?1:e.prog-t.prog)}results(){this.state="result";for(let e of this.cars)e.snd?.set(800,0,0);this.snd.tick(0,0,0,.25);let t=this.order();this.res.rows=t.map(e=>({n:e.name,c:e.v.sp.name,me:e.me,t:e.ft||this.T+(this.goal-e.prog)/Math.max(18,this.goal/this.T)})).sort((e,i)=>e.t-i.t),this.ui.hud(0),this.ui.results(this.res)}toMenu(){this.clear(),this.snd.tick(0,0,0,0),this.state="garage",this.cam.up.set(0,1,0),this.cam.clearViewOffset(),this.garage(this.save.car),this.ui.hud(0),this.ui.title(),this.ui.show("menu")}restart(){this.ui.show(null),this.ui.hud(0),this.start(this.o)}live(t){let e=t.v,i=t.s,n=Math.sin(e.h),s=Math.cos(e.h);return i.x=e.x-n*t.zc,i.z=e.z-s*t.zc,i.y=e.y,i.h=e.h,i.st=e.steer,i.p=e.pitch,i.r=e.roll,i.hv=e.heave,i.gp=e.air?(i.gp||0)*.98:-Math.atan((e.p.g||0)*(n*e.p.tx+s*e.p.tz)),i.br=e.brk,i.th=e.thr,i.rp=e.rpm,i.sp=e.speed,i.sl=Math.max(e.sk[2],e.sk[3]),i.sf=Math.max(e.sk[0],e.sk[1]),i.vx=e.vx,i.vz=e.vz,i.ge=e.gear,i.bo=e.boost,i.ro=Math.min(1,Math.abs(e.w[2]*e.Rr)/Math.max(e.speed,1))||1,i.w2=e.w[2],i}apply(t,e,i){let n=t.vis.root;n.position.set(e.x,e.y,e.z),n.rotation.set(e.gp,e.h,0,"YXZ");let s=t.vis.body;s.position.y=e.hv,s.rotation.set(e.p,0,e.r);let a=t.me&&this.view=="cockpit"&&this.cock?.g.visible;t.vis.wheels.forEach((h,u)=>{h.st.visible=!a;let d=u>1?e.w2:e.sp/h.r*(e.br>.95&&e.sf>1?.2:1),f=Math.abs(d)>26?Math.sign(d)*(26+(Math.abs(d)-26)*.13):d;t.wa[u]=(t.wa[u]+f*i)%6.28318,h.sp.rotation.x=t.wa[u],h.front&&(h.st.rotation.y=e.st),h.st.position.y=h.y0+fi(e.hv*-.25,-.02,.03)+(h.s>0?1:-1)*0});let o=this.world.C.head;t.vis.lights(o,e.br>.06?.35+.65*e.br:0);let c=t.vis.discMat.color,l=t.heat=fi((t.heat||0)+i*(e.br>.3&&e.sp>25?e.br*e.sp*.012:-.35),0,1);c.setRGB(.02+l*l*5,.018+l*l*.9,.018+l*l*.1)}effects(t,e,i,n){let s=this.fx,a=this.world.C.wet,o=Math.sin(i.h),c=Math.cos(i.h),l=t.geo.wheels,h=t.geo.W;for(let[_,y,A]of[[0,-l.r.y,i.sl],[1,-l.f.y,i.sf]])for(let M of[-1,1]){let v=i.x+o*y+c*M*(l.r.xi+.1),w=i.z+c*y-o*M*(l.r.xi+.1),S=fi(A/6,0,1);a<.5?(S>.12&&Math.random()<S*n*55&&s.smoke(v,i.y,w,S,i.vx,i.vz),s.skid(e*4+_*2+(M>0?1:0),v,i.y,w,.12,c,-o,S)):i.sp>9&&_==0&&Math.random()<Math.min(1,i.sp/45)*n*48*a&&s.spray(v-o*.5,i.y,w-c*.5,Math.min(1,i.sp/50),i.vx,i.vz)}let u=this.cam.position,d=u.x-i.x,f=u.z-i.z,p=Math.hypot(d,f)+.1,x=(d*o+f*c)/p,m=this.world.C.head,g=t.me&&(this.view=="cockpit"||this.view=="hood"),b=this.world.C.lamp>.3?1:.28;for(let _=0;_<4;_++){let y=_<2,A=_%2?1:-1,M=(y?1:-1)*t.geo.L*.47,v=A*h*.36,w=i.y+t.geo.H*(y?.47:.58),S=y?Math.pow(Math.max(x,0),2.5)*m*b:Math.max(-x,0)*(m*.1+(i.br>.06?.6:0))*(m?1:.55);(g||p>420)&&(S=0);let T=i.x+o*M+c*v,I=i.z+c*M-o*v;y?s.flare(e*4+_,T,w,I,3.4*S,3.2*S,2.8*S,1.3):s.flare(e*4+_,T,w,I,4.2*S,.16*S,.08*S,.95)}}record(t){if(this.recT+=t,this.recT<.05)return;if(this.recT-=.05,this.rec.length>20*420){if(!this.world.free)return;this.rec.shift()}let e=Cr.F,i=this.cars.length,n=new Float32Array(i*e.length);this.cars.forEach((s,a)=>e.forEach((o,c)=>n[a*e.length+c]=s.s[o])),this.rec.push(n)}replay(){this.rec?.length&&(this.wasRes=this.state,this.state="replay",this.rp={t:0,sp:1,play:!0,cam:0,foc:0,cut:0,sub:"tv"},this.ui.show("rp"),this.ui.hud(0),this.ui.msg("",0),this.gfx.cut=!0,this.ui.rpSync())}endReplay(){this.stopVideo(),this.cock.g.visible=!1,this.me.vis.bodyMesh.visible=!0,document.body.classList.remove("incar");for(let t of this.cars)t.snd?.set(800,0,0);this.snd.tick(0,0,0,.2),this.state="result",this.ui.results(this.res)}replayTick(t){let e=this.rp,i=this.rec.length,n=Cr.F,s=e.play?t*e.sp:0;e.t+=s;let a=(i-2)*.05;e.t>=a&&(e.t=0,this.gfx.cut=!0,this.vid&&this.stopVideo());let o=Math.min(i-2,Math.floor(e.t/.05)),c=fi(e.t/.05-o,0,1),l=this.rec[o],h=this.rec[o+1];this.cars.forEach((f,p)=>{let x=p*n.length;n.forEach((m,g)=>{let b=l[x+g],_=h[x+g];if(m=="h"){let y=_-b;y=Math.atan2(Math.sin(y),Math.cos(y)),f.s.h=b+y*c}else m=="ge"?f.s.ge=_:f.s[m]=b+(_-b)*c}),(f.s.x-l[x])**2>900&&(f.s.x=l[x]),this.apply(f,f.s,s),s&&this.effects(f,p,f.s,s)});let u=this.cars[e.foc],d=pu[e.cam];if(d=="director"){if(e.cut-=t,e.cut<=0){let f=["tv","drone","side","tv","heli","wheel","tv","front","orbit"];e.di=((e.di??-1)+1)%f.length,e.sub=f[e.di],e.cut=4.2+e.di*7%5*.55,this.cp=null,this.gfx.cut=!0}d=e.sub}this.camera(t,u.s,d,u),this.audio(t,u),this.ui.rpTime(e.t,a),this.rpCut&&(this.gfx.cut=!0,this.rpCut=0)}startVideo(){try{let t=this.gfx.canvas,e=t.captureStream(30);if(this.snd.c){let a=this.snd.vd||=this.snd.c.createMediaStreamDestination();this.snd.out.connect(a),a.stream.getAudioTracks().forEach(o=>e.addTrack(o))}let i=["video/mp4;codecs=avc1,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm"].find(a=>MediaRecorder.isTypeSupported(a)),n=this.vid=new MediaRecorder(e,{mimeType:i,videoBitsPerSecond:12e6}),s=[];n.ondataavailable=a=>a.data.size&&s.push(a.data),n.onstop=()=>{let a=new Blob(s,{type:i.split(";")[0]});this.ui.video(new File([a],"meridian-replay."+(i.includes("mp4")?"mp4":"webm"),{type:a.type}))},n.start(1e3),this.ui.rpSync()}catch{this.vid=null,this.ui.toast(this.save.opt.lang=="en"?"Video recording is not supported by this browser.":"Dein Browser unterst\xFCtzt keine Videoaufnahme.")}}stopVideo(){if(this.vid){try{this.vid.stop()}catch{}this.vid=null,this.ui.rpSync?.()}}camera(t,e,i,n=this.me){let s=this.cam,a=this.track,o=Math.sin(e.h),c=Math.cos(e.h),l=he(e.x,e.y,e.z),h=he(o,-Math.sin(e.gp||0),c),u=he(c,0,-o),d=n.geo.L,f=n.geo.H,p=this.gfx.aspect<1;(i!=this.view||n!=this.vf)&&(this.view=i,this.vf=n,this.cp=null,this.gfx.cut=!0);let x=i=="cockpit"&&n.me;this.cock.g.visible=x,this.me.vis.bodyMesh.visible=!x,document.body.classList.toggle("incar",x),i=="cockpit"&&!n.me&&(i="hood");let m=e.sp,g,b,_=58,y=12,A=this.cp;if(this.vt=(this.vt||0)+t,s.up.set(0,1,0),i=="chase"||i=="far"){let S=(i=="far"?8.2:5.35)+Math.min(m*.012,.9),T=i=="far"?2.65:1.62,I=m>3?Math.atan2(e.vx,e.vz):e.h,E=Math.atan2(Math.sin(I-e.h),Math.cos(I-e.h));Math.abs(E)>1.4&&(E=0);let C=e.h+E*.5+(this.back?Math.PI:0);(this.ca===void 0||!A)&&(this.ca=C);let L=Math.atan2(Math.sin(C-this.ca),Math.cos(C-this.ca));if(this.ca+=L*Math.min(1,t*(this.back?40:6.5)),g=l.clone().add(he(-Math.sin(this.ca)*S,T+(e.gp||0)*S*.8,-Math.cos(this.ca)*S)),b=l.clone().add(he(Math.sin(this.ca)*5,.92-(e.gp||0)*4,Math.cos(this.ca)*5)),_=56+Math.min(m*.27,21),p&&(_+=14),y=60,a.free){let B=a.ray(l,g,.35);this.rk=Math.min(B,(this.rk??1)+t*1.6),this.rk<1&&(g.x=ze(l.x,g.x,this.rk),g.z=ze(l.z,g.z,this.rk),g.y+=(1-this.rk)*1.3)}let N=a.proj(g.x,g.z,-1,this._q||={}),z=a.hw+.5;if(Math.abs(N.d)>z&&Math.abs(N.d)<30){let B=Math.abs(N.d)-z,V=Math.sign(N.d);g.x+=N.tz*V*B,g.z-=N.tx*V*B}g.y=Math.max(g.y,N.y+.6)}else if(i=="hood")g=l.clone().addScaledVector(h,d*.12).add(he(0,f+.02+e.hv,0)),b=g.clone().addScaledVector(h,10).add(he(0,-.55,0)),_=66+Math.min(m*.2,14)+(p?12:0),y=1e3;else if(i=="cockpit"){let S=n.vis.body;n.vis.root.updateMatrixWorld(!0),g=this.cock.eye.clone().add(he(-e.r*.5,0,-e.p*.6));let T=this.cock.eye.clone().add(he(fi(e.st*1.2,-.5,.5)*3,-.72,6));S.localToWorld(g),S.localToWorld(T),b=T,_=(p?80:57)+Math.min(m*.08,5),y=1e3,this.cock.w.rotation.z=-e.st*5.2*-1,s.up.copy(he(0,1,0).applyQuaternion(S.getWorldQuaternion(new He)))}else if(i=="side"){let S=a.proj(e.x,e.z,-1,{}).d;(!this.sd||Math.abs(S)>a.hw*.32)&&(this.sd=S>0?-1:1);let T=this.sd,I=Math.max(2.9,Math.min(5.8,a.hw+.2+T*-S));g=l.clone().addScaledVector(u,-I*T).addScaledVector(h,1.2+Math.sin(this.vt*.3)*1.4).add(he(0,1.15,0));let E=a.proj(g.x,g.z,-1,{}),C=a.hw+.35,L=Math.abs(E.d)-C;L>0&&(g.y+=Math.min(L,1)*.5,g.x+=E.tz*Math.sign(E.d)*L,g.z-=E.tx*Math.sign(E.d)*L),b=l.clone().addScaledVector(h,.5).add(he(0,.55,0)),_=p?76:52,y=14}else if(i=="drone"){let S=e.h+Math.PI+Math.sin(this.vt*.23)*.7;g=l.clone().add(he(Math.sin(S)*13,8.5+Math.sin(this.vt*.31)*2,Math.cos(S)*13)),b=l.clone().addScaledVector(h,5),_=p?74:55,y=3.2}else if(i=="heli"){let S=this.vt*.16;g=l.clone().add(he(Math.sin(S)*26,30,Math.cos(S)*26)),b=l.clone().addScaledVector(h,8),_=p?60:38,y=3}else if(i=="orbit"){let S=this.vt*.5;g=l.clone().addScaledVector(h,Math.cos(S)*5.8).addScaledVector(u,Math.sin(S)*Math.min(5,a.hw)).add(he(0,1.1+.5*Math.sin(this.vt*.3),0)),b=l.clone().add(he(0,.6,0)),_=p?70:46,y=40}else if(i=="wheel")g=l.clone().addScaledVector(h,-d*.43).addScaledVector(u,n.geo.W*.5+.62).add(he(0,.55,0)),b=l.clone().addScaledVector(h,d*.9).addScaledVector(u,n.geo.W*.35).add(he(0,.45,0)),_=p?82:66,y=1e3;else if(i=="front")g=l.clone().addScaledVector(h,d*.5+4.4).add(he(0,.85,0)),b=l.clone().add(he(0,.7,0)),_=p?72:48,y=40;else if(a.free){let S=this.tv&&l.distanceTo(this.tv.p);if(!this.tv||!A||this.tv.w!=this.world||S>75||S>9&&a.ray(this.tv.p,l,.2)<1){let I,E=this.rec,C=Ob(this.rp,E);for(let L=56;L>6&&!I;L-=10){let N=E[Math.min(E.length-1,C+L)];if(!N)break;let z=this.cars.indexOf(n)*Cr.F.length,B=N[z+3];for(let V of[this.tvs=-(this.tvs||1),-this.tvs]){let G=he(N[z]+Math.cos(B)*6.5*V,0,N[z+2]-Math.sin(B)*6.5*V);if(a.sd(G.x,G.z,1)>.5&&a.ray(G,l,.2)==1){G.y=a.y(G.x,G.z)+1.5+L%3,I={p:G,w:this.world};break}}}if(!I){let L=l.clone().addScaledVector(u,3.4).addScaledVector(h,12);I={p:he(L.x,a.y(L.x,L.z)+1.6,L.z),w:this.world}}this.tv=I,this.cp=null,this.gfx.cut=!0}g=this.tv.p.clone(),b=l.clone().add(he(0,.6,0));let T=g.distanceTo(l);_=fi(2*Math.atan(3.6/T)*57.3,12,62)*(p?1.5:1),y=1e3}else{let S=a.proj(e.x,e.z,-1,{}),T=(C,L,N,z)=>{let V=a.loop?a.L:0,G=z-N;V&&(G=(G+V*1.5)%V-V/2);for(let j=1;j<8;j++){let nt=a.at(N+G*j/8,0,{}),st=1e9,St=e.x,X=e.z,lt=C-St,ft=L-X,It=fi(((nt.x-St)*lt+(nt.z-X)*ft)/(lt*lt+ft*ft+1),0,1);if(st=Math.hypot(nt.x-St-lt*It,nt.z-X-ft*It),st>a.hw+2.2)return!1}return!0},I=this.tv&&l.distanceTo(this.tv.p);if(!this.tv||!A||this.tv.w!=this.world||I>85||I>12&&!T(this.tv.p.x,this.tv.p.z,S.s,this.tv.s)){let C;for(let L=66;L>12&&!C;L-=9){let N=S.s+L,z=a.w(Math.floor(N/a.ds)),B=this.tvs=-(this.tvs||1),V=a.at(N,B*(a.hw+.15),{});(T(V.x,V.z,S.s,N)||L<24)&&(C={p:he(V.x,V.y+2.1+z%4*.55,V.z),s:N,w:this.world})}this.tv=C,this.cp=null,this.gfx.cut=!0}g=this.tv.p.clone(),b=l.clone().add(he(0,.6,0));let E=g.distanceTo(l);_=fi(2*Math.atan(3.6/E)*57.3,9,58)*(p?1.5:1),y=1e3}if(a.free&&["side","drone","orbit","front","heli","wheel"].includes(i)&&(i=="drone"?8:i=="heli"?30:0)<20){let T=a.ray(l,g,.3);T<1&&(g.x=ze(l.x,g.x,T),g.z=ze(l.z,g.z,T),g.y+=(1-T)*1.6)}if(!this.cp)this.cp=g.clone(),this.look.copy(b),this.cv=he();else{let S=1-Math.exp(-t*y);if(y<100&&i!="chase"&&i!="far"){let T=he(e.vx,0,e.vz).multiplyScalar(t*(this.state=="replay"?this.rp.play?this.rp.sp:0:1));this.cp.add(T),this.look.add(T)}this.cp.lerp(g,S),this.look.lerp(b,1-Math.exp(-t*Math.max(y,9)))}i=="tv"&&this.look.lerp(b,.5),s.position.copy(this.cp);let M=i=="cockpit"||i=="hood"?.35:1,v=(this.shake+Math.max(0,m-45)*45e-5)*M;if(this.shake*=Math.exp(-t*6),i!="tv"&&i!="heli"){let S=this.time*31;s.position.x+=Math.sin(S)*v*.3,s.position.y+=Math.sin(S*1.31+2)*v*.3}this.world.hAt&&!["chase","far","hood","cockpit"].includes(i)&&(s.position.y=Math.max(s.position.y,this.world.hAt(s.position.x,s.position.z)+.5));let w=!["chase","far","cockpit","hood"].includes(i);for(let S of this.cars)S.vis.root.visible=S==n||!w||(S.s.x-s.position.x)**2+(S.s.z-s.position.z)**2>9.6;s.lookAt(this.look),s.fov+=(_-s.fov)*(A&&i!="tv"?Math.min(1,t*5):1)}audio(t,e){let i=this.cam,n=he(1,0,0).applyQuaternion(i.quaternion),s=0,a=this.view=="cockpit";for(let u of this.cars){let d=u.s,f=he(d.x-i.position.x,d.y-i.position.y,d.z-i.position.z),p=f.length(),x=1,m=(d.vx*f.x+d.vz*f.z)/(p||1)-(e.s.vx*f.x+e.s.vz*f.z)/(p||1)*(this.view=="tv"?0:1);x=1/(1+fi(m,-90,90)/343);let g=u==e&&this.view!="tv"?.55:.62*Math.min(1,7/Math.max(p,3))*(p>260?0:1);u.snd&&u.snd.set(d.rp,d.th,g,f.dot(n)/Math.max(p,6)*.8,x,d.bo,a?.55:p>60?.6:1),u==e&&(s=fi(Math.max(d.sl,d.sf)/6,0,1))}let o=this.view=="tv"?e.s.sp*.15:e.s.sp,c=this.track.loop?0:70,l=e.v.p.s??0,h=Math.min(Math.abs(l-c),this.track.loop?this.track.L-Math.abs(l-c):1e9);this.snd.tick(o,s,this.world.C.wet,this.world.city&&!this.world.free?fi(1-h/130,0,1):0)}sim(t){let e=this.save,i=this.me,n=i.v,s=this.in,a=s.update(t);for(let u of a)this.event(u);if(this.state!="race")return;if(this.done)i.ai.update(t,this.cars.map(u=>u.v),.7),this.ft+=t;else{let u=s.thr,d=s.brk;n.gear<0?([u,d]=[d,u],n.u>-.6&&s.thr>.4&&(n.gear=1,n.sh=.1)):n.auto&&s.brk>.5&&s.thr<.1&&n.speed<1.2&&!n.locked&&(n.gear=-1,n.sh=.05),n.thr=u,n.brk=d,n.st=-s.st,n.hb=s.hb,n.useNos=s.nos,e.codes.nitro&&(n.nos=1,n.sp.nitro||(n.sp.nitro=1))}let o=this.cars.map(u=>u.v);for(let u of this.cars)if(u.drv){let d=1;if(u.ft)d=.75;else{let f=u.prog-i.prog;d=1+fi(-f/900,-.05,.045)}u.drv.update(t,o,d),u.ft&&!this.track.loop&&this.track.L-u.v.p.s<80&&(u.v.thr=0,u.v.brk=1)}this.done&&!this.track.loop&&this.track.L-n.p.s<80&&(n.thr=0,n.brk=1);let c=4,l=t/c;for(let u=0;u<c;u++)for(let d of this.cars)d.v.step(l);if(!e.codes.ghost)for(let u=0;u<o.length;u++)for(let d=u+1;d<o.length;d++){let f=Ar(o[u],o[d]);f&&f[0]>.8&&(!u||!d)&&this.bump(f[0],f[1],f[2])}this.T+=t;for(let u of this.cars){let d=u.v,f=this.track.L,p=d.p.s-u.ls;if(this.track.loop&&(p<-f/2&&(p+=f),p>f/2&&(p-=f)),u.prog+=p,u.ls=d.p.s,d.hit>.9&&(u.me&&this.bump(d.hit,d.hx,d.hz,1),d.hit=0),d.scr&&(u.me&&d.speed>8&&Math.random()<.5&&(this.fx.spark(d.sx,d.y,d.sz,d.vx,d.vz,2),this.shake=Math.max(this.shake,.035)),d.scr=0),d.land>2.5&&(u.me&&(this.shake=.25,this.snd.play("crash",{g:.25,r:.7})),d.land=0),this.track.loop){let x=Math.floor(u.prog/f);if(x>u.lap&&x>0){u.lap=x;let m=this.T-u.lt;if(u.lt=this.T,(!u.bl||m<u.bl)&&(u.bl=m),u.me&&!this.done){let g=this.save.best[this.bestKey];this.lastLap=m,this.o.mode!="race"&&(!g||m<g)?(this.save.best[this.bestKey]=m,this.newBest=!0,this.persist(),this.snd.voice("en_5"),this.ui.msg(K("newbest")+" "+ns.ft(m),2.6)):x==this.o.laps-1&&this.o.mode=="race"&&this.o.laps>1?(this.snd.voice("en_1"),this.ui.msg(K("final"),2)):this.ui.msg(ns.ft(m),2)}}}u.prog>=this.goal&&this.o.mode!="free"&&this.o.mode!="train"?this.finish(u):u.me&&!this.track.loop&&u.prog>=this.goal&&!u.ft&&this.o.mode!="race"&&this.finish(u)}this.world.free&&this.roam(t),n.shifted&&(n.shifted>0?n.sp.turbo&&n.boost>.5?this.snd.play("bov",{g:.35,r:1.1}):n.rpm>n.sp.red*.8&&this.snd.play("pops",{g:.22,r:1.2,dur:.3}):this.snd.play("pops",{g:.28,r:.95+Math.random()*.2,dur:.5}),n.shifted=0),this.pt>.8&&n.thr<.2&&n.rpm>n.sp.red*.6&&Math.random()<.5&&this.snd.play(n.sp.turbo?"bov":"pops",{g:.3,r:.9+Math.random()*.3}),this.pt=n.thr;let h=n.vx*n.p.tx+n.vz*n.p.tz;this.ww=h<-4&&n.gear>0&&!this.world.free?(this.ww||0)+t:0,this.done&&this.ft>(this.o.mode=="race"?6.5:4)&&this.results()}bump(t,e,i,n){this.shake=Math.max(this.shake,Math.min(.5,t*.05)),this.snd.play("crash",{g:fi(t/14,.06,.9),r:.85+Math.random()*.4}),t>2&&this.fx.spark(e,this.me.v.y,i,this.me.v.vx,this.me.v.vz,Math.min(18,3+t*1.5)),t>3.5&&(this.clean=!1),t>2&&navigator.vibrate?.(Math.min(90,t*9))}event(t){let e=this.me?.v;if(t=="pause")return this.pause(this.state=="race");if(t=="radio"||t=="next"||t=="prev"){t=="radio"?this.snd.toggle():this.snd.next(t=="next"?1:-1);return}this.state=="race"&&(t=="cam"?(this.camMode=(this.camMode+1)%Bn.length,this.ui.camName(Bn[this.camMode])):t=="up"&&!e.auto?e.gear==-1?e.gear=1:e.shift(1):t=="down"&&!e.auto?e.gear==1&&e.speed<2?e.gear=-1:e.shift(-1):t=="reset"&&this.world.free?(this.world.setSpawn(e.x,e.z,e.h),e.place(0,0),this.gfx.cut=!0,this.cp=null):t=="horn"?this.snd.horn(0,.3):t=="car"?(this.pause(1),this.ui.pmCars()):t=="reset"&&e.place(e.p.s,fi(e.p.d,-this.track.hw+1.5,this.track.hw-1.5)))}frame(t){requestAnimationFrame(i=>this.frame(i));let e=Math.min(.25,(t-this.last)/1e3);this.last=t,this.gfx.q.min&&!document.hidden&&this.state!="load"&&this.state!="boot"&&this.gfx.adapt(e),this.tick(e)}tick(t){let e=Math.min(t,.05);this.time+=e;let i=this.state,n=this.gfx;if(i=="load"||i=="boot")return i=="boot",void 0;if(i=="garage"){if(this.garCam(e),this.gcar)for(let c of this.gcar.wheels)c.front&&(c.st.rotation.y=.32);n.render(this.gar,this.cam,this.time);return}if(!this.world)return;if(i=="intro"){for(let l of this.cars)l.v.thr=this.it>9.8?l.me?this.in.thr:.4+.4*Math.abs(Math.sin(this.time*4+l.zc*9)):0,l.v.step(1/240),l.v.step(1/240),this.live(l),this.apply(l,l.s,0);this.world.free&&this.world.traffic.step(e,this.me.v);let c=this.in.update(e);for(let l of c)l=="cam"&&(this.camMode=(this.camMode+1)%Bn.length);this.introCam(e),this.cars.forEach((l,h)=>this.effects(l,h,l.s,0)),this.audio(e,this.me)}else if(i=="race"){let c=t;for(;c>1e-4&&this.state=="race";){let h=Math.min(c,.016666666666666666);this.sim(h),c-=h}if(!this.world)return;this.cars.forEach((h,u)=>{this.live(h),this.apply(h,h.s,e),this.effects(h,u,h.s,e)}),this.state=="race"&&this.record(e),this.back=!!this.in.k.KeyB;let l=this.done&&this.ft>1.6?"orbit":Bn[this.camMode];this.camera(e,this.me.s,l),this.audio(e,this.me),this.hud()}else if(i=="replay"){if(this.replayTick(e),this.world?.free&&this.rp.play){let c=this.me.s;this.world.traffic.step(Math.min(.05,e*this.rp.sp),{x:c.x,z:c.z,h:c.h,vx:c.vx,vz:c.vz,speed:c.sp,W:this.me.v.W,Ln:this.me.v.Ln},1)}}else i=="result"&&this.camera(e,this.me.s,"orbit");if(!this.world)return;let s=i=="replay"?this.cars[this.rp.foc]:this.me,a=s.s;if(this.head){let c=Math.sin(a.h),l=Math.cos(a.h),h=s.geo.L;this.head.position.set(a.x+c*h*.46,a.y+.72,a.z+l*h*.46),this.head.target.position.set(a.x+c*30,a.y-.9-Math.sin(a.gp||0)*30,a.z+l*30),this.bl&&(this.bl.position.set(a.x-c*h*.62,a.y+.7,a.z-l*h*.62),this.bl.intensity=2+a.br*26)}this.lu&&(this.lu.v.value=this.me.v.speed),this.cock.g.visible&&(this.ck=(this.ck||0)+e)>.05&&(this.ck=0,this.cluster(a)),this.world.update(i=="pause"?0:e,this.cam),i!="pause"&&this.fx.update(i=="replay"?this.rp.play?e*this.rp.sp:0:e,n.h/(2*Math.tan(this.cam.fov*Math.PI/360)),[a.vx||0,a.vz||0]),this.cock.g.visible&&this.cock.rt&&(this.mr=!this.mr)&&this.cock.mirror(this.gfx.r,this.world,this.me.vis),s.vis.root.updateMatrixWorld(!0),n.carInv.copy(s.vis.root.matrixWorld).invert();let o=this.view=="tv";n.fx.blur=i=="race"||i=="intro"||i=="replay"&&this.rp.play?Math.min(.6,.0085/Math.max(e,.004)):0,this.view=="cockpit"&&(n.fx.blur*=.6),this.cube&&(this.gfx.q.lod==0||(this.fr=!this.fr))&&this.cubeStep(s),n.render(this.world.scene,this.cam,this.time)}cubeStep(t){let e=this.gfx.r,i=this.world.scene,n=this.cube,s=t.s;this.cf%6==0&&(this.cpos=he(s.x,s.y+.95,s.z)),this.cpos||(this.cpos=he(s.x,s.y+.95,s.z)),n.position.copy(this.cpos),n.updateMatrixWorld(!0);let a=this.cars.map(u=>u.vis.root.visible);this.cars.forEach(u=>u.vis.root.visible=!1);let o=this.fx.pts.visible;this.fx.pts.visible=!1;let c=this.world.dome.position.clone();this.world.dome.position.copy(n.position),e.shadowMap.autoUpdate=!1;let l=this.cf%6,h=n.renderTarget;h.texture.generateMipmaps=l==5,e.autoClear=!0,e.setRenderTarget(h,l),e.render(i,n.children[l]),e.setRenderTarget(null),e.shadowMap.autoUpdate=!0,this.world.dome.position.copy(c),this.cars.forEach((u,d)=>u.vis.root.visible=a[d]),this.fx.pts.visible=o,this.cf++,this.cf==6&&(yn.cubeK.value=.85)}cluster(t){let e=this.me.v,i=this.order(),n=this.save.opt.lang=="en",s=this.state=="replay";this.cock.draw({rpm:t.rp,red:e.sp.red,kmh:t.sp*3.6,gear:e.locked?"N":t.ge<0?"R":Math.round(t.ge),thr:t.th,brk:t.br,boost:t.bo,turbo:e.sp.turbo,nos:e.sp.nitro?e.nos:-1,gx:-e.ay/9.81,gy:e.ax/9.81,pos:"P"+(i.indexOf(this.me)+1)+"/"+this.cars.length,lap:this.lapTxt(),time:ns.ft(s?this.rp.t:this.T),best:ns.ft(this.save.best[this.bestKey]),place:K(this.o.w)+" \xB7 "+e.sp.name,l:n?["Position","Lap","Time","Best","Throttle","Brake","Oil"]:["Platz","Runde","Zeit","Bestzeit","Gas","Bremse","\xD6l"]})}lapTxt(){let t=this.track,e=this.o;if(t.free)return(this.save.spots[e.w]||[]).length+"/"+this.world.M.spots.length;if(!t.loop)return Math.round(fi((this.me.prog-70)/(this.goal-70),0,1)*100)+" %";let i=Math.max(1,Math.min(this.me.lap+1,e.mode=="race"||e.mode=="trial"?e.laps:999));return e.mode=="race"||e.mode=="trial"?i+"/"+e.laps:""+i}hud(){if(this.world.free){let o=this.me.v;return this.ui.cityHud({kmh:o.speed*3.6,rpm:o.rpm/o.sp.red,gear:o.gear<0?"R":o.gear,nos:o.sp.nitro?o.nos:-1,street:this.street,spots:this.lapTxt(),next:this.nextSpot})}let t=this.me.v,e=this.order(),i=e.indexOf(this.me)+1,n=e[i-2],s=e[i],a=o=>o?Math.abs(o.prog-this.me.prog)/Math.max(t.speed,12):null;this.ui.hudSet({p:i,n:this.cars.length,lap:this.lapTxt(),T:this.T,lt:this.T-(this.me.lt||0),best:this.save.best[this.bestKey],kmh:t.speed*3.6,rpm:t.rpm/t.sp.red,gear:t.gear<0?"R":t.gear,nos:t.sp.nitro?t.nos:-1,ww:this.ww>1.2,ahead:n&&[n.name,a(n)],behind:s&&[s.name,a(s)]})}};Ui(Cr,"F",["x","y","z","h","st","p","r","hv","gp","br","th","rp","sp","sl","sf","vx","vz","ge","bo","w2"]);var mu=Cr,Ob=(r,t)=>r&&game.state=="replay"?Math.floor(r.t/.05):t.length-60;try{window.game=new mu}catch(r){console.error(r),document.getElementById("ui").innerHTML='<p style="position:absolute;inset:0;display:grid;place-items:center;padding:30px;text-align:center;font-size:20px">Dein Browser kann die 3D-Grafik nicht starten. Bitte aktualisiere ihn oder \xF6ffne das Spiel in Safari oder Chrome.</p>'}export{Bn as CAMS,jf as CITIES,vl as EVENTS,mu as Game,pu as RCAMS,$f as TODS,fu as WORLDS};
