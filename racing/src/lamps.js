// (The direction is lifted a little: rough asphalt throws grazing light back far better than a smooth matt surface would.)
// Two real headlamps out of one spot light (marked by decay 1.5): each lamp has its own low-beam pattern with a hot spot,
// a wide foreground, a sharp cut-off that rises towards the kerb, and faint lens streaks.
import * as T from 'three';
export const LAMP = 1.5;
export const lampU = { gap: { value: .7 } };
T.ShaderChunk.lights_pars_begin = T.ShaderChunk.lights_pars_begin.replace('vec3 lVector = spotLight.position - geometryPosition;', `vec3 lVector = spotLight.position - geometryPosition;
		if ( abs( spotLight.decay - 1.5 ) < .004 ) {
			vec3 F = - spotLight.direction, U0 = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ), R = normalize( cross( F, U0 ) ), U = cross( R, F );
			vec3 D = - lVector; float z = dot( D, F ), x = dot( D, R ), y = dot( D, U ), sum = 0., wx = 0.;
			light.color = vec3( 0. ); light.visible = false; light.direction = normalize( lVector );
			if ( z > .05 && z < spotLight.distance ) {
				for ( int k = 0; k < 2; k ++ ) {
					float s = k == 0 ? - 1. : 1., dx = x - s * .72, h = dx / z - s * .045, v = y / z;
					float kick = max( 0., min( h, .22 ) ) * .26, c = v - kick - .012;
					float cut = 1. - smoothstep( - .012, .016 + .03 / ( 1. + z * .1 ), c );
					float hot = exp( - h * h * 60. ) * exp( - pow( ( c + .035 ) * 15., 2. ) ) * 2.6;
					float mid = exp( - h * h * 8. ) * exp( - max( 0., - c ) * 5. ) * 1.25;
					float wide = exp( - h * h * 1.7 ) * exp( - max( 0., - c ) * 2.6 ) * .55;
					float ribs = 1. + .07 * sin( h * 95. + s ) + .05 * sin( h * 41. );
					float up = exp( - h * h * 16. ) * exp( - max( 0., c ) * 9. ) * .07;
					float d2 = dx * dx + y * y + z * z, a = ( ( hot + mid + wide ) * cut * ribs + up ) * getDistanceAttenuation( sqrt( d2 + 50. ), spotLight.distance, spotLight.decay ) * smoothstep( .05, .9, z );
					sum += a; wx += a * s;
				}
				if ( sum > 1e-6 ) { light.direction = normalize( normalize( lVector + R * .72 * wx / sum ) + U0 * .075 ); vec3 hc = spotLight.color * sum * 2.7; light.color = hc / ( 1. + max( hc.r, max( hc.g, hc.b ) ) * .10 ); light.visible = true; }
			}
			return;
		}`);
// film-like shoulder on strong direct light: surfaces close to the headlamps keep their colour instead of burning out to white
T.ShaderChunk.lights_fragment_end += `
{ vec3 kD=reflectedLight.directDiffuse; float kA=max(max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),.004),kE=max(kD.r,max(kD.g,kD.b))/kA,kX=max(kE-2.4,0.); reflectedLight.directDiffuse=kD*((min(kE,2.4)+kX/(1.+kX*.9))/max(kE,.001)); }
`;
// The same beam, reduced to one lobe, for the tree pictures (their own shader does not know the scene's lights).
export const headU = { uHp: { value: new T.Vector3() }, uHd: { value: new T.Vector3(0, 0, 1) }, uHc: { value: new T.Vector3() } };
export const HEADGL = `uniform vec3 uHp,uHd,uHc; vec3 headBeam(vec3 w){ if(uHc.x<.5) return vec3(0.); vec3 D=w-uHp; float z=dot(D,uHd); if(z<.6||z>110.) return vec3(0.); vec3 R=normalize(cross(uHd,vec3(0.,1.,0.))); float h=dot(D,R)/z,v=dot(D,cross(R,uHd))/z; float c=v-max(0.,min(h,.22))*.26,b=(exp(-h*h*45.)*1.5+exp(-h*h*7.)*1.2)*(1.-smoothstep(-.02,.05,c))+exp(-h*h*9.)*exp(-max(0.,c)*7.)*.16; float d2=dot(D,D),k=d2/(110.*110.); return uHc*b*1.7*pow(d2+50.,-.75)*(1.-k)*(1.-k); }`;
export function headSync(l) { if (!l) { headU.uHc.value.set(0, 0, 0); return; } const p = l.position, t = l.target.position; headU.uHp.value.copy(p); headU.uHd.value.subVectors(t, p).normalize(); headU.uHc.value.set(l.color.r, l.color.g, l.color.b).multiplyScalar(l.decay == LAMP ? l.intensity : 0); }
