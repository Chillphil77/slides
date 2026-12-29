var Af=Object.defineProperty;var Ef=(s,t,e)=>t in s?Af(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var dr=(s,t,e)=>Ef(s,typeof t!="symbol"?t+"":t,e);var ku=0,Nl=1,Ou=2;var ps=1,Bu=2,Js=3,kn=0,Ve=1,Ce=2,ms=0,Zs=1,gs=2,Ul=3,kl=4,Gi=5;var bs=100,zu=101,Gu=102,Vu=103,Hu=104,yi=200,ii=201,Co=202,Wu=203,jr=204,On=205,qu=206,Xu=207,Ku=208,ju=209,$u=210,Yu=211,Ju=212,Zu=213,Qu=214,Wa=0,qa=1,Xa=2,Bs=3,Ka=4,ja=5,$a=6,Ya=7,Ol=0,td=1,ed=2,Ci=0,Bl=1,zl=2,Gl=3,Vl=4,Hl=5,Wl=6,ql=7;var Xl=300,vn=301,Bn=302,vs=303,$r=304,qi=1e3,li=1001,Ja=1002,Ee=1003,Po=1004;var Kl=1005;var Me=1006,id=1007;var Mi=1008;var fi=1009,jl=1010,$l=1011,Qs=1012,Io=1013,Si=1014,Ke=1015,Ue=1016,Lo=1017,Do=1018,xs=1020,Yl=35902,Jl=35899,Zl=1021,Ql=1022,pi=1023,Xi=1026,Zi=1027,Fo=1028,No=1029,zn=1030,Uo=1031;var ko=1033,Yr=33776,Jr=33777,Zr=33778,Qr=33779,Oo=35840,Bo=35841,zo=35842,Go=35843,Vo=36196,Ho=37492,Wo=37496,qo=37488,Xo=37489,ta=37490,Ko=37491,jo=37808,$o=37809,Yo=37810,Jo=37811,Zo=37812,Qo=37813,tc=37814,ec=37815,ic=37816,nc=37817,sc=37818,rc=37819,ac=37820,oc=37821,cc=36492,lc=36494,hc=36495,uc=36283,dc=36284,ea=36285,fc=36286;var Sr=2300,Za=2301,Va=2302,_l=2303,yl=2400,Ml=2401,Sl=2402;var nd=3200;var pc=0,sd=1,Pi="",Fe="srgb",Bi="srgb-linear",wr="linear",_e="srgb";var Ha=7680;var rd=519,ad=512,od=513,cd=514,th=515,ld=516,hd=517,eh=518,ih=519,nh=35044,xn=35048;var ia="300 es",Ai=2e3,Rn=2001;function Rf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Cf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cf.Float16Array=Float16Array);function Pf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ud(){let s=Tr("canvas");return s.style.display="block",s}var $h={},zs=null;function Ar(...s){let t="THREE."+s.shift();zs?zs("log",t,...s):console.log(t,...s)}function dd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ht(...s){s=dd(s);let t="THREE."+s.shift();if(zs)zs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function qt(...s){s=dd(s);let t="THREE."+s.shift();if(zs)zs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ei(...s){let t=s.join(" ");t in $h||($h[t]=!0,Ht(...s))}function fd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var pd={[Wa]:Wa,[Xa]:$a,[Ka]:Ka,[Bs]:ja,[qa]:qa,[$a]:Xa,[Ya]:Ya,[ja]:Bs},Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xc=Math.PI/180,Er=180/Math.PI;function Gn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[s&255]+ti[s>>8&255]+ti[s>>16&255]+ti[s>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[e&63|128]+ti[e>>8&255]+"-"+ti[e>>16&255]+ti[e>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function ae(s,t,e){return Math.max(t,Math.min(e,s))}function If(s,t){return(s%t+t)%t}function Kc(s,t,e){return(1-e)*s+e*t}function mc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function gc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function gd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var lh=class lh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lh.prototype.isVector2=!0;var gt=lh,ci=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*v;p<0&&(d=-d,f=-f,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let x=Math.acos(p),M=Math.sin(x);g=Math.sin(g*x)/M,o=Math.sin(o*x)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hh=class hh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jc.copy(this).projectOnVector(t),this.sub(jc)}reflect(t){return this.sub(jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hh.prototype.isVector3=!0;var F=hh,jc=new F,Yh=new ci,uh=class uh{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=n[0],p=n[3],g=n[6],x=n[1],M=n[4],_=n[7],A=n[2],y=n[5],b=n[8];return r[0]=a*v+o*x+l*A,r[3]=a*p+o*M+l*y,r[6]=a*g+o*_+l*b,r[1]=c*v+h*x+u*A,r[4]=c*p+h*M+u*y,r[7]=c*g+h*_+u*b,r[2]=d*v+f*x+m*A,r[5]=d*p+f*M+m*y,r[8]=d*g+f*_+m*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($c.makeScale(t,e)),this}rotate(t){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($c.makeRotation(-t)),this}translate(t,e){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uh.prototype.isMatrix3=!0;var Jt=uh,$c=new Jt,Jh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lf(){let s={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(n.r=pn(n.r),n.g=pn(n.g),n.b=pn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(n.r=Os(n.r),n.g=Os(n.g),n.b=Os(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Pi?wr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Bi]:{primaries:t,whitePoint:i,transfer:wr,toXYZ:Jh,fromXYZ:Zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:Jh,fromXYZ:Zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),s}var ue=Lf();function pn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ws,Qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ws===void 0&&(ws=Tr("canvas")),ws.width=t.width,ws.height=t.height;let n=ws.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ws}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=pn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(pn(e[i]/255)*255):e[i]=pn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Df=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Yc(n[a].image)):r.push(Yc(n[a]))}else r=Yc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Yc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Ff=0,Jc=new F,je=class s extends Ki{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=li,n=li,r=Me,a=Mi,o=pi,l=fi,c=s.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Gn(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qi:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qi:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Xl;je.DEFAULT_ANISOTROPY=1;var dh=class dh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,A=(g+1)/2,y=(h+d)/4,b=(u+v)/4,S=(m+p)/4;return M>_&&M>A?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=y/i,r=b/i):_>A?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=y/n,r=S/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=b/r,n=S/r),this.set(i,n,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dh.prototype.isVector4=!0;var le=dh,to=class extends Ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends to{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},is=class extends je{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eo=class extends je{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ro=class Ro{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,m,v,p)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,m,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ro().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d+v*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nf,t,Uf)}lookAt(t,e,i){let n=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),wn.crossVectors(i,gi),wn.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),wn.crossVectors(i,gi)),wn.normalize(),ha.crossVectors(gi,wn),n[0]=wn.x,n[4]=ha.x,n[8]=gi.x,n[1]=wn.y,n[5]=ha.y,n[9]=gi.y,n[2]=wn.z,n[6]=ha.z,n[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],x=i[3],M=i[7],_=i[11],A=i[15],y=n[0],b=n[4],S=n[8],E=n[12],w=n[1],C=n[5],L=n[9],P=n[13],D=n[2],U=n[6],z=n[10],B=n[14],X=n[3],G=n[7],K=n[11],rt=n[15];return r[0]=a*y+o*w+l*D+c*X,r[4]=a*b+o*C+l*U+c*G,r[8]=a*S+o*L+l*z+c*K,r[12]=a*E+o*P+l*B+c*rt,r[1]=h*y+u*w+d*D+f*X,r[5]=h*b+u*C+d*U+f*G,r[9]=h*S+u*L+d*z+f*K,r[13]=h*E+u*P+d*B+f*rt,r[2]=m*y+v*w+p*D+g*X,r[6]=m*b+v*C+p*U+g*G,r[10]=m*S+v*L+p*z+g*K,r[14]=m*E+v*P+p*B+g*rt,r[3]=x*y+M*w+_*D+A*X,r[7]=x*b+M*C+_*U+A*G,r[11]=x*S+M*L+_*z+A*K,r[15]=x*E+M*P+_*B+A*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],p=t[11],g=t[15],x=l*f-c*d,M=o*f-c*u,_=o*d-l*u,A=a*f-c*h,y=a*d-l*h,b=a*u-o*h;return e*(v*x-p*M+g*_)-i*(m*x-p*A+g*y)+n*(m*M-v*A+g*b)-r*(m*_-v*y+p*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],p=t[14],g=t[15],x=e*o-i*a,M=e*l-n*a,_=e*c-r*a,A=i*l-n*o,y=i*c-r*o,b=n*c-r*l,S=h*v-u*m,E=h*p-d*m,w=h*g-f*m,C=u*p-d*v,L=u*g-f*v,P=d*g-f*p,D=x*P-M*L+_*C+A*w-y*E+b*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(o*P-l*L+c*C)*U,t[1]=(n*L-i*P-r*C)*U,t[2]=(v*b-p*y+g*A)*U,t[3]=(d*y-u*b-f*A)*U,t[4]=(l*w-a*P-c*E)*U,t[5]=(e*P-n*w+r*E)*U,t[6]=(p*_-m*b-g*M)*U,t[7]=(h*b-d*_+f*M)*U,t[8]=(a*L-o*w+c*S)*U,t[9]=(i*w-e*L-r*S)*U,t[10]=(m*y-v*_+g*x)*U,t[11]=(u*_-h*y-f*x)*U,t[12]=(o*E-a*C-l*S)*U,t[13]=(e*C-i*E+n*S)*U,t[14]=(v*M-m*A-p*x)*U,t[15]=(h*A-u*M+d*x)*U,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,v=a*h,p=a*u,g=o*u,x=l*c,M=l*h,_=l*u,A=i.x,y=i.y,b=i.z;return n[0]=(1-(v+g))*A,n[1]=(f+_)*A,n[2]=(m-M)*A,n[3]=0,n[4]=(f-_)*y,n[5]=(1-(d+g))*y,n[6]=(p+x)*y,n[7]=0,n[8]=(m+M)*b,n[9]=(p-x)*b,n[10]=(1-(d+v))*b,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ts.set(n[0],n[1],n[2]).length(),o=Ts.set(n[4],n[5],n[6]).length(),l=Ts.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Fi.copy(this);let c=1/a,h=1/o,u=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,e.setFromRotationMatrix(Fi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ai,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Ai)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Rn)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ai,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Ai)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Rn)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ro.prototype.isMatrix4=!0;var ee=Ro,Ts=new F,Fi=new ee,Nf=new F(0,0,0),Uf=new F(1,1,1),wn=new F,ha=new F,gi=new F,Qh=new ee,tu=new ci,mn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kf=0,eu=new F,As=new ci,on=new ee,ua=new F,fr=new F,Of=new F,Bf=new ci,iu=new F(1,0,0),nu=new F(0,1,0),su=new F(0,0,1),ru={type:"added"},zf={type:"removed"},Es={type:"childadded",child:null},Zc={type:"childremoved",child:null},Qc=!0,tl=!0,Ye=class s extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new mn,i=new ci,n=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ee},normalMatrix:{value:new Jt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Qc,this.matrixWorldAutoUpdate=tl,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(nu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(nu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ua.copy(t):ua.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(fr,ua,this.up):on.lookAt(ua,fr,this.up),this.quaternion.setFromRotationMatrix(on),n&&(on.extractRotation(n.matrixWorld),As.setFromRotationMatrix(on),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),Es.child=t,this.dispatchEvent(Es),Es.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zf),Zc.child=t,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),on.multiply(t.parent.matrixWorld)),t.applyMatrix4(on),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tl=t}};Ye.DEFAULT_UP=new F(0,1,0);var Ne=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gf={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Yn={h:0,s:0,l:0};function el(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ue.workingColorSpace){if(t=If(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=el(a,r,t+1/3),this.g=el(a,r,t),this.b=el(a,r,t-1/3)}return ue.colorSpaceToWorking(this,n),this}setStyle(t,e=Fe){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let i=bd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pn(t.r),this.g=pn(t.g),this.b=pn(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ue.workingToColorSpace(ei.copy(this),t),Math.round(ae(ei.r*255,0,255))*65536+Math.round(ae(ei.g*255,0,255))*256+Math.round(ae(ei.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(ei.copy(this),e);let i=ei.r,n=ei.g,r=ei.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(ei.copy(this),e),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=Fe){ue.workingToColorSpace(ei.copy(this),t);let e=ei.r,i=ei.g,n=ei.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Yn),Ni.s===0&&(Ni.h=Yn.h),Yn.s===0&&(Yn.h=Ni.h);let i=Kc(Ni.h,Yn.h,e),n=Kc(Ni.s,Yn.s,e),r=Kc(Ni.l,Yn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new Ft;Ft.NAMES=bd;var Cr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ji=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new F,cn=new F,il=new F,ln=new F,Rs=new F,Cs=new F,au=new F,nl=new F,sl=new F,rl=new F,al=new le,ol=new le,cl=new le,Pr=class s{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ui.subVectors(t,e),n.cross(Ui);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ui.subVectors(n,e),cn.subVectors(i,e),il.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(cn),l=Ui.dot(il),c=cn.dot(cn),h=cn.dot(il),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ln)===null?!1:ln.x>=0&&ln.y>=0&&ln.x+ln.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ln.x),l.addScaledVector(a,ln.y),l.addScaledVector(o,ln.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return al.setScalar(0),ol.setScalar(0),cl.setScalar(0),al.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,i),cl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(al,r.x),a.addScaledVector(ol,r.y),a.addScaledVector(cl,r.z),a}static isFrontFacing(t,e,i,n){return Ui.subVectors(i,e),cn.subVectors(t,e),Ui.cross(cn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),Ui.cross(cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Rs.subVectors(n,i),Cs.subVectors(r,i),nl.subVectors(t,i);let l=Rs.dot(nl),c=Cs.dot(nl);if(l<=0&&c<=0)return e.copy(i);sl.subVectors(t,n);let h=Rs.dot(sl),u=Cs.dot(sl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Rs,a);rl.subVectors(t,r);let f=Rs.dot(rl),m=Cs.dot(rl);if(m>=0&&f<=m)return e.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Cs,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return au.subVectors(r,n),o=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(au,o);let g=1/(p+v+d);return a=v*g,o=d*g,e.copy(i).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ki):ki.fromBufferAttribute(r,a),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),da.copy(i.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(pr),fa.subVectors(this.max,pr),Ps.subVectors(t.a,pr),Is.subVectors(t.b,pr),Ls.subVectors(t.c,pr),!ll(Vf,Ps,Is,Ls,fa)))return!1;Tn.subVectors(Is,Ps),An.subVectors(Ls,Is),Jn.subVectors(Ps,Ls);let e=[0,-Tn.z,Tn.y,0,-An.z,An.y,0,-Jn.z,Jn.y,Tn.z,0,-Tn.x,An.z,0,-An.x,Jn.z,0,-Jn.x,-Tn.y,Tn.x,0,-An.y,An.x,0,-Jn.y,Jn.x,0];return ll(e,Ps,Is,Ls,fa)?(pa.crossVectors(Tn,An),e=[pa.x,pa.y,pa.z],ll(e,Ps,Is,Ls,fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hn=[new F,new F,new F,new F,new F,new F,new F,new F],ki=new F,da=new hi,Ps=new F,Is=new F,Ls=new F,Tn=new F,An=new F,Jn=new F,pr=new F,fa=new F,pa=new F,Zn=new F,Vf=[1,0,0,0,1,0,0,0,1];function ll(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Zn.fromArray(s,r);let o=n.x*Math.abs(Zn.x)+n.y*Math.abs(Zn.y)+n.z*Math.abs(Zn.z),l=t.dot(Zn),c=e.dot(Zn),h=i.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oe=new F,ma=new gt,Hf=0,xe=class extends Ki{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nh,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gd(t,this.array)}};var Hs=class extends xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ws=class extends xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yt=class extends xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Wf=new hi,mr=new F,hl=new F,ui=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Wf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(mr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(hl)),this.expandByPoint(mr.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qf=0,Ti=new ee,ul=new Ye,Ds=new F,bi=new hi,gr=new hi,Hi=new F,ga=new F,ba=new F,oe=class s extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rf(t)?Ws:Hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(ga.addVectors(this.boundingBox.min,bi.min),ba.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(ga),this.boundingBox.expandByPoint(ba)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(ga.addVectors(bi.min,gr.min),ba.addVectors(bi.max,gr.max),bi.expandByPoint(ga),bi.expandByPoint(ba)):(bi.expandByPoint(gr.min),bi.expandByPoint(gr.max))}bi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Hi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Hi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Hi.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),Hi.add(Ds)),n=Math.max(n,i.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new F,l[E]=new F;let h=new F,u=new F,d=new F,f=new gt,m=new gt,v=new gt,p=new F,g=new F;function x(E,w,C){c[E]=c[w]=c[C]=1,h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,w),v.fromBufferAttribute(r,C),u.sub(h),d.sub(h),m.sub(f),v.sub(f);let L=1/(m.x*v.y-v.x*m.y);isFinite(L)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(L),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(L),o[E].add(p),o[w].add(p),o[C].add(p),l[E].add(g),l[w].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,w=M.length;E<w;++E){let C=M[E],L=C.start,P=C.count;for(let D=L,U=Math.min(t.count,L+P);D<U;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new F,A=new F,y=new F,b=new F;function S(E){y.fromBufferAttribute(n,E),b.copy(y);let w=o[E];_.copy(w),_.sub(y.multiplyScalar(y.dot(w))).normalize(),_.lengthSq()===0&&(Math.abs(b.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(b,_).normalize()),A.crossVectors(b,w);let L=A.dot(l[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,L)}for(let E=0,w=i.count;E<w;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Hi.fromBufferAttribute(t,e),Hi.normalize(),t.setXYZ(e,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new xe(d,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ou(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Gn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var oi=new F,vi=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?gc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ar("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ar("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):md(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gd(t,this.data.array)}},dl=new F,Xf=new F,Kf=new Jt,Oi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=dl.subVectors(i,e).cross(Xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(dl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Kf.getNormalMatrix(t),n=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jf=0,$i=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=Zs,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jr,this.blendDst=On,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var un=new F,fl=new F,va=new F,xa=new F,qs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){fl.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),xa.copy(this.origin).sub(fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(va),o=xa.dot(this.direction),l=-xa.dot(va),c=xa.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(fl).addScaledVector(va,d),f}intersectSphere(t,e){if(t.radius<0)return null;un.subVectors(t.center,this.origin);let i=un.dot(this.direction),n=un.dot(un)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,v=e.y-a.y,p=e.z-a.z,g=i.x-a.x,x=i.y-a.y,M=i.z-a.z,_=Math.abs(l),A=Math.abs(c),y=Math.abs(h),b,S,E,w,C,L,P,D,U,z,B,X;if(_>=A&&_>=y?(E=l,L=u,U=m,X=g,l>=0?(b=c,S=h,w=d,C=f,P=v,D=p,z=x,B=M):(b=h,S=c,w=f,C=d,P=p,D=v,z=M,B=x)):A>=y?(E=c,L=d,U=v,X=x,c>=0?(b=h,S=l,w=f,C=u,P=p,D=m,z=M,B=g):(b=l,S=h,w=u,C=f,P=m,D=p,z=g,B=M)):(E=h,L=f,U=p,X=M,h>=0?(b=l,S=c,w=u,C=d,P=m,D=v,z=g,B=x):(b=c,S=l,w=d,C=u,P=v,D=m,z=x,B=g)),E===0)return null;let G=b/E,K=S/E,rt=1/E,lt=w-G*L,st=C-K*L,H=P-G*U,it=D-K*U,ht=z-G*X,Et=B-K*X,ut=ht*it-Et*H,Dt=lt*Et-st*ht,de=H*st-it*lt;if(n){if(ut<0||Dt<0||de<0)return null}else if((ut<0||Dt<0||de<0)&&(ut>0||Dt>0||de>0))return null;let Gt=ut+Dt+de;if(Gt===0)return null;let Qt=rt*(ut*L+Dt*U+de*X);return(Gt>0?Qt<0:Qt>0)?null:this.at(Qt/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cu=new ee,Qn=new qs,_a=new ui,lu=new F,ya=new F,Ma=new F,Sa=new F,hu=new F,uu=new F,du=new F,wa=new gt,Ta=new gt,Aa=new gt,pl=new le,Ea=new le,fu=new F,Ra=new F,Nt=class extends Ye{constructor(t=new oe,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ea.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(pl.fromBufferAttribute(a[c],e),o?Ea.addScaledVector(pl,u):Ea.addScaledVector(pl.sub(i),u))}i.add(Ea)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(r),Qn.copy(t.ray).recast(t.near),!(_a.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(_a,lu)===null||Qn.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),Qn.copy(t.ray).applyMatrix4(cu),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,A=M;_<A;_+=3){let y=o.getX(_),b=o.getX(_+1),S=o.getX(_+2);n=Ca(this,g,t,i,c,h,u,y,b,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let x=o.getX(p),M=o.getX(p+1),_=o.getX(p+2);n=Ca(this,a,t,i,c,h,u,x,M,_),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,A=M;_<A;_+=3){let y=_,b=_+1,S=_+2;n=Ca(this,g,t,i,c,h,u,y,b,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let x=p,M=p+1,_=p+2;n=Ca(this,a,t,i,c,h,u,x,M,_),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function $f(s,t,e,i,n,r,a,o){let l;if(t.side===Ve?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===kn,o),l===null)return null;Ra.copy(o),Ra.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ra);return c<e.near||c>e.far?null:{distance:c,point:Ra.clone(),object:s}}function Ca(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,ya),s.getVertexAttribute("position",l,Ma),s.getVertexAttribute("position",c,Sa);let h=$f(s,t,e,i,ya,Ma,Sa,fu);if(h){let u=new F;Pr.getBarycoord(fu,ya,Ma,Sa,u),n&&(s.getVertexAttribute("uv",o,wa),s.getVertexAttribute("uv",l,Ta),s.getVertexAttribute("uv",c,Aa),h.uv=new gt().addScaledVector(wa,u.x).addScaledVector(Ta,u.y).addScaledVector(Aa,u.z)),r&&(s.getVertexAttribute("uv1",o,wa),s.getVertexAttribute("uv1",l,Ta),s.getVertexAttribute("uv1",c,Aa),h.uv1=new gt().addScaledVector(wa,u.x).addScaledVector(Ta,u.y).addScaledVector(Aa,u.z)),a&&(s.getVertexAttribute("normal",o,hu),s.getVertexAttribute("normal",l,uu),s.getVertexAttribute("normal",c,du),h.normal=new F().addScaledVector(hu,u.x).addScaledVector(uu,u.y).addScaledVector(du,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Pr.getNormal(ya,Ma,Sa,d.normal),h.face=d,h.barycoord=u}return h}var gn=class extends je{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Ee,h=Ee,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class extends xe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new ee,pu=new ee,Pa=[],mu=new hi,Yf=new ee,br=new Nt,vr=new ui,bn=class extends Nt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Yf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),mu.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),vr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(i),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Fs),pu.multiplyMatrices(i,Fs),br.matrixWorld=pu,br.raycast(t,Pa);for(let a=0,o=Pa.length;a<o;a++){let l=Pa[a];l.instanceId=r,l.object=this,e.push(l)}Pa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new gn(new Float32Array(n*this.count),n,this.count,Fo,Ke));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ts=new ui,Jf=new gt(.5,.5),Ia=new F,Yi=class{constructor(t=new Oi,e=new Oi,i=new Oi,n=new Oi,r=new Oi,a=new Oi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],x=r[12],M=r[13],_=r[14],A=r[15];if(n[0].setComponents(c-a,f-h,g-m,A-x).normalize(),n[1].setComponents(c+a,f+h,g+m,A+x).normalize(),n[2].setComponents(c+o,f+u,g+v,A+M).normalize(),n[3].setComponents(c-o,f-u,g-v,A-M).normalize(),i)n[4].setComponents(l,d,p,_).normalize(),n[5].setComponents(c-l,f-d,g-p,A-_).normalize();else if(n[4].setComponents(c-l,f-d,g-p,A-_).normalize(),e===Ai)n[5].setComponents(c+l,f+d,g+p,A+_).normalize();else if(e===Rn)n[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=Jf.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ia.x=n.normal.x>0?t.max.x:t.min.x,Ia.y=n.normal.y>0?t.max.y:t.min.y,Ia.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gu=new ee,io=class s{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Yi),i[n].setFromProjectionMatrix(gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Yi),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var no=class extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},so=new F,ro=new F,bu=new ee,xr=new qs,La=new ui,ml=new F,vu=new F,ao=class extends Ye{constructor(t=new oe,e=new no){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)so.fromBufferAttribute(e,n-1),ro.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=so.distanceTo(ro);t.setAttribute("lineDistance",new Yt(i,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(n),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;bu.copy(n).invert(),xr.copy(t.ray).applyMatrix4(bu);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,p=m-1;v<p;v+=c){let g=h.getX(v),x=h.getX(v+1),M=Da(this,t,xr,l,g,x,v);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(m-1),p=h.getX(f),g=Da(this,t,xr,l,v,p,m-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,p=m-1;v<p;v+=c){let g=Da(this,t,xr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=Da(this,t,xr,l,m-1,f,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Da(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(so.fromBufferAttribute(o,n),ro.fromBufferAttribute(o,r),e.distanceSqToSegment(so,ro,ml,vu)>i)return;ml.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ml);if(!(c<t.near||c>t.far))return{distance:c,point:vu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var xu=new F,_u=new F,Ir=class extends ao{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)xu.fromBufferAttribute(e,n),_u.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+xu.distanceTo(_u);t.setAttribute("lineDistance",new Yt(i,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oo=class extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yu=new ee,wl=new qs,Fa=new ui,Na=new F,Pn=class extends Ye{constructor(t=new oe,e=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(n),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;yu.copy(n).invert(),wl.copy(t.ray).applyMatrix4(yu);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,v=f;m<v;m++){let p=c.getX(m);Na.fromBufferAttribute(u,p),Mu(Na,p,l,n,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)Na.fromBufferAttribute(u,m),Mu(Na,m,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mu(s,t,e,i,n,r,a){let o=wl.distanceSqToPoint(s);if(o<e){let l=new F;wl.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ns=class extends je{constructor(t=[],e=vn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},In=class extends je{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends je{constructor(t,e,i=Si,n,r,a,o=Ee,l=Ee,c,h=Xi,u=1){if(h!==Xi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Lr=class extends zi{constructor(t,e=Si,i=vn,n,r,a=Ee,o=Ee,l,c=Xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Dr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},De=class s extends oe{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function m(v,p,g,x,M,_,A,y,b,S,E){let w=_/b,C=A/S,L=_/2,P=A/2,D=y/2,U=b+1,z=S+1,B=0,X=0,G=new F;for(let K=0;K<z;K++){let rt=K*C-P;for(let lt=0;lt<U;lt++){let st=lt*w-L;G[v]=st*x,G[p]=rt*M,G[g]=D,c.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[g]=y>0?1:-1,h.push(G.x,G.y,G.z),u.push(lt/b),u.push(1-K/S),B+=1}}for(let K=0;K<S;K++)for(let rt=0;rt<b;rt++){let lt=d+rt+U*K,st=d+rt+U*(K+1),H=d+(rt+1)+U*(K+1),it=d+(rt+1)+U*K;l.push(lt,st,it),l.push(st,H,it),X+=6}o.addGroup(f,X,E),f+=X,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ss=class s extends oe{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,m=i*2+r,v=n+1,p=new F,g=new F;for(let x=0;x<=m;x++){let M=0,_=0,A=0,y=0;if(x<=i){let E=x/i,w=E*Math.PI/2;_=-h-t*Math.cos(w),A=t*Math.sin(w),y=-t*Math.cos(w),M=E*u}else if(x<=i+r){let E=(x-i)/r;_=-h+E*e,A=t,y=0,M=u+E*d}else{let E=(x-i-r)/i,w=E*Math.PI/2;_=h+t*Math.sin(w),A=t*Math.cos(w),y=t*Math.sin(w),M=u+d+E*u}let b=Math.max(0,Math.min(1,M/f)),S=0;x===0?S=-.5/n:x===m&&(S=.5/n);for(let E=0;E<=n;E++){let w=E/n,C=w*Math.PI*2,L=Math.sin(C),P=Math.cos(C);g.x=-A*P,g.y=_,g.z=A*L,o.push(g.x,g.y,g.z),p.set(-A*P,y,A*L),p.normalize(),l.push(p.x,p.y,p.z),c.push(w+S,b)}if(x>0){let E=(x-1)*v;for(let w=0;w<n;w++){let C=E+w,L=E+w+1,P=x*v+w,D=x*v+w+1;a.push(C,L,P),a.push(L,D,P)}}}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ji=class s extends oe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ri=class s extends oe{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],p=i/2,g=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function x(){let _=new F,A=new F,y=0,b=(e-t)/i;for(let S=0;S<=r;S++){let E=[],w=S/r,C=w*(e-t)+t;for(let L=0;L<=n;L++){let P=L/n,D=P*l+o,U=Math.sin(D),z=Math.cos(D);A.x=C*U,A.y=-w*i+p,A.z=C*z,u.push(A.x,A.y,A.z),_.set(U,b,z).normalize(),d.push(_.x,_.y,_.z),f.push(P,1-w),E.push(m++)}v.push(E)}for(let S=0;S<n;S++)for(let E=0;E<r;E++){let w=v[E][S],C=v[E+1][S],L=v[E+1][S+1],P=v[E][S+1];(t>0||E!==0)&&(h.push(w,C,P),y+=3),(e>0||E!==r-1)&&(h.push(C,L,P),y+=3)}c.addGroup(g,y,0),g+=y}function M(_){let A=m,y=new gt,b=new F,S=0,E=_===!0?t:e,w=_===!0?1:-1;for(let L=1;L<=n;L++)u.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),m++;let C=m;for(let L=0;L<=n;L++){let D=L/n*l+o,U=Math.cos(D),z=Math.sin(D);b.x=E*z,b.y=p*w,b.z=E*U,u.push(b.x,b.y,b.z),d.push(0,w,0),y.x=U*.5+.5,y.y=z*.5*w+.5,f.push(y.x,y.y),m++}for(let L=0;L<n;L++){let P=A+L,D=C+L;_===!0?h.push(D,D+1,P):h.push(D+1,D,P),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new gt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,n=[],r=[],a=[],o=new F,l=new ee;for(let f=0;f<=t;f++){let m=f/t;n[f]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ae(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends xi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},co=class extends Xs{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Su=new F,wu=new F,gl=new sh,bl=new sh,vl=new sh,lo=class extends xi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new F){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(wu.subVectors(n[0],n[1]).add(n[0]),c=wu);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Su.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Su),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),gl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,p),bl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,p),vl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),bl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),vl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(gl.calc(l),bl.calc(l),vl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new F().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tu(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Zf(s,t){let e=1-s;return e*e*t}function Qf(s,t){return 2*(1-s)*s*t}function tp(s,t){return s*s*t}function yr(s,t,e,i){return Zf(s,t)+Qf(s,e)+tp(s,i)}function ep(s,t){let e=1-s;return e*e*e*t}function ip(s,t){let e=1-s;return 3*e*e*s*t}function np(s,t){return 3*(1-s)*s*s*t}function sp(s,t){return s*s*s*t}function Mr(s,t,e,i,n){return ep(s,t)+ip(s,e)+np(s,i)+sp(s,n)}var Fr=class extends xi{constructor(t=new gt,e=new gt,i=new gt,n=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new gt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Mr(t,n.x,r.x,a.x,o.x),Mr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends xi{constructor(t=new F,e=new F,i=new F,n=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new F){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Mr(t,n.x,r.x,a.x,o.x),Mr(t,n.y,r.y,a.y,o.y),Mr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nr=class extends xi{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends xi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends xi{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(yr(t,n.x,r.x,a.x),yr(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends xi{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(yr(t,n.x,r.x,a.x),yr(t,n.y,r.y,a.y),yr(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Tu(o,l.x,c.x,h.x,u.x),Tu(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new gt().fromArray(n))}return this}},Tl=Object.freeze({__proto__:null,ArcCurve:co,CatmullRomCurve3:lo,CubicBezierCurve:Fr,CubicBezierCurve3:ho,EllipseCurve:Xs,LineCurve:Nr,LineCurve3:uo,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:fo,SplineCurve:kr}),po=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Tl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Or=class extends po{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Nr(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Ur(this.currentPoint.clone(),new gt(t,e),new gt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Fr(this.currentPoint.clone(),new gt(t,e),new gt(i,n),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new kr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Xs(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ks=class extends Or{constructor(t){super(t),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Or().fromJSON(n))}return this}};function rp(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=vd(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=hp(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<n;d+=e){let f=s[d],m=s[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Br(r,a,e,o,l,c,0),a}function vd(s,t,e,i,n){let r;if(n===yp(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Au(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Au(a/i|0,s[a],s[a+1],r);return r&&js(r,r.next)&&(Gr(r),r=r.next),r}function rs(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(js(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Br(s,t,e,i,n,r,a){if(!s)return;!a&&r&&mp(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?op(s,i,n,r):ap(s)){t.push(l.i,s.i,c.i),Gr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=cp(rs(s),t),Br(s,t,e,i,n,r,2)):a===2&&lp(s,t,e,i,n,r):Br(rs(s),t,e,i,n,r,1);break}}}function ap(s){let t=s.prev,e=s,i=s.next;if(Ie(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&_r(n,o,r,l,a,c,m.x,m.y)&&Ie(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function op(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Ie(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),v=Math.max(o,l,c),p=Math.max(h,u,d),g=Al(f,m,t,e,i),x=Al(v,p,t,e,i),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==n&&M!==a&&_r(o,h,l,u,c,d,M.x,M.y)&&Ie(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=v&&_.y>=m&&_.y<=p&&_!==n&&_!==a&&_r(o,h,l,u,c,d,_.x,_.y)&&Ie(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==n&&M!==a&&_r(o,h,l,u,c,d,M.x,M.y)&&Ie(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=p&&_!==n&&_!==a&&_r(o,h,l,u,c,d,_.x,_.y)&&Ie(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function cp(s,t){let e=s;do{let i=e.prev,n=e.next.next;!js(i,n)&&_d(i,e,e.next,n)&&zr(i,n)&&zr(n,i)&&(t.push(i.i,e.i,n.i),Gr(e),Gr(e.next),e=s=n),e=e.next}while(e!==s);return rs(e)}function lp(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vp(a,o)){let l=yd(a,o);a=rs(a,a.next),l=rs(l,l.next),Br(a,t,e,i,n,r,0),Br(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function hp(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=vd(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(bp(c))}n.sort(up);for(let r=0;r<n.length;r++)e=dp(n[r],e);return e}function up(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function dp(s,t){let e=fp(s,t);if(!e)return t;let i=yd(e,s);return rs(i,i.next),rs(e,e.next)}function fp(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(js(s,e))return e;do{if(js(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&xd(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);zr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&pp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function pp(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function mp(s,t,e,i){let n=s;do n.z===0&&(n.z=Al(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,gp(n)}function gp(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Al(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function bp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function xd(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function _r(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&xd(s,t,e,i,n,r,a,o)}function vp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!xp(s,t)&&(zr(s,t)&&zr(t,s)&&_p(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||js(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function js(s,t){return s.x===t.x&&s.y===t.y}function _d(s,t,e,i){let n=ka(Ie(s,t,e)),r=ka(Ie(s,t,i)),a=ka(Ie(e,i,s)),o=ka(Ie(e,i,t));return!!(n!==r&&a!==o||n===0&&Ua(s,e,t)||r===0&&Ua(s,i,t)||a===0&&Ua(e,s,i)||o===0&&Ua(e,t,i))}function Ua(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ka(s){return s>0?1:s<0?-1:0}function xp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&_d(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function zr(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function _p(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function yd(s,t){let e=El(s.i,s.x,s.y),i=El(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Au(s,t,e,i){let n=El(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Gr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function El(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yp(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Rl=class{static triangulate(t,e,i=2){return rp(t,e,i)}},es=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Eu(t),Ru(i,t);let a=t.length;e.forEach(Eu);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Ru(i,e[l]);let o=Rl.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Eu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ru(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Vr=class s extends oe{constructor(t=new Ks([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Yt(n,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Mp,M,_=!1,A,y,b,S;if(g){M=g.getSpacedPoints(h),_=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,Q),y=new F,b=new F,S=new F}d||(p=0,f=0,m=0,v=0);let E=o.extractPoints(c),w=E.shape,C=E.holes;!es.isClockWise(w)&&(w=w.reverse());for(let Q=0,dt=C.length;Q<dt;Q++){let et=C[Q];es.isClockWise(et)&&(C[Q]=et.reverse())}function P(Q){let et=10000000000000001e-36,pt=Q[0];for(let bt=1;bt<=Q.length;bt++){let Wt=bt%Q.length,Pt=Q[Wt],Kt=Pt.x-pt.x,$t=Pt.y-pt.y,se=Kt*Kt+$t*$t,k=Math.max(Math.abs(Pt.x),Math.abs(Pt.y),Math.abs(pt.x),Math.abs(pt.y)),fe=et*k*k;if(se<=fe){Q.splice(Wt,1),bt--;continue}pt=Pt}}P(w),C.forEach(P);let D=C.length,U=w;for(let Q=0;Q<D;Q++){let dt=C[Q];w=w.concat(dt)}function z(Q,dt,et){return dt||qt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(dt,et)}let B=w.length;function X(Q,dt,et){let pt,bt,Wt,Pt=Q.x-dt.x,Kt=Q.y-dt.y,$t=et.x-Q.x,se=et.y-Q.y,k=Pt*Pt+Kt*Kt,fe=Pt*se-Kt*$t;if(Math.abs(fe)>Number.EPSILON){let Ot=Math.sqrt(k),te=Math.sqrt($t*$t+se*se),at=dt.x-Kt/Ot,ge=dt.y+Pt/Ot,Bt=et.x-se/te,Vt=et.y+$t/te,I=((Bt-at)*se-(Vt-ge)*$t)/(Pt*se-Kt*$t);pt=at+Pt*I-Q.x,bt=ge+Kt*I-Q.y;let T=pt*pt+bt*bt;if(T<=2)return new gt(pt,bt);Wt=Math.sqrt(T/2)}else{let Ot=!1;Pt>Number.EPSILON?$t>Number.EPSILON&&(Ot=!0):Pt<-Number.EPSILON?$t<-Number.EPSILON&&(Ot=!0):Math.sign(Kt)===Math.sign(se)&&(Ot=!0),Ot?(pt=-Kt,bt=Pt,Wt=Math.sqrt(k)):(pt=Pt,bt=Kt,Wt=Math.sqrt(k/2))}return new gt(pt/Wt,bt/Wt)}let G=[];for(let Q=0,dt=U.length,et=dt-1,pt=Q+1;Q<dt;Q++,et++,pt++)et===dt&&(et=0),pt===dt&&(pt=0),G[Q]=X(U[Q],U[et],U[pt]);let K=[],rt,lt=G.concat();for(let Q=0,dt=D;Q<dt;Q++){let et=C[Q];rt=[];for(let pt=0,bt=et.length,Wt=bt-1,Pt=pt+1;pt<bt;pt++,Wt++,Pt++)Wt===bt&&(Wt=0),Pt===bt&&(Pt=0),rt[pt]=X(et[pt],et[Wt],et[Pt]);K.push(rt),lt=lt.concat(rt)}let st;if(p===0)st=es.triangulateShape(U,C);else{let Q=[],dt=[];for(let et=0;et<p;et++){let pt=et/p,bt=f*Math.cos(pt*Math.PI/2),Wt=m*Math.sin(pt*Math.PI/2)+v;for(let Pt=0,Kt=U.length;Pt<Kt;Pt++){let $t=z(U[Pt],G[Pt],Wt);Dt($t.x,$t.y,-bt),pt===0&&Q.push($t)}for(let Pt=0,Kt=D;Pt<Kt;Pt++){let $t=C[Pt];rt=K[Pt];let se=[];for(let k=0,fe=$t.length;k<fe;k++){let Ot=z($t[k],rt[k],Wt);Dt(Ot.x,Ot.y,-bt),pt===0&&se.push(Ot)}pt===0&&dt.push(se)}}st=es.triangulateShape(Q,dt)}let H=st.length,it=m+v;for(let Q=0;Q<B;Q++){let dt=d?z(w[Q],lt[Q],it):w[Q];_?(b.copy(A.normals[0]).multiplyScalar(dt.x),y.copy(A.binormals[0]).multiplyScalar(dt.y),S.copy(M[0]).add(b).add(y),Dt(S.x,S.y,S.z)):Dt(dt.x,dt.y,0)}for(let Q=1;Q<=h;Q++)for(let dt=0;dt<B;dt++){let et=d?z(w[dt],lt[dt],it):w[dt];_?(b.copy(A.normals[Q]).multiplyScalar(et.x),y.copy(A.binormals[Q]).multiplyScalar(et.y),S.copy(M[Q]).add(b).add(y),Dt(S.x,S.y,S.z)):Dt(et.x,et.y,u/h*Q)}for(let Q=p-1;Q>=0;Q--){let dt=Q/p,et=f*Math.cos(dt*Math.PI/2),pt=m*Math.sin(dt*Math.PI/2)+v;for(let bt=0,Wt=U.length;bt<Wt;bt++){let Pt=z(U[bt],G[bt],pt);Dt(Pt.x,Pt.y,u+et)}for(let bt=0,Wt=C.length;bt<Wt;bt++){let Pt=C[bt];rt=K[bt];for(let Kt=0,$t=Pt.length;Kt<$t;Kt++){let se=z(Pt[Kt],rt[Kt],pt);_?Dt(se.x,se.y+M[h-1].y,M[h-1].x+et):Dt(se.x,se.y,u+et)}}}ht(),Et();function ht(){let Q=n.length/3;if(d){let dt=0,et=B*dt;for(let pt=0;pt<H;pt++){let bt=st[pt];de(bt[2]+et,bt[1]+et,bt[0]+et)}dt=h+p*2,et=B*dt;for(let pt=0;pt<H;pt++){let bt=st[pt];de(bt[0]+et,bt[1]+et,bt[2]+et)}}else{for(let dt=0;dt<H;dt++){let et=st[dt];de(et[2],et[1],et[0])}for(let dt=0;dt<H;dt++){let et=st[dt];de(et[0]+B*h,et[1]+B*h,et[2]+B*h)}}i.addGroup(Q,n.length/3-Q,0)}function Et(){let Q=n.length/3,dt=0;ut(U,dt),dt+=U.length;for(let et=0,pt=C.length;et<pt;et++){let bt=C[et];ut(bt,dt),dt+=bt.length}i.addGroup(Q,n.length/3-Q,1)}function ut(Q,dt){let et=Q.length;for(;--et>=0;){let pt=et,bt=et-1;bt<0&&(bt=Q.length-1);for(let Wt=0,Pt=h+p*2;Wt<Pt;Wt++){let Kt=B*Wt,$t=B*(Wt+1),se=dt+pt+Kt,k=dt+bt+Kt,fe=dt+bt+$t,Ot=dt+pt+$t;Gt(se,k,fe,Ot)}}}function Dt(Q,dt,et){l.push(Q),l.push(dt),l.push(et)}function de(Q,dt,et){Qt(Q),Qt(dt),Qt(et);let pt=n.length/3,bt=x.generateTopUV(i,n,pt-3,pt-2,pt-1);ie(bt[0]),ie(bt[1]),ie(bt[2])}function Gt(Q,dt,et,pt){Qt(Q),Qt(dt),Qt(pt),Qt(dt),Qt(et),Qt(pt);let bt=n.length/3,Wt=x.generateSideWallUV(i,n,bt-6,bt-3,bt-2,bt-1);ie(Wt[0]),ie(Wt[1]),ie(Wt[3]),ie(Wt[1]),ie(Wt[2]),ie(Wt[3])}function Qt(Q){n.push(l[Q*3+0]),n.push(l[Q*3+1]),n.push(l[Q*3+2])}function ie(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Sp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Tl[n.type]().fromJSON(n)),new s(i,t.options)}},Mp={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],m=t[n*3+2],v=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-u),new gt(d,1-m),new gt(v,1-g)]:[new gt(o,1-l),new gt(h,1-u),new gt(f,1-m),new gt(p,1-g)]}};function Sp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Je=class s extends oe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let x=g*d-a;for(let M=0;M<c;M++){let _=M*u-r;m.push(_,-x,0),v.push(0,0,1),p.push(M/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let M=x+c*g,_=x+c*(g+1),A=x+1+c*(g+1),y=x+1+c*g;f.push(M,_,y),f.push(_,A,y)}this.setIndex(f),this.setAttribute("position",new Yt(m,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},as=class s extends oe{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new F,m=new gt;for(let v=0;v<=n;v++){for(let p=0;p<=i;p++){let g=r+p/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<n;v++){let p=v*(i+1);for(let g=0;g<i;g++){let x=g+p,M=x,_=x+i+1,A=x+i+2,y=x+1;o.push(M,_,y),o.push(_,A,y)}}this.setIndex(o),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Hr=class s extends oe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){let x=[],M=g/i,_=a+M*o,A=t*Math.cos(_),y=Math.sqrt(t*t-A*A),b=0;g===0&&a===0?b=.5/e:g===i&&l===Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){let E=S/e,w=n+E*r;u.x=-y*Math.cos(w),u.y=A,u.z=y*Math.sin(w),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(E+b,1-M),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let M=h[g][x+1],_=h[g][x],A=h[g+1][x],y=h[g+1][x+1];(g!==0||a>0)&&f.push(M,_,y),(g!==i-1||l<Math.PI)&&f.push(_,A,y)}this.setIndex(f),this.setAttribute("position",new Yt(m,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wr=class s extends oe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new F,f=new F,m=new F;for(let v=0;v<=i;v++){let p=a+v/i*o;for(let g=0;g<=n;g++){let x=g/n*r;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=n;p++){let g=(n+1)*v+p-1,x=(n+1)*(v-1)+p-1,M=(n+1)*(v-1)+p,_=(n+1)*v+p;l.push(g,x,_),l.push(x,M,_)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function _s(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Cu(n))n.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Cu(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ni(s){let t={};for(let e=0;e<s.length;e++){let i=_s(s[e]);for(let n in i)t[n]=i[n]}return t}function Cu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function wp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Md={clone:_s,merge:ni},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(n.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new F().fromArray(n.value);break;case"v4":this.uniforms[i].value=new le().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Jt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ee().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$s=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pe=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},os=class extends pe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var mo=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},go=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Oa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ln=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bo=class extends Ln{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yl,endingEnd:yl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ml:r=t,o=2*e-i;break;case Sl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ml:a=t,l=2*i-e;break;case Sl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),v=m*m,p=v*m,g=-d*p+2*d*v-d*m,x=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,M=(-1-f)*p+(1.5+f)*v+.5*m,_=f*p-f*v;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+x*a[c+A]+M*a[l+A]+_*a[u+A];return r}},vo=class extends Ln{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},xo=class extends Ln{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},_o=class extends Ln{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(n-e),v=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let v=a[c+m],p=a[l+m],g=f*d+m*2,x=u[g],M=u[g+1],_=t*d+m*2,A=h[_],y=h[_+1],b=Rp(i,e,x,A,n);r[m]=Sd(b,v,M,y,p)}return r}};function Sd(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Ep(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Rp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Sd(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Ep(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _i=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Oa(t.settings)&&(i.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break;case _l:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Va;case this.InterpolantFactoryMethodBezier:return _l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Oa(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Oa(this.settings)&&(Iu(this.settings.inTangents,t),Iu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Pf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Va,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let v=e[u+m];if(v!==e[d+m]||v!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Oa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Pu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Iu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Za;var Dn=class extends _i{constructor(t,e,i){super(t,e,i)}};Dn.prototype.ValueTypeName="bool";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=Sr;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};yo.prototype.ValueTypeName="color";var Mo=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};Mo.prototype.ValueTypeName="number";var So=class extends Ln{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},qr=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends _i{constructor(t,e,i){super(t,e,i)}};Fn.prototype.ValueTypeName="string";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=Sr;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};wo.prototype.ValueTypeName="vector";var Cl={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Lu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Lu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Lu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var To=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new To,Ys=class{constructor(t){this.manager=t!==void 0?t:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var dn={},Pl=class extends Error{constructor(t,e){super(t),this.response=e}},Ao=class extends Ys{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Cl.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(dn[t]!==void 0){dn[t].push({onLoad:e,onProgress:i,onError:n});return}dn[t]=[],dn[t].push({onLoad:e,onProgress:i,onError:n});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ht("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=dn[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,v=0,p=new ReadableStream({start(g){x();function x(){u.read().then(({done:M,value:_})=>{if(M)g.close();else{v+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let y=0,b=h.length;y<b;y++){let S=h[y];S.onProgress&&S.onProgress(A)}g.enqueue(_),x()}},M=>{g.error(M)})}}});return new Response(p)}else throw new Pl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Cl.add(`file:${t}`,c);let h=dn[t];delete dn[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=dn[t];if(h===void 0)throw this.manager.itemError(t),c;delete dn[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xr=class extends Ys{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new gn,o=new Ao(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){n!==void 0?n(h):qt(h);return}r._applyTexData(a,c),e&&e(a,c)},i,n),a}createDataTexture(t){let e=new gn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:li,t.wrapT=e.wrapT!==void 0?e.wrapT:li,t.magFilter=e.magFilter!==void 0?e.magFilter:Me,t.minFilter=e.minFilter!==void 0?e.minFilter:Me,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Mi),e.mipmapCount===1&&(t.minFilter=Me),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}};var cs=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var xl=new ee,Du=new F,Fu=new F,ls=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Du.setFromMatrixPosition(t.matrixWorld),e.position.copy(Du),Fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(xl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Rn||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ba=new F,za=new ci,Wi=new F,hs=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ba,za,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ba,za,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,Wi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},En=new F,Nu=new gt,Uu=new gt,Ge=class extends hs{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(Xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Uu),e.subVectors(Uu,Nu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Il=class extends ls{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Er*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},us=class extends cs{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Il}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Ll=class extends ls{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0}},ds=class extends cs{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ll}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fs=class extends hs{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Kr=class extends oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Us=-90,ks=1,Nn=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ge(Us,ks,t,e);n.layers=this.layers,this.add(n);let r=new Ge(Us,ks,t,e);r.layers=this.layers,this.add(r);let a=new Ge(Us,ks,t,e);a.layers=this.layers,this.add(a);let o=new Ge(Us,ks,t,e);o.layers=this.layers,this.add(o);let l=new Ge(Us,ks,t,e);l.layers=this.layers,this.add(l);let c=new Ge(Us,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rn)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Eo=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ah="\\[\\]\\.:\\/",Cp=new RegExp("["+ah+"]","g"),oh="[^"+ah+"]",Pp="[^"+ah.replace("\\.","")+"]",Ip=/((?:WC+[\/:])*)/.source.replace("WC",oh),Lp=/(WCOD+)?/.source.replace("WCOD",Pp),Dp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Np=new RegExp("^"+Ip+Lp+Dp+Fp+"$"),Up=["material","materials","bones","map"],Ga=["__proto__","constructor","prototype"],Dl=class{constructor(t,e,i){let n=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cp,"")}static parseTrackName(t){let e=Np.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Up.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ga.includes(i)||Ga.includes(e.objectIndex)||Ga.includes(n)||Ga.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Dl;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ix=new Float32Array(1);var fh=class fh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};fh.prototype.isMatrix2=!0;var Fl=fh;var fn=kp();function kp(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function Op(s){Math.abs(s)>65504&&Ht("DataUtils.toHalfFloat(): Value out of range."),s=ae(s,-65504,65504),fn.floatView[0]=s;let t=fn.uint32View[0],e=t>>23&511;return fn.baseTable[e]+((t&8388607)>>fn.shiftTable[e])}function Bp(s){let t=s>>10;return fn.uint32View[0]=fn.mantissaTable[fn.offsetTable[t]+(s&1023)]+fn.exponentTable[t],fn.floatView[0]}var Un=class{static toHalfFloat(t){return Op(t)}static fromHalfFloat(t){return Bp(t)}};function ch(s,t,e,i){let n=zp(i);switch(e){case Zl:return s*t;case Fo:return s*t/n.components*n.byteLength;case No:return s*t/n.components*n.byteLength;case zn:return s*t*2/n.components*n.byteLength;case Uo:return s*t*2/n.components*n.byteLength;case Ql:return s*t*3/n.components*n.byteLength;case pi:return s*t*4/n.components*n.byteLength;case ko:return s*t*4/n.components*n.byteLength;case Yr:case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bo:case Go:return Math.max(s,16)*Math.max(t,8)/4;case Oo:case zo:return Math.max(s,8)*Math.max(t,8)/2;case Vo:case Ho:case qo:case Xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wo:case ta:case Ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ic:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case cc:case lc:case hc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case uc:case dc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ea:case fc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(s){switch(s){case fi:case jl:return{byteLength:1,components:1};case Qs:case $l:case Ue:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case Si:case Io:case Ke:return{byteLength:4,components:1};case Yl:case Jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xd(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Xp(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let m=1;m<d.length;m++){let v=d[f],p=d[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){let p=d[m];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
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
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gm=`#define PI 3.141592653589793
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
} // validated`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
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
}`,Fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,km=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Om=`#ifdef USE_ANISOTROPY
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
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
#endif`,Wm=`uniform sampler2D dfgLUT;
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
}`,qm=`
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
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
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,e0=`#define DISTANCE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,o0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,l0=`#define LAMBERT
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
}`,h0=`#define MATCAP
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
}`,u0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,f0=`#define NORMAL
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
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,b0=`#define STANDARD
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
}`,v0=`#define TOON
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
}`,x0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,y0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,S0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,T0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Kp,alphahash_pars_fragment:jp,alphamap_fragment:$p,alphamap_pars_fragment:Yp,alphatest_fragment:Jp,alphatest_pars_fragment:Zp,aomap_fragment:Qp,aomap_pars_fragment:tm,batching_pars_vertex:em,batching_vertex:im,begin_vertex:nm,beginnormal_vertex:sm,bsdfs:rm,iridescence_fragment:am,bumpmap_pars_fragment:om,clipping_planes_fragment:cm,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:hm,clipping_planes_vertex:um,color_fragment:dm,color_pars_fragment:fm,color_pars_vertex:pm,color_vertex:mm,common:gm,defaultnormal_vertex:bm,displacementmap_pars_vertex:vm,displacementmap_vertex:xm,emissivemap_fragment:_m,emissivemap_pars_fragment:ym,colorspace_fragment:Mm,colorspace_pars_fragment:Sm,envmap_fragment:wm,envmap_common_pars_fragment:Tm,envmap_pars_fragment:Am,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Om,envmap_vertex:Rm,fog_vertex:Cm,fog_pars_vertex:Pm,fog_fragment:Im,fog_pars_fragment:Lm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Fm,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Um,lights_pars_begin:km,lights_toon_fragment:Bm,lights_toon_pars_fragment:zm,lights_phong_fragment:Gm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Wm,lights_fragment_begin:qm,lights_fragment_maps:Xm,lights_fragment_end:Km,lightprobes_pars_fragment:jm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:Zm,map_fragment:Qm,map_pars_fragment:tg,map_particle_fragment:eg,map_particle_pars_fragment:ig,metalnessmap_fragment:ng,metalnessmap_pars_fragment:sg,morphinstance_vertex:rg,morphcolor_vertex:ag,morphnormal_vertex:og,morphtarget_pars_vertex:cg,morphtarget_vertex:lg,normal_fragment_begin:hg,normal_fragment_maps:ug,normal_pars_fragment:dg,normal_pars_vertex:fg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:vg,iridescence_pars_fragment:xg,opaque_fragment:_g,packing:yg,premultiplied_alpha_fragment:Mg,project_vertex:Sg,dithering_fragment:wg,dithering_pars_fragment:Tg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Cg,shadowmap_vertex:Pg,shadowmask_pars_fragment:Ig,skinbase_vertex:Lg,skinning_pars_vertex:Dg,skinning_vertex:Fg,skinnormal_vertex:Ng,specularmap_fragment:Ug,specularmap_pars_fragment:kg,tonemapping_fragment:Og,tonemapping_pars_fragment:Bg,transmission_fragment:zg,transmission_pars_fragment:Gg,uv_pars_fragment:Vg,uv_pars_vertex:Hg,uv_vertex:Wg,worldpos_vertex:qg,background_vert:Xg,background_frag:Kg,backgroundCube_vert:jg,backgroundCube_frag:$g,cube_vert:Yg,cube_frag:Jg,depth_vert:Zg,depth_frag:Qg,distance_vert:t0,distance_frag:e0,equirect_vert:i0,equirect_frag:n0,linedashed_vert:s0,linedashed_frag:r0,meshbasic_vert:a0,meshbasic_frag:o0,meshlambert_vert:c0,meshlambert_frag:l0,meshmatcap_vert:h0,meshmatcap_frag:u0,meshnormal_vert:d0,meshnormal_frag:f0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:b0,meshtoon_vert:v0,meshtoon_frag:x0,points_vert:_0,points_frag:y0,shadow_vert:M0,shadow_frag:S0,sprite_vert:w0,sprite_frag:T0},ys=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ns(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new De(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:ms});r.uniforms.tEquirect.value=e;let a=new Nt(n,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Me),new Nn(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Nn(1,10,null),this._boxMesh=new Nt(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===vn||t.mapping===Bn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _c(s,t,e){return new ys(s,{minFilter:Mi,generateMipmaps:t,type:Ue,colorSpace:Bi,depthBuffer:e})}function er(s,t,e){return new Re({name:s,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:Ve,blending:ms,depthTest:!1,depthWrite:!1})}function Td(s){return er(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ad(s){return er(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var A0=256,Ed=256,E0=512,gh=class{constructor(t){this._cubeMapGenerator=new xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(mc(6/r),16),A0),o=Math.min(2*a,Ed),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=_c(a,!1,!1),i.texture.minFilter=Me);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=R0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===vn||t.mapping===Bn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(mc(n),Ed),E0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_c(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function R0(){return er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},tn={basic:{uniforms:ni([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:ni([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:ni([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:ni([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:ni([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:ni([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:ni([Tt.points,Tt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:ni([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:ni([Tt.common,Tt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:ni([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:ni([Tt.sprite,Tt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:ni([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:ni([Tt.lights,Tt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};tn.physical={uniforms:ni([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var bc={r:0,b:0,g:0},C0=new ee,Kd=new Jt;Kd.set(-1,0,0,0,1,0,0,0,1);function P0(s,t,e,i,n,r){let a=new Ft(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function v(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){let b=y.mapping;(b===vn||b===Bn||b===vs||b===$r)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(A):y=t.get(y)}return y}function p(A){let y=A.background,b=f.get(A);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(A,b));let S=A.backgroundBlurriness;if(b.texture!==y||b.version!==y.pmremVersion||b.blurriness!==S){let E=y.image;if(!(E&&(y.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;m===null&&(m=new gh(s)),b.renderTarget=m.fromTexture(y,S,b.renderTarget),b.texture!==y&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),y.addEventListener("dispose",b.onTextureDispose),b.texture=y),b.version=y.pmremVersion,b.blurriness=S}return b.renderTarget.texture}function g(A){let y=!1,b=v(A);b===null?M(a,o):b&&b.isColor&&(M(b,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(A,y){let b=v(y);b&&b.isCubeTexture?(c===void 0&&(c=new Nt(new De(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:_s(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C0.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kd),c.material.toneMapped=ue.getTransfer(b.colorSpace)!==_e,(h!==b||u!==b.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Nt(new Je(2,2),new Re({name:"BackgroundMaterial",uniforms:_s(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ue.getTransfer(b.colorSpace)!==_e,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,y){A.getRGB(bc,rh(s)),e.buffers.color.setClear(bc.r,bc.g,bc.b,y,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),o=y,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:g,addToRenderList:x,dispose:_}}function I0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(C,L,P,D,U){let z=!1,B=u(C,D,P,L);r!==B&&(r=B,c(r.object)),z=f(C,D,P,U),z&&m(C,D,P,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(C,L,P,D),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function u(C,L,P,D){let U=D.wireframe===!0,z=i[L.id];z===void 0&&(z={},i[L.id]=z);let B=C.isInstancedMesh===!0?C.id:0,X=z[B];X===void 0&&(X={},z[B]=X);let G=X[P.id];G===void 0&&(G={},X[P.id]=G);let K=G[U];return K===void 0&&(K=d(l()),G[U]=K),K}function d(C){let L=[],P=[],D=[];for(let U=0;U<e;U++)L[U]=0,P[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:D,object:C,attributes:{},index:null}}function f(C,L,P,D){let U=r.attributes,z=L.attributes,B=0,X=P.getAttributes();for(let G in X)if(X[G].location>=0){let rt=U[G],lt=z[G];if(lt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor)),rt===void 0||rt.attribute!==lt||lt&&rt.data!==lt.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function m(C,L,P,D){let U={},z=L.attributes,B=0,X=P.getAttributes();for(let G in X)if(X[G].location>=0){let rt=z[G];rt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(rt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(rt=C.instanceColor));let lt={};lt.attribute=rt,rt&&rt.data&&(lt.data=rt.data),U[G]=lt,B++}r.attributes=U,r.attributesNum=B,r.index=D}function v(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function p(C){g(C,0)}function g(C,L){let P=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;P[C]=1,D[C]===0&&(s.enableVertexAttribArray(C),D[C]=1),U[C]!==L&&(s.vertexAttribDivisor(C,L),U[C]=L)}function x(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,D=L.length;P<D;P++)L[P]!==C[P]&&(s.disableVertexAttribArray(P),L[P]=0)}function M(C,L,P,D,U,z,B){B===!0?s.vertexAttribIPointer(C,L,P,U,z):s.vertexAttribPointer(C,L,P,D,U,z)}function _(C,L,P,D){v();let U=D.attributes,z=P.getAttributes(),B=L.defaultAttributeValues;for(let X in z){let G=z[X];if(G.location>=0){let K=U[X];if(K===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let rt=K.normalized,lt=K.itemSize,st=t.get(K);if(st===void 0)continue;let H=st.buffer,it=st.type,ht=st.bytesPerElement,Et=it===s.INT||it===s.UNSIGNED_INT||K.gpuType===Io;if(K.isInterleavedBufferAttribute){let ut=K.data,Dt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,de=K.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Gt=0;Gt<G.locationSize;Gt++)g(G.location+Gt,ut.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Gt=0;Gt<G.locationSize;Gt++)p(G.location+Gt);s.bindBuffer(s.ARRAY_BUFFER,H);for(let Gt=0;Gt<G.locationSize;Gt++)M(G.location+Gt,lt/G.locationSize,it,rt,Dt*ht,(de+lt/G.locationSize*Gt)*ht,Et)}else{if(K.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)g(G.location+ut,K.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ut=0;ut<G.locationSize;ut++)p(G.location+ut);s.bindBuffer(s.ARRAY_BUFFER,H);for(let ut=0;ut<G.locationSize;ut++)M(G.location+ut,lt/G.locationSize,it,rt,lt*ht,lt/G.locationSize*ut*ht,Et)}}else if(B!==void 0){let rt=B[X];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(G.location,rt);break;case 3:s.vertexAttrib3fv(G.location,rt);break;case 4:s.vertexAttrib4fv(G.location,rt);break;default:s.vertexAttrib1fv(G.location,rt)}}}}x()}function A(){E();for(let C in i){let L=i[C];for(let P in L){let D=L[P];for(let U in D){let z=D[U];for(let B in z)h(z[B].object),delete z[B];delete D[U]}}delete i[C]}}function y(C){if(i[C.id]===void 0)return;let L=i[C.id];for(let P in L){let D=L[P];for(let U in D){let z=D[U];for(let B in z)h(z[B].object),delete z[B];delete D[U]}}delete i[C.id]}function b(C){for(let L in i){let P=i[L];for(let D in P){let U=P[D];if(U[C.id]===void 0)continue;let z=U[C.id];for(let B in z)h(z[B].object),delete z[B];delete U[C.id]}}}function S(C){for(let L in i){let P=i[L],D=C.isInstancedMesh===!0?C.id:0,U=P[D];if(U!==void 0){for(let z in U){let B=U[z];for(let X in B)h(B[X].object),delete B[X];delete U[z]}delete P[D],Object.keys(P).length===0&&delete i[L]}}}function E(){w(),a=!0,r!==n&&(r=n,c(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function L0(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function D0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(b){return!(b!==pi&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===Ue&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==fi&&b!==Ke&&!S&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,maxSamples:A,samples:y}}function F0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Oi,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!n||m===null||m.length===0||r&&!p)r?h(null):c();else{let x=r?0:i,M=x*4,_=g.clippingState||null;l.value=_,_=h(m,d,M,f);for(let A=0;A!==M;++A)_[A]=e[A];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,_=f;M!==v;++M,_+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Rd=256,N0=3,U0=20,jd=256,$d=16,k0=3,O0=new F,B0=new Ft,Vn=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=O0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(B0));let p=new Nn(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rd,mc(t))}_fromTexture(t,e){t.mapping===vn||t.mapping===Bn?this._setSize(t.image.length===0?Rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=_c(t,!1,!1),i=Math.log2(t)-N0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_c(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z0(),this._integrationMaterial=G0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$d);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-k0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(jd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=V0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function z0(){return er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function G0(){return er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$d}},`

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
	`)}function V0(){return er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U0}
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
	`)}function H0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===vs||f===$r)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new ys(m.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===vs||f===$r,v=f===vn||f===Bn;if(m||v){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Vn(s)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return m&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Vn(s)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===vs?d.mapping=vn:f===$r&&(d.mapping=Bn),d}function l(d){let f=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function W0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ei("WebGLRenderer: "+i+" extension not supported."),n}}}function q0(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)t.update(v[p],s.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=v!==null?v.count:p.count-1,M=p.count>=65535?Ws:Hs,_=new M(Math.ceil(x/3)*6,1),A=_.array;if(v!==null){let b=v.array;g=v.version;for(let S=0,E=0;S<x;S+=3){let w=b[S+0],C=b[S+1],L=b[S+2];A[E++]=w,A[E++]=C,A[E++]=C,A[E++]=L,A[E++]=L,A[E++]=w}}else{g=p.version;for(let b=0,S=0;b<x;b+=3){let E=b+0,w=b+1,C=b+2;A[S++]=E,A[S++]=w,A[S++]=w,A[S++]=C,A[S++]=C,A[S++]=E}}_.version=g;let y=r.get(m);y&&t.remove(y),r.set(m,_)}function d(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in n){let v=n[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function X0(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function K0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function j0(s,t,e){let i=new WeakMap,n=new le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let E=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let y=new Float32Array(_*A*4*u),b=new is(y,_,A,u);b.type=Ke,b.needsUpdate=!0;let S=M*4;for(let w=0;w<u;w++){let C=p[w],L=g[w],P=x[w],D=_*A*4*w;for(let U=0;U<C.count;U++){let z=U*S;f===!0&&(n.fromBufferAttribute(C,U),y[D+z+0]=n.x,y[D+z+1]=n.y,y[D+z+2]=n.z,y[D+z+3]=0),m===!0&&(n.fromBufferAttribute(L,U),y[D+z+4]=n.x,y[D+z+5]=n.y,y[D+z+6]=n.z,y[D+z+7]=0),v===!0&&(n.fromBufferAttribute(P,U),y[D+z+8]=n.x,y[D+z+9]=n.y,y[D+z+10]=n.z,y[D+z+11]=P.itemSize===4?n.w:1)}}d={count:u,texture:b,size:new gt(_,A)},i.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function $0(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Y0={[Bl]:"LINEAR_TONE_MAPPING",[zl]:"REINHARD_TONE_MAPPING",[Gl]:"CINEON_TONE_MAPPING",[Vl]:"ACES_FILMIC_TONE_MAPPING",[Wl]:"AGX_TONE_MAPPING",[ql]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function J0(s,t,e,i,n,r){let a=new $e(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new oe;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new $s({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Nt(h,u),f=new fs(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,x=null,M=[],_=!1,A=performance.now();this.setSize=function(y,b){a.setSize(y,b),o!==null&&o.setSize(y,b),l!==null&&l.setSize(y,b);for(let S=0;S<M.length;S++){let E=M[S];E.setSize&&E.setSize(y,b)}},this.setEffects=function(y){M=y,_=M.length>0&&M[0].isRenderPass===!0;let b=a.width,S=a.height;M.length>0&&o===null&&(o=new $e(b,S,{type:Ue,depthBuffer:!1,stencilBuffer:!1}),l=new $e(b,S,{type:Ue,depthBuffer:!1,stencilBuffer:!1}));let E=n===!0&&M.some(w=>w.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new zi(b,S),r===!0&&(c.format=Zi,c.type=xs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let w=0;w<M.length;w++){let C=M[w];C.setSize&&C.setSize(b,S),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(y,b){if(p||y.toneMapping===Ci&&M.length===0)return!1;if(x=b,b!==null){let S=b.width,E=b.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return _===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Ci,!0},this.hasRenderPass=function(){return _},this.end=function(y){y.toneMapping=g,p=!0;let b=performance.now(),S=(b-A)/1e3;A=b;let E=a,w=o;for(let C=0;C<M.length;C++){let L=M[C];L.enabled!==!1&&(L.render(y,w,E,S),L.needsSwap!==!1&&(E=w,w=w===o?l:o))}if(m!==y.outputColorSpace||v!==y.toneMapping){m=y.outputColorSpace,v=y.toneMapping,u.defines={},ue.getTransfer(m)===_e&&(u.defines.SRGB_TRANSFER="");let C=Y0[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(x),y.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Yd=new je,Jd=new zi(1,1),Zd=new Lr(1),Qd=new is,tf=new eo,ef=new ns,Cd=[],Pd=[],Id=new Float32Array(16),Ld=new Float32Array(9),Dd=new Float32Array(4);function ir(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Cd[n];if(r===void 0&&(r=new Float32Array(n),Cd[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function He(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function We(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Mc(s,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Z0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2fv(this.addr,t),We(e,t)}}function tb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;s.uniform3fv(this.addr,t),We(e,t)}}function eb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4fv(this.addr,t),We(e,t)}}function ib(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Dd.set(i),s.uniformMatrix2fv(this.addr,!1,Dd),We(e,i)}}function nb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Ld.set(i),s.uniformMatrix3fv(this.addr,!1,Ld),We(e,i)}}function sb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Id.set(i),s.uniformMatrix4fv(this.addr,!1,Id),We(e,i)}}function rb(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ab(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2iv(this.addr,t),We(e,t)}}function ob(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3iv(this.addr,t),We(e,t)}}function cb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4iv(this.addr,t),We(e,t)}}function lb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function hb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2uiv(this.addr,t),We(e,t)}}function ub(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3uiv(this.addr,t),We(e,t)}}function db(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4uiv(this.addr,t),We(e,t)}}function Sc(s){return s.version===0&&(s.compareFunction=ih,s.needsUpdate=!0),s}function fb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Sc(Jd):r=Yd,e.setTexture2D(t||r,n)}function pb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||tf,n)}function mb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Sc(Zd):r=ef,e.setTextureCube(t||r,n)}function gb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Qd,n)}function bb(s){switch(s){case 5126:return Z0;case 35664:return Q0;case 35665:return tb;case 35666:return eb;case 35674:return ib;case 35675:return nb;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ab;case 35668:case 35672:return ob;case 35669:case 35673:return cb;case 5125:return lb;case 36294:return hb;case 36295:return ub;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}function vb(s,t){s.uniform1fv(this.addr,t)}function xb(s,t){let e=ir(t,this.size,2);s.uniform2fv(this.addr,e)}function _b(s,t){let e=ir(t,this.size,3);s.uniform3fv(this.addr,e)}function yb(s,t){let e=ir(t,this.size,4);s.uniform4fv(this.addr,e)}function Mb(s,t){let e=ir(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Sb(s,t){let e=ir(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function wb(s,t){let e=ir(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Tb(s,t){s.uniform1iv(this.addr,t)}function Ab(s,t){s.uniform2iv(this.addr,t)}function Eb(s,t){s.uniform3iv(this.addr,t)}function Rb(s,t){s.uniform4iv(this.addr,t)}function Cb(s,t){s.uniform1uiv(this.addr,t)}function Pb(s,t){s.uniform2uiv(this.addr,t)}function Ib(s,t){s.uniform3uiv(this.addr,t)}function Lb(s,t){s.uniform4uiv(this.addr,t)}function Db(s,t,e){let i=this.cache,n=t.length,r=Mc(e,n);He(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Sc(Jd):a=Yd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Fb(s,t,e){let i=this.cache,n=t.length,r=Mc(e,n);He(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||tf,r[a])}function Nb(s,t,e){let i=this.cache,n=t.length,r=Mc(e,n);He(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Sc(Zd):a=ef;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Ub(s,t,e){let i=this.cache,n=t.length,r=Mc(e,n);He(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Qd,r[a])}function kb(s){switch(s){case 5126:return vb;case 35664:return xb;case 35665:return _b;case 35666:return yb;case 35674:return Mb;case 35675:return Sb;case 35676:return wb;case 5124:case 35670:return Tb;case 35667:case 35671:return Ab;case 35668:case 35672:return Eb;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Pb;case 36295:return Ib;case 36296:return Lb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Fb;case 35680:case 36300:case 36308:case 36293:return Nb;case 36289:case 36303:case 36311:case 36292:return Ub}}var bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bb(e.type)}},vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kb(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Fd(s,t){s.seq.push(t),s.map[t.id]=t}function Ob(s,t,e){let i=s.name,n=i.length;for(ph.lastIndex=0;;){let r=ph.exec(i),a=ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Fd(e,c===void 0?new bh(o,s,t):new vh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new xh(o),Fd(e,u)),e=u}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ob(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Nd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Bb=37297,zb=0;function Gb(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ud=new Jt;function Vb(s){ue._getMatrix(Ud,ue.workingColorSpace,s);let t=`mat3( ${Ud.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case wr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function kd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gb(s.getShaderSource(t),o)}else return r}function Hb(s,t){let e=Vb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wb={[Bl]:"Linear",[zl]:"Reinhard",[Gl]:"Cineon",[Vl]:"ACESFilmic",[Wl]:"AgX",[ql]:"Neutral",[Hl]:"Custom"};function qb(s,t){let e=Wb[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vc=new F;function Xb(){ue.getLuminanceCoefficients(vc);let s=vc.x.toFixed(4),t=vc.y.toFixed(4),e=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function jb(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $b(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function sa(s){return s!==""}function Od(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yb=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(s){return s.replace(Yb,Jb)}function Jb(s,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _h(e)}var Zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(s){return s.replace(Zb,Qb)}function Qb(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Gd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var tv={[ps]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function ev(s){return tv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iv={[Bn]:"ENVMAP_MODE_REFRACTION"};function nv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":iv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sv={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[td]:"ENVMAP_BLENDING_MIX",[ed]:"ENVMAP_BLENDING_ADD"};function rv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":sv[s.combine]||"ENVMAP_BLENDING_NONE"}function av(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ev(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nv(e),u=rv(e),d=Kb(e),f=jb(r),m=n.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(sa).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(v=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Ci?qb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Hb("linearToOutputTexel",e.outputColorSpace),Xb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),a=_h(a),a=Od(a,e),a=Bd(a,e),o=_h(o),o=Od(o,e),o=Bd(o,e),a=zd(a),o=zd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===ia?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ia?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+v+a,M=g+p+o,_=Nd(n,n.VERTEX_SHADER,x),A=Nd(n,n.FRAGMENT_SHADER,M);n.attachShader(m,_),n.attachShader(m,A),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function y(w){if(s.debug.checkShaderErrors){let C=n.getProgramInfoLog(m)||"",L=n.getShaderInfoLog(_)||"",P=n.getShaderInfoLog(A)||"",D=C.trim(),U=L.trim(),z=P.trim(),B=!0,X=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,_,A);else{let G=kd(n,_,"vertex"),K=kd(n,A,"fragment");qt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+G+`
`+K)}else D!==""?Ht("WebGLProgram: Program Info Log:",D):(U===""||z==="")&&(X=!1);X&&(w.diagnostics={runnable:B,programLog:D,vertexShader:{log:U,prefix:v},fragmentShader:{log:z,prefix:p}})}n.deleteShader(_),n.deleteShader(A),b=new tr(n,m),S=$b(n,m)}let b;this.getUniforms=function(){return b===void 0&&y(this),b};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=n.getProgramParameter(m,Bb)),E},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=A,this}var ov=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mh(t),e.set(t,i)),i}},Mh=class{constructor(t){this.id=ov++,this.code=t,this.usedTimes=0}};function cv(s){return s===zn||s===ta||s===ea}function lv(s,t,e,i,n,r){let a=new Rr,o=new yh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,E,w,C,L){let P=w.fog,D=C.geometry,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?w.environment:null,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,B=t.get(b.envMap||U,z),X=d[b.type],G=i.precision;b.precision!==null&&(G=i.getMaxPrecision(b.precision),G!==b.precision&&Ht("WebGLProgram.getParameters:",b.precision,"not supported, using",G,"instead."));let K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=K!==void 0?K.length:0,lt=0;D.morphAttributes.position!==void 0&&(lt=1),D.morphAttributes.normal!==void 0&&(lt=2),D.morphAttributes.color!==void 0&&(lt=3);let st,H,it,ht;if(X){let wt=tn[X];st=wt.vertexShader,H=wt.fragmentShader}else{st=b.vertexShader,H=b.fragmentShader;let wt=o.getVertexShaderStage(b),re=o.getFragmentShaderStage(b);o.update(b,wt,re),it=wt.id,ht=re.id}let Et=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),Dt=C.isInstancedMesh===!0,de=C.isBatchedMesh===!0,Gt=!!b.map,Qt=!!b.matcap,ie=!!B,Q=ie&&B.isPMREMTexture===!0,dt=!!b.aoMap,et=!!b.lightMap,pt=!!b.bumpMap&&b.wireframe===!1,bt=!!b.normalMap,Wt=!!b.displacementMap,Pt=!!b.emissiveMap,Kt=!!b.metalnessMap,$t=!!b.roughnessMap,se=b.anisotropy>0,k=b.clearcoat>0,fe=b.diffuseRoughness>0,Ot=b.dispersion>0,te=b.retroreflectivity>0,at=b.iridescence>0,ge=b.sheen>0,Bt=b.transmission>0,Vt=se&&!!b.anisotropyMap,I=k&&!!b.clearcoatMap,T=k&&!!b.clearcoatNormalMap,V=k&&!!b.clearcoatRoughnessMap,nt=fe&&!!b.diffuseRoughnessMap,Z=at&&!!b.iridescenceMap,mt=at&&!!b.iridescenceThicknessMap,vt=ge&&!!b.sheenColorMap,Y=ge&&!!b.sheenRoughnessMap,J=!!b.specularMap,xt=!!b.specularColorMap,Ct=!!b.specularIntensityMap,N=Bt&&!!b.transmissionMap,$=Bt&&!!b.thicknessMap,ot=!!b.gradientMap,ft=!!b.alphaMap,_t=b.alphaTest>0,St=!!b.alphaHash,Xt=!!b.extensions,ct=Ci;b.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(ct=s.toneMapping);let ne=Q?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,kt={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:st,fragmentShader:H,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:G,batching:de,batchingColor:de&&C._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&C.instanceColor!==null,instancingMorph:Dt&&C.morphTexture!==null,outputColorSpace:Et===null?s.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:Qt,envMap:ie,envMapMode:ie&&B.mapping,envMapPMREM:Q,envMapMaxLod:Q?ne.length-1:null,envMapSize:Q?ne[0].width:null,aoMap:dt,lightMap:et,bumpMap:pt,normalMap:bt,displacementMap:Wt,emissiveMap:Pt,normalMapObjectSpace:bt&&b.normalMapType===sd,normalMapTangentSpace:bt&&b.normalMapType===pc,packedNormalMap:bt&&b.normalMapType===pc&&cv(b.normalMap.format),metalnessMap:Kt,roughnessMap:$t,anisotropy:se,anisotropyMap:Vt,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:fe,diffuseRoughnessMap:nt,dispersion:Ot,retroreflection:te,iridescence:at,iridescenceMap:Z,iridescenceThicknessMap:mt,sheen:ge,sheenColorMap:vt,sheenRoughnessMap:Y,specularMap:J,specularColorMap:xt,specularIntensityMap:Ct,transmission:Bt,transmissionMap:N,thicknessMap:$,gradientMap:ot,opaque:b.transparent===!1&&b.blending===Zs&&b.alphaToCoverage===!1,alphaMap:ft,alphaTest:_t,alphaHash:St,combine:b.combine,mapUv:Gt&&f(b.map.channel),aoMapUv:dt&&f(b.aoMap.channel),lightMapUv:et&&f(b.lightMap.channel),bumpMapUv:pt&&f(b.bumpMap.channel),normalMapUv:bt&&f(b.normalMap.channel),displacementMapUv:Wt&&f(b.displacementMap.channel),emissiveMapUv:Pt&&f(b.emissiveMap.channel),metalnessMapUv:Kt&&f(b.metalnessMap.channel),roughnessMapUv:$t&&f(b.roughnessMap.channel),anisotropyMapUv:Vt&&f(b.anisotropyMap.channel),clearcoatMapUv:I&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(b.sheenRoughnessMap.channel),specularMapUv:J&&f(b.specularMap.channel),specularColorMapUv:xt&&f(b.specularColorMap.channel),specularIntensityMapUv:Ct&&f(b.specularIntensityMap.channel),transmissionMapUv:N&&f(b.transmissionMap.channel),thicknessMapUv:$&&f(b.thicknessMap.channel),alphaMapUv:ft&&f(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(bt||se),vertexNormals:!!D.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Gt||ft),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||D.attributes.normal===void 0&&bt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&ue.getTransfer(b.map.colorSpace)===_e,decodeVideoTextureEmissive:Pt&&b.emissiveMap.isVideoTexture===!0&&ue.getTransfer(b.emissiveMap.colorSpace)===_e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ce,flipSided:b.side===Ve,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xt&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&b.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function v(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)S.push(E),S.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(p(S,b),g(S,b)),S.push(b.customProgramCacheKey),S.join()}function p(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function g(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let S=d[b.type],E;if(S){let w=tn[S];E=Md.clone(w.uniforms)}else E=b.uniforms;return E}function M(b,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new av(s,S,b,n),c.push(E),h.set(S,E)),E}function _(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function A(b){o.remove(b)}function y(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:y}}function hv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function uv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Vd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,p,g){let x=s[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},s[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=p,x.group=g),t++,x}function l(d,f,m,v,p,g,x){x.reversedDepth===!0&&(p=-p);let M=o(d,f,m,v,p,g);m.transmission>0?i.push(M):m.transparent===!0?n.push(M):e.push(M)}function c(d,f,m,v,p,g){let x=o(d,f,m,v,p,g);m.transmission>0?i.unshift(x):m.transparent===!0?n.unshift(x):e.unshift(x)}function h(d,f){e.length>1&&e.sort(d||uv),i.length>1&&i.sort(f||Vd),n.length>1&&n.sort(f||Vd)}function u(){for(let d=t,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function dv(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Hd,s.set(i,[a])):n>=r.length?(a=new Hd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function fv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ft};break;case"SpotLight":e={position:new F,direction:new F,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function pv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var mv=0;function gv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function bv(s){let t=new fv,e=pv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new F,r=new ee,a=new ee;function o(c){let h=0,u=0,d=0,f=0,m=0,v=0,p=0,g=0,x=0,M=0,_=0,A=0,y=0,b=0,S=0,E=0;c.sort(gv);for(let C=0,L=c.length;C<L;C++){let P=c[C],D=P.color,U=P.intensity,z=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zn?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*U,u+=D.g*U,d+=D.b*U;else if(P.isSunLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,K=e.get(P);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=K,i.sunShadowMap[m]=B;let rt=G.getViewportCount();for(let lt=0;lt<rt;lt++)i.sunShadowMatrix[v+lt]=G.getMatrix(lt),i.sunShadowCascade[v+lt]=G._cascadeData[lt];v+=rt,m++}i.sun[f]=X,f++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,K=e.get(P);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,i.directionalShadow[p]=K,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=P.shadow.matrix,A++}i.directional[p]=X,p++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(D).multiplyScalar(U),X.distance=z,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[x]=X;let G=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,G.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[x]=G.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=B,b++}x++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(D).multiplyScalar(U),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=X,M++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let G=P.shadow,K=e.get(P);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=P.shadow.matrix,y++}i.point[g]=X,g++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(U),X.groundColor.copy(P.groundColor).multiplyScalar(U),i.hemi[_]=X,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let w=i.hash;(w.sunLength!==f||w.directionalLength!==p||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==M||w.hemiLength!==_||w.numSunShadows!==m||w.numDirectionalShadows!==A||w.numPointShadows!==y||w.numSpotShadows!==b||w.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=p,i.spot.length=x,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,w.sunLength=f,w.directionalLength=p,w.pointLength=g,w.spotLength=x,w.rectAreaLength=M,w.hemiLength=_,w.numSunShadows=m,w.numDirectionalShadows=A,w.numPointShadows=y,w.numSpotShadows=b,w.numSpotMaps=S,i.version=mv++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let _=c[x];if(_.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(g),d++}else if(_.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Wd(s){let t=new bv(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Wd(s),t.set(n,[o])):r>=a.length?(o=new Wd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`,yv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Mv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],qd=new ee,na=new F,mh=new F;function Sv(s,t,e){let i=new Yi,n=new gt,r=new gt,a=new le,o=new mo,l=new go,c={},h=e.maxTextureSize,u={[kn]:Ve,[Ve]:kn,[Ce]:Ce},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:xv,fragmentShader:_v}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new oe;m.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Nt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let g=this.type;this.render=function(y,b,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Bu&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let E=s.getRenderTarget(),w=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),L=s.state;L.setBlending(ms),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==this.type;P&&b.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=y.length;D<U;D++){let z=y[D],B=z.shadow;if(B===void 0){Ht("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let X=B.getFrameExtents();n.multiply(X),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/X.x),n.x=r.x*X.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/X.y),n.y=r.y*X.y,B.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Js){if(z.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new $e(n.x,n.y,{format:zn,type:Ue,minFilter:Me,magFilter:Me,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new zi(n.x,n.y,Ke),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=Xi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ee,B.map.depthTexture.magFilter=Ee}else z.isPointLight?(B.map=new ys(n.x),B.map.depthTexture=new Lr(n.x,Si)):(B.map=new $e(n.x,n.y),B.map.depthTexture=new zi(n.x,n.y,Si)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=Xi,this.type===ps?(B.map.depthTexture.compareFunction=G?eh:th,B.map.depthTexture.minFilter=Me,B.map.depthTexture.magFilter=Me):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ee,B.map.depthTexture.magFilter=Ee);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();z.isPointLight!==!0&&B.updateMatrices(z,S);let rt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let lt=0;lt<K;lt++){let st=B.getCamera(lt);if(z.isPointLight){let H=B.camera,it=B.matrix,ht=z.distance||H.far;ht!==H.far&&(H.far=ht,H.updateProjectionMatrix()),na.setFromMatrixPosition(z.matrixWorld),H.position.copy(na),mh.copy(H.position),mh.add(yv[lt]),H.up.copy(Mv[lt]),H.lookAt(mh),H.updateMatrixWorld(),it.makeTranslation(-na.x,-na.y,-na.z),qd.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),B._frustum.setFromProjectionMatrix(qd,H.coordinateSystem,H.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,lt),s.clear();else{lt===0&&(s.setRenderTarget(B.map),s.clear());let H=B.getViewport(lt);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),L.viewport(a)}i=B.getFrustum(lt),_(b,S,st,z,rt,this.type)}B.isPointLightShadow!==!0&&this.type===Js&&x(B,S),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(E,w,C)};function x(y,b){let S=t.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new $e(n.x,n.y,{format:zn,type:Ue}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(b,null,S,d,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(b,null,S,f,v,null)}function M(y,b,S,E){let w=null,C=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)w=C;else if(w=S.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=w.uuid,P=b.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let U=D[P];U===void 0&&(U=w.clone(),D[P]=U,b.addEventListener("dispose",A)),w=U}if(w.visible=b.visible,w.wireframe=b.wireframe,E===Js?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:u[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=s.properties.get(w);L.light=S}return w}function _(y,b,S,E,w,C){if(y.visible===!1)return;if(y.layers.test(w)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===Js)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let D=t.update(y),U=y.material;if(Array.isArray(U)){let z=D.groups;for(let B=0,X=z.length;B<X;B++){let G=z[B],K=U[G.materialIndex];if(K&&K.visible){let rt=M(y,K,E,C);y.onBeforeShadow(s,y,b,S,D,rt,G),s.renderBufferDirect(S,null,D,rt,y,G),y.onAfterShadow(s,y,b,S,D,rt,G)}}}else if(U.visible){let z=M(y,U,E,C);y.onBeforeShadow(s,y,b,S,D,z,null),s.renderBufferDirect(S,null,D,z,y,null),y.onAfterShadow(s,y,b,S,D,z,null)}}let P=y.children;for(let D=0,U=P.length;D<U;D++)_(P[D],b,S,E,w,C)}function A(y){y.target.removeEventListener("dispose",A);for(let S in c){let E=c[S],w=y.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function wv(s,t){function e(){let N=!1,$=new le,ot=null,ft=new le(0,0,0,0);return{setMask:function(_t){ot!==_t&&!N&&(s.colorMask(_t,_t,_t,_t),ot=_t)},setLocked:function(_t){N=_t},setClear:function(_t,St,Xt,ct,ne){ne===!0&&(_t*=ct,St*=ct,Xt*=ct),$.set(_t,St,Xt,ct),ft.equals($)===!1&&(s.clearColor(_t,St,Xt,ct),ft.copy($))},reset:function(){N=!1,ot=null,ft.set(-1,0,0,0)}}}function i(){let N=!1,$=!1,ot=null,ft=null,_t=null;return{setReversed:function(St){if($!==St){let Xt=t.get("EXT_clip_control");St?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),$=St;let ct=_t;_t=null,this.setClear(ct)}},getReversed:function(){return $},setTest:function(St){St?ut(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(St){ot!==St&&!N&&(s.depthMask(St),ot=St)},setFunc:function(St){if($&&(St=pd[St]),ft!==St){switch(St){case Wa:s.depthFunc(s.NEVER);break;case qa:s.depthFunc(s.ALWAYS);break;case Xa:s.depthFunc(s.LESS);break;case Bs:s.depthFunc(s.LEQUAL);break;case Ka:s.depthFunc(s.EQUAL);break;case ja:s.depthFunc(s.GEQUAL);break;case $a:s.depthFunc(s.GREATER);break;case Ya:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=St}},setLocked:function(St){N=St},setClear:function(St){_t!==St&&(_t=St,$&&(St=1-St),s.clearDepth(St))},reset:function(){N=!1,ot=null,ft=null,_t=null,$=!1}}}function n(){let N=!1,$=null,ot=null,ft=null,_t=null,St=null,Xt=null,ct=null,ne=null;return{setTest:function(kt){N||(kt?ut(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(kt){$!==kt&&!N&&(s.stencilMask(kt),$=kt)},setFunc:function(kt,wt,re){(ot!==kt||ft!==wt||_t!==re)&&(s.stencilFunc(kt,wt,re),ot=kt,ft=wt,_t=re)},setOp:function(kt,wt,re){(St!==kt||Xt!==wt||ct!==re)&&(s.stencilOp(kt,wt,re),St=kt,Xt=wt,ct=re)},setLocked:function(kt){N=kt},setClear:function(kt){ne!==kt&&(s.clearStencil(kt),ne=kt)},reset:function(){N=!1,$=null,ot=null,ft=null,_t=null,St=null,Xt=null,ct=null,ne=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],v=null,p=!1,g=null,x=null,M=null,_=null,A=null,y=null,b=null,S=new Ft(0,0,0),E=0,w=!1,C=null,L=null,P=null,D=null,U=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=X>=2);let K=null,rt={},lt=s.getParameter(s.SCISSOR_BOX),st=s.getParameter(s.VIEWPORT),H=new le().fromArray(lt),it=new le().fromArray(st);function ht(N,$,ot,ft){let _t=new Uint8Array(4),St=s.createTexture();s.bindTexture(N,St),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<ot;Xt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D($+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return St}let Et={};Et[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(s.DEPTH_TEST),a.setFunc(Bs),bt(!1),Wt(Nl),ut(s.CULL_FACE),et(ms);function ut(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function de(N,$){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===$&&d[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),d[s.DRAW_FRAMEBUFFER]=$,d[s.READ_FRAMEBUFFER]=$,!0):d[N]===$?!1:(s.bindFramebuffer(N,$),d[N]=$,!0)}function Gt(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function Qt(N,$){let ot=m,ft=!1;if(N){ot=f.get($),ot===void 0&&(ot=[],f.set($,ot));let _t=N.textures;if(ot.length!==_t.length||ot[0]!==s.COLOR_ATTACHMENT0){for(let St=0,Xt=_t.length;St<Xt;St++)ot[St]=s.COLOR_ATTACHMENT0+St;ot.length=_t.length,ft=!0}}else ot[0]!==s.BACK&&(ot[0]=s.BACK,ft=!0);ft&&s.drawBuffers(ot)}function ie(N){return v!==N?(s.useProgram(N),v=N,!0):!1}let Q={[bs]:s.FUNC_ADD,[zu]:s.FUNC_SUBTRACT,[Gu]:s.FUNC_REVERSE_SUBTRACT};Q[Vu]=s.MIN,Q[Hu]=s.MAX;let dt={[yi]:s.ZERO,[ii]:s.ONE,[Co]:s.SRC_COLOR,[jr]:s.SRC_ALPHA,[$u]:s.SRC_ALPHA_SATURATE,[Ku]:s.DST_COLOR,[qu]:s.DST_ALPHA,[Wu]:s.ONE_MINUS_SRC_COLOR,[On]:s.ONE_MINUS_SRC_ALPHA,[ju]:s.ONE_MINUS_DST_COLOR,[Xu]:s.ONE_MINUS_DST_ALPHA,[Yu]:s.CONSTANT_COLOR,[Ju]:s.ONE_MINUS_CONSTANT_COLOR,[Zu]:s.CONSTANT_ALPHA,[Qu]:s.ONE_MINUS_CONSTANT_ALPHA};function et(N,$,ot,ft,_t,St,Xt,ct,ne,kt){if(N===ms){p===!0&&(Dt(s.BLEND),p=!1);return}if(p===!1&&(ut(s.BLEND),p=!0),N!==Gi){if(N!==g||kt!==w){if((x!==bs||A!==bs)&&(s.blendEquation(s.FUNC_ADD),x=bs,A=bs),kt)switch(N){case Zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gs:s.blendFunc(s.ONE,s.ONE);break;case Ul:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:qt("WebGLState: Invalid blending: ",N);break}else switch(N){case Zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ul:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",N);break}M=null,_=null,y=null,b=null,S.set(0,0,0),E=0,g=N,w=kt}return}_t=_t||$,St=St||ot,Xt=Xt||ft,($!==x||_t!==A)&&(s.blendEquationSeparate(Q[$],Q[_t]),x=$,A=_t),(ot!==M||ft!==_||St!==y||Xt!==b)&&(s.blendFuncSeparate(dt[ot],dt[ft],dt[St],dt[Xt]),M=ot,_=ft,y=St,b=Xt),(ct.equals(S)===!1||ne!==E)&&(s.blendColor(ct.r,ct.g,ct.b,ne),S.copy(ct),E=ne),g=N,w=!1}function pt(N,$){N.side===Ce?Dt(s.CULL_FACE):ut(s.CULL_FACE);let ot=N.side===Ve;$&&(ot=!ot),bt(ot),N.blending===Zs&&N.transparent===!1?et(ms):et(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ft=N.stencilWrite;o.setTest(ft),ft&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function bt(N){C!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),C=N)}function Wt(N){N!==ku?(ut(s.CULL_FACE),N!==L&&(N===Nl?s.cullFace(s.BACK):N===Ou?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),L=N}function Pt(N){N!==P&&(B&&s.lineWidth(N),P=N)}function Kt(N,$,ot){N?(ut(s.POLYGON_OFFSET_FILL),(D!==$||U!==ot)&&(D=$,U=ot,a.getReversed()&&($=-$,ot=-ot),s.polygonOffset($,ot))):Dt(s.POLYGON_OFFSET_FILL)}function $t(N){N?ut(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function se(N){N===void 0&&(N=s.TEXTURE0+z-1),K!==N&&(s.activeTexture(N),K=N)}function k(N,$,ot){ot===void 0&&(K===null?ot=s.TEXTURE0+z-1:ot=K);let ft=rt[ot];ft===void 0&&(ft={type:void 0,texture:void 0},rt[ot]=ft),(ft.type!==N||ft.texture!==$)&&(K!==ot&&(s.activeTexture(ot),K=ot),s.bindTexture(N,$||Et[N]),ft.type=N,ft.texture=$)}function fe(){let N=rt[K];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ot(){try{s.compressedTexImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function te(){try{s.compressedTexImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function at(){try{s.texSubImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function ge(){try{s.texSubImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function Vt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function I(){try{s.texStorage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function T(){try{s.texStorage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function V(){try{s.texImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function nt(){try{s.texImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function Z(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function mt(N,$){u[N]!==$&&(s.pixelStorei(N,$),u[N]=$)}function vt(N){H.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),H.copy(N))}function Y(N){it.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),it.copy(N))}function J(N,$){let ot=c.get($);ot===void 0&&(ot=new WeakMap,c.set($,ot));let ft=ot.get(N);ft===void 0&&(ft=s.getUniformBlockIndex($,N.name),s.uniformBlockBinding($,ft,ft),ot.set(N,ft))}function xt(N,$,ot){let _t=c.get($).get(N);l[_t]!==ot&&(s.bindBufferBase(s.UNIFORM_BUFFER,_t,ot),l[_t]=ot)}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,rt={},d={},l={},f=new WeakMap,m=[],v=null,p=!1,g=null,x=null,M=null,_=null,A=null,y=null,b=null,S=new Ft(0,0,0),E=0,w=!1,C=null,L=null,P=null,D=null,U=null,H.set(0,0,s.canvas.width,s.canvas.height),it.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Dt,bindFramebuffer:de,getBoundFramebuffer:Gt,drawBuffers:Qt,useProgram:ie,setBlending:et,setMaterial:pt,setFlipSided:bt,setCullFace:Wt,setLineWidth:Pt,setPolygonOffset:Kt,setScissorTest:$t,activeTexture:se,bindTexture:k,unbindTexture:fe,compressedTexImage2D:Ot,compressedTexImage3D:te,texImage2D:V,texImage3D:nt,pixelStorei:mt,getParameter:Z,updateUBOMapping:J,uniformBlockBinding:xt,texStorage2D:I,texStorage3D:T,texSubImage2D:at,texSubImage3D:ge,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Vt,scissor:vt,viewport:Y,reset:Ct}}function Tv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,v=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return p?new OffscreenCanvas(I,T):Tr("canvas")}function x(I,T,V){let nt=1,Z=Vt(I);if((Z.width>V||Z.height>V)&&(nt=V/Math.max(Z.width,Z.height)),nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let mt=Math.floor(nt*Z.width),vt=Math.floor(nt*Z.height);d===void 0&&(d=g(mt,vt));let Y=T?g(mt,vt):d;return Y.width=mt,Y.height=vt,Y.getContext("2d").drawImage(I,0,0,mt,vt),Ht("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+mt+"x"+vt+")."),Y}else return"data"in I&&Ht("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),I;return I}function M(I){return I.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function _(I){s.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(I,T,V,nt,Z,mt=!1){if(I!==null){if(s[I]!==void 0)return s[I];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let vt;nt&&(vt=t.get("EXT_texture_norm16"),vt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===s.RED&&(V===s.FLOAT&&(Y=s.R32F),V===s.HALF_FLOAT&&(Y=s.R16F),V===s.UNSIGNED_BYTE&&(Y=s.R8),V===s.UNSIGNED_SHORT&&vt&&(Y=vt.R16_EXT),V===s.SHORT&&vt&&(Y=vt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.R8UI),V===s.UNSIGNED_SHORT&&(Y=s.R16UI),V===s.UNSIGNED_INT&&(Y=s.R32UI),V===s.BYTE&&(Y=s.R8I),V===s.SHORT&&(Y=s.R16I),V===s.INT&&(Y=s.R32I)),T===s.RG&&(V===s.FLOAT&&(Y=s.RG32F),V===s.HALF_FLOAT&&(Y=s.RG16F),V===s.UNSIGNED_BYTE&&(Y=s.RG8),V===s.UNSIGNED_SHORT&&vt&&(Y=vt.RG16_EXT),V===s.SHORT&&vt&&(Y=vt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RG8UI),V===s.UNSIGNED_SHORT&&(Y=s.RG16UI),V===s.UNSIGNED_INT&&(Y=s.RG32UI),V===s.BYTE&&(Y=s.RG8I),V===s.SHORT&&(Y=s.RG16I),V===s.INT&&(Y=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),V===s.UNSIGNED_INT&&(Y=s.RGB32UI),V===s.BYTE&&(Y=s.RGB8I),V===s.SHORT&&(Y=s.RGB16I),V===s.INT&&(Y=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),V===s.UNSIGNED_INT&&(Y=s.RGBA32UI),V===s.BYTE&&(Y=s.RGBA8I),V===s.SHORT&&(Y=s.RGBA16I),V===s.INT&&(Y=s.RGBA32I)),T===s.RGB&&(V===s.UNSIGNED_SHORT&&vt&&(Y=vt.RGB16_EXT),V===s.SHORT&&vt&&(Y=vt.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),T===s.RGBA){let J=mt?wr:ue.getTransfer(Z);V===s.FLOAT&&(Y=s.RGBA32F),V===s.HALF_FLOAT&&(Y=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Y=J===_e?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&vt&&(Y=vt.RGBA16_EXT),V===s.SHORT&&vt&&(Y=vt.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function b(I,T){let V;return I?T===null||T===Si||T===xs?V=s.DEPTH24_STENCIL8:T===Ke?V=s.DEPTH32F_STENCIL8:T===Qs&&(V=s.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Si||T===xs?V=s.DEPTH_COMPONENT24:T===Ke?V=s.DEPTH_COMPONENT32F:T===Qs&&(V=s.DEPTH_COMPONENT16),V}function S(I,T){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ee&&I.minFilter!==Me?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function E(I){let T=new WeakRef(I);i.get(I).__ref=T,m.add(T),v.register(I,T,T)}function w(I){let T=i.get(I).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function C(I){P(I.target)}function L(I){D(I.target)}function P(I){I.removeEventListener("dispose",C),w(I),z(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function D(I){I.removeEventListener("dispose",L),w(I),X(I)}function U(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):P(T))}m.clear(),u.clear()}function z(I){let T=i.get(I);if(T.__webglInit===void 0)return;let V=I.source,nt=f.get(V);if(nt){let Z=nt[T.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&B(I),Object.keys(nt).length===0&&f.delete(V)}i.remove(I)}function B(I){let T=i.get(I);s.deleteTexture(T.__webglTexture);let V=I.source,nt=f.get(V);delete nt[T.__cacheKey],a.memory.textures--}function X(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&P(V),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let mt=0;mt<T.__webglFramebuffer[Z].length;mt++)s.deleteFramebuffer(T.__webglFramebuffer[Z][mt]);else s.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)s.deleteFramebuffer(T.__webglFramebuffer[Z]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let nt=I.textures;for(let Z=0,mt=nt.length;Z<mt;Z++){let vt=i.get(nt[Z]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),a.memory.textures--),i.remove(nt[Z])}i.remove(I)}let G=0;function K(){G=0}function rt(){return G}function lt(I){G=I}function st(){let I=G;return I>=n.maxTextures&&Ht("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,I}function H(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function it(I,T){let V=i.get(I);if(I.isVideoTexture&&ge(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let nt=I.image;if(nt===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{et(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function ht(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){et(V,I,T);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function Et(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){et(V,I,T);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function ut(I,T){let V=i.get(I);if(I.version>0&&V.__version!==I.version){pt(V,I,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}let Dt={[qi]:s.REPEAT,[li]:s.CLAMP_TO_EDGE,[Ja]:s.MIRRORED_REPEAT},de={[Ee]:s.NEAREST,[Po]:s.NEAREST_MIPMAP_NEAREST,[Kl]:s.NEAREST_MIPMAP_LINEAR,[Me]:s.LINEAR,[id]:s.LINEAR_MIPMAP_NEAREST,[Mi]:s.LINEAR_MIPMAP_LINEAR},Gt={[ad]:s.NEVER,[ih]:s.ALWAYS,[od]:s.LESS,[th]:s.LEQUAL,[cd]:s.EQUAL,[eh]:s.GEQUAL,[ld]:s.GREATER,[hd]:s.NOTEQUAL};function Qt(I,T){let V=T.magFilter,nt=T.minFilter;if(T.type===Ke&&T.format!==Xi&&T.format!==Zi&&t.has("OES_texture_float_linear")===!1&&((V!==Ee||nt!==Ee&&nt!==Po)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ee,nt=nt!==Ee&&nt!==Me&&T.mipmaps.length>0?Po:Ee),s.texParameteri(I,s.TEXTURE_WRAP_S,Dt[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Dt[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Dt[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,de[V]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,de[nt]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Gt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ee||T.minFilter!==Kl&&T.minFilter!==Mi||T.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ie(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),E(T));let nt=T.source,Z=f.get(nt);Z===void 0&&(Z={},f.set(nt,Z));let mt=H(T);if(mt!==I.__cacheKey){Z[mt]===void 0&&(Z[mt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Z[mt].usedTimes++;let vt=Z[I.__cacheKey];vt!==void 0&&(Z[I.__cacheKey].usedTimes--,vt.usedTimes===0&&B(T)),I.__cacheKey=mt,I.__webglTexture=Z[mt].texture}return V}function Q(I,T,V){return Math.floor(Math.floor(I/V)/T)}function dt(I,T,V,nt){let mt=I.updateRanges;if(mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,V,nt,T.data);else{mt.sort((Ct,N)=>Ct.start-N.start);let vt=0;for(let Ct=1;Ct<mt.length;Ct++){let N=mt[vt],$=mt[Ct],ot=N.start+N.count,ft=Q($.start,T.width,4),_t=Q(N.start,T.width,4);$.start<=ot+1&&ft===_t&&Q($.start+$.count-1,T.width,4)===ft?N.count=Math.max(N.count,$.start+$.count-N.start):(++vt,mt[vt]=$)}mt.length=vt+1;let Y=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),xt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Ct=0,N=mt.length;Ct<N;Ct++){let $=mt[Ct],ot=Math.floor($.start/4),ft=Math.ceil($.count/4),_t=ot%T.width,St=Math.floor(ot/T.width),Xt=ft,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(s.UNPACK_SKIP_ROWS,St),e.texSubImage2D(s.TEXTURE_2D,0,_t,St,Xt,ct,V,nt,T.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt)}}function et(I,T,V){let nt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=s.TEXTURE_3D);let Z=ie(I,T),mt=T.source;e.bindTexture(nt,I.__webglTexture,s.TEXTURE0+V);let vt=i.get(mt);if(mt.version!==vt.__version||Z===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ct=ue.getPrimaries(ue.workingColorSpace),ne=T.colorSpace===Pi?null:ue.getPrimaries(T.colorSpace),kt=T.colorSpace===Pi||ct===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let J=x(T.image,!1,n.maxTextureSize);J=Bt(T,J);let xt=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),N=y(T.internalFormat,xt,Ct,T.normalized,T.colorSpace,T.isVideoTexture);Qt(nt,T);let $,ot=T.mipmaps,ft=T.isVideoTexture!==!0,_t=vt.__version===void 0||Z===!0,St=mt.dataReady,Xt=S(T,J);if(T.isDepthTexture)N=b(T.format===Zi,T.type),_t&&(ft?e.texStorage2D(s.TEXTURE_2D,1,N,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,N,J.width,J.height,0,xt,Ct,null));else if(T.isDataTexture)if(ot.length>0){ft&&_t&&e.texStorage2D(s.TEXTURE_2D,Xt,N,ot[0].width,ot[0].height);for(let ct=0,ne=ot.length;ct<ne;ct++)$=ot[ct],ft?St&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,$.width,$.height,xt,Ct,$.data):e.texImage2D(s.TEXTURE_2D,ct,N,$.width,$.height,0,xt,Ct,$.data);T.generateMipmaps=!1}else ft?(_t&&e.texStorage2D(s.TEXTURE_2D,Xt,N,J.width,J.height),St&&dt(T,J,xt,Ct)):e.texImage2D(s.TEXTURE_2D,0,N,J.width,J.height,0,xt,Ct,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Xt,N,ot[0].width,ot[0].height,J.depth);for(let ct=0,ne=ot.length;ct<ne;ct++)if($=ot[ct],T.format!==pi)if(xt!==null)if(ft){if(St)if(T.layerUpdates.size>0){let kt=ch($.width,$.height,T.format,T.type);for(let wt of T.layerUpdates){let re=$.data.subarray(wt*kt/$.data.BYTES_PER_ELEMENT,(wt+1)*kt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,wt,$.width,$.height,1,xt,re)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,J.depth,xt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,N,$.width,$.height,J.depth,0,$.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?St&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,J.depth,xt,Ct,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,N,$.width,$.height,J.depth,0,xt,Ct,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ft&&_t&&e.texStorage2D(s.TEXTURE_2D,Xt,N,ot[0].width,ot[0].height);for(let ct=0,ne=ot.length;ct<ne;ct++)$=ot[ct],T.format!==pi?xt!==null?ft?St&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,$.width,$.height,xt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,N,$.width,$.height,0,$.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?St&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,$.width,$.height,xt,Ct,$.data):e.texImage2D(s.TEXTURE_2D,ct,N,$.width,$.height,0,xt,Ct,$.data)}else if(T.isDataArrayTexture)if(ft){if(_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Xt,N,J.width,J.height,J.depth),St)if(T.layerUpdates.size>0){let ct=ch(J.width,J.height,T.format,T.type);for(let ne of T.layerUpdates){let kt=J.data.subarray(ne*ct/J.data.BYTES_PER_ELEMENT,(ne+1)*ct/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,J.width,J.height,1,xt,Ct,kt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,xt,Ct,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,J.width,J.height,J.depth,0,xt,Ct,J.data);else if(T.isData3DTexture)ft?(_t&&e.texStorage3D(s.TEXTURE_3D,Xt,N,J.width,J.height,J.depth),St&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,xt,Ct,J.data)):e.texImage3D(s.TEXTURE_3D,0,N,J.width,J.height,J.depth,0,xt,Ct,J.data);else if(T.isFramebufferTexture){if(_t)if(ft)e.texStorage2D(s.TEXTURE_2D,Xt,N,J.width,J.height);else{let ct=J.width,ne=J.height;for(let kt=0;kt<Xt;kt++)e.texImage2D(s.TEXTURE_2D,kt,N,ct,ne,0,xt,Ct,null),ct>>=1,ne>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ct=s.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ct){ct.appendChild(J),u.add(T),ct.onpaint=re=>{let ke=re.changedElements;for(let Li of u)ke.includes(Li.image)&&(Li.needsUpdate=!0)},ct.requestPaint();return}let ne;try{ne=ct.getElementImageDefaultSize(J)}catch(re){if(re.name!=="InvalidStateError")throw re;ct.requestPaint();return}let kt=Math.ceil(ne.width),wt=Math.ceil(ne.height);if(kt===0||wt===0)return;(_t||I.__width!==kt||I.__height!==wt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,kt,wt,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=kt,I.__height=wt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:kt,height:wt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ft&&_t){let ct=Vt(ot[0]);e.texStorage2D(s.TEXTURE_2D,Xt,N,ct.width,ct.height)}for(let ct=0,ne=ot.length;ct<ne;ct++)$=ot[ct],ft?St&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,xt,Ct,$):e.texImage2D(s.TEXTURE_2D,ct,N,xt,Ct,$);T.generateMipmaps=!1}else if(ft){if(_t){let ct=Vt(J);e.texStorage2D(s.TEXTURE_2D,Xt,N,ct.width,ct.height)}St&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Ct,J)}else e.texImage2D(s.TEXTURE_2D,0,N,xt,Ct,J);M(T)&&T.mipmapsAutoUpdate===!0&&_(nt),vt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function pt(I,T,V){if(T.image.length!==6)return;let nt=ie(I,T),Z=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+V);let mt=i.get(Z);if(Z.version!==mt.__version||nt===!0){e.activeTexture(s.TEXTURE0+V);let vt=ue.getPrimaries(ue.workingColorSpace),Y=T.colorSpace===Pi?null:ue.getPrimaries(T.colorSpace),J=T.colorSpace===Pi||vt===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let xt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ct=T.image[0]&&T.image[0].isDataTexture,N=[];for(let wt=0;wt<6;wt++)!xt&&!Ct?N[wt]=x(T.image[wt],!0,n.maxCubemapSize):N[wt]=Ct?T.image[wt].image:T.image[wt],N[wt]=Bt(T,N[wt]);let $=N[0],ot=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),_t=y(T.internalFormat,ot,ft,T.normalized,T.colorSpace),St=T.isVideoTexture!==!0,Xt=mt.__version===void 0||nt===!0,ct=Z.dataReady,ne=S(T,$);Qt(s.TEXTURE_CUBE_MAP,T);let kt;if(T.isDepthTexture){if(_t=b(T.format===Zi,T.type),Xt)if(St)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,_t,$.width,$.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,$.width,$.height,0,ot,ft,null)}else if(xt){St&&Xt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ne,_t,$.width,$.height);for(let wt=0;wt<6;wt++){kt=N[wt].mipmaps;for(let re=0;re<kt.length;re++){let ke=kt[re];T.format!==pi?ot!==null?St?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,0,0,ke.width,ke.height,ot,ke.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,_t,ke.width,ke.height,0,ke.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,0,0,ke.width,ke.height,ot,ft,ke.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,_t,ke.width,ke.height,0,ot,ft,ke.data)}}}else{if(kt=T.mipmaps,St&&Xt){kt.length>0&&ne++;let wt=Vt(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ne,_t,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Ct){St?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,N[wt].width,N[wt].height,ot,ft,N[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,N[wt].width,N[wt].height,0,ot,ft,N[wt].data);for(let re=0;re<kt.length;re++){let Li=kt[re].image[wt].image;St?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,0,0,Li.width,Li.height,ot,ft,Li.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,_t,Li.width,Li.height,0,ot,ft,Li.data)}}else{St?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ot,ft,N[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,ot,ft,N[wt]);for(let re=0;re<kt.length;re++){let ke=kt[re];St?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,0,0,ot,ft,ke.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,_t,ot,ft,ke.image[wt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),mt.__version=Z.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function bt(I,T,V,nt,Z,mt){let vt=r.convert(V.format,V.colorSpace),Y=r.convert(V.type),J=y(V.internalFormat,vt,Y,V.normalized,V.colorSpace),xt=i.get(T),Ct=i.get(V);if(Ct.__renderTarget=T,!xt.__hasExternalTextures){let N=Math.max(1,T.width>>mt),$=Math.max(1,T.height>>mt);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,mt,J,N,$,T.depth,0,vt,Y,null):e.texImage2D(Z,mt,J,N,$,0,vt,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),at(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,Z,Ct.__webglTexture,0,te(T)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,Z,Ct.__webglTexture,mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wt(I,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){let nt=T.depthTexture,Z=nt&&nt.isDepthTexture?nt.type:null,mt=b(T.stencilBuffer,Z),vt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;at(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te(T),mt,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,te(T),mt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,mt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,I)}else{let nt=T.textures;for(let Z=0;Z<nt.length;Z++){let mt=nt[Z],vt=r.convert(mt.format,mt.colorSpace),Y=r.convert(mt.type),J=y(mt.internalFormat,vt,Y,mt.normalized,mt.colorSpace);at(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te(T),J,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,te(T),J,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,J,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(I,T,V){let nt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(T.depthTexture);Z.__renderTarget=T;let mt=nt?T.depthTexture.image[0]:T.depthTexture.image;(!Z.__webglTexture||mt.width!==T.width||mt.height!==T.height)&&(mt.width=T.width,mt.height=T.height,T.depthTexture.needsUpdate=!0),nt?ut(T.depthTexture,0):it(T.depthTexture,0);let vt=Z.__webglTexture,Y=te(T),J=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,xt=T.depthTexture.format===Zi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Xi)at(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,J,vt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,xt,J,vt,0);else if(T.depthTexture.format===Zi)at(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,J,vt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,xt,J,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(I){let T=i.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let nt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){let Z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",Z)};nt.addEventListener("dispose",Z),T.__depthDisposeCallback=Z}T.__boundDepthTexture=nt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let nt=0;nt<6;nt++)Pt(T.__webglFramebuffer[nt],I,nt);else I.texture.mipmaps.length>0?Pt(T.__webglFramebuffer[0],I,0):Pt(T.__webglFramebuffer,I,0);else if(V){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=s.createRenderbuffer(),Wt(T.__webglDepthbuffer[nt],I,!1);else{let Z=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,mt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Wt(T.__webglDepthbuffer,I,!1);else{let Z=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(I,T,V){let nt=i.get(I);T!==void 0&&bt(nt.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Kt(I)}function se(I){let T=I.texture,V=i.get(I),nt=i.get(T);I.addEventListener("dispose",L),E(I);let Z=I.textures,mt=I.isWebGLCubeRenderTarget===!0,vt=Z.length>1;if(vt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=T.version,a.memory.textures++),mt){V.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){V.__webglFramebuffer[Y]=[];for(let J=0;J<T.mipmaps.length;J++)V.__webglFramebuffer[Y][J]=s.createFramebuffer()}else V.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)V.__webglFramebuffer[Y]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(vt)for(let Y=0,J=Z.length;Y<J;Y++){let xt=i.get(Z[Y]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&at(I)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let J=Z[Y];V.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[Y]);let xt=r.convert(J.format,J.colorSpace),Ct=r.convert(J.type),N=y(J.internalFormat,xt,Ct,J.normalized,J.colorSpace,I.isXRRenderTarget===!0),$=te(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,N,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,V.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Wt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(mt){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),Qt(s.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)bt(V.__webglFramebuffer[Y][J],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else bt(V.__webglFramebuffer[Y],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);M(T)?_(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let Y=0,J=Z.length;Y<J;Y++){let xt=Z[Y],Ct=i.get(xt),N=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,Ct.__webglTexture),Qt(N,xt),bt(V.__webglFramebuffer,I,xt,s.COLOR_ATTACHMENT0+Y,N,0),M(xt)&&_(N)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Y=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,nt.__webglTexture),Qt(Y,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)bt(V.__webglFramebuffer[J],I,T,s.COLOR_ATTACHMENT0,Y,J);else bt(V.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,Y,0);M(T)?_(Y):T.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Kt(I)}function k(I){let T=I.textures;for(let V=0,nt=T.length;V<nt;V++){let Z=T[V];if(M(Z)&&Z.mipmapsAutoUpdate===!0){let mt=A(I),vt=i.get(Z).__webglTexture;e.bindTexture(mt,vt),_(mt),e.unbindTexture()}}}let fe=[];function Ot(I){if(I.samples>0){if(at(I)===!1){let T=I.textures,V=I.width,nt=I.height,Z=s.COLOR_BUFFER_BIT,mt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=i.get(I),Y=T.length>1;if(Y)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let Ct=i.get(T[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,V,nt,0,0,V,nt,Z,s.NEAREST),l===!0&&(fe.length=0,fe.push(s.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&fe.push(mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let Ct=i.get(T[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function te(I){return Math.min(n.maxSamples,I.samples)}function at(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ge(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Bt(I,T){let V=I.colorSpace,nt=I.format,Z=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Bi&&V!==Pi&&(ue.getTransfer(V)===_e?(nt!==pi||Z!==fi)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",V)),T}function Vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=K,this.getTextureUnits=rt,this.setTextureUnits=lt,this.setTexture2D=it,this.setTexture2DArray=ht,this.setTexture3D=Et,this.setTextureCube=ut,this.rebindTextures=$t,this.setupRenderTarget=se,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=at,this.dispose=U}function Av(s,t){function e(i,n=Pi){let r,a=ue.getTransfer(n);if(i===fi)return s.UNSIGNED_BYTE;if(i===Lo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Do)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Yl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Jl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===jl)return s.BYTE;if(i===$l)return s.SHORT;if(i===Qs)return s.UNSIGNED_SHORT;if(i===Io)return s.INT;if(i===Si)return s.UNSIGNED_INT;if(i===Ke)return s.FLOAT;if(i===Ue)return s.HALF_FLOAT;if(i===Zl)return s.ALPHA;if(i===Ql)return s.RGB;if(i===pi)return s.RGBA;if(i===Xi)return s.DEPTH_COMPONENT;if(i===Zi)return s.DEPTH_STENCIL;if(i===Fo)return s.RED;if(i===No)return s.RED_INTEGER;if(i===zn)return s.RG;if(i===Uo)return s.RG_INTEGER;if(i===ko)return s.RGBA_INTEGER;if(i===Yr||i===Jr||i===Zr||i===Qr)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oo||i===Bo||i===zo||i===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vo||i===Ho||i===Wo||i===qo||i===Xo||i===ta||i===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vo||i===Ho)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qo)return r.COMPRESSED_R11_EAC;if(i===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ta)return r.COMPRESSED_RG11_EAC;if(i===Ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jo||i===$o||i===Yo||i===Jo||i===Zo||i===Qo||i===tc||i===ec||i===ic||i===nc||i===sc||i===rc||i===ac||i===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$o)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ic)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ac)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cc||i===lc||i===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===cc)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===dc||i===ea||i===fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:Ev,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new Je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Ki{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new Sh,g={},x=e.getContextAttributes(),M=null,_=null,A=[],y=[],b=new gt,S=null,E=null,w=new Ge;w.viewport=new le;let C=new Ge;C.viewport=new le;let L=[w,C],P=new Eo,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let it=A[H];return it===void 0&&(it=new Vs,A[H]=it),it.getTargetRaySpace()},this.getControllerGrip=function(H){let it=A[H];return it===void 0&&(it=new Vs,A[H]=it),it.getGripSpace()},this.getHand=function(H){let it=A[H];return it===void 0&&(it=new Vs,A[H]=it),it.getHandSpace()};function z(H){let it=y.indexOf(H.inputSource);if(it===-1)return;let ht=A[it];ht!==void 0&&(ht.update(H.inputSource,H.frame,c||a),ht.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",X);for(let H=0;H<A.length;H++){let it=y[H];it!==null&&(y[H]=null,A[H].disconnect(it))}D=null,U=null,p.reset();for(let H in g)delete g[H];if(t.setRenderTarget(M),f=null,d=null,u=null,n=null,_=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),E!==null){let H=E.camera;H.fov=E.fov,H.zoom=E.zoom,H.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(H){if(n=H,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",B),n.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Et=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?Zi:Xi,Et=x.stencil?xs:Si);let Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Dt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new $e(d.textureWidth,d.textureHeight,{format:pi,type:fi,depthTexture:new zi(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,ht),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new $e(f.framebufferWidth,f.framebufferHeight,{format:pi,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),st.setContext(n),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(H){for(let it=0;it<H.removed.length;it++){let ht=H.removed[it],Et=y.indexOf(ht);Et>=0&&(y[Et]=null,A[Et].disconnect(ht))}for(let it=0;it<H.added.length;it++){let ht=H.added[it],Et=y.indexOf(ht);if(Et===-1){for(let Dt=0;Dt<A.length;Dt++)if(Dt>=y.length){y.push(ht),Et=Dt;break}else if(y[Dt]===null){y[Dt]=ht,Et=Dt;break}if(Et===-1)break}let ut=A[Et];ut&&ut.connect(ht)}}function G(H,it){it===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(it.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(n===null)return;let it=H.near,ht=H.far;p.texture!==null&&(p.depthNear>0&&(it=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),P.near=C.near=w.near=it,P.far=C.far=w.far=ht,(D!==P.near||U!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,U=P.far),P.layers.mask=H.layers.mask|6,w.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Et=H.parent,ut=P.cameras;G(P,Et);for(let Dt=0;Dt<ut.length;Dt++)G(ut[Dt],Et);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),E===null&&H.isPerspectiveCamera&&(E={camera:H,fov:H.fov,zoom:H.zoom}),K(H,P,Et)};function K(H,it,ht){ht===null?H.matrix.copy(it.matrixWorld):(H.matrix.copy(ht.matrixWorld),H.matrix.invert(),H.matrix.multiply(it.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(it.projectionMatrix),H.projectionMatrixInverse.copy(it.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Er*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(H){return g[H]};let rt=null;function lt(H,it){if(h=it.getViewerPose(c||a),m=it,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Et=!1;ht.length!==P.cameras.length&&(P.cameras.length=0,Et=!0);for(let Gt=0;Gt<ht.length;Gt++){let Qt=ht[Gt],ie=null;if(f!==null)ie=f.getViewport(Qt);else{let dt=u.getViewSubImage(d,Qt);ie=dt.viewport,Gt===0&&(t.setRenderTargetTextures(_,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(_))}let Q=L[Gt];Q===void 0&&(Q=new Ge,Q.layers.enable(Gt),Q.viewport=new le,L[Gt]=Q),Q.matrix.fromArray(Qt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Qt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ie.x,ie.y,ie.width,ie.height),Gt===0&&(P.matrix.copy(Q.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Et===!0&&P.cameras.push(Q)}let ut=n.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Gt=u.getDepthInformation(ht[0]);Gt&&Gt.isValid&&Gt.texture&&p.init(Gt,n.renderState)}if(ut&&ut.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Gt=0;Gt<ht.length;Gt++){let Qt=ht[Gt].camera;if(Qt){let ie=g[Qt];ie||(ie=new Dr,g[Qt]=ie);let Q=u.getCameraImage(Qt);ie.sourceTexture=Q}}}}for(let ht=0;ht<A.length;ht++){let Et=y[ht],ut=A[ht];Et!==null&&ut!==void 0&&ut.update(Et,it,c||a)}rt&&rt(H,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),m=null}let st=new Xd;st.setAnimationLoop(lt),this.setAnimationLoop=function(H){rt=H},this.dispose=function(){}}},Cv=new ee,nf=new Jt;nf.set(-1,0,0,0,1,0,0,0,1);function Pv(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,rh(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,x,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ve&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ve&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=t.get(g),M=x.envMap,_=x.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(nf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ve&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Iv(s,t,e,i){let n={},r={};function a(x,M){let _=M.program;i.uniformBlockBinding(x,_,n[x.id])}function o(x,M){let _=n[x.id];_===void 0&&(m(x),_=l(x),n[x.id]=_,x.addEventListener("dispose",p));let A=M.program;i.updateUBOMapping(x,A);let y=t.render.frame;r[x.id]!==y&&(c(x),r[x.id]=y)}function l(x){let M=s.createBuffer(),_=x.__size,A=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,A),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(x){let M=n[x.id],_=x.uniforms,A=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let y=0,b=_.length;y<b;y++){let S=_[y];if(Array.isArray(S))for(let E=0,w=S.length;E<w;E++)h(S[E],y,E,A);else h(S,y,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,M,_,A){if(d(x,M,_,A)===!0){let y=x.__offset,b=x.value;if(Array.isArray(b)){let S=0;for(let E=0;E<b.length;E++){let w=b[E],C=v(w,!0);u(w,x.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,x.__data)}}function u(x,M,_){typeof x=="number"||typeof x=="boolean"?M[_]=x:x.isMatrix3?(M[_]=x.elements[0],M[_+1]=x.elements[1],M[_+2]=x.elements[2],M[_+3]=0,M[_+4]=x.elements[3],M[_+5]=x.elements[4],M[_+6]=x.elements[5],M[_+7]=0,M[_+8]=x.elements[6],M[_+9]=x.elements[7],M[_+10]=x.elements[8],M[_+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-_),_):x.toArray(M,_)}function d(x,M,_,A){let y=x.value,b=M+"_"+_;if(Array.isArray(y)){A[b]===void 0&&(A[b]=[]);let S=A[b],E=!1;for(let w=0;w<y.length;w++)f(y[w],S,w)===!0&&(E=!0);return E}return f(y,A,b)}function f(x,M,_){if(M[_]===void 0)return typeof x=="number"||typeof x=="boolean"?M[_]=x:ArrayBuffer.isView(x)?M[_]=x.slice():M[_]=x.clone(),!0;{let A=M[_];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return M[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function m(x){let M=x.uniforms,_=0,A=16;for(let b=0,S=M.length;b<S;b++){let E=Array.isArray(M[b])?M[b]:[M[b]];for(let w=0,C=E.length;w<C;w++){let L=E[w],P=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(M[b])||Array.isArray(L.value),U=_;for(let B=0,X=P.length;B<X;B++){let G=P[B],K=v(G,D),rt=_%A,lt=rt%K.boundary,st=rt+lt;_+=lt,st!==0&&A-st<K.storage&&(_+=A-st),B===0&&(U=_),_+=K.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((_-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let y=_%A;return y>0&&(_+=A-y),x.__size=_,x.__cache={},this}function v(x,M){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(x){let M=x.target;M.removeEventListener("dispose",p),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function g(){for(let x in n)s.deleteBuffer(n[x]);n={},r={}}return{bind:a,update:o,dispose:g}}var Lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function Dv(){return Qi===null&&(Qi=new gn(Lv,16,16,zn,Ue),Qi.name="DFG_LUT",Qi.minFilter=Me,Qi.magFilter=Me,Qi.wrapS=li,Qi.wrapT=li,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var yc=class{constructor(t={}){let{canvas:e=ud(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=fi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=f,p=new Set([ko,Uo,No]),g=new Set([fi,Si,Qs,xs,Lo,Do]),x=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,y=null,b=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,L=null,P=null,D=null,U=null;this._outputColorSpace=Fe;let z=0,B=0,X=null,G=-1,K=null,rt=new le,lt=new le,st=null,H=new Ft(0),it=0,ht=e.width,Et=e.height,ut=1,Dt=null,de=null,Gt=new le(0,0,ht,Et),Qt=new le(0,0,ht,Et),ie=!1,Q=new Yi,dt=new io,et=!1,pt=!1,bt=new ee,Wt=new F,Pt=new le,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function se(){return X===null?ut:1}let k=i;function fe(R,O){return e.getContext(R,O)}let Ot,te,at,ge,Bt,Vt,I,T,V,nt,Z,mt,vt,Y,J,xt,Ct,N,$,ot,ft,_t,St;try{let R={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),k===null){let O="webgl2";if(k=fe(O,R),k===null)throw fe(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(R){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),qt("WebGLRenderer: "+R.message),R}function Xt(){Ot=new W0(k),Ot.init(),ft=new Av(k,Ot),te=new D0(k,Ot,t,ft),at=new wv(k,Ot),te.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),P=k.createFramebuffer(),D=k.createFramebuffer(),U=k.createFramebuffer(),ge=new K0(k),Bt=new hv,Vt=new Tv(k,Ot,at,Bt,te,ft,ge),I=new H0(w),T=new Xp(k),_t=new I0(k,T),V=new q0(k,T,ge,_t),nt=new $0(k,V,T,_t,ge),N=new j0(k,te,Vt),J=new F0(Bt),Z=new lv(w,I,Ot,te,_t,J),mt=new Pv(w,Bt),vt=new dv,Y=new vv(Ot),Ct=new P0(w,I,at,nt,m,l),xt=new Sv(w,nt,te),St=new Iv(k,ge,te,at),$=new L0(k,Ot,ge),ot=new X0(k,Ot,ge),ge.programs=Z.programs,w.capabilities=te,w.extensions=Ot,w.properties=Bt,w.renderLists=vt,w.shadowMap=xt,w.state=at,w.info=ge}v!==fi&&(E=new J0(v,e.width,e.height,o,n,r));let ct=new wh(w,k);this.xr=ct,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=Ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(R){R===void 0||R===ut||(ut=R,this.setSize(ht,Et,!1))},this.getSize=function(R){return R.set(ht,Et)},this.setSize=function(R,O,j=!0){if(ct.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=R,Et=O,e.width=Math.floor(R*ut),e.height=Math.floor(O*ut),j===!0&&(e.style.width=R+"px",e.style.height=O+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(ht*ut,Et*ut).floor()},this.setDrawingBufferSize=function(R,O,j){ht=R,Et=O,ut=j,e.width=Math.floor(R*j),e.height=Math.floor(O*j),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(v===fi){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(rt)},this.getViewport=function(R){return R.copy(Gt)},this.setViewport=function(R,O,j,W){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,O,j,W),at.viewport(rt.copy(Gt).multiplyScalar(se()).round())},this.getScissor=function(R){return R.copy(Qt)},this.setScissor=function(R,O,j,W){R.isVector4?Qt.set(R.x,R.y,R.z,R.w):Qt.set(R,O,j,W),at.scissor(lt.copy(Qt).multiplyScalar(se()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(R){at.setScissorTest(ie=R)},this.setOpaqueSort=function(R){Dt=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,j=!0){let W=0;if(R){let q=!1;if(X!==null){let yt=X.texture.format;q=p.has(yt)}if(q){let yt=X.texture.type,It=g.has(yt),Mt=Ct.getClearColor(),At=Ct.getClearAlpha(),zt=Mt.r,jt=Mt.g,he=Mt.b;It?(x[0]=zt,x[1]=jt,x[2]=he,x[3]=At,k.clearBufferuiv(k.COLOR,0,x)):(M[0]=zt,M[1]=jt,M[2]=he,M[3]=At,k.clearBufferiv(k.COLOR,0,M))}else W|=k.COLOR_BUFFER_BIT}O&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),E!==null&&E.dispose(),Ct.dispose(),vt.dispose(),Y.dispose(),Vt.dispose(),Bt.dispose(),I.dispose(),nt.dispose(),V.dispose(),_t.dispose(),St.dispose(),Z.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Bh),ct.removeEventListener("sessionend",zh),Kn.stop()};function ne(R){R.preventDefault(),Ar("WebGLRenderer: Context Lost."),C=!0}function kt(){Ar("WebGLRenderer: Context Restored."),C=!1;let R=ge.autoReset,O=xt.enabled,j=xt.autoUpdate,W=xt.needsUpdate,q=xt.type;Xt(),ge.autoReset=R,xt.enabled=O,xt.autoUpdate=j,xt.needsUpdate=W,xt.type=q}function wt(R){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function re(R){let O=R.target;O.removeEventListener("dispose",re),ke(O)}function ke(R){Li(R),Bt.remove(R)}function Li(R){let O=Bt.get(R).programs;O!==void 0&&(O.forEach(function(j){Z.releaseProgram(j)}),(R.isShaderMaterial||R.isNodeMaterial)&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,j,W,q,yt){O===null&&(O=Kt);let It=q.isMesh&&q.matrixWorld.determinantAffine()<0,Mt=Sf(R,O,j,W,q);at.setMaterial(W,It);let At=j.index,zt=1;if(W.wireframe===!0){if(At=V.getWireframeAttribute(j),At===void 0)return;zt=2}let jt=j.drawRange,he=j.attributes.position,Ut=jt.start*zt,ce=(jt.start+jt.count)*zt;yt!==null&&(Ut=Math.max(Ut,yt.start*zt),ce=Math.min(ce,(yt.start+yt.count)*zt)),At!==null?(Ut=Math.max(Ut,0),ce=Math.min(ce,At.count)):he!=null&&(Ut=Math.max(Ut,0),ce=Math.min(ce,he.count));let Le=ce-Ut;if(Le<0||Le===1/0)return;_t.setup(q,W,Mt,j,At);let we,Se=$;if(At!==null&&(we=T.get(At),Se=ot,Se.setIndex(we)),q.isMesh)W.wireframe===!0?(at.setLineWidth(W.wireframeLinewidth*se()),Se.setMode(k.LINES)):Se.setMode(k.TRIANGLES);else if(q.isLine){let Ze=W.linewidth;Ze===void 0&&(Ze=1),at.setLineWidth(Ze*se()),q.isLineSegments?Se.setMode(k.LINES):q.isLineLoop?Se.setMode(k.LINE_LOOP):Se.setMode(k.LINE_STRIP)}else q.isPoints?Se.setMode(k.POINTS):q.isSprite&&Se.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))Se.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ze=q._multiDrawStarts,Lt=q._multiDrawCounts,ai=q._multiDrawCount,ve=At?T.get(At).bytesPerElement:1,jn=Bt.get(W).currentProgram.getUniforms();for(let Qe=0;Qe<ai;Qe++)jn.setValue(k,"_gl_DrawID",Qe),Se.render(Ze[Qe]/ve,Lt[Qe])}else if(q.isInstancedMesh)Se.renderInstances(Ut,Le,q.count);else if(j.isInstancedBufferGeometry){let Ze=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Lt=Math.min(j.instanceCount,Ze);Se.renderInstances(Ut,Le,Lt)}else Se.render(Ut,Le)};function Oh(R,O,j,W){L!==null&&R.isNodeMaterial&&L.setObject(W,R),et===!0&&J.setState(R,j,!1),R.transparent===!0&&R.side===Ce&&R.forceSinglePass===!1?(R.side=Ve,R.needsUpdate=!0,ur(R,O,W),R.side=kn,R.needsUpdate=!0,ur(R,O,W),R.side=Ce):ur(R,O,W)}this.compile=function(R,O,j=null){j===null&&(j=R),L!==null&&L.renderStart(R,O,j),y=Y.get(j),y.init(O),S.push(y),j.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),R!==j&&R.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),pt=this.localClippingEnabled,et=J.init(this.clippingPlanes,pt),et===!0&&J.setGlobalState(this.clippingPlanes,O),L!==null&&xt.render(y.state.shadowsArray,j,O);let W=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let yt=q.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){let Mt=yt[It];Oh(Mt,j,O,q),W.add(Mt)}else Oh(yt,j,O,q),W.add(yt)}),y=S.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(R,O,j=null){let W=this.compile(R,O,j);return new Promise(q=>{function yt(){if(W.forEach(function(It){let At=Bt.get(It).currentProgram;(At===void 0||At.isReady())&&W.delete(It)}),W.size===0){q(R);return}setTimeout(yt,10)}Ot.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Wc=null;function yf(R){Wc&&Wc(R)}function Bh(){Kn.stop()}function zh(){Kn.start()}let Kn=new Xd;Kn.setAnimationLoop(yf),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(R){Wc=R,ct.setAnimationLoop(R),R===null?Kn.stop():Kn.start()},ct.addEventListener("sessionstart",Bh),ct.addEventListener("sessionend",zh),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(R,O);let j=ct.enabled===!0&&ct.isPresenting===!0,W=E!==null&&(X===null||j)&&E.begin(w,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,O,X),y=Y.get(R,S.length),y.init(O),y.state.textureUnits=Vt.getTextureUnits(),S.push(y),bt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?dt.setFromArrayCamera(O):Q.setFromProjectionMatrix(bt,Ai,O.reversedDepth),pt=this.localClippingEnabled,et=J.init(this.clippingPlanes,pt),A=vt.get(R,b.length),A.init(),b.push(A),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let It=w.xr.getDepthSensingMesh();It!==null&&qc(It,O,-1/0,w.sortObjects)}qc(R,O,0,w.sortObjects),A.finish(),L!==null&&L.updateLights(y.state.lightsArray),w.sortObjects===!0&&A.sort(Dt,de),$t=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,$t&&Ct.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),et===!0&&J.beginShadows();let q=y.state.shadowsArray;if(xt.render(q,R,O),et===!0&&J.endShadows(),(W&&E.hasRenderPass())===!1){let It=A.opaque,Mt=A.transmissive;if(y.setupLights(),O.isArrayCamera){let At=O.cameras;if(Mt.length>0)for(let zt=0,jt=At.length;zt<jt;zt++){let he=At[zt];Vh(It,Mt,R,he)}$t&&Ct.render(R);for(let zt=0,jt=At.length;zt<jt;zt++){let he=At[zt];Gh(A,R,he,he.viewport)}}else Mt.length>0&&Vh(It,Mt,R,O),$t&&Ct.render(R),Gh(A,R,O)}X!==null&&B===0&&(Vt.updateMultisampleRenderTarget(X),Vt.updateRenderTargetMipmap(X)),W&&E.end(w),R.isScene===!0&&R.onAfterRender(w,R,O),_t.resetDefaultState(),G=-1,K=null,S.pop(),S.length>0?(y=S[S.length-1],Vt.setTextureUnits(y.state.textureUnits),et===!0&&J.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,b.pop(),b.length>0?A=b[b.length-1]:A=null,L!==null&&L.renderEnd()};function qc(R,O,j,W){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let It=O.isArrayCamera?dt:Q;if(!R.frustumCulled||R.intersectsFrustum(It)){W&&Pt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(bt);let Mt=nt.update(R),At=R.material;At.visible&&A.push(R,Mt,At,j,Pt.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let It=O.isArrayCamera?dt:Q;if(!R.frustumCulled||R.intersectsFrustum(It)){let Mt=nt.update(R),At=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pt.copy(R.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Pt.copy(Mt.boundingSphere.center)),Pt.applyMatrix4(R.matrixWorld).applyMatrix4(bt)),Array.isArray(At)){let zt=Mt.groups;for(let jt=0,he=zt.length;jt<he;jt++){let Ut=zt[jt],ce=At[Ut.materialIndex];ce&&ce.visible&&A.push(R,Mt,ce,j,Pt.z,Ut,O)}}else At.visible&&A.push(R,Mt,At,j,Pt.z,null,O)}}}let yt=R.children;for(let It=0,Mt=yt.length;It<Mt;It++)qc(yt[It],O,j,W)}function Gh(R,O,j,W){let{opaque:q,transmissive:yt,transparent:It}=R;y.setupLightsView(j),et===!0&&J.setGlobalState(w.clippingPlanes,j),W&&at.viewport(rt.copy(W)),q.length>0&&ca(q,O,j),yt.length>0&&ca(yt,O,j),It.length>0&&ca(It,O,j),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Vh(R,O,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[W.id]===void 0){let Ut=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[W.id]=new $e(1,1,{generateMipmaps:!0,type:Ut?Ue:fi,minFilter:Mi,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let yt=y.state.transmissionRenderTarget[W.id],It=W.viewport||rt;yt.setSize(It.z*w.transmissionResolutionScale,It.w*w.transmissionResolutionScale);let Mt=w.getRenderTarget(),At=w.getActiveCubeFace(),zt=w.getActiveMipmapLevel();w.setRenderTarget(yt),w.getClearColor(H),it=w.getClearAlpha(),it<1&&w.setClearColor(16777215,.5),w.clear(),$t&&Ct.render(j);let jt=w.toneMapping;w.toneMapping=Ci;let he=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),y.setupLightsView(W),et===!0&&J.setGlobalState(w.clippingPlanes,W),ca(R,j,W),Vt.updateMultisampleRenderTarget(yt),Vt.updateRenderTargetMipmap(yt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ce=0,Le=O.length;ce<Le;ce++){let we=O[ce],{object:Se,geometry:Ze,material:Lt,group:ai}=we;if(Lt.side===Ce&&Se.layers.test(W.layers)){let ve=Lt.side;Lt.side=Ve,Lt.needsUpdate=!0,Hh(Se,j,W,Ze,Lt,ai),Lt.side=ve,Lt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Vt.updateMultisampleRenderTarget(yt),Vt.updateRenderTargetMipmap(yt))}w.setRenderTarget(Mt,At,zt),w.setClearColor(H,it),he!==void 0&&(W.viewport=he),w.toneMapping=jt}function ca(R,O,j){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,yt=R.length;q<yt;q++){let It=R[q],{object:Mt,geometry:At,group:zt}=It,jt=It.material;jt.allowOverride===!0&&W!==null&&(jt=W),Mt.layers.test(j.layers)&&Hh(Mt,O,j,At,jt,zt)}}function Hh(R,O,j,W,q,yt){L!==null&&q.isNodeMaterial&&L.setObject(R,q),R.onBeforeRender(w,O,j,W,q,yt),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(w,O,j,W,R,yt),q.transparent===!0&&q.side===Ce&&q.forceSinglePass===!1?(q.side=Ve,q.needsUpdate=!0,w.renderBufferDirect(j,O,W,q,R,yt),q.side=kn,q.needsUpdate=!0,w.renderBufferDirect(j,O,W,q,R,yt),q.side=Ce):w.renderBufferDirect(j,O,W,q,R,yt),R.onAfterRender(w,O,j,W,q,yt)}function Wh(R){let O=0;for(let j of R)j.texture!==null&&O++;return O}function ur(R,O,j){O.isScene!==!0&&(O=Kt);let W=Bt.get(R),q=y.state.lights,yt=y.state.shadowsArray,It=q.state.version,Mt=Z.getParameters(R,q.state,yt,O,j,y.state.lightProbeGridArray),At=Z.getProgramCacheKey(Mt),zt=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let jt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=I.get(R.envMap||W.environment,jt),W.envMapRotation=W.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,zt===void 0&&(R.addEventListener("dispose",re),zt=new Map,W.programs=zt,W.programVariants=new Map);let he=zt.get(At);if(he!==void 0){if(W.currentProgram===he&&W.lightsStateVersion===It)return Xh(R,Mt),he}else Mt.uniforms=Z.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,j,Mt),R.onBeforeCompile(Mt,w),he=Z.acquireProgram(Mt,At),zt.set(At,he),W.uniforms=Mt.uniforms;let Ut=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ut.clippingPlanes=J.uniform),Xh(R,Mt),W.needsLights=Tf(R),W.lightsStateVersion=It,W.needsLights&&(Ut.ambientLightColor.value=q.state.ambient,Ut.sunLights.value=q.state.sun,Ut.sunLightShadows.value=q.state.sunShadow,Ut.directionalLights.value=q.state.directional,Ut.directionalLightShadows.value=q.state.directionalShadow,Ut.spotLights.value=q.state.spot,Ut.spotLightShadows.value=q.state.spotShadow,Ut.rectAreaLights.value=q.state.rectArea,Ut.ltc_1.value=q.state.rectAreaLTC1,Ut.ltc_2.value=q.state.rectAreaLTC2,Ut.pointLights.value=q.state.point,Ut.pointLightShadows.value=q.state.pointShadow,Ut.hemisphereLights.value=q.state.hemi,Ut.sunShadowMatrix.value=q.state.sunShadowMatrix,Ut.sunShadowCascade.value=q.state.sunShadowCascade,Ut.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ut.spotLightMatrix.value=q.state.spotLightMatrix,Ut.spotLightMap.value=q.state.spotLightMap,Ut.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Wh(y.state.lightProbeGridArray),W.currentProgram=he,W.uniformsList=null,he}function Mf(R,O,j,W,q){let yt=Bt.get(R),It=yt.currentProgram.id+","+W+","+q,Mt=yt.programVariants.get(It);return Mt===void 0?(Mt=ur(R,O,j),yt.programVariants.set(It,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=W,yt.toneMapping=q),Mt}function qh(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=tr.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Xh(R,O){let j=Bt.get(R);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function Sf(R,O,j,W,q){O.isScene!==!0&&(O=Kt),Vt.resetTextureUnits();let yt=O.fog,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,Mt=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ue.workingColorSpace,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,zt=I.get(W.envMap||It,At),jt=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,he=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!j.morphAttributes.position,ce=!!j.morphAttributes.normal,Le=!!j.morphAttributes.color,we=Ci;W.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(we=w.toneMapping);let Se=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ze=Se!==void 0?Se.length:0,Lt=Bt.get(W),ai=y.state.lights;if(et===!0&&(pt===!0||R!==K)){let Te=R===K&&W.id===G;J.setState(W,R,Te)}let ve=!1,jn=!1;W.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==ai.state.version||q.isBatchedMesh&&Lt.batching===!1||!q.isBatchedMesh&&Lt.batching===!0||q.isBatchedMesh&&Lt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Lt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Lt.instancing===!1||!q.isInstancedMesh&&Lt.instancing===!0||q.isSkinnedMesh&&Lt.skinning===!1||!q.isSkinnedMesh&&Lt.skinning===!0||q.isInstancedMesh&&Lt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Lt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Lt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Lt.instancingMorph===!1&&q.morphTexture!==null||Lt.envMap!==zt||W.fog===!0&&Lt.fog!==yt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==J.numPlanes||Lt.numIntersection!==J.numIntersection)||Lt.vertexAlphas!==jt||Lt.vertexTangents!==he||Lt.morphTargets!==Ut||Lt.morphNormals!==ce||Lt.morphColors!==Le||Lt.morphTargetsCount!==Ze||Lt.numLightProbeGrids!==Wh(y.state.lightProbeGridArray)?ve=!0:(Lt.outputColorSpace!==Mt||Lt.toneMapping!==we)&&(jn=!0):(ve=!0,Lt.__version=W.version);let Qe=Lt.currentProgram;(ve===!0||jn===!0)&&(Qe=jn===!0?Mf(W,O,q,Mt,we):ur(W,O,q),L&&W.isNodeMaterial&&L.onUpdateProgram(W,Qe,Lt));let la=!1,Sn=!1,$n=!1,be=Qe.getUniforms(),qe=Lt.uniforms;if(at.useProgram(Qe.program)&&(la=!0,Sn=!0,$n=!0),W.id!==G&&(G=W.id,Sn=!0),la||K!==R){at.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),be.setValue(k,"projectionMatrix",R.projectionMatrix),be.setValue(k,"viewMatrix",R.matrixWorldInverse);let ze=be.map.cameraPosition;ze!==void 0&&ze.setValue(k,Wt.setFromMatrixPosition(R.matrixWorld)),te.logarithmicDepthBuffer&&be.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&be.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,Sn=!0,$n=!0)}if(Lt.needsLights&&(ai.state.sunShadowMap.length>0&&be.setValue(k,"sunShadowMap",ai.state.sunShadowMap,Vt),ai.state.directionalShadowMap.length>0&&be.setValue(k,"directionalShadowMap",ai.state.directionalShadowMap,Vt),ai.state.spotShadowMap.length>0&&be.setValue(k,"spotShadowMap",ai.state.spotShadowMap,Vt),ai.state.pointShadowMap.length>0&&be.setValue(k,"pointShadowMap",ai.state.pointShadowMap,Vt)),q.isSkinnedMesh){be.setOptional(k,q,"bindMatrix"),be.setOptional(k,q,"bindMatrixInverse");let Te=q.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),be.setValue(k,"boneTexture",Te.boneTexture,Vt))}q.isBatchedMesh&&(be.setOptional(k,q,"batchingTexture"),be.setValue(k,"batchingTexture",q._matricesTexture,Vt),be.setOptional(k,q,"batchingIdTexture"),be.setValue(k,"batchingIdTexture",q._indirectTexture,Vt),be.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&be.setValue(k,"batchingColorTexture",q._colorsTexture,Vt));let Di=j.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&N.update(q,j,Qe),(Sn||Lt.receiveShadow!==q.receiveShadow)&&(Lt.receiveShadow=q.receiveShadow,be.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(qe.envMapIntensity.value=O.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=Dv()),Sn){if(be.setValue(k,"toneMappingExposure",w.toneMappingExposure),Lt.needsLights&&wf(qe,$n),yt&&W.fog===!0&&mt.refreshFogUniforms(qe,yt),mt.refreshMaterialUniforms(qe,W,ut,Et,y.state.transmissionRenderTarget[R.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Te=_,ze=0;for(let Vi of y.state.lightProbeGridArray)Vi.texture!==null&&(Te.textures[ze]=Vi.texture,Te.min[ze]=Vi.boundingBox.min,Te.max[ze]=Vi.boundingBox.max,Te.resolution[ze]=Vi.resolution,Te.intensity[ze]=Vi.intensity,ze++);for(let Vi in Te)Te[Vi].length=ze;qe.probesSH.value=Te.textures,qe.probesMin.value=Te.min,qe.probesMax.value=Te.max,qe.probesResolution.value=Te.resolution,qe.probesIntensity.value=Te.intensity}tr.upload(k,qh(Lt),qe,Vt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(tr.upload(k,qh(Lt),qe,Vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&be.setValue(k,"center",q.center),be.setValue(k,"modelViewMatrix",q.modelViewMatrix),be.setValue(k,"normalMatrix",q.normalMatrix),be.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Te=W.uniformsGroups;for(let ze=0,Vi=Te.length;ze<Vi;ze++){let jh=Te[ze];St.update(jh,Qe),St.bind(jh,Qe)}}return Qe}function wf(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Tf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,O,j){let W=Bt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Bt.get(R.texture).__webglTexture=O,Bt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let j=Bt.get(R);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,j=0){X=R,z=O,B=j;let W=null,q=!1,yt=!1;if(R){let Mt=Bt.get(R);if(Mt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(k.FRAMEBUFFER,Mt.__webglFramebuffer),rt.copy(R.viewport),lt.copy(R.scissor),st=R.scissorTest,at.viewport(rt),at.scissor(lt),at.setScissorTest(st),G=-1;return}else if(Mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(R);else if(Mt.__hasExternalTextures)Vt.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let jt=R.depthTexture;if(Mt.__boundDepthTexture!==jt){if(jt!==null&&Bt.has(jt)&&(R.width!==jt.image.width||R.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(R)}}let At=R.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(yt=!0);let zt=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?W=zt[O][j]:W=zt[O],q=!0):R.samples>0&&Vt.useMultisampledRTT(R)===!1?W=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?W=zt[j]:W=zt,rt.copy(R.viewport),lt.copy(R.scissor),st=R.scissorTest}else rt.copy(Gt).multiplyScalar(ut).round(),lt.copy(Qt).multiplyScalar(ut).round(),st=ie;if(j!==0&&(W=P),at.bindFramebuffer(k.FRAMEBUFFER,W)&&at.drawBuffers(R,W),at.viewport(rt),at.scissor(lt),at.setScissorTest(st),q){let Mt=Bt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,j)}else if(yt){let Mt=O;for(let At=0;At<R.textures.length;At++){let zt=Bt.get(R.textures[At]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+At,zt.__webglTexture,j,Mt)}}else if(R!==null&&j!==0){let Mt=Bt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mt.__webglTexture,j)}G=-1};function Kh(R){let O=Bt.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=te.textureFormatReadable(R.format),O.__typeReadable=te.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,j,W,q,yt,It,Mt=0){if(!(R&&R.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It]),Array.isArray(At)&&(At=At[0]),At){let zt=at.getBoundFramebuffer(k.READ_FRAMEBUFFER);at.bindFramebuffer(k.READ_FRAMEBUFFER,At);try{let jt=R.textures[Mt],he=jt.format,Ut=jt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Mt);let ce=Kh(jt);if(ce.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-W&&j>=0&&j<=R.height-q&&k.readPixels(O,j,W,q,ft.convert(he),ft.convert(Ut),yt)}finally{at.bindFramebuffer(k.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,O,j,W,q,yt,It,Mt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It]),Array.isArray(At)&&(At=At[0]),At)if(O>=0&&O<=R.width-W&&j>=0&&j<=R.height-q){let zt=at.getBoundFramebuffer(k.READ_FRAMEBUFFER);at.bindFramebuffer(k.READ_FRAMEBUFFER,At);let jt=R.textures[Mt],he=jt.format,Ut=jt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Mt);let ce=Kh(jt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Le),k.bufferData(k.PIXEL_PACK_BUFFER,yt.byteLength,k.STREAM_READ),k.readPixels(O,j,W,q,ft.convert(he),ft.convert(Ut),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(k.READ_FRAMEBUFFER,zt);let we=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await fd(k,we,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Le),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,yt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Le),k.deleteSync(we),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,j=0){let W=Math.pow(2,-j),q=Math.floor(R.image.width*W),yt=Math.floor(R.image.height*W),It=O!==null?O.x:0,Mt=O!==null?O.y:0;Vt.setTexture2D(R,0),at.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,It,Mt,q,yt),at.unbindTexture()},this.copyTextureToTexture=function(R,O,j=null,W=null,q=0,yt=0){let It,Mt,At,zt,jt,he,Ut,ce,Le,we=R.isCompressedTexture?R.mipmaps[yt]:R.image;if(j!==null)It=j.max.x-j.min.x,Mt=j.max.y-j.min.y,At=j.isBox3?j.max.z-j.min.z:1,zt=j.min.x,jt=j.min.y,he=j.isBox3?j.min.z:0;else{let be=Math.pow(2,-q);It=Math.floor(R.width*be),Mt=Math.floor(R.height*be),R.isDataArrayTexture?At=we.depth:R.isData3DTexture?At=Math.floor(we.depth*be):At=1,zt=0,jt=0,he=0}W!==null?(Ut=W.x,ce=W.y,Le=W.z):(Ut=0,ce=0,Le=0);let Se=ft.convert(O.format),Ze=ft.convert(O.type),Lt;O.isData3DTexture?(Vt.setTexture3D(O,0),Lt=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Vt.setTexture2DArray(O,0),Lt=k.TEXTURE_2D_ARRAY):(Vt.setTexture2D(O,0),Lt=k.TEXTURE_2D),at.activeTexture(k.TEXTURE0),at.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),at.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),at.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let ai=at.getParameter(k.UNPACK_ROW_LENGTH),ve=at.getParameter(k.UNPACK_IMAGE_HEIGHT),jn=at.getParameter(k.UNPACK_SKIP_PIXELS),Qe=at.getParameter(k.UNPACK_SKIP_ROWS),la=at.getParameter(k.UNPACK_SKIP_IMAGES);at.pixelStorei(k.UNPACK_ROW_LENGTH,we.width),at.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we.height),at.pixelStorei(k.UNPACK_SKIP_PIXELS,zt),at.pixelStorei(k.UNPACK_SKIP_ROWS,jt),at.pixelStorei(k.UNPACK_SKIP_IMAGES,he);let Sn=R.isDataArrayTexture||R.isData3DTexture,$n=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let be=Bt.get(R),qe=Bt.get(O),Di=Bt.get(be.__renderTarget),Te=Bt.get(qe.__renderTarget);at.bindFramebuffer(k.READ_FRAMEBUFFER,Di.__webglFramebuffer),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ze=0;ze<At;ze++)Sn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,q,he+ze),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bt.get(O).__webglTexture,yt,Le+ze)),k.blitFramebuffer(zt,jt,zt+It,jt+Mt,Ut,ce,Ut+It,ce+Mt,k.DEPTH_BUFFER_BIT,k.NEAREST);at.bindFramebuffer(k.READ_FRAMEBUFFER,null),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Bt.has(R)){let be=Bt.get(R),qe=Bt.get(O);at.bindFramebuffer(k.READ_FRAMEBUFFER,D),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let Di=0;Di<At;Di++)Sn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,be.__webglTexture,q,he+Di):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,q),$n?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.__webglTexture,yt,Le+Di):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qe.__webglTexture,yt),q!==0?k.blitFramebuffer(zt,jt,zt+It,jt+Mt,Ut,ce,Ut+It,ce+Mt,k.COLOR_BUFFER_BIT,k.NEAREST):$n?k.copyTexSubImage3D(Lt,yt,Ut,ce,Le+Di,zt,jt,It,Mt):k.copyTexSubImage2D(Lt,yt,Ut,ce,zt,jt,It,Mt);at.bindFramebuffer(k.READ_FRAMEBUFFER,null),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else $n?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Lt,yt,Ut,ce,Le,It,Mt,At,Se,Ze,we.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Lt,yt,Ut,ce,Le,we.width,we.height,At,Se,we.data):k.texSubImage3D(Lt,yt,Ut,ce,Le,It,Mt,At,Se,Ze,we):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,yt,Ut,ce,It,Mt,Se,Ze,we.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,yt,Ut,ce,we.width,we.height,Se,we.data):k.texSubImage2D(k.TEXTURE_2D,yt,Ut,ce,It,Mt,Se,Ze,we);at.pixelStorei(k.UNPACK_ROW_LENGTH,ai),at.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ve),at.pixelStorei(k.UNPACK_SKIP_PIXELS,jn),at.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),at.pixelStorei(k.UNPACK_SKIP_IMAGES,la),yt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Lt),at.unbindTexture()},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&Vt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Vt.setTextureCube(R,0):R.isData3DTexture?Vt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Vt.setTexture2DArray(R,0):Vt.setTexture2D(R,0),at.unbindTexture()},this.resetState=function(){z=0,B=0,X=null,at.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Th={low:{dpr:1,min:.6,msaa:0,shadow:1024,ssr:0,mb:0,cube:0,dist:1400,bloom:4,trees:.5,lod:1},mid:{dpr:1.5,min:.7,msaa:2,shadow:1536,ssr:14,mb:5,cube:64,dist:2200,bloom:5,trees:.8,lod:1},high:{dpr:1.75,min:.8,msaa:4,shadow:2048,ssr:24,mb:8,cube:128,dist:3400,bloom:6,trees:1,lod:0},ultra:{dpr:2,min:.9,msaa:4,shadow:4096,ssr:40,mb:12,cube:256,dist:5e3,bloom:6,trees:1,lod:0}},Fv="out vec2 uv; void main(){ uv=vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position=vec4(uv*2.-1.,0.,1.); }",ra=(s,t,e={})=>new $s({glslVersion:ia,vertexShader:`precision highp float;
`+Fv,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; in vec2 uv; out vec4 o;
`+s,uniforms:t,defines:e,depthTest:!1,depthWrite:!1}),ye=s=>({value:s}),wc=class{constructor(t,e){this.canvas=t,this.tier=e,this.q={...Th[e]};let i=this.r=new yc({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1});i.shadowMap.enabled=!0,i.shadowMap.type=ps,i.shadowMap.autoUpdate=!0,i.info.autoReset=!1,i.toneMapping=Ci,i.outputColorSpace=Bi,this.scale=1,this.fs=new Nt(new oe,null),this.fs.geometry.setDrawRange(0,3),this.fs.frustumCulled=!1,this.fsScene=new ji,this.fsScene.add(this.fs),this.fsCam=new hs,this.prevVP=new ee,this.vp=new ee,this.carInv=new ee,this.fx={exposure:1,wet:0,blur:1,bloom:.12,sat:1.06,contrast:1.04,tint:new F(1,1,1),vig:.28,focus:0,fade:1,warp:0},this.mats(),this.resize()}mats(){let t=this.q;this.mDown=ra(`uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 s(vec2 d){ vec3 c=texture(t,uv+d*px).rgb; if(first>.5){ c=min(c,vec3(60.)); float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.9,2.6,l);} return c; }
      void main(){ vec3 a=s(vec2(-2,2)),b=s(vec2(0,2)),c=s(vec2(2,2)),d=s(vec2(-2,0)),e=s(vec2(0)),f=s(vec2(2,0)),g=s(vec2(-2,-2)),h=s(vec2(0,-2)),i=s(vec2(2,-2)),j=s(vec2(-1,1)),k=s(vec2(1,1)),l=s(vec2(-1,-1)),m=s(vec2(1,-1));
        o=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.); }`,{t:ye(null),px:ye(new gt),first:ye(0)}),this.mUp=ra("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture(t,uv).rgb*4.; for(int i=0;i<4;i++){ vec2 d=vec2(i==0?-1.:i==1?1.:0.,i==2?-1.:i==3?1.:0.); c+=texture(t,uv+d*px).rgb*2.; c+=texture(t,uv+vec2(d.x+d.y,d.y-d.x)*px).rgb; } o=vec4(c/16.,1.); }",{t:ye(null),px:ye(new gt)}),this.mUp.blending=gs,this.mUp.transparent=!0;let e="uniform sampler2D tD; uniform mat4 iVP, VP, pVP; vec3 wpos(vec2 p,float d){ vec4 q=iVP*vec4(vec3(p,d)*2.-1.,1.); return q.xyz/q.w; }";this.mSSR=ra(`uniform sampler2D tC; ${e} uniform vec3 eye; uniform float near,far,time; 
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
        float fr=.05+.95*pow(1.-max(dot(-V,N),0.),4.); o=vec4(c*hit,hit)*rf*fr; }`,{tC:ye(null),tD:ye(null),iVP:ye(new ee),VP:ye(this.vp),pVP:ye(null),eye:ye(new F),near:ye(.1),far:ye(1),time:ye(0)},{STEPS:Math.max(1,t.ssr)}),this.mBlur=ra("uniform sampler2D t; uniform vec2 d; void main(){ vec4 c=texture(t,uv)*.28; c+=(texture(t,uv+d)+texture(t,uv-d))*.22; c+=(texture(t,uv+d*2.3)+texture(t,uv-d*2.3))*.14; o=c; }",{t:ye(null),d:ye(new gt)}),this.mOut=ra(`uniform sampler2D tC,tB,tS; ${e} uniform mat4 carInv; uniform vec3 carBox,tint; uniform vec2 px; uniform float exposure,bloom,blur,sat,contrast,vig,time,wet,fade,focus,near,far,warp;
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
        c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); c+=(h12(gl_FragCoord.xy+time*37.)-.5)*.018; o=vec4(c,1.); }`,{tC:ye(null),tB:ye(null),tS:ye(null),tD:ye(null),iVP:ye(new ee),VP:ye(this.vp),pVP:ye(this.prevVP),carInv:ye(this.carInv),carBox:ye(new F(1.15,1.6,2.6)),px:ye(new gt),time:ye(0),near:ye(.1),far:ye(1),...Object.fromEntries(Object.entries(this.fx).map(([i,n])=>[i,ye(n)]))},{MB:t.mb,SHARP:1,...t.ssr?{SSR:1}:{}})}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,i=Math.min(devicePixelRatio||1,this.q.dpr)*this.scale;this.w=Math.max(16,Math.round(t*i)),this.h=Math.max(16,Math.round(e*i)),this.r.setPixelRatio(1),this.r.setSize(this.w,this.h,!1),this.aspect=t/e;for(let o of["rt","s0","s1"])this[o]?.dispose();this.b?.forEach(o=>o.dispose());let n=(o,l,c={})=>new $e(Math.max(1,o|0),Math.max(1,l|0),{type:Ue,depthBuffer:!1,minFilter:Me,magFilter:Me,...c});this.rt=n(this.w,this.h,{depthBuffer:!0,samples:this.q.msaa}),this.rt.depthTexture=new zi(this.w,this.h,Si),this.rt.depthTexture.minFilter=this.rt.depthTexture.magFilter=Ee,this.q.ssr&&(this.s0=n(this.w/2,this.h/2),this.s1=n(this.w/2,this.h/2)),this.b=[];let r=this.w/2,a=this.h/2;for(let o=0;o<this.q.bloom;o++)this.b.push(n(r,a)),r/=2,a/=2}blit(t,e){this.fs.material=t,this.r.setRenderTarget(e),this.r.render(this.fsScene,this.fsCam)}render(t,e,i){let n=this.r;n.info.reset(),e.aspect=this.aspect,e.updateProjectionMatrix(),e.updateMatrixWorld(),n.setRenderTarget(this.rt),n.autoClear=!0,n.setClearColor(0,1),n.render(t,e),n.autoClear=!1,this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let r=this.rt.depthTexture,a=this.rt.texture,o=this.mOut.uniforms,l=o.iVP.value.copy(this.vp).invert(),c=this.fx.wet>.02&&this.q.ssr;if(c){let d=this.mSSR.uniforms;d.tC.value=a,d.tD.value=r,d.iVP.value=l,d.eye.value.setFromMatrixPosition(e.matrixWorld),d.near.value=e.near,d.far.value=e.far,d.time.value=i,this.blit(this.mSSR,this.s0);let f=this.mBlur.uniforms;f.t.value=this.s0.texture,f.d.value.set(0,3.2/this.h),this.blit(this.mBlur,this.s1),f.t.value=this.s1.texture,f.d.value.set(1.4/this.w,0),this.blit(this.mBlur,this.s0)}let h=a,u=this.b.length;this.b.forEach((d,f)=>{let m=this.mDown.uniforms;m.t.value=h,m.px.value.set(1/(f?this.b[f-1].width:this.w),1/(f?this.b[f-1].height:this.h)),m.first.value=f?0:1,this.blit(this.mDown,d),h=d.texture});for(let d=u-2;d>=0;d--){let f=this.mUp.uniforms;f.t.value=this.b[d+1].texture,f.px.value.set(1/this.b[d+1].width,1/this.b[d+1].height),this.blit(this.mUp,this.b[d])}o.tC.value=a,o.tD.value=r,o.tB.value=this.b[0].texture,o.tS.value=c?this.s0.texture:null,o.time.value=i%10,o.px.value.set(1/this.w,1/this.h);for(let d in this.fx)typeof this.fx[d]=="number"&&(o[d].value=this.fx[d]);o.wet.value=c?this.fx.wet:0,this.cut&&(this.prevVP.copy(this.vp),this.cut=!1),this.blit(this.mOut,null),this.prevVP.copy(this.vp)}adapt(t){if(this.acc=(this.acc||0)+t,this.cnt=(this.cnt||0)+1,this.acc<1.2)return;let e=this.acc/this.cnt*1e3;this.acc=this.cnt=0;let i=this.scale;e>21?i=Math.max(this.q.min*.75,i*.9):e<17.4&&i<1?(this.good=(this.good||0)+1,this.good>4&&(i=Math.min(1,i*1.06),this.good=0)):this.good=0,Math.abs(i-this.scale)>.01&&(this.scale=i,this.resize(),this.cut=!0)}};function rf(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new oe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=sf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let m=sf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function sf(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Ke:h.gpuType;if(n===-1&&(n=u),n!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new xe(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let v=h.getComponent(d,m);o.setComponent(d+u,m,v)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var Nv=new Float64Array(1),Qy=new Int32Array(Nv.buffer);var Tc=new ee,Ah=new ee,Eh=new F,Ac=new F,Ii=new F,Rh=[new F,new F,new F,new F],Ch=[new F,new F,new F,new F],nr=[new F,new F,new F,new F,new F,new F,new F,new F],_n=2,Uv=.1,Ec=class extends ls{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(_n+1).fill(0),this._cascadeData=[],this._viewportCount=_n,this._frameExtents.set(2,1);for(let t=0;t<_n;t++)this._cameras.push(new fs),this._matrices.push(new ee),this._frustums.push(new Yi),this._cascadeData.push(new le);for(;this._viewports.length<_n;)this._viewports.push(new le)}getCamera(t=0){return this._cameras[t]}getMatrix(t=0){return this._matrices[t]}getFrustum(t=0){return this._frustums[t]}updateMatrices(t,e){if(e===void 0)return;let i=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let p=0;p<_n;p++)this._viewports[p].set(p+i,n,1-2*i,1-2*n);let r=this.mapSize.x*(1-2*i),a=this.mapSize.y*(1-2*n),o=Math.min(r,a),l=this.camera,c=e.near,h=Math.max(c+1e-6,Math.min(l.far,e.far)),u=this._cascadeSplits;u[0]=c;for(let p=1;p<_n;p++){let g=p/_n,x=c+(h-c)*g,M=c>0?c*Math.pow(h/c,g):x;u[p]=(x+M)*.5}u[_n]=h,Eh.setFromMatrixPosition(t.matrixWorld).negate().normalize(),Ac.set(0,1,0),Math.abs(Ac.dot(Eh))>.99&&Ac.set(0,0,1),Tc.lookAt(Ii.set(0,0,0),Eh,Ac),Ah.copy(Tc).transpose().multiply(e.matrixWorld);let d=e.reversedDepth?1:e.coordinateSystem===Rn?0:-1,f=e.projectionMatrixInverse,m=-1/0;for(let p=0;p<4;p++){let g=p===0||p===1?1:-1,x=p===0||p===3?1:-1,M=Rh[p].set(g,x,d).applyMatrix4(f),_=Ch[p];e.isPerspectiveCamera===!0?_.copy(M).multiplyScalar(h/c):_.set(M.x,M.y,-h),M.applyMatrix4(Ah),_.applyMatrix4(Ah),m=Math.max(m,M.z,_.z)}m+=h;let v=l.near;for(let p=0;p<_n;p++){let g=p===0?u[0]:this._cascadeData[p-1].z,x=u[p+1],M=x-Uv*(x-u[p]);this._cascadeData[p].set(p===0?-1e10:g,x,M,0);let _=(g-c)/(h-c),A=(x-c)/(h-c);Ii.set(0,0,0);for(let w=0;w<4;w++)nr[w*2].lerpVectors(Rh[w],Ch[w],_),nr[w*2+1].lerpVectors(Rh[w],Ch[w],A),Ii.add(nr[w*2]).add(nr[w*2+1]);Ii.multiplyScalar(1/8);let y=0,b=1/0;for(let w=0;w<8;w++)y=Math.max(y,nr[w].distanceToSquared(Ii)),b=Math.min(b,nr[w].z);let S=Math.sqrt(y);if(o>1){S/=1-1/o;let w=2*S/r,C=2*S/a;Ii.x=Math.round(Ii.x/w)*w,Ii.y=Math.round(Ii.y/C)*C}Ii.z=m+v,Ii.applyMatrix4(Tc);let E=this._cameras[p];E.position.copy(Ii),E.quaternion.setFromRotationMatrix(Tc),E.left=-S,E.right=S,E.top=S,E.bottom=-S,E.near=v,E.far=m-b+2*v,E.coordinateSystem=l.coordinateSystem,E._reversedDepth=l.reversedDepth,E.updateProjectionMatrix(),E.updateMatrixWorld(),this._updateMatrix(E,this._matrices[p],this._frustums[p],this._viewports[p])}}};var Rc=class extends cs{constructor(t,e){super(t,e),this.isSunLight=!0,this.type="SunLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.shadow=new Ec}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e}};var Cc=class extends Xr{constructor(t){super(t),this.type=Ue}parse(t){let a=function(S,E){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(E||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(E||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(E||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(E||""))}},u=function(S,E,w){E=E||1024;let L=S.pos,P=-1,D=0,U="",z=String.fromCharCode.apply(null,new Uint16Array(S.subarray(L,L+128)));for(;0>(P=z.indexOf(`
`))&&D<E&&L<S.byteLength;)U+=z,D+=z.length,L+=128,z=String.fromCharCode.apply(null,new Uint16Array(S.subarray(L,L+128)));return-1<P?(w!==!1&&(S.pos+=D+P+1),U+z.slice(0,P)):!1},d=function(S){let E=/^#\?(\S+)/,w=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},U,z;for((S.pos>=S.byteLength||!(U=u(S)))&&a(1,"no header found"),(z=U.match(E))||a(3,"bad initial token"),D.valid|=1,D.programtype=z[1],D.string+=U+`
`;U=u(S),U!==!1;){if(D.string+=U+`
`,U.charAt(0)==="#"){D.comments+=U+`
`;continue}if((z=U.match(w))&&(D.gamma=parseFloat(z[1])),(z=U.match(C))&&(D.exposure=parseFloat(z[1])),(z=U.match(L))&&(D.valid|=2,D.format=z[1]),(z=U.match(P))&&(D.valid|=4,D.height=parseInt(z[1],10),D.width=parseInt(z[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||a(3,"missing format specifier"),D.valid&4||a(3,"missing image size specifier"),D},f=function(S,E,w){let C=E;if(C<8||C>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);C!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");let L=new Uint8Array(4*E*w);L.length||a(4,"unable to allocate buffer space");let P=0,D=0,U=4*C,z=new Uint8Array(4),B=new Uint8Array(U),X=w;for(;X>0&&D<S.byteLength;){D+4>S.byteLength&&a(1),z[0]=S[D++],z[1]=S[D++],z[2]=S[D++],z[3]=S[D++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=C)&&a(3,"bad rgbe scanline format");let G=0,K;for(;G<U&&D<S.byteLength;){K=S[D++];let lt=K>128;if(lt&&(K-=128),(K===0||G+K>U)&&a(3,"bad scanline data"),lt){let st=S[D++];for(let H=0;H<K;H++)B[G++]=st}else B.set(S.subarray(D,D+K),G),G+=K,D+=K}let rt=C;for(let lt=0;lt<rt;lt++){let st=0;L[P]=B[lt+st],st+=C,L[P+1]=B[lt+st],st+=C,L[P+2]=B[lt+st],st+=C,L[P+3]=B[lt+st],P+=4}X--}return L},m=function(S,E,w,C){let L=S[E+3],P=Math.pow(2,L-128)/255;w[C+0]=S[E+0]*P,w[C+1]=S[E+1]*P,w[C+2]=S[E+2]*P,w[C+3]=1},v=function(S,E,w,C){let L=S[E+3],P=Math.pow(2,L-128)/255;w[C+0]=Un.toHalfFloat(Math.min(S[E+0]*P,65504)),w[C+1]=Un.toHalfFloat(Math.min(S[E+1]*P,65504)),w[C+2]=Un.toHalfFloat(Math.min(S[E+2]*P,65504)),w[C+3]=Un.toHalfFloat(1)},p=new Uint8Array(t);p.pos=0;let g=d(p),x=g.width,M=g.height,_=f(p.subarray(p.pos),x,M),A,y,b;switch(this.type){case Ke:b=_.length/4;let S=new Float32Array(b*4);for(let w=0;w<b;w++)m(_,w*4,S,w*4);A=S,y=Ke;break;case Ue:b=_.length/4;let E=new Uint16Array(b*4);for(let w=0;w<b;w++)v(_,w*4,E,w*4);A=E,y=Ue;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:M,data:A,header:g.string,gamma:g.gamma,exposure:g.exposure,type:y,colorSpace:Bi,minFilter:Me,magFilter:Me,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Ph=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(e)?o(t):o(s),r,a=WebAssembly.instantiate(n,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var x=new Uint8Array(g.length),M=0;M<g.length;++M){var _=g.charCodeAt(M);x[M]=_>96?_-97:_>64?_-39:_+4}for(var A=0,M=0;M<g.length;++M)x[A++]=x[M]<60?i[x[M]]:(x[M]-60)*64+x[++M];return x.buffer.slice(0,A)}function l(g,x,M,_,A,y,b){var S=g.exports.sbrk,E=_+3&-4,w=S(E*A),C=S(y.length),L=new Uint8Array(g.exports.memory.buffer);L.set(y,C);var P=x(w,_,A,C,y.length);if(P==0&&b&&b(w,E,A),M.set(L.subarray(w,w+_*A)),S(w-S(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(g){var x={object:new Worker(g),pending:0,requests:{}};return x.object.onmessage=function(M){var _=M.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function m(g){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+l.toString()+p.toString(),M=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(M),A=u.length;A<g;++A)u[A]=f(_);for(var A=g;A<u.length;++A)u[A].object.postMessage({});u.length=g,URL.revokeObjectURL(_)}function v(g,x,M,_,A){for(var y=u[0],b=1;b<u.length;++b)u[b].pending<y.pending&&(y=u[b]);return new Promise(function(S,E){var w=new Uint8Array(M),C=++d;y.pending+=g,y.requests[C]={resolve:S,reject:E},y.object.postMessage({id:C,count:g,size:x,source:w,mode:_,filter:A},[w.buffer])})}function p(g){var x=g.data;self.ready.then(function(M){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);l(M,M.exports[x.mode],_,x.count,x.size,x.source,M.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(A){self.postMessage({id:x.id,count:x.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(g){m(g)},decodeVertexBuffer:function(g,x,M,_,A){l(r,r.exports.meshopt_decodeVertexBuffer,g,x,M,_,r.exports[c[A]])},decodeIndexBuffer:function(g,x,M,_){l(r,r.exports.meshopt_decodeIndexBuffer,g,x,M,_)},decodeIndexSequence:function(g,x,M,_){l(r,r.exports.meshopt_decodeIndexSequence,g,x,M,_)},decodeGltfBuffer:function(g,x,M,_,A,y){l(r,r.exports[h[A]],g,x,M,_,r.exports[c[y]])},decodeGltfBufferAsync:function(g,x,M,_,A){return u.length>0?v(g,x,M,h[_],c[A]):a.then(function(){var y=new Uint8Array(g*x);return l(r,r.exports[h[_]],y,g,x,M,r.exports[c[A]]),y})}}})();var rr=new URL("./assets/",document.baseURI).href,sr=new Map,en={n:0,d:0,cb:null},kv=s=>(en.n++,en.cb?.(),s.finally(()=>{en.d++,en.cb?.()})),Pc=(s,t)=>(sr.has(s)||sr.set(s,kv(t()).catch(e=>{throw sr.delete(s),e})),sr.get(s)),of=s=>{for(let t of[...sr.keys()])t.startsWith(s)&&sr.delete(t)};async function ar(s){for(let t=0;;t++){let e=/\.(msh|wld|hdr)$/.test(s);try{let i=await fetch(rr+s+(e?".json":""));if(!i.ok)throw Error(s+" "+i.status);if(!e)return await i.arrayBuffer();let n=atob(await i.json()),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);return r.buffer}catch(i){if(t>2)throw i;await new Promise(n=>setTimeout(n,500*(t+1)))}}}var aa=s=>Pc(s,async()=>{let[t]=await Promise.all([ar(s),Ph.ready]),e=new DataView(t).getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,e))),n=8+e,r=(a,o,l,c)=>{let h=new Uint8Array(a*o);return Ph[c](h,a,o,new Uint8Array(t,n+l[0],l[1])),h};for(let a of i.parts)a.vb=r(a.nv,a.stride,a.v,"decodeVertexBuffer"),a.ib=new Uint32Array(r(a.ni,4,a.i,"decodeIndexBuffer").buffer),a.nv<65536&&(a.ib=new Uint16Array(a.ib));for(let a in i.bins||{}){let o=i.bins[a];if(!o.n){i.bins[a]=new Float32Array(0);continue}let l=r(o.cnt,4,o.d,"decodeVertexBuffer");i.bins[a]=o.t=="u2"?new Uint16Array(l.buffer,0,o.n):new Float32Array(l.buffer,0,o.n)}return i}),cf=s=>Pc("i:"+s,async()=>{let t=await ar(s),e=new Blob([t],{type:"image/webp"});try{return await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let i=new Image;return i.src=URL.createObjectURL(e),await i.decode(),i}}),Ih=4,lf=s=>Ih=s;async function si(s,{srgb:t=!1,repeat:e=!1,flip:i=!1,mip:n=!0}={}){let r=await cf(s),a=new je(r);return a.flipY=!1,a.premultiplyAlpha=!1,a.colorSpace=t?Fe:Pi,a.wrapS=a.wrapT=e?qi:li,a.generateMipmaps=n,a.minFilter=n?Mi:Me,a.anisotropy=Ih,i&&(a.wrapT=qi,a.repeat.set(1,-1),a.offset.set(0,1)),a.needsUpdate=!0,a}async function af(s,t){let e=await cf(s),i=document.createElement("canvas");i.width=t||e.width,i.height=t||e.height;let n=i.getContext("2d",{willReadFrequently:!0});return n.drawImage(e,0,0,i.width,i.height),n.getImageData(0,0,i.width,i.height)}async function hf(s,t,e){let i=s.length,n=new Uint8Array(t*t*4*i);await Promise.all(s.map(async([a,o],l)=>{let c=await af(a,t);if(n.set(c.data,t*t*4*l),o){let h=(await af(o,t)).data;for(let u=0,d=t*t*4*l+3;u<h.length;u+=4,d+=4)n[d]=h[u]}}));let r=new is(n,t,t,i);return r.format=pi,r.colorSpace=e?Fe:Pi,r.wrapS=r.wrapT=qi,r.minFilter=Mi,r.magFilter=Me,r.generateMipmaps=!0,r.anisotropy=Ih,r.needsUpdate=!0,r}var uf=s=>Pc(s,async()=>{let t=new Cc().parse(await ar(s)),e=new gn(t.data,t.width,t.height,pi,t.type);return e.colorSpace=Bi,e.mapping=vs,e.minFilter=e.magFilter=Me,e.flipY=!0,e.needsUpdate=!0,e}),df=s=>Pc(s,async()=>JSON.parse(new TextDecoder().decode(await ar(s))));var Lh={gloss:[0,.32,1],metallic:[.75,.3,1],matte:[.15,.62,0],pearl:[.45,.24,1],chrome:[1,.06,1]},Ov={c0:{t:[.48,.78,-.06,.14],h:[.6,.84,-.1,.1],g:[-2,.9,.2]},c1:{t:[.33,.77,0,.2],h:[.36,.8,-.15,.01],g:[-1.62,.75,.2]},c2:{t:[.38,.84,.1,.24],h:[.55,.84,-.07,.22],g:[-1.62,.8,.22]},c3:{t:[.4,.82,.185,.215],h:[.46,.79,-.09,.1],tb:.5},c4:{t:[.43,.82,.15,.33],h:[.57,.85,-.1,.25],g:[-1.3,1,.18],tb:.12},c5:{t:[.6,.92,0,.27],h:[.62,.94,-.34,.12],g:[-.9,1.2,.15]},c6:{t:[.55,.75,.02,.16],h:[.53,.83,-.1,.15],g:[-1.6,.35,.25]},c7:{t:[.88,.97,-.28,.14],h:[.78,.99,-.42,.08],g:[-.2,1.1,.1],tb:.5}},Bv=(s,t)=>{let e=Ov[s],i=t.H/2-.04,n=(c,h,u)=>[[(c[0]+c[1])/2,i+(c[2]+c[3])/2,h],[(c[1]-c[0])/2,(c[3]-c[2])/2,u]],[r,a]=n(e.t,-(t.L/2-.4),.5),[o,l]=n(e.h,t.L/2-.5,.6);return{tl:r,ts:a,hl:o,hs:l,tb:e.tb||.015,gl:e.g?[e.g[0],e.g[1],i+e.g[2],t.H+1]:null}},zv=s=>{let t=new oe,e=new di(new Uint16Array(s.vb.buffer),8),i=new di(new Int8Array(s.vb.buffer),16);return t.setAttribute("position",new vi(e,3,0,!0)),t.setAttribute("normal",new vi(i,3,8,!0)),t.setAttribute("uv",new vi(e,2,6,!0)),t.setIndex(new xe(s.ib,1)),t.boundingSphere=new ui(new F(.5,.5,.5),.9),t.boundingBox=new hi(new F,new F(1,1,1)),t},wi={light:{value:null},area:{value:new le},amt:{value:0},y:{value:null}},sn="uniform sampler2D uLM; uniform vec4 uLA; uniform float uLK; vec3 lampLight(vec3 w,vec3 n){ vec2 q=(w.xz-uLA.xy)*uLA.zw; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return vec3(0.); vec3 c=texture2D(uLM,q).rgb; c*=c; c=mix(vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.1,.98,.82),c,.62); return c*2.*uLK*(.45+.55*max(n.y,0.)); }",Ic=s=>{s.uniforms.uLM=wi.light,s.uniforms.uLA=wi.area,s.uniforms.uLK=wi.amt};async function Dh(s,{lod:t=0}={}){let e=await aa(`car/${s}.msh`),i=Object.fromEntries(e.parts.map(u=>[u.name,u])),n={srgb:!0},[r,a,o,l,c,h]=await Promise.all([si(`car/${s}_body.webp`,n),si(`car/${s}_body_m.webp`),si(`car/${s}_body_n.webp`),si(`car/${s}_wheel.webp`,n),si(`car/${s}_wheel_m.webp`),si(`car/${s}_wheel_n.webp`)]);return{id:s,meta:e.meta,P:i,t:{b:r,bm:a,bn:o,w:l,wm:c,wn:h},g:Object.fromEntries(e.parts.map(u=>[u.name,zv(u)]))}}var or=(s=[0,0,0])=>new F(...s),nn=class nn{constructor(t,{lod:e=0,color:i="#c8102e",finish:n="gloss",rim:r="stock",rimColor:a=null,player:o=!1}={}){this.D=t;let l=t.meta,c=this.Z=Bv(t.id,l);this.root=new Ne,this.body=new Ne,this.root.add(this.body),this.W=l.W,this.H=l.H,this.L=l.L,this.player=o;let h=this.u={uCol:{value:new Ft},uBrake:{value:0},uTail:{value:0},uHead:{value:0},uRev:{value:0},uFin:{value:or()},uTb:{value:c.tb},uCube:nn.cube,uCk:nn.cubeK,uDirt:{value:0},uLo:{value:or()},uSc:{value:1},uTl:{value:or(c.tl)},uTs:{value:or(c.ts||[9,9,9])},uHl:{value:or(c.hl)},uHs:{value:or(c.hs||[.01,.01,.01])},uGl:{value:new le(...c.gl||[9,9,9,9])},uGr:{value:new le(...c.gr||[0,1,0,1])}},u=this.mat=new os({map:t.t.b,roughnessMap:t.t.bm,metalnessMap:t.t.bm,normalMap:t.t.bn,roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1});u.normalScale.set(.8,.8),u.onBeforeCompile=b=>{Object.assign(b.uniforms,h),Ic(b),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL; varying vec3 vWp; uniform vec3 uLo; uniform float uSc;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position*uSc+uLo; vWp=(modelMatrix*vec4(position,1.)).xyz;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vL; varying vec3 vWp; uniform vec3 uCol,uFin,uTl,uTs,uHl,uHs; uniform vec4 uGl,uGr; uniform samplerCube uCube; uniform float uCk; uniform float uTb,uBrake,uTail,uHead,uRev,uDirt; float gPaint,gGlass; ${sn}
        float hsh(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }`).replace("#include <map_fragment>",`vec4 tx=texture2D(map,vMapUv); gPaint=smoothstep(.25,.75,tx.a); vec3 alb=tx.rgb; float lm=dot(alb,vec3(.33)); 
        alb=mix(alb,uCol*clamp(lm*2.05,.0,1.25),gPaint); 
        float inC=step(uGl.x,vL.z)*step(vL.z,uGl.y)*step(uGl.z,vL.y)*step(vL.y,uGl.w)*(1.-gPaint); gGlass=inC*(1.-smoothstep(.12,.3,lm)); alb=mix(alb,vec3(.008),gGlass); diffuseColor.rgb=alb;`).replace("#include <roughnessmap_fragment>","vec4 mr=texture2D(roughnessMap,vRoughnessMapUv); float roughnessFactor=mix(max(mr.g,.12),uFin.y,gPaint); roughnessFactor=mix(roughnessFactor,.03,gGlass); roughnessFactor=mix(roughnessFactor,.8,uDirt*.6*smoothstep(.55,.1,vL.y));").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(min(mr.b,.95)*smoothstep(.02,.35,lm),uFin.x,gPaint)*(1.-gGlass);").replace("#include <clearcoat_normal_fragment_begin>","#include <clearcoat_normal_fragment_begin>").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=gPaint*uFin.z; material.clearcoat=max(material.clearcoat,gGlass);`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
        if(uCk>0.){ vec3 rv=inverseTransformDirection(reflect(-geometryViewDir,geometryClearcoatNormal),viewMatrix); vec3 cb=textureLod(uCube,vec3(-rv.x,rv.yz),gPaint>.5?.6:1.2).rgb; clearcoatRadiance=mix(clearcoatRadiance,min(cb,vec3(24.)),uCk*max(gPaint*uFin.z,gGlass)); }`).replace("#include <emissivemap_fragment>",`vec3 al=vec3(abs(vL.x),vL.y,vL.z); 
        vec3 qt=abs(al-uTl)/uTs; float inT=step(max(qt.x,max(qt.y,qt.z)),1.)*(1.-gPaint); float red=smoothstep(.06,.3,tx.r-max(tx.g,tx.b)*1.15); 
        totalEmissiveRadiance+=inT*(red+uTb)*vec3(1.,.035,.02)*(uTail*1.8+uBrake*16.);
        vec3 qh=abs(al-uHl)/uHs; float inH=step(max(qh.x,max(qh.y,qh.z)),1.)*(1.-gPaint); totalEmissiveRadiance+=inH*smoothstep(.12,.6,lm)*vec3(1.,.96,.88)*uHead*14.;
        vec3 wn=inverseTransformDirection(normal,viewMatrix); vec3 LL=lampLight(vWp,wn); totalEmissiveRadiance+=LL*alb*(.35+.5*(1.-gGlass))+LL*.05*(gPaint+gGlass)*pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);`)},u.customProgramCacheKey=()=>"car";let d=t.P[e?"body1":"body"],f=t.g[e?"body1":"body"];h.uLo.value.set(...d.lo),h.uSc.value=d.sc;let m=(b,S,E,w)=>{let C=new Nt(b,E);return C.position.set(...S.lo),C.scale.setScalar(S.sc),C.castShadow=!0,C.receiveShadow=!0,w.add(C),C};this.bodyMesh=m(f,d,u,this.body),this.bodyMesh.castShadow=!1;let v=m(t.g.body2,t.P.body2,new Xe({colorWrite:!1,depthWrite:!1}),this.body);v.receiveShadow=!1,v.castShadow=!0;let p=this.wmat=new pe({map:t.t.w,roughnessMap:t.t.wm,metalnessMap:t.t.wm,normalMap:t.t.wn,metalness:1,roughness:1,side:Ce});this.wu={uRim:{value:new Ft(0,0,0)},uRk:{value:0},uSpin:{value:0}},p.onBeforeCompile=b=>{Ic(b),Object.assign(b.uniforms,this.wu),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform vec3 uRim; uniform float uRk; ${sn}`).replace("#include <map_fragment>",`#include <map_fragment>
float wl=dot(diffuseColor.rgb,vec3(.33)); float rimM=smoothstep(.05,.16,wl); diffuseColor.rgb=mix(diffuseColor.rgb,uRim*(.35+wl*1.4),rimM*uRk);`).replace("#include <emissivemap_fragment>","vec3 wn=inverseTransformDirection(normal,viewMatrix); totalEmissiveRadiance+=lampLight(vWp,wn)*diffuseColor.rgb*.8;")};let g=t.P[e?"wheel1":"wheel"],x=t.g[e?"wheel1":"wheel"],M=l.wheels.f,_=l.wheels.r,A=new pe({color:263173,roughness:.95,side:Ce}),y=this.discMat=new Xe({color:0});this.wheels=[[M,1],[M,-1],[_,1],[_,-1]].map(([b,S],E)=>{let w=new Ne,C=new Ne,L=b.r/M.r,P=(b.xi+b.xo)/2;w.position.set(P*S,b.r,-b.y),w.userData={x:P*S,y:b.r,z:-b.y,r:b.r},this.root.add(w),w.add(C);let D=m(x,g,p,C),U=(b.xo-b.xi)/(M.xo-M.xi),z=new Ne;z.scale.set(U*S,L,L*S),C.add(z),z.add(D);let B=new Nt(new Ji(b.r*.93,24),A);if(B.rotation.y=-S*Math.PI/2,B.position.x=-S*(b.xo-b.xi)*.36,C.add(B),!e){let X=new Nt(new Ri(b.r*1.13,b.r*1.13,.42,20,1,!0,Math.PI,Math.PI),A);X.rotation.z=Math.PI/2,X.rotation.y=0,X.position.set((P-.12)*S,b.r+.01,-b.y),this.body.add(X);let G=new Nt(new as(b.r*.2,b.r*.56,28),y);G.rotation.y=S*Math.PI/2,G.position.x=-S*.035,w.add(G)}return{st:w,sp:C,r:b.r,s:S,front:E<2,y0:b.r}}),this.blob=new Nt(new Je(l.W*1.5,l.L*1.2),nn.blobMat()),this.blob.rotation.x=-Math.PI/2,this.blob.position.y=.03,this.blob.renderOrder=1,this.root.add(this.blob),this.paint(i,n),this.rims(a)}static blobMat(){return nn._b||(nn._b=new Re({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:Gi,blendSrc:yi,blendDst:Co,blendSrcAlpha:yi,blendDstAlpha:ii,vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ vec2 a=abs(v); float d=length(max(a-vec2(.5,.66),0.)/vec2(.5,.34)); gl_FragColor=vec4(vec3(mix(.13,1.,smoothstep(0.,1.,d))),1.); }"})),nn._b}paint(t,e=this.fin){this.fin=e,this.u.uCol.value.set(t),this.u.uFin.value.set(...Lh[e]),this.color=t}rims(t){t?(this.wu.uRim.value.set(t),this.wu.uRk.value=1):this.wu.uRk.value=0}lights(t,e,i=0){this.u.uHead.value=t?1:0,this.u.uTail.value=t?1:0,this.u.uBrake.value=e}dispose(){this.mat.dispose(),this.wmat.dispose()}};dr(nn,"cube",{value:new ns}),dr(nn,"cubeK",{value:0});var rn=nn;var Lc=class{constructor(t,e){let i=this.n=t.n;this.loop=t.loop,this.hw=t.hw,this.ds=t.ds,this.L=t.L,this.X=new Float64Array(i),this.Y=new Float64Array(i),this.Z=new Float64Array(i),this.B=new Uint8Array(i);for(let l=0;l<i;l++)this.X[l]=e[l*4],this.Y[l]=e[l*4+1],this.Z[l]=e[l*4+2],this.B[l]=e[l*4+3];let n=this.TX=new Float64Array(i),r=this.TZ=new Float64Array(i),a=this.K=new Float64Array(i),o=this.G=new Float64Array(i);for(let l=0;l<i;l++){let c=this.w(l-1),h=this.w(l+1),u=this.X[h]-this.X[c],d=this.Z[h]-this.Z[c],f=Math.hypot(u,d)||1;n[l]=u/f,r[l]=d/f,o[l]=(this.Y[h]-this.Y[c])/f}for(let l=0;l<i;l++){let c=this.w(l-1),h=this.w(l+1),u=Math.atan2(n[c]*r[h]-r[c]*n[h],n[c]*n[h]+r[c]*r[h]);a[l]=u/(2*this.ds)}this.smooth(a,2),this.limit=this.hw+.55,this.grid(),this.line()}w(t){return this.loop?(t%this.n+this.n)%this.n:t<0?0:t>=this.n?this.n-1:t}smooth(t,e){for(let i=0;i<e;i++){let n=t.slice();for(let r=0;r<this.n;r++)t[r]=(n[this.w(r-1)]+2*n[r]+n[this.w(r+1)])/4}}grid(){this.cs=24,this.cell=new Map;for(let t=0;t<this.n;t++){let e=Math.floor(this.X[t]/24)+","+Math.floor(this.Z[t]/24);(this.cell.get(e)||this.cell.set(e,[]).get(e)).push(t)}}nearest(t,e){let i=1e18,n=0,r=Math.floor(t/24),a=Math.floor(e/24);for(let o=1;o<5;o++){for(let l=-o;l<=o;l++)for(let c=-o;c<=o;c++){let h=this.cell.get(r+l+","+(a+c));if(h)for(let u of h){let d=(this.X[u]-t)**2+(this.Z[u]-e)**2;d<i&&(i=d,n=u)}}if(i<1e17)return n}for(let o=0;o<this.n;o+=2){let l=(this.X[o]-t)**2+(this.Z[o]-e)**2;l<i&&(i=l,n=o)}return n}proj(t,e,i,n){let r=i;r<0&&(r=this.nearest(t,e));let a=(this.X[r]-t)**2+(this.Z[r]-e)**2;for(let M=0;M<60;M++){let _=this.w(r-1),A=this.w(r+1),y=(this.X[_]-t)**2+(this.Z[_]-e)**2,b=(this.X[A]-t)**2+(this.Z[A]-e)**2;if(y<a&&y<=b)r=_,a=y;else if(b<a)r=A,a=b;else break}let l=(t-this.X[r])*this.TX[r]+(e-this.Z[r])*this.TZ[r]>=0?r:this.w(r-1),c=this.w(l+1),h=this.X[c]-this.X[l],u=this.Z[c]-this.Z[l],d=h*h+u*u||1,f=((t-this.X[l])*h+(e-this.Z[l])*u)/d;(this.loop||l>0&&c<this.n-1)&&(f=f<0?0:f>1?1:f);let m=this.TX[l]+(this.TX[c]-this.TX[l])*f,v=this.TZ[l]+(this.TZ[c]-this.TZ[l])*f,p=Math.hypot(m,v)||1;m/=p,v/=p;let g=this.X[l]+h*f,x=this.Z[l]+u*f;return n.i=r,n.s=(l+f)*this.ds,n.tx=m,n.tz=v,n.d=(t-g)*-v+(e-x)*m,n.y=this.Y[l]+(this.Y[c]-this.Y[l])*f,n.g=this.G[l]+(this.G[c]-this.G[l])*f,n}at(t,e=0,i={}){let n=t/this.ds;this.loop?n=(n%this.n+this.n)%this.n:n=Math.max(0,Math.min(this.n-1.001,n));let r=Math.floor(n),a=this.w(r+1),o=n-r,l=this.TX[r]+(this.TX[a]-this.TX[r])*o,c=this.TZ[r]+(this.TZ[a]-this.TZ[r])*o,h=Math.hypot(l,c)||1;return l/=h,c/=h,i.tx=l,i.tz=c,i.x=this.X[r]+(this.X[a]-this.X[r])*o-c*e,i.z=this.Z[r]+(this.Z[a]-this.Z[r])*o+l*e,i.y=this.Y[r]+(this.Y[a]-this.Y[r])*o,i.i=r,i.g=this.G[r],i}line(){let t=this.n,e=this.off=new Float64Array(t),i=this.hw-1.55,n=o=>this.X[o]-this.TZ[o]*e[o],r=o=>this.Z[o]+this.TX[o]*e[o];for(let o=0;o<900;o++){let l=o<500?5:o<750?3:1;for(let c=0;c<t;c++){if(!this.loop&&(c<l||c>=t-l))continue;let h=this.w(c-l),u=this.w(c+l),d=(n(h)+n(u))/2,f=(r(h)+r(u))/2,m=(d-this.X[c])*-this.TZ[c]+(f-this.Z[c])*this.TX[c];e[c]+=(Math.max(-i,Math.min(i,m))-e[c])*.55}}this.smooth(e,3);let a=this.RK=new Float64Array(t);for(let o=0;o<t;o++){let l=this.w(o-2),c=this.w(o+2),h=n(o)-n(l),u=r(o)-r(l),d=n(c)-n(o),f=r(c)-r(o),m=(Math.hypot(h,u)+Math.hypot(d,f))/2||1;a[o]=Math.atan2(h*f-u*d,h*d+u*f)/m}this.smooth(a,3)}profile(t,e,i,n=0){let r=this.n,a=new Float64Array(r),o=9.81;for(let l=0;l<r;l++){let h=Math.abs(this.RK[l])+1e-5-t*n;a[l]=Math.min(i,h>1e-4?Math.sqrt(t*o/h):i)}for(let l=0;l<2;l++)for(let c=r-1;c>=0;c--){let h=this.w(c+1);if(h<=c&&!this.loop)continue;let u=Math.sqrt(a[h]*a[h]+2*e*this.ds);a[c]>u&&(a[c]=u)}return a}};var cr={uFogSun:{value:new Ft(0,0,0)},uSunV:{value:new F(0,1,0)}};Zt.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogP;
#endif`;Zt.fog_vertex=`#ifdef USE_FOG
vFogP=mvPosition.xyz;
#endif`;Zt.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor; varying vec3 vFogP; uniform float fogDensity; uniform vec3 uFogSun,uSunV;
#endif`;Zt.fog_fragment=`#ifdef USE_FOG
{ float fd=length(vFogP); float ff=1.-exp(-fd*fogDensity); vec3 fc=fogColor+uFogSun*pow(max(dot(vFogP/fd,uSunV),0.),6.); gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,ff); }
#endif`;var Gv=s=>{s.uniforms.uFogSun=cr.uFogSun,s.uniforms.uSunV=cr.uSunV},Vv={morning:{sky:"morning",sun:[1,.86,.68],I:6.5,el:14,exp:.74,fog:[.8,.84,.9],fs:[.55,.38,.2],fd:1,env:1,lamp:0,win:.08,head:0,wet:0},noon:{sky:"noon",sun:[1,.955,.88],I:12.5,exp:.66,skyM:1.7,fog:[.66,.77,.92],fs:[.25,.22,.18],fd:.55,env:1.15,lamp:0,win:0,head:0,wet:0},golden:{sky:"golden",sun:[1,.62,.32],I:10,el:9,exp:.78,fog:[.62,.52,.5],fs:[1.5,.75,.3],fd:.9,env:1.6,lamp:.12,win:.2,head:1,wet:0,skyM:.72},dusk:{sky:"dusk",sun:[1,.55,.42],I:1.6,el:6,exp:.8,fog:[.3,.27,.4],fs:[.9,.4,.3],fd:.8,env:.75,lamp:2.2,win:.42,head:1,wet:.55},night:{sky:"night",sun:[.55,.68,1],I:.32,el:38,exp:1.12,fog:[.05,.05,.072],fs:[0,0,0],fd:.9,env:.19,lamp:4.2,win:.5,head:1,wet:.8,skyK:.1},rain:{sky:"overcast",sun:[.9,.95,1],I:1.2,el:45,exp:.7,fog:[.5,.54,.6],fs:[0,0,0],fd:2.3,env:.85,lamp:.35,win:.3,head:1,wet:1}},Hv={mc_belle:[5,4,3.3,3.6],mc_ochre:[5,4,3.1,3.4],mc_tower:[4,5,4.2,3.1],ny_brick:[5,4,2.9,3.4],ny_deco:[5,5,2.8,3.7],ny_bronze:[6,6,2.4,3.9],ny_glass:[6,6,3,4],tk_fin:[6,6,3.2,4],tk_resi:[4,5,4.2,3],tk_tile:[4,5,4,3.5]},an=(s,t,e)=>(s.onBeforeCompile=i=>{Gv(i),Ic(i),e(i)},s.customProgramCacheKey=()=>t,s),Hn=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`)},Ss="float h21(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); } float fbm(vec2 p){ return vn(p)*.5+vn(p*2.13+7.)*.27+vn(p*4.31+3.)*.15+vn(p*9.1)*.08; }",Dc=class{constructor(t,e,i){this.name=t,this.tod=e,this.q=i,this.scene=new ji,this.time={value:0},this.group=new Ne,this.scene.add(this.group)}async load(t){let e=this.C=Vv[this.tod],i=this.scene,n=["monaco","nyc","tokyo"].includes(this.name),r={monaco:"mc",nyc:"ny",tokyo:"tk"}[this.name],a=(st,H=!0)=>si(`tex/g_${st}.webp`,{srgb:H,repeat:!0}),[o,l,c,h,u,d,f,m,v,p,g,x,M]=await Promise.all([aa(`world/${this.name}.wld`),df("sky/sky.json"),si(`sky/sky_${e.sky}.webp`),uf(`sky/env_${e.sky}.hdr`),si(`world/${this.name}_splat.webp`),si(`world/${this.name}_light.webp`),a("asphalt"),a("asphalt_n",0),a(n?"paver":"gravel"),a(this.name=="bigsur"?"grass2":"grass"),a(this.name=="bigsur"?"grass2_n":"grass_n",0),a(this.name=="bigsur"?"cliff":"rock"),a(this.name=="bigsur"?"cliff_n":"rock_n",0)]),_=this.M=o.meta,A=o.bins;this.track=new Lc(_,A.c),this.city=n;let y=_.grid;wi.light.value=d,wi.area.value.set(y.x0,y.z0,1/((y.nx-1)*y.res),1/((y.nz-1)*y.res)),wi.amt.value=e.lamp,this.wet=e.wet;let b=l[e.sky],[S,E,w]=b.sun;if(e.el){let st=Math.hypot(S,w),H=e.el*Math.PI/180;S*=Math.cos(H)/st,w*=Math.cos(H)/st,E=Math.sin(H)}let C=0;if(this.name=="bigsur"&&["golden","dusk"].includes(this.tod)){C=Math.atan2(w,S)-Math.atan2(.8,-.6);let st=Math.cos(C),H=Math.sin(C);[S,w]=[S*st+w*H,-S*H+w*st]}i.environmentRotation.set(0,C,0);let L=this.sunDir=new F(S,E,w).normalize(),P=e.skyK||1,D=new Vn(t);i.environment=D.fromEquirectangular(h).texture,D.dispose(),i.environmentIntensity=e.env,this.envI=e.env;let U=this.sun=new Rc(new Ft(...e.sun),e.I);U.position.copy(L),U.castShadow=!0,U.shadow.mapSize.set(this.q.shadow,this.q.shadow),U.shadow.camera.far=n?260:360,U.shadow.bias=-4e-4,U.shadow.normalBias=.06,U.shadow.radius=1.6,i.add(U);let z=new Ft(...e.fog);i.fog=new Cr(z,e.fd*(n?62e-5:16e-5)),cr.uFogSun.value.setRGB(...e.fs);let B=this.dome=new Nt(new Hr(1,48,32),new Re({side:Ve,depthWrite:!1,depthTest:!1,uniforms:{t:{value:c},ry:{value:new gt(Math.cos(C),Math.sin(C))},k:{value:b.scale*P*(e.env>.5?e.env:1)*(e.skyM||1)},sd:{value:L},sc:{value:new Ft(...e.sun).multiplyScalar(e.I*(this.tod=="night"?0:26))},f:{value:z},fs:cr.uFogSun,hz:{value:this.tod=="rain"?.3:this.tod=="night"?.16:.07},night:{value:this.tod=="night"?1:0}},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform float k,hz,night; uniform vec3 sd,sc,f,fs; uniform vec2 ry; void main(){ vec3 n=normalize(d); vec2 h2=vec2(n.x*ry.x-n.z*ry.y,n.x*ry.y+n.z*ry.x); vec2 q=vec2(atan(h2.y,h2.x)/6.2831853+.5,acos(clamp(n.y,-1.,1.))/3.14159265/.52); vec3 c=textureGrad(t,vec2(q.x,min(q.y,.955)),vec2(.0002,0.),vec2(0.,.0004)).rgb; c=c*c*k; c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.55,.75,1.35),night*.8);
        float m=dot(n,sd); c+=sc*smoothstep(.99985,.99996,m); c+=sc*.0011*pow(max(m,0.),900.); vec3 fc=f+fs*pow(max(m,0.),6.); c=mix(fc,c,smoothstep(-.005,hz,n.y)); gl_FragColor=vec4(c,1.); }`}));B.renderOrder=-10,B.frustumCulled=!1,i.add(B);let X=A.h,G=(st,H)=>X[Math.max(0,Math.min(y.nz-1,H))*y.nx+Math.max(0,Math.min(y.nx-1,st))]/16-100;this.hAt=(st,H)=>{let it=(st-y.x0)/y.res,ht=(H-y.z0)/y.res,Et=Math.floor(it),ut=Math.floor(ht),Dt=it-Et,de=ht-ut;return(G(Et,ut)*(1-Dt)+G(Et+1,ut)*Dt)*(1-de)+(G(Et,ut+1)*(1-Dt)+G(Et+1,ut+1)*Dt)*de};let K={uSp:{value:u},uA:{value:f},uP:{value:v},uG:{value:p},uGn:{value:g},uR:{value:x},uRn:{value:M},uK:{value:new le(n?1:0,this.name=="furka"?1:0,e.wet,this.name=="bigsur"?1:0)}},rt=this.terrMat=an(new pe({roughness:.95,metalness:0}),"terr",st=>{Object.assign(st.uniforms,K),Hn(st),st.fragmentShader=st.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uSp,uA,uP,uG,uGn,uR,uRn; uniform vec4 uK; float gWet; ${sn} ${Ss}
        vec3 two(sampler2D t,vec2 p){ return texture2D(t,p).rgb*.62+texture2D(t,p.yx*.173+.37).rgb*.38; }`).replace("#include <map_fragment>",`vec3 gn=normalize(cross(dFdx(vW),dFdy(vW))); if(gn.y<0.) gn=-gn; vec2 q=vW.xz; float ds=length(vViewPosition); vec2 sq=(q-uLA.xy)*uLA.zw; vec3 sp=texture2D(uSp,sq).rgb; bool ins=sq.x>0.&&sq.y>0.&&sq.x<1.&&sq.y<1.; if(!ins) sp=vec3(0.,1.,1.);
        float big=fbm(q*.006),mid=fbm(q*.045); vec3 G=mix(two(uG,q*.19),texture2D(uG,q*.013).rgb*.6+texture2D(uG,q*.0037).rgb*.4,smoothstep(60.,420.,ds))*(.72+.6*mid); vec3 R3; { vec3 w=pow(abs(gn),vec3(4.)); w/=w.x+w.y+w.z; R3=texture2D(uR,vW.zy*.07).rgb*w.x+texture2D(uR,q*.07).rgb*w.y+texture2D(uR,vW.xy*.07).rgb*w.z; R3*=.7+.5*texture2D(uR,vW.xz*.011+vW.y*.013).r; }
        vec3 col; float ro=.95; gWet=0.;
        if(uK.x>.5){ vec3 P=texture2D(uP,q*.22).rgb*.95; vec3 A=two(uA,q*.21)*.95; float as=smoothstep(.35,.6,sp.r+.08*(mid-.5)); col=mix(P*vec3(.92,.91,.9)*(.8+.35*mid),G*vec3(.62,.72,.5),smoothstep(.3,.7,sp.g)); col=mix(col,A,as); if(!ins) col=G*.7; col=mix(col,R3*.9,smoothstep(.75,.6,gn.y)*(1.-as)*step(sp.r,.3)); col*=mix(.45,1.,sp.b); gWet=uK.z*max(as,.6*(1.-sp.g)); }
        else { float rock=smoothstep(.86,.70,gn.y+.16*(mid-.5)); if(uK.y>.5){ col=mix(G*vec3(.80,.86,.66),G*vec3(1.05,.92,.68),smoothstep(.35,.7,big)); float al=smoothstep(2150.,2550.,vW.y+180.*(big-.5)); rock=max(rock,al*.75*smoothstep(.35,.6,mid)); col=mix(col,R3*vec3(.86,.88,.92),rock); float sn=smoothstep(2480.,2760.,vW.y+260.*(mid-.5)+120.*gn.y)*smoothstep(.55,.8,gn.y); col=mix(col,vec3(.86,.9,.96),sn); ro=mix(ro,.6,sn); }
          else { vec3 dry=vec3(.60,.50,.30)*(.55+.7*texture2D(uG,q*.19).g*1.6); col=mix(G*vec3(1.0,1.06,.66),dry*.8,smoothstep(.42,.62,big+.15*(mid-.5))); col=mix(col,R3*vec3(.95,.84,.72)*.95,rock); col=mix(col,vec3(.70,.62,.50),smoothstep(5.,1.5,vW.y)*(1.-rock)); }
          gWet=uK.z*.4; }
        col*=mix(1.,.62,gWet); diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(ro,.32,gWet);").replace("#include <normal_fragment_maps>","{ float fa=1.-smoothstep(60.,240.,ds); vec3 tn=(uK.x>.5?vec3(0.,0.,1.):texture2D(uGn,q*.19).xyz*2.-1.); vec3 rn=texture2D(uRn,(abs(gn.x)>abs(gn.z)?vW.zy:vW.xy)*.07).xyz*2.-1.; float rk2=smoothstep(.86,.70,gn.y); vec3 wn=inverseTransformDirection(normal,viewMatrix); wn=normalize(wn+(1.-rk2)*vec3(tn.x,0.,-tn.y)*.8*fa+rk2*(abs(gn.x)>abs(gn.z)?vec3(0.,rn.y,rn.x):vec3(rn.x,rn.y,0.))*1.1); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,inverseTransformDirection(normal,viewMatrix))*diffuseColor.rgb;").replace("#include <dithering_fragment>","gl_FragColor.a=1.-gWet*.55*smoothstep(.75,.95,gn.y);")}),lt=(st,H,it,ht,Et,ut,Dt,de,Gt)=>{for(let ie=0;ie<H-1;ie+=32)for(let Q=0;Q<st-1;Q+=32){let dt=Math.min(32,st-1-Q),et=Math.min(32,H-1-ie),pt=new Float32Array((dt+1)*(et+1)*3),bt=new Int8Array((dt+1)*(et+1)*4),Wt=[],Pt=1e9,Kt=-1e9;for(let k=0;k<=et;k++)for(let fe=0;fe<=dt;fe++){let Ot=k*(dt+1)+fe,te=Q+fe,at=ie+k,ge=ut(te,at);pt[Ot*3]=it+te*Et,pt[Ot*3+1]=ge,pt[Ot*3+2]=ht+at*Et;let Bt=ut(te-1,at)-ut(te+1,at),Vt=ut(te,at-1)-ut(te,at+1),I=Math.hypot(Bt,2*Et,Vt);bt[Ot*4]=Bt/I*127,bt[Ot*4+1]=2*Et/I*127,bt[Ot*4+2]=Vt/I*127,Pt=Math.min(Pt,ge),Kt=Math.max(Kt,ge)}if(Kt<-5)continue;for(let k=0;k<et;k++)for(let fe=0;fe<dt;fe++){let Ot=k*(dt+1)+fe,te=Ot+1,at=Ot+dt+1,ge=at+1;Math.abs(pt[Ot*3+1]-pt[ge*3+1])<Math.abs(pt[te*3+1]-pt[at*3+1])?Wt.push(Ot,at,ge,Ot,ge,te):Wt.push(Ot,at,te,te,at,ge)}let $t=new oe;$t.setAttribute("position",new xe(pt,3)),$t.setAttribute("normal",new xe(bt,4,!0)),$t.setIndex(Wt),$t.computeBoundingSphere();let se=new Nt($t,de);se.receiveShadow=!0,se.castShadow=!n,this.group.add(se)}};if(lt(y.nx,y.nz,y.x0,y.z0,y.res,G,1,rt),_.far){let st=_.far,H=A.far;lt(st.n,st.n,st.x0,st.z0,st.res,(it,ht)=>H[Math.max(0,Math.min(st.n-1,ht))*st.n+Math.max(0,Math.min(st.n-1,it))]/8-100,1,rt)}else{let st=new Nt(new as(700,9e3,48,1),rt);st.rotation.x=-Math.PI/2,st.position.set(y.x0+y.nx*y.res/2,this.track.Y.reduce((H,it)=>H+it)/this.track.n-7,y.z0+y.nz*y.res/2),this.group.add(st)}if(await this.buildings(o,r),this.road(f,m,v),await this.props(A,r),_.sea&&this.water(),this.name=="bigsur"){this.bridges();let st=this.group.children.filter(it=>it.geometry?.type=="BoxGeometry"&&it.material.color?.getHex()==10722446),H=new Map;for(let it of st){it.updateMatrix(),it.geometry.applyMatrix4(it.matrix);let ht=Math.round(it.geometry.attributes.position.getZ(0)/260);(H.get(ht)||H.set(ht,[]).get(ht)).push(it.geometry),this.group.remove(it)}for(let it of H.values()){let ht=new Nt(rf(it),st[0].material);ht.castShadow=ht.receiveShadow=!0,this.group.add(ht)}}return this}async buildings(t,e){let i=this.C,n=await hf(await this.layers(t,e),this.q.shadow<1500?512:1024,!0),a=t.meta.layers.map(l=>Hv[l]),o=an(new pe({roughness:.8,metalness:0}),"bld",l=>{Object.assign(l.uniforms,{uF:{value:n},uMap:{value:this.lmap},uGrd:{value:a.map(c=>new le(...c))},uWin:{value:i.win},uNight:{value:i.lamp},uShop:{value:this.shop},uEI:{value:this.tod=="night"?1:this.tod=="dusk"?1.2:1.5},uWet:{value:i.wet}}),Hn(l),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float aL,aS,aT; attribute vec2 aU; varying vec2 vU; flat varying vec3 vI;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aU/32.; vI=vec3(aL,aS,aT);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; varying vec3 vW; varying vec2 vU; flat varying vec3 vI; uniform sampler2DArray uF; uniform float uMap[10]; uniform vec4 uGrd[10]; uniform float uWin,uNight,uShop,uEI,uWet; float gW; vec3 gE; ${sn} ${Ss}`).replace("#include <map_fragment>",`gW=0.; gE=vec3(0.); float ds=length(vViewPosition); vec3 col; float sd=vI.y/255.; int li=int(vI.x+.5);
        if(vI.z>1.5||li>200){ col=vec3(.34,.33,.32)*(.55+.6*fbm(vW.xz*.35+sd*9.))*(li>200?1.5:1.); }
        else { vec4 G=uGrd[li]; float ly=uMap[li]; vec2 cell=vec2(vU.x/G.z,(vU.y-4.4*step(.5,vI.z))/G.w); vec4 t; 
          if(vI.z>.5&&vU.y<4.4){ vec2 q=vec2(vU.x/18.4+sd*.75,1.-(vU.y/4.4)); t=texture(uF,vec3(q.x,q.y,uShop)); col=t.rgb*.8; gE=t.rgb*t.rgb*t.a*(uNight*3.2+.25); gW=t.a*.5; }
          else { vec2 q=vec2(cell.x/G.x+floor(sd*5.)/G.x,-cell.y/G.y); t=texture(uF,vec3(q,ly)); vec3 tint=mix(vec3(1.),mix(vec3(1.06,.97,.88),vec3(.9,.97,1.05),sd),.5)*(.82+.32*fract(sd*7.3)); col=t.rgb*tint; gW=t.a; 
            vec2 id=floor(cell); float r1=h21(id+vI.y*1.7),r2=h21(id*1.31+vI.y+3.),gl=(ly<.5&&uShop<-1.)?1.:0.; float big=(ly>-1.&&G.z<3.05&&G.w>3.6)?.55:1.; float on=step(r1,uWin*(.35+.75*fract(sd*3.7))*big); vec2 cf=fract(cell); float inn=(.35+.65*smoothstep(0.,.9,cf.y))*(.55+.45*vn(vec2(cell.x*7.,id.y*3.+sd*9.)))*(.35+1.3*dot(t.rgb,vec3(.4))); vec3 lc=r2<.62?vec3(1.,.67,.34):r2<.86?vec3(1.,.86,.66):vec3(.72,.86,1.); 
            float fd=smoothstep(700.,200.,ds); gE=lc*t.a*mix(uWin*.22,on*(.25+1.2*r2*r2)*inn,fd)*uEI*1.25; }
          col*=mix(.72,1.,smoothstep(0.,7.,vU.y)); }
        diffuseColor.rgb=col*mix(1.,.05,gW*.85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86-.25*uWet,.07,smoothstep(.2,.7,gW));").replace("#include <metalnessmap_fragment>","float metalnessFactor=0.;").replace("#include <normal_fragment_maps>","if(gW>.2&&vI.z<1.5){ vec2 id=floor(vU/vec2(1.6,2.)); vec3 j=vec3(h21(id+vI.y),h21(id+7.7),h21(id+3.1))-.5; normal=normalize(normal+j*.05*smoothstep(500.,80.,length(vViewPosition))); }").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularColor=mix(material.specularColor,vec3(.09,.1,.115),smoothstep(.2,.7,gW));`).replace("#include <emissivemap_fragment>","vec3 wn=inverseTransformDirection(normal,viewMatrix); totalEmissiveRadiance+=gE+lampLight(vW,wn)*diffuseColor.rgb*exp(-max(vU.y-3.,0.)*.11)*step(vI.z,1.5)*1.3;")});this.bmat=o;for(let l of t.parts){let c=new oe,h=l.vb.buffer,u=new di(new Uint16Array(h),8),d=new di(new Int16Array(h),8),f=new di(l.vb,16),m=new di(new Int8Array(h),16),v=(g,x,M,_)=>new vi(g,x,M,_);c.setAttribute("position",v(u,3,0,!0)),c.setAttribute("normal",v(m,3,8,!0)),c.setAttribute("aL",v(f,1,6,!1)),c.setAttribute("aS",v(f,1,7,!1)),c.setAttribute("aT",v(f,1,11,!1)),c.setAttribute("aU",v(d,2,6,!1)),c.setIndex(new xe(l.ib,1)),c.boundingBox=new hi(new F,new F(1,1,1)),c.boundingSphere=new ui(new F(.5,.3,.5),.87);let p=new Nt(c,o);p.position.set(...l.lo),p.scale.setScalar(l.sc),p.castShadow=p.receiveShadow=!0,this.group.add(p)}}async layers(t,e){let i=t.meta.layers,n=new Set;for(let o of t.parts)for(let l=0;l<o.nv;l++)o.vb[l*16+6]<200&&n.add(o.vb[l*16+6]);let r=[...n];this.lmap=i.map((o,l)=>Math.max(0,r.indexOf(l)));let a=r.map(o=>[`tex/f_${i[o]}.webp`,`tex/f_${i[o]}_m.webp`]);return this.shop=-1,e&&(this.shop=a.length,a.push([`tex/s_${e}.webp`,`tex/s_${e}_m.webp`])),a.length?a:[["tex/f_mc_ochre.webp"]]}strip(t,e,{from:i=0,to:n=this.track.n,side:r=1,step:a=1,filter:o,limit:l=0,mir:c=1}={}){let h=this.track,u=[],d=[],f=[],m=[],v=t.length,p=0,g=!1,x=h.loop&&n==h.n&&i==0?n+1:n;for(let A=i;A<x;A+=a){let y=h.w(A);if(!(!o||o(y))){g=!1;continue}let S=h.K[y];for(let[E,w,C]of t){let L=E*r;l&&Math.abs(S)>.01&&Math.sign(L)==Math.sign(S)&&(L=Math.sign(L)*Math.min(Math.abs(L),.86/Math.abs(S))),u.push(h.X[y]-h.TZ[y]*L,h.Y[y]+w,h.Z[y]+h.TX[y]*L),d.push(C??E,A*h.ds*c),f.push(h.off[y],h.K[y])}if(g)for(let E=0;E<v-1;E++){let w=(p-1)*v+E,C=w+1,L=w+v,P=L+1;r>0?m.push(w,C,L,C,P,L):m.push(w,L,C,C,L,P)}g=!0,p++}let M=new oe;M.setAttribute("position",new Yt(u,3)),M.setAttribute("uv",new Yt(d,2)),M.setAttribute("aX",new Yt(f,2)),M.setIndex(m),M.computeVertexNormals();let _=new Nt(M,e);return _.receiveShadow=!0,_.frustumCulled=!1,this.group.add(_),_}road(t,e,i){let n=this.track,r=this.hwR=n.hw+1,a=this.city,o=this.name,l=this.C,c={monaco:0,nyc:1,tokyo:2,furka:3,bigsur:4}[o];this.rainU={value:this.tod=="rain"?1:0};let h=an(new pe({roughness:.9}),"road",m=>{Object.assign(m.uniforms,{uA:{value:t},uN:{value:e},uHw:{value:n.hw},uSt:{value:c},uWet:{value:l.wet},uL:{value:n.L},uTm:this.time,uRain:this.rainU,uLoop:{value:n.loop?1:0}}),Hn(m),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aX; varying vec2 vR; varying vec2 vX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=uv; vX=aX;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec2 vR,vX; uniform sampler2D uA,uN; uniform float uHw,uSt,uWet,uL,uTm,uRain,uLoop; float gR; vec3 gN; ${sn} ${Ss} float ln(float x,float c,float w){ float a=fwidth(x)+.004; return 1.-smoothstep(w,w+a,abs(x-c)); }`).replace("#include <map_fragment>",`vec2 q=vW.xz; float d=vR.x,s=vR.y,ad=abs(d); float ds=length(vViewPosition); vec3 a1=texture2D(uA,q*.31).rgb,a2=texture2D(uA,vec2(q.y,-q.x)*.083+.3).rgb; float mid=fbm(q*.16),big=fbm(q*.021);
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
        if(uRain>.5&&ds<40.){ for(int k=0;k<2;k++){ vec2 g=q*(1.7+float(k)*.9),id=floor(g),f=fract(g)-.5; float h=h21(id+float(k)*17.),tt=fract(uTm*1.4+h); vec2 o=(vec2(h21(id+3.),h21(id+9.))-.5)*.5; float r=length(f-o); gN.xy+=normalize(f-o+1e-4)*sin((r-tt*.42)*42.)*exp(-abs(r-tt*.42)*20.)*(1.-tt)*.55*pud; } }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86-.12*rl,.09,smoothstep(.2,.95,gR));").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(gN.x,0.,-gN.y,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,vec3(0.,1.,0.))*(diffuseColor.rgb+vec3(.012)*gR);").replace("#include <dithering_fragment>","gl_FragColor.a=1.-min(gR,.98);")});this.roadMat=h;let u=n.hw;this.strip([[-r-.5,-.02],[-u,0],[-u*.5,.015],[0,.03],[u*.5,.015],[u,0],[r+.5,-.02]],h,{limit:1});let d=an(new pe({roughness:.85}),"verge"+a,m=>{Object.assign(m.uniforms,{uP:{value:i},uG:{value:(this.terrMat,null)},uWet:{value:l.wet}}),Hn(m),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=uv;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec2 vR; uniform sampler2D uP; uniform float uWet; ${sn} ${Ss}`).replace("#include <map_fragment>",`float mid=fbm(vW.xz*.2); vec3 col=texture2D(uP,${a?"vec2(vR.x,vR.y)*.25":"vW.xz*.42"}).rgb*(.72+.45*mid)*${a?"vec3(.90,.89,.88)":o=="bigsur"?"vec3(.92,.80,.62)*.8":"vec3(.8,.8,.78)*.8"}; ${a?"col=mix(col,vec3(.5,.49,.47)*(.8+.3*mid),step(vR.x,"+(r+.85).toFixed(2)+"));":""} col*=1.-.4*uWet; diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.88,.35,uWet);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,vec3(0.,1.,0.))*diffuseColor.rgb;").replace("#include <dithering_fragment>","gl_FragColor.a=1.-uWet*.35;")}),f=m=>!n.B[m];for(let m of[-1,1])this.strip(a?[[r+.3,-.05],[r+.32,.14],[r+.85,.15],[u+6.4,.16],[u+6.6,-1.2]]:[[r,-.03],[r+1.2,-.02],[r+2.6,-.14],[r+4.2,-.9]],d,{side:m,limit:1,filter:f});this.barriers(r)}barriers(t){let e=this.track,i=this.city,n=this.name,r=document.createElement("canvas");r.width=2048,r.height=128;let a=r.getContext("2d");[["#0b0d12","#fff","MERIDIAN"],["#e4002b","#fff","VANTA TYRES"],["#f4f4f2","#0b0d12","NOEMA"],["#0a49c4","#fff","HELIOS OIL"],["#0b0d12","#ffd400","LUMO"],["#f4f4f2","#e4002b","KESTREL"]].forEach(([h,u,d],f)=>{let m=341.3333333333333;a.fillStyle=h,a.fillRect(f*m,0,m,128),a.fillStyle=u,a.font='italic 900 62px "Helvetica Neue",Arial,sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(d,f*m+m/2,68,m-30)});let l=new In(r);l.colorSpace=Fe,l.wrapS=qi,l.anisotropy=8;let c=(h,u,d={})=>an(new pe({side:Ce,roughness:.7,...d}),h,f=>{f.uniforms.uB={value:l},Hn(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=uv;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec2 vR; uniform sampler2D uB; ${sn} ${Ss}`).replace("#include <map_fragment>",u).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lampLight(vW,vec3(0.,.6,0.))*diffuseColor.rgb;")});if(i){let h=this.barMat=c("barC","float m=fbm(vW.xz*.8+vW.y*2.); vec3 col=vec3(.56,.55,.53)*(.7+.4*m); float jt=1.-smoothstep(.02,.05,abs(fract(vR.y/4.)-.5)*4.-1.98+2.*0.); vec2 q=vec2(vR.y/27.,(vR.x-.18)/.62); if(q.y>0.&&q.y<1.) col=texture2D(uB,q).rgb*(.72+.3*m); if(vR.x<.18) col*=.62; col*=.55+.45*smoothstep(0.,.25,vR.x); diffuseColor.rgb=col;"),u=this.fenMat=c("fence","vec2 g=abs(fract(vec2(vR.y,vR.x)/.13)-.5); float fw=max(fwidth(vR.y),fwidth(vR.x))/.13; float l=max(smoothstep(.42-fw*.5,.46,g.x),smoothstep(.42-fw*.5,.46,g.y)); float cov=mix(l,.16,smoothstep(.25,1.1,fw)); float post=step(abs(fract(vR.y/4.)-.5)*4.,.045); float top=step(abs(vR.x-3.1),.04); diffuseColor=vec4(vec3(.30,.31,.33),max(cov*.75,max(post,top))); ",{transparent:!0,depthWrite:!1,roughness:.4,metalness:.6});for(let d of[-1,1]){let f=this.strip([[t-.06,0,0],[t+.1,.25,.25],[t+.16,.92,.92],[t+.34,.92,.95],[t+.42,0,1]],h,{side:d,limit:1,mir:-d});f.castShadow=!0;let m=this.strip([[t+.26,.92,1],[t+.26,2.7,2.7],[t+.1,3.12,3.14]],u,{side:d,limit:1});m.renderOrder=3,m.receiveShadow=!1}}else{let h=this.barMat=c("rail","float m=fbm(vec2(vR.y*.7,vR.x*8.)); vec3 col=vec3(.62,.64,.66)*(.75+.35*m); diffuseColor.rgb=col;",{roughness:.42,metalness:.85}),u=c("wall","float m=fbm(vec2(vR.y*1.1,vR.x*2.3)); vec2 id=floor(vec2(vR.y/.62+.5*step(.5,fract(vR.x/.5)),vR.x/.25)); vec2 f=abs(fract(vec2(vR.y/.62+.5*step(.5,fract(vR.x/.5)),vR.x/.25))-.5); vec3 col=vec3(.42,.39,.35)*(.6+.6*h21(id))*(.7+.5*m); col*=1.-.6*smoothstep(.42,.49,max(f.x,f.y)); diffuseColor.rgb=col;"),d=(m,v)=>{let p=(e.hw+9)*m,g=this.hAt(e.X[v]-e.TZ[v]*p,e.Z[v]+e.TX[v]*p);return e.Y[v]-g},f=[-1,1].map(m=>{let v=new Uint8Array(e.n);for(let p=0;p<e.n;p++)v[p]=1;return v});this.rails=f;for(let m of[-1,1]){let v=x=>!e.B[x],p=n=="furka"&&m>0,g=p?this.strip([[t,0,0],[t+.02,.62,.62],[t+.4,.66,.9],[t+.42,-.6,2]],u,{side:m,limit:1,filter:v}):this.strip([[t+.1,.42,0],[t+.03,.49,.1],[t+.1,.56,.2],[t+.1,.6,.24],[t+.03,.67,.34],[t+.1,.74,.44]],h,{side:m,limit:1,filter:v});if(g.castShadow=!0,!p){let x=new De(.1,.95,.14),M=[],_=new ee;for(let y=0;y<e.n;y+=2)if(v(y)){let b=(t+.18)*m,S=e.K[y];if(Math.abs(S)>.01&&Math.sign(S)==m&&Math.abs(b)>.86/Math.abs(S))continue;M.push(_.clone().makeRotationY(Math.atan2(e.TX[y],e.TZ[y])).setPosition(e.X[y]-e.TZ[y]*b,e.Y[y]+.24,e.Z[y]+e.TX[y]*b))}let A=new bn(x,new pe({color:7171952,roughness:.6,metalness:.5}),M.length);M.forEach((y,b)=>A.setMatrixAt(b,y)),A.frustumCulled=!1,this.group.add(A)}}}}async props(t,e){let i=this.track,n=this.C,r=n.lamp>.3,a=this.scene,o=new ee,l=new ci,c=new F(0,1,0),h=new F,u=new F(1,1,1),d=this.M.treeTypes,f={palm:[.992,.65],plane:[.991,.82],spruce:[.991,.49],cypress:[.626,.99],zelkova:[.991,.82],pine:[.747,.99]},m=t.tree.length/5;this.treeMats=[];let v={noon:[1.15,1.25,1.4],morning:[1.05,1.08,1.12],golden:[1.15,1,1.02],dusk:[.42,.38,.52],night:[.016,.02,.034],rain:[.95,1,1.06]}[this.tod];for(let g=0;g<d.length;g++){let x=await si(`tex/t_${d[g]}.webp`,{srgb:!0}),M=[];for(let E=0;E<m;E++)t.tree[E*5+4]==g&&E%10/10<this.q.trees+.01&&M.push(t.tree[E*5],t.tree[E*5+1],t.tree[E*5+2],t.tree[E*5+3]/f[d[g]][0]);if(!M.length)continue;let _=new Kr;_.setAttribute("position",new Yt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),_.setAttribute("uv",new Yt([0,1,1,1,1,0,0,0],2)),_.setIndex([0,1,2,0,2,3]),_.setAttribute("iP",new Cn(new Float32Array(M),4)),_.instanceCount=M.length/4;let A=E=>`attribute vec4 iP; varying vec2 vUv; varying vec3 vFogP; varying vec3 vW; varying vec3 vC; varying float vH; uniform float tm; void main(){ vUv=uv; vH=fract(iP.x*.37+iP.z*.71); if(vH>.5) vUv.x=1.-vUv.x; vec3 r=${E?"normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]))":"normalize(vec3(-(cameraPosition.z-iP.z),0.,cameraPosition.x-iP.x))*-1."}; float sw=sin(tm*1.3+iP.x)*.012*position.y*position.y*iP.w; vec3 p=iP.xyz+r*(position.x*iP.w*(.92+.16*vH)+sw)+vec3(0.,position.y*iP.w,0.); vW=p; vC=vec3(0.); vec4 mv=viewMatrix*vec4(p,1.); vFogP=mv.xyz; gl_Position=projectionMatrix*mv; }`,y={map:{value:x},tm:this.time,amb:{value:new F(...v)},sc:{value:new F(...n.sun).multiplyScalar(n.I*.36)},sd:{value:this.sunDir},fogColor:{value:a.fog.color},fogDensity:{value:a.fog.density},...cr,uLM:wi.light,uLA:wi.area,uLK:wi.amt},b=new Re({uniforms:y,side:Ce,vertexShader:A(0),fragmentShader:`varying vec2 vUv; varying vec3 vFogP,vW; varying float vH; uniform sampler2D map; uniform vec3 amb,sc,sd,fogColor,uFogSun,uSunV; uniform float fogDensity; ${sn} void main(){ vec4 t=texture2D(map,vUv); float a=t.a; float lod=length(fwidth(vUv))*1024.; a=(a-.45)/max(fwidth(a),.08)+.5; if(a<.4) discard; vec3 V=normalize(cameraPosition-vW); vec3 R=normalize(vec3(-V.z,0.,V.x)); float x=(vUv.x*2.-1.)*(vH>.5?-1.:1.); vec3 n=normalize(V*(1.-.7*x*x)+R*-x*.9+vec3(0.,.9-1.5*vUv.y+.5,0.)); float l=dot(n,sd); float dl=max(l*.65+.35,0.); float tr=pow(max(dot(-V,sd),0.),4.)*.5; vec3 al=t.rgb*(.82+.36*vH); al=mix(al,al*al*1.6,.35); vec3 c=al*(amb*(.55+.45*n.y+.3)+sc*(dl*dl+tr)); vec3 lp=lampLight(vW,vec3(0.,.4,0.)); c+=al*lp*1.4*exp(-max(vUv.y<.0?0.:(1.-vUv.y)*6.-3.,0.)*.4);
        float fd=length(vFogP),ff=1.-exp(-fd*fogDensity); c=mix(c,fogColor+uFogSun*pow(max(dot(vFogP/fd,uSunV),0.),6.),ff); gl_FragColor=vec4(c,1.); }`});b.isTree=!0;let S=new Nt(_,b);S.frustumCulled=!1,S.castShadow=this.tod!="night",S.customDepthMaterial=new Re({uniforms:y,side:Ce,vertexShader:A(1),fragmentShader:"varying vec2 vUv; uniform sampler2D map; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(1.); }"}),this.group.add(S)}let p=t.lamp.length/4;if(p>4){let g=new Ri(.055,.09,7.6,8);g.translate(0,3.8,0);let x=new De(.07,.07,2.3);x.translate(0,7.55,1.1);let M=new De(.26,.09,.75);M.translate(0,7.5,2.1);let _=an(new pe({color:2369323,roughness:.5,metalness:.7}),"pole",b=>0),A=new Xe({color:r?new Ft(...{mc:[1,.72,.42],ny:[1,.8,.55],tk:[.92,.95,1]}[e]||[1,.8,.6]).multiplyScalar(18):new Ft(.5,.5,.5)}),y=[];for(let[b,S]of[[g,_],[x,_],[M,A]]){let E=new bn(b,S,p);for(let w=0;w<p;w++)l.setFromAxisAngle(c,t.lamp[w*4+3]),E.setMatrixAt(w,o.compose(h.set(t.lamp[w*4],t.lamp[w*4+1],t.lamp[w*4+2]),l,u));E.castShadow=S==_&&!r,E.frustumCulled=!1,this.group.add(E)}if(r){for(let b=0;b<p;b++){let S=t.lamp[b*4+3];y.push(t.lamp[b*4]+Math.sin(S)*2.1,t.lamp[b*4+1]+7.4,t.lamp[b*4+2]+Math.cos(S)*2.1)}this.glow(y,A.color.clone().multiplyScalar(.02),2.6)}}if(t.board.length){let g=["noema","neon","tour","lumo","vanta"],x=t.board.length/7;for(let M=0;M<5;M++){let _=[];for(let E=0;E<x;E++)t.board[E*7+6]==M&&_.push(E);if(!_.length)continue;let A=await si(`tex/b_${g[M]}.webp`,{srgb:!0,flip:!0}),y=new Xe({map:A,color:new Ft().setScalar(r?2.6:1.5*Math.min(1,n.env))}),b=new bn(new Je(1,1),y,_.length),S=new bn(new De(1.03,1.04,1),new pe({color:723982,roughness:.6}),_.length);_.forEach((E,w)=>{let[C,L,P,D,U,z]=t.board.subarray(E*7,E*7+7);l.setFromAxisAngle(c,D),b.setMatrixAt(w,o.compose(h.set(C,L,P),l,new F(U,z,1))),S.setMatrixAt(w,o.compose(h.set(C-Math.sin(D)*.22,L,P-Math.cos(D)*.22),l,new F(U,z,.4)))}),b.frustumCulled=S.frustumCulled=!1,this.group.add(b,S)}}await this.start(),this.name=="monaco"&&await this.harbour()}glow(t,e,i){let n=new oe;n.setAttribute("position",new Yt(t,3));let r=new Re({transparent:!0,depthWrite:!1,blending:gs,uniforms:{c:{value:e},s:{value:i},h:{value:900}},vertexShader:"uniform float s,h; void main(){ vec4 m=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(s*h/-m.z,220.); gl_Position.z-=.002*gl_Position.w; }",fragmentShader:"uniform vec3 c; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=pow(max(1.-r,0.),2.6); gl_FragColor=vec4(c*a*14.,0.); }"}),a=new Pn(n,r);return a.frustumCulled=!1,a.renderOrder=5,this.group.add(a),a}frame(t,e,i=0){let n=this.track.at(t,e);return{p:new F(n.x,n.y+i,n.z),a:Math.atan2(n.tx,n.tz)}}async start(t){let e=this.track,i=this.hwR;!e.loop&&t===void 0&&await this.start(e.L-120);let n=t??(e.loop?0:70),r=new Ne,a=this.frame(n+1,0);r.position.copy(a.p),r.rotation.y=a.a+Math.PI,this.group.add(r);let o=new pe({color:1382172,roughness:.45,metalness:.8}),l=this.C.lamp>.3,c=(p,g,x,M,_,A,y=o)=>{let b=new Nt(new De(p,g,x),y);return b.position.set(M,_,A),b.castShadow=b.receiveShadow=!0,r.add(b),b},h=i+1.1;for(let p of[-1,1])for(let g of[-.45,.45])for(let x of[0,.7])c(.09,7.6,.09,p*(h+x),3.8,g);for(let p of[6.1,7.6])for(let g of[-.45,.45])c(h*2+1.5,.09,.09,0,p,g);for(let p=-h;p<=h;p+=1.3){let g=c(.05,1.95,.05,p+.6,6.85,.45);g.rotation.z=.72;let x=c(.05,1.95,.05,p+.6,6.85,-.45);x.rotation.z=-.72}let u=document.createElement("canvas");u.width=1024,u.height=128;let d=u.getContext("2d");d.fillStyle="#05060a",d.fillRect(0,0,1024,128);let f=d.createLinearGradient(0,0,1024,0);f.addColorStop(0,"#ff2d2d"),f.addColorStop(1,"#ff9a2d"),d.fillStyle=f,d.fillRect(0,118,1024,10),d.fillStyle="#fff",d.font='italic 900 88px "Helvetica Neue",Arial,sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillText("MERIDIAN  GRAND TOUR",512,62,980);let m=new In(u);m.colorSpace=Fe;let v=new Xe({map:m,color:new Ft().setScalar(l?2:1.3)});for(let p of[.55,-.55]){let g=new Nt(new Je(h*2-.4,(h*2-.4)/8),v);g.position.set(0,6.9,p),p<0&&(g.rotation.y=Math.PI),r.add(g)}t===void 0&&(this.lampsR=[]);for(let p=0;p<5&&t===void 0;p++){c(.62,.95,.28,(p-2)*.85,5.35,.5);let g=new Xe({color:1704450}),x=new Nt(new Ji(.23,20),g);x.position.set((p-2)*.85,5.35,.65),r.add(x),this.lampsR.push(g)}if(this.city)try{let p=await si("tex/crowd.webp",{srgb:!0,repeat:!0,flip:!0}),g=an(new pe({map:p,roughness:1,side:Ce}),"crowd",M=>{Hn(M),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; ${sn}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=(lampLight(vW,vec3(0.,.6,0.))*1.2+vec3(.18,.17,.2)*min(uLK,1.))*diffuseColor.rgb;")}),x=this.name=="nyc"?[-34,20,70]:[-40,-8];for(let M of[-1,1])for(let _ of x){let A=e.at(n+_,M*(i+1.6)),y=Math.atan2(A.tx,A.tz),b=new Ne;b.position.set(A.x,A.y,A.z),b.rotation.y=y+(M>0?Math.PI/2:-Math.PI/2);let S=26,E=new Nt(new Je(S,5.6),g);E.geometry.attributes.uv.array.forEach((P,D,U)=>{D%2==0&&(U[D]=P*2)}),E.rotation.x=-.62,E.position.set(0,3.5,-2.1),b.add(E),new Nt(new De(S,1.1,.1),this.barMat||o).position.set(0,.7,-.05);let C=new Nt(new De(S,6.2,.12),o);C.position.set(0,3.1,-4.2);let L=new Nt(new De(S,.1,4.6),o);L.position.set(0,7.6,-2.4),L.rotation.x=.08;for(let P of[-S/2,0,S/2]){let D=new Nt(new De(.12,7.6,.12),o);D.position.set(P,3.8,-4.1),b.add(D)}C.castShadow=L.castShadow=!0,b.add(C,L),this.group.add(b)}}catch(p){console.warn("crowd",p.message)}}startLights(t){this.lampsR?.forEach((e,i)=>e.color.setRGB(...i<t?[16,.35,.2]:[.05,.004,.004]))}water(){let t=this.C,e=this.seaMat=an(new pe({color:new Ft(...this.tod=="night"?[.004,.008,.014]:this.name=="monaco"?[.012,.075,.105]:[.012,.06,.085]),roughness:.06,metalness:0,envMapIntensity:1}),"sea",r=>{r.uniforms.tm=this.time,Hn(r),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float tm; ${Ss} float wv(vec2 p){ float a=0.; a+=vn(p*.10+vec2(tm*.16,tm*.09))*1.5; a+=vn(p*.27-vec2(tm*.21,-tm*.13))*.7; a+=vn(p*.8+vec2(-tm*.5,tm*.4))*.26; a+=vn(p*2.3+tm*.7)*.09; return a; }`).replace("#include <normal_fragment_maps>","{ float ds=length(vViewPosition),e=.12+ds*.002; vec2 p=vW.xz; float h=wv(p); vec3 n=normalize(vec3(h-wv(p+vec2(e,0.)),e*2.6,h-wv(p+vec2(0.,e)))); n=normalize(mix(n,vec3(0,1,0),smoothstep(300.,2600.,ds)*.82)); normal=normalize((viewMatrix*vec4(n,0.)).xyz); }").replace("#include <roughnessmap_fragment>","float roughnessFactor=.05+.22*smoothstep(80.,1500.,length(vViewPosition));").replace("#include <dithering_fragment>","gl_FragColor.a=1.;")}),i=this.track,n=new Nt(new Ji(14e3,64),e);n.rotation.x=-Math.PI/2,n.position.set(i.X[0],.15,i.Z[0]),n.receiveShadow=!1,this.group.add(n)}bridges(){let t=this.track,e=this.hwR,i=an(new pe({color:10722446,roughness:.85}),"conc",r=>{Hn(r),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; ${Ss}`).replace("#include <map_fragment>","diffuseColor.rgb*=.62+.5*fbm(vW.xz*.25+vW.y*.3)-.12*vn(vec2(vW.x+vW.z,vW.y*.08)*1.6);")});this.strip([[-e-.5,-1.6,0],[-e-.7,-.1,1],[-e-.5,.95,2],[-e-.15,.95,3],[-e-.1,0,4]],i,{filter:r=>t.B[r]}).castShadow=!0,this.strip([[e+.1,0,0],[e+.15,.95,1],[e+.5,.95,2],[e+.7,-.1,3],[e+.5,-1.6,4]],i,{filter:r=>t.B[r]}).castShadow=!0,this.strip([[e+.5,-1.6,0],[-e-.5,-1.6,1]],i,{filter:r=>t.B[r]});let n=0;for(;n<t.n;){if(!t.B[n]){n++;continue}let r=n;for(;n<t.n&&t.B[n];)n++;let a=n-1,o=(a-r)*t.ds,l=[];for(let p=r;p<=a;p++)l.push(this.hAt(t.X[p],t.Z[p]));let c=Math.min(...l),h=t.Y[r+a>>1],u=o*.52,d=(r+a)/2*t.ds,f=Math.min(h-c-14,u*.42),m=p=>h-2.6-f*Math.pow(Math.abs(p),2.05),v=(p,g,x,M,_,A)=>{if(M-x<.5)return;let y=t.at(p,g),b=new Nt(new De(_,M-x,A),i);b.position.set(y.x,(x+M)/2,y.z),b.rotation.y=Math.atan2(y.tx,y.tz),b.castShadow=b.receiveShadow=!0,this.group.add(b)};for(let p=r*t.ds+3;p<a*t.ds;p+=6.6){let g=(p-d)/(u*.5),x=t.at(p),M=this.hAt(x.x,x.z)-2,_=Math.abs(g)<1?m(g):M;for(let A of[-e+.9,e-.9])v(p,A,_,x.y-1.5,.9,.7);v(p,0,x.y-2.5,x.y-1.5,e*2-1,.5)}for(let p of[-e+.9,e-.9])for(let g=-20;g<20;g++){let x=g/20,M=(g+1)/20,_=d+x*u/2,A=d+M*u/2,y=t.at(_,p,{}),b=t.at(A,p,{}),S=m(x),E=m(M),w=Math.hypot(b.x-y.x,E-S,b.z-y.z),C=new Nt(new De(1.5,1.7+.8*Math.abs(x),w+.3),i);C.position.set((y.x+b.x)/2,(S+E)/2,(y.z+b.z)/2),C.lookAt(b.x,E,b.z),C.castShadow=!0,this.group.add(C)}for(let p of[-1,1])for(let g of[-e+.9,e-.9]){let x=d+p*u/2,M=t.at(x,g);v(x,g,this.hAt(M.x,M.z)-3,M.y-1.5,2.2,3)}}}async harbour(){try{let t=await aa("world/yacht.msh"),e=t.parts[0],i=await si("world/yacht.webp",{srgb:!0}),n=new oe,r=new di(new Uint16Array(e.vb.buffer),8),a=new di(new Int8Array(e.vb.buffer),16);n.setAttribute("position",new vi(r,3,0,!0)),n.setAttribute("normal",new vi(a,3,8,!0)),n.setAttribute("uv",new vi(r,2,6,!0)),n.setIndex(new xe(e.ib,1));let o=[],l=this.track,c=[38,46,30,54,34,62,42];for(let p=0;p<l.n&&o.length<34;p+=9)for(let g of[-1,1])for(let x of[58,104]){let M=l.at(p*l.ds,x*g),_=c[o.length%7],A=(E,w)=>this.hAt(E,w)<-3;if(!A(M.x,M.z)||o.some(E=>(E[0]-M.x)**2+(E[1]-M.z)**2<46**2))continue;let y=Math.atan2(M.tx,M.tz)+(x>80?.25:Math.PI/2),b=Math.sin(y)*_*.55,S=Math.cos(y)*_*.55;A(M.x+b,M.z+S)&&A(M.x-b,M.z-S)&&o.push([M.x,M.z,_,y])}if(!o.length)return;let h=an(new pe({map:i,roughness:.3,metalness:.05,emissiveMap:i,emissive:this.C.lamp>.3?3813926:0}),"yacht",p=>0),u=new bn(n,h,o.length),d=new ee,f=new ci,m=new F(0,1,0),v=new F(...e.lo);o.forEach(([p,g,x,M],_)=>{f.setFromAxisAngle(m,M+Math.PI/2+(_%2?Math.PI:0));let A=x/t.meta.L;d.compose(v.clone().multiplyScalar(A).applyQuaternion(f).add(new F(p,0,g)),f,new F().setScalar(e.sc*A)),u.setMatrixAt(_,d)}),u.castShadow=!0,u.frustumCulled=!1,this.group.add(u)}catch(t){console.warn("yacht",t.message)}}update(t,e){this.time.value+=t,this.dome.position.copy(e.position),cr.uSunV.value.copy(this.sunDir).transformDirection(e.matrixWorldInverse)}dispose(){this.scene.traverse(t=>{if(t.geometry?.dispose(),t.material)for(let e of[].concat(t.material))e.dispose?.()}),this.sun?.dispose(),this.scene.environment?.dispose()}};var Be=(s,t,e)=>s<t?t:s>e?e:s,Wv=(s,t,e)=>s+(t-s)*e,qv=s=>{let t=1.55*s;return Math.sin(1.42*Math.atan(t-.12*(t-Math.atan(t))))},mi=[{id:"c0",name:"Stallion 390",cls:"Vintage",year:1967,price:0,m:1420,kw:239,tq:579,idle:800,red:6e3,gears:[2.78,1.93,1.36,1,.82],fd:3.45,mu:1.12,cd:.82,clA:-.05,dr:1,fb:.55,h:.54,brk:9.2,cyl:8,snd:"v8",turbo:0,colors:["#8a0f14","#0c1f3f","#0f3a24","#c9a227","#e9e6dd","#111214"]},{id:"c6",name:"Albion GT",cls:"Vintage",year:1961,price:9e3,m:1230,kw:230,tq:420,idle:850,red:6200,gears:[2.95,1.86,1.28,1,.84],fd:3.31,mu:1.14,cd:.68,clA:-.04,dr:1,fb:.5,h:.5,brk:9.4,cyl:6,snd:"i6",turbo:0,colors:["#123524","#7d1a1f","#b9bec3","#1b2a49","#d8c9a3","#0b0b0c"]},{id:"c1",name:"Kaido RZ",cls:"Tuner",year:1998,price:18e3,m:1390,kw:405,tq:610,idle:950,red:8200,gears:[3.21,1.93,1.37,1.05,.82,.68],fd:3.7,mu:1.32,cd:.78,clA:1,dr:.62,fb:.55,h:.47,brk:11,cyl:6,snd:"i6",turbo:1,colors:["#5a1fb0","#0b57d0","#e8ecef","#ff5a00","#101114","#a5f01d"]},{id:"c2",name:"Falke RS",cls:"Sport",year:2023,price:42e3,m:1435,kw:385,tq:480,idle:950,red:9e3,gears:[3.75,2.38,1.72,1.34,1.08,.88],fd:3.8,mu:1.45,cd:.72,clA:1.6,dr:1,fb:.39,h:.45,brk:12.4,cyl:6,snd:"flat6",turbo:0,colors:["#1fa35b","#f2f2ee","#ffc400","#d0121b","#2b6fd6","#17181b"]},{id:"c4",name:"Vento S",cls:"Supercar",year:2020,price:68e3,m:1410,kw:530,tq:770,idle:900,red:8e3,gears:[3.08,2.19,1.63,1.29,1.03,.84,.69],fd:4.1,mu:1.47,cd:.7,clA:1.5,dr:1,fb:.42,h:.44,brk:12.8,cyl:8,snd:"v8f",turbo:1,colors:["#c1121f","#f6c700","#e8e8e6","#0a2a66","#5b0a12","#101012"]},{id:"c3",name:"Tormenta V12",cls:"Supercar",year:2022,price:95e3,m:1550,kw:574,tq:720,idle:1e3,red:8700,gears:[3.91,2.44,1.81,1.46,1.19,.97,.84],fd:3.55,mu:1.5,cd:.74,clA:1.9,dr:.68,fb:.43,h:.44,brk:13,cyl:12,snd:"v12",turbo:0,colors:["#9bd400","#ff7a00","#f2d400","#f1f1ee","#5b2aa8","#0e0f11"]},{id:"c5",name:"Nyx Hyper",cls:"Hypercar",year:2031,price:165e3,m:1180,kw:860,tq:1050,idle:1100,red:11e3,gears:[3.6,2.4,1.8,1.44,1.2,1.02,.88],fd:3.9,mu:1.62,cd:.82,clA:3.4,dr:.8,fb:.44,h:.37,brk:15,cyl:12,snd:"v12",turbo:0,colors:["#0e7c86","#c8ced6","#b0171f","#1a1b20","#d9a441","#3a49ff"]},{id:"c7",name:"LM-X",cls:"Prototype",year:2030,price:24e4,m:1030,kw:520,tq:700,idle:1200,red:9400,gears:[3,2.15,1.68,1.37,1.14,.97,.85],fd:3.7,mu:1.75,cd:.92,clA:4.6,dr:1,fb:.47,h:.34,brk:17,cyl:8,snd:"v8f",turbo:1,colors:["#e30613","#f4f4f2","#0b3fa8","#111215","#ff8a00","#00a19b"]}],hr={engine:[2500,7e3,16e3],turbo:[4e3,11e3,24e3],gearbox:[2e3,5500],tyres:[2200,6500,14e3],brakes:[1800,5e3],weight:[3e3,9e3,2e4],aero:[2800,8e3],nitro:[5e3,12e3]};function yn(s,t={}){let e={...s,gears:[...s.gears]},i=r=>t[r]||0,n=1+.07*i("engine")+.08*i("turbo");return e.kw*=n,e.tq*=1+.05*i("engine")+.09*i("turbo"),e.red*=1+.015*i("engine"),e.m*=1-.035*i("weight"),e.mu*=1+.045*i("tyres"),e.brk*=1+.08*i("brakes")+.03*i("tyres"),e.clA+=.45*i("aero"),e.cd+=.012*i("aero"),e.shift=[.24,.13,.06][i("gearbox")],e.nitro=i("nitro"),i("turbo")&&(e.turbo=1),e.pi=Math.round(Xv(e)),e}var Xv=s=>100*(1.9*Math.log2(1+s.kw/s.m*2.2)+2.2*(s.mu-.8)+.14*s.clA+.05*s.brk),Fh=s=>Math.cbrt(2*s.kw*900/(1.2*s.cd))*3.6,Fc=class{constructor(t,e,i){this.sp=t,this.tr=i;let n=e.wheels.f.y,r=e.wheels.r.y,a=Math.abs(n-r);this.a=a*(1-t.fb),this.b=a*t.fb,this.wb=a,this.off=-(n+r)/2-(this.b-this.a)/2,this.tw=e.wheels.f.xi+e.wheels.f.xo,this.Rf=e.wheels.f.r,this.Rr=e.wheels.r.r,this.W=e.W,this.Ln=e.L,this.Iz=t.m*(this.a*this.b)*.92,this.wI=1.3,this.w=[0,0,0,0],this.sl=[0,0,0,0],this.sk=[0,0,0,0],this.Fz=[0,0,0,0],this.p={},this.x=this.z=this.y=this.h=this.vx=this.vz=this.r=0,this.yv=0,this.ax=this.ay=0,this.gear=1,this.rpm=t.idle,this.sh=0,this.thr=this.brk=this.st=this.hb=0,this.steer=0,this.auto=!0,this.assist=1,this.nos=1,this.useNos=!1,this.boost=0,this.pitch=this.roll=this.pv=this.rv=this.heave=this.hv=0,this.wet=0,this.hit=0,this.i=-1,this.lap=0,this.gvy=0,this.lf=1,this.air=!1,this.sf=0}place(t,e){let i=this.tr.at(t,e);this.x=i.x,this.z=i.z,this.y=i.y,this.h=Math.atan2(i.tx,i.tz),this.vx=this.vz=this.r=this.yv=0,this.w.fill(0),this.gear=1,this.rpm=this.sp.idle,this.i=i.i,this.tr.proj(this.x,this.z,this.i,this.p),this.pg=void 0,this.steer=0,this.sh=0}get speed(){return Math.hypot(this.vx,this.vz)}torque(t){let e=this.sp,i=t/e.red,n=e.turbo?.55:.68,r=i<n?Wv(e.turbo?.45:.62,1,Math.pow(Be(i/n,0,1),e.turbo?1.8:1)):1,a=t*Math.PI/30,o=e.kw*1e3/Math.max(a,1);return r=Math.min(r*e.tq,o*(i>.93?1-(i-.93)*1.2:1)),e.turbo&&(r*=.72+.28*this.boost),this.nosOn&&(r*=1.32+.1*e.nitro),i>1.005?0:r}step(t){let e=this.sp,i=this.tr,n=this.p,r=Math.sin(this.h),a=Math.cos(this.h),o=this.vx*r+this.vz*a,l=this.vx*a-this.vz*r,c=Math.abs(o);i.proj(this.x,this.z,this.i,n),this.i=n.i;let h=e.mu*(1-.26*this.wet),u=.6*e.clA*o*o,d=h*(9.81+u/e.m),f=Math.min(.58,this.wb*d/Math.max(o*o,9)+(this.assist?.085:.14)),m=this.st*f,v=c>4&&o>0?Math.atan2(l,o):0;this.assist&&(m+=Be(v,-.5,.5)*.75);let p=(4.2-2.2*Math.min(c/70,1))*t;this.steer+=Be(Be(m,-.62,.62)-this.steer,-p,p);let g=this.Rr,x=e.dr>=1?(this.w[2]+this.w[3])/2:(this.w[0]+this.w[1]+this.w[2]+this.w[3])/4,M=this.gear>0?e.gears[this.gear-1]*e.fd:this.gear<0?-3.2*e.fd:0,_=Math.abs(x*M)*30/Math.PI;this.sh>0&&(this.sh-=t,this.sh<=0&&(this.sf=1));let A=Math.min(e.red*.55,4800),y=this.thr,b=this.brk;if(this.locked?this.rpm+=(e.idle+y*(e.red*.62-e.idle)-this.rpm)*Math.min(1,t*5):this.sh>0?this.rpm+=(Math.max(_,e.idle)-this.rpm)*Math.min(1,t*14):this.rpm=Math.max(_,e.idle+y*Math.max(0,A-e.idle)*(c<14?1:0)),this.rpm=Math.min(this.rpm,e.red*1.03),this.auto&&this.sh<=0&&!this.locked){let et=o/g*30/Math.PI*e.fd;this.gear>0&&this.gear<e.gears.length&&(et*e.gears[this.gear-1]>e.red*(y>.6?.955:.62)||_>e.red*.985&&et*e.gears[this.gear-1]>e.red*.72)?this.shift(1):this.gear>1&&et*e.gears[this.gear-2]<e.red*(y>.8?.8:b>.3?.72:.5)&&this.shift(-1)}this.boost+=((e.turbo?y*Be((this.rpm-2200)/2500,0,1):0)-this.boost)*Math.min(1,t*(y>.3?3.2:7)),this.nosOn=this.useNos&&e.nitro&&this.nos>0&&y>.5,this.nosOn?this.nos=Math.max(0,this.nos-t/(3+1.5*e.nitro)):this.nos=Math.min(1,this.nos+t/26);let E=(this.sh>0||this.locked?0:this.torque(this.rpm)*y-(1-y)*(.1+.16*this.rpm/e.red)*e.tq*.55*(this.gear&&c>2?1:0))*M*.9,w=n.g*(r*n.tx+a*n.tz),C=n.g*(this.vx*n.tx+this.vz*n.tz);this.pg===void 0&&(this.pg=C);let L=(C-this.pg)/t;this.pg=C,this.gvy+=(Be(L,-30,30)-this.gvy)*Math.min(1,t*14),this.air?(this.yv-=9.81*t,this.y+=this.yv*t,this.y<=n.y&&(this.y=n.y,this.hv-=Math.min(3,Math.abs(this.yv-C))*.5,this.land=Math.abs(this.yv-C),this.air=!1)):(this.y=n.y,this.yv=C,this.gvy<-9.81*1.05&&c>15&&(this.air=!0));let P=this.lf=this.air?0:Be(1+this.gvy/9.81,.15,2.2),D=e.m*9.81*P,U=e.m*this.ax*e.h/this.wb,z=e.m*this.ay*e.h/this.tw,B=u*.44,X=u*.56,G=.56,K=D*e.fb+B-U,rt=D*(1-e.fb)+X+U,lt=this.Fz;lt[0]=K/2-z*G,lt[1]=K/2+z*G,lt[2]=rt/2-z*(1-G),lt[3]=rt/2+z*(1-G);let st=0,H=0,it=0,ht=Math.cos(this.steer),Et=Math.sin(this.steer),ut=1-e.dr,Dt=b*e.brk*e.m*this.Rf*.5,de=[0,0];de[0]=(this.w[0]-this.w[1])*60,de[1]=(this.w[2]-this.w[3])*90;let Gt=0;for(let et=0;et<4;et++){let pt=et<2,bt=et%2==0,Wt=pt?this.a:-this.b,Pt=(bt?1:-1)*this.tw/2,Kt=pt?this.Rf:g,$t=this.air?0:Math.max(lt[et],0),se=o-this.r*Pt,k=l+this.r*Wt,fe=pt?ht*se+Et*k:se,Ot=pt?ht*k-Et*se:k,te=Math.max(Math.abs(fe),2.5),at=(this.w[et]*Kt-fe)/te,ge=Ot/te,Bt=h*(1.03-.035*($t/(e.m*2.45)-1))*(pt?1:1.035),Vt=.105,I=pt?.125:.115,T=at/Vt,V=ge/I,nt=Math.hypot(T,V)+1e-6,Z=Bt*$t*qv(nt),mt=Z*T/nt,vt=-Z*V/nt;c<1.2&&Math.abs(Ot)<1.2&&(vt=-Ot*$t*.25);let Y=E*(pt?ut:e.dr)/2;this.assist&&Y*at>0&&Math.abs(at)>.085&&c>2&&(Y*=Be(1-(Math.abs(at)-.085)*11,.06,1)),Y-=(pt?ut?de[0]:0:de[1])*(bt?1:-1);let J=Dt*(pt?.64:.36)*.5*2;this.assist>-1&&at<-.1&&c>4&&(J*=Be(1+(at+.1)*9,.1,1)),this.hb&&!pt&&(J=5200);let xt=this.wI+(pt?ut?.4:0:.5)+(this.sh>0||!M?0:.09*M*M/4*(pt?ut:e.dr)),Ct=Math.max(0,Z/(nt*Vt*te)*Kt),N=this.w[et]+t*(Y-Kt*mt)/(xt+t*Kt*Ct),$=J*t/xt,ot=fe/Kt;J>0&&(Math.abs(N)<=$&&Math.abs(fe)<1?N=0:N-=Be(N,-$,$)),this.w[et]=N,this.locked&&(mt=0,this.w[et]=0),this.sl[et]=nt,this.sk[et]=$t>50?Math.max(0,Math.hypot(at*te,Ot)-1.2)*Be((nt-1)*1.6,0,1):0;let ft=pt?mt*ht-vt*Et:mt,_t=pt?mt*Et+vt*ht:vt;st+=ft,H+=_t,it+=Wt*_t-Pt*ft}if(Kv(b,y,c)&&(st-=o*e.m*6,H-=l*e.m*6,this.r*=1-6*t),st-=.6*e.cd*o*Math.abs(o)+(this.locked?0:190*Math.tanh(o))+e.m*9.81*w*(this.air||this.locked?0:1),H-=1.1*l*Math.abs(l),this.assist&&c>6){let et=Be(this.steer*o/this.wb,-d/Math.max(o,5)*1.05,d/Math.max(o,5)*1.05);it+=(et-this.r)*this.Iz*(2.2+1.5*Math.abs(v))}let Qt=st/e.m,ie=H/e.m;this.ax+=(Qt-this.ax)*Math.min(1,t*16),this.ay+=(ie-this.ay)*Math.min(1,t*16),this.vx+=(Qt*r+ie*a)*t,this.vz+=(Qt*a-ie*r)*t,this.r+=it/this.Iz*t,this.locked&&(this.vx=this.vz=this.r=0),this.x+=this.vx*t,this.z+=this.vz*t,this.h+=this.r*t,this.u=o,this.v=l,this.beta=v;let Q=95,dt=11;this.pv+=(-Q*this.pitch-dt*this.pv-this.ax*.165)*t,this.pitch+=this.pv*t,this.rv+=(-Q*this.roll-dt*this.rv+this.ay*.21)*t,this.roll+=this.rv*t,this.hv+=(-140*this.heave-13*this.hv-(P-1)*3.2-u/e.m*.25)*t,this.heave=Be(this.heave+this.hv*t,-.07,.1),this.walls()}shift(t){let e=this.gear+t;return this.sh>0||e>this.sp.gears.length||e<-1||t<0&&e>0&&Math.abs(this.speed/this.Rr*30/Math.PI*this.sp.fd*this.sp.gears[e-1])>this.sp.red*1.06?!1:(this.gear=e,this.sh=this.sp.shift||.24,this.shifted=t,!0)}impulse(t,e,i,n,r,a,o){let l=t-this.x,c=e-this.z,h=this.vx+this.r*c,u=this.vz-this.r*l,d=h*i+u*n;if(d>=0)return 0;let f=c*i-l*n,m=this.sp.m,v=-(1+r)*d/(1/m+f*f/this.Iz);this.vx+=v*i/m,this.vz+=v*n/m,this.r+=v*f/this.Iz;let p=-n,g=i,x=h*p+u*g,M=c*p-l*g,_=Be(-x/(1/m+M*M/this.Iz),-a*v,a*v);return this.vx+=_*p/m,this.vz+=_*g/m,this.r+=_*M/this.Iz,-d}walls(){let t=this.p,e=this.tr,i=e.limit;if(Math.abs(t.d)<i-this.Ln*.56)return;let n=Math.sin(this.h),r=Math.cos(this.h),a=this.Ln*.46,o=this.W*.5;for(let[l,c]of[[a,o],[a,-o],[-a,o],[-a,-o]]){let h=this.x+n*l+r*c,u=this.z+r*l-n*c,d=e.proj(h,u,this.i,this._q||(this._q={})),f=Math.abs(d.d)-i;if(f>0){let m=Math.sign(d.d),v=d.tz*m,p=-d.tx*m,g=this.impulse(h,u,v,p,.18,.22);this.x+=v*f,this.z+=p*f,g>.6&&(this.hit=Math.max(this.hit,g),this.hx=h,this.hz=u),this.scr=Math.max(this.scr||0,this.speed>4?1:0),this.sx=h,this.sz=u}}if(!e.loop){let l=t.s;if(l<6||l>e.L-10){let c=l<6?1:-1,h=(this.vx*t.tx+this.vz*t.tz)*c;h<0&&(this.vx-=t.tx*h*c*1.1,this.vz-=t.tz*h*c*1.1)}}}},Kv=(s,t,e)=>e<.6&&s>.05&&t<.05;function ff(s,t){let e=t.x-s.x,i=t.z-s.z;if(e*e+i*i>36)return 0;let n=0,r=v=>{let p=Math.sin(v.h),g=Math.cos(v.h),x=v.W*.5,M=v.Ln/2-x;return[[v.x+p*M,v.z+g*M,x],[v.x,v.z,x],[v.x-p*M,v.z-g*M,x]]},a=0,o;for(let v of r(s))for(let p of r(t)){let g=p[0]-v[0],x=p[1]-v[1],M=Math.hypot(g,x),_=v[2]+p[2]-M;_>a&&(a=_,o=[g/(M||1),x/(M||1),v[0]+g/2,v[1]+x/2])}if(!o)return 0;let[l,c,h,u]=o;s.x-=l*a*.5,s.z-=c*a*.5,t.x+=l*a*.5,t.z+=c*a*.5;let d=[s.vx+s.r*(u-s.z),s.vz-s.r*(h-s.x)],f=[t.vx+t.r*(u-t.z),t.vz-t.r*(h-t.x)],m=(f[0]-d[0])*l+(f[1]-d[1])*c;if(m<0){let v=(u-s.z)*l-(h-s.x)*c,p=(u-t.z)*l-(h-t.x)*c,g=-1.12*m/(1/s.sp.m+1/t.sp.m+v*v/s.Iz+p*p/t.Iz);s.vx-=g*l/s.sp.m,s.vz-=g*c/s.sp.m,s.r-=g*v/s.Iz*.6,t.vx+=g*l/t.sp.m,t.vz+=g*c/t.sp.m,t.r+=g*p/t.Iz*.6,n=-m}return[n,h,u]}var lr=class{constructor(t,e,i){this.c=t,this.k=e;let n=t.sp,r=1-.26*t.wet;this.pr=t.tr.profile(n.mu*r*(.7+.22*e),n.brk*.72*r,110,.6*n.clA/n.m*.8),this.o=0,this.seed=i,this.t=i*7,this.stuck=0}update(t,e,i=1){let n=this.c,r=n.tr,a=n.p,o=n.speed;this.t+=t;let l=5+o*.42,c=a.s+l,h=0,u=1;for(let w of e){if(w===n||!w.p.tx)continue;let C=w.p.s-a.s;r.loop&&(C>r.L/2&&(C-=r.L),C<-r.L/2&&(C+=r.L));let L=o-w.speed;if(C>-4.5&&C<7+Math.max(0,L)*1.6+o*.16){let P=a.d-w.p.d,D=(n.W+w.W)/2+.55;if(Math.abs(P)<D+.7){let U=Math.abs(P)>.25?Math.sign(P):w.p.d>0?-1:1;h+=U*(D+.5-Math.abs(P))*1.3,C>3.5&&C<6+Math.max(0,L)*.7&&Math.abs(P)<D-.4&&L>-1&&(u=Math.min(u,.86))}}}this.o+=(Be(h,-4.5,4.5)-this.o)*Math.min(1,t*3);let d=Math.floor(c/r.ds),f=r.w(d),m=r.hw-1,v=Be(r.off[f]+this.o+Math.sin(this.t*.37+this.seed)*.22,-m,m),p=r.at(c,v,this.q||(this.q={})),x=Math.atan2(p.x-n.x,p.z-n.z)-n.h;x=Math.atan2(Math.sin(x),Math.cos(x));let M=Math.hypot(p.x-n.x,p.z-n.z),_=Math.atan2(2*n.wb*Math.sin(x),M),A=n.sp.mu*(1-.26*n.wet),y=Math.min(.58,n.wb*A*9.81/Math.max(o*o,9)+.085);n.st=Be(_/y*1.15,-1,1);let b=r.w(Math.floor((a.s+o*.12)/r.ds)),E=this.pr[b]*u*i*(1+.012*Math.sin(this.t*.23+this.seed*3))-o;n.thr=E>0?Be(E*.55+.25,0,1):0,n.brk=E<-.8?Be(-E*.22,0,1):0,n.useNos=!1,Math.abs(x)>1.2||o<1.5&&!n.locked?this.stuck+=t:this.stuck=Math.max(0,this.stuck-t*2),this.stuck>3&&(n.place(a.s,Be(r.off[a.i],-m,m)),this.stuck=0)}};var Nc=[["Sunrise Drive","Happy Deep House"],["Riviera Feeling","Happy Deep House"],["Golden Lane","Happy Deep House"],["Palm Boulevard","Happy Deep House"],["Late Summer","Happy Deep House"],["Block Heater","Hip-Hop"],["Sky Full of Roads","Stadium Pop-Rock"],["Iron Apex","Heavy Metal"]],pf=Nc,jv={v8:[0,90,270,360,450,540,630,180],v8f:[0,90,180,270,360,450,540,630],i6:[0,120,240,360,480,600],flat6:[0,120,240,360,480,600],v12:[0,60,120,180,240,300,360,420,480,540,600,660]},$v={v8:[.62,105,260,640,.9],v8f:[.45,210,720,1650,.7],i6:[.5,165,520,1350,.65],flat6:[.48,190,610,1900,.75],v12:[.4,260,980,2500,.6]},Yv=()=>new Promise(s=>setTimeout(s)),Uc=class{constructor(){this.vol={master:.9,music:.5,fx:.9,voice:1},this.buf={},this.idx=0,this.on=!1}async unlock(){if(this.c){this.c.state!="running"&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t({latencyHint:"interactive"});try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let i=r=>{let a=e.createGain();return a.gain.value=r,a};this.out=i(this.vol.master);let n=e.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=5,n.attack.value=.004,n.release.value=.18,this.out.connect(n).connect(e.destination),this.fx=i(this.vol.fx),this.mus=i(this.vol.music),this.vo=i(this.vol.voice*1.25);for(let r of[this.fx,this.mus,this.vo])r.connect(this.out);this.el=new Audio,this.el.preload="auto",this.el.onended=()=>this.next(1);try{e.createMediaElementSource(this.el).connect(this.mus),this.routed=!0}catch{}e.resume(),this.noise=this.mkNoise(),this.pre()}mkNoise(){let t=this.c,e=t.createBuffer(1,t.sampleRate*2,t.sampleRate),i=e.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;return e}async load(t,e="mp3"){if(this.c){if(this.buf[t])return this.buf[t];try{let i=await ar(`snd/${t}.${e}`);return this.buf[t]=await new Promise((n,r)=>this.c.decodeAudioData(i,n,r))}catch(i){return console.warn("snd",t,i),null}}}pre(){for(let t of["screech","crash","bov","pops","start","crowd"])this.load(t)}voicePre(t,e){if(this.c)for(let i of[0,1,2,3,4,5,e])this.load(t+"_"+i)}set(t,e){if(this.vol[t]=e,!this.c)return;({master:this.out,music:this.mus,fx:this.fx,voice:this.vo})[t].gain.setTargetAtTime(t=="voice"?e*1.25:e,this.c.currentTime,.05),t=="music"&&!this.routed&&(this.el.volume=e)}play(t,{g:e=1,r:i=1,out:n=this.fx,at:r=0,off:a=0,dur:o}={}){let l=this.buf[t];if(!l||!this.c)return;let c=this.c.createBufferSource(),h=this.c.createGain();return c.buffer=l,c.playbackRate.value=i,h.gain.value=e,c.connect(h).connect(n),c.start(this.c.currentTime+r,a,o),c}voice(t){if(!this.buf[t])return this.load(t).then(e=>e&&this.voice(t));this.duck(1.8),this.play(t,{out:this.vo})}duck(t){if(!this.c)return;let e=this.mus.gain,i=this.c.currentTime;e.cancelScheduledValues(i),e.setTargetAtTime(this.vol.music*.35,i,.08),e.setTargetAtTime(this.vol.music,i+t,.4)}count(t,e){let i={de:[[0,.85],[1.13,.95],[2.31,.95],[3.43,1]],en:[[0,.75],[.85,.7],[1.62,.7],[2.4,.8]]}[t][e],n=this.c?.createOscillator?.();if(!n)return;let r=this.c.createGain(),a=this.c.currentTime;n.frequency.value=e==3?1046:523,r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.01),r.gain.exponentialRampToValueAtTime(1e-4,a+(e==3?.8:.28)),n.connect(r).connect(this.fx),n.start(),n.stop(a+1),this.play(t+"_0",{out:this.vo,off:i[0],dur:i[1]})}ui(t=0){if(!this.c)return;let e=this.c.currentTime,i=this.c.createOscillator(),n=this.c.createGain();i.type="triangle",i.frequency.setValueAtTime([620,880,220][t],e),i.frequency.exponentialRampToValueAtTime([740,1320,160][t],e+.07),n.gain.setValueAtTime(.07,e),n.gain.exponentialRampToValueAtTime(1e-4,e+.12),i.connect(n).connect(this.fx),i.start(),i.stop(e+.13)}cash(){[880,1174,1760].forEach((t,e)=>{if(!this.c)return;let i=this.c.currentTime+e*.07,n=this.c.createOscillator(),r=this.c.createGain();n.frequency.value=t,r.gain.setValueAtTime(.09,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.3),n.connect(r).connect(this.fx),n.start(i),n.stop(i+.32)})}wrench(){if(this.c)for(let t=0;t<9;t++){let e=this.c.createBufferSource(),i=this.c.createBiquadFilter(),n=this.c.createGain(),r=this.c.currentTime+t*.045;e.buffer=this.noise,i.type="bandpass",i.frequency.value=2300+t*60,i.Q.value=7,n.gain.setValueAtTime(.5,r),n.gain.exponentialRampToValueAtTime(.001,r+.035),e.connect(i).connect(n).connect(this.fx),e.start(r,t*.1,.05)}}music(t=this.idx){if(!this.el)return;this.idx=(t+Nc.length)%Nc.length;let e=rr+`mus/m${this.idx}.mp3`;this.el.src!=e&&(this.el.src=e),this.el.play().catch(()=>{}),this.on=!0,this.cb?.(Nc[this.idx])}next(t){this.music(this.idx+t)}toggle(){this.el&&(this.on?(this.el.pause(),this.on=!1,this.cb?.(null)):this.music())}async cycle(t,e,i){let n=t+e+i;if(this.buf[n])return this.buf[n];let r=24e3,a=jv[t],[o,l,c,h,u]=$v[t],d=120/e,f=Math.max(4,Math.round(1.1/d)),m=Math.round(f*d*r),v=new Float32Array(m),p=7,g=()=>(p=p*16807%2147483647)/2147483647,x=a.map(()=>1+(g()-.5)*.22);for(let y=0;y<f;y++)a.forEach((b,S)=>{let E=(y+b/720)*d*r+(g()-.5)*r*4e-4*u,w=x[S]*(1+(g()-.5)*.16*u),C=Math.min(d*r/a.length*1.5,r*.011)*(i?.85:1.1),L=Math.ceil(C*3);for(let P=0;P<L;P++){let D=P/C,U=Math.exp(-D*2.6)*(1-Math.exp(-D*26)),z=U*Math.cos(D*3.6)+(i?.3:.13)*U*(g()*2-1);v[(Math.round(E)+P+m)%m]+=w*z}});let M=new Float32Array(m);for(let[y,b,S]of[[l,2.2,1],[c,3.2,i?.85:.5],[h,3.5,i?.5:.16]]){let E=2*Math.PI*y/r,w=Math.sin(E)/(2*b),C=1+w,L=w/C,P=-2*Math.cos(E)/C,D=(1-w)/C,U=0,z=0,B=0,X=0;for(let G=0;G<2;G++)for(let K=0;K<m;K++){let rt=L*(v[K]-z)-P*B-D*X;z=U,U=v[K],X=B,B=rt,G&&(M[K]+=rt*S*2.4)}}let _=0;for(let y=0;y<m;y++)M[y]=Math.tanh((M[y]+v[y]*o*.5)*(i?1.7:1.1)),_=Math.max(_,Math.abs(M[y]));for(let y=0;y<m;y++)M[y]*=.8/_;let A=this.c.createBuffer(1,m,r);return A.copyToChannel(M,0),await Yv(),this.buf[n]=A}xloop(t,e=.25){let i=this.c,n=t.sampleRate,r=t.length,a=Math.floor(e*n),o=t.getChannelData(0),l=i.createBuffer(1,r-a,n),c=l.getChannelData(0);for(let h=0;h<r-a;h++)c[h]=h<a?o[h]*Math.sqrt(h/a)+o[r-a+h]*Math.sqrt(1-h/a):o[h];return l}async engine(t,e=!0){if(!this.c)return null;let i=this.c,n=t.snd,r=e?[1200,3200,5600,8200]:[4500],a=i.createGain(),o=i.createBiquadFilter(),l=i.createStereoPanner?i.createStereoPanner():i.createGain();o.type="lowpass",o.frequency.value=3e3,a.gain.value=0,a.connect(o).connect(l).connect(this.fx);let c=[],h=(f,m,v)=>{let p=i.createBufferSource(),g=i.createGain();p.buffer=f,p.loop=!0,g.gain.value=0,p.connect(g).connect(a),p.start(0,Math.random()*.5),c.push({s:p,g,r0:m,ld:v})};for(let f of r)h(await this.cycle(n,f,1),f,1),e&&h(await this.cycle(n,f,0),f,0);if(e){let f=n=="v8"?["v8",945.75]:n=="flat6"||n=="v8f"||n=="v12"?["flat6",4040]:null;if(f){let m=await this.load(f[0],"wav");m&&h(this.buf[f[0]+"x"]||=this.xloop(m),n=="v8"?1950*2:n=="flat6"?4040:n=="v12"?5200:4600,2)}}let u;if(e&&t.turbo){let f=i.createOscillator(),m=i.createGain();f.type="sine",m.gain.value=0,f.connect(m).connect(this.fx),f.start(),u={s:f,g:m}}return{set:(f,m,v,p=0,g=1,x=0,M=1)=>{let _=i.currentTime,A=(y,b,S=.03)=>y.setTargetAtTime(b,_,S);for(let y of c){A(y.s.playbackRate,Math.min(4,Math.max(.2,f/y.r0*g)),.015);let b=1;if(e&&y.ld<2){let S=r.indexOf(y.r0),E=r[S-1]??0,w=r[S+1]??1e9;b=f<y.r0?S?Math.max(0,(f-E)/(y.r0-E)):1:S<r.length-1?Math.max(0,1-(f-y.r0)/(w-y.r0)):1,b=Math.sqrt(b)}A(y.g.gain,b*(y.ld==2?(.18+.5*m)*(n=="v8"||n=="flat6"?.75:.38):e?y.ld?.12+.88*m:.55*(1-m):1))}A(a.gain,v*(.42+.58*m)*(.55+.45*Math.min(1,f/t.red))),A(o.frequency,(700+7500*Math.pow(f/t.red,1.3)*(.35+.65*m))*M+200),l.pan&&A(l.pan,Math.max(-1,Math.min(1,p))),u&&(A(u.s.frequency,2400+x*5200+f*.2,.08),A(u.g.gain,x*x*.022*v))},stop:()=>{a.gain.setTargetAtTime(0,i.currentTime,.08),u&&u.g.gain.setTargetAtTime(0,i.currentTime,.05),setTimeout(()=>{c.forEach(f=>{try{f.s.stop()}catch{}});try{u?.s.stop()}catch{}l.disconnect()},500)}}}async bed(t,e){if(this.unbed(),!this.c)return;let i=this.c,n=this.beds=[],r=(c,h,u="lowpass",d=.7)=>{let f=i.createBufferSource(),m=i.createGain(),v=i.createBiquadFilter();f.buffer=c,f.loop=!0,v.type=u,v.frequency.value=h,v.Q.value=d,m.gain.value=0,f.connect(v).connect(m).connect(this.fx),f.start(0,Math.random());let p={s:f,g:m,l:v};return n.push(p),p};this.wind=r(this.noise,500,"bandpass",.6),this.roll=r(this.noise,240),this.spray=r(this.noise,5200,"highpass"),this.rain=e>.9?r(this.noise,2600,"bandpass",.4):null,this.rain?.g.gain.setTargetAtTime(.09,i.currentTime,1);let a=await this.load("screech"),o=await this.load({monaco:"sea",nyc:"city",tokyo:"city",furka:"mountain",bigsur:"sea"}[t]),l=await this.load("crowd");if(this.beds===n){if(a&&(this.scr=r(this.buf.scx||=this.xloop(this.cut(a,1,5),.4),6e3)),o){let c=r(this.buf[t+"x"]||=this.xloop(o,1.5),9e3);c.g.gain.setTargetAtTime(.32,i.currentTime,1),this.amb=c}l&&(this.crowd=r(this.buf.crx||=this.xloop(l,1.5),8e3))}}cut(t,e,i){let n=t.sampleRate,r=this.c.createBuffer(1,(i-e)*n,n);return r.copyToChannel(t.getChannelData(0).subarray(e*n,i*n),0),r}tick(t,e,i,n,r=0){if(!this.c||!this.beds)return;let a=this.c.currentTime,o=(c,h,u=.06)=>c&&c.g.gain.setTargetAtTime(h,a,u),l=Math.min(t/75,1.2);o(this.wind,l*l*.34+r),this.wind?.l.frequency.setTargetAtTime(300+l*900,a,.1),o(this.roll,l*.3),o(this.spray,i*l*.13),o(this.scr,Math.min(e,1)*(1-i*.75)*.5,.04),this.scr?.s.playbackRate.setTargetAtTime(.85+e*.22,a,.05),o(this.crowd,n*.5,.3)}unbed(){this.beds?.forEach(t=>{try{t.g.gain.setTargetAtTime(0,this.c.currentTime,.1),setTimeout(()=>{try{t.s.stop()}catch{}t.g.disconnect()},600)}catch{}}),this.beds=null,this.wind=this.roll=this.spray=this.scr=this.amb=this.crowd=this.rain=null}};var kc=class{constructor(t,e,i=420){this.w=t,this.n=i,this.i=0;let n=this.g=new oe;this.P=new Float32Array(i*3),this.V=new Float32Array(i*3),this.A=new Float32Array(i*4),this.C=new Float32Array(i*4),this.L=new Float32Array(i*3),n.setAttribute("position",new xe(this.P,3).setUsage(xn)),n.setAttribute("a",new xe(this.A,4).setUsage(xn)),n.setAttribute("c",new xe(this.C,4).setUsage(xn));let r=t.C,a={noon:.95,morning:.85,golden:.75,dusk:.4,night:.07,rain:.55}[t.tod];this.amb=a,this.m=new Re({transparent:!0,depthWrite:!1,blending:Gi,blendSrc:ii,blendDst:On,blendSrcAlpha:yi,blendDstAlpha:ii,uniforms:{h:{value:800}},vertexShader:"attribute vec4 a,c; uniform float h; varying vec4 vC; varying float vR,vK; void main(){ vC=c; vR=a.y; vK=a.z; vec4 m=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=c.a<=0.?0.:clamp(a.x*h/-m.z,1.,700.); vC.a*=smoothstep(.4,2.2,-m.z); }",fragmentShader:"varying vec4 vC; varying float vR,vK; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); } void main(){ vec2 p=gl_PointCoord*2.-1.; float r=length(p); if(r>1.) discard; float a; if(vK>.5){ a=pow(1.-r,1.5)*vC.a; gl_FragColor=vec4(vC.rgb*a,0.); return; } float c=cos(vR),s=sin(vR); p=mat2(c,s,-s,c)*p; float d=n(p*2.2+vR*9.)*.6+n(p*5.1+vR*3.)*.4; a=smoothstep(1.,.15,r)*smoothstep(.18,.8,d+(1.-r)*.35)*vC.a; gl_FragColor=vec4(vC.rgb*(.75+.35*d)*a,a); }"}),this.pts=new Pn(n,this.m),this.pts.frustumCulled=!1,this.pts.renderOrder=8,t.scene.add(this.pts);let o=this.K=900;this.sp=new Float32Array(o*12),this.sa=new Float32Array(o*4);let l=this.sg=new oe;l.setAttribute("position",new xe(this.sp,3).setUsage(xn)),l.setAttribute("a",new xe(this.sa,1).setUsage(xn));let c=[];for(let m=0;m<o;m++)c.push(m*4,m*4+1,m*4+2,m*4+1,m*4+3,m*4+2);l.setIndex(c);let h=new Nt(l,new Re({transparent:!0,depthWrite:!1,side:Ce,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:Gi,blendSrc:yi,blendDst:On,blendSrcAlpha:yi,blendDstAlpha:ii,vertexShader:"attribute float a; varying float v; void main(){ v=a; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying float v; void main(){ gl_FragColor=vec4(0.,0.,0.,v); }"}));h.frustumCulled=!1,h.renderOrder=1,t.scene.add(h),this.si=0,this.last=new Map,this.F=new Float32Array(192),this.FC=new Float32Array(256);let u=this.fg=new oe;u.setAttribute("position",new xe(this.F,3).setUsage(xn)),u.setAttribute("c",new xe(this.FC,4).setUsage(xn));let d=this.fm=new Re({transparent:!0,depthWrite:!1,blending:Gi,blendSrc:ii,blendDst:ii,blendSrcAlpha:yi,blendDstAlpha:ii,uniforms:{h:{value:800}},vertexShader:"attribute vec4 c; uniform float h; varying vec3 v; void main(){ v=c.rgb; vec4 m=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_Position.z-=.35/-m.z*gl_Position.w*.02; gl_PointSize=clamp(c.a*h/-m.z,0.,260.); }",fragmentShader:"varying vec3 v; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=length(p); float a=pow(max(1.-r,0.),3.)+.25*pow(max(1.-abs(p.y)*9.,0.),2.)*pow(max(1.-abs(p.x),0.),2.); gl_FragColor=vec4(v*a,0.); }"}),f=new Pn(u,d);if(f.frustumCulled=!1,f.renderOrder=9,t.scene.add(f),t.tod=="rain"){let v=new Float32Array(15600),p=new Float32Array(2600*2);for(let M=0;M<2600;M++){let _=Math.random(),A=Math.random(),y=Math.random();v.set([_,A,y,_,A,y],M*6),p[M*2+1]=1}let g=new oe;g.setAttribute("position",new xe(v,3)),g.setAttribute("k",new xe(p,1)),this.rm=new Re({transparent:!0,depthWrite:!1,blending:Gi,blendSrc:ii,blendDst:ii,blendSrcAlpha:yi,blendDstAlpha:ii,uniforms:{t:{value:0},v:{value:new F}},vertexShader:"attribute float k; uniform float t; uniform vec3 v; varying float a; void main(){ vec3 b=vec3(26.,16.,26.); vec3 w=position*b+vec3(1.5,-13.,.8)*t; vec3 c=cameraPosition; w=c+mod(w-c,b)-b*.5; w+=k*(vec3(1.5,-13.,.8)-v)*-.022; a=(1.-k)*.6+.1; vec4 m=viewMatrix*vec4(w,1.); a*=smoothstep(.5,3.,-m.z)*smoothstep(15.,6.,-m.z); gl_Position=projectionMatrix*m; }",fragmentShader:"varying float a; void main(){ gl_FragColor=vec4(vec3(.42,.46,.52)*a*.55,0.); }"});let x=new Ir(g,this.rm);x.frustumCulled=!1,x.renderOrder=10,t.scene.add(x)}}emit(t,e,i,n,r,a,o,l,c,h,u,d,f,m=0){let v=this.i=(this.i+1)%this.n;this.P.set([t,e,i],v*3),this.V.set([n,r,a],v*3),this.A.set([o,Math.random()*6.3,m,l],v*4),this.C.set([h,u,d,f],v*4),this.L.set([c,c,f],v*3)}smoke(t,e,i,n,r,a){let o=this.amb;this.emit(t+(Math.random()-.5)*.3,e+.15,i+(Math.random()-.5)*.3,r*.25+(Math.random()-.5),.5+Math.random()*.7,a*.25+(Math.random()-.5),.5,2.6,.9+Math.random()*.7,.8*o,.8*o,.82*o,.3*n)}spray(t,e,i,n,r,a){let o=this.amb*.9+.05;this.emit(t+(Math.random()-.5)*.3,e+.1,i+(Math.random()-.5)*.3,r*.55+(Math.random()-.5)*2,1.2+Math.random()*1.6,a*.55+(Math.random()-.5)*2,.35,3.4,.45+Math.random()*.4,.72*o,.77*o,.84*o,.17*n)}spark(t,e,i,n,r,a=6){for(let o=0;o<a;o++)this.emit(t,e+.3+Math.random()*.3,i,n*(.4+Math.random()*.5)+(Math.random()-.5)*5,1+Math.random()*3.5,r*(.4+Math.random()*.5)+(Math.random()-.5)*5,.07,-.05,.25+Math.random()*.4,14,6.5,1.8,1,1)}skid(t,e,i,n,r,a,o,l){let c=this.last.get(t);if(l<.08){this.last.delete(t);return}let h=[e-a*r,i+.035,n-o*r,e+a*r,i+.035,n+o*r,l];if(c){if((c[0]-h[0])**2+(c[2]-h[2])**2<.12)return;if((c[0]-h[0])**2+(c[2]-h[2])**2<16){let u=this.si=(this.si+1)%this.K;this.sp.set([...c.slice(0,6),...h.slice(0,6)],u*12),this.sa.set([c[6]*.55,c[6]*.55,l*.55,l*.55],u*4),this.sd=1}}this.last.set(t,h)}flare(t,e,i,n,r,a,o,l){this.F.set([e,i,n],t*3),this.FC.set([r,a,o,l],t*4)}update(t,e,i){this.m.uniforms.h.value=this.fm.uniforms.h.value=e;let{P:n,V:r,A:a,C:o,L:l}=this;for(let c=0;c<this.n;c++){let h=l[c*3];if(h<=0){o[c*4+3]=0;continue}let u=l[c*3]=h-t,d=Math.max(0,u/l[c*3+1]),f=a[c*4+2]>.5,m=Math.exp(-t*(f?.6:2.2));r[c*3]*=m,r[c*3+2]*=m,r[c*3+1]+=f?-9.8*t:-.2*t,n[c*3]+=r[c*3]*t,n[c*3+1]+=r[c*3+1]*t,n[c*3+2]+=r[c*3+2]*t,a[c*4]=Math.max(.02,a[c*4]+a[c*4+3]*t),o[c*4+3]=l[c*3+2]*(f?d:d*d*Math.min(1,(1-d)*8))}for(let c of["position","a","c"])this.g.attributes[c].needsUpdate=!0;this.sd&&(this.sg.attributes.position.needsUpdate=this.sg.attributes.a.needsUpdate=!0,this.sd=0),this.fg.attributes.position.needsUpdate=this.fg.attributes.c.needsUpdate=!0,this.rm&&(this.rm.uniforms.t.value+=t,this.rm.uniforms.v.value.set(i[0],0,i[1]))}};var Oc=class{constructor(){this.k={},this.st=this.thr=this.brk=0,this.t={st:0,thr:0,brk:0,hb:0,nos:0},this.ev=[],this.mode="pad",this.autoGas=!1,this.touch=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,this.tilt=0,this.sens=1,addEventListener("keydown",t=>{if(t.target.tagName=="INPUT"||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),t.repeat))return;this.k[t.code]=1;let e={KeyE:"up",KeyQ:"down",KeyC:"cam",Escape:"pause",KeyP:"pause",KeyR:"reset",KeyM:"radio",KeyN:"next"}[t.code];e&&this.ev.push(e)}),addEventListener("keyup",t=>this.k[t.code]=0),addEventListener("blur",()=>this.k={})}tiltOn(){let t=n=>{let r=screen.orientation?.angle??window.orientation??0,a=Math.abs(r)==90||r==270?(r==90?1:-1)*n.beta:n.gamma;this.tilt=Math.max(-1,Math.min(1,(a||0)/28))},e=()=>{this._t||(this._t=t,addEventListener("deviceorientation",t))},i=()=>{try{if(DeviceOrientationEvent.requestPermission)return DeviceOrientationEvent.requestPermission().then(n=>(n=="granted"&&e(),n=="granted")).catch(()=>!1)}catch{return Promise.resolve(!1)}return e(),new Promise(n=>setTimeout(()=>n(this.seen!==!1),1200))};return this.seen=!1,addEventListener("deviceorientation",()=>this.seen=!0,{once:!0}),window.claude?.use?Promise.race([claude.use("permissions").then(n=>n?n.request(["motion"]):null).then(i,()=>!1),new Promise(n=>setTimeout(()=>n(!1),3e4))]):i()}bind(t){let e=u=>t.querySelector(u),i=this.t,n=e("#pad"),r=e("#knob"),a=null,o=0,l=u=>{let d=n.clientWidth*.34;i.st=Math.max(-1,Math.min(1,(u-o)/d)),r.style.transform=`translate(calc(-50% + ${i.st*d}px),-50%)`};n.addEventListener("pointerdown",u=>{u.preventDefault(),a=u.pointerId,n.setPointerCapture(a);let d=n.getBoundingClientRect();o=Math.max(d.left+d.width*.3,Math.min(d.right-d.width*.3,u.clientX)),e("#rail").style.left=o-d.left+"px",n.classList.add("on"),l(u.clientX)}),n.addEventListener("pointermove",u=>u.pointerId==a&&l(u.clientX));let c=u=>{u.pointerId==a&&(a=null,i.st=0,n.classList.remove("on"),r.style.transform="translate(-50%,-50%)")};n.addEventListener("pointerup",c),n.addEventListener("pointercancel",c);let h=(u,d)=>{let f=e(u),m=null;f.addEventListener("pointerdown",p=>{p.preventDefault(),m=p.pointerId,f.setPointerCapture(m),i[d]=1,f.classList.add("on")});let v=p=>{p.pointerId==m&&(i[d]=0,f.classList.remove("on"))};f.addEventListener("pointerup",v),f.addEventListener("pointercancel",v)};h("#gas","thr"),h("#brake","brk"),h("#hb","hb"),h("#nos","nos"),h("#left","l"),h("#right","r");for(let[u,d]of[["#gup","up"],["#gdn","down"],["#cam","cam"],["#pau","pause"],["#rad","next"]])e(u).addEventListener("pointerdown",f=>{f.preventDefault(),this.ev.push(d)})}update(t){let e=this.k,i=this.t,n=0,r=0,a=0,o=!1,l=e.ArrowLeft||e.KeyA||i.l,c=e.ArrowRight||e.KeyD||i.r;l||c?(n=(c?1:0)-(l?1:0),o=!0):this.touch&&this.mode=="tilt"&&!i.st?n=this.tilt:i.st&&(n=Math.sign(i.st)*Math.pow(Math.abs(i.st),1.35)),r=e.ArrowUp||e.KeyW||i.thr?1:0,a=e.ArrowDown||e.KeyS||i.brk?1:0,this.hb=!!(e.Space||i.hb),this.nos=!!(e.ShiftLeft||e.ShiftRight||i.nos);let h=navigator.getGamepads&&[...navigator.getGamepads()].find(m=>m&&m.connected&&m.axes.length>1);if(h){let m=h.axes[0],v=.08;Math.abs(m)>v&&(n=Math.sign(m)*Math.pow((Math.abs(m)-v)/(1-v),1.5),o=!1);let p=x=>h.buttons[x]?.value||0;r=Math.max(r,p(7)),a=Math.max(a,p(6)),this.hb||=p(0)>.5,this.nos||=p(2)>.5;let g=(x,M)=>{let _=p(x)>.5;_&&!this["g"+x]&&this.ev.push(M),this["g"+x]=_};g(5,"up"),g(4,"down"),g(3,"cam"),g(9,"pause")}this.touch&&this.autoGas&&!a&&(r=1),n*=this.sens>1?Math.min(1.3,this.sens):this.sens;let u=o?Math.sign(n)!=Math.sign(this.st)||!n?6.5:3.4:14,d=Math.max(-1,Math.min(1,n))-this.st;this.st+=Math.max(-u*t,Math.min(u*t,d)),this.thr+=(r-this.thr)*Math.min(1,t*11),this.brk+=(a-this.brk)*Math.min(1,t*13);let f=this.ev;return this.ev=[],f}};var Bc=class{constructor(t,e,i,n){let r=this.g=new Ne,a=t.H;this.eye=new F(.36,a-.3,-.18);let o=this.eye,l=new pe({color:1513499,roughness:.82}),c=new pe({color:10133670,roughness:.3,metalness:1}),h=new pe({color:4853770,roughness:.7}),u=new pe({color:328966,roughness:.5}),d=new Ks;d.moveTo(0,0),d.quadraticCurveTo(.02,.13,.16,.14),d.lineTo(.62,.07),d.lineTo(.62,-.4),d.lineTo(.1,-.4),d.closePath();let f=new Vr(d,{depth:1.44,bevelEnabled:!1,curveSegments:10});f.rotateY(-Math.PI/2),f.translate(.72,0,0);let m=new Nt(f,l);m.position.set(0,o.y-.4,o.z+.56),r.add(m);let v=(L,P,D,U,z,B,X,G=0,K=0,rt=0)=>{let lt=new Nt(new De(L,P,D),X);return lt.position.set(U,z,B),lt.rotation.set(G,rt,K),r.add(lt),lt};v(1.36,.012,.02,0,o.y-.335,o.z+.575,h),v(.24,.3,.5,0,o.y-.62,o.z+.4,l,-.25),v(.05,.09,.05,0,o.y-.44,o.z+.3,c);for(let L of[-1,1]){v(.028,1,.05,L*(L>0?.8:.86),o.y+.04,o.z+.62,l,-.86,L*.34),v(.05,.34,1.3,L*.8,o.y-.47,o.z-.05,l),v(.052,.025,1.2,L*.785,o.y-.3,o.z-.05,h);for(let P of[.42,-.42])if(L*P<0){let D=new Nt(new Ri(.045,.045,.03,20),u);D.rotation.x=Math.PI/2,D.position.set(P*1.05,o.y-.33,o.z+.575),r.add(D)}}v(1.25,.05,.5,0,a-.03,o.z+.12,u),v(.27,.078,.02,0,o.y+.165,o.z+.5,u,0,0,-.28),v(.02,.09,.02,0,o.y+.23,o.z+.5,u);let p;n?(this.rt=new $e(384,108,{type:Ue}),this.mc=new Ge(17,384/108,.3,900),p=new Xe({map:this.rt.texture})):p=new pe({color:9214116,metalness:1,roughness:.12});let g=new Je(.25,.064);{let L=g.attributes.uv;for(let P=0;P<L.count;P++)L.setX(P,1-L.getX(P))}let x=new Nt(g,p);x.position.set(.003,o.y+.165,o.z+.488),x.rotation.y=Math.PI-.28,r.add(x);{let L=t.L*.5-o.z-.5,P=14,D=16,U=[],z=[],B=t.W*.43;for(let K=0;K<=D;K++)for(let rt=0;rt<=P;rt++){let lt=rt/P*2-1,st=K/D,H=B*(1-.16*st*st),it=o.y-(e?.335:.385)-.05*st-.17*st*st*st-.06*Math.pow(Math.abs(lt),3)+(e?.016*Math.exp(-Math.pow((Math.abs(lt)-.28)*9,2)):.03*Math.exp(-Math.pow((Math.abs(lt)-.82)*7,2)));if(U.push(lt*H,it,o.z+.72+st*L),rt&&K){let ht=K*(P+1)+rt;z.push(ht-P-2,ht-1,ht-P-1,ht-P-1,ht-1,ht)}}let X=new oe;X.setAttribute("position",new Yt(U,3)),X.setIndex(z),X.computeVertexNormals();let G=new Nt(X,new os({color:i,roughness:.38,metalness:.25,clearcoat:1,clearcoatRoughness:.05,side:Ce}));r.add(G)}let M=this.cv=document.createElement("canvas");M.width=1024,M.height=384,this.x=M.getContext("2d"),this.t=new In(M),this.t.colorSpace=Fe,this.t.anisotropy=4;let _=new Nt(new Je(.5,.1875),new Xe({map:this.t,color:new Ft(2.1,2.1,2.1)}));_.position.set(o.x,o.y-.215,o.z+.56),_.rotation.set(0,Math.PI,0),_.rotateX(-.18),r.add(_),this.scr=_;let A=v(.53,.016,.12,o.x,o.y-.114,o.z+.565,l,.1);A.renderOrder=0,v(.53,.2,.03,o.x,o.y-.217,o.z+.59,u,.18);let y=this.w=new Ne;y.position.set(o.x,o.y-.285,o.z+.4);let b=this.tl=new Ne;b.rotation.x=.3,b.add(y),y.position.set(0,0,0),b.position.set(o.x,o.y-.4,o.z+.4),r.add(b);let S=new Nt(new Wr(.172,e?.011:.0165,12,48),e?new pe({color:5975570,roughness:.35}):l);y.add(S);for(let L of e?[0,2.09,4.19]:[0,Math.PI,-Math.PI/2]){let P=new Nt(new De(.13,.026,.008),c);P.position.set(Math.cos(L)*.1,Math.sin(L)*.1,.006),P.rotation.z=L,y.add(P)}let E=new Nt(new Ri(.045,.05,.03,24),u);E.rotation.x=Math.PI/2,y.add(E);let w=new Nt(new De(.016,.032,.034),new pe({color:13214247,roughness:.6}));w.position.y=.172,y.add(w);let C=new pe({color:1776672,roughness:.9});for(let L of[-1,1]){let P=new Nt(new ss(.032,.05,6,12),C);P.position.set(L*.172,.02,-.008),y.add(P);let D=new Nt(new ss(.011,.045,4,8),C);D.position.set(L*.148,.05,-.02),D.rotation.z=L*.9,y.add(D);let U=new Nt(new ss(.042,.3,6,12),new pe({color:8002064,roughness:.85}));U.position.set(L*.21,-.09,-.19),U.rotation.set(1.15,0,L*.15),y.add(U)}this.lamp=new ds(12571903,.25,1.6,2),this.lamp.position.set(o.x,o.y-.1,o.z+.35),r.add(this.lamp),r.traverse(L=>{L.isMesh&&(L.receiveShadow=!1)})}mirror(t,e,i){let n=this.mc;i.body.localToWorld(n.position.set(0,this.eye.y+.1,-1.2));let r=i.body.localToWorld(new F(0,this.eye.y-.15,-30));n.lookAt(r),n.updateMatrixWorld();let a=i.root.visible,o=e.dome.position.clone();i.root.visible=!1,e.dome.position.copy(n.position);let l=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.autoClear=!0,t.setRenderTarget(this.rt),t.render(e.scene,n),t.setRenderTarget(null),t.shadowMap.autoUpdate=l,e.dome.position.copy(o),i.root.visible=a}draw(t){let e=this.x,i=1024,n=384,r="Archivo,Arial,sans-serif";e.fillStyle="#050709",e.fillRect(0,0,i,n);let a=512,o=214,l=168,c=Math.PI*.78,h=Math.PI*2.22,u=Math.min(1,t.rpm/t.red),d=x=>c+(h-c)*x;e.lineWidth=15,e.strokeStyle="#20252c",e.beginPath(),e.arc(a,o,l,c,h),e.stroke(),e.strokeStyle="#6b1408",e.beginPath(),e.arc(a,o,l,d(.9),h),e.stroke(),e.strokeStyle=u>.92?"#ff3b1a":"#f4f0e8",e.beginPath(),e.arc(a,o,l,c,d(u)),e.stroke(),e.fillStyle="#c9ccd1",e.textAlign="center",e.textBaseline="middle",e.font="600 20px "+r;let f=Math.ceil(t.red/1e3);for(let x=0;x<=f;x++){let M=x*1e3/t.red;if(M>1.02)break;let _=d(M);e.fillText(x,a+Math.cos(_)*(l-27),o+Math.sin(_)*(l-27))}e.fillStyle="#fff",e.font="800 104px "+r,e.fillText(Math.round(t.kmh),a,o+6),e.font="600 21px "+r,e.fillStyle="#9aa1ab",e.fillText("km/h",a,o+66),e.font="800 60px "+r,e.fillStyle=u>.92?"#ff5a36":"#ffc53a",e.fillText(t.gear,a,o-78),e.textAlign="left";let m=(x,M,_,A,y="#fff",b=38)=>{e.font="650 24px "+r,e.fillStyle="#b4bac3",e.fillText(x,_,A-3),e.font=`760 ${b}px `+r,e.fillStyle=y,e.fillText(M,_,A+33)};m(t.l[0],t.pos,40,48,"#ffc53a",46),m(t.l[1],t.lap,190,48),m(t.l[2],t.time,40,142),m(t.l[3],t.best,40,232,"#63d2a1",32);let v=(x,M,_,A)=>{e.font="650 22px "+r,e.fillStyle="#b4bac3",e.fillText(x,772,_),e.fillStyle="#20252c",e.fillRect(772,_+15,214,11),e.fillStyle=A,e.fillRect(772,_+15,214*Math.max(0,Math.min(1,M)),11)};v(t.l[4],t.thr,46,"#63d2a1"),v(t.l[5],t.brk,96,"#ff5a36"),v(t.turbo?"Boost "+(t.boost*1.4).toFixed(1)+" bar":t.l[6]+" 96 \xB0C",t.turbo?t.boost:.55,146,"#4cc3ff"),t.nos>=0&&v("Nitro",t.nos,196,"#4cc3ff");let p=830,g=296;e.strokeStyle="#39404a",e.lineWidth=2;for(let x of[24,48])e.beginPath(),e.arc(p,g,x,0,7),e.stroke();e.fillStyle="#ffc53a",e.beginPath(),e.arc(p+Math.max(-52,Math.min(52,t.gx*30)),g+Math.max(-52,Math.min(52,t.gy*30)),8,0,7),e.fill(),e.font="700 30px "+r,e.fillStyle="#fff",e.fillText(Math.hypot(t.gx,t.gy).toFixed(1)+" g",900,g),e.font="600 20px "+r,e.fillStyle="#9aa1ab",e.fillText(t.place,40,326),this.t.needsUpdate=!0}};var Jv={start:["Tippen zum Starten","Tap to start"],load:["L\xE4dt","Loading"],name:["Dein Fahrername","Your driver name"],go:["Los geht\u2019s","Let\u2019s go"],career:["Karriere","Career"],quick:["Schnelles Rennen","Quick race"],trial:["Zeitfahren","Time trial"],free:["Freie Fahrt","Free drive"],garage:["Garage","Garage"],shop:["Tuning-Shop","Tuning shop"],ranks:["Rangliste","Standings"],opts:["Einstellungen","Settings"],back:["Zur\xFCck","Back"],buy:["Kaufen","Buy"],sel:["Ausw\xE4hlen","Select"],seld:["Ausgew\xE4hlt","Selected"],paint:["Farbe","Colour"],fin:["Lack","Finish"],rims:["Felgen","Rims"],power:["Leistung","Power"],accel:["Beschleunigung","Acceleration"],grip:["Grip","Grip"],brake:["Bremsen","Braking"],top:["Topspeed","Top speed"],race:["Rennen starten","Start race"],where:["Strecke","Track"],when:["Tageszeit","Time of day"],laps:["Runden","Laps"],opp:["Gegner","Rivals"],pos:["Platz","Position"],lap:["Runde","Lap"],time:["Zeit","Time"],best:["Bestzeit","Best"],pause:["Pause","Paused"],resume:["Weiterfahren","Resume"],restart:["Neu starten","Restart"],quit:["Rennen verlassen","Leave race"],cont:["Weiter","Continue"],earned:["Verdient","Earned"],wrong:["Falsche Richtung","Wrong way"],locked:["Sterne n\xF6tig","stars needed"],maxed:["Maximal","Maxed"],level:["Stufe","Level"],fine:["Gratis","Free"],nomoney:["Zu wenig Credits. Fahr ein Rennen und hol dir mehr.","Not enough credits. Run a race to earn more."],gfx:["Grafik","Graphics"],music:["Musik","Music"],sfx:["Effekte","Effects"],voice:["Sprecher","Announcer"],gear:["Getriebe","Gearbox"],auto:["Automatik","Automatic"],manual:["Manuell","Manual"],assist:["Fahrhilfen","Assists"],on:["An","On"],off:["Aus","Off"],diff:["Gegnerst\xE4rke","Rival skill"],easy:["Leicht","Easy"],med:["Mittel","Medium"],hard:["Schwer","Hard"],steer:["Touch-Lenkung","Touch steering"],pad:["Schieben","Slide"],btn:["Tasten","Buttons"],tilt:["Neigen","Tilt"],agas:["Auto-Gas","Auto throttle"],lang:["Sprache","Language"],units:["km/h","km/h"],rot:["Dreh dein Handy quer","Turn your phone sideways"],rot2:["Im Querformat f\xE4hrt es sich am besten.","Landscape is the best way to drive."],anyway:["Trotzdem hochkant","Stay in portrait"],credits:["Quellen & Dank","Credits"],newbest:["Neue Bestzeit","New best time"],win:["Sieg","Victory"],podium:["Podium","Podium"],done:["Im Ziel","Finished"],skip:["\xDCberspringen","Skip"],final:["Letzte Runde","Final lap"],reset:["Spielstand l\xF6schen","Erase progress"],sure:["Nochmal tippen zum L\xF6schen","Tap again to erase"],keys:["Tastatur: Pfeile oder WASD \xB7 Leertaste Handbremse \xB7 Shift Nitro \xB7 Q/E schalten \xB7 C Kamera \xB7 R zur\xFCcksetzen \xB7 N Musik","Keyboard: arrows or WASD \xB7 Space handbrake \xB7 Shift nitro \xB7 Q/E gears \xB7 C camera \xB7 R reset \xB7 N music"],you:["Du","You"],points:["Punkte","Points"],notilt:["Neigungssensor nicht verf\xFCgbar","Tilt sensor unavailable"],clean:["Saubere Fahrt","Clean race"],drift:["Drift","Drift"],owned:["Deine Autos","Your cars"],stock:["Serie","Stock"],engine:["Motor","Engine"],turbo:["Turbolader","Turbo"],gearbox:["Renngetriebe","Race gearbox"],tyres:["Reifen","Tyres"],brakes:["Bremsanlage","Brakes"],weight:["Leichtbau","Weight reduction"],aero:["Aerodynamik","Aero kit"],nitro:["Nitro","Nitro"],engine_d:["Mehr Leistung und Drehzahl","More power and revs"],turbo_d:["Kr\xE4ftiger Schub aus der Mitte","Stronger mid-range pull"],gearbox_d:["Schnellere Schaltvorg\xE4nge","Faster shifts"],tyres_d:["Mehr Haftung in Kurven","More cornering grip"],brakes_d:["K\xFCrzerer Bremsweg","Shorter stopping distance"],weight_d:["Weniger Gewicht, wendiger","Lighter and more agile"],aero_d:["Mehr Anpressdruck bei Tempo","More downforce at speed"],nitro_d:["Kurzer Extraschub auf Knopfdruck","Short burst of extra thrust"],monaco:["Monte Carlo","Monte Carlo"],nyc:["New York City","New York City"],tokyo:["Tokio","Tokyo"],furka:["Furkapass","Furka Pass"],bigsur:["Big Sur","Big Sur"],monaco_s:["Monaco","Monaco"],nyc_s:["Midtown Manhattan","Midtown Manhattan"],tokyo_s:["Shibuya & Aoyama","Shibuya & Aoyama"],furka_s:["Schweizer Alpen","Swiss Alps"],bigsur_s:["Highway 1, Kalifornien","Highway 1, California"],morning:["Morgen","Morning"],noon:["Mittag","Midday"],golden:["Sonnenuntergang","Sunset"],dusk:["D\xE4mmerung","Dusk"],night:["Nacht","Night"],rain:["Regen","Rain"],gloss:["Glanz","Gloss"],metallic:["Metallic","Metallic"],pearl:["Perleffekt","Pearl"],matte:["Matt","Matte"],chrome:["Chrom","Chrome"],low:["Niedrig","Low"],mid:["Mittel","Medium"],high:["Hoch","High"],ultra:["Ultra","Ultra"],gauto:["Automatisch","Automatic"]},mf=0,zc=s=>mf=s=="en"?1:0,tt=s=>Jv[s]?.[mf]??s;var Rt=(s,t=document)=>t.querySelector(s),Gc=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Wn=s=>Math.round(s).toLocaleString("de-CH"),Zv={cam:'<path d="M3 7h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.6"/>',pau:'<path d="M8 5v14M16 5v14"/>'},gf=s=>`<svg viewBox="0 0 24 24">${Zv[s]}</svg>`,Qv={train:["Training","Training"],train_d:["Allein auf der Strecke mit farbiger Ideallinie: Gr\xFCn Gas, Gelb Achtung, Rot bremsen.","Alone on track with a coloured racing line: green go, amber careful, red brake."],race_d:["Gegen andere Fahrer um Platz und Credits.","Against rivals for position and credits."],trial_d:["Allein gegen die Uhr.","Alone against the clock."],free_d:["Einfach fahren, ohne Ziel und Zeitdruck.","Just drive, no goal and no clock."],codes:["Codes","Codes"],code_h:["Code eingeben","Enter a code"],code_ok:["Code aktiv","Code active"],code_off:["Code ausgeschaltet","Code switched off"],code_no:["Diesen Code gibt es nicht.","That code does not exist."],replay:["Replay ansehen","Watch replay"],rec:["Video aufnehmen","Record video"],stop:["Aufnahme stoppen","Stop recording"],save:["Video sichern","Save video"],vready:["Dein Video ist fertig","Your video is ready"],view:["Ansicht","View"],car:["Auto","Car"],select:["Strecke w\xE4hlen","Choose track"],mode:["Modus","Mode"],chase:["Aussen","Chase"],far:["Aussen weit","Far chase"],hood:["Motorhaube","Bonnet"],cockpit:["Innen","Cockpit"],side:["Seite","Side"],drone:["Drohne","Drone"],wheel:["Am Rad","Wheel"],director:["Regie","Director"],tv:["Streckenrand","Trackside"],orbit:["Rundflug","Orbit"],heli:["Helikopter","Helicopter"],front:["Front","Front"],stars:["Sterne","Stars"],next:["N\xE4chstes Rennen","Next race"],raceM:["Rennen","Race"],endt:["Training beenden","End session"]},Pe=s=>Qv[s]?.[document.documentElement.lang=="en"?1:0]??tt(s),bf={MILLION:["Unbegrenzt Credits","Unlimited credits","cash"],NITRO:["Endlos Nitro","Endless nitro","nitro"],OPEN:["Alle Autos und Rennen offen","All cars and races unlocked","open"],GHOST:["Keine Zusammenst\xF6sse","No collisions","ghost"],GRIP:["Mehr Haftung","Extra grip","grip"]},qn=class s{static ft(t){if(!t&&t!==0)return"\u2013:\u2013\u2013.\u2013\u2013";let e=Math.floor(t/60),i=t-e*60;return e+":"+(i<10?"0":"")+i.toFixed(2)}constructor(t){this.g=t,this.root=Rt("#ui"),this.sel={w:"monaco",tod:"golden",laps:2,mode:"race",opp:5},document.documentElement.lang=t.save.opt.lang,this.build(),addEventListener("pointerdown",()=>{t.snd.unlock()},{capture:!0}),this.root.addEventListener("click",c=>{let h=c.target.closest("button");h&&t.snd.ui(h.classList.contains("cta")?1:0)}),document.addEventListener("dblclick",c=>c.preventDefault()),document.addEventListener("gesturestart",c=>c.preventDefault()),document.addEventListener("touchmove",c=>{c.target.closest(".scroll,.side,input")||c.preventDefault()},{passive:!1}),document.addEventListener("contextmenu",c=>c.preventDefault());let e=Rt("#c"),i=()=>["menu","garage","shop"].includes(this.cur),n=new Map,r=0,a=c=>{!i()||c.target.closest("button,.side,input")||(n.set(c.pointerId,[c.clientX,c.clientY]),t.drag=!0)},o=c=>{let h=n.get(c.pointerId);if(!h)return;let u=c.clientX-h[0],d=c.clientY-h[1];if(n.set(c.pointerId,[c.clientX,c.clientY]),n.size==2){let[f,m]=[...n.values()],v=Math.hypot(f[0]-m[0],f[1]-m[1]);r&&(t.gd=Math.max(3.9,Math.min(8.5,t.gd*r/v))),r=v}else t.gy-=u*.008,t.gh=Math.max(-.35,Math.min(3,(t.gh??.55)+d*.008))},l=c=>{n.delete(c.pointerId),r=0,n.size||(t.drag=!1)};addEventListener("pointerdown",a),addEventListener("pointermove",o),addEventListener("pointerup",l),addEventListener("pointercancel",l),addEventListener("wheel",c=>{i()&&!c.target.closest(".side")&&(t.gd=Math.max(3.9,Math.min(8.5,t.gd*(1+c.deltaY*.001))))},{passive:!0}),this.orient()}build(){let t=this.root;t.innerHTML=`
<section class="scr on" id="boot"><h1 class="disp">MERIDIAN</h1><p>Grand Tour</p><div class="bar"><i></i></div><button class="cta" id="bgo" disabled style="align-self:flex-start">${tt("load")}</button></section>
<section class="scr" id="name"><form><h2 class="disp">${tt("name")}</h2><input maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" aria-label="${tt("name")}"><button class="cta">${tt("go")}</button></form></section>
<section class="scr" id="menu"></section><section class="scr" id="garage"></section><section class="scr" id="shop"></section><section class="scr" id="ev"></section><section class="scr" id="op"></section><section class="scr" id="rk"></section><section class="scr" id="cr"></section><section class="scr" id="res"></section>
<div id="hud"><div class="tl"><div class="pos disp num"><span id="hp">1</span><sup id="hn">/6</sup></div></div><canvas id="map"></canvas><div class="tc"><b class="num" id="ht"></b><div id="hl" class="num"></div></div><div class="tr num" id="hg"></div><div id="spd"><div class="sr"><span class="g num" id="hgr">N</span><span class="v disp num" id="hv">0</span><span class="kh">km/h</span></div><div id="rpm"><i></i></div><div id="nb"><i></i></div></div><div id="now"></div></div>
<div id="msg" class="disp"></div><div id="cnt" class="disp" style="pointer-events:none;z-index:8"></div><div class="tin" id="tin"><h2 class="disp"></h2><p></p></div><button class="gho" id="skip">${tt("skip")}</button>
<div id="ctl"><div class="t" id="pad"><div id="rail"><div id="knob"></div></div></div><button class="t ped" id="left">\u25C0</button><button class="t ped" id="right">\u25B6</button><button class="t ped" id="gas">Gas</button><button class="t ped" id="brake">${tt("brake").replace(/en$/,"e")}</button><button class="t ped" id="hb">HB</button><button class="t ped" id="nos">N\u2082O</button><button class="t" id="gup">+</button><button class="t" id="gdn">\u2013</button><button class="ib" id="cam" aria-label="${Pe("view")}">${gf("cam")}</button><button class="ib" id="pau" aria-label="Pause">${gf("pau")}</button><button id="rad" hidden></button></div>
<section class="scr" id="pm"></section><section class="scr" id="rp"></section><section class="scr" id="rot"><h2 class="disp">${tt("rot")}</h2><p>${tt("rot2")}</p><button class="gho">${tt("anyway")}</button></section><div id="fade"><div><h2 class="disp"></h2><p></p></div><div class="bar"></div></div><div id="toast" role="status"></div>`,this.g.in.bind(t),Rt("#skip").onclick=()=>this.g.skip(),Rt("#rot button").onclick=()=>{this.noRot=!0,this.orient()},Rt("#name form").onsubmit=e=>{e.preventDefault(),this.g.save.name=Rt("#name input").value.trim()||(this.g.save.opt.lang=="en"?"Driver":"Fahrer"),this.g.persist(),Rt("#name input").blur(),this.show("menu")},this.g.snd.cb=e=>{let i=Rt("#now");if(!e){i.classList.remove("on");return}i.textContent="\u266A "+e[0]+", "+e[1],i.classList.add("on"),clearTimeout(this.nt),this.nt=setTimeout(()=>i.classList.remove("on"),4500)},this.ctl()}orient(){let t=innerHeight>innerWidth*1.05&&this.g.in.touch&&!this.noRot;Rt("#rot")?.classList.toggle("on",t)}prog(t){let e=Rt("#boot .bar i");e&&(e.style.width=t*100+"%");let i=Rt("#fade .bar");i&&(i.style.width=t*100+"%")}ready(){let t=Rt("#bgo");t.disabled=!1,t.textContent=tt("start"),Rt("#boot .bar").style.visibility="hidden",t.onclick=()=>{this.g.snd.unlock(),this.g.save.opt.music>0&&this.g.snd.music(0),this.g.in.touch&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{}),this.show(this.g.save.name?"menu":"name")}}show(t){this.cur=t,this.root.querySelectorAll(".scr").forEach(i=>{i.id!="rot"&&i.classList.toggle("on",i.id==t)});let e=this["r_"+t];e&&e.call(this),t&&!["pm","rp"].includes(t)&&this.hud(0)}top(t,e="menu"){let i=this.g.save;return`<div class="topb"><button class="gho" data-b="${e}">\u2039 ${tt("back")}</button><div class="wal"><b class="num">${i.codes.cash?"\u221E":Wn(i.cash)} Cr</b><span class="star">\u2605 ${this.stars()}</span></div></div>`+(t?`<h2 class="disp h1">${t}</h2>`:"")}stars(){return Object.values(this.g.save.stars).reduce((t,e)=>t+e,0)}back(t){t.querySelectorAll("[data-b]").forEach(e=>e.onclick=()=>{this.g.gid!=this.g.save.car&&this.g.garage(this.g.save.car),this.show(e.dataset.b)})}r_menu(){let t=Rt("#menu"),e=this.g.save,i=mi.find(n=>n.id==e.car);t.innerHTML=`<div class="topb"><span class="logo disp">MERIDIAN</span><div class="wal"><span>${Gc(e.name)}</span><b class="num">${e.codes.cash?"\u221E":Wn(e.cash)} Cr</b><span class="star">\u2605 ${this.stars()}</span></div></div><nav><button class="mi" data-g="ev">${tt("career")}</button><button class="mi" data-q="race">${tt("quick")}</button><button class="mi" data-q="train">${Pe("train")}</button><button class="mi" data-g="garage">${tt("garage")}</button><button class="mi" data-g="shop">${tt("shop")}</button><div class="sm"><button data-g="rk">${tt("ranks")}</button><button data-g="op">${tt("opts")}</button><button data-c>${Pe("codes")}</button></div></nav><div class="car"><b class="disp">${i.name}</b><span class="dim">${this.kw(e.car)}</span></div>`,t.querySelectorAll("[data-g]").forEach(n=>n.onclick=()=>this.show(n.dataset.g)),t.querySelectorAll("[data-q]").forEach(n=>n.onclick=()=>{this.sel.mode=n.dataset.q,this.show("cr")}),Rt("[data-c]",t).onclick=()=>{this.opTab=1,this.show("op")}}kw(t){let e=yn(mi.find(i=>i.id==t),this.g.save.own[t]?.up);return Math.round(e.kw*1.36)+" PS, "+Math.round(Fh(e))+" km/h"}r_cr(){let t=Rt("#cr"),e=this.sel,i=["race","train","trial","free"],n={race:Pe("raceM"),train:Pe("train"),trial:tt("trial"),free:tt("free")},r=(o,l,c=h=>h)=>`<div class="seg" data-k="${o}">${l.map(h=>`<button data-v="${h}" class="${e[o]==h?"on":""}">${c(h)}</button>`).join("")}</div>`;t.innerHTML=this.top(Pe("select"))+`<div class="scroll"><div class="row" style="margin-bottom:14px">${r("mode",i,o=>n[o])}<span class="dim">${Pe(e.mode+"_d")}</span></div><div class="evs">${Nh.map(o=>`<button class="evc ${e.w==o?"on":""}" data-w="${o}" style="background-image:url(${rr}img/t_${o}.webp)"><b>${tt(o)}</b><span>${tt(o+"_s")}</span></button>`).join("")}</div></div><div class="foot"><div class="grp"><div><div class="lab">${tt("when")}</div>${r("tod",vf,tt)}</div>${e.mode=="race"?`<div><div class="lab">${tt("opp")}</div>${r("opp",[1,3,5,7])}</div>`:""}${e.mode=="race"||e.mode=="trial"?["furka","bigsur"].includes(e.w)?"":`<div><div class="lab">${tt("laps")}</div>${r("laps",[1,2,3,5])}</div>`:""}</div><button class="cta" id="cgo">${e.mode=="race"?tt("race"):tt("go")}</button></div>`,this.back(t);let a=Rt(".scroll",t);a.scrollTop=this.scy||0,t.querySelectorAll(".seg").forEach(o=>o.onclick=l=>{let c=l.target.closest("button");if(!c)return;this.scy=a.scrollTop;let h=o.dataset.k;e[h]=isNaN(+c.dataset.v)?c.dataset.v:+c.dataset.v,this.r_cr()}),t.querySelectorAll("[data-w]").forEach(o=>o.onclick=()=>{this.scy=a.scrollTop,e.w=o.dataset.w,this.r_cr()}),Rt("#cgo").onclick=()=>this.g.start({...e,sk:.72})}r_ev(){let t=Rt("#ev"),e=this.g.save,i=this.stars();t.innerHTML=this.top(tt("career"))+`<div class="scroll"><div class="evs">${Vc.map(n=>{let r=n.need>i&&!e.codes.open,a=e.stars[n.i]||0;return`<button class="evc ${r?"lk":""}" data-i="${n.i}" ${r?'aria-disabled="true"':""} style="background-image:url(${rr}img/t_${n.w}.webp)"><span class="s">${r?"":"\u2605".repeat(a)+"\u2606".repeat(3-a)}</span><b>${tt(n.w)}</b><span>${tt(n.tod)}${n.laps>1?", "+n.laps+" "+tt("laps"):""}</span><span class="dim">${r?n.need+" "+tt("locked"):Wn(n.cash)+" Cr"}</span></button>`}).join("")}</div></div>`,this.back(t),t.querySelectorAll("[data-i]").forEach(n=>n.onclick=()=>{let r=Vc[n.dataset.i];if(r.need>i&&!e.codes.open)return this.toast(r.need+" "+tt("locked"));this.g.start({...r,ev:r.i,mode:"race",opp:this.g.gfx.q.lod?5:7})})}bars(t,e){let i=yn(mi.find(o=>o.id==t),e),n=(o,l,c)=>`<span>${o}</span><i style="--v:${Math.max(4,Math.min(100,l*100))}%"></i><span class="num">${c}</span>`,r=i.kw*1.36,a=Fh(i);return`<div class="st">${n(tt("power"),r/1300,Math.round(r)+" PS")}${n(tt("top"),(a-120)/330,Math.round(a))}${n(tt("grip"),(i.mu-.8)/1.1,i.mu.toFixed(2)+" g")}${n(tt("weight")=="Leichtbau"?"Gewicht":"Weight",1-(i.m-800)/1200,Math.round(i.m)+" kg")}</div>`}r_garage(){let t=Rt("#garage"),e=this.g,i=e.save,n=this.gi??=i.car,r=mi.find(p=>p.id==n),a=i.own[n];e.gid!=n&&e.garage(n);let o=yn(r,a?.up);t.innerHTML=this.top()+`<button class="arr l" aria-label="\u2039">\u2039</button><button class="arr r" aria-label="\u203A">\u203A</button><div class="side"><div><span class="dim">${r.cls}, ${r.year}</span><h2 class="disp">${r.name}</h2><span class="pi num" style="display:inline-block;margin-top:8px">PI ${Math.round(o.pi)}</span></div>${this.bars(n,a?.up)}<div><div class="lab">${tt("paint")}</div><div class="sw" data-c>${r.colors.map(p=>`<button style="background:${p}" data-v="${p}" aria-label="${p}"></button>`).join("")}<label><input type="color" value="${a?.color||r.colors[0]}"></label></div></div><div><div class="lab">${tt("fin")}</div><div class="seg" data-f>${Object.keys(Lh).map(p=>`<button data-v="${p}">${tt(p)}</button>`).join("")}</div></div><div><div class="lab">${tt("rims")}</div><div class="sw" data-r>${["#b9bdc3","#17181a","#b08a3c","#f2f2f0","#a4161a"].map(p=>`<button style="background:${p}" data-v="${p}" aria-label="${p}"></button>`).join("")}</div></div>${a||i.codes.open?`<button class="cta" id="gsel">${i.car==n?tt("seld"):tt("sel")}</button>`:`<button class="cta" id="gbuy">${tt("buy")}: ${Wn(r.price)} Cr</button>`}</div>`,this.back(t);let l=mi.indexOf(r),c=p=>{this.gi=mi[(l+p+mi.length)%mi.length].id,this.r_garage()};Rt(".arr.l",t).onclick=()=>c(-1),Rt(".arr.r",t).onclick=()=>c(1);let h=this.lk=a?{color:a.color,fin:a.fin,rim:a.rim}:{color:r.colors[0],fin:"gloss",rim:null},u=()=>{e.gcar?.paint(h.color,h.fin),h.rim&&e.gcar?.rims(h.rim),d(),a&&(Object.assign(a,h),e.persist())},d=()=>{t.querySelectorAll("[data-c] button").forEach(p=>p.classList.toggle("on",p.dataset.v==h.color)),t.querySelectorAll("[data-f] button").forEach(p=>p.classList.toggle("on",p.dataset.v==h.fin)),t.querySelectorAll("[data-r] button").forEach(p=>p.classList.toggle("on",p.dataset.v==h.rim))};d(),Rt("[data-c]",t).onclick=p=>{p.target.dataset.v&&(h.color=p.target.dataset.v,u())},Rt("[data-c] input",t).oninput=p=>{h.color=p.target.value,u()},Rt("[data-f]",t).onclick=p=>{p.target.dataset.v&&(h.fin=p.target.dataset.v,u())},Rt("[data-r]",t).onclick=p=>{p.target.dataset.v&&(h.rim=p.target.dataset.v,u())};let f=()=>{i.own[n]||={...h,up:{}},i.car=n,e.persist(),this.gi=n,this.r_garage()},m=Rt("#gsel"),v=Rt("#gbuy");m&&(m.onclick=()=>{let p=i.car==n&&a;f(),e.gspin=0,p&&this.show("menu")}),v&&(v.onclick=()=>{this.pay(r.price)&&(e.snd.cash(),f(),e.gspin=0)})}pay(t){let e=this.g.save;return e.codes.cash?!0:e.cash<t?(this.toast(tt("nomoney")),!1):(e.cash-=t,!0)}r_shop(){let t=Rt("#shop"),e=this.g,i=e.save,n=mi.find(c=>c.id==i.car),r=i.own[i.car];e.gid!=i.car&&e.garage(i.car);let a=Rt(".side",t)?.scrollTop||0,o=Math.max(1,Math.pow(n.price/2e4,.35)),l=(c,h)=>Math.round(hr[c][h]*o/100)*100;t.innerHTML=this.top()+`<div class="side"><div><h2 class="disp">${n.name}</h2><span class="pi num" style="display:inline-block;margin-top:8px">PI ${Math.round(yn(n,r.up).pi)}</span></div>${this.bars(i.car,r.up)}<div>${Object.keys(hr).map(c=>{let h=r.up[c]||0,u=hr[c].length;return`<div class="part"><b>${tt(c)}<span class="pip">${hr[c].map((d,f)=>`<i class="${f<h?"f":""}"></i>`).join("")}</span></b><small>${tt(c+"_d")}</small><button class="gho" data-p="${c}" ${h>=u?"disabled":""}>${h>=u?tt("maxed"):Wn(l(c,h))}</button></div>`}).join("")}</div></div>`,Rt(".side",t).scrollTop=a,this.back(t),t.querySelectorAll("[data-p]").forEach(c=>c.onclick=()=>{let h=c.dataset.p,u=r.up[h]||0;u>=hr[h].length||!this.pay(l(h,u))||(r.up[h]=u+1,e.persist(),e.snd.wrench(),e.gspin=.35,this.r_shop())})}r_rk(){let t=Rt("#rk"),e=this.g.save,i={...e.pts},n=Object.entries({"Mara Voss":0,"Kenji Arata":0,"Luca Ferri":0,"Noor Haddad":0,"Erik Lindh":0,"Sofia Reyes":0,"*":0,...i}).sort((r,a)=>a[1]-r[1]);t.innerHTML=this.top(tt("ranks"))+`<div class="scroll"><div class="grp"><div style="flex:1;min-width:280px"><table>${n.map(([r,a],o)=>`<tr class="${r=="*"?"me":""}"><td class="num">${o+1}</td><td>${r=="*"?Gc(e.name):r}</td><td class="num">${a} ${tt("points")}</td></tr>`).join("")}</table></div><div style="flex:1;min-width:260px"><table>${Nh.map(r=>`<tr><td>${tt(r)}</td><td class="num">${s.ft(e.best[r])}</td></tr>`).join("")}</table></div></div></div>`,this.back(t)}r_op(){let t=Rt("#op"),e=this.g,i=e.save.opt,n=(o,l)=>`<div class="seg" data-k="${o}">${l.map(([c,h])=>`<button data-v="${c}" class="${i[o]==c?"on":""}">${h}</button>`).join("")}</div>`,r=o=>`<input type="range" min="0" max="1" step=".05" value="${i[o]}" data-r="${o}" aria-label="${o}">`;if(t.innerHTML=this.top(this.opTab?Pe("codes"):tt("opts"))+`<div class="scroll">${this.opTab?`<form class="row" id="cf" style="margin-bottom:16px"><input id="ci" placeholder="${Pe("code_h")}" autocapitalize="characters" autocomplete="off" spellcheck="false" style="font:750 22px Archivo,sans-serif;background:none;border:0;border-bottom:2px solid;color:inherit;padding:8px 0;border-radius:0;width:260px;user-select:text;-webkit-user-select:text"><button class="cta">OK</button></form><table>${Object.entries(bf).map(([o,l])=>`<tr class="${e.save.codes[l[2]]?"me":""}"><td><b>${o}</b></td><td>${l[i.lang=="en"?1:0]}</td><td><button class="gho" data-x="${o}">${e.save.codes[l[2]]?tt("on"):tt("off")}</button></td></tr>`).join("")}</table>`:`<div class="opt"><span>${tt("steer")}</span>${n("steer",[["pad",tt("pad")],["btn",tt("btn")],["tilt",tt("tilt")]])}<span>${tt("agas")}</span>${n("agas",[[0,tt("off")],[1,tt("on")]])}<span>${tt("gear")}</span>${n("manual",[[0,tt("auto")],[1,tt("manual")]])}<span>${tt("assist")}</span>${n("assist",[[1,tt("on")],[0,tt("off")]])}<span>${tt("diff")}</span>${n("diff",[[0,tt("easy")],[1,tt("med")],[2,tt("hard")]])}<span>${tt("gfx")}</span>${n("gfx",["gauto","low","mid","high","ultra"].map(o=>[o,tt(o)]))}<span>${tt("music")}</span>${r("music")}<span>${tt("sfx")}</span>${r("fx")}<span>${tt("voice")}</span>${r("voice")}<span>${tt("lang")}</span>${n("lang",[["de","Deutsch"],["en","English"]])}<span></span><button class="gho" id="ers" style="justify-self:start">${tt("reset")}</button></div><p class="dim" style="max-width:720px">${tt("keys")}</p><p class="dim" style="max-width:720px;margin:14px 0 24px;font-size:13px">${tt("credits")}: Map data \xA9 OpenStreetMap contributors (ODbL), Overture Maps. Terrain: Mapzen/AWS Terrain Tiles. Textures and skies: Poly Haven (CC0). three.js (MIT). Font: Archivo (OFL).</p>`}</div>`,this.back(t),Rt("[data-b]",t).addEventListener("click",()=>this.opTab=0),this.opTab){let o=l=>{let c=bf[l];if(!c)return this.toast(Pe("code_no"));let h=e.save.codes;h[c[2]]=!h[c[2]],e.persist(),e.snd.cash(),this.toast(Pe(h[c[2]]?"code_ok":"code_off")+": "+c[i.lang=="en"?1:0]),this.r_op()};Rt("#cf").onsubmit=l=>{l.preventDefault(),o(Rt("#ci").value.trim().toUpperCase())},t.querySelectorAll("[data-x]").forEach(l=>l.onclick=()=>o(l.dataset.x));return}t.querySelectorAll(".seg").forEach(o=>o.onclick=async l=>{let c=l.target.closest("button");if(!c)return;let h=o.dataset.k;if(i[h]=isNaN(+c.dataset.v)?c.dataset.v:+c.dataset.v,h=="lang"&&(zc(i.lang),document.documentElement.lang=i.lang),h=="gfx"&&e.setTier(),h=="steer"&&i.steer=="tilt"&&!await e.in.tiltOn()&&(i.steer="pad",this.toast(tt("notilt"))),e.persist(),h=="lang"){let u=this.cur;this.root.querySelectorAll("#skip").forEach(d=>d.textContent=tt("skip")),this.cur=u}this.ctl(),this.r_op()}),t.querySelectorAll("[data-r]").forEach(o=>o.oninput=()=>{let l=o.dataset.r,c=i[l];i[l]=+o.value,e.snd.set(l,i[l]),l=="music"&&!c&&i[l]&&e.snd.music(0),e.persist()});let a=Rt("#ers");a.onclick=()=>{if(!a.dataset.s){a.dataset.s=1,a.textContent=tt("sure");return}try{localStorage.removeItem("meridian1")}catch{}location.reload()}}ctl(){let t=this.g,e=t.save.opt,i=document.body.classList;i.toggle("tch",t.in.touch);for(let n of["pad","btn","tilt"])i.toggle("m-"+n,e.steer==n);i.toggle("noman",!e.manual),t.in.mode=e.steer,t.in.autoGas=!!e.agas,e.steer=="tilt"&&t.in.tiltOn()}hud(t){if(Rt("#hud").classList.toggle("on",!!t),Rt("#ctl").classList.toggle("on",!!t),t){let e=this.g.me.v,i=e.sp.nitro||this.g.save.codes.nitro;document.body.classList.toggle("nonos",!i),Rt("#nb").style.display=i?"block":"none",Rt(".tl").style.visibility=this.g.o.mode=="race"?"":"hidden",this.mapInit()}}hudSet(t){let e=(n,r)=>{let a=this["_"+n]||=Rt("#"+n);a._v!==r&&(a._v=r,a.textContent=r)};e("hp",t.p),e("hn","/"+t.n),e("ht",s.ft(t.T)),e("hl",t.ww?tt("wrong"):(this.g.track.loop?tt("lap")+" ":"")+t.lap+(this.g.track.loop&&t.lt!=t.T?",  "+s.ft(t.lt):"")),e("hv",Math.round(t.kmh)),e("hgr",t.gear);let i=this._r||=Rt("#rpm i");if(i.style.transform=`scaleX(${Math.min(1,t.rpm)})`,(this._rp||=Rt("#rpm")).classList.toggle("red",t.rpm>.93),t.nos>=0&&((this._n||=Rt("#nb i")).style.transform=`scaleX(${t.nos})`),(this.hc=(this.hc||0)+1)%12==0){let n=(r,a)=>r?`${Gc(r[0])} <b>${a}${r[1].toFixed(1)}</b><br>`:"";Rt("#hg").innerHTML=n(t.ahead,"\u2212")+n(t.behind,"+")+(t.best?`${tt("best")} ${s.ft(t.best)}`:"")}this.hc%2==0&&this.map()}mapInit(){let t=Rt("#map"),e=this.g.track,i=Math.min(2,devicePixelRatio||1),n=t.width=t.height=Math.max(90,t.clientWidth||130)*i,r=1e9,a=-1e9,o=1e9,l=-1e9;for(let m=0;m<e.n;m++)r=Math.min(r,e.X[m]),a=Math.max(a,e.X[m]),o=Math.min(o,e.Z[m]),l=Math.max(l,e.Z[m]);let c=(n-16*i)/Math.max(a-r,l-o),h=n/2-(r+a)/2*c,u=n/2-(o+l)/2*c;this.mp={k:c,ox:h,oy:u,D:i};let d=this.mo=document.createElement("canvas");d.width=d.height=n;let f=d.getContext("2d");f.beginPath();for(let m=0;m<e.n;m+=3)f[m?"lineTo":"moveTo"](e.X[m]*c+h,e.Z[m]*c+u);e.loop&&f.closePath(),f.lineJoin="round",f.lineWidth=6*i,f.strokeStyle="rgba(0,0,0,.45)",f.stroke(),f.lineWidth=2.6*i,f.strokeStyle="rgba(255,255,255,.92)",f.stroke()}map(){let t=Rt("#map"),e=t.getContext("2d"),i=this.mp;e.clearRect(0,0,t.width,t.height),e.drawImage(this.mo,0,0);for(let n of[...this.g.cars].reverse())e.beginPath(),e.arc(n.s.x*i.k+i.ox,n.s.z*i.k+i.oy,(n.me?5.2:3.8)*i.D,0,7),e.fillStyle=n.me?"#ff4b1f":"#4cc3ff",e.fill(),e.lineWidth=1.5*i.D,e.strokeStyle="#0a0b0d",e.stroke()}msg(t,e=2){let i=Rt("#msg");i.textContent=t,i.classList.add("on"),clearTimeout(this.mt),this.mt=setTimeout(()=>i.classList.remove("on"),e*1e3)}camName(t){this.msg(Pe(t),.9)}count(t){let e=Rt("#cnt");e.textContent=t,e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}title(t,e){let i=Rt("#tin");i.classList.toggle("on",!!t),Rt("#skip").classList.toggle("on",!!t),document.body.classList.toggle("bars",!!t),t&&(Rt("h2",i).textContent=t,Rt("p",i).textContent=e)}fade(t,e="",i=""){let n=Rt("#fade");t&&(Rt("h2",n).textContent=e,Rt("p",n).textContent=i,Rt(".bar",n).style.width=0),n.classList.toggle("on",!!t)}toast(t){let e=Rt("#toast");e.textContent=t,e.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove("on"),2800)}r_pm(){let t=Rt("#pm"),e=this.g,i=["train","free"].includes(e.o.mode);t.innerHTML=`<h2 class="disp h1">${tt("pause")}</h2><button data-a="r">${tt("resume")}</button><button data-a="c">${Pe("view")}: ${Pe(Xn[e.camMode])}</button>${i?`<button data-a="v">${Pe("replay")}</button>`:""}<button data-a="s">${tt("restart")}</button><button data-a="q">${i?Pe("endt"):tt("quit")}</button>`,t.onclick=n=>{let r=n.target.dataset?.a;r=="r"&&e.pause(0),r=="c"&&(e.camMode=(e.camMode+1)%Xn.length,this.r_pm()),r=="s"&&e.restart(),r=="q"&&e.toMenu(),r=="v"&&(e.res={p:1,time:e.T,cash:0,mode:e.o.mode,best:e.me.bl,rows:[]},e.replay())}}results(t){this.show("res");let e=Rt("#res"),i=this.g,n=t.mode=="race",r=i.o.ev!=null&&Vc[i.o.ev+1],a=r&&t.stars&&(r.need<=this.stars()||i.save.codes.open);e.innerHTML=`<div class="topb"><span></span><div class="wal"><b class="num">${i.save.codes.cash?"\u221E":Wn(i.save.cash)} Cr</b><span class="star">\u2605 ${this.stars()}</span></div></div><h2 class="disp h1">${n?t.p==1?tt("win"):tt("pos")+" "+t.p:t.nb?tt("newbest"):tt("done")}${t.stars?` <span class="star">${"\u2605".repeat(t.stars)}</span>`:""}</h2><div class="scroll"><div class="grp"><div style="flex:2;min-width:300px">${n?`<table>${t.rows.map((o,l)=>`<tr class="${o.me?"me":""}"><td class="num">${l+1}</td><td>${Gc(o.n)}</td><td class="dim">${o.c}</td><td class="num">${l?"+"+(o.t-t.rows[0].t).toFixed(2):s.ft(o.t)}</td></tr>`).join("")}</table>`:`<p class="disp num" style="font-size:52px">${s.ft(t.time)}</p>`}</div><div style="flex:1;min-width:210px"><p>${tt("earned")}</p><p class="disp num" style="font-size:44px">${Wn(t.cash)} Cr</p>${t.cb?`<p class="dim">${tt("clean")}: +${Wn(t.cb)}</p>`:""}${t.best?`<p style="margin-top:10px">${tt("best")}: <b class="num">${s.ft(t.best)}</b></p>`:""}</div></div></div><div class="foot"><div class="row"><button class="gho" data-a="v">\u25B6 ${Pe("replay")}</button><button class="gho" data-a="s">${tt("restart")}</button></div><div class="row">${a?`<button class="gho" data-a="n">${Pe("next")}</button>`:""}<button class="cta" data-a="q">${tt("cont")}</button></div></div>`,e.onclick=o=>{let l=o.target.closest("[data-a]")?.dataset.a;l=="v"&&i.replay(),l=="s"&&i.restart(),l=="q"&&i.toMenu(),l=="n"&&i.start({...r,ev:r.i,mode:"race",opp:i.o.opp})}}r_rp(){let t=Rt("#rp"),e=this.g;t.style.cssText="background:none;flex-direction:column;justify-content:space-between;pointer-events:none",t.innerHTML=`<div class="row" style="justify-content:space-between;pointer-events:auto"><button class="gho" data-a="x">\u2039 ${tt("back")}</button><div class="row"><button class="gho" data-a="f"></button><button class="gho" data-a="rec"></button></div></div><div style="pointer-events:auto"><div class="seg scroll" data-cams style="flex-wrap:nowrap;margin-bottom:10px;flex:none">${Uh.map((n,r)=>`<button data-i="${r}" style="background:rgba(10,11,13,.55);white-space:nowrap">${Pe(n)}</button>`).join("")}</div><div class="row" style="flex-wrap:nowrap"><button class="gho" data-a="p" style="width:58px">\u275A\u275A</button><input type="range" min="0" max="1000" value="0" style="flex:1;width:auto" aria-label="Replay"><span class="num" data-t></span><button class="gho num" data-a="sp">1\xD7</button></div></div>`;let i=()=>e.rp;t.onclick=n=>{let r=n.target.closest("button");if(!r)return;r.dataset.i&&(i().cam=+r.dataset.i,i().cut=0,e.rpCut=1);let a=r.dataset.a;if(a=="x")return e.endReplay();a=="p"&&(i().play=!i().play),a=="sp"&&(i().sp={1:.5,.5:.25,.25:2,2:1}[i().sp]),a=="f"&&(i().foc=(i().foc+1)%e.cars.length,e.rpCut=1),a=="rec"&&(e.vid?e.stopVideo():e.startVideo()),this.rpSync()},Rt("input",t).oninput=n=>{i().t=n.target.value/1e3*(e.rec.length-2)*.05,e.rpCut=1}}rpSync(){let t=Rt("#rp"),e=this.g,i=e.rp;if(!i||!t.innerHTML)return;let n=r=>Rt(`[data-a="${r}"]`,t);t.querySelectorAll("[data-i]").forEach(r=>{let a=+r.dataset.i==i.cam;r.classList.toggle("on",a),r.style.background=a?"":"rgba(10,11,13,.55)"}),n("p").textContent=i.play?"\u275A\u275A":"\u25B6",n("sp").textContent=i.sp+"\xD7",n("f").textContent=Pe("car")+": "+e.cars[i.foc].name,n("rec").textContent=e.vid?"\u25A0 "+Pe("stop"):"\u25CF "+Pe("rec"),n("rec").style.background=e.vid?"#c81e0c":""}rpTime(t,e){let i=Rt("#rp");if((this.rc=(this.rc||0)+1)%6)return;let n=Rt("input",i);n&&document.activeElement!=n&&(n.value=t/e*1e3);let r=Rt("[data-t]",i);r&&(r.textContent=s.ft(t))}video(t){let e=URL.createObjectURL(t),i=Rt("#vid");i||(i=document.createElement("div"),i.id="vid",i.style.cssText="position:absolute;inset:0;z-index:32;background:rgba(7,8,10,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px",this.root.append(i)),i.innerHTML=`<h2 class="disp" style="font-size:28px">${Pe("vready")}</h2><video src="${e}" controls playsinline style="max-width:80vw;max-height:58vh;background:#000"></video><div class="row"><button class="cta">${Pe("save")}</button><button class="gho">${tt("back")}</button></div>`;let[n,r]=i.querySelectorAll("button");n.onclick=async()=>{try{let o=window.claude?.use&&await Promise.race([claude.use("downloads"),new Promise(l=>setTimeout(l,4e3))]);if(o)return await o.save({filename:t.name,data:t})}catch{return}try{if(navigator.canShare?.({files:[t]}))return await navigator.share({files:[t]})}catch(o){if(o.name=="AbortError")return}let a=document.createElement("a");a.href=e,a.download=t.name,a.click()},r.onclick=()=>{i.remove(),URL.revokeObjectURL(e)}}};var ri=(s,t,e)=>s<t?t:s>e?e:s,Mn=(s,t,e)=>s+(t-s)*e,me=(s=0,t=0,e=0)=>new F(s,t,e),Hc=s=>s*s*(3-2*s),Nh=["monaco","nyc","tokyo","furka","bigsur"],vf=["morning","noon","golden","dusk","night","rain"],Vc=[["bigsur","golden",1,1800,0,.45],["monaco","noon",1,2200,0,.5],["furka","morning",1,2600,2,.55],["nyc","night",2,3400,4,.6],["tokyo","dusk",2,3800,6,.64],["monaco","golden",2,4600,9,.7],["bigsur","noon",1,5200,11,.75],["furka","rain",1,6200,14,.8],["tokyo","night",3,7800,17,.86],["nyc","rain",2,8800,20,.9],["furka","golden",1,10500,23,.95],["monaco","night",3,16e3,27,1]].map(([s,t,e,i,n,r],a)=>({i:a,w:s,tod:t,laps:e,cash:i,need:n,sk:r})),xf=["Mara Voss","Kenji Arata","Luca Ferri","Noor Haddad","Erik Lindh","Sofia Reyes","Tom Brandt","Ayla Demir","Jules Moreau","Priya Nair"],tx=[25,18,15,12,10,8,6,4],_f="meridian1",Xn=["chase","far","hood","cockpit","side","drone","wheel"],Uh=["director","tv","drone","side","orbit","heli","wheel","cockpit","chase","front"],oa=class oa{constructor(){this.save={name:"",cash:6e3,own:{c0:{color:"#8a0f14",fin:"gloss",rim:null,up:{}}},car:"c0",stars:{},best:{},pts:{},opt:{lang:(navigator.language||"de").startsWith("en")?"en":"de",gfx:"gauto",music:.5,fx:.9,voice:1,manual:0,assist:1,diff:1,steer:"pad",agas:0,sens:1},codes:{},races:0};try{let t=JSON.parse(localStorage.getItem(_f));if(t){let e={...this.save.opt,...t.opt};Object.assign(this.save,t),this.save.opt=e}}catch{}zc(this.save.opt.lang),this.in=new Oc,this.snd=new Uc;for(let t of["music","fx","voice"])this.snd.vol[t]=this.save.opt[t];this.state="boot",this.cam=new Ge(60,1,.12,3e4),this.look=me(),this.shake=0,this.camMode=0,this.time=0,this.cars=[],this.mkGfx(),this.ui=new qn(this),en.cb=()=>this.ui.prog(en.d/Math.max(en.n,1)),addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.state=="race"&&this.pause(1),this.snd.c?.suspend(),this.snd.el?.pause()):(this.snd.c?.resume(),this.snd.on&&this.snd.el.play().catch(()=>{}))}),this.last=performance.now(),requestAnimationFrame(t=>this.frame(t)),this.boot().catch(t=>{console.error(t),this.ui.toast("Laden fehlgeschlagen. Bitte Seite neu laden.")})}persist(){try{localStorage.setItem(_f,JSON.stringify(this.save))}catch{}}get tier(){let t=this.save.opt.gfx;if(t!="gauto")return t;let e=this.in?.touch??matchMedia("(pointer:coarse)").matches,i=0;try{i=sessionStorage.mLow}catch{}return i?"low":e?"mid":"high"}mkGfx(){this.gfx=new wc(document.getElementById("c"),this.tier),lf(this.tier=="low"?2:this.tier=="mid"?4:8),this.gfx.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault();try{sessionStorage.mLow="1"}catch{}setTimeout(()=>location.reload(),300)}),this.setCube()}setCube(){let t=this.gfx.q.cube;if(this.cube?.renderTarget?.dispose(),!t){this.cube=null,rn.cubeK.value=0;return}let e=new ys(t,{type:Ue,generateMipmaps:!0,minFilter:Mi});this.cube=new Nn(.6,900,e),this.cube.coordinateSystem=this.gfx.r.coordinateSystem,this.cube.updateCoordinateSystem(),this.cf=0,rn.cube.value=e.texture}resize(){clearTimeout(this.rz),this.rz=setTimeout(()=>{this.gfx.resize(),this.gfx.cut=!0,this.ui.orient()},60),this.gfx.resize()}setTier(){let t=this.gfx,e=this.tier;e!=t.tier&&(t.tier=e,t.q={...Th[e]},t.scale=1,t.mats(),t.resize(),this.setCube())}async boot(){await this.garage(this.save.car,!0),this.ui.ready()}spec(t=this.save.car,e=this.save.own[t]?.up){return yn(mi.find(i=>i.id==t),e)}mkGarage(){let t=new ji,e=this.gfx.r,i=new pe({color:855568,roughness:.55}),n=new ji;n.background=new Ft(.012,.013,.016);let r=(m,v,p,g,x,M,_=[1,1,1])=>{let A=new Nt(new Je(m,v),new Xe({color:new Ft(..._).multiplyScalar(M),side:Ce}));return A.position.set(p,g,x),A.lookAt(0,.6,0),A},a=[[7,1.1,0,5,0,9],[1,7,-3.4,4.6,0,3],[1,7,3.4,4.6,0,3],[9,.28,0,1.6,8,7,[1,.55,.32]],[9,.28,0,1.6,-8,7,[.55,.72,1]],[.5,4,8,2.4,3,4],[.5,4,-8,2.4,3,4],[.5,4,8,2.4,-4,3],[.5,4,-8,2.4,-4,3]];a.forEach(m=>n.add(r(...m)));let o=new Nt(new Je(40,40),new Xe({color:526602}));o.rotation.x=-Math.PI/2,n.add(o);let l=new Vn(e);t.environment=l.fromScene(n,.012).texture,l.dispose(),t.environmentIntensity=1.05,t.background=new Ft(.006,.0065,.008);let c=new Nt(new Ji(19,64),new pe({color:1710878,roughness:.34,metalness:.1}));c.material.onBeforeCompile=m=>{m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.2)))*4375.5);} float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} `).replace("#include <map_fragment>","float m=n(vW.xz*1.3)*.5+n(vW.xz*4.7)*.3+n(vW.xz*17.)*.2; diffuseColor.rgb*=.6+.8*m; vec2 g=abs(fract(vW.xz/3.2)-.5); float jt=smoothstep(.494,.498,max(g.x,g.y)); diffuseColor.rgb*=1.-.7*jt; diffuseColor.rgb*=mix(.35,1.,smoothstep(17.,4.,length(vW.xz)));").replace("#include <roughnessmap_fragment>","float roughnessFactor=.24+.3*m;").replace("#include <dithering_fragment>","gl_FragColor.a=.30+.45*m;")},c.rotation.x=-Math.PI/2,c.receiveShadow=!0,t.add(c),a.slice(3).forEach(m=>{let v=r(...m);v.material.color.multiplyScalar(.4),t.add(v)});let h=r(7,1.1,0,5,0,5);t.add(h);let u=new Nt(new Ri(19,19,13,64,1,!0),new Re({side:Ve,vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; void main(){ float h=(p.y+6.5)/13.; float a=atan(p.x,p.z); vec3 c=mix(vec3(.16,.052,.022),vec3(.022,.05,.10),smoothstep(-.9,.9,sin(a+.6))); float g=exp(-h*3.6); float rib=.72+.28*smoothstep(.06,.14,abs(fract(a*7.64)-.5)); gl_FragColor=vec4(c*g*rib*1.5+vec3(.004),1.); }"}));u.position.y=6.4,t.add(u);let d=new us(16777215,190,18,.62,.8,1.6);d.position.set(2.5,6,3),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),d.shadow.bias=-5e-4,d.shadow.radius=5,t.add(d,d.target);let f=new us(16751472,90,18,.7,1,1.6);f.position.set(-6,3,-5),t.add(f,f.target),this.gar=t}async garage(t,e){this.gar||this.mkGarage(),this.gid=t;let i=await Dh(t);if(this.gid!=t)return;let n=this.save.own[t]||{color:mi.find(a=>a.id==t).colors[0],fin:"gloss"};this.gcar&&(this.gar.remove(this.gcar.root),this.gcar.dispose()),this.gcar=new rn(i,{color:n.color,finish:n.fin,rimColor:n.rim}),this.gar.add(this.gcar.root),this.gcar.lights(1,0),this.gfx.cut=!0,this.gspin=0,(e||this.state!="race")&&(this.state="garage",this.gy??=.7,this.gd??=7),wi.amt.value=0,rn.cubeK.value=0;let r=this.gfx.fx;Object.assign(r,{exposure:1,wet:1,blur:0,bloom:.14,vig:.4,sat:1.05,fade:1})}garCam(t){this.gspin=Math.min(1,this.gspin+t*.8),this.drag||(this.gy+=t*.12);let e=this.gy+(1-Hc(this.gspin))*1.1,i=this.gfx.aspect<1,n=this.ui.cur=="garage"||this.ui.cur=="shop",r=n?Math.min(390,innerWidth*.44)/innerWidth:0,a=this.gd*(i?1.75:n?.72/(1-r):1)+(1-Hc(this.gspin))*2,o=.55+(this.gh??.55);this.cam.position.set(Math.sin(e)*a,o+.35,Math.cos(e)*a),this.cam.fov=34;let l=this.cam;l.lookAt(0,.55,0);let c=i?0:n?-r/2:.17;this.gsx=Mn(this.gsx??c,c,Math.min(1,t*4)),l.setViewOffset(1e3,1e3,-this.gsx*1e3,i?190:0,1e3,1e3)}async start(t){this.ui.fade(1,tt(t.w),tt(t.w+"_s")+" \xB7 "+tt(t.tod)),this.state="load",await new Promise(e=>setTimeout(e,450)),this.clear(),this.o=t,en.n=en.d=0;try{await this.build(t)}catch(e){return console.error(e),this.ui.fade(0),this.ui.toast(String(e.message||e)),this.toMenu()}this.ui.fade(0),this.intro()}async build(t){let e=this.gfx.q,i=this.save,n=this.spec(),r=t.mode=="race",a=this.world=new Dc(t.w,t.tod,e),o=r?t.opp:0,l=C=>Math.sin((t.ev??i.races)*91.7+C*37.3)*43758.5%1,c=mi.map(C=>({c:C,d:Math.abs(yn(C).pi-n.pi)})).sort((C,L)=>C.d-L.d).slice(0,4).map(C=>C.c),h=[];for(let C=0;C<o;C++)h.push(c[(C+(t.ev??0))%c.length]);let u=[...new Set([i.car,...h.map(C=>C.id)])],[d,...f]=await Promise.all([a.load(this.gfx.r),...u.map(C=>Dh(C))]),m=Object.fromEntries(f.map(C=>[C.id,C])),v=this.track=a.track,p=this.gfx.fx,g=a.C;Object.assign(p,{exposure:g.exp,wet:g.wet,blur:1,bloom:t.tod=="night"?.16:.11,vig:.3,sat:t.tod=="golden"?1.12:1.06,fade:1}),this.cam.clearViewOffset(),wi.amt.value=g.lamp,this.goal=v.loop?t.laps*v.L:v.L-120;let x=C=>[v.loop?v.L-6-8*C:64-8*C,(C%2?-1:1)*v.hw*.42],M=r?o:0,_=i.opt.diff,A=0,y=(C,L,P,D,U,z)=>{let B=new Fc(C,L.meta,v);B.wet=g.wet*.85,B.place(...x(D)),B.locked=!0;let X=new rn(L,{...P,lod:z?0:e.lod});if(a.scene.add(X.root),g.lamp>1)for(let K of[X.mat,X.wmat])K.envMap=a.scene.environment,K.envMapRotation.copy(a.scene.environmentRotation),K.envMapIntensity=g.env*(t.tod=="night"?3.6:1.5),K.needsUpdate=!0;let G={v:B,vis:X,name:U,me:z,prog:v.loop?B.p.s-v.L:B.p.s,ls:B.p.s,lap:0,lt:0,zc:-L.meta.wheels.f.y-B.a,wa:[0,0,0,0],s:{},geo:L.meta};return this.cars.push(G),G},b=i.own[i.car],S=this.me=y(n,m[i.car],{color:b.color,finish:b.fin,rimColor:b.rim,player:!0},M,i.name||tt("you"),!0);i.codes.grip&&(S.v.sp.mu*=1.25),S.v.auto=!i.opt.manual,S.v.assist=i.opt.assist?1:0,S.ai=new lr(S.v,.8,3);let E=ri((t.sk??.7)+[-.22,0,.16][_],.2,1.12);if(h.forEach((C,L)=>{let P=yn(C),D=ri(n.pi/P.pi,.72,1.45);P.kw*=Math.pow(D,1.5),P.tq*=Math.pow(D,1.3),P.mu*=Math.pow(D,.35),P.shift=.15;let U=xf[(L+(t.ev??i.races)*3)%xf.length],z=C.colors.filter(X=>X!=b.color),B=y(P,m[C.id],{color:z[(L*2+1+(t.ev??0))%z.length],finish:L%3?"gloss":"metallic"},L,U);B.drv=new lr(B.v,E+((o-L)/o-.5)*.12,L+1)}),this.fx=new kc(a,e,e.lod?300:460),g.head){let C=this.head=new us(16773596,t.tod=="golden"?160:620,110,.52,.75,1.5);a.scene.add(C,C.target),g.lamp>.3&&e.lod==0&&(this.bl=new ds(16717832,0,9,2),a.scene.add(this.bl))}this.cock=new Bc(S.vis,/vint/i.test(S.v.sp.cls),b.color,e.lod==0),this.cock.g.visible=!1,S.vis.body.add(this.cock.g),t.mode=="train"&&this.lineMesh(),this.cube&&g.head|1&&(rn.cubeK.value=0),this.rec=[],this.recT=0,this.T=0,this.fin=[],this.clean=!0,this.newBest=!1,this.bestKey=t.w,this.lapStart=0,this.done=!1;for(let C of this.cars)this.live(C),this.apply(C,C.s,0);let w=i.opt.lang;if(this.snd.c){this.snd.voicePre(w,t.w),this.snd.bed(t.w,g.wet);for(let C of this.cars)this.snd.engine(C.v.sp,C.me).then(L=>{this.cars.includes(C)?C.snd=L:L?.stop()})}this.cam.position.copy(S.vis.root.position).add(me(0,3,-8)),this.cam.lookAt(S.vis.root.position),this.world.update(0,this.cam);try{await this.gfx.r.compileAsync(a.scene,this.cam)}catch{}this.gfx.cut=!0}lineMesh(){let t=this.track,e=new lr(this.me.v,1,0).pr;this.lineV=e;let i=[],n=[],r=[],a=t.loop?t.n+1:t.n;for(let c=0;c<a;c++){let h=t.w(c);for(let u of[-.22,.22]){let d=t.off[h]+u;i.push(t.X[h]-t.TZ[h]*d,t.Y[h]+.055,t.Z[h]+t.TX[h]*d),n.push(e[h],c*t.ds)}if(c){let u=c*2;r.push(u-2,u-1,u,u-1,u+1,u)}}let o=new oe;o.setAttribute("position",new Yt(i,3)),o.setAttribute("a",new Yt(n,2)),o.setIndex(r),this.lu={v:{value:0},k:{value:this.world.tod=="night"?.35:1}};let l=new Nt(o,new Re({side:Ce,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:this.lu,blending:Gi,blendSrc:jr,blendDst:On,blendSrcAlpha:yi,blendDstAlpha:ii,vertexShader:"attribute vec2 a; varying vec2 q; varying float z; void main(){ q=a; vec4 m=viewMatrix*vec4(position,1.); z=-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:"varying vec2 q; varying float z; uniform float v,k; void main(){ float r=v/max(q.x,1.); vec3 c=mix(vec3(.05,.9,.35),vec3(1.,.75,.05),smoothstep(.92,1.02,r)); c=mix(c,vec3(1.,.06,.03),smoothstep(1.04,1.18,r)); float s=fract(q.y/3.); float a=step(s,.72)*.8*smoothstep(190.,90.,z)*smoothstep(3.,8.,z); gl_FragColor=vec4(c*2.2*k,a); }"}));l.frustumCulled=!1,l.renderOrder=2,this.world.scene.add(l)}clear(){for(let t of this.cars)t.snd?.stop(),t.vis.dispose();this.cars=[],this.snd.unbed(),this.stopVideo(),this.world&&(this.world.dispose(),this.world=null,of("i:world")),this.head=this.bl=this.lu=this.fx=this.cock=null}intro(){this.state="intro",this.it=0,this.ot=0,this.cn=-1,this.view=null,this.tv=null,this.back=!1;let t=this.me,e=this.o;this.ui.show(null),this.ui.title(tt(e.w),tt(e.w+"_s")+" \xB7 "+tt(e.tod)),this.snd.voice(this.save.opt.lang+"_"+e.w),!this.snd.on&&this.save.opt.music>0&&this.snd.music(Math.floor(Math.random()*pf.length)),this.snd.play("start",{g:.8,at:3.6}),this.gfx.cut=!0}skip(){this.state=="intro"&&this.it<9.6?(this.it=9.6,this.gfx.cut=!0):this.state=="replay"&&this.endReplay()}introCam(t){this.it+=t;let e=this.me.s,i=this.track,n=this.it,r=this.cam,a=me(Math.sin(e.h),0,Math.cos(e.h)),o=me(a.z,0,-a.x),l=me(e.x,e.y,e.z);if(n<3.4){let c=Hc(n/3.4),h=(i.loop?0:70)+Mn(150,22,c),u=i.at(h,Mn(-3,2,c));r.position.set(u.x,u.y+Mn(34,4.4,c),u.z),r.fov=52,r.up.set(0,1,0),r.lookAt(l.x,l.y+Mn(6,1,c),l.z),this.ot=0}else if(n<9.6){let c=(n-3.4)/6.2,h=Mn(.35,Math.PI+.02,Hc(c))*1,u=this.me.geo.L*Mn(.98,1.25,Math.abs(c-.4)),d=Mn(.45,1.55,c*c),f=me().addScaledVector(a,Math.cos(h)*u).addScaledVector(o,Math.sin(h)*Math.min(u*.82,i.hw*.4+2.6));this.ot!=1&&(this.ot=1,this.gfx.cut=!0),r.fov=Mn(38,50,c),r.position.copy(l).add(f),r.position.y+=d,r.lookAt(l.x,l.y+.62,l.z)}else{this.ot!=2&&(this.ot=2,this.chaseInit(),this.ui.title(),this.ui.hud(1)),this.camera(t,this.me.s,Xn[this.camMode]),this.hud();let c=Math.floor(n-10);if(c!=this.cn&&c>=0&&c<4&&(this.cn=c,this.ui.count(c<3?3-c:"GO"),this.snd.count(this.save.opt.lang,c),this.world.startLights(c<3?[2,4,5][c]:0),c==3)){this.state="race",this.cn=-1;for(let h of this.cars)h.v.locked=!1,h.v.pg=void 0}}}chaseInit(){let t=this.me.s;this.cp=null,this.gfx.cut=!0}pause(t){if(t&&this.state=="race"){this.state="pause",this.ui.show("pm"),this.ui.hud(0);for(let e of this.cars)e.snd?.set(800,0,0);this.snd.tick(0,0,0,0)}else!t&&this.state=="pause"&&(this.gfx.cut=!0,this.state="race",this.ui.show(null),this.ui.hud(1),this.last=performance.now())}finish(t){if(t.ft||(t.ft=this.T,this.fin.push(t),!t.me))return;let e=this.o;this.done=!0;let i=this.fin.length,n=this.save,r=n.opt.lang;t.v.auto=!0,t.v.assist=1,this.ft=0;let a=this.res={p:i,time:this.T,cash:0,best:t.bl,mode:e.mode},o=e.w+(this.track.loop,""),l=this.track.loop?t.bl:this.T;l&&(!n.best[o]||l<n.best[o])&&(n.best[o]=l,this.newBest=!0),a.nb=this.newBest;let c=e.cash||1100+700*e.laps+(this.track.L>6e3?700:0);if(e.mode=="race"){if(a.cash=Math.round(c*([1,.72,.56,.42,.34,.28,.22,.18][i-1]||.15)*[.8,1,1.3][n.opt.diff]/10)*10,this.clean&&(a.cash+=a.cb=Math.round(c*.12/10)*10),n.races++,e.ev!=null){let h=i==1?3:i==2?2:i==3?1:0;a.stars=h,n.stars[e.ev]=Math.max(n.stars[e.ev]||0,h),this.order().forEach((u,d)=>n.pts[u.me?"*":u.name]=(n.pts[u.me?"*":u.name]||0)+(tx[d]||0))}}else a.cash=this.newBest?900:350;n.cash+=a.cash,this.persist(),this.snd.voice(r+"_"+(e.mode!="race"?this.newBest?5:4:i==1?2:i<=3?3:4)),this.ui.msg(i==1&&e.mode=="race"?tt("win"):i<=3&&e.mode=="race"?tt("podium"):tt("done"),3),this.snd.play("crowd",{g:.8})}order(){return[...this.cars].sort((t,e)=>t.ft&&e.ft?t.ft-e.ft:t.ft?-1:e.ft?1:e.prog-t.prog)}results(){this.state="result";for(let e of this.cars)e.snd?.set(800,0,0);this.snd.tick(0,0,0,.25);let t=this.order();this.res.rows=t.map(e=>({n:e.name,c:e.v.sp.name,me:e.me,t:e.ft||this.T+(this.goal-e.prog)/Math.max(18,this.goal/this.T)})).sort((e,i)=>e.t-i.t),this.ui.hud(0),this.ui.results(this.res)}toMenu(){this.clear(),this.snd.tick(0,0,0,0),this.state="garage",this.cam.up.set(0,1,0),this.cam.clearViewOffset(),this.garage(this.save.car),this.ui.hud(0),this.ui.title(),this.ui.show("menu")}restart(){this.ui.show(null),this.ui.hud(0),this.start(this.o)}live(t){let e=t.v,i=t.s,n=Math.sin(e.h),r=Math.cos(e.h);return i.x=e.x-n*t.zc,i.z=e.z-r*t.zc,i.y=e.y,i.h=e.h,i.st=e.steer,i.p=e.pitch,i.r=e.roll,i.hv=e.heave,i.gp=e.air?(i.gp||0)*.98:-Math.atan((e.p.g||0)*(n*e.p.tx+r*e.p.tz)),i.br=e.brk,i.th=e.thr,i.rp=e.rpm,i.sp=e.speed,i.sl=Math.max(e.sk[2],e.sk[3]),i.sf=Math.max(e.sk[0],e.sk[1]),i.vx=e.vx,i.vz=e.vz,i.ge=e.gear,i.bo=e.boost,i.ro=Math.min(1,Math.abs(e.w[2]*e.Rr)/Math.max(e.speed,1))||1,i.w2=e.w[2],i}apply(t,e,i){let n=t.vis.root;n.position.set(e.x,e.y,e.z),n.rotation.set(e.gp,e.h,0,"YXZ");let r=t.vis.body;r.position.y=e.hv,r.rotation.set(e.p,0,e.r);let a=t.me&&this.view=="cockpit"&&this.cock?.g.visible;t.vis.wheels.forEach((h,u)=>{h.st.visible=!a;let d=u>1?e.w2:e.sp/h.r*(e.br>.95&&e.sf>1?.2:1),f=Math.abs(d)>26?Math.sign(d)*(26+(Math.abs(d)-26)*.13):d;t.wa[u]=(t.wa[u]+f*i)%6.28318,h.sp.rotation.x=t.wa[u],h.front&&(h.st.rotation.y=e.st),h.st.position.y=h.y0+ri(e.hv*-.25,-.02,.03)+(h.s>0?1:-1)*0});let o=this.world.C.head;t.vis.lights(o,e.br>.06?.35+.65*e.br:0);let l=t.vis.discMat.color,c=t.heat=ri((t.heat||0)+i*(e.br>.3&&e.sp>25?e.br*e.sp*.012:-.35),0,1);l.setRGB(.02+c*c*5,.018+c*c*.9,.018+c*c*.1)}effects(t,e,i,n){let r=this.fx,a=this.world.C.wet,o=Math.sin(i.h),l=Math.cos(i.h),c=t.geo.wheels,h=t.geo.W;for(let[M,_,A]of[[0,-c.r.y,i.sl],[1,-c.f.y,i.sf]])for(let y of[-1,1]){let b=i.x+o*_+l*y*(c.r.xi+.1),S=i.z+l*_-o*y*(c.r.xi+.1),E=ri(A/6,0,1);a<.5?(E>.12&&Math.random()<E*n*55&&r.smoke(b,i.y,S,E,i.vx,i.vz),r.skid(e*4+M*2+(y>0?1:0),b,i.y,S,.12,l,-o,E)):i.sp>9&&M==0&&Math.random()<Math.min(1,i.sp/45)*n*48*a&&r.spray(b-o*.5,i.y,S-l*.5,Math.min(1,i.sp/50),i.vx,i.vz)}let u=this.cam.position,d=u.x-i.x,f=u.z-i.z,m=Math.hypot(d,f)+.1,v=(d*o+f*l)/m,p=this.world.C.head,g=t.me&&(this.view=="cockpit"||this.view=="hood"),x=this.world.C.lamp>.3?1:.28;for(let M=0;M<4;M++){let _=M<2,A=M%2?1:-1,y=(_?1:-1)*t.geo.L*.47,b=A*h*.36,S=i.y+t.geo.H*(_?.47:.58),E=_?Math.pow(Math.max(v,0),2.5)*p*x:Math.max(-v,0)*(p*.1+(i.br>.06?.6:0))*(p?1:.55);(g||m>420)&&(E=0);let w=i.x+o*y+l*b,C=i.z+l*y-o*b;_?r.flare(e*4+M,w,S,C,3.4*E,3.2*E,2.8*E,1.3):r.flare(e*4+M,w,S,C,4.2*E,.16*E,.08*E,.95)}}record(t){if(this.recT+=t,this.recT<.05||(this.recT-=.05,this.rec.length>20*420))return;let e=oa.F,i=this.cars.length,n=new Float32Array(i*e.length);this.cars.forEach((r,a)=>e.forEach((o,l)=>n[a*e.length+l]=r.s[o])),this.rec.push(n)}replay(){this.rec?.length&&(this.wasRes=this.state,this.state="replay",this.rp={t:0,sp:1,play:!0,cam:0,foc:0,cut:0,sub:"tv"},this.ui.show("rp"),this.ui.hud(0),this.ui.msg("",0),this.gfx.cut=!0,this.ui.rpSync())}endReplay(){this.stopVideo(),this.cock.g.visible=!1,this.me.vis.bodyMesh.visible=!0,document.body.classList.remove("incar");for(let t of this.cars)t.snd?.set(800,0,0);this.snd.tick(0,0,0,.2),this.state="result",this.ui.results(this.res)}replayTick(t){let e=this.rp,i=this.rec.length,n=oa.F,r=e.play?t*e.sp:0;e.t+=r;let a=(i-2)*.05;e.t>=a&&(e.t=0,this.gfx.cut=!0,this.vid&&this.stopVideo());let o=Math.min(i-2,Math.floor(e.t/.05)),l=ri(e.t/.05-o,0,1),c=this.rec[o],h=this.rec[o+1];this.cars.forEach((f,m)=>{let v=m*n.length;n.forEach((p,g)=>{let x=c[v+g],M=h[v+g];if(p=="h"){let _=M-x;_=Math.atan2(Math.sin(_),Math.cos(_)),f.s.h=x+_*l}else p=="ge"?f.s.ge=M:f.s[p]=x+(M-x)*l}),(f.s.x-c[v])**2>900&&(f.s.x=c[v]),this.apply(f,f.s,r),r&&this.effects(f,m,f.s,r)});let u=this.cars[e.foc],d=Uh[e.cam];if(d=="director"){if(e.cut-=t,e.cut<=0){let f=["tv","drone","side","tv","heli","wheel","tv","front","orbit"];e.di=((e.di??-1)+1)%f.length,e.sub=f[e.di],e.cut=4.2+e.di*7%5*.55,this.cp=null,this.gfx.cut=!0}d=e.sub}this.camera(t,u.s,d,u),this.audio(t,u),this.ui.rpTime(e.t,a),this.rpCut&&(this.gfx.cut=!0,this.rpCut=0)}startVideo(){try{let t=this.gfx.canvas,e=t.captureStream(30);if(this.snd.c){let a=this.snd.vd||=this.snd.c.createMediaStreamDestination();this.snd.out.connect(a),a.stream.getAudioTracks().forEach(o=>e.addTrack(o))}let i=["video/mp4;codecs=avc1,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm"].find(a=>MediaRecorder.isTypeSupported(a)),n=this.vid=new MediaRecorder(e,{mimeType:i,videoBitsPerSecond:12e6}),r=[];n.ondataavailable=a=>a.data.size&&r.push(a.data),n.onstop=()=>{let a=new Blob(r,{type:i.split(";")[0]});this.ui.video(new File([a],"meridian-replay."+(i.includes("mp4")?"mp4":"webm"),{type:a.type}))},n.start(1e3),this.ui.rpSync()}catch{this.vid=null,this.ui.toast(this.save.opt.lang=="en"?"Video recording is not supported by this browser.":"Dein Browser unterst\xFCtzt keine Videoaufnahme.")}}stopVideo(){if(this.vid){try{this.vid.stop()}catch{}this.vid=null,this.ui.rpSync?.()}}camera(t,e,i,n=this.me){let r=this.cam,a=this.track,o=Math.sin(e.h),l=Math.cos(e.h),c=me(e.x,e.y,e.z),h=me(o,-Math.sin(e.gp||0),l),u=me(l,0,-o),d=n.geo.L,f=n.geo.H,m=this.gfx.aspect<1;(i!=this.view||n!=this.vf)&&(this.view=i,this.vf=n,this.cp=null,this.gfx.cut=!0);let v=i=="cockpit"&&n.me;this.cock.g.visible=v,this.me.vis.bodyMesh.visible=!v,document.body.classList.toggle("incar",v),i=="cockpit"&&!n.me&&(i="hood");let p=e.sp,g,x,M=58,_=12,A=this.cp;if(this.vt=(this.vt||0)+t,r.up.set(0,1,0),i=="chase"||i=="far"){let E=(i=="far"?8.2:5.35)+Math.min(p*.012,.9),w=i=="far"?2.65:1.62,C=p>3?Math.atan2(e.vx,e.vz):e.h,L=Math.atan2(Math.sin(C-e.h),Math.cos(C-e.h));Math.abs(L)>1.4&&(L=0);let P=e.h+L*.5+(this.back?Math.PI:0);(this.ca===void 0||!A)&&(this.ca=P);let D=Math.atan2(Math.sin(P-this.ca),Math.cos(P-this.ca));this.ca+=D*Math.min(1,t*(this.back?40:6.5)),g=c.clone().add(me(-Math.sin(this.ca)*E,w+(e.gp||0)*E*.8,-Math.cos(this.ca)*E)),x=c.clone().add(me(Math.sin(this.ca)*5,.92-(e.gp||0)*4,Math.cos(this.ca)*5)),M=56+Math.min(p*.27,21),m&&(M+=14),_=60;let U=a.proj(g.x,g.z,-1,this._q||={}),z=a.hw+.5;if(Math.abs(U.d)>z&&Math.abs(U.d)<30){let B=Math.abs(U.d)-z,X=Math.sign(U.d);g.x+=U.tz*X*B,g.z-=U.tx*X*B}g.y=Math.max(g.y,U.y+.6)}else if(i=="hood")g=c.clone().addScaledVector(h,d*.12).add(me(0,f+.02+e.hv,0)),x=g.clone().addScaledVector(h,10).add(me(0,-.55,0)),M=66+Math.min(p*.2,14)+(m?12:0),_=1e3;else if(i=="cockpit"){let E=n.vis.body;n.vis.root.updateMatrixWorld(!0),g=this.cock.eye.clone().add(me(-e.r*.5,0,-e.p*.6));let w=this.cock.eye.clone().add(me(ri(e.st*1.2,-.5,.5)*3,-.72,6));E.localToWorld(g),E.localToWorld(w),x=w,M=(m?80:57)+Math.min(p*.08,5),_=1e3,this.cock.w.rotation.z=-e.st*5.2*-1,r.up.copy(me(0,1,0).applyQuaternion(E.getWorldQuaternion(new ci)))}else if(i=="side"){let E=a.proj(e.x,e.z,-1,{}).d;(!this.sd||Math.abs(E)>a.hw*.32)&&(this.sd=E>0?-1:1);let w=this.sd,C=Math.max(2.9,Math.min(5.8,a.hw+.2+w*-E));g=c.clone().addScaledVector(u,-C*w).addScaledVector(h,1.2+Math.sin(this.vt*.3)*1.4).add(me(0,1.15,0));let L=a.proj(g.x,g.z,-1,{}),P=a.hw+.35,D=Math.abs(L.d)-P;D>0&&(g.y+=Math.min(D,1)*.5,g.x+=L.tz*Math.sign(L.d)*D,g.z-=L.tx*Math.sign(L.d)*D),x=c.clone().addScaledVector(h,.5).add(me(0,.55,0)),M=m?76:52,_=14}else if(i=="drone"){let E=e.h+Math.PI+Math.sin(this.vt*.23)*.7;g=c.clone().add(me(Math.sin(E)*13,8.5+Math.sin(this.vt*.31)*2,Math.cos(E)*13)),x=c.clone().addScaledVector(h,5),M=m?74:55,_=3.2}else if(i=="heli"){let E=this.vt*.16;g=c.clone().add(me(Math.sin(E)*26,30,Math.cos(E)*26)),x=c.clone().addScaledVector(h,8),M=m?60:38,_=3}else if(i=="orbit"){let E=this.vt*.5;g=c.clone().addScaledVector(h,Math.cos(E)*5.8).addScaledVector(u,Math.sin(E)*Math.min(5,a.hw)).add(me(0,1.1+.5*Math.sin(this.vt*.3),0)),x=c.clone().add(me(0,.6,0)),M=m?70:46,_=40}else if(i=="wheel")g=c.clone().addScaledVector(h,-d*.43).addScaledVector(u,n.geo.W*.5+.62).add(me(0,.55,0)),x=c.clone().addScaledVector(h,d*.9).addScaledVector(u,n.geo.W*.35).add(me(0,.45,0)),M=m?82:66,_=1e3;else if(i=="front")g=c.clone().addScaledVector(h,d*.5+4.4).add(me(0,.85,0)),x=c.clone().add(me(0,.7,0)),M=m?72:48,_=40;else{let E=a.proj(e.x,e.z,-1,{}),w=(P,D,U,z)=>{let X=a.loop?a.L:0,G=z-U;X&&(G=(G+X*1.5)%X-X/2);for(let K=1;K<8;K++){let rt=a.at(U+G*K/8,0,{}),lt=1e9,st=e.x,H=e.z,it=P-st,ht=D-H,Et=ri(((rt.x-st)*it+(rt.z-H)*ht)/(it*it+ht*ht+1),0,1);if(lt=Math.hypot(rt.x-st-it*Et,rt.z-H-ht*Et),lt>a.hw+2.2)return!1}return!0},C=this.tv&&c.distanceTo(this.tv.p);if(!this.tv||!A||this.tv.w!=this.world||C>85||C>12&&!w(this.tv.p.x,this.tv.p.z,E.s,this.tv.s)){let P;for(let D=66;D>12&&!P;D-=9){let U=E.s+D,z=a.w(Math.floor(U/a.ds)),B=this.tvs=-(this.tvs||1),X=a.at(U,B*(a.hw+.15),{});(w(X.x,X.z,E.s,U)||D<24)&&(P={p:me(X.x,X.y+2.1+z%4*.55,X.z),s:U,w:this.world})}this.tv=P,this.cp=null,this.gfx.cut=!0}g=this.tv.p.clone(),x=c.clone().add(me(0,.6,0));let L=g.distanceTo(c);M=ri(2*Math.atan(3.6/L)*57.3,9,58)*(m?1.5:1),_=1e3}if(!this.cp)this.cp=g.clone(),this.look.copy(x),this.cv=me();else{let E=1-Math.exp(-t*_);if(_<100&&i!="chase"&&i!="far"){let w=me(e.vx,0,e.vz).multiplyScalar(t*(this.state=="replay"?this.rp.play?this.rp.sp:0:1));this.cp.add(w),this.look.add(w)}this.cp.lerp(g,E),this.look.lerp(x,1-Math.exp(-t*Math.max(_,9)))}i=="tv"&&this.look.lerp(x,.5),r.position.copy(this.cp);let y=i=="cockpit"||i=="hood"?.35:1,b=(this.shake+Math.max(0,p-45)*45e-5)*y;if(this.shake*=Math.exp(-t*6),i!="tv"&&i!="heli"){let E=this.time*31;r.position.x+=Math.sin(E)*b*.3,r.position.y+=Math.sin(E*1.31+2)*b*.3}this.world.hAt&&!["chase","far","hood","cockpit"].includes(i)&&(r.position.y=Math.max(r.position.y,this.world.hAt(r.position.x,r.position.z)+.5));let S=!["chase","far","cockpit","hood"].includes(i);for(let E of this.cars)E.vis.root.visible=E==n||!S||(E.s.x-r.position.x)**2+(E.s.z-r.position.z)**2>9.6;r.lookAt(this.look),r.fov+=(M-r.fov)*(A&&i!="tv"?Math.min(1,t*5):1)}audio(t,e){let i=this.cam,n=me(1,0,0).applyQuaternion(i.quaternion),r=0,a=this.view=="cockpit";for(let u of this.cars){let d=u.s,f=me(d.x-i.position.x,d.y-i.position.y,d.z-i.position.z),m=f.length(),v=1,p=(d.vx*f.x+d.vz*f.z)/(m||1)-(e.s.vx*f.x+e.s.vz*f.z)/(m||1)*(this.view=="tv"?0:1);v=1/(1+ri(p,-90,90)/343);let g=u==e&&this.view!="tv"?.55:.62*Math.min(1,7/Math.max(m,3))*(m>260?0:1);u.snd&&u.snd.set(d.rp,d.th,g,f.dot(n)/Math.max(m,6)*.8,v,d.bo,a?.55:m>60?.6:1),u==e&&(r=ri(Math.max(d.sl,d.sf)/6,0,1))}let o=this.view=="tv"?e.s.sp*.15:e.s.sp,l=this.track.loop?0:70,c=e.v.p.s??0,h=Math.min(Math.abs(c-l),this.track.loop?this.track.L-Math.abs(c-l):1e9);this.snd.tick(o,r,this.world.C.wet,this.world.city?ri(1-h/130,0,1):0)}sim(t){let e=this.save,i=this.me,n=i.v,r=this.in,a=r.update(t);for(let u of a)this.event(u);if(this.state!="race")return;if(this.done)i.ai.update(t,this.cars.map(u=>u.v),.7),this.ft+=t;else{let u=r.thr,d=r.brk;n.gear<0?([u,d]=[d,u],n.u>-.6&&r.thr>.4&&(n.gear=1,n.sh=.1)):n.auto&&r.brk>.5&&r.thr<.1&&n.speed<1.2&&!n.locked&&(n.gear=-1,n.sh=.05),n.thr=u,n.brk=d,n.st=-r.st,n.hb=r.hb,n.useNos=r.nos,e.codes.nitro&&(n.nos=1,n.sp.nitro||(n.sp.nitro=1))}let o=this.cars.map(u=>u.v);for(let u of this.cars)if(u.drv){let d=1;if(u.ft)d=.75;else{let f=u.prog-i.prog;d=1+ri(-f/900,-.05,.045)}u.drv.update(t,o,d),u.ft&&!this.track.loop&&this.track.L-u.v.p.s<80&&(u.v.thr=0,u.v.brk=1)}this.done&&!this.track.loop&&this.track.L-n.p.s<80&&(n.thr=0,n.brk=1);let l=4,c=t/l;for(let u=0;u<l;u++)for(let d of this.cars)d.v.step(c);if(!e.codes.ghost)for(let u=0;u<o.length;u++)for(let d=u+1;d<o.length;d++){let f=ff(o[u],o[d]);f&&f[0]>.8&&(!u||!d)&&this.bump(f[0],f[1],f[2])}this.T+=t;for(let u of this.cars){let d=u.v,f=this.track.L,m=d.p.s-u.ls;if(this.track.loop&&(m<-f/2&&(m+=f),m>f/2&&(m-=f)),u.prog+=m,u.ls=d.p.s,d.hit>.9&&(u.me&&this.bump(d.hit,d.hx,d.hz,1),d.hit=0),d.scr&&(u.me&&d.speed>8&&Math.random()<.5&&(this.fx.spark(d.sx,d.y,d.sz,d.vx,d.vz,2),this.shake=Math.max(this.shake,.035)),d.scr=0),d.land>2.5&&(u.me&&(this.shake=.25,this.snd.play("crash",{g:.25,r:.7})),d.land=0),this.track.loop){let v=Math.floor(u.prog/f);if(v>u.lap&&v>0){u.lap=v;let p=this.T-u.lt;if(u.lt=this.T,(!u.bl||p<u.bl)&&(u.bl=p),u.me&&!this.done){let g=this.save.best[this.bestKey];this.lastLap=p,this.o.mode!="race"&&(!g||p<g)?(this.save.best[this.bestKey]=p,this.newBest=!0,this.persist(),this.snd.voice(e.opt.lang+"_5"),this.ui.msg(tt("newbest")+" "+qn.ft(p),2.6)):v==this.o.laps-1&&this.o.mode=="race"&&this.o.laps>1?(this.snd.voice(e.opt.lang+"_1"),this.ui.msg(tt("final"),2)):this.ui.msg(qn.ft(p),2)}}}u.prog>=this.goal&&this.o.mode!="free"&&this.o.mode!="train"?this.finish(u):u.me&&!this.track.loop&&u.prog>=this.goal&&!u.ft&&this.o.mode!="race"&&this.finish(u)}n.shifted&&(n.shifted>0?n.sp.turbo&&n.boost>.5?this.snd.play("bov",{g:.35,r:1.1}):n.rpm>n.sp.red*.8&&this.snd.play("pops",{g:.22,r:1.2,dur:.3}):this.snd.play("pops",{g:.28,r:.95+Math.random()*.2,dur:.5}),n.shifted=0),this.pt>.8&&n.thr<.2&&n.rpm>n.sp.red*.6&&Math.random()<.5&&this.snd.play(n.sp.turbo?"bov":"pops",{g:.3,r:.9+Math.random()*.3}),this.pt=n.thr;let h=n.vx*n.p.tx+n.vz*n.p.tz;this.ww=h<-4&&n.gear>0?(this.ww||0)+t:0,this.done&&this.ft>(this.o.mode=="race"?6.5:4)&&this.results()}bump(t,e,i,n){this.shake=Math.max(this.shake,Math.min(.5,t*.05)),this.snd.play("crash",{g:ri(t/14,.06,.9),r:.85+Math.random()*.4}),t>2&&this.fx.spark(e,this.me.v.y,i,this.me.v.vx,this.me.v.vz,Math.min(18,3+t*1.5)),t>3.5&&(this.clean=!1),t>2&&navigator.vibrate?.(Math.min(90,t*9))}event(t){let e=this.me?.v;if(t=="pause")return this.pause(this.state=="race");this.state=="race"&&(t=="cam"?(this.camMode=(this.camMode+1)%Xn.length,this.ui.camName(Xn[this.camMode])):t=="up"&&!e.auto?e.gear==-1?e.gear=1:e.shift(1):t=="down"&&!e.auto?e.gear==1&&e.speed<2?e.gear=-1:e.shift(-1):t=="reset"?e.place(e.p.s,ri(e.p.d,-this.track.hw+1.5,this.track.hw-1.5)):t=="radio"?this.snd.toggle():t=="next"&&this.snd.next(1))}frame(t){requestAnimationFrame(i=>this.frame(i));let e=Math.min(.25,(t-this.last)/1e3);this.last=t,this.gfx.q.min&&!document.hidden&&this.state!="load"&&this.state!="boot"&&this.gfx.adapt(e),this.tick(e)}tick(t){let e=Math.min(t,.05);this.time+=e;let i=this.state,n=this.gfx;if(i=="load"||i=="boot")return i=="boot",void 0;if(i=="garage"){if(this.garCam(e),this.gcar)for(let l of this.gcar.wheels)l.front&&(l.st.rotation.y=.32);n.render(this.gar,this.cam,this.time);return}if(!this.world)return;if(i=="intro"){for(let c of this.cars)c.v.thr=this.it>9.8?c.me?this.in.thr:.4+.4*Math.abs(Math.sin(this.time*4+c.zc*9)):0,c.v.step(1/240),c.v.step(1/240),this.live(c),this.apply(c,c.s,0);let l=this.in.update(e);for(let c of l)c=="cam"&&(this.camMode=(this.camMode+1)%Xn.length);this.introCam(e),this.cars.forEach((c,h)=>this.effects(c,h,c.s,0)),this.audio(e,this.me)}else if(i=="race"){let l=t;for(;l>1e-4&&this.state=="race";){let h=Math.min(l,.016666666666666666);this.sim(h),l-=h}if(!this.world)return;this.cars.forEach((h,u)=>{this.live(h),this.apply(h,h.s,e),this.effects(h,u,h.s,e)}),this.state=="race"&&this.record(e),this.back=!!this.in.k.KeyB;let c=this.done&&this.ft>1.6?"orbit":Xn[this.camMode];this.camera(e,this.me.s,c),this.audio(e,this.me),this.hud()}else i=="replay"?this.replayTick(e):i=="result"&&this.camera(e,this.me.s,"orbit");if(!this.world)return;let r=i=="replay"?this.cars[this.rp.foc]:this.me,a=r.s;if(this.head){let l=Math.sin(a.h),c=Math.cos(a.h),h=r.geo.L;this.head.position.set(a.x+l*h*.46,a.y+.72,a.z+c*h*.46),this.head.target.position.set(a.x+l*30,a.y-.9-Math.sin(a.gp||0)*30,a.z+c*30),this.bl&&(this.bl.position.set(a.x-l*h*.62,a.y+.7,a.z-c*h*.62),this.bl.intensity=2+a.br*26)}this.lu&&(this.lu.v.value=this.me.v.speed),this.cock.g.visible&&(this.ck=(this.ck||0)+e)>.05&&(this.ck=0,this.cluster(a)),this.world.update(i=="pause"?0:e,this.cam),i!="pause"&&this.fx.update(i=="replay"?this.rp.play?e*this.rp.sp:0:e,n.h/(2*Math.tan(this.cam.fov*Math.PI/360)),[a.vx||0,a.vz||0]),this.cock.g.visible&&this.cock.rt&&(this.mr=!this.mr)&&this.cock.mirror(this.gfx.r,this.world,this.me.vis),r.vis.root.updateMatrixWorld(!0),n.carInv.copy(r.vis.root.matrixWorld).invert();let o=this.view=="tv";n.fx.blur=i=="race"||i=="intro"||i=="replay"&&this.rp.play?Math.min(.6,.0085/Math.max(e,.004)):0,this.view=="cockpit"&&(n.fx.blur*=.6),this.cube&&(this.gfx.q.lod==0||(this.fr=!this.fr))&&this.cubeStep(r),n.render(this.world.scene,this.cam,this.time)}cubeStep(t){let e=this.gfx.r,i=this.world.scene,n=this.cube,r=t.s;this.cf%6==0&&(this.cpos=me(r.x,r.y+.95,r.z)),this.cpos||(this.cpos=me(r.x,r.y+.95,r.z)),n.position.copy(this.cpos),n.updateMatrixWorld(!0);let a=this.cars.map(u=>u.vis.root.visible);this.cars.forEach(u=>u.vis.root.visible=!1);let o=this.fx.pts.visible;this.fx.pts.visible=!1;let l=this.world.dome.position.clone();this.world.dome.position.copy(n.position),e.shadowMap.autoUpdate=!1;let c=this.cf%6,h=n.renderTarget;h.texture.generateMipmaps=c==5,e.autoClear=!0,e.setRenderTarget(h,c),e.render(i,n.children[c]),e.setRenderTarget(null),e.shadowMap.autoUpdate=!0,this.world.dome.position.copy(l),this.cars.forEach((u,d)=>u.vis.root.visible=a[d]),this.fx.pts.visible=o,this.cf++,this.cf==6&&(rn.cubeK.value=.85)}cluster(t){let e=this.me.v,i=this.order(),n=this.save.opt.lang=="en",r=this.state=="replay";this.cock.draw({rpm:t.rp,red:e.sp.red,kmh:t.sp*3.6,gear:e.locked?"N":t.ge<0?"R":Math.round(t.ge),thr:t.th,brk:t.br,boost:t.bo,turbo:e.sp.turbo,nos:e.sp.nitro?e.nos:-1,gx:-e.ay/9.81,gy:e.ax/9.81,pos:"P"+(i.indexOf(this.me)+1)+"/"+this.cars.length,lap:this.lapTxt(),time:qn.ft(r?this.rp.t:this.T),best:qn.ft(this.save.best[this.bestKey]),place:tt(this.o.w)+" \xB7 "+e.sp.name,l:n?["Position","Lap","Time","Best","Throttle","Brake","Oil"]:["Platz","Runde","Zeit","Bestzeit","Gas","Bremse","\xD6l"]})}lapTxt(){let t=this.track,e=this.o;if(!t.loop)return Math.round(ri((this.me.prog-70)/(this.goal-70),0,1)*100)+" %";let i=Math.max(1,Math.min(this.me.lap+1,e.mode=="race"||e.mode=="trial"?e.laps:999));return e.mode=="race"||e.mode=="trial"?i+"/"+e.laps:""+i}hud(){let t=this.me.v,e=this.order(),i=e.indexOf(this.me)+1,n=e[i-2],r=e[i],a=o=>o?Math.abs(o.prog-this.me.prog)/Math.max(t.speed,12):null;this.ui.hudSet({p:i,n:this.cars.length,lap:this.lapTxt(),T:this.T,lt:this.T-(this.me.lt||0),best:this.save.best[this.bestKey],kmh:t.speed*3.6,rpm:t.rpm/t.sp.red,gear:t.gear<0?"R":t.gear,nos:t.sp.nitro?t.nos:-1,ww:this.ww>1.2,ahead:n&&[n.name,a(n)],behind:r&&[r.name,a(r)]})}};dr(oa,"F",["x","y","z","h","st","p","r","hv","gp","br","th","rp","sp","sl","sf","vx","vz","ge","bo","w2"]);var kh=oa;try{window.game=new kh}catch(s){console.error(s),document.getElementById("ui").innerHTML='<p style="position:absolute;inset:0;display:grid;place-items:center;padding:30px;text-align:center;font-size:20px">Dein Browser kann die 3D-Grafik nicht starten. Bitte aktualisiere ihn oder \xF6ffne das Spiel in Safari oder Chrome.</p>'}export{Xn as CAMS,Vc as EVENTS,kh as Game,Uh as RCAMS,vf as TODS,Nh as WORLDS};
