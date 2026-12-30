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
					float hot = exp( - h * h * 85. ) * exp( - pow( ( c + .035 ) * 15., 2. ) ) * 2.6;
					float mid = exp( - h * h * 13. ) * exp( - max( 0., - c ) * 7. ) * .62;
					float wide = exp( - h * h * 2.6 ) * exp( - max( 0., - c ) * 4. ) * .12;
					float ribs = 1. + .07 * sin( h * 95. + s ) + .05 * sin( h * 41. );
					float up = exp( - h * h * 16. ) * exp( - max( 0., c ) * 9. ) * .07;
					float d2 = dx * dx + y * y + z * z, a = ( ( hot + mid + wide ) * cut * ribs + up ) * getDistanceAttenuation( sqrt( d2 + 50. ), spotLight.distance, spotLight.decay ) * smoothstep( .05, .9, z );
					sum += a; wx += a * s;
				}
				if ( sum > 1e-6 ) { light.direction = normalize( lVector + R * .72 * wx / sum ); light.color = spotLight.color * sum * 2.7; light.visible = true; }
			}
			return;
		}`);
// film-like shoulder on strong direct light: surfaces close to the headlamps keep their colour instead of burning out to white
T.ShaderChunk.lights_fragment_end += `
{ vec3 kD=reflectedLight.directDiffuse; float kA=max(max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),.004),kE=max(kD.r,max(kD.g,kD.b))/kA,kX=max(kE-2.4,0.); reflectedLight.directDiffuse=kD*((min(kE,2.4)+kX/(1.+kX*.9))/max(kE,.001)); }
`;
