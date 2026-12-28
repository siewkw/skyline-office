import{U as Nt,c as sa,N as Ft,S as la,C as je,M as $t,R as ca,e as Je,w as We,V as _t,l as oi,F as fa,a as _r,W as si,b as yt,d as et,L as dn,H as Bt,D as Ot,B as St,f as un,g as Ge,p as da,h as li,i as ua,j as pa,A as on,O as ha,k as ma,m as _a,n as ga,o as va,q as Sa,r as Ea,s as Ma,t as xa,u as Ta,v as Ra,x as Aa,y as ba,z as Ca,Z as La,E as Pa,G as Hn,I as wa,J as Da,K as Pt,P as ci,Q as Dn,T as At,X as Ua,Y as Na,_ as gr,$ as Ia,a0 as vr,a1 as ya,a2 as Sr,a3 as Oa,a4 as Fe,a5 as Fa,a6 as Ba,a7 as Ga,a8 as Qt,a9 as gt,aa as qn,ab as Er,ac as Xt,ad as vn,ae as Ha,af as Zt,ag as cn,ah as Jt,ai as pn,aj as It,ak as jt,al as Mr,am as qt,an as fi,ao as Va,ap as Wa,aq as Ht,ar as en,as as Xe,at as ka,au as Un,av as za,aw as Nn,ax as Vt,ay as Xa,az as qa,aA as xr,aB as Yt,aC as Tr,aD as Rr,aE as Ar,aF as Tn,aG as br,aH as Cr,aI as Ka,aJ as Ya,aK as Za,aL as $a,aM as Qa,aN as Ja,aO as ja,aP as eo,aQ as di,aR as to,aS as Sn,aT as no,aU as ui,aV as pi,aW as hi,aX as io,aY as mi,aZ as ro,a_ as bn,a$ as Vn,b0 as Lr,b1 as Pr,b2 as wr,b3 as Kn,b4 as Dr,b5 as ao,b6 as oo,b7 as so,b8 as lo,b9 as Ur,ba as co,bb as fo,bc as uo,bd as In,be as yn,bf as On,bg as Fn,bh as _i,bi as gi,bj as vi,bk as Si,bl as Ei,bm as Mi,bn as xi,bo as Ti,bp as Ri,bq as Wn,br as Ai,bs as bi,bt as Ci,bu as Li,bv as Pi,bw as wi,bx as Di,by as Ui,bz as Ni,bA as Ii,bB as yi,bC as Oi,bD as Fi,bE as Bi,bF as Gi,bG as Hi,bH as Vi,bI as Wi,bJ as ki,bK as zi,bL as kn,bM as Xi,bN as Nr,bO as qi,bP as Ir,bQ as po,bR as ho,bS as Ki,bT as mt,bU as mo,bV as yr,bW as Or,bX as Fr,bY as Br,bZ as Gr,b_ as Hr,b$ as Vr,c0 as En,c1 as Mn,c2 as Wr,c3 as tn,c4 as Kt,c5 as zn,c6 as _o,c7 as go,c8 as vo,c9 as So,ca as Eo,cb as Mo,cc as xo,cd as To,ce as Ro}from"./three-core-Dzu1cKXH.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kr(){let e=null,n=!1,t=null,i=null;function l(s,d){i=e.requestAnimationFrame(l),t(s,d)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(l),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function Ao(e){const n=new WeakMap;function t(x,M){const A=x.array,C=x.usage,_=A.byteLength,E=e.createBuffer();e.bindBuffer(M,E),e.bufferData(M,A,C),x.onUploadCallback();let v;if(A instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)v=e.HALF_FLOAT;else if(A instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(A instanceof Int16Array)v=e.SHORT;else if(A instanceof Uint32Array)v=e.UNSIGNED_INT;else if(A instanceof Int32Array)v=e.INT;else if(A instanceof Int8Array)v=e.BYTE;else if(A instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:E,type:v,bytesPerElement:A.BYTES_PER_ELEMENT,version:x.version,size:_}}function i(x,M,A){const C=M.array,_=M.updateRanges;if(e.bindBuffer(A,x),_.length===0)e.bufferSubData(A,0,C);else{_.sort(l);let E=0;for(let v=1;v<_.length;v++){const I=_[E],f=_[v];f.start<=I.start+I.count+1?I.count=Math.max(I.count,f.start+f.count-I.start):(++E,_[E]=f)}_.length=E+1;for(let v=0,I=_.length;v<I;v++){const f=_[v];e.bufferSubData(A,f.start*C.BYTES_PER_ELEMENT,C,f.start,f.count)}M.clearUpdateRanges()}M.onUploadCallback()}function l(x,M){return x.start-M.start}function s(x){return x.isInterleavedBufferAttribute&&(x=x.data),n.get(x)}function d(x){x.isInterleavedBufferAttribute&&(x=x.data);const M=n.get(x);M&&(e.deleteBuffer(M.buffer),n.delete(x))}function T(x,M){if(x.isInterleavedBufferAttribute&&(x=x.data),x.isGLBufferAttribute){const C=n.get(x);(!C||C.version<x.version)&&n.set(x,{buffer:x.buffer,type:x.type,bytesPerElement:x.elementSize,version:x.version});return}const A=n.get(x);if(A===void 0)n.set(x,t(x,M));else if(A.version<x.version){if(A.size!==x.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(A.buffer,x,M),A.version=x.version}}return{get:s,remove:d,update:T}}var bo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Co=`#ifdef USE_ALPHAHASH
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
#endif`,Lo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Po=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Do=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uo=`#ifdef USE_AOMAP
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
#endif`,No=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Io=`#ifdef USE_BATCHING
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
#endif`,yo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Oo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Go=`#ifdef USE_IRIDESCENCE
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
#endif`,Ho=`#ifdef USE_BUMPMAP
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
#endif`,Vo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ko=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ko=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zo=`#define PI 3.141592653589793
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
} // validated`,$o=`vec3 transformedNormal = objectNormal;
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
#endif`,Qo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jo=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,es=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ts="gl_FragColor = linearToOutputTexel( gl_FragColor );",ns=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,is=`#ifdef USE_ENVMAP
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
#endif`,rs=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,as=`#ifdef USE_ENVMAP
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
#endif`,os=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ss=`#ifdef USE_ENVMAP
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
#endif`,ls=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cs=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ds=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,us=`#ifdef USE_GRADIENTMAP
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
}`,ps=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ms=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_s=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gs=`#ifdef USE_ANISOTROPY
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
#endif`,vs=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ss=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Es=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ms=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xs=`PhysicalMaterial material;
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
#endif`,Ts=`uniform sampler2D dfgLUT;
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
}`,Rs=`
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
#endif`,As=`#if defined( RE_IndirectDiffuse )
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
#endif`,bs=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cs=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ls=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ps=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ws=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ds=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Us=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ns=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Is=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ys=`#if defined( USE_POINTS_UV )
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
#endif`,Os=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fs=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bs=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gs=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hs=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vs=`#ifdef USE_MORPHTARGETS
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
#endif`,Ws=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ks=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zs=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xs=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qs=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ks=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ys=`#ifdef USE_NORMALMAP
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
#endif`,Zs=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$s=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qs=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Js=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,js=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,el=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,il=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,al=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ol=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ll=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fl=`float getShadowMask() {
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
}`,dl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ul=`#ifdef USE_SKINNING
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
#endif`,pl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hl=`#ifdef USE_SKINNING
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
#endif`,ml=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_l=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sl=`#ifdef USE_TRANSMISSION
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
#endif`,El=`#ifdef USE_TRANSMISSION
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
#endif`,Ml=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Al=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bl=`uniform sampler2D t2D;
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
}`,Cl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ll=`uniform float backgroundBlurriness;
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
}`,Pl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dl=`#include <common>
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
}`,Ul=`#if DEPTH_PACKING == 3200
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
}`,Nl=`#define DISTANCE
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
}`,Il=`#define DISTANCE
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
}`,yl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ol=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fl=`uniform float scale;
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
}`,Bl=`uniform vec3 diffuse;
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
}`,Gl=`#include <common>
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
}`,Hl=`uniform vec3 diffuse;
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
}`,Vl=`#define LAMBERT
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
}`,Wl=`#define LAMBERT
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
}`,kl=`#define MATCAP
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
}`,zl=`#define MATCAP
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
}`,Xl=`#define NORMAL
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
}`,ql=`#define NORMAL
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
}`,Kl=`#define PHONG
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
}`,Yl=`#define PHONG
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
}`,Zl=`#define STANDARD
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
}`,$l=`#define STANDARD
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
}`,Ql=`#define TOON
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
}`,Jl=`#define TOON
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
}`,jl=`uniform float size;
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
}`,ec=`uniform vec3 diffuse;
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
}`,tc=`#include <common>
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
}`,nc=`uniform vec3 color;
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
}`,ic=`uniform float rotation;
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
}`,rc=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:bo,alphahash_pars_fragment:Co,alphamap_fragment:Lo,alphamap_pars_fragment:Po,alphatest_fragment:wo,alphatest_pars_fragment:Do,aomap_fragment:Uo,aomap_pars_fragment:No,batching_pars_vertex:Io,batching_vertex:yo,begin_vertex:Oo,beginnormal_vertex:Fo,bsdfs:Bo,iridescence_fragment:Go,bumpmap_pars_fragment:Ho,clipping_planes_fragment:Vo,clipping_planes_pars_fragment:Wo,clipping_planes_pars_vertex:ko,clipping_planes_vertex:zo,color_fragment:Xo,color_pars_fragment:qo,color_pars_vertex:Ko,color_vertex:Yo,common:Zo,defaultnormal_vertex:$o,displacementmap_pars_vertex:Qo,displacementmap_vertex:Jo,emissivemap_fragment:jo,emissivemap_pars_fragment:es,colorspace_fragment:ts,colorspace_pars_fragment:ns,envmap_fragment:is,envmap_common_pars_fragment:rs,envmap_pars_fragment:as,envmap_pars_vertex:os,envmap_physical_pars_fragment:gs,envmap_vertex:ss,fog_vertex:ls,fog_pars_vertex:cs,fog_fragment:fs,fog_pars_fragment:ds,gradientmap_pars_fragment:us,lightmap_pars_fragment:ps,lights_lambert_fragment:hs,lights_lambert_pars_fragment:ms,lights_pars_begin:_s,lights_toon_fragment:vs,lights_toon_pars_fragment:Ss,lights_phong_fragment:Es,lights_phong_pars_fragment:Ms,lights_physical_fragment:xs,lights_physical_pars_fragment:Ts,lights_fragment_begin:Rs,lights_fragment_maps:As,lights_fragment_end:bs,lightprobes_pars_fragment:Cs,logdepthbuf_fragment:Ls,logdepthbuf_pars_fragment:Ps,logdepthbuf_pars_vertex:ws,logdepthbuf_vertex:Ds,map_fragment:Us,map_pars_fragment:Ns,map_particle_fragment:Is,map_particle_pars_fragment:ys,metalnessmap_fragment:Os,metalnessmap_pars_fragment:Fs,morphinstance_vertex:Bs,morphcolor_vertex:Gs,morphnormal_vertex:Hs,morphtarget_pars_vertex:Vs,morphtarget_vertex:Ws,normal_fragment_begin:ks,normal_fragment_maps:zs,normal_pars_fragment:Xs,normal_pars_vertex:qs,normal_vertex:Ks,normalmap_pars_fragment:Ys,clearcoat_normal_fragment_begin:Zs,clearcoat_normal_fragment_maps:$s,clearcoat_pars_fragment:Qs,iridescence_pars_fragment:Js,opaque_fragment:js,packing:el,premultiplied_alpha_fragment:tl,project_vertex:nl,dithering_fragment:il,dithering_pars_fragment:rl,roughnessmap_fragment:al,roughnessmap_pars_fragment:ol,shadowmap_pars_fragment:sl,shadowmap_pars_vertex:ll,shadowmap_vertex:cl,shadowmask_pars_fragment:fl,skinbase_vertex:dl,skinning_pars_vertex:ul,skinning_vertex:pl,skinnormal_vertex:hl,specularmap_fragment:ml,specularmap_pars_fragment:_l,tonemapping_fragment:gl,tonemapping_pars_fragment:vl,transmission_fragment:Sl,transmission_pars_fragment:El,uv_pars_fragment:Ml,uv_pars_vertex:xl,uv_vertex:Tl,worldpos_vertex:Rl,background_vert:Al,background_frag:bl,backgroundCube_vert:Cl,backgroundCube_frag:Ll,cube_vert:Pl,cube_frag:wl,depth_vert:Dl,depth_frag:Ul,distance_vert:Nl,distance_frag:Il,equirect_vert:yl,equirect_frag:Ol,linedashed_vert:Fl,linedashed_frag:Bl,meshbasic_vert:Gl,meshbasic_frag:Hl,meshlambert_vert:Vl,meshlambert_frag:Wl,meshmatcap_vert:kl,meshmatcap_frag:zl,meshnormal_vert:Xl,meshnormal_frag:ql,meshphong_vert:Kl,meshphong_frag:Yl,meshphysical_vert:Zl,meshphysical_frag:$l,meshtoon_vert:Ql,meshtoon_frag:Jl,points_vert:jl,points_frag:ec,shadow_vert:tc,shadow_frag:nc,sprite_vert:ic,sprite_frag:rc};class Yn extends yt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},l=[i,i,i,i,i,i];this.texture=new wr(l),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new bn(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:Vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:St,blending:Zt});s.uniforms.tEquirect.value=t;const d=new Xt(l,s),T=t.minFilter;return t.minFilter===dn&&(t.minFilter=Pt),new Kn(1,10,this).update(n,d),t.minFilter=T,d.geometry.dispose(),d.material.dispose(),this}clear(n,t=!0,i=!0,l=!0){const s=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(t,i,l);n.setRenderTarget(s)}}class zr{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new Kn(1,10,null),this._boxMesh=new Xt(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===tn||n.mapping===Kt?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zi(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yi(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){const l=this._boxMesh,s=this._cubeCamera;l.material=i,s.renderTarget=n,s.activeMipmapLevel=t;const d=n.width>>t;n.viewport.set(0,0,d,d),s.update(this._renderer,l),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zi(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yi(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Rn(e,n,t){return new Yn(e,{minFilter:dn,generateMipmaps:n,type:Bt,colorSpace:Wr,depthBuffer:t})}function nn(e,n,t){return new Qt({name:e,uniforms:n,vertexShader:Ue.cube_vert,fragmentShader:t,side:St,blending:Zt,depthTest:!1,depthWrite:!1})}function Yi(e){return nn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zi(e){return nn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const ac=256,$i=256,oc=512;class sc{constructor(n){this._cubeMapGenerator=new zr(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){const l=t*9-1,s=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,d=Math.min(Math.max(zn(6/s),16),ac),T=Math.min(2*d,$i),x=2/T,M=2/d,A=Math.max(Math.sqrt(Math.max(s*s-M*M/3-x*x/6,0)),.25*M);i!==null&&i.width!==d&&(i.dispose(),i=null),i===null&&(i=Rn(d,!1,!1),i.texture.minFilter=Pt);const C=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=lc());const _=this._blurMaterial.uniforms;return _.envMap.value=C.texture,_.falloff.value=-.5/(A*A),_.level.value=Math.log2(C.width/T),_.sourceSize.value=T,_.radius.value=d>16?Math.ceil(4*A/x):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){const t=n.image,l=n.mapping===tn||n.mapping===Kt?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(zn(l),$i),oc);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rn(s,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}}function lc(){return nn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const de={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Ut={basic:{uniforms:mt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:mt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:mt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:mt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:mt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new je(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:mt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:mt([de.points,de.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:mt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:mt([de.common,de.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:mt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:mt([de.sprite,de.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:mt([de.common,de.displacementmap,{referencePosition:{value:new Ge},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:mt([de.lights,de.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Ut.physical={uniforms:mt([Ut.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const _n={r:0,b:0,g:0},cc=new $t,Xr=new Fe;Xr.set(-1,0,0,0,1,0,0,0,1);function fc(e,n,t,i,l,s){const d=new je(0);let T=l===!0?0:1,x,M,A=null,C=0,_=null,E=new WeakMap,v=null;function I(D){let m=D.isScene===!0?D.background:null;if(m&&m.isTexture){const r=m.mapping;(r===tn||r===Kt||r===En||r===Mn)&&D.backgroundBlurriness>0&&m.isPMREMTexture===!1?m=f(D):m=n.get(m)}return m}function f(D){const m=D.background;let r=E.get(D);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener("dispose",r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},E.set(D,r));const p=D.backgroundBlurriness;if(r.texture!==m||r.version!==m.pmremVersion||r.blurriness!==p){const k=m.image;if(!(k&&(m.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;v===null&&(v=new sc(e)),r.renderTarget=v.fromTexture(m,p,r.renderTarget),r.texture!==m&&(r.texture!==null&&r.texture.removeEventListener("dispose",r.onTextureDispose),m.addEventListener("dispose",r.onTextureDispose),r.texture=m),r.version=m.pmremVersion,r.blurriness=p}return r.renderTarget.texture}function c(D){let m=!1;const r=I(D);r===null?O(d,T):r&&r.isColor&&(O(r,1),m=!0);const p=e.xr.getEnvironmentBlendMode();p==="additive"?t.buffers.color.setClear(0,0,0,1,s):p==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(D,m){const r=I(m);r&&r.isCubeTexture?(M===void 0&&(M=new Xt(new bn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Vn(Ut.backgroundCube.uniforms),vertexShader:Ut.backgroundCube.vertexShader,fragmentShader:Ut.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),M.geometry.deleteAttribute("normal"),M.geometry.deleteAttribute("uv"),M.onBeforeRender=function(p,k,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(M.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(M)),M.material.uniforms.envMap.value=r,M.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,M.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,M.material.uniforms.backgroundRotation.value.setFromMatrix4(cc.makeRotationFromEuler(m.backgroundRotation)).transpose(),r.isRenderTargetTexture===!1&&M.material.uniforms.backgroundRotation.value.premultiply(Xr),M.material.toneMapped=et.getTransfer(r.colorSpace)!==Xe,(A!==r||C!==r.version||_!==e.toneMapping)&&(M.material.needsUpdate=!0,A=r,C=r.version,_=e.toneMapping),M.layers.enableAll(),D.unshift(M,M.geometry,M.material,0,0,null)):r&&r.isTexture&&(x===void 0&&(x=new Xt(new Lr(2,2),new Qt({name:"BackgroundMaterial",uniforms:Vn(Ut.background.uniforms),vertexShader:Ut.background.vertexShader,fragmentShader:Ut.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),Object.defineProperty(x.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(x)),x.material.uniforms.t2D.value=r,x.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,x.material.toneMapped=et.getTransfer(r.colorSpace)!==Xe,r.matrixAutoUpdate===!0&&r.updateMatrix(),x.material.uniforms.uvTransform.value.copy(r.matrix),(A!==r||C!==r.version||_!==e.toneMapping)&&(x.material.needsUpdate=!0,A=r,C=r.version,_=e.toneMapping),x.layers.enableAll(),D.unshift(x,x.geometry,x.material,0,0,null))}function O(D,m){D.getRGB(_n,Pr(e)),t.buffers.color.setClear(_n.r,_n.g,_n.b,m,s)}function L(){M!==void 0&&(M.geometry.dispose(),M.material.dispose(),M=void 0),x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),E=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return d},setClearColor:function(D,m=1){d.set(D),T=m,O(d,T)},getClearAlpha:function(){return T},setClearAlpha:function(D){T=D,O(d,T)},render:c,addToRenderList:S,dispose:L}}function dc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},l=_(null);let s=l,d=!1;function T(F,q,U,W,J){let Q=!1;const G=C(F,W,U,q);s!==G&&(s=G,M(s.object)),Q=E(F,W,U,J),Q&&v(F,W,U,J),J!==null&&n.update(J,e.ELEMENT_ARRAY_BUFFER),(Q||d)&&(d=!1,L(F,q,U,W),J!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(J).buffer))}function x(){return e.createVertexArray()}function M(F){return e.bindVertexArray(F)}function A(F){return e.deleteVertexArray(F)}function C(F,q,U,W){const J=W.wireframe===!0;let Q=i[q.id];Q===void 0&&(Q={},i[q.id]=Q);const G=F.isInstancedMesh===!0?F.id:0;let j=Q[G];j===void 0&&(j={},Q[G]=j);let K=j[U.id];K===void 0&&(K={},j[U.id]=K);let te=K[J];return te===void 0&&(te=_(x()),K[J]=te),te}function _(F){const q=[],U=[],W=[];for(let J=0;J<t;J++)q[J]=0,U[J]=0,W[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:U,attributeDivisors:W,object:F,attributes:{},index:null}}function E(F,q,U,W){const J=s.attributes,Q=q.attributes;let G=0;const j=U.getAttributes();for(const K in j)if(j[K].location>=0){const Me=J[K];let xe=Q[K];if(xe===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(xe=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(xe=F.instanceColor)),Me===void 0||Me.attribute!==xe||xe&&Me.data!==xe.data)return!0;G++}return s.attributesNum!==G||s.index!==W}function v(F,q,U,W){const J={},Q=q.attributes;let G=0;const j=U.getAttributes();for(const K in j)if(j[K].location>=0){let Me=Q[K];Me===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(Me=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(Me=F.instanceColor));const xe={};xe.attribute=Me,Me&&Me.data&&(xe.data=Me.data),J[K]=xe,G++}s.attributes=J,s.attributesNum=G,s.index=W}function I(){const F=s.newAttributes;for(let q=0,U=F.length;q<U;q++)F[q]=0}function f(F){c(F,0)}function c(F,q){const U=s.newAttributes,W=s.enabledAttributes,J=s.attributeDivisors;U[F]=1,W[F]===0&&(e.enableVertexAttribArray(F),W[F]=1),J[F]!==q&&(e.vertexAttribDivisor(F,q),J[F]=q)}function S(){const F=s.newAttributes,q=s.enabledAttributes;for(let U=0,W=q.length;U<W;U++)q[U]!==F[U]&&(e.disableVertexAttribArray(U),q[U]=0)}function O(F,q,U,W,J,Q,G){G===!0?e.vertexAttribIPointer(F,q,U,J,Q):e.vertexAttribPointer(F,q,U,W,J,Q)}function L(F,q,U,W){I();const J=W.attributes,Q=U.getAttributes(),G=q.defaultAttributeValues;for(const j in Q){const K=Q[j];if(K.location>=0){let te=J[j];if(te===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){const Me=te.normalized,xe=te.itemSize,Ve=n.get(te);if(Ve===void 0)continue;const X=Ve.buffer,pe=Ve.type,ve=Ve.bytesPerElement,be=pe===e.INT||pe===e.UNSIGNED_INT||te.gpuType===Ur;if(te.isInterleavedBufferAttribute){const he=te.data,Ie=he.isInterleavedBuffer===!0?he.stride:he.itemSize,ht=te.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Le=0;Le<K.locationSize;Le++)c(K.location+Le,he.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Le=0;Le<K.locationSize;Le++)f(K.location+Le);e.bindBuffer(e.ARRAY_BUFFER,X);for(let Le=0;Le<K.locationSize;Le++)O(K.location+Le,xe/K.locationSize,pe,Me,Ie*ve,(ht+xe/K.locationSize*Le)*ve,be)}else{if(te.isInstancedBufferAttribute){for(let he=0;he<K.locationSize;he++)c(K.location+he,te.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<K.locationSize;he++)f(K.location+he);e.bindBuffer(e.ARRAY_BUFFER,X);for(let he=0;he<K.locationSize;he++)O(K.location+he,xe/K.locationSize,pe,Me,xe*ve,xe/K.locationSize*he*ve,be)}}else if(G!==void 0){const Me=G[j];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(K.location,Me);break;case 3:e.vertexAttrib3fv(K.location,Me);break;case 4:e.vertexAttrib4fv(K.location,Me);break;default:e.vertexAttrib1fv(K.location,Me)}}}}S()}function D(){k();for(const F in i){const q=i[F];for(const U in q){const W=q[U];for(const J in W){const Q=W[J];for(const G in Q)A(Q[G].object),delete Q[G];delete W[J]}}delete i[F]}}function m(F){if(i[F.id]===void 0)return;const q=i[F.id];for(const U in q){const W=q[U];for(const J in W){const Q=W[J];for(const G in Q)A(Q[G].object),delete Q[G];delete W[J]}}delete i[F.id]}function r(F){for(const q in i){const U=i[q];for(const W in U){const J=U[W];if(J[F.id]===void 0)continue;const Q=J[F.id];for(const G in Q)A(Q[G].object),delete Q[G];delete J[F.id]}}}function p(F){for(const q in i){const U=i[q],W=F.isInstancedMesh===!0?F.id:0,J=U[W];if(J!==void 0){for(const Q in J){const G=J[Q];for(const j in G)A(G[j].object),delete G[j];delete J[Q]}delete U[W],Object.keys(U).length===0&&delete i[q]}}}function k(){b(),d=!0,s!==l&&(s=l,M(s.object))}function b(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:T,reset:k,resetDefaultState:b,dispose:D,releaseStatesOfGeometry:m,releaseStatesOfObject:p,releaseStatesOfProgram:r,initAttributes:I,enableAttribute:f,disableUnusedAttributes:S}}function uc(e,n,t){let i;function l(x){i=x}function s(x,M){e.drawArrays(i,x,M),t.update(M,i,1)}function d(x,M,A){A!==0&&(e.drawArraysInstanced(i,x,M,A),t.update(M,i,A))}function T(x,M,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,x,0,M,0,A);let _=0;for(let E=0;E<A;E++)_+=M[E];t.update(_,i,1)}this.setMode=l,this.render=s,this.renderInstances=d,this.renderMultiDraw=T}function pc(e,n,t,i){let l;function s(){if(l!==void 0)return l;if(n.has("EXT_texture_filter_anisotropic")===!0){const r=n.get("EXT_texture_filter_anisotropic");l=e.getParameter(r.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(r){return!(r!==Vt&&i.convert(r)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function T(r){const p=r===Bt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(r!==Nt&&r!==It&&!p&&i.convert(r)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function x(r){if(r==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";r="mediump"}return r==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let M=t.precision!==void 0?t.precision:"highp";const A=x(M);A!==M&&(We("WebGLRenderer:",M,"not supported, using",A,"instead."),M=A);const C=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&C===!1;t.reversedDepthBuffer===!0&&C===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&C===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),O=e.getParameter(e.MAX_VARYING_VECTORS),L=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),D=e.getParameter(e.MAX_SAMPLES),m=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:x,textureFormatReadable:d,textureTypeReadable:T,precision:M,logarithmicDepthBuffer:_,reversedDepthBuffer:C,maxTextures:E,maxVertexTextures:v,maxTextureSize:I,maxCubemapSize:f,maxAttributes:c,maxVertexUniforms:S,maxVaryings:O,maxFragmentUniforms:L,maxSamples:D,samples:m}}function hc(e){const n=this;let t=null,i=0,l=!1,s=!1;const d=new Fa,T=new Fe,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(C,_){const E=C.length!==0||_||i!==0||l;return l=_,i=C.length,E},this.beginShadows=function(){s=!0,A(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(C,_){t=A(C,_,0)},this.setState=function(C,_,E){const v=C.clippingPlanes,I=C.clipIntersection,f=C.clipShadows,c=e.get(C);if(!l||v===null||v.length===0||s&&!f)s?A(null):M();else{const S=s?0:i,O=S*4;let L=c.clippingState||null;x.value=L,L=A(v,_,O,E);for(let D=0;D!==O;++D)L[D]=t[D];c.clippingState=L,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=S}};function M(){x.value!==t&&(x.value=t,x.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function A(C,_,E,v){const I=C!==null?C.length:0;let f=null;if(I!==0){if(f=x.value,v!==!0||f===null){const c=E+I*4,S=_.matrixWorldInverse;T.getNormalMatrix(S),(f===null||f.length<c)&&(f=new Float32Array(c));for(let O=0,L=E;O!==I;++O,L+=4)d.copy(C[O]).applyMatrix4(S,T),d.normal.toArray(f,L),f[L+3]=d.constant}x.value=f,x.needsUpdate=!0}return n.numPlanes=I,n.numIntersection=0,f}}const Qi=256,mc=3,_c=20,qr=256,Kr=16,gc=3,vc=new Ge,Sc=new je;class An{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zr(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,l=100,s={}){const{size:d=256,position:T=vc}=s,x=this._renderer;this._setSize(d);const M=this._allocateTarget(),A=this._getSourceTarget(!0);t>0&&(A.texture.mipmapsAutoUpdate=!1);const C=x.autoClear,_=x.autoClearColor,E=x.autoClearDepth,v=x.autoClearStencil,I=n.background;x.autoClear=!0,x.autoClearColor=!0,x.autoClearDepth=!0,x.autoClearStencil=!0,I===null&&(n.background=x.getClearColor(Sc));const f=new Kn(i,l,A);return f.position.copy(T),f.update(x,n),x.autoClear=C,x.autoClearColor=_,x.autoClearDepth=E,x.autoClearStencil=v,n.background=I,t>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(M,t)),this._applyPMREM(M),M}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Qi,zn(n))}_fromTexture(n,t){n.mapping===tn||n.mapping===Kt?this._setSize(n.image.length===0?Qi:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Rn(n,!1,!1),i=Math.log2(n)-mc;for(let l=0;l<=i;l++)t.texture.mipmaps.push({width:n>>l,height:n>>l});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rn(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Ec(),this._integrationMaterial=Mc());const t=this._cubeSize,i=n.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Kr);for(let d=0;d<=i;d++){const T=An.lodToRoughness(d,i);if(d>i-gc)s.roughness.value=T,this._cubeMapGenerator.render(n,d,this._integrationMaterial);else{const x=T>0?Math.log2(t)+.5*Math.log2(6/(qr*Math.pow(T,4)))+.5:0;l.roughness.value=T,l.lodBias.value=x,this._cubeMapGenerator.render(n,d,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=xc());const i=this._blurMaterial,l=i.uniforms,s=this._sourceTarget;l.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,l.envMap.value=s.texture,this._cubeMapGenerator.render(n,0,i),l.envMap.value=n.texture,this._cubeMapGenerator.render(s,0,i)}}function Ec(){return nn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qr}u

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
	`)}function Mc(){return nn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kr}},`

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
	`)}function xc(){return nn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_c}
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
	`)}function Tc(e){let n=new WeakMap,t=new WeakMap,i=null;function l(_,E=!1){return _==null?null:E?d(_):s(_)}function s(_){if(_&&_.isTexture){const E=_.mapping;if(E===En||E===Mn)if(n.has(_)){const v=n.get(_).texture;return T(v,_.mapping)}else{const v=_.image;if(v&&v.height>0){const I=new Yn(v.height);return I.fromEquirectangularTexture(e,_),n.set(_,I),_.addEventListener("dispose",M),T(I.texture,_.mapping)}else return null}}return _}function d(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const E=_.mapping,v=E===En||E===Mn,I=E===tn||E===Kt;if(v||I){let f=t.get(_);const c=f!==void 0?f.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==c)return i===null&&(i=new An(e)),f=v?i.fromEquirectangular(_,f):i.fromCubemap(_,f),f.texture.pmremVersion=_.pmremVersion,t.set(_,f),f.texture;if(f!==void 0)return f.texture;{const S=_.image;return v&&S&&S.height>0||I&&S&&x(S)?(i===null&&(i=new An(e)),f=v?i.fromEquirectangular(_):i.fromCubemap(_),f.texture.pmremVersion=_.pmremVersion,t.set(_,f),_.addEventListener("dispose",A),f.texture):null}}}return _}function T(_,E){return E===En?_.mapping=tn:E===Mn&&(_.mapping=Kt),_}function x(_){let E=0;const v=6;for(let I=0;I<v;I++)_[I]!==void 0&&E++;return E===v}function M(_){const E=_.target;E.removeEventListener("dispose",M);const v=n.get(E);v!==void 0&&(n.delete(E),v.dispose())}function A(_){const E=_.target;E.removeEventListener("dispose",A);const v=t.get(E);v!==void 0&&(t.delete(E),v.dispose())}function C(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:l,dispose:C}}function Rc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const l=e.getExtension(i);return n[i]=l,l}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const l=t(i);return l===null&&xr("WebGLRenderer: "+i+" extension not supported."),l}}}function Ac(e,n,t,i){const l={},s=new WeakMap,d=new FinalizationRegistry(v=>delete l[v]);function T(v){x(v.target)}function x(v){v.index!==null&&n.remove(v.index);for(const f in v.attributes)n.remove(v.attributes[f]);v.removeEventListener("dispose",T),delete l[v.id],d.unregister(v);const I=s.get(v);I&&(n.remove(I),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function M(v,I){return l[I.id]!==void 0||(I.addEventListener("dispose",T),l[I.id]=new WeakRef(I),d.register(I,I.id,I),t.memory.geometries++),I}function A(v){const I=v.attributes;for(const f in I)n.update(I[f],e.ARRAY_BUFFER)}function C(v){const I=v.index,f=v.attributes.position;let c=0;if(f===void 0)return;const S=I!==null?I.count:f.count-1,O=f.count>=65535?po:ho,L=new O(Math.ceil(S/3)*6,1),D=L.array;if(I!==null){const r=I.array;c=I.version;for(let p=0,k=0;p<S;p+=3){const b=r[p+0],F=r[p+1],q=r[p+2];D[k++]=b,D[k++]=F,D[k++]=F,D[k++]=q,D[k++]=q,D[k++]=b}}else{c=f.version;for(let r=0,p=0;r<S;r+=3){const k=r+0,b=r+1,F=r+2;D[p++]=k,D[p++]=b,D[p++]=b,D[p++]=F,D[p++]=F,D[p++]=k}}L.version=c;const m=s.get(v);m&&n.remove(m),s.set(v,L)}function _(v){const I=s.get(v);if(I){const f=v.index;f!==null&&I.version<f.version&&C(v)}else C(v);return s.get(v)}function E(){for(const v in l){const I=l[v].deref();I!==void 0&&x(I)}}return{get:M,update:A,getWireframeAttribute:_,dispose:E}}function bc(e,n,t){let i;function l(C){i=C}let s,d;function T(C){s=C.type,d=C.bytesPerElement}function x(C,_){e.drawElements(i,_,s,C*d),t.update(_,i,1)}function M(C,_,E){E!==0&&(e.drawElementsInstanced(i,_,s,C*d,E),t.update(_,i,E))}function A(C,_,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,s,C,0,E);let I=0;for(let f=0;f<E;f++)I+=_[f];t.update(I,i,1)}this.setMode=l,this.setIndex=T,this.render=x,this.renderInstances=M,this.renderMultiDraw=A}function Cc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,d,T){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=T*(s/3);break;case e.LINES:t.lines+=T*(s/2);break;case e.LINE_STRIP:t.lines+=T*(s-1);break;case e.LINE_LOOP:t.lines+=T*s;break;case e.POINTS:t.points+=T*s;break;default:Je("WebGLInfo: Unknown draw mode:",d);break}}function l(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:l,update:i}}function Lc(e,n,t){const i=new WeakMap,l=new _t;function s(d,T,x){const M=d.morphTargetInfluences,A=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,C=A!==void 0?A.length:0;let _=i.get(T);if(_===void 0||_.count!==C){let k=function(){r.dispose(),i.delete(T),T.removeEventListener("dispose",k)};_!==void 0&&_.texture.dispose();const E=T.morphAttributes.position!==void 0,v=T.morphAttributes.normal!==void 0,I=T.morphAttributes.color!==void 0,f=T.morphAttributes.position||[],c=T.morphAttributes.normal||[],S=T.morphAttributes.color||[];let O=0;E===!0&&(O=1),v===!0&&(O=2),I===!0&&(O=3);let L=T.attributes.position.count*O,D=1;L>n.maxTextureSize&&(D=Math.ceil(L/n.maxTextureSize),L=n.maxTextureSize);const m=new Float32Array(L*D*4*C),r=new Nr(m,L,D,C);r.type=It,r.needsUpdate=!0;const p=O*4;for(let b=0;b<C;b++){const F=f[b],q=c[b],U=S[b],W=L*D*4*b;for(let J=0;J<F.count;J++){const Q=J*p;E===!0&&(l.fromBufferAttribute(F,J),m[W+Q+0]=l.x,m[W+Q+1]=l.y,m[W+Q+2]=l.z,m[W+Q+3]=0),v===!0&&(l.fromBufferAttribute(q,J),m[W+Q+4]=l.x,m[W+Q+5]=l.y,m[W+Q+6]=l.z,m[W+Q+7]=0),I===!0&&(l.fromBufferAttribute(U,J),m[W+Q+8]=l.x,m[W+Q+9]=l.y,m[W+Q+10]=l.z,m[W+Q+11]=U.itemSize===4?l.w:1)}}_={count:C,texture:r,size:new gt(L,D)},i.set(T,_),T.addEventListener("dispose",k)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)x.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let E=0;for(let I=0;I<M.length;I++)E+=M[I];const v=T.morphTargetsRelative?1:1-E;x.getUniforms().setValue(e,"morphTargetBaseInfluence",v),x.getUniforms().setValue(e,"morphTargetInfluences",M)}x.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),x.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:s}}function Pc(e,n,t,i,l){let s=new WeakMap;function d(M){const A=l.render.frame,C=M.geometry,_=n.get(M,C);if(s.get(_)!==A&&(n.update(_),s.set(_,A)),M.isInstancedMesh&&(M.hasEventListener("dispose",x)===!1&&M.addEventListener("dispose",x),s.get(M)!==A&&(t.update(M.instanceMatrix,e.ARRAY_BUFFER),M.instanceColor!==null&&t.update(M.instanceColor,e.ARRAY_BUFFER),s.set(M,A))),M.isSkinnedMesh){const E=M.skeleton;s.get(E)!==A&&(E.update(),s.set(E,A))}return _}function T(){s=new WeakMap}function x(M){const A=M.target;A.removeEventListener("dispose",x),i.releaseStatesOfObject(A),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:d,dispose:T}}const wc={[Vr]:"LINEAR_TONE_MAPPING",[Hr]:"REINHARD_TONE_MAPPING",[Gr]:"CINEON_TONE_MAPPING",[Br]:"ACES_FILMIC_TONE_MAPPING",[Fr]:"AGX_TONE_MAPPING",[Or]:"NEUTRAL_TONE_MAPPING",[yr]:"CUSTOM_TONE_MAPPING"};function Dc(e,n,t,i,l,s){const d=new yt(n,t,{type:e,depthBuffer:l,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let T=null,x=null,M=null;const A=new qn;A.setAttribute("position",new fi([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new fi([0,2,0,0,2,0],2));const C=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new Xt(A,C),E=new Wa(-1,1,1,-1,0,1);let v=null,I=null,f=!1,c,S=null,O=[],L=!1,D=performance.now();this.setSize=function(m,r){d.setSize(m,r),T!==null&&T.setSize(m,r),x!==null&&x.setSize(m,r);for(let p=0;p<O.length;p++){const k=O[p];k.setSize&&k.setSize(m,r)}},this.setEffects=function(m){O=m,L=O.length>0&&O[0].isRenderPass===!0;const r=d.width,p=d.height;O.length>0&&T===null&&(T=new yt(r,p,{type:Bt,depthBuffer:!1,stencilBuffer:!1}),x=new yt(r,p,{type:Bt,depthBuffer:!1,stencilBuffer:!1}));const k=l===!0&&O.some(b=>b.needsDepthTexture===!0);k!==(d.depthTexture!==null)&&(k===!0&&M===null&&(M=new pn(r,p),s===!0&&(M.format=Ht,M.type=en)),d.dispose(),d.depthTexture=k?M:null,d.resolveDepthBuffer=k,d.storeMultisampledDepthBuffer=k);for(let b=0;b<O.length;b++){const F=O[b];F.setSize&&F.setSize(r,p),k&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(M)}},this.begin=function(m,r){if(f||m.toneMapping===Ft&&O.length===0)return!1;if(S=r,r!==null){const p=r.width,k=r.height;(d.width!==p||d.height!==k)&&this.setSize(p,k)}return L===!1&&m.setRenderTarget(d),c=m.toneMapping,m.toneMapping=Ft,!0},this.hasRenderPass=function(){return L},this.end=function(m){m.toneMapping=c,f=!0;const r=performance.now(),p=(r-D)/1e3;D=r;let k=d,b=T;for(let F=0;F<O.length;F++){const q=O[F];q.enabled!==!1&&(q.render(m,b,k,p),q.needsSwap!==!1&&(k=b,b=b===T?x:T))}if(v!==m.outputColorSpace||I!==m.toneMapping){v=m.outputColorSpace,I=m.toneMapping,C.defines={},et.getTransfer(v)===Xe&&(C.defines.SRGB_TRANSFER="");const F=wc[I];F&&(C.defines[F]=""),C.needsUpdate=!0}C.uniforms.tDiffuse.value=k.texture,m.setRenderTarget(S),m.render(_,E),S=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){d.dispose(),T!==null&&T.dispose(),x!==null&&x.dispose(),M!==null&&M.dispose(),A.dispose(),C.dispose()}}const Yr=new Mo,Zr=new pn(1,1),$r=new Mr(1),Qr=new Nr,Jr=new Eo,jr=new wr,Ji=[],ji=[],er=new Float32Array(16),tr=new Float32Array(9),nr=new Float32Array(4);function rn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const l=n*t;let s=Ji[l];if(s===void 0&&(s=new Float32Array(l),Ji[l]=s),n!==0){i.toArray(s,0);for(let d=1,T=0;d!==n;++d)T+=t,e[d].toArray(s,T)}return s}function ot(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function st(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Cn(e,n){let t=ji[n];t===void 0&&(t=new Int32Array(n),ji[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Uc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Nc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2fv(this.addr,n),st(t,n)}}function Ic(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ot(t,n))return;e.uniform3fv(this.addr,n),st(t,n)}}function yc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4fv(this.addr,n),st(t,n)}}function Oc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;nr.set(i),e.uniformMatrix2fv(this.addr,!1,nr),st(t,i)}}function Fc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;tr.set(i),e.uniformMatrix3fv(this.addr,!1,tr),st(t,i)}}function Bc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;er.set(i),e.uniformMatrix4fv(this.addr,!1,er),st(t,i)}}function Gc(e,n){const t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Hc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2iv(this.addr,n),st(t,n)}}function Vc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3iv(this.addr,n),st(t,n)}}function Wc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4iv(this.addr,n),st(t,n)}}function kc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function zc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2uiv(this.addr,n),st(t,n)}}function Xc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3uiv(this.addr,n),st(t,n)}}function qc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4uiv(this.addr,n),st(t,n)}}function Ln(e){return e.version===0&&(e.compareFunction=Sr,e.needsUpdate=!0),e}function Kc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_2D_SHADOW?s=Ln(Zr):s=Yr,t.setTexture2D(n||s,l)}function Yc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture3D(n||Jr,l)}function Zc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Ln($r):s=jr,t.setTextureCube(n||s,l)}function $c(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture2DArray(n||Qr,l)}function Qc(e){switch(e){case 5126:return Uc;case 35664:return Nc;case 35665:return Ic;case 35666:return yc;case 35674:return Oc;case 35675:return Fc;case 35676:return Bc;case 5124:case 35670:return Gc;case 35667:case 35671:return Hc;case 35668:case 35672:return Vc;case 35669:case 35673:return Wc;case 5125:return kc;case 36294:return zc;case 36295:return Xc;case 36296:return qc;case 35678:case 36198:case 36298:case 36306:case 35682:return Kc;case 35679:case 36299:case 36307:return Yc;case 35680:case 36300:case 36308:case 36293:return Zc;case 36289:case 36303:case 36311:case 36292:return $c}}function Jc(e,n){e.uniform1fv(this.addr,n)}function jc(e,n){const t=rn(n,this.size,2);e.uniform2fv(this.addr,t)}function ef(e,n){const t=rn(n,this.size,3);e.uniform3fv(this.addr,t)}function tf(e,n){const t=rn(n,this.size,4);e.uniform4fv(this.addr,t)}function nf(e,n){const t=rn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function rf(e,n){const t=rn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function af(e,n){const t=rn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function of(e,n){e.uniform1iv(this.addr,n)}function sf(e,n){e.uniform2iv(this.addr,n)}function lf(e,n){e.uniform3iv(this.addr,n)}function cf(e,n){e.uniform4iv(this.addr,n)}function ff(e,n){e.uniform1uiv(this.addr,n)}function df(e,n){e.uniform2uiv(this.addr,n)}function uf(e,n){e.uniform3uiv(this.addr,n)}function pf(e,n){e.uniform4uiv(this.addr,n)}function hf(e,n,t){const i=this.cache,l=n.length,s=Cn(t,l);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));let d;this.type===e.SAMPLER_2D_SHADOW?d=Ln(Zr):d=Yr;for(let T=0;T!==l;++T)t.setTexture2D(n[T]||d,s[T])}function mf(e,n,t){const i=this.cache,l=n.length,s=Cn(t,l);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));for(let d=0;d!==l;++d)t.setTexture3D(n[d]||Jr,s[d])}function _f(e,n,t){const i=this.cache,l=n.length,s=Cn(t,l);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));let d;this.type===e.SAMPLER_CUBE_SHADOW?d=Ln($r):d=jr;for(let T=0;T!==l;++T)t.setTextureCube(n[T]||d,s[T])}function gf(e,n,t){const i=this.cache,l=n.length,s=Cn(t,l);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));for(let d=0;d!==l;++d)t.setTexture2DArray(n[d]||Qr,s[d])}function vf(e){switch(e){case 5126:return Jc;case 35664:return jc;case 35665:return ef;case 35666:return tf;case 35674:return nf;case 35675:return rf;case 35676:return af;case 5124:case 35670:return of;case 35667:case 35671:return sf;case 35668:case 35672:return lf;case 35669:case 35673:return cf;case 5125:return ff;case 36294:return df;case 36295:return uf;case 36296:return pf;case 35678:case 36198:case 36298:case 36306:case 35682:return hf;case 35679:case 36299:case 36307:return mf;case 35680:case 36300:case 36308:case 36293:return _f;case 36289:case 36303:case 36311:case 36292:return gf}}class Sf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qc(t.type)}}class Ef{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vf(t.type)}}class Mf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const l=this.seq;for(let s=0,d=l.length;s!==d;++s){const T=l[s];T.setValue(n,t[T.id],i)}}}const Bn=/(\w+)(\])?(\[|\.)?/g;function ir(e,n){e.seq.push(n),e.map[n.id]=n}function xf(e,n,t){const i=e.name,l=i.length;for(Bn.lastIndex=0;;){const s=Bn.exec(i),d=Bn.lastIndex;let T=s[1];const x=s[2]==="]",M=s[3];if(x&&(T=T|0),M===void 0||M==="["&&d+2===l){ir(t,M===void 0?new Sf(T,e,n):new Ef(T,e,n));break}else{let C=t.map[T];C===void 0&&(C=new Mf(T),ir(t,C)),t=C}}}class xn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){const T=n.getActiveUniform(t,d),x=n.getUniformLocation(t,T.name);xf(T,x,this)}const l=[],s=[];for(const d of this.seq)d.type===n.SAMPLER_2D_SHADOW||d.type===n.SAMPLER_CUBE_SHADOW||d.type===n.SAMPLER_2D_ARRAY_SHADOW?l.push(d):s.push(d);l.length>0&&(this.seq=l.concat(s))}setValue(n,t,i,l){const s=this.map[t];s!==void 0&&s.setValue(n,i,l)}setOptional(n,t,i){const l=t[i];l!==void 0&&this.setValue(n,i,l)}static upload(n,t,i,l){for(let s=0,d=t.length;s!==d;++s){const T=t[s],x=i[T.id];x.needsUpdate!==!1&&T.setValue(n,x.value,l)}}static seqWithValue(n,t){const i=[];for(let l=0,s=n.length;l!==s;++l){const d=n[l];d.id in t&&i.push(d)}return i}}function rr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Tf=37297;let Rf=0;function Af(e,n){const t=e.split(`
`),i=[],l=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let d=l;d<s;d++){const T=d+1;i.push(`${T===n?">":" "} ${T}: ${t[d]}`)}return i.join(`
`)}const ar=new Fe;function bf(e){et._getMatrix(ar,et.workingColorSpace,e);const n=`mat3( ${ar.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(e)){case Ir:return[n,"LinearTransferOETF"];case Xe:return[n,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function or(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const d=/ERROR: 0:(\d+)/.exec(s);if(d){const T=parseInt(d[1]);return t.toUpperCase()+`

`+s+`

`+Af(e.getShaderSource(n),T)}else return s}function Cf(e,n){const t=bf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Lf={[Vr]:"Linear",[Hr]:"Reinhard",[Gr]:"Cineon",[Br]:"ACESFilmic",[Fr]:"AgX",[Or]:"Neutral",[yr]:"Custom"};function Pf(e,n){const t=Lf[n];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gn=new Ge;function wf(){et.getLuminanceCoefficients(gn);const e=gn.x.toFixed(4),n=gn.y.toFixed(4),t=gn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Df(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fn).join(`
`)}function Uf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Nf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let l=0;l<i;l++){const s=e.getActiveAttrib(n,l),d=s.name;let T=1;s.type===e.FLOAT_MAT2&&(T=2),s.type===e.FLOAT_MAT3&&(T=3),s.type===e.FLOAT_MAT4&&(T=4),t[d]={type:s.type,location:e.getAttribLocation(n,d),locationSize:T}}return t}function fn(e){return e!==""}function sr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function lr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const If=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xn(e){return e.replace(If,yf)}function yf(e,n){const t=Ue[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Xn(t)}const Of=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cr(e){return e.replace(Of,Ff)}function Ff(e,n,t,i){let l="";for(let s=parseInt(n);s<parseInt(t);s++)l+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return l}function fr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Bf={[vn]:"SHADOWMAP_TYPE_PCF",[cn]:"SHADOWMAP_TYPE_VSM"};function Gf(e){return Bf[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hf={[Kt]:"ENVMAP_MODE_REFRACTION"};function Vf(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Hf[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Wf={[So]:"ENVMAP_BLENDING_MULTIPLY",[vo]:"ENVMAP_BLENDING_MIX",[go]:"ENVMAP_BLENDING_ADD"};function kf(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Wf[e.combine]||"ENVMAP_BLENDING_NONE"}function zf(e,n,t,i){const l=e.getContext(),s=t.defines;let d=t.vertexShader,T=t.fragmentShader;const x=Gf(t),M=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=Vf(t),C=kf(t),_=Df(t),E=Uf(s),v=l.createProgram();let I,f,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(I=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(fn).join(`
`),I.length>0&&(I+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(fn).join(`
`),f.length>0&&(f+=`
`)):(I=[fr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fn).join(`
`),f=[fr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+M:"",t.envMap?"#define "+A:"",t.envMap?"#define "+C:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ft?"#define TONE_MAPPING":"",t.toneMapping!==Ft?Ue.tonemapping_pars_fragment:"",t.toneMapping!==Ft?Pf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Cf("linearToOutputTexel",t.outputColorSpace),wf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fn).join(`
`)),d=Xn(d),d=sr(d,t),d=lr(d,t),T=Xn(T),T=sr(T,t),T=lr(T,t),d=cr(d),T=cr(T),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,I=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,f=["#define varying in",t.glslVersion===Ki?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ki?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=c+I+d,O=c+f+T,L=rr(l,l.VERTEX_SHADER,S),D=rr(l,l.FRAGMENT_SHADER,O);l.attachShader(v,L),l.attachShader(v,D),t.index0AttributeName!==void 0?l.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&l.bindAttribLocation(v,0,"position"),l.linkProgram(v);function m(b){if(e.debug.checkShaderErrors){const F=l.getProgramInfoLog(v)||"",q=l.getShaderInfoLog(L)||"",U=l.getShaderInfoLog(D)||"",W=F.trim(),J=q.trim(),Q=U.trim();let G=!0,j=!0;if(l.getProgramParameter(v,l.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(l,v,L,D);else{const K=or(l,L,"vertex"),te=or(l,D,"fragment");Je("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(v,l.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+W+`
`+K+`
`+te)}else W!==""?We("WebGLProgram: Program Info Log:",W):(J===""||Q==="")&&(j=!1);j&&(b.diagnostics={runnable:G,programLog:W,vertexShader:{log:J,prefix:I},fragmentShader:{log:Q,prefix:f}})}l.deleteShader(L),l.deleteShader(D),r=new xn(l,v),p=Nf(l,v)}let r;this.getUniforms=function(){return r===void 0&&m(this),r};let p;this.getAttributes=function(){return p===void 0&&m(this),p};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=l.getProgramParameter(v,Tf)),k},this.destroy=function(){i.releaseStatesOfProgram(this),l.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rf++,this.cacheKey=n,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=D,this}let Xf=0;class qf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const l=this._getShaderCacheForMaterial(n);return l.has(t)===!1&&(l.add(t),t.usedTimes++),l.has(i)===!1&&(l.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Kf(n),t.set(n,i)),i}}class Kf{constructor(n){this.id=Xf++,this.code=n,this.usedTimes=0}}function Yf(e){return e===Jt||e===Wn||e===kn}function Zf(e,n,t,i,l,s){const d=new mo,T=new qf,x=new Set,M=[],A=new Map,C=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(r){return x.add(r),r===0?"uv":`uv${r}`}function v(r,p,k,b,F,q){const U=b.fog,W=F.geometry,J=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?b.environment:null,Q=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,G=n.get(r.envMap||J,Q),j=_[r.type];let K=i.precision;r.precision!==null&&(K=i.getMaxPrecision(r.precision),K!==r.precision&&We("WebGLProgram.getParameters:",r.precision,"not supported, using",K,"instead."));const te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=te!==void 0?te.length:0;let xe=0;W.morphAttributes.position!==void 0&&(xe=1),W.morphAttributes.normal!==void 0&&(xe=2),W.morphAttributes.color!==void 0&&(xe=3);let Ve,X,pe,ve;if(j){const fe=Ut[j];Ve=fe.vertexShader,X=fe.fragmentShader}else{Ve=r.vertexShader,X=r.fragmentShader;const fe=T.getVertexShaderStage(r),De=T.getFragmentShaderStage(r);T.update(r,fe,De),pe=fe.id,ve=De.id}const be=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),Ie=F.isInstancedMesh===!0,ht=F.isBatchedMesh===!0,Le=!!r.map,qe=!!r.matcap,Ye=!!G,ye=Ye&&G.isPMREMTexture===!0,ct=!!r.aoMap,tt=!!r.lightMap,Et=!!r.bumpMap&&r.wireframe===!1,Ze=!!r.normalMap,bt=!!r.displacementMap,ft=!!r.emissiveMap,vt=!!r.metalnessMap,Mt=!!r.roughnessMap,xt=r.anisotropy>0,R=r.clearcoat>0,Tt=r.diffuseRoughness>0,$e=r.dispersion>0,Qe=r.retroreflectivity>0,re=r.iridescence>0,rt=r.sheen>0,Re=r.transmission>0,Pe=xt&&!!r.anisotropyMap,u=R&&!!r.clearcoatMap,a=R&&!!r.clearcoatNormalMap,P=R&&!!r.clearcoatRoughnessMap,Y=Tt&&!!r.diffuseRoughnessMap,z=re&&!!r.iridescenceMap,ne=re&&!!r.iridescenceThicknessMap,ae=rt&&!!r.sheenColorMap,H=rt&&!!r.sheenRoughnessMap,V=!!r.specularMap,ie=!!r.specularColorMap,me=!!r.specularIntensityMap,h=Re&&!!r.transmissionMap,B=Re&&!!r.thicknessMap,Z=!!r.gradientMap,ee=!!r.alphaMap,le=r.alphaTest>0,ce=!!r.alphaHash,Ae=!!r.extensions;let $=Ft;r.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&($=e.toneMapping);const we=ye?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ee={shaderID:j,shaderType:r.type,shaderName:r.name,vertexShader:Ve,fragmentShader:X,defines:r.defines,customVertexShaderID:pe,customFragmentShaderID:ve,isRawShaderMaterial:r.isRawShaderMaterial===!0,glslVersion:r.glslVersion,precision:K,batching:ht,batchingColor:ht&&F._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&F.instanceColor!==null,instancingMorph:Ie&&F.morphTexture!==null,outputColorSpace:be===null?e.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!r.alphaToCoverage,map:Le,matcap:qe,envMap:Ye,envMapMode:Ye&&G.mapping,envMapPMREM:ye,envMapMaxLod:ye?we.length-1:null,envMapSize:ye?we[0].width:null,aoMap:ct,lightMap:tt,bumpMap:Et,normalMap:Ze,displacementMap:bt,emissiveMap:ft,normalMapObjectSpace:Ze&&r.normalMapType===ro,normalMapTangentSpace:Ze&&r.normalMapType===mi,packedNormalMap:Ze&&r.normalMapType===mi&&Yf(r.normalMap.format),metalnessMap:vt,roughnessMap:Mt,anisotropy:xt,anisotropyMap:Pe,clearcoat:R,clearcoatMap:u,clearcoatNormalMap:a,clearcoatRoughnessMap:P,diffuseRoughness:Tt,diffuseRoughnessMap:Y,dispersion:$e,retroreflection:Qe,iridescence:re,iridescenceMap:z,iridescenceThicknessMap:ne,sheen:rt,sheenColorMap:ae,sheenRoughnessMap:H,specularMap:V,specularColorMap:ie,specularIntensityMap:me,transmission:Re,transmissionMap:h,thicknessMap:B,gradientMap:Z,opaque:r.transparent===!1&&r.blending===Sn&&r.alphaToCoverage===!1,alphaMap:ee,alphaTest:le,alphaHash:ce,combine:r.combine,mapUv:Le&&E(r.map.channel),aoMapUv:ct&&E(r.aoMap.channel),lightMapUv:tt&&E(r.lightMap.channel),bumpMapUv:Et&&E(r.bumpMap.channel),normalMapUv:Ze&&E(r.normalMap.channel),displacementMapUv:bt&&E(r.displacementMap.channel),emissiveMapUv:ft&&E(r.emissiveMap.channel),metalnessMapUv:vt&&E(r.metalnessMap.channel),roughnessMapUv:Mt&&E(r.roughnessMap.channel),anisotropyMapUv:Pe&&E(r.anisotropyMap.channel),clearcoatMapUv:u&&E(r.clearcoatMap.channel),clearcoatNormalMapUv:a&&E(r.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&E(r.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&E(r.diffuseRoughnessMap.channel),iridescenceMapUv:z&&E(r.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&E(r.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&E(r.sheenColorMap.channel),sheenRoughnessMapUv:H&&E(r.sheenRoughnessMap.channel),specularMapUv:V&&E(r.specularMap.channel),specularColorMapUv:ie&&E(r.specularColorMap.channel),specularIntensityMapUv:me&&E(r.specularIntensityMap.channel),transmissionMapUv:h&&E(r.transmissionMap.channel),thicknessMapUv:B&&E(r.thicknessMap.channel),alphaMapUv:ee&&E(r.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ze||xt),vertexNormals:!!W.attributes.normal,vertexColors:r.vertexColors,vertexAlphas:r.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(Le||ee),fog:!!U,useFog:r.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:r.wireframe===!1&&(r.flatShading===!0||W.attributes.normal===void 0&&Ze===!1&&(r.isMeshLambertMaterial||r.isMeshPhongMaterial||r.isMeshStandardMaterial||r.isMeshPhysicalMaterial)),sizeAttenuation:r.sizeAttenuation===!0,logarithmicDepthBuffer:C,reversedDepthBuffer:he,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:xe,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(fe=>fe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:r.dithering,shadowMapEnabled:e.shadowMap.enabled&&k.length>0,shadowMapType:e.shadowMap.type,toneMapping:$,decodeVideoTexture:Le&&r.map.isVideoTexture===!0&&et.getTransfer(r.map.colorSpace)===Xe,decodeVideoTextureEmissive:ft&&r.emissiveMap.isVideoTexture===!0&&et.getTransfer(r.emissiveMap.colorSpace)===Xe,premultipliedAlpha:r.premultipliedAlpha,doubleSided:r.side===Ot,flipSided:r.side===St,useDepthPacking:r.depthPacking>=0,depthPacking:r.depthPacking||0,index0AttributeName:r.index0AttributeName,extensionClipCullDistance:Ae&&r.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&r.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:r.customProgramCacheKey()};return Ee.vertexUv1s=x.has(1),Ee.vertexUv2s=x.has(2),Ee.vertexUv3s=x.has(3),x.clear(),Ee}function I(r){const p=[];if(r.shaderID?p.push(r.shaderID):(p.push(r.customVertexShaderID),p.push(r.customFragmentShaderID)),r.defines!==void 0)for(const k in r.defines)p.push(k),p.push(r.defines[k]);return r.isRawShaderMaterial===!1&&(f(p,r),c(p,r)),p.push(r.customProgramCacheKey),p.join()}function f(r,p){r.push(p.precision),r.push(p.outputColorSpace),r.push(p.envMapMode),r.push(p.envMapPMREM),r.push(p.envMapMaxLod),r.push(p.envMapSize),r.push(p.mapUv),r.push(p.alphaMapUv),r.push(p.lightMapUv),r.push(p.aoMapUv),r.push(p.bumpMapUv),r.push(p.normalMapUv),r.push(p.displacementMapUv),r.push(p.emissiveMapUv),r.push(p.metalnessMapUv),r.push(p.roughnessMapUv),r.push(p.anisotropyMapUv),r.push(p.clearcoatMapUv),r.push(p.clearcoatNormalMapUv),r.push(p.clearcoatRoughnessMapUv),r.push(p.diffuseRoughnessMapUv),r.push(p.iridescenceMapUv),r.push(p.iridescenceThicknessMapUv),r.push(p.sheenColorMapUv),r.push(p.sheenRoughnessMapUv),r.push(p.specularMapUv),r.push(p.specularColorMapUv),r.push(p.specularIntensityMapUv),r.push(p.transmissionMapUv),r.push(p.thicknessMapUv),r.push(p.combine),r.push(p.fogExp2),r.push(p.sizeAttenuation),r.push(p.morphTargetsCount),r.push(p.numSunLights),r.push(p.numDirLights),r.push(p.numPointLights),r.push(p.numSpotLights),r.push(p.numSpotLightMaps),r.push(p.numHemiLights),r.push(p.numRectAreaLights),r.push(p.numSunLightShadows),r.push(p.numDirLightShadows),r.push(p.numPointLightShadows),r.push(p.numSpotLightShadows),r.push(p.numSpotLightShadowsWithMaps),r.push(p.numLightProbeGrids),r.push(p.shadowMapType),r.push(p.toneMapping),r.push(p.numClippingPlanes),r.push(p.numClipIntersection),r.push(p.depthPacking)}function c(r,p){d.disableAll(),p.instancing&&d.enable(0),p.instancingColor&&d.enable(1),p.instancingMorph&&d.enable(2),p.matcap&&d.enable(3),p.envMap&&d.enable(4),p.normalMapObjectSpace&&d.enable(5),p.normalMapTangentSpace&&d.enable(6),p.clearcoat&&d.enable(7),p.iridescence&&d.enable(8),p.alphaTest&&d.enable(9),p.vertexColors&&d.enable(10),p.vertexAlphas&&d.enable(11),p.vertexUv1s&&d.enable(12),p.vertexUv2s&&d.enable(13),p.vertexUv3s&&d.enable(14),p.vertexTangents&&d.enable(15),p.anisotropy&&d.enable(16),p.alphaHash&&d.enable(17),p.batching&&d.enable(18),p.dispersion&&d.enable(19),p.retroreflection&&d.enable(24),p.diffuseRoughness&&d.enable(25),p.batchingColor&&d.enable(20),p.gradientMap&&d.enable(21),p.packedNormalMap&&d.enable(22),p.vertexNormals&&d.enable(23),r.push(d.mask),d.disableAll(),p.fog&&d.enable(0),p.useFog&&d.enable(1),p.flatShading&&d.enable(2),p.logarithmicDepthBuffer&&d.enable(3),p.reversedDepthBuffer&&d.enable(4),p.skinning&&d.enable(5),p.morphTargets&&d.enable(6),p.morphNormals&&d.enable(7),p.morphColors&&d.enable(8),p.premultipliedAlpha&&d.enable(9),p.shadowMapEnabled&&d.enable(10),p.doubleSided&&d.enable(11),p.flipSided&&d.enable(12),p.useDepthPacking&&d.enable(13),p.dithering&&d.enable(14),p.transmission&&d.enable(15),p.sheen&&d.enable(16),p.opaque&&d.enable(17),p.pointsUvs&&d.enable(18),p.decodeVideoTexture&&d.enable(19),p.decodeVideoTextureEmissive&&d.enable(20),p.alphaToCoverage&&d.enable(21),p.numLightProbeGrids>0&&d.enable(22),p.hasPositionAttribute&&d.enable(23),r.push(d.mask)}function S(r){const p=_[r.type];let k;if(p){const b=Ut[p];k=io.clone(b.uniforms)}else k=r.uniforms;return k}function O(r,p){let k=A.get(p);return k!==void 0?++k.usedTimes:(k=new zf(e,p,r,l),M.push(k),A.set(p,k)),k}function L(r){if(--r.usedTimes===0){const p=M.indexOf(r);M[p]=M[M.length-1],M.pop(),A.delete(r.cacheKey),r.destroy()}}function D(r){T.remove(r)}function m(){T.dispose()}return{getParameters:v,getProgramCacheKey:I,getUniforms:S,acquireProgram:O,releaseProgram:L,releaseShaderCache:D,programs:M,dispose:m}}function $f(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let T=e.get(d);return T===void 0&&(T={},e.set(d,T)),T}function i(d){e.delete(d)}function l(d,T,x){e.get(d)[T]=x}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:l,dispose:s}}function Qf(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function dr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function ur(){const e=[];let n=0;const t=[],i=[],l=[];function s(){n=0,t.length=0,i.length=0,l.length=0}function d(_){let E=0;return _.isInstancedMesh&&(E+=2),_.isSkinnedMesh&&(E+=1),E}function T(_,E,v,I,f,c){let S=e[n];return S===void 0?(S={id:_.id,object:_,geometry:E,material:v,materialVariant:d(_),groupOrder:I,renderOrder:_.renderOrder,z:f,group:c},e[n]=S):(S.id=_.id,S.object=_,S.geometry=E,S.material=v,S.materialVariant=d(_),S.groupOrder=I,S.renderOrder=_.renderOrder,S.z=f,S.group=c),n++,S}function x(_,E,v,I,f,c,S){S.reversedDepth===!0&&(f=-f);const O=T(_,E,v,I,f,c);v.transmission>0?i.push(O):v.transparent===!0?l.push(O):t.push(O)}function M(_,E,v,I,f,c){const S=T(_,E,v,I,f,c);v.transmission>0?i.unshift(S):v.transparent===!0?l.unshift(S):t.unshift(S)}function A(_,E){t.length>1&&t.sort(_||Qf),i.length>1&&i.sort(E||dr),l.length>1&&l.sort(E||dr)}function C(){for(let _=n,E=e.length;_<E;_++){const v=e[_];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:l,init:s,push:x,unshift:M,finish:C,sort:A}}function Jf(){let e=new WeakMap;function n(i,l){const s=e.get(i);let d;return s===void 0?(d=new ur,e.set(i,[d])):l>=s.length?(d=new ur,s.push(d)):d=s[l],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function jf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Ge,color:new je};break;case"SpotLight":t={position:new Ge,direction:new Ge,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ge,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ge,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new Ge,halfWidth:new Ge,halfHeight:new Ge};break}return e[n.id]=t,t}}}function ed(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let td=0;function nd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function id(e){const n=new jf,t=ed(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new Ge,s=new $t,d=new $t;function T(M){let A=0,C=0,_=0,E=0,v=0,I=0,f=0,c=0,S=0,O=0,L=0,D=0,m=0,r=0,p=0,k=0;M.sort(nd);for(let F=0,q=M.length;F<q;F++){const U=M[F],W=U.color,J=U.intensity,Q=U.distance;let G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Jt?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)A+=W.r*J,C+=W.g*J,_+=W.b*J;else if(U.isSunLight){const j=n.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const K=U.shadow,te=t.get(U);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[v]=te,i.sunShadowMap[v]=G;const Me=K.getViewportCount();for(let xe=0;xe<Me;xe++)i.sunShadowMatrix[I+xe]=K.getMatrix(xe),i.sunShadowCascade[I+xe]=K._cascadeData[xe];I+=Me,v++}i.sun[E]=j,E++}else if(U.isDirectionalLight){const j=n.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const K=U.shadow,te=t.get(U);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.directionalShadow[f]=te,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=U.shadow.matrix,D++}i.directional[f]=j,f++}else if(U.isSpotLight){const j=n.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(W).multiplyScalar(J),j.distance=Q,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,i.spot[S]=j;const K=U.shadow;if(U.map&&(i.spotLightMap[p]=U.map,p++,K.updateMatrices(U),U.castShadow&&k++),i.spotLightMatrix[S]=K.matrix,U.castShadow){const te=t.get(U);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.spotShadow[S]=te,i.spotShadowMap[S]=G,r++}S++}else if(U.isRectAreaLight){const j=n.get(U);j.color.copy(W).multiplyScalar(J),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),i.rectArea[O]=j,O++}else if(U.isPointLight){const j=n.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){const K=U.shadow,te=t.get(U);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,i.pointShadow[c]=te,i.pointShadowMap[c]=G,i.pointShadowMatrix[c]=U.shadow.matrix,m++}i.point[c]=j,c++}else if(U.isHemisphereLight){const j=n.get(U);j.skyColor.copy(U.color).multiplyScalar(J),j.groundColor.copy(U.groundColor).multiplyScalar(J),i.hemi[L]=j,L++}}O>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=C,i.ambient[2]=_;const b=i.hash;(b.sunLength!==E||b.directionalLength!==f||b.pointLength!==c||b.spotLength!==S||b.rectAreaLength!==O||b.hemiLength!==L||b.numSunShadows!==v||b.numDirectionalShadows!==D||b.numPointShadows!==m||b.numSpotShadows!==r||b.numSpotMaps!==p)&&(i.sun.length=E,i.directional.length=f,i.spot.length=S,i.rectArea.length=O,i.point.length=c,i.hemi.length=L,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=I,i.sunShadowCascade.length=I,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=m,i.pointShadowMap.length=m,i.pointShadowMatrix.length=m,i.spotShadow.length=r,i.spotShadowMap.length=r,i.spotLightMatrix.length=r+p-k,i.spotLightMap.length=p,i.numSpotLightShadowsWithMaps=k,b.sunLength=E,b.directionalLength=f,b.pointLength=c,b.spotLength=S,b.rectAreaLength=O,b.hemiLength=L,b.numSunShadows=v,b.numDirectionalShadows=D,b.numPointShadows=m,b.numSpotShadows=r,b.numSpotMaps=p,i.version=td++)}function x(M,A){let C=0,_=0,E=0,v=0,I=0,f=0;const c=A.matrixWorldInverse;for(let S=0,O=M.length;S<O;S++){const L=M[S];if(L.isSunLight){const D=i.sun[C];D.direction.setFromMatrixPosition(L.matrixWorld),D.direction.transformDirection(c),C++}else if(L.isDirectionalLight){const D=i.directional[_];D.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(c),_++}else if(L.isSpotLight){const D=i.spot[v];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(c),D.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(c),v++}else if(L.isRectAreaLight){const D=i.rectArea[I];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(c),d.identity(),s.copy(L.matrixWorld),s.premultiply(c),d.extractRotation(s),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),I++}else if(L.isPointLight){const D=i.point[E];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(c),E++}else if(L.isHemisphereLight){const D=i.hemi[f];D.direction.setFromMatrixPosition(L.matrixWorld),D.direction.transformDirection(c),f++}}}return{setup:T,setupView:x,state:i}}function pr(e){const n=new id(e),t=[],i=[],l=[];function s(C){A.camera=C,t.length=0,i.length=0,l.length=0}function d(C){C.isLightProbeGrid?l.push(C):t.push(C)}function T(C){i.push(C)}function x(){n.setup(t),l.sort((C,_)=>C.priority-_.priority||C.id-_.id)}function M(C){n.setupView(t,C)}const A={lightsArray:t,shadowsArray:i,lightProbeGridArray:l,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:A,setupLights:x,setupLightsView:M,pushLight:d,pushShadow:T}}function rd(e){let n=new WeakMap;function t(l,s=0){const d=n.get(l);let T;return d===void 0?(T=new pr(e),n.set(l,[T])):s>=d.length?(T=new pr(e),d.push(T)):T=d[s],T}function i(){n=new WeakMap}return{get:t,dispose:i}}const ad=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,od=`uniform sampler2D shadow_pass;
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
}`,sd=[new Ge(1,0,0),new Ge(-1,0,0),new Ge(0,1,0),new Ge(0,-1,0),new Ge(0,0,1),new Ge(0,0,-1)],ld=[new Ge(0,-1,0),new Ge(0,-1,0),new Ge(0,0,1),new Ge(0,0,-1),new Ge(0,-1,0),new Ge(0,-1,0)],hr=new $t,sn=new Ge,Gn=new Ge;function cd(e,n,t){let i=new _r;const l=new gt,s=new gt,d=new _t,T=new Ba,x=new Ga,M={},A=t.maxTextureSize,C={[un]:St,[St]:un,[Ot]:Ot},_=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:ad,fragmentShader:od}),E=_.clone();E.defines.HORIZONTAL_PASS=1;const v=new qn;v.setAttribute("position",new Er(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const I=new Xt(v,_),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vn;let c=this.type;this.render=function(m,r,p){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||m.length===0)return;this.type===Ha&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vn);const k=e.getRenderTarget(),b=e.getActiveCubeFace(),F=e.getActiveMipmapLevel(),q=e.state;q.setBlending(Zt),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const U=c!==this.type;U&&r.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(J=>J.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,J=m.length;W<J;W++){const Q=m[W],G=Q.shadow;if(G===void 0){We("WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;l.copy(G.mapSize);const j=G.getFrameExtents();l.multiply(j),s.copy(G.mapSize),(l.x>A||l.y>A)&&(l.x>A&&(s.x=Math.floor(A/j.x),l.x=s.x*j.x,G.mapSize.x=s.x),l.y>A&&(s.y=Math.floor(A/j.y),l.y=s.y*j.y,G.mapSize.y=s.y));const K=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===cn){if(Q.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new yt(l.x,l.y,{format:Jt,type:Bt,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),G.map.texture.name=Q.name+".shadowMap",G.map.depthTexture=new pn(l.x,l.y,It),G.map.depthTexture.name=Q.name+".shadowMapDepth",G.map.depthTexture.format=jt,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=At,G.map.depthTexture.magFilter=At}else Q.isPointLight?(G.map=new Yn(l.x),G.map.depthTexture=new Mr(l.x,qt)):(G.map=new yt(l.x,l.y),G.map.depthTexture=new pn(l.x,l.y,qt)),G.map.depthTexture.name=Q.name+".shadowMap",G.map.depthTexture.format=jt,this.type===vn?(G.map.depthTexture.compareFunction=K?gr:vr,G.map.depthTexture.minFilter=Pt,G.map.depthTexture.magFilter=Pt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=At,G.map.depthTexture.magFilter=At);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==l.x||G.map.height!==l.y)&&G.map.setSize(l.x,l.y);const te=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Q.isPointLight!==!0&&G.updateMatrices(Q,p);const Me=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:p.layers;for(let xe=0;xe<te;xe++){const Ve=G.getCamera(xe);if(Q.isPointLight){const X=G.camera,pe=G.matrix,ve=Q.distance||X.far;ve!==X.far&&(X.far=ve,X.updateProjectionMatrix()),sn.setFromMatrixPosition(Q.matrixWorld),X.position.copy(sn),Gn.copy(X.position),Gn.add(sd[xe]),X.up.copy(ld[xe]),X.lookAt(Gn),X.updateMatrixWorld(),pe.makeTranslation(-sn.x,-sn.y,-sn.z),hr.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(hr,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,xe),e.clear();else{xe===0&&(e.setRenderTarget(G.map),e.clear());const X=G.getViewport(xe);d.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),q.viewport(d)}i=G.getFrustum(xe),L(r,p,Ve,Q,Me,this.type)}G.isPointLightShadow!==!0&&this.type===cn&&S(G,p),G.needsUpdate=!1}c=this.type,f.needsUpdate=!1,e.setRenderTarget(k,b,F)};function S(m,r){const p=n.update(I);_.defines.VSM_SAMPLES!==m.blurSamples&&(_.defines.VSM_SAMPLES=m.blurSamples,E.defines.VSM_SAMPLES=m.blurSamples,_.needsUpdate=!0,E.needsUpdate=!0),m.mapPass===null?m.mapPass=new yt(l.x,l.y,{format:Jt,type:Bt}):(m.mapPass.width!==m.map.width||m.mapPass.height!==m.map.height)&&m.mapPass.setSize(m.map.width,m.map.height),_.uniforms.shadow_pass.value=m.map.depthTexture,_.uniforms.resolution.value.set(m.map.width,m.map.height),_.uniforms.radius.value=m.radius,e.setRenderTarget(m.mapPass),e.clear(),e.renderBufferDirect(r,null,p,_,I,null),E.uniforms.shadow_pass.value=m.mapPass.texture,E.uniforms.resolution.value.set(m.map.width,m.map.height),E.uniforms.radius.value=m.radius,e.setRenderTarget(m.map),e.clear(),e.renderBufferDirect(r,null,p,E,I,null)}function O(m,r,p,k){let b=null;const F=p.isPointLight===!0?m.customDistanceMaterial:m.customDepthMaterial;if(F!==void 0)b=F;else if(b=p.isPointLight===!0?x:T,e.localClippingEnabled&&r.clipShadows===!0&&Array.isArray(r.clippingPlanes)&&r.clippingPlanes.length!==0||r.displacementMap&&r.displacementScale!==0||r.alphaMap&&r.alphaTest>0||r.map&&r.alphaTest>0||r.alphaToCoverage===!0){const q=b.uuid,U=r.uuid;let W=M[q];W===void 0&&(W={},M[q]=W);let J=W[U];J===void 0&&(J=b.clone(),W[U]=J,r.addEventListener("dispose",D)),b=J}if(b.visible=r.visible,b.wireframe=r.wireframe,k===cn?b.side=r.shadowSide!==null?r.shadowSide:r.side:b.side=r.shadowSide!==null?r.shadowSide:C[r.side],b.alphaMap=r.alphaMap,b.alphaTest=r.alphaToCoverage===!0?.5:r.alphaTest,b.map=r.map,b.clipShadows=r.clipShadows,b.clippingPlanes=r.clippingPlanes,b.clipIntersection=r.clipIntersection,b.displacementMap=r.displacementMap,b.displacementScale=r.displacementScale,b.displacementBias=r.displacementBias,b.wireframeLinewidth=r.wireframeLinewidth,b.linewidth=r.linewidth,p.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const q=e.properties.get(b);q.light=p}return b}function L(m,r,p,k,b,F){if(m.visible===!1)return;if(m.layers.test(b)&&(m.isMesh||m.isLine||m.isPoints)&&(m.castShadow||m.receiveShadow&&F===cn)&&(!m.frustumCulled||m.intersectsFrustum(i))){m.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,m.matrixWorld);const W=n.update(m),J=m.material;if(Array.isArray(J)){const Q=W.groups;for(let G=0,j=Q.length;G<j;G++){const K=Q[G],te=J[K.materialIndex];if(te&&te.visible){const Me=O(m,te,k,F);m.onBeforeShadow(e,m,r,p,W,Me,K),e.renderBufferDirect(p,null,W,Me,m,K),m.onAfterShadow(e,m,r,p,W,Me,K)}}}else if(J.visible){const Q=O(m,J,k,F);m.onBeforeShadow(e,m,r,p,W,Q,null),e.renderBufferDirect(p,null,W,Q,m,null),m.onAfterShadow(e,m,r,p,W,Q,null)}}const U=m.children;for(let W=0,J=U.length;W<J;W++)L(U[W],r,p,k,b,F)}function D(m){m.target.removeEventListener("dispose",D);for(const p in M){const k=M[p],b=m.target.uuid;b in k&&(k[b].dispose(),delete k[b])}}}function fd(e,n){function t(){let h=!1;const B=new _t;let Z=null;const ee=new _t(0,0,0,0);return{setMask:function(le){Z!==le&&!h&&(e.colorMask(le,le,le,le),Z=le)},setLocked:function(le){h=le},setClear:function(le,ce,Ae,$,we){we===!0&&(le*=$,ce*=$,Ae*=$),B.set(le,ce,Ae,$),ee.equals(B)===!1&&(e.clearColor(le,ce,Ae,$),ee.copy(B))},reset:function(){h=!1,Z=null,ee.set(-1,0,0,0)}}}function i(){let h=!1,B=!1,Z=null,ee=null,le=null;return{setReversed:function(ce){if(B!==ce){const Ae=n.get("EXT_clip_control");ce?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),B=ce;const $=le;le=null,this.setClear($)}},getReversed:function(){return B},setTest:function(ce){ce?he(e.DEPTH_TEST):Ie(e.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!h&&(e.depthMask(ce),Z=ce)},setFunc:function(ce){if(B&&(ce=xo[ce]),ee!==ce){switch(ce){case ja:e.depthFunc(e.NEVER);break;case Ja:e.depthFunc(e.ALWAYS);break;case Qa:e.depthFunc(e.LESS);break;case li:e.depthFunc(e.LEQUAL);break;case $a:e.depthFunc(e.EQUAL);break;case Za:e.depthFunc(e.GEQUAL);break;case Ya:e.depthFunc(e.GREATER);break;case Ka:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ee=ce}},setLocked:function(ce){h=ce},setClear:function(ce){le!==ce&&(le=ce,B&&(ce=1-ce),e.clearDepth(ce))},reset:function(){h=!1,Z=null,ee=null,le=null,B=!1}}}function l(){let h=!1,B=null,Z=null,ee=null,le=null,ce=null,Ae=null,$=null,we=null;return{setTest:function(Ee){h||(Ee?he(e.STENCIL_TEST):Ie(e.STENCIL_TEST))},setMask:function(Ee){B!==Ee&&!h&&(e.stencilMask(Ee),B=Ee)},setFunc:function(Ee,fe,De){(Z!==Ee||ee!==fe||le!==De)&&(e.stencilFunc(Ee,fe,De),Z=Ee,ee=fe,le=De)},setOp:function(Ee,fe,De){(ce!==Ee||Ae!==fe||$!==De)&&(e.stencilOp(Ee,fe,De),ce=Ee,Ae=fe,$=De)},setLocked:function(Ee){h=Ee},setClear:function(Ee){we!==Ee&&(e.clearStencil(Ee),we=Ee)},reset:function(){h=!1,B=null,Z=null,ee=null,le=null,ce=null,Ae=null,$=null,we=null}}}const s=new t,d=new i,T=new l;let x={};const M=new WeakMap;let A={},C={},_={},E=new WeakMap,v=[],I=null,f=!1,c=null,S=null,O=null,L=null,D=null,m=null,r=null,p=new je(0,0,0),k=0,b=!1,F=null,q=null,U=null,W=null,J=null;const Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=j>=2);let te=null,Me={};const xe=e.getParameter(e.SCISSOR_BOX),Ve=e.getParameter(e.VIEWPORT),X=new _t().fromArray(xe),pe=new _t().fromArray(Ve);function ve(h,B,Z,ee){const le=new Uint8Array(4),ce=e.createTexture();e.bindTexture(h,ce),e.texParameteri(h,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(h,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<Z;Ae++)h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY?e.texImage3D(B,0,e.RGBA,1,1,ee,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(B+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return ce}const be={};be[e.TEXTURE_2D]=ve(e.TEXTURE_2D,e.TEXTURE_2D,1),be[e.TEXTURE_CUBE_MAP]=ve(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[e.TEXTURE_2D_ARRAY]=ve(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),be[e.TEXTURE_3D]=ve(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),d.setClear(1),T.setClear(0),he(e.DEPTH_TEST),d.setFunc(li),Ze(!1),bt(di),he(e.CULL_FACE),tt(Zt);function he(h){A[h]!==!0&&(e.enable(h),A[h]=!0)}function Ie(h){A[h]!==!1&&(e.disable(h),A[h]=!1)}function ht(h,B){return h===e.FRAMEBUFFER?_[e.DRAW_FRAMEBUFFER]===B&&_[e.READ_FRAMEBUFFER]===B?!1:(e.bindFramebuffer(e.FRAMEBUFFER,B),_[e.DRAW_FRAMEBUFFER]=B,_[e.READ_FRAMEBUFFER]=B,!0):_[h]===B?!1:(e.bindFramebuffer(h,B),_[h]=B,!0)}function Le(h){return h===e.FRAMEBUFFER&&(h=e.DRAW_FRAMEBUFFER),_[h]||null}function qe(h,B){let Z=v,ee=!1;if(h){Z=E.get(B),Z===void 0&&(Z=[],E.set(B,Z));const le=h.textures;if(Z.length!==le.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,Ae=le.length;ce<Ae;ce++)Z[ce]=e.COLOR_ATTACHMENT0+ce;Z.length=le.length,ee=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,ee=!0);ee&&e.drawBuffers(Z)}function Ye(h){return I!==h?(e.useProgram(h),I=h,!0):!1}const ye={[on]:e.FUNC_ADD,[pa]:e.FUNC_SUBTRACT,[ua]:e.FUNC_REVERSE_SUBTRACT};ye[To]=e.MIN,ye[Ro]=e.MAX;const ct={[La]:e.ZERO,[Ca]:e.ONE,[ba]:e.SRC_COLOR,[Aa]:e.SRC_ALPHA,[Ra]:e.SRC_ALPHA_SATURATE,[Ta]:e.DST_COLOR,[xa]:e.DST_ALPHA,[Ma]:e.ONE_MINUS_SRC_COLOR,[Ea]:e.ONE_MINUS_SRC_ALPHA,[Sa]:e.ONE_MINUS_DST_COLOR,[va]:e.ONE_MINUS_DST_ALPHA,[ga]:e.CONSTANT_COLOR,[_a]:e.ONE_MINUS_CONSTANT_COLOR,[ma]:e.CONSTANT_ALPHA,[ha]:e.ONE_MINUS_CONSTANT_ALPHA};function tt(h,B,Z,ee,le,ce,Ae,$,we,Ee){if(h===Zt){f===!0&&(Ie(e.BLEND),f=!1);return}if(f===!1&&(he(e.BLEND),f=!0),h!==no){if(h!==c||Ee!==b){if((S!==on||D!==on)&&(e.blendEquation(e.FUNC_ADD),S=on,D=on),Ee)switch(h){case Sn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case hi:e.blendFunc(e.ONE,e.ONE);break;case pi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ui:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Je("WebGLState: Invalid blending: ",h);break}else switch(h){case Sn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case hi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case pi:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ui:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",h);break}O=null,L=null,m=null,r=null,p.set(0,0,0),k=0,c=h,b=Ee}return}le=le||B,ce=ce||Z,Ae=Ae||ee,(B!==S||le!==D)&&(e.blendEquationSeparate(ye[B],ye[le]),S=B,D=le),(Z!==O||ee!==L||ce!==m||Ae!==r)&&(e.blendFuncSeparate(ct[Z],ct[ee],ct[ce],ct[Ae]),O=Z,L=ee,m=ce,r=Ae),($.equals(p)===!1||we!==k)&&(e.blendColor($.r,$.g,$.b,we),p.copy($),k=we),c=h,b=!1}function Et(h,B){h.side===Ot?Ie(e.CULL_FACE):he(e.CULL_FACE);let Z=h.side===St;B&&(Z=!Z),Ze(Z),h.blending===Sn&&h.transparent===!1?tt(Zt):tt(h.blending,h.blendEquation,h.blendSrc,h.blendDst,h.blendEquationAlpha,h.blendSrcAlpha,h.blendDstAlpha,h.blendColor,h.blendAlpha,h.premultipliedAlpha),d.setFunc(h.depthFunc),d.setTest(h.depthTest),d.setMask(h.depthWrite),s.setMask(h.colorWrite);const ee=h.stencilWrite;T.setTest(ee),ee&&(T.setMask(h.stencilWriteMask),T.setFunc(h.stencilFunc,h.stencilRef,h.stencilFuncMask),T.setOp(h.stencilFail,h.stencilZFail,h.stencilZPass)),vt(h.polygonOffset,h.polygonOffsetFactor,h.polygonOffsetUnits),h.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(h){F!==h&&(h?e.frontFace(e.CW):e.frontFace(e.CCW),F=h)}function bt(h){h!==eo?(he(e.CULL_FACE),h!==q&&(h===di?e.cullFace(e.BACK):h===to?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ie(e.CULL_FACE),q=h}function ft(h){h!==U&&(G&&e.lineWidth(h),U=h)}function vt(h,B,Z){h?(he(e.POLYGON_OFFSET_FILL),(W!==B||J!==Z)&&(W=B,J=Z,d.getReversed()&&(B=-B,Z=-Z),e.polygonOffset(B,Z))):Ie(e.POLYGON_OFFSET_FILL)}function Mt(h){h?he(e.SCISSOR_TEST):Ie(e.SCISSOR_TEST)}function xt(h){h===void 0&&(h=e.TEXTURE0+Q-1),te!==h&&(e.activeTexture(h),te=h)}function R(h,B,Z){Z===void 0&&(te===null?Z=e.TEXTURE0+Q-1:Z=te);let ee=Me[Z];ee===void 0&&(ee={type:void 0,texture:void 0},Me[Z]=ee),(ee.type!==h||ee.texture!==B)&&(te!==Z&&(e.activeTexture(Z),te=Z),e.bindTexture(h,B||be[h]),ee.type=h,ee.texture=B)}function Tt(){const h=Me[te];h!==void 0&&h.type!==void 0&&(e.bindTexture(h.type,null),h.type=void 0,h.texture=void 0)}function $e(){try{e.compressedTexImage2D(...arguments)}catch(h){Je("WebGLState:",h)}}function Qe(){try{e.compressedTexImage3D(...arguments)}catch(h){Je("WebGLState:",h)}}function re(){try{e.texSubImage2D(...arguments)}catch(h){Je("WebGLState:",h)}}function rt(){try{e.texSubImage3D(...arguments)}catch(h){Je("WebGLState:",h)}}function Re(){try{e.compressedTexSubImage2D(...arguments)}catch(h){Je("WebGLState:",h)}}function Pe(){try{e.compressedTexSubImage3D(...arguments)}catch(h){Je("WebGLState:",h)}}function u(){try{e.texStorage2D(...arguments)}catch(h){Je("WebGLState:",h)}}function a(){try{e.texStorage3D(...arguments)}catch(h){Je("WebGLState:",h)}}function P(){try{e.texImage2D(...arguments)}catch(h){Je("WebGLState:",h)}}function Y(){try{e.texImage3D(...arguments)}catch(h){Je("WebGLState:",h)}}function z(h){return C[h]!==void 0?C[h]:e.getParameter(h)}function ne(h,B){C[h]!==B&&(e.pixelStorei(h,B),C[h]=B)}function ae(h){X.equals(h)===!1&&(e.scissor(h.x,h.y,h.z,h.w),X.copy(h))}function H(h){pe.equals(h)===!1&&(e.viewport(h.x,h.y,h.z,h.w),pe.copy(h))}function V(h,B){let Z=M.get(B);Z===void 0&&(Z=new WeakMap,M.set(B,Z));let ee=Z.get(h);ee===void 0&&(ee=e.getUniformBlockIndex(B,h.name),e.uniformBlockBinding(B,ee,ee),Z.set(h,ee))}function ie(h,B,Z){const le=M.get(B).get(h);x[le]!==Z&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,Z),x[le]=Z)}function me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),A={},C={},te=null,Me={},_={},x={},E=new WeakMap,v=[],I=null,f=!1,c=null,S=null,O=null,L=null,D=null,m=null,r=null,p=new je(0,0,0),k=0,b=!1,F=null,q=null,U=null,W=null,J=null,X.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),s.reset(),d.reset(),T.reset()}return{buffers:{color:s,depth:d,stencil:T},enable:he,disable:Ie,bindFramebuffer:ht,getBoundFramebuffer:Le,drawBuffers:qe,useProgram:Ye,setBlending:tt,setMaterial:Et,setFlipSided:Ze,setCullFace:bt,setLineWidth:ft,setPolygonOffset:vt,setScissorTest:Mt,activeTexture:xt,bindTexture:R,unbindTexture:Tt,compressedTexImage2D:$e,compressedTexImage3D:Qe,texImage2D:P,texImage3D:Y,pixelStorei:ne,getParameter:z,updateUBOMapping:V,uniformBlockBinding:ie,texStorage2D:u,texStorage3D:a,texSubImage2D:re,texSubImage3D:rt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Pe,scissor:ae,viewport:H,reset:me}}function dd(e,n,t,i,l,s,d){const T=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),M=new gt,A=new WeakMap,C=new Set;let _;const E=new WeakMap,v=new Set,I=new FinalizationRegistry(u=>v.delete(u));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(u,a){return f?new OffscreenCanvas(u,a):_o("canvas")}function S(u,a,P){let Y=1;const z=Pe(u);if((z.width>P||z.height>P)&&(Y=P/Math.max(z.width,z.height)),Y<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){const ne=Math.floor(Y*z.width),ae=Math.floor(Y*z.height);_===void 0&&(_=c(ne,ae));const H=a?c(ne,ae):_;return H.width=ne,H.height=ae,H.getContext("2d").drawImage(u,0,0,ne,ae),We("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ne+"x"+ae+")."),H}else return"data"in u&&We("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),u;return u}function O(u){return u.type===It&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:u.generateMipmaps}function L(u){e.generateMipmap(u)}function D(u){return u.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?e.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function m(u,a,P,Y,z,ne=!1){if(u!==null){if(e[u]!==void 0)return e[u];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let ae;Y&&(ae=n.get("EXT_texture_norm16"),ae||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=a;if(a===e.RED&&(P===e.FLOAT&&(H=e.R32F),P===e.HALF_FLOAT&&(H=e.R16F),P===e.UNSIGNED_BYTE&&(H=e.R8),P===e.UNSIGNED_SHORT&&ae&&(H=ae.R16_EXT),P===e.SHORT&&ae&&(H=ae.R16_SNORM_EXT)),a===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.R8UI),P===e.UNSIGNED_SHORT&&(H=e.R16UI),P===e.UNSIGNED_INT&&(H=e.R32UI),P===e.BYTE&&(H=e.R8I),P===e.SHORT&&(H=e.R16I),P===e.INT&&(H=e.R32I)),a===e.RG&&(P===e.FLOAT&&(H=e.RG32F),P===e.HALF_FLOAT&&(H=e.RG16F),P===e.UNSIGNED_BYTE&&(H=e.RG8),P===e.UNSIGNED_SHORT&&ae&&(H=ae.RG16_EXT),P===e.SHORT&&ae&&(H=ae.RG16_SNORM_EXT)),a===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.RG8UI),P===e.UNSIGNED_SHORT&&(H=e.RG16UI),P===e.UNSIGNED_INT&&(H=e.RG32UI),P===e.BYTE&&(H=e.RG8I),P===e.SHORT&&(H=e.RG16I),P===e.INT&&(H=e.RG32I)),a===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.RGB8UI),P===e.UNSIGNED_SHORT&&(H=e.RGB16UI),P===e.UNSIGNED_INT&&(H=e.RGB32UI),P===e.BYTE&&(H=e.RGB8I),P===e.SHORT&&(H=e.RGB16I),P===e.INT&&(H=e.RGB32I)),a===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),P===e.UNSIGNED_INT&&(H=e.RGBA32UI),P===e.BYTE&&(H=e.RGBA8I),P===e.SHORT&&(H=e.RGBA16I),P===e.INT&&(H=e.RGBA32I)),a===e.RGB&&(P===e.UNSIGNED_SHORT&&ae&&(H=ae.RGB16_EXT),P===e.SHORT&&ae&&(H=ae.RGB16_SNORM_EXT),P===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),P===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),a===e.RGBA){const V=ne?Ir:et.getTransfer(z);P===e.FLOAT&&(H=e.RGBA32F),P===e.HALF_FLOAT&&(H=e.RGBA16F),P===e.UNSIGNED_BYTE&&(H=V===Xe?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT&&ae&&(H=ae.RGBA16_EXT),P===e.SHORT&&ae&&(H=ae.RGBA16_SNORM_EXT),P===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&n.get("EXT_color_buffer_float"),H}function r(u,a){let P;return u?a===null||a===qt||a===en?P=e.DEPTH24_STENCIL8:a===It?P=e.DEPTH32F_STENCIL8:a===Tn&&(P=e.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===qt||a===en?P=e.DEPTH_COMPONENT24:a===It?P=e.DEPTH_COMPONENT32F:a===Tn&&(P=e.DEPTH_COMPONENT16),P}function p(u,a){return O(u)===!0||u.isFramebufferTexture&&u.minFilter!==At&&u.minFilter!==Pt?Math.log2(Math.max(a.width,a.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?a.mipmaps.length:1}function k(u){const a=new WeakRef(u);i.get(u).__ref=a,v.add(a),I.register(u,a,a)}function b(u){const a=i.get(u).__ref;a!==void 0&&(v.delete(a),I.unregister(a))}function F(u){U(u.target)}function q(u){W(u.target)}function U(u){u.removeEventListener("dispose",F),b(u),Q(u),u.isVideoTexture&&A.delete(u),u.isHTMLTexture&&C.delete(u)}function W(u){u.removeEventListener("dispose",q),b(u),j(u)}function J(){for(const u of v){const a=u.deref();a!==void 0&&(a.isRenderTarget===!0?W(a):U(a))}v.clear(),C.clear()}function Q(u){const a=i.get(u);if(a.__webglInit===void 0)return;const P=u.source,Y=E.get(P);if(Y){const z=Y[a.__cacheKey];z.usedTimes--,z.usedTimes===0&&G(u),Object.keys(Y).length===0&&E.delete(P)}i.remove(u)}function G(u){const a=i.get(u);e.deleteTexture(a.__webglTexture);const P=u.source,Y=E.get(P);delete Y[a.__cacheKey],d.memory.textures--}function j(u){const a=i.get(u);a.__depthDisposeCallback&&a.__depthDisposeCallback();const P=u.depthTexture;if(P&&P.renderTarget===u&&U(P),u.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(a.__webglFramebuffer[z]))for(let ne=0;ne<a.__webglFramebuffer[z].length;ne++)e.deleteFramebuffer(a.__webglFramebuffer[z][ne]);else e.deleteFramebuffer(a.__webglFramebuffer[z]);a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer[z])}else{if(Array.isArray(a.__webglFramebuffer))for(let z=0;z<a.__webglFramebuffer.length;z++)e.deleteFramebuffer(a.__webglFramebuffer[z]);else e.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&e.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let z=0;z<a.__webglColorRenderbuffer.length;z++)a.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(a.__webglColorRenderbuffer[z]);a.__webglDepthRenderbuffer&&e.deleteRenderbuffer(a.__webglDepthRenderbuffer)}const Y=u.textures;for(let z=0,ne=Y.length;z<ne;z++){const ae=i.get(Y[z]);ae.__webglTexture&&(e.deleteTexture(ae.__webglTexture),d.memory.textures--),i.remove(Y[z])}i.remove(u)}let K=0;function te(){K=0}function Me(){return K}function xe(u){K=u}function Ve(){const u=K;return u>=l.maxTextures&&We("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+l.maxTextures),K+=1,u}function X(u){const a=[];return a.push(u.wrapS),a.push(u.wrapT),a.push(u.wrapR||0),a.push(u.magFilter),a.push(u.minFilter),a.push(u.anisotropy),a.push(u.internalFormat),a.push(u.format),a.push(u.type),a.push(u.generateMipmaps),a.push(u.mipmapsAutoUpdate),a.push(u.premultiplyAlpha),a.push(u.flipY),a.push(u.unpackAlignment),a.push(u.colorSpace),a.join()}function pe(u,a){const P=i.get(u);if(u.isVideoTexture&&rt(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&P.__version!==u.version){const Y=u.image;if(Y===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(P,u,a);return}}else u.isExternalTexture&&(P.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+a)}function ve(u,a){const P=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&P.__version!==u.version){tt(P,u,a);return}else u.isExternalTexture&&(P.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+a)}function be(u,a){const P=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&P.__version!==u.version){tt(P,u,a);return}t.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+a)}function he(u,a){const P=i.get(u);if(u.version>0&&P.__version!==u.version){Et(P,u,a);return}t.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+a)}const Ie={[wa]:e.REPEAT,[Hn]:e.CLAMP_TO_EDGE,[Pa]:e.MIRRORED_REPEAT},ht={[At]:e.NEAREST,[Dn]:e.NEAREST_MIPMAP_NEAREST,[ci]:e.NEAREST_MIPMAP_LINEAR,[Pt]:e.LINEAR,[Da]:e.LINEAR_MIPMAP_NEAREST,[dn]:e.LINEAR_MIPMAP_LINEAR},Le={[Oa]:e.NEVER,[Sr]:e.ALWAYS,[ya]:e.LESS,[vr]:e.LEQUAL,[Ia]:e.EQUAL,[gr]:e.GEQUAL,[Na]:e.GREATER,[Ua]:e.NOTEQUAL};function qe(u,a){let P=a.magFilter,Y=a.minFilter;if(a.type===It&&a.format!==jt&&a.format!==Ht&&n.has("OES_texture_float_linear")===!1&&((P!==At||Y!==At&&Y!==Dn)&&xr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=At,Y=Y!==At&&Y!==Pt&&a.mipmaps.length>0?Dn:At),e.texParameteri(u,e.TEXTURE_WRAP_S,Ie[a.wrapS]),e.texParameteri(u,e.TEXTURE_WRAP_T,Ie[a.wrapT]),(u===e.TEXTURE_3D||u===e.TEXTURE_2D_ARRAY)&&e.texParameteri(u,e.TEXTURE_WRAP_R,Ie[a.wrapR]),e.texParameteri(u,e.TEXTURE_MAG_FILTER,ht[P]),e.texParameteri(u,e.TEXTURE_MIN_FILTER,ht[Y]),a.compareFunction&&(e.texParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(u,e.TEXTURE_COMPARE_FUNC,Le[a.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===At||a.minFilter!==ci&&a.minFilter!==dn||a.type===It&&n.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){const z=n.get("EXT_texture_filter_anisotropic");e.texParameterf(u,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function Ye(u,a){let P=!1;u.__webglInit===void 0&&(u.__webglInit=!0,a.addEventListener("dispose",F),k(a));const Y=a.source;let z=E.get(Y);z===void 0&&(z={},E.set(Y,z));const ne=X(a);if(ne!==u.__cacheKey){z[ne]===void 0&&(z[ne]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,P=!0),z[ne].usedTimes++;const ae=z[u.__cacheKey];ae!==void 0&&(z[u.__cacheKey].usedTimes--,ae.usedTimes===0&&G(a)),u.__cacheKey=ne,u.__webglTexture=z[ne].texture}return P}function ye(u,a,P){return Math.floor(Math.floor(u/P)/a)}function ct(u,a,P,Y){const ne=u.updateRanges;if(ne.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,a.width,a.height,P,Y,a.data);else{ne.sort((me,h)=>me.start-h.start);let ae=0;for(let me=1;me<ne.length;me++){const h=ne[ae],B=ne[me],Z=h.start+h.count,ee=ye(B.start,a.width,4),le=ye(h.start,a.width,4);B.start<=Z+1&&ee===le&&ye(B.start+B.count-1,a.width,4)===ee?h.count=Math.max(h.count,B.start+B.count-h.start):(++ae,ne[ae]=B)}ne.length=ae+1;const H=t.getParameter(e.UNPACK_ROW_LENGTH),V=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,a.width);for(let me=0,h=ne.length;me<h;me++){const B=ne[me],Z=Math.floor(B.start/4),ee=Math.ceil(B.count/4),le=Z%a.width,ce=Math.floor(Z/a.width),Ae=ee,$=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(e.TEXTURE_2D,0,le,ce,Ae,$,P,Y,a.data)}u.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,H),t.pixelStorei(e.UNPACK_SKIP_PIXELS,V),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function tt(u,a,P){let Y=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(Y=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(Y=e.TEXTURE_3D);const z=Ye(u,a),ne=a.source;t.bindTexture(Y,u.__webglTexture,e.TEXTURE0+P);const ae=i.get(ne);if(ne.version!==ae.__version||z===!0){if(t.activeTexture(e.TEXTURE0+P),(typeof ImageBitmap<"u"&&a.image instanceof ImageBitmap)===!1){const $=et.getPrimaries(et.workingColorSpace),we=a.colorSpace===Yt?null:et.getPrimaries(a.colorSpace),Ee=a.colorSpace===Yt||$===we?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let V=S(a.image,!1,l.maxTextureSize);V=Re(a,V);const ie=s.convert(a.format,a.colorSpace),me=s.convert(a.type);let h=m(a.internalFormat,ie,me,a.normalized,a.colorSpace,a.isVideoTexture);qe(Y,a);let B;const Z=a.mipmaps,ee=a.isVideoTexture!==!0,le=ae.__version===void 0||z===!0,ce=ne.dataReady,Ae=p(a,V);if(a.isDepthTexture)h=r(a.format===Ht,a.type),le&&(ee?t.texStorage2D(e.TEXTURE_2D,1,h,V.width,V.height):t.texImage2D(e.TEXTURE_2D,0,h,V.width,V.height,0,ie,me,null));else if(a.isDataTexture)if(Z.length>0){ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ae,h,Z[0].width,Z[0].height);for(let $=0,we=Z.length;$<we;$++)B=Z[$],ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,B.width,B.height,ie,me,B.data):t.texImage2D(e.TEXTURE_2D,$,h,B.width,B.height,0,ie,me,B.data);a.generateMipmaps=!1}else ee?(le&&t.texStorage2D(e.TEXTURE_2D,Ae,h,V.width,V.height),ce&&ct(a,V,ie,me)):t.texImage2D(e.TEXTURE_2D,0,h,V.width,V.height,0,ie,me,V.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){ee&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,h,Z[0].width,Z[0].height,V.depth);for(let $=0,we=Z.length;$<we;$++)if(B=Z[$],a.format!==Vt)if(ie!==null)if(ee){if(ce)if(a.layerUpdates.size>0){const Ee=qi(B.width,B.height,a.format,a.type);for(const fe of a.layerUpdates){const De=B.data.subarray(fe*Ee/B.data.BYTES_PER_ELEMENT,(fe+1)*Ee/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,fe,B.width,B.height,1,ie,De)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,B.width,B.height,V.depth,ie,B.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,$,h,B.width,B.height,V.depth,0,B.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?ce&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,B.width,B.height,V.depth,ie,me,B.data):t.texImage3D(e.TEXTURE_2D_ARRAY,$,h,B.width,B.height,V.depth,0,ie,me,B.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ae,h,Z[0].width,Z[0].height);for(let $=0,we=Z.length;$<we;$++)B=Z[$],a.format!==Vt?ie!==null?ee?ce&&t.compressedTexSubImage2D(e.TEXTURE_2D,$,0,0,B.width,B.height,ie,B.data):t.compressedTexImage2D(e.TEXTURE_2D,$,h,B.width,B.height,0,B.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,B.width,B.height,ie,me,B.data):t.texImage2D(e.TEXTURE_2D,$,h,B.width,B.height,0,ie,me,B.data)}else if(a.isDataArrayTexture)if(ee){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,h,V.width,V.height,V.depth),ce)if(a.layerUpdates.size>0){const $=qi(V.width,V.height,a.format,a.type);for(const we of a.layerUpdates){const Ee=V.data.subarray(we*$/V.data.BYTES_PER_ELEMENT,(we+1)*$/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,we,V.width,V.height,1,ie,me,Ee)}a.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ie,me,V.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,h,V.width,V.height,V.depth,0,ie,me,V.data);else if(a.isData3DTexture)ee?(le&&t.texStorage3D(e.TEXTURE_3D,Ae,h,V.width,V.height,V.depth),ce&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ie,me,V.data)):t.texImage3D(e.TEXTURE_3D,0,h,V.width,V.height,V.depth,0,ie,me,V.data);else if(a.isFramebufferTexture){if(le)if(ee)t.texStorage2D(e.TEXTURE_2D,Ae,h,V.width,V.height);else{let $=V.width,we=V.height;for(let Ee=0;Ee<Ae;Ee++)t.texImage2D(e.TEXTURE_2D,Ee,h,$,we,0,ie,me,null),$>>=1,we>>=1}}else if(a.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){const $=e.canvas;if($.getAttribute("content")!=="drawable"&&$.setAttribute("content","drawable"),V.hasAttribute("drawable")||V.setAttribute("drawable",""),V.parentNode!==$){$.appendChild(V),C.add(a),$.onpaint=De=>{const it=De.changedElements;for(const Ct of C)it.includes(Ct.image)&&(Ct.needsUpdate=!0)},$.requestPaint();return}let we;try{we=$.getElementImageDefaultSize(V)}catch(De){if(De.name!=="InvalidStateError")throw De;$.requestPaint();return}const Ee=Math.ceil(we.width),fe=Math.ceil(we.height);if(Ee===0||fe===0)return;(le||u.__width!==Ee||u.__height!==fe)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ee,fe,0,e.RGBA,e.UNSIGNED_BYTE,null),u.__width=Ee,u.__height=fe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,V,{width:Ee,height:fe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Z.length>0){if(ee&&le){const $=Pe(Z[0]);t.texStorage2D(e.TEXTURE_2D,Ae,h,$.width,$.height)}for(let $=0,we=Z.length;$<we;$++)B=Z[$],ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,ie,me,B):t.texImage2D(e.TEXTURE_2D,$,h,ie,me,B);a.generateMipmaps=!1}else if(ee){if(le){const $=Pe(V);t.texStorage2D(e.TEXTURE_2D,Ae,h,$.width,$.height)}ce&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,me,V)}else t.texImage2D(e.TEXTURE_2D,0,h,ie,me,V);O(a)&&a.mipmapsAutoUpdate===!0&&L(Y),ae.__version=ne.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function Et(u,a,P){if(a.image.length!==6)return;const Y=Ye(u,a),z=a.source;t.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture,e.TEXTURE0+P);const ne=i.get(z);if(z.version!==ne.__version||Y===!0){t.activeTexture(e.TEXTURE0+P);const ae=et.getPrimaries(et.workingColorSpace),H=a.colorSpace===Yt?null:et.getPrimaries(a.colorSpace),V=a.colorSpace===Yt||ae===H?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const ie=a.isCompressedTexture||a.image[0].isCompressedTexture,me=a.image[0]&&a.image[0].isDataTexture,h=[];for(let fe=0;fe<6;fe++)!ie&&!me?h[fe]=S(a.image[fe],!0,l.maxCubemapSize):h[fe]=me?a.image[fe].image:a.image[fe],h[fe]=Re(a,h[fe]);const B=h[0],Z=s.convert(a.format,a.colorSpace),ee=s.convert(a.type);let le=m(a.internalFormat,Z,ee,a.normalized,a.colorSpace);const ce=a.isVideoTexture!==!0,Ae=ne.__version===void 0||Y===!0,$=z.dataReady;let we=p(a,B);qe(e.TEXTURE_CUBE_MAP,a);let Ee;if(a.isDepthTexture){if(le=r(a.format===Ht,a.type),Ae)if(ce)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,B.width,B.height);else for(let fe=0;fe<6;fe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,B.width,B.height,0,Z,ee,null)}else if(ie){ce&&Ae&&t.texStorage2D(e.TEXTURE_CUBE_MAP,we,le,B.width,B.height);for(let fe=0;fe<6;fe++){Ee=h[fe].mipmaps;for(let De=0;De<Ee.length;De++){const it=Ee[De];a.format!==Vt?Z!==null?ce?$&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,it.width,it.height,Z,it.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,le,it.width,it.height,0,it.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,it.width,it.height,Z,ee,it.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,le,it.width,it.height,0,Z,ee,it.data)}}}else{if(Ee=a.mipmaps,ce&&Ae){Ee.length>0&&we++;const fe=Pe(h[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,we,le,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(me){ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,h[fe].width,h[fe].height,Z,ee,h[fe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,h[fe].width,h[fe].height,0,Z,ee,h[fe].data);for(let De=0;De<Ee.length;De++){const Ct=Ee[De].image[fe].image;ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,Ct.width,Ct.height,Z,ee,Ct.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,le,Ct.width,Ct.height,0,Z,ee,Ct.data)}}else{ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Z,ee,h[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,Z,ee,h[fe]);for(let De=0;De<Ee.length;De++){const it=Ee[De];ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,Z,ee,it.image[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,le,Z,ee,it.image[fe])}}}O(a)&&a.mipmapsAutoUpdate===!0&&L(e.TEXTURE_CUBE_MAP),ne.__version=z.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function Ze(u,a,P,Y,z,ne){const ae=s.convert(P.format,P.colorSpace),H=s.convert(P.type),V=m(P.internalFormat,ae,H,P.normalized,P.colorSpace),ie=i.get(a),me=i.get(P);if(me.__renderTarget=a,!ie.__hasExternalTextures){const h=Math.max(1,a.width>>ne),B=Math.max(1,a.height>>ne);z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?t.texImage3D(z,ne,V,h,B,a.depth,0,ae,H,null):t.texImage2D(z,ne,V,h,B,0,ae,H,null)}t.bindFramebuffer(e.FRAMEBUFFER,u),re(a)?T.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,z,me.__webglTexture,0,Qe(a)):(z===e.TEXTURE_2D||z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Y,z,me.__webglTexture,ne),t.bindFramebuffer(e.FRAMEBUFFER,null)}function bt(u,a,P){if(e.bindRenderbuffer(e.RENDERBUFFER,u),a.depthBuffer){const Y=a.depthTexture,z=Y&&Y.isDepthTexture?Y.type:null,ne=r(a.stencilBuffer,z),ae=a.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;re(a)?T.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Qe(a),ne,a.width,a.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,Qe(a),ne,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,ne,a.width,a.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,u)}else{const Y=a.textures;for(let z=0;z<Y.length;z++){const ne=Y[z],ae=s.convert(ne.format,ne.colorSpace),H=s.convert(ne.type),V=m(ne.internalFormat,ae,H,ne.normalized,ne.colorSpace);re(a)?T.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Qe(a),V,a.width,a.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,Qe(a),V,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,V,a.width,a.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ft(u,a,P){const Y=a.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,u),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(a.depthTexture);z.__renderTarget=a;const ne=Y?a.depthTexture.image[0]:a.depthTexture.image;(!z.__webglTexture||ne.width!==a.width||ne.height!==a.height)&&(ne.width=a.width,ne.height=a.height,a.depthTexture.needsUpdate=!0),Y?he(a.depthTexture,0):pe(a.depthTexture,0);const ae=z.__webglTexture,H=Qe(a),V=Y?e.TEXTURE_CUBE_MAP_POSITIVE_X+P:e.TEXTURE_2D,ie=a.depthTexture.format===Ht?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(a.depthTexture.format===jt)re(a)?T.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,V,ae,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,ie,V,ae,0);else if(a.depthTexture.format===Ht)re(a)?T.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,V,ae,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,ie,V,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(u){const a=i.get(u),P=u.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==u.depthTexture){const Y=u.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),Y){const z=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,Y.removeEventListener("dispose",z)};Y.addEventListener("dispose",z),a.__depthDisposeCallback=z}a.__boundDepthTexture=Y}if(u.depthTexture&&!a.__autoAllocateDepthBuffer)if(P)for(let Y=0;Y<6;Y++)ft(a.__webglFramebuffer[Y],u,Y);else u.texture.mipmaps.length>0?ft(a.__webglFramebuffer[0],u,0):ft(a.__webglFramebuffer,u,0);else if(P){a.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[Y]),a.__webglDepthbuffer[Y]===void 0)a.__webglDepthbuffer[Y]=e.createRenderbuffer(),bt(a.__webglDepthbuffer[Y],u,!1);else{const z=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=a.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ne)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=e.createRenderbuffer(),bt(a.__webglDepthbuffer,u,!1);else{const z=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=a.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ne)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Mt(u,a,P){const Y=i.get(u);a!==void 0&&Ze(Y.__webglFramebuffer,u,u.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&vt(u)}function xt(u){const a=u.texture,P=i.get(u),Y=i.get(a);u.addEventListener("dispose",q),k(u);const z=u.textures,ne=u.isWebGLCubeRenderTarget===!0,ae=z.length>1;if(ae||(Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture()),Y.__version=a.version,d.memory.textures++),ne){P.__webglFramebuffer=[];for(let H=0;H<6;H++)if(a.mipmaps.length>0){P.__webglFramebuffer[H]=[];for(let V=0;V<a.mipmaps.length;V++)P.__webglFramebuffer[H][V]=e.createFramebuffer()}else P.__webglFramebuffer[H]=e.createFramebuffer()}else{if(a.mipmaps.length>0){P.__webglFramebuffer=[];for(let H=0;H<a.mipmaps.length;H++)P.__webglFramebuffer[H]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(ae)for(let H=0,V=z.length;H<V;H++){const ie=i.get(z[H]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),d.memory.textures++)}if(u.samples>0&&re(u)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let H=0;H<z.length;H++){const V=z[H];P.__webglColorRenderbuffer[H]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[H]);const ie=s.convert(V.format,V.colorSpace),me=s.convert(V.type),h=m(V.internalFormat,ie,me,V.normalized,V.colorSpace,u.isXRRenderTarget===!0),B=Qe(u);e.renderbufferStorageMultisample(e.RENDERBUFFER,B,h,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,P.__webglColorRenderbuffer[H])}e.bindRenderbuffer(e.RENDERBUFFER,null),u.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),bt(P.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),qe(e.TEXTURE_CUBE_MAP,a);for(let H=0;H<6;H++)if(a.mipmaps.length>0)for(let V=0;V<a.mipmaps.length;V++)Ze(P.__webglFramebuffer[H][V],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,V);else Ze(P.__webglFramebuffer[H],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);O(a)?L(e.TEXTURE_CUBE_MAP):a.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let H=0,V=z.length;H<V;H++){const ie=z[H],me=i.get(ie);let h=e.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(h=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(h,me.__webglTexture),qe(h,ie),Ze(P.__webglFramebuffer,u,ie,e.COLOR_ATTACHMENT0+H,h,0),O(ie)&&L(h)}t.unbindTexture()}else{let H=e.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(H=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(H,Y.__webglTexture),qe(H,a),a.mipmaps.length>0)for(let V=0;V<a.mipmaps.length;V++)Ze(P.__webglFramebuffer[V],u,a,e.COLOR_ATTACHMENT0,H,V);else Ze(P.__webglFramebuffer,u,a,e.COLOR_ATTACHMENT0,H,0);O(a)?L(H):a.mipmaps.length>0&&e.texParameteri(H,e.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&vt(u)}function R(u){const a=u.textures;for(let P=0,Y=a.length;P<Y;P++){const z=a[P];if(O(z)&&z.mipmapsAutoUpdate===!0){const ne=D(u),ae=i.get(z).__webglTexture;t.bindTexture(ne,ae),L(ne),t.unbindTexture()}}}const Tt=[];function $e(u){if(u.samples>0){if(re(u)===!1){const a=u.textures,P=u.width,Y=u.height;let z=e.COLOR_BUFFER_BIT;const ne=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=i.get(u),H=a.length>1;if(H)for(let ie=0;ie<a.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ie=0;ie<a.length;ie++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(z|=e.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(z|=e.STENCIL_BUFFER_BIT)),H){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ae.__webglColorRenderbuffer[ie]);const me=i.get(a[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,me,0)}e.blitFramebuffer(0,0,P,Y,0,0,P,Y,z,e.NEAREST),x===!0&&(Tt.length=0,Tt.push(e.COLOR_ATTACHMENT0+ie),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&Tt.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),H)for(let ie=0;ie<a.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,ae.__webglColorRenderbuffer[ie]);const me=i.get(a[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,me,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&x){const a=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[a])}}}function Qe(u){return Math.min(l.maxSamples,u.samples)}function re(u){const a=i.get(u);return u.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function rt(u){const a=d.render.frame;A.get(u)!==a&&(A.set(u,a),u.update())}function Re(u,a){const P=u.colorSpace,Y=u.format,z=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||P!==Wr&&P!==Yt&&(et.getTransfer(P)===Xe?(Y!==Vt||z!==Nt)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",P)),a}function Pe(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(M.width=u.naturalWidth||u.width,M.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(M.width=u.displayWidth,M.height=u.displayHeight):(M.width=u.width,M.height=u.height),M}this.allocateTextureUnit=Ve,this.resetTextureUnits=te,this.getTextureUnits=Me,this.setTextureUnits=xe,this.setTexture2D=pe,this.setTexture2DArray=ve,this.setTexture3D=be,this.setTextureCube=he,this.rebindTextures=Mt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=re,this.dispose=J}function ud(e,n){function t(i,l=Yt){let s;const d=et.getTransfer(l);if(i===Nt)return e.UNSIGNED_BYTE;if(i===br)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Cr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ao)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===oo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===so)return e.BYTE;if(i===lo)return e.SHORT;if(i===Tn)return e.UNSIGNED_SHORT;if(i===Ur)return e.INT;if(i===qt)return e.UNSIGNED_INT;if(i===It)return e.FLOAT;if(i===Bt)return e.HALF_FLOAT;if(i===co)return e.ALPHA;if(i===fo)return e.RGB;if(i===Vt)return e.RGBA;if(i===jt)return e.DEPTH_COMPONENT;if(i===Ht)return e.DEPTH_STENCIL;if(i===uo)return e.RED;if(i===Ar)return e.RED_INTEGER;if(i===Jt)return e.RG;if(i===Rr)return e.RG_INTEGER;if(i===Tr)return e.RGBA_INTEGER;if(i===In||i===yn||i===On||i===Fn)if(d===Xe)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===In)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===On)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===In)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yn)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===On)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fn)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_i||i===gi||i===vi||i===Si)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_i)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gi)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vi)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Si)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ei||i===Mi||i===xi||i===Ti||i===Ri||i===Wn||i===Ai)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ei||i===Mi)return d===Xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ti)return s.COMPRESSED_R11_EAC;if(i===Ri)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Wn)return s.COMPRESSED_RG11_EAC;if(i===Ai)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bi||i===Ci||i===Li||i===Pi||i===wi||i===Di||i===Ui||i===Ni||i===Ii||i===yi||i===Oi||i===Fi||i===Bi||i===Gi)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===bi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ci)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Li)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Di)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ui)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ni)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ii)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hi||i===Vi||i===Wi)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===Hi)return d===Xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vi)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wi)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ki||i===zi||i===kn||i===Xi)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===ki)return s.COMPRESSED_RED_RGTC1_EXT;if(i===zi)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kn)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xi)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===en?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const pd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hd=`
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

}`;class md{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Dr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Qt({vertexShader:pd,fragmentShader:hd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Lr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _d extends ka{constructor(n,t){super();const i=this;let l=null,s=1,d=null,T="local-floor",x=1,M=null,A=null,C=null,_=null,E=null,v=null;const I=typeof XRWebGLBinding<"u",f=new md,c={},S=t.getContextAttributes();let O=null,L=null;const D=[],m=[],r=new gt;let p=null,k=null;const b=new Un;b.viewport=new _t;const F=new Un;F.viewport=new _t;const q=[b,F],U=new za;let W=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let pe=D[X];return pe===void 0&&(pe=new Nn,D[X]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(X){let pe=D[X];return pe===void 0&&(pe=new Nn,D[X]=pe),pe.getGripSpace()},this.getHand=function(X){let pe=D[X];return pe===void 0&&(pe=new Nn,D[X]=pe),pe.getHandSpace()};function Q(X){const pe=m.indexOf(X.inputSource);if(pe===-1)return;const ve=D[pe];ve!==void 0&&(ve.update(X.inputSource,X.frame,M||d),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){l.removeEventListener("select",Q),l.removeEventListener("selectstart",Q),l.removeEventListener("selectend",Q),l.removeEventListener("squeeze",Q),l.removeEventListener("squeezestart",Q),l.removeEventListener("squeezeend",Q),l.removeEventListener("end",G),l.removeEventListener("inputsourceschange",j);for(let X=0;X<D.length;X++){const pe=m[X];pe!==null&&(m[X]=null,D[X].disconnect(pe))}W=null,J=null,f.reset();for(const X in c)delete c[X];if(n.setRenderTarget(O),E=null,_=null,C=null,l=null,L=null,Ve.stop(),i.isPresenting=!1,n.setPixelRatio(p),n.setSize(r.width,r.height,!1),k!==null){const X=k.camera;X.fov=k.fov,X.zoom=k.zoom,X.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){T=X,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return M||d},this.setReferenceSpace=function(X){M=X},this.getBaseLayer=function(){return _!==null?_:E},this.getBinding=function(){return C===null&&I&&(C=new XRWebGLBinding(l,t)),C},this.getFrame=function(){return v},this.getSession=function(){return l},this.setSession=async function(X){if(l=X,l!==null){if(O=n.getRenderTarget(),l.addEventListener("select",Q),l.addEventListener("selectstart",Q),l.addEventListener("selectend",Q),l.addEventListener("squeeze",Q),l.addEventListener("squeezestart",Q),l.addEventListener("squeezeend",Q),l.addEventListener("end",G),l.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await t.makeXRCompatible(),p=n.getPixelRatio(),n.getSize(r),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,be=null,he=null;S.depth&&(he=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=S.stencil?Ht:jt,be=S.stencil?en:qt);const Ie={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};C=this.getBinding(),_=C.createProjectionLayer(Ie),l.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),L=new yt(_.textureWidth,_.textureHeight,{format:Vt,type:Nt,depthTexture:new pn(_.textureWidth,_.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:S.stencil,colorSpace:n.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const ve={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};E=new XRWebGLLayer(l,t,ve),l.updateRenderState({baseLayer:E}),n.setPixelRatio(1),n.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new yt(E.framebufferWidth,E.framebufferHeight,{format:Vt,type:Nt,colorSpace:n.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(x),M=null,d=await l.requestReferenceSpace(T),Ve.setContext(l),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j(X){for(let pe=0;pe<X.removed.length;pe++){const ve=X.removed[pe],be=m.indexOf(ve);be>=0&&(m[be]=null,D[be].disconnect(ve))}for(let pe=0;pe<X.added.length;pe++){const ve=X.added[pe];let be=m.indexOf(ve);if(be===-1){for(let Ie=0;Ie<D.length;Ie++)if(Ie>=m.length){m.push(ve),be=Ie;break}else if(m[Ie]===null){m[Ie]=ve,be=Ie;break}if(be===-1)break}const he=D[be];he&&he.connect(ve)}}function K(X,pe){pe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(pe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(l===null)return;let pe=X.near,ve=X.far;f.texture!==null&&(f.depthNear>0&&(pe=f.depthNear),f.depthFar>0&&(ve=f.depthFar)),U.near=F.near=b.near=pe,U.far=F.far=b.far=ve,(W!==U.near||J!==U.far)&&(l.updateRenderState({depthNear:U.near,depthFar:U.far}),W=U.near,J=U.far),U.layers.mask=X.layers.mask|6,b.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;const be=X.parent,he=U.cameras;K(U,be);for(let Ie=0;Ie<he.length;Ie++)K(he[Ie],be);U.projectionMatrix.copy(b.projectionMatrix),U.projectionMatrixInverse.copy(b.projectionMatrixInverse),k===null&&X.isPerspectiveCamera&&(k={camera:X,fov:X.fov,zoom:X.zoom}),te(X,U,be)};function te(X,pe,ve){ve===null?X.matrix.copy(pe.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(pe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(pe.projectionMatrix),X.projectionMatrixInverse.copy(pe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Xa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(_===null&&E===null))return x},this.setFoveation=function(X){x=X,_!==null&&(_.fixedFoveation=X),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(X){return c[X]};let Me=null;function xe(X,pe){if(A=pe.getViewerPose(M||d),v=pe,A!==null){const ve=A.views;E!==null&&(n.setRenderTargetFramebuffer(L,E.framebuffer),n.setRenderTarget(L));let be=!1;ve.length!==U.cameras.length&&(U.cameras.length=0,be=!0);for(let Le=0;Le<ve.length;Le++){const qe=ve[Le];let Ye=null;if(E!==null)Ye=E.getViewport(qe);else{const ct=C.getViewSubImage(_,qe);Ye=ct.viewport,Le===0&&(n.setRenderTargetTextures(L,ct.colorTexture,ct.depthStencilTexture),n.setRenderTarget(L))}let ye=q[Le];ye===void 0&&(ye=new Un,ye.layers.enable(Le),ye.viewport=new _t,q[Le]=ye),ye.matrix.fromArray(qe.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(qe.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Le===0&&(U.matrix.copy(ye.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),be===!0&&U.cameras.push(ye)}const he=l.enabledFeatures;if(he&&he.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&I){C=i.getBinding();const Le=C.getDepthInformation(ve[0]);Le&&Le.isValid&&Le.texture&&f.init(Le,l.renderState)}if(he&&he.includes("camera-access")&&I){n.state.unbindTexture(),C=i.getBinding();for(let Le=0;Le<ve.length;Le++){const qe=ve[Le].camera;if(qe){let Ye=c[qe];Ye||(Ye=new Dr,c[qe]=Ye);const ye=C.getCameraImage(qe);Ye.sourceTexture=ye}}}}for(let ve=0;ve<D.length;ve++){const be=m[ve],he=D[ve];be!==null&&he!==void 0&&he.update(be,pe,M||d)}Me&&Me(X,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),v=null}const Ve=new kr;Ve.setAnimationLoop(xe),this.setAnimationLoop=function(X){Me=X},this.dispose=function(){}}}const gd=new $t,ea=new Fe;ea.set(-1,0,0,0,1,0,0,0,1);function vd(e,n){function t(f,c){f.matrixAutoUpdate===!0&&f.updateMatrix(),c.value.copy(f.matrix)}function i(f,c){c.color.getRGB(f.fogColor.value,Pr(e)),c.isFog?(f.fogNear.value=c.near,f.fogFar.value=c.far):c.isFogExp2&&(f.fogDensity.value=c.density)}function l(f,c,S,O,L){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(f,c):c.isMeshLambertMaterial?(s(f,c),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(f,c),C(f,c)):c.isMeshPhongMaterial?(s(f,c),A(f,c),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(f,c),_(f,c),c.isMeshPhysicalMaterial&&E(f,c,L)):c.isMeshMatcapMaterial?(s(f,c),v(f,c)):c.isMeshDepthMaterial?s(f,c):c.isMeshDistanceMaterial?(s(f,c),I(f,c)):c.isMeshNormalMaterial?s(f,c):c.isLineBasicMaterial?(d(f,c),c.isLineDashedMaterial&&T(f,c)):c.isPointsMaterial?x(f,c,S,O):c.isSpriteMaterial?M(f,c):c.isShadowMaterial?(f.color.value.copy(c.color),f.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(f,c){f.opacity.value=c.opacity,c.color&&f.diffuse.value.copy(c.color),c.emissive&&f.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(f.map.value=c.map,t(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.bumpMap&&(f.bumpMap.value=c.bumpMap,t(c.bumpMap,f.bumpMapTransform),f.bumpScale.value=c.bumpScale,c.side===St&&(f.bumpScale.value*=-1)),c.normalMap&&(f.normalMap.value=c.normalMap,t(c.normalMap,f.normalMapTransform),f.normalScale.value.copy(c.normalScale),c.side===St&&f.normalScale.value.negate()),c.displacementMap&&(f.displacementMap.value=c.displacementMap,t(c.displacementMap,f.displacementMapTransform),f.displacementScale.value=c.displacementScale,f.displacementBias.value=c.displacementBias),c.emissiveMap&&(f.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,f.emissiveMapTransform)),c.specularMap&&(f.specularMap.value=c.specularMap,t(c.specularMap,f.specularMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest);const S=n.get(c),O=S.envMap,L=S.envMapRotation;O&&(f.envMap.value=O,f.envMapRotation.value.setFromMatrix4(gd.makeRotationFromEuler(L)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(ea),f.reflectivity.value=c.reflectivity,f.ior.value=c.ior,f.refractionRatio.value=c.refractionRatio),c.lightMap&&(f.lightMap.value=c.lightMap,f.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,f.lightMapTransform)),c.aoMap&&(f.aoMap.value=c.aoMap,f.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,f.aoMapTransform))}function d(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,c.map&&(f.map.value=c.map,t(c.map,f.mapTransform))}function T(f,c){f.dashSize.value=c.dashSize,f.totalSize.value=c.dashSize+c.gapSize,f.scale.value=c.scale}function x(f,c,S,O){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.size.value=c.size*S,f.scale.value=O*.5,c.map&&(f.map.value=c.map,t(c.map,f.uvTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function M(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.rotation.value=c.rotation,c.map&&(f.map.value=c.map,t(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function A(f,c){f.specular.value.copy(c.specular),f.shininess.value=Math.max(c.shininess,1e-4)}function C(f,c){c.gradientMap&&(f.gradientMap.value=c.gradientMap)}function _(f,c){f.metalness.value=c.metalness,c.metalnessMap&&(f.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,f.metalnessMapTransform)),f.roughness.value=c.roughness,c.roughnessMap&&(f.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,f.roughnessMapTransform)),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)}function E(f,c,S){f.ior.value=c.ior,c.diffuseRoughness>0&&(f.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),c.sheen>0&&(f.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),f.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(f.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,f.sheenColorMapTransform)),c.sheenRoughnessMap&&(f.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,f.sheenRoughnessMapTransform))),c.clearcoat>0&&(f.clearcoat.value=c.clearcoat,f.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(f.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,f.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(f.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===St&&f.clearcoatNormalScale.value.negate())),c.dispersion>0&&(f.dispersion.value=c.dispersion),c.retroreflectivity>0&&(f.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(f.iridescence.value=c.iridescence,f.iridescenceIOR.value=c.iridescenceIOR,f.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(f.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,f.iridescenceMapTransform)),c.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),c.transmission>0&&(f.transmission.value=c.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),c.transmissionMap&&(f.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,f.transmissionMapTransform)),f.thickness.value=c.thickness,c.thicknessMap&&(f.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=c.attenuationDistance,f.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(f.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(f.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=c.specularIntensity,f.specularColor.value.copy(c.specularColor),c.specularColorMap&&(f.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,f.specularColorMapTransform)),c.specularIntensityMap&&(f.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,c){c.matcap&&(f.matcap.value=c.matcap)}function I(f,c){const S=n.get(c).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:l}}function Sd(e,n,t,i){let l={},s={};function d(S,O){const L=O.program;i.uniformBlockBinding(S,L,l[S.id])}function T(S,O){let L=l[S.id];L===void 0&&(v(S),L=x(S),l[S.id]=L,S.addEventListener("dispose",f));const D=O.program;i.updateUBOMapping(S,D);const m=n.render.frame;s[S.id]!==m&&(M(S),s[S.id]=m)}function x(S){const O=e.createBuffer(),L=S.__size,D=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,O),e.bufferData(e.UNIFORM_BUFFER,L,D),e.bindBuffer(e.UNIFORM_BUFFER,null),O}function M(S){const O=l[S.id],L=S.uniforms,D=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,O);for(let m=0,r=L.length;m<r;m++){const p=L[m];if(Array.isArray(p))for(let k=0,b=p.length;k<b;k++)A(p[k],m,k,D);else A(p,m,0,D)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function A(S,O,L,D){if(_(S,O,L,D)===!0){const m=S.__offset,r=S.value;if(Array.isArray(r)){let p=0;for(let k=0;k<r.length;k++){const b=r[k],F=I(b,!0);C(b,S.__data,p),p+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else C(r,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,m,S.__data)}}function C(S,O,L){typeof S=="number"||typeof S=="boolean"?O[L]=S:S.isMatrix3?(O[L]=S.elements[0],O[L+1]=S.elements[1],O[L+2]=S.elements[2],O[L+3]=0,O[L+4]=S.elements[3],O[L+5]=S.elements[4],O[L+6]=S.elements[5],O[L+7]=0,O[L+8]=S.elements[6],O[L+9]=S.elements[7],O[L+10]=S.elements[8],O[L+11]=0):ArrayBuffer.isView(S)?O.set(S.subarray(0,O.length-L),L):S.toArray(O,L)}function _(S,O,L,D){const m=S.value,r=O+"_"+L;if(Array.isArray(m)){D[r]===void 0&&(D[r]=[]);const p=D[r];let k=!1;for(let b=0;b<m.length;b++)E(m[b],p,b)===!0&&(k=!0);return k}return E(m,D,r)}function E(S,O,L){if(O[L]===void 0)return typeof S=="number"||typeof S=="boolean"?O[L]=S:ArrayBuffer.isView(S)?O[L]=S.slice():O[L]=S.clone(),!0;{const D=O[L];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return O[L]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(D.equals(S)===!1)return D.copy(S),!0}}return!1}function v(S){const O=S.uniforms;let L=0;const D=16;for(let r=0,p=O.length;r<p;r++){const k=Array.isArray(O[r])?O[r]:[O[r]];for(let b=0,F=k.length;b<F;b++){const q=k[b],U=Array.isArray(q.value)?q.value:[q.value],W=Array.isArray(O[r])||Array.isArray(q.value);let J=L;for(let G=0,j=U.length;G<j;G++){const K=U[G],te=I(K,W),Me=L%D,xe=Me%te.boundary,Ve=Me+xe;L+=xe,Ve!==0&&D-Ve<te.storage&&(L+=D-Ve),G===0&&(J=L),L+=te.storage}const Q=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new Q((L-J)/Float32Array.BYTES_PER_ELEMENT),q.__offset=J}}const m=L%D;return m>0&&(L+=D-m),S.__size=L,S.__cache={},this}function I(S,O){const L={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(L.boundary=4,L.storage=4):S.isVector2?(L.boundary=8,L.storage=8):S.isVector3||S.isColor?(L.boundary=16,L.storage=12):S.isVector4?(L.boundary=16,L.storage=16):S.isMatrix3?(L.boundary=16,L.storage=48):S.isMatrix4?(L.boundary=16,L.storage=64):S.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(L.boundary=16,L.storage=S.byteLength):We("WebGLRenderer: Unsupported uniform value type.",S),O===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function f(S){const O=S.target;O.removeEventListener("dispose",f),e.deleteBuffer(l[O.id]),delete l[O.id],delete s[O.id]}function c(){for(const S in l)e.deleteBuffer(l[S]);l={},s={}}return{bind:d,update:T,dispose:c}}const Ed=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dt=null;function Md(){return Dt===null&&(Dt=new qa(Ed,16,16,Jt,Bt),Dt.name="DFG_LUT",Dt.minFilter=Pt,Dt.magFilter=Pt,Dt.wrapS=Hn,Dt.wrapT=Hn,Dt.generateMipmaps=!1,Dt.needsUpdate=!0),Dt}class Rd{constructor(n={}){const{canvas:t=sa(),context:i=null,depth:l=!0,stencil:s=!1,alpha:d=!1,antialias:T=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:M=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:C=!1,reversedDepthBuffer:_=!1,outputBufferType:E=Nt}=n;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=d;const I=E,f=new Set([Tr,Rr,Ar]),c=new Set([Nt,qt,Tn,en,br,Cr]),S=new Uint32Array(4),O=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]};let D=null,m=null;const r=[],p=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ft,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let F=!1,q=null,U=null,W=null,J=null;this._outputColorSpace=la;let Q=0,G=0,j=null,K=-1,te=null;const Me=new _t,xe=new _t;let Ve=null;const X=new je(0);let pe=0,ve=t.width,be=t.height,he=1,Ie=null,ht=null;const Le=new _t(0,0,ve,be),qe=new _t(0,0,ve,be);let Ye=!1;const ye=new _r,ct=new fa;let tt=!1,Et=!1;const Ze=new $t,bt=new Ge,ft=new _t,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function xt(){return j===null?he:1}let R=i;function Tt(o,g){return t.getContext(o,g)}let $e,Qe,re,rt,Re,Pe,u,a,P,Y,z,ne,ae,H,V,ie,me,h,B,Z,ee,le,ce;try{const o={alpha:!0,depth:l,stencil:s,antialias:T,premultipliedAlpha:x,preserveDrawingBuffer:M,powerPreference:A,failIfMajorPerformanceCaveat:C};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ca}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",fe,!1),R===null){const g="webgl2";if(R=Tt(g,o),R===null)throw Tt(g)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(o){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Je("WebGLRenderer: "+o.message),o}function Ae(){$e=new Rc(R),$e.init(),ee=new ud(R,$e),Qe=new pc(R,$e,n,ee),re=new fd(R,$e),Qe.reversedDepthBuffer&&_&&re.buffers.depth.setReversed(!0),U=R.createFramebuffer(),W=R.createFramebuffer(),J=R.createFramebuffer(),rt=new Cc(R),Re=new $f,Pe=new dd(R,$e,re,Re,Qe,ee,rt),u=new Tc(b),a=new Ao(R),le=new dc(R,a),P=new Ac(R,a,rt,le),Y=new Pc(R,P,a,le,rt),h=new Lc(R,Qe,Pe),V=new hc(Re),z=new Zf(b,u,$e,Qe,le,V),ne=new vd(b,Re),ae=new Jf,H=new rd($e),me=new fc(b,u,re,Y,v,x),ie=new cd(b,Y,Qe),ce=new Sd(R,rt,Qe,re),B=new uc(R,$e,rt),Z=new bc(R,$e,rt),rt.programs=z.programs,b.capabilities=Qe,b.extensions=$e,b.properties=Re,b.renderLists=ae,b.shadowMap=ie,b.state=re,b.info=rt}I!==Nt&&(k=new Dc(I,t.width,t.height,T,l,s));const $=new _d(b,R);this.xr=$,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const o=$e.get("WEBGL_lose_context");o&&o.loseContext()},this.forceContextRestore=function(){const o=$e.get("WEBGL_lose_context");o&&o.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(o){o===void 0||o===he||(he=o,this.setSize(ve,be,!1))},this.getSize=function(o){return o.set(ve,be)},this.setSize=function(o,g,y=!0){if($.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=o,be=g,t.width=Math.floor(o*he),t.height=Math.floor(g*he),y===!0&&(t.style.width=o+"px",t.style.height=g+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,o,g)},this.getDrawingBufferSize=function(o){return o.set(ve*he,be*he).floor()},this.setDrawingBufferSize=function(o,g,y){ve=o,be=g,he=y,t.width=Math.floor(o*y),t.height=Math.floor(g*y),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,o,g)},this.setEffects=function(o){if(I===Nt){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(o){for(let g=0;g<o.length;g++)if(o[g].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(o||[])},this.getCurrentViewport=function(o){return o.copy(Me)},this.getViewport=function(o){return o.copy(Le)},this.setViewport=function(o,g,y,w){o.isVector4?Le.set(o.x,o.y,o.z,o.w):Le.set(o,g,y,w),re.viewport(Me.copy(Le).multiplyScalar(xt()).round())},this.getScissor=function(o){return o.copy(qe)},this.setScissor=function(o,g,y,w){o.isVector4?qe.set(o.x,o.y,o.z,o.w):qe.set(o,g,y,w),re.scissor(xe.copy(qe).multiplyScalar(xt()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(o){re.setScissorTest(Ye=o)},this.setOpaqueSort=function(o){Ie=o},this.setTransparentSort=function(o){ht=o},this.getClearColor=function(o){return o.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(o=!0,g=!0,y=!0){let w=0;if(o){let N=!1;if(j!==null){const oe=j.texture.format;N=f.has(oe)}if(N){const oe=j.texture.type,_e=c.has(oe),se=me.getClearColor(),ue=me.getClearAlpha(),Te=se.r,Ce=se.g,Oe=se.b;_e?(S[0]=Te,S[1]=Ce,S[2]=Oe,S[3]=ue,R.clearBufferuiv(R.COLOR,0,S)):(O[0]=Te,O[1]=Ce,O[2]=Oe,O[3]=ue,R.clearBufferiv(R.COLOR,0,O))}else w|=R.COLOR_BUFFER_BIT}g&&(w|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),y&&(w|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w!==0&&R.clear(w)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(o){o.setRenderer(this),q=o},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),k!==null&&k.dispose(),me.dispose(),ae.dispose(),H.dispose(),Pe.dispose(),Re.dispose(),u.dispose(),Y.dispose(),P.dispose(),le.dispose(),ce.dispose(),z.dispose(),$.dispose(),$.removeEventListener("sessionstart",$n),$.removeEventListener("sessionend",Qn),Wt.stop()};function we(o){o.preventDefault(),oi("WebGLRenderer: Context Lost."),F=!0}function Ee(){oi("WebGLRenderer: Context Restored."),F=!1;const o=rt.autoReset,g=ie.enabled,y=ie.autoUpdate,w=ie.needsUpdate,N=ie.type;Ae(),rt.autoReset=o,ie.enabled=g,ie.autoUpdate=y,ie.needsUpdate=w,ie.type=N}function fe(o){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",o.statusMessage)}function De(o){const g=o.target;g.removeEventListener("dispose",De),it(g)}function it(o){Ct(o),Re.remove(o)}function Ct(o){const g=Re.get(o).programs;g!==void 0&&(g.forEach(function(y){z.releaseProgram(y)}),(o.isShaderMaterial||o.isNodeMaterial)&&z.releaseShaderCache(o))}this.renderBufferDirect=function(o,g,y,w,N,oe){g===null&&(g=vt);const _e=N.isMesh&&N.matrixWorld.determinantAffine()<0,se=ra(o,g,y,w,N);re.setMaterial(w,_e);let ue=y.index,Te=1;if(w.wireframe===!0){if(ue=P.getWireframeAttribute(y),ue===void 0)return;Te=2}const Ce=y.drawRange,Oe=y.attributes.position;let Se=Ce.start*Te,Ne=(Ce.start+Ce.count)*Te;oe!==null&&(Se=Math.max(Se,oe.start*Te),Ne=Math.min(Ne,(oe.start+oe.count)*Te)),ue!==null?(Se=Math.max(Se,0),Ne=Math.min(Ne,ue.count)):Oe!=null&&(Se=Math.max(Se,0),Ne=Math.min(Ne,Oe.count));const nt=Ne-Se;if(nt<0||nt===1/0)return;le.setup(N,w,se,y,ue);let ze,ke=B;if(ue!==null&&(ze=a.get(ue),ke=Z,ke.setIndex(ze)),N.isMesh)w.wireframe===!0?(re.setLineWidth(w.wireframeLinewidth*xt()),ke.setMode(R.LINES)):ke.setMode(R.TRIANGLES);else if(N.isLine){let dt=w.linewidth;dt===void 0&&(dt=1),re.setLineWidth(dt*xt()),N.isLineSegments?ke.setMode(R.LINES):N.isLineLoop?ke.setMode(R.LINE_LOOP):ke.setMode(R.LINE_STRIP)}else N.isPoints?ke.setMode(R.POINTS):N.isSprite&&ke.setMode(R.TRIANGLES);if(N.isBatchedMesh)if($e.get("WEBGL_multi_draw"))ke.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const dt=N._multiDrawStarts,ge=N._multiDrawCounts,pt=N._multiDrawCount,He=ue?a.get(ue).bytesPerElement:1,kt=Re.get(w).currentProgram.getUniforms();for(let ut=0;ut<pt;ut++)kt.setValue(R,"_gl_DrawID",ut),ke.render(dt[ut]/He,ge[ut])}else if(N.isInstancedMesh)ke.renderInstances(Se,nt,N.count);else if(y.isInstancedBufferGeometry){const dt=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,ge=Math.min(y.instanceCount,dt);ke.renderInstances(Se,nt,ge)}else ke.render(Se,nt)};function Zn(o,g,y,w){q!==null&&o.isNodeMaterial&&q.setObject(w,o),tt===!0&&V.setState(o,y,!1),o.transparent===!0&&o.side===Ot&&o.forceSinglePass===!1?(o.side=St,o.needsUpdate=!0,an(o,g,w),o.side=un,o.needsUpdate=!0,an(o,g,w),o.side=Ot):an(o,g,w)}this.compile=function(o,g,y=null){y===null&&(y=o),q!==null&&q.renderStart(o,g,y),m=H.get(y),m.init(g),p.push(m),y.traverseVisible(function(N){N.isLight&&N.layers.test(g.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),o!==y&&o.traverseVisible(function(N){N.isLight&&N.layers.test(g.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights(),q!==null&&q.updateLights(m.state.lightsArray),Et=this.localClippingEnabled,tt=V.init(this.clippingPlanes,Et),tt===!0&&V.setGlobalState(this.clippingPlanes,g),q!==null&&ie.render(m.state.shadowsArray,y,g);const w=new Set;return o.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const oe=N.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){const se=oe[_e];Zn(se,y,g,N),w.add(se)}else Zn(oe,y,g,N),w.add(oe)}),m=p.pop(),q!==null&&q.renderEnd(),w},this.compileAsync=function(o,g,y=null){const w=this.compile(o,g,y);return new Promise(N=>{function oe(){if(w.forEach(function(_e){const ue=Re.get(_e).currentProgram;(ue===void 0||ue.isReady())&&w.delete(_e)}),w.size===0){N(o);return}setTimeout(oe,10)}$e.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Pn=null;function na(o){Pn&&Pn(o)}function $n(){Wt.stop()}function Qn(){Wt.start()}const Wt=new kr;Wt.setAnimationLoop(na),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(o){Pn=o,$.setAnimationLoop(o),o===null?Wt.stop():Wt.start()},$.addEventListener("sessionstart",$n),$.addEventListener("sessionend",Qn),this.render=function(o,g){if(g!==void 0&&g.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;q!==null&&q.renderStart(o,g);const y=$.enabled===!0&&$.isPresenting===!0,w=k!==null&&(j===null||y)&&k.begin(b,j);if(o.matrixWorldAutoUpdate===!0&&o.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(g),g=$.getCamera()),o.isScene===!0&&o.onBeforeRender(b,o,g,j),m=H.get(o,p.length),m.init(g),m.state.textureUnits=Pe.getTextureUnits(),p.push(m),Ze.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),g.isArrayCamera?ct.setFromArrayCamera(g):ye.setFromProjectionMatrix(Ze,si,g.reversedDepth),Et=this.localClippingEnabled,tt=V.init(this.clippingPlanes,Et),D=ae.get(o,r.length),D.init(),r.push(D),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const _e=b.xr.getDepthSensingMesh();_e!==null&&wn(_e,g,-1/0,b.sortObjects)}wn(o,g,0,b.sortObjects),D.finish(),q!==null&&q.updateLights(m.state.lightsArray),b.sortObjects===!0&&D.sort(Ie,ht),Mt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Mt&&me.addToRenderList(D,o),this.info.autoReset===!0&&this.info.reset(),tt===!0&&V.beginShadows();const N=m.state.shadowsArray;if(ie.render(N,o,g),tt===!0&&V.endShadows(),(w&&k.hasRenderPass())===!1){const _e=D.opaque,se=D.transmissive;if(m.setupLights(),g.isArrayCamera){const ue=g.cameras;if(se.length>0)for(let Te=0,Ce=ue.length;Te<Ce;Te++){const Oe=ue[Te];jn(_e,se,o,Oe)}Mt&&me.render(o);for(let Te=0,Ce=ue.length;Te<Ce;Te++){const Oe=ue[Te];Jn(D,o,Oe,Oe.viewport)}}else se.length>0&&jn(_e,se,o,g),Mt&&me.render(o),Jn(D,o,g)}j!==null&&G===0&&(Pe.updateMultisampleRenderTarget(j),Pe.updateRenderTargetMipmap(j)),w&&k.end(b),o.isScene===!0&&o.onAfterRender(b,o,g),le.resetDefaultState(),K=-1,te=null,p.pop(),p.length>0?(m=p[p.length-1],Pe.setTextureUnits(m.state.textureUnits),tt===!0&&V.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,r.pop(),r.length>0?D=r[r.length-1]:D=null,q!==null&&q.renderEnd()};function wn(o,g,y,w){if(o.visible===!1)return;if(o.layers.test(g.layers)){if(o.isGroup)y=o.renderOrder;else if(o.isLOD)o.autoUpdate===!0&&o.update(g);else if(o.isLight)m.pushLight(o),o.castShadow&&m.pushShadow(o);else if(o.isSprite){const _e=g.isArrayCamera?ct:ye;if(!o.frustumCulled||o.intersectsFrustum(_e)){w&&ft.setFromMatrixPosition(o.matrixWorld).applyMatrix4(Ze);const se=Y.update(o),ue=o.material;ue.visible&&D.push(o,se,ue,y,ft.z,null,g)}}else if(o.isMesh||o.isLine||o.isPoints){const _e=g.isArrayCamera?ct:ye;if(!o.frustumCulled||o.intersectsFrustum(_e)){const se=Y.update(o),ue=o.material;if(w&&(o.boundingSphere!==void 0?(o.boundingSphere===null&&o.computeBoundingSphere(),ft.copy(o.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),ft.copy(se.boundingSphere.center)),ft.applyMatrix4(o.matrixWorld).applyMatrix4(Ze)),Array.isArray(ue)){const Te=se.groups;for(let Ce=0,Oe=Te.length;Ce<Oe;Ce++){const Se=Te[Ce],Ne=ue[Se.materialIndex];Ne&&Ne.visible&&D.push(o,se,Ne,y,ft.z,Se,g)}}else ue.visible&&D.push(o,se,ue,y,ft.z,null,g)}}}const oe=o.children;for(let _e=0,se=oe.length;_e<se;_e++)wn(oe[_e],g,y,w)}function Jn(o,g,y,w){const{opaque:N,transmissive:oe,transparent:_e}=o;m.setupLightsView(y),tt===!0&&V.setGlobalState(b.clippingPlanes,y),w&&re.viewport(Me.copy(w)),N.length>0&&hn(N,g,y),oe.length>0&&hn(oe,g,y),_e.length>0&&hn(_e,g,y),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function jn(o,g,y,w){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;if(m.state.transmissionRenderTarget[w.id]===void 0){const Se=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");m.state.transmissionRenderTarget[w.id]=new yt(1,1,{generateMipmaps:!0,type:Se?Bt:Nt,minFilter:dn,samples:Math.max(4,Qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const oe=m.state.transmissionRenderTarget[w.id],_e=w.viewport||Me;oe.setSize(_e.z*b.transmissionResolutionScale,_e.w*b.transmissionResolutionScale);const se=b.getRenderTarget(),ue=b.getActiveCubeFace(),Te=b.getActiveMipmapLevel();b.setRenderTarget(oe),b.getClearColor(X),pe=b.getClearAlpha(),pe<1&&b.setClearColor(16777215,.5),b.clear(),Mt&&me.render(y);const Ce=b.toneMapping;b.toneMapping=Ft;const Oe=w.viewport;if(w.viewport!==void 0&&(w.viewport=void 0),m.setupLightsView(w),tt===!0&&V.setGlobalState(b.clippingPlanes,w),hn(o,y,w),Pe.updateMultisampleRenderTarget(oe),Pe.updateRenderTargetMipmap(oe),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ne=0,nt=g.length;Ne<nt;Ne++){const ze=g[Ne],{object:ke,geometry:dt,material:ge,group:pt}=ze;if(ge.side===Ot&&ke.layers.test(w.layers)){const He=ge.side;ge.side=St,ge.needsUpdate=!0,ei(ke,y,w,dt,ge,pt),ge.side=He,ge.needsUpdate=!0,Se=!0}}Se===!0&&(Pe.updateMultisampleRenderTarget(oe),Pe.updateRenderTargetMipmap(oe))}b.setRenderTarget(se,ue,Te),b.setClearColor(X,pe),Oe!==void 0&&(w.viewport=Oe),b.toneMapping=Ce}function hn(o,g,y){const w=g.isScene===!0?g.overrideMaterial:null;for(let N=0,oe=o.length;N<oe;N++){const _e=o[N],{object:se,geometry:ue,group:Te}=_e;let Ce=_e.material;Ce.allowOverride===!0&&w!==null&&(Ce=w),se.layers.test(y.layers)&&ei(se,g,y,ue,Ce,Te)}}function ei(o,g,y,w,N,oe){q!==null&&N.isNodeMaterial&&q.setObject(o,N),o.onBeforeRender(b,g,y,w,N,oe),o.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,o.matrixWorld),o.normalMatrix.getNormalMatrix(o.modelViewMatrix),N.onBeforeRender(b,g,y,w,o,oe),N.transparent===!0&&N.side===Ot&&N.forceSinglePass===!1?(N.side=St,N.needsUpdate=!0,b.renderBufferDirect(y,g,w,N,o,oe),N.side=un,N.needsUpdate=!0,b.renderBufferDirect(y,g,w,N,o,oe),N.side=Ot):b.renderBufferDirect(y,g,w,N,o,oe),o.onAfterRender(b,g,y,w,N,oe)}function ti(o){let g=0;for(const y of o)y.texture!==null&&g++;return g}function an(o,g,y){g.isScene!==!0&&(g=vt);const w=Re.get(o),N=m.state.lights,oe=m.state.shadowsArray,_e=N.state.version,se=z.getParameters(o,N.state,oe,g,y,m.state.lightProbeGridArray),ue=z.getProgramCacheKey(se);let Te=w.programs;w.environment=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?g.environment:null,w.fog=g.fog;const Ce=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap;w.envMap=u.get(o.envMap||w.environment,Ce),w.envMapRotation=w.environment!==null&&o.envMap===null?g.environmentRotation:o.envMapRotation,Te===void 0&&(o.addEventListener("dispose",De),Te=new Map,w.programs=Te,w.programVariants=new Map);let Oe=Te.get(ue);if(Oe!==void 0){if(w.currentProgram===Oe&&w.lightsStateVersion===_e)return ii(o,se),Oe}else se.uniforms=z.getUniforms(o),q!==null&&o.isNodeMaterial&&q.build(o,y,se),o.onBeforeCompile(se,b),Oe=z.acquireProgram(se,ue),Te.set(ue,Oe),w.uniforms=se.uniforms;const Se=w.uniforms;return(!o.isShaderMaterial&&!o.isRawShaderMaterial||o.clipping===!0)&&(Se.clippingPlanes=V.uniform),ii(o,se),w.needsLights=oa(o),w.lightsStateVersion=_e,w.needsLights&&(Se.ambientLightColor.value=N.state.ambient,Se.sunLights.value=N.state.sun,Se.sunLightShadows.value=N.state.sunShadow,Se.directionalLights.value=N.state.directional,Se.directionalLightShadows.value=N.state.directionalShadow,Se.spotLights.value=N.state.spot,Se.spotLightShadows.value=N.state.spotShadow,Se.rectAreaLights.value=N.state.rectArea,Se.ltc_1.value=N.state.rectAreaLTC1,Se.ltc_2.value=N.state.rectAreaLTC2,Se.pointLights.value=N.state.point,Se.pointLightShadows.value=N.state.pointShadow,Se.hemisphereLights.value=N.state.hemi,Se.sunShadowMatrix.value=N.state.sunShadowMatrix,Se.sunShadowCascade.value=N.state.sunShadowCascade,Se.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Se.spotLightMatrix.value=N.state.spotLightMatrix,Se.spotLightMap.value=N.state.spotLightMap,Se.pointShadowMatrix.value=N.state.pointShadowMatrix),w.numLightProbeGrids=ti(m.state.lightProbeGridArray),w.currentProgram=Oe,w.uniformsList=null,Oe}function ia(o,g,y,w,N){const oe=Re.get(o),_e=oe.currentProgram.id+","+w+","+N;let se=oe.programVariants.get(_e);return se===void 0?(se=an(o,g,y),oe.programVariants.set(_e,se)):(oe.currentProgram=se,oe.uniformsList=null,oe.outputColorSpace=w,oe.toneMapping=N),se}function ni(o){if(o.uniformsList===null){const g=o.currentProgram.getUniforms();o.uniformsList=xn.seqWithValue(g.seq,o.uniforms)}return o.uniformsList}function ii(o,g){const y=Re.get(o);y.outputColorSpace=g.outputColorSpace,y.batching=g.batching,y.batchingColor=g.batchingColor,y.instancing=g.instancing,y.instancingColor=g.instancingColor,y.instancingMorph=g.instancingMorph,y.skinning=g.skinning,y.morphTargets=g.morphTargets,y.morphNormals=g.morphNormals,y.morphColors=g.morphColors,y.morphTargetsCount=g.morphTargetsCount,y.numClippingPlanes=g.numClippingPlanes,y.numIntersection=g.numClipIntersection,y.vertexAlphas=g.vertexAlphas,y.vertexTangents=g.vertexTangents,y.toneMapping=g.toneMapping}function ra(o,g,y,w,N){g.isScene!==!0&&(g=vt),Pe.resetTextureUnits();const oe=g.fog,_e=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?g.environment:null,se=j===null?b.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:et.workingColorSpace,ue=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,Te=u.get(w.envMap||_e,ue),Ce=w.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,Oe=!!y.attributes.tangent&&(!!w.normalMap||w.anisotropy>0),Se=!!y.morphAttributes.position,Ne=!!y.morphAttributes.normal,nt=!!y.morphAttributes.color;let ze=Ft;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ze=b.toneMapping);const ke=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,dt=ke!==void 0?ke.length:0,ge=Re.get(w),pt=m.state.lights;if(tt===!0&&(Et===!0||o!==te)){const Ke=o===te&&w.id===K;V.setState(w,o,Ke)}let He=!1,kt=!1;w.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==pt.state.version||N.isBatchedMesh&&ge.batching===!1||!N.isBatchedMesh&&ge.batching===!0||N.isBatchedMesh&&ge.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&ge.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&ge.instancing===!1||!N.isInstancedMesh&&ge.instancing===!0||N.isSkinnedMesh&&ge.skinning===!1||!N.isSkinnedMesh&&ge.skinning===!0||N.isInstancedMesh&&ge.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&ge.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&ge.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&ge.instancingMorph===!1&&N.morphTexture!==null||ge.envMap!==Te||w.fog===!0&&ge.fog!==oe||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==V.numPlanes||ge.numIntersection!==V.numIntersection)||ge.vertexAlphas!==Ce||ge.vertexTangents!==Oe||ge.morphTargets!==Se||ge.morphNormals!==Ne||ge.morphColors!==nt||ge.morphTargetsCount!==dt||ge.numLightProbeGrids!==ti(m.state.lightProbeGridArray)?He=!0:(ge.outputColorSpace!==se||ge.toneMapping!==ze)&&(kt=!0):(He=!0,ge.__version=w.version);let ut=ge.currentProgram;(He===!0||kt===!0)&&(ut=kt===!0?ia(w,g,N,se,ze):an(w,g,N),q&&w.isNodeMaterial&&q.onUpdateProgram(w,ut,ge));let mn=!1,Gt=!1,zt=!1;const Be=ut.getUniforms(),lt=ge.uniforms;if(re.useProgram(ut.program)&&(mn=!0,Gt=!0,zt=!0),w.id!==K&&(K=w.id,Gt=!0),mn||te!==o){re.buffers.depth.getReversed()&&o.reversedDepth!==!0&&(o._reversedDepth=!0,o.updateProjectionMatrix()),Be.setValue(R,"projectionMatrix",o.projectionMatrix),Be.setValue(R,"viewMatrix",o.matrixWorldInverse);const at=Be.map.cameraPosition;at!==void 0&&at.setValue(R,bt.setFromMatrixPosition(o.matrixWorld)),Qe.logarithmicDepthBuffer&&Be.setValue(R,"logDepthBufFC",2/(Math.log(o.far+1)/Math.LN2)),(w.isMeshPhongMaterial||w.isMeshToonMaterial||w.isMeshLambertMaterial||w.isMeshBasicMaterial||w.isMeshStandardMaterial||w.isShaderMaterial)&&Be.setValue(R,"isOrthographic",o.isOrthographicCamera===!0),te!==o&&(te=o,Gt=!0,zt=!0)}if(ge.needsLights&&(pt.state.sunShadowMap.length>0&&Be.setValue(R,"sunShadowMap",pt.state.sunShadowMap,Pe),pt.state.directionalShadowMap.length>0&&Be.setValue(R,"directionalShadowMap",pt.state.directionalShadowMap,Pe),pt.state.spotShadowMap.length>0&&Be.setValue(R,"spotShadowMap",pt.state.spotShadowMap,Pe),pt.state.pointShadowMap.length>0&&Be.setValue(R,"pointShadowMap",pt.state.pointShadowMap,Pe)),N.isSkinnedMesh){Be.setOptional(R,N,"bindMatrix"),Be.setOptional(R,N,"bindMatrixInverse");const Ke=N.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Be.setValue(R,"boneTexture",Ke.boneTexture,Pe))}N.isBatchedMesh&&(Be.setOptional(R,N,"batchingTexture"),Be.setValue(R,"batchingTexture",N._matricesTexture,Pe),Be.setOptional(R,N,"batchingIdTexture"),Be.setValue(R,"batchingIdTexture",N._indirectTexture,Pe),Be.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&Be.setValue(R,"batchingColorTexture",N._colorsTexture,Pe));const Lt=y.morphAttributes;if((Lt.position!==void 0||Lt.normal!==void 0||Lt.color!==void 0)&&h.update(N,y,ut),(Gt||ge.receiveShadow!==N.receiveShadow)&&(ge.receiveShadow=N.receiveShadow,Be.setValue(R,"receiveShadow",N.receiveShadow)),(w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial)&&w.envMap===null&&g.environment!==null&&(lt.envMapIntensity.value=g.environmentIntensity),lt.dfgLUT!==void 0&&(lt.dfgLUT.value=Md()),Gt){if(Be.setValue(R,"toneMappingExposure",b.toneMappingExposure),ge.needsLights&&aa(lt,zt),oe&&w.fog===!0&&ne.refreshFogUniforms(lt,oe),ne.refreshMaterialUniforms(lt,w,he,be,m.state.transmissionRenderTarget[o.id]),ge.needsLights&&ge.numLightProbeGrids>0){const Ke=L;let at=0;for(const wt of m.state.lightProbeGridArray)wt.texture!==null&&(Ke.textures[at]=wt.texture,Ke.min[at]=wt.boundingBox.min,Ke.max[at]=wt.boundingBox.max,Ke.resolution[at]=wt.resolution,Ke.intensity[at]=wt.intensity,at++);for(const wt in Ke)Ke[wt].length=at;lt.probesSH.value=Ke.textures,lt.probesMin.value=Ke.min,lt.probesMax.value=Ke.max,lt.probesResolution.value=Ke.resolution,lt.probesIntensity.value=Ke.intensity}xn.upload(R,ni(ge),lt,Pe)}if(w.isShaderMaterial&&w.uniformsNeedUpdate===!0&&(xn.upload(R,ni(ge),lt,Pe),w.uniformsNeedUpdate=!1),w.isSpriteMaterial&&Be.setValue(R,"center",N.center),Be.setValue(R,"modelViewMatrix",N.modelViewMatrix),Be.setValue(R,"normalMatrix",N.normalMatrix),Be.setValue(R,"modelMatrix",N.matrixWorld),w.uniformsGroups!==void 0){const Ke=w.uniformsGroups;for(let at=0,wt=Ke.length;at<wt;at++){const ai=Ke[at];ce.update(ai,ut),ce.bind(ai,ut)}}return ut}function aa(o,g){o.ambientLightColor.needsUpdate=g,o.sunLights.needsUpdate=g,o.sunLightShadows.needsUpdate=g,o.directionalLights.needsUpdate=g,o.directionalLightShadows.needsUpdate=g,o.pointLights.needsUpdate=g,o.pointLightShadows.needsUpdate=g,o.spotLights.needsUpdate=g,o.spotLightShadows.needsUpdate=g,o.rectAreaLights.needsUpdate=g,o.hemisphereLights.needsUpdate=g}function oa(o){return o.isMeshLambertMaterial||o.isMeshToonMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isShadowMaterial||o.isShaderMaterial&&o.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(o,g,y){const w=Re.get(o);w.__autoAllocateDepthBuffer=o.resolveDepthBuffer===!1,w.__autoAllocateDepthBuffer===!1&&(w.__useRenderToTexture=!1),Re.get(o.texture).__webglTexture=g,Re.get(o.depthTexture).__webglTexture=w.__autoAllocateDepthBuffer?void 0:y,w.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(o,g){const y=Re.get(o);y.__webglFramebuffer=g,y.__useDefaultFramebuffer=g===void 0},this.setRenderTarget=function(o,g=0,y=0){j=o,Q=g,G=y;let w=null,N=!1,oe=!1;if(o){const se=Re.get(o);if(se.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(R.FRAMEBUFFER,se.__webglFramebuffer),Me.copy(o.viewport),xe.copy(o.scissor),Ve=o.scissorTest,re.viewport(Me),re.scissor(xe),re.setScissorTest(Ve),K=-1;return}else if(se.__webglFramebuffer===void 0)Pe.setupRenderTarget(o);else if(se.__hasExternalTextures)Pe.rebindTextures(o,Re.get(o.texture).__webglTexture,Re.get(o.depthTexture).__webglTexture);else if(o.depthBuffer){const Ce=o.depthTexture;if(se.__boundDepthTexture!==Ce){if(Ce!==null&&Re.has(Ce)&&(o.width!==Ce.image.width||o.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(o)}}const ue=o.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(oe=!0);const Te=Re.get(o).__webglFramebuffer;o.isWebGLCubeRenderTarget?(Array.isArray(Te[g])?w=Te[g][y]:w=Te[g],N=!0):o.samples>0&&Pe.useMultisampledRTT(o)===!1?w=Re.get(o).__webglMultisampledFramebuffer:Array.isArray(Te)?w=Te[y]:w=Te,Me.copy(o.viewport),xe.copy(o.scissor),Ve=o.scissorTest}else Me.copy(Le).multiplyScalar(he).round(),xe.copy(qe).multiplyScalar(he).round(),Ve=Ye;if(y!==0&&(w=U),re.bindFramebuffer(R.FRAMEBUFFER,w)&&re.drawBuffers(o,w),re.viewport(Me),re.scissor(xe),re.setScissorTest(Ve),N){const se=Re.get(o.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+g,se.__webglTexture,y)}else if(oe){const se=g;for(let ue=0;ue<o.textures.length;ue++){const Te=Re.get(o.textures[ue]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+ue,Te.__webglTexture,y,se)}}else if(o!==null&&y!==0){const se=Re.get(o.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,se.__webglTexture,y)}K=-1};function ri(o){const g=Re.get(o);return(g.__readFormat!==o.format||g.__readType!==o.type)&&(g.__readFormat=o.format,g.__readType=o.type,g.__formatReadable=Qe.textureFormatReadable(o.format),g.__typeReadable=Qe.textureTypeReadable(o.type)),g}this.readRenderTargetPixels=function(o,g,y,w,N,oe,_e,se=0){if(!(o&&o.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Re.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&_e!==void 0&&(ue=ue[_e]),Array.isArray(ue)&&(ue=ue[0]),ue){const Te=re.getBoundFramebuffer(R.READ_FRAMEBUFFER);re.bindFramebuffer(R.READ_FRAMEBUFFER,ue);try{const Ce=o.textures[se],Oe=Ce.format,Se=Ce.type;o.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+se);const Ne=ri(Ce);if(Ne.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}g>=0&&g<=o.width-w&&y>=0&&y<=o.height-N&&R.readPixels(g,y,w,N,ee.convert(Oe),ee.convert(Se),oe)}finally{re.bindFramebuffer(R.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(o,g,y,w,N,oe,_e,se=0){if(!(o&&o.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Re.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&_e!==void 0&&(ue=ue[_e]),Array.isArray(ue)&&(ue=ue[0]),ue)if(g>=0&&g<=o.width-w&&y>=0&&y<=o.height-N){const Te=re.getBoundFramebuffer(R.READ_FRAMEBUFFER);re.bindFramebuffer(R.READ_FRAMEBUFFER,ue);const Ce=o.textures[se],Oe=Ce.format,Se=Ce.type;o.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+se);const Ne=ri(Ce);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,nt),R.bufferData(R.PIXEL_PACK_BUFFER,oe.byteLength,R.STREAM_READ),R.readPixels(g,y,w,N,ee.convert(Oe),ee.convert(Se),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(R.READ_FRAMEBUFFER,Te);const ze=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await da(R,ze,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,nt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,oe),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(nt),R.deleteSync(ze),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(o,g=null,y=0){const w=Math.pow(2,-y),N=Math.floor(o.image.width*w),oe=Math.floor(o.image.height*w),_e=g!==null?g.x:0,se=g!==null?g.y:0;Pe.setTexture2D(o,0),re.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,y,0,0,_e,se,N,oe),re.unbindTexture()},this.copyTextureToTexture=function(o,g,y=null,w=null,N=0,oe=0){let _e,se,ue,Te,Ce,Oe,Se,Ne,nt;const ze=o.isCompressedTexture?o.mipmaps[oe]:o.image;if(y!==null)_e=y.max.x-y.min.x,se=y.max.y-y.min.y,ue=y.isBox3?y.max.z-y.min.z:1,Te=y.min.x,Ce=y.min.y,Oe=y.isBox3?y.min.z:0;else{const Be=Math.pow(2,-N);_e=Math.floor(o.width*Be),se=Math.floor(o.height*Be),o.isDataArrayTexture?ue=ze.depth:o.isData3DTexture?ue=Math.floor(ze.depth*Be):ue=1,Te=0,Ce=0,Oe=0}w!==null?(Se=w.x,Ne=w.y,nt=w.z):(Se=0,Ne=0,nt=0);const ke=ee.convert(g.format),dt=ee.convert(g.type);let ge;g.isData3DTexture?(Pe.setTexture3D(g,0),ge=R.TEXTURE_3D):g.isDataArrayTexture||g.isCompressedArrayTexture?(Pe.setTexture2DArray(g,0),ge=R.TEXTURE_2D_ARRAY):(Pe.setTexture2D(g,0),ge=R.TEXTURE_2D),re.activeTexture(R.TEXTURE0),re.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,g.flipY),re.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),re.pixelStorei(R.UNPACK_ALIGNMENT,g.unpackAlignment);const pt=re.getParameter(R.UNPACK_ROW_LENGTH),He=re.getParameter(R.UNPACK_IMAGE_HEIGHT),kt=re.getParameter(R.UNPACK_SKIP_PIXELS),ut=re.getParameter(R.UNPACK_SKIP_ROWS),mn=re.getParameter(R.UNPACK_SKIP_IMAGES);re.pixelStorei(R.UNPACK_ROW_LENGTH,ze.width),re.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ze.height),re.pixelStorei(R.UNPACK_SKIP_PIXELS,Te),re.pixelStorei(R.UNPACK_SKIP_ROWS,Ce),re.pixelStorei(R.UNPACK_SKIP_IMAGES,Oe);const Gt=o.isDataArrayTexture||o.isData3DTexture,zt=g.isDataArrayTexture||g.isData3DTexture;if(o.isDepthTexture){const Be=Re.get(o),lt=Re.get(g),Lt=Re.get(Be.__renderTarget),Ke=Re.get(lt.__renderTarget);re.bindFramebuffer(R.READ_FRAMEBUFFER,Lt.__webglFramebuffer),re.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let at=0;at<ue;at++)Gt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Re.get(o).__webglTexture,N,Oe+at),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Re.get(g).__webglTexture,oe,nt+at)),R.blitFramebuffer(Te,Ce,Te+_e,Ce+se,Se,Ne,Se+_e,Ne+se,R.DEPTH_BUFFER_BIT,R.NEAREST);re.bindFramebuffer(R.READ_FRAMEBUFFER,null),re.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(N!==0||o.isRenderTargetTexture||Re.has(o)){const Be=Re.get(o),lt=Re.get(g);re.bindFramebuffer(R.READ_FRAMEBUFFER,W),re.bindFramebuffer(R.DRAW_FRAMEBUFFER,J);for(let Lt=0;Lt<ue;Lt++)Gt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Be.__webglTexture,N,Oe+Lt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Be.__webglTexture,N),zt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,lt.__webglTexture,oe,nt+Lt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,lt.__webglTexture,oe),N!==0?R.blitFramebuffer(Te,Ce,Te+_e,Ce+se,Se,Ne,Se+_e,Ne+se,R.COLOR_BUFFER_BIT,R.NEAREST):zt?R.copyTexSubImage3D(ge,oe,Se,Ne,nt+Lt,Te,Ce,_e,se):R.copyTexSubImage2D(ge,oe,Se,Ne,Te,Ce,_e,se);re.bindFramebuffer(R.READ_FRAMEBUFFER,null),re.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else zt?o.isDataTexture||o.isData3DTexture?R.texSubImage3D(ge,oe,Se,Ne,nt,_e,se,ue,ke,dt,ze.data):g.isCompressedArrayTexture?R.compressedTexSubImage3D(ge,oe,Se,Ne,nt,ze.width,ze.height,ue,ke,ze.data):R.texSubImage3D(ge,oe,Se,Ne,nt,_e,se,ue,ke,dt,ze):o.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,oe,Se,Ne,_e,se,ke,dt,ze.data):o.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,oe,Se,Ne,ze.width,ze.height,ke,ze.data):R.texSubImage2D(R.TEXTURE_2D,oe,Se,Ne,_e,se,ke,dt,ze);re.pixelStorei(R.UNPACK_ROW_LENGTH,pt),re.pixelStorei(R.UNPACK_IMAGE_HEIGHT,He),re.pixelStorei(R.UNPACK_SKIP_PIXELS,kt),re.pixelStorei(R.UNPACK_SKIP_ROWS,ut),re.pixelStorei(R.UNPACK_SKIP_IMAGES,mn),oe===0&&g.generateMipmaps===!0&&g.mipmapsAutoUpdate===!0&&R.generateMipmap(ge),re.unbindTexture()},this.initRenderTarget=function(o){Re.get(o).__webglFramebuffer===void 0&&Pe.setupRenderTarget(o)},this.initTexture=function(o){o.isCubeTexture?Pe.setTextureCube(o,0):o.isData3DTexture?Pe.setTexture3D(o,0):o.isDataArrayTexture||o.isCompressedArrayTexture?Pe.setTexture2DArray(o,0):Pe.setTexture2D(o,0),re.unbindTexture()},this.resetState=function(){Q=0,G=0,j=null,re.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(n),t.unpackColorSpace=et._getUnpackColorSpace()}}function Ad(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),l=new Set(Object.keys(e[0].morphAttributes)),s={},d={},T=e[0].morphTargetsRelative,x=new qn;x.morphTargetsRelative=T;let M=0;for(let A=0;A<e.length;++A){const C=e[A];let _=0,E=0;if(t!==(C.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in C.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(C.attributes[v]),_++}if(_!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(T!==C.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in C.morphAttributes){if(!l.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(C.morphAttributes[v].length!==e[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;d[v]===void 0&&(d[v]=[]),d[v].push(C.morphAttributes[v]),E++}if(E!==l.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(n){let v;if(t)v=C.index.count;else if(C.attributes.position!==void 0)v=C.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;x.addGroup(M,v,A),M+=v}}if(t){let A=0;const C=[];for(let _=0;_<e.length;++_){const E=e[_].index;for(let v=0;v<E.count;++v)C.push(E.getX(v)+A);A+=e[_].attributes.position.count}x.setIndex(C)}for(const A in s){const C=mr(s[A]);if(!C)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;x.setAttribute(A,C)}for(const A in d){const C=d[A][0].length;if(C!==0){x.morphAttributes=x.morphAttributes||{},x.morphAttributes[A]=[];for(let _=0;_<C;++_){const E=[];for(let I=0;I<d[A].length;++I)E.push(d[A][I][_]);const v=mr(E);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;x.morphAttributes[A].push(v)}}}return x}function mr(e){let n,t,i,l=-1,s=0;for(let M=0;M<e.length;++M){const A=e[M];if(n===void 0&&(n=A.array.constructor),n!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=A.itemSize),t!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=A.normalized),i!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const C=A.isInterleavedBufferAttribute?It:A.gpuType;if(l===-1&&(l=C),l!==C)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=A.count*t}const d=new n(s),T=new Er(d,t,i);let x=0;for(let M=0;M<e.length;++M){const A=e[M];if(A.isInterleavedBufferAttribute){const C=x/t;for(let _=0,E=A.count;_<E;_++)for(let v=0;v<t;v++){const I=A.getComponent(_,v);T.setComponent(_+C,v,I)}}else d.set(A.array,x);x+=A.count*t}return l!==void 0&&(T.gpuType=l),T}const xd=new Float64Array(1);new Int32Array(xd.buffer);const ln=new Ge;function Rt(e,n,t,i,l,s){const d=2*Math.PI*l/4,T=Math.max(s-2*l,0),x=Math.PI/4;ln.copy(n),ln[i]=0,ln.normalize();const M=.5*d/(d+T),A=1-ln.angleTo(e)/x;return Math.sign(ln[t])===1?A*M:T/(d+T)+M+M*(1-A)}class ta extends bn{constructor(n=1,t=1,i=1,l=2,s=.1){const d=l*2+1;if(s=Math.min(n/2,t/2,i/2,s),super(1,1,1,d,d,d),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:l,radius:s},d===1)return;const T=this.toNonIndexed();this.index=null,this.attributes.position=T.attributes.position,this.attributes.normal=T.attributes.normal,this.attributes.uv=T.attributes.uv;const x=new Ge,M=new Ge,A=new Ge(n,t,i).divideScalar(2).subScalar(s),C=this.attributes.position.array,_=this.attributes.normal.array,E=this.attributes.uv.array,v=C.length/6,I=new Ge,f=.5/d;for(let c=0,S=0;c<C.length;c+=3,S+=2)switch(x.fromArray(C,c),M.copy(x),M.x-=Math.sign(M.x)*f,M.y-=Math.sign(M.y)*f,M.z-=Math.sign(M.z)*f,M.normalize(),C[c+0]=A.x*Math.sign(x.x)+M.x*s,C[c+1]=A.y*Math.sign(x.y)+M.y*s,C[c+2]=A.z*Math.sign(x.z)+M.z*s,_[c+0]=M.x,_[c+1]=M.y,_[c+2]=M.z,Math.floor(c/v)){case 0:I.set(1,0,0),E[S+0]=Rt(I,M,"z","y",s,i),E[S+1]=1-Rt(I,M,"y","z",s,t);break;case 1:I.set(-1,0,0),E[S+0]=1-Rt(I,M,"z","y",s,i),E[S+1]=1-Rt(I,M,"y","z",s,t);break;case 2:I.set(0,1,0),E[S+0]=1-Rt(I,M,"x","z",s,n),E[S+1]=Rt(I,M,"z","x",s,i);break;case 3:I.set(0,-1,0),E[S+0]=1-Rt(I,M,"x","z",s,n),E[S+1]=1-Rt(I,M,"z","x",s,i);break;case 4:I.set(0,0,1),E[S+0]=1-Rt(I,M,"x","y",s,n),E[S+1]=1-Rt(I,M,"y","x",s,t);break;case 5:I.set(0,0,-1),E[S+0]=Rt(I,M,"x","y",s,n),E[S+1]=1-Rt(I,M,"y","x",s,t);break}}static fromJSON(n){return new ta(n.width,n.height,n.depth,n.segments,n.radius)}}export{ta as R,Rd as W,Ad as m};
