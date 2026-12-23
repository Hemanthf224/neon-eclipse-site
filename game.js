(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var gr="170";var Tu=0,Hc=1,Nu=2;var Ff=1,Wu=2,Bi=3,Kn=0,an=1,ti=2,nl=0,uA=1,Hn=2,Sc=3,Cc=4,Yu=5,bl=100,Du=101,Fu=102,Lu=103,zu=104,Ou=200,Pu=201,e6=202,t6=203,na=204,ia=205,n6=206,i6=207,l6=208,A6=209,o6=210,f6=211,s6=212,a6=213,r6=214,la=0,Aa=1,oa=2,yA=3,fa=4,sa=5,aa=6,ra=7,Lf=0,dr=1,c6=2,il=0,m6=1,u6=2,w6=3,_r=4,j6=5,Z6=6,y6=7,Ec="attached",k6="detached",n5=300,kA=301,pA=302,co=303,ca=304,zf=306,wi=1e3,bi=1001,mo=1002,kn=1003,Br=1004;var aA=1005;var Lt=1006,Ao=1007;var ui=1008;var Ui=1009,i5=1010,l5=1011,uo=1012,br=1013,Mi=1014,ii=1015,Si=1016,Rr=1017,qr=1018,$A=1020,A5=35902,o5=1021,f5=1022,En=1023,s5=1024,a5=1025,wA=1026,hA=1027,Ur=1028,Mr=1029,r5=1030,Ir=1031;var vr=1033,kf=33776,pf=33777,$f=33778,hf=33779,ma=35840,ua=35841,wa=35842,ja=35843,Za=36196,ya=37492,ka=37496,pa=37808,$a=37809,ha=37810,ga=37811,da=37812,_a=37813,Ba=37814,ba=37815,Ra=37816,qa=37817,Ua=37818,Ma=37819,Ia=37820,va=37821,gf=36492,Qa=36494,Ja=36495,c5=36283,Va=36284,Xa=36285,xa=36286,p6=2200,$6=2201,h6=2202,gA=2300,dA=2301,$s=2302,rA=2400,cA=2401,df=2402,Qr=2500,g6=2501,m5=0,Of=1,$o=2,d6=3200,_6=3201;var Pf=0,B6=1,Pi="",pt="srgb",hn="srgb-linear",es="linear",It="srgb";var Tl=7680;var Kc=519,b6=512,R6=513,q6=514,u5=515,U6=516,M6=517,I6=518,v6=519,Ha=35044,VA=35048;var Gc="300 es",Ri=2e3,_f=2001,Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let A=i.indexOf(t);A!==-1&&i.splice(A,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let A=0,o=i.length;A<o;A++)i[A].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tc=1234567,oo=Math.PI/180,_A=180/Math.PI;function li(){let l=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zn[l&255]+Zn[l>>8&255]+Zn[l>>16&255]+Zn[l>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]).toLowerCase()}function sn(l,e,t){return Math.max(e,Math.min(t,l))}function Jr(l,e){return(l%e+e)%e}function Q6(l,e,t,n,i){return n+(l-e)*(i-n)/(t-e)}function J6(l,e,t){return l!==e?(t-l)/(e-l):0}function fo(l,e,t){return(1-t)*l+t*e}function V6(l,e,t,n){return fo(l,e,1-Math.exp(-t*n))}function X6(l,e=1){return e-Math.abs(Jr(l,e*2)-e)}function x6(l,e,t){return l<=e?0:l>=t?1:(l=(l-e)/(t-e),l*l*(3-2*l))}function H6(l,e,t){return l<=e?0:l>=t?1:(l=(l-e)/(t-e),l*l*l*(l*(l*6-15)+10))}function S6(l,e){return l+Math.floor(Math.random()*(e-l+1))}function C6(l,e){return l+Math.random()*(e-l)}function E6(l){return l*(.5-Math.random())}function K6(l){l!==void 0&&(Tc=l);let e=Tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function G6(l){return l*oo}function T6(l){return l*_A}function N6(l){return(l&l-1)===0&&l!==0}function W6(l){return Math.pow(2,Math.ceil(Math.log(l)/Math.LN2))}function Y6(l){return Math.pow(2,Math.floor(Math.log(l)/Math.LN2))}function D6(l,e,t,n,i){let A=Math.cos,o=Math.sin,f=A(t/2),s=o(t/2),a=A((e+n)/2),r=o((e+n)/2),m=A((e-n)/2),u=o((e-n)/2),Z=A((n-e)/2),w=o((n-e)/2);switch(i){case"XYX":l.set(f*r,s*m,s*u,f*a);break;case"YZY":l.set(s*u,f*r,s*m,f*a);break;case"ZXZ":l.set(s*m,s*u,f*r,f*a);break;case"XZX":l.set(f*r,s*w,s*Z,f*a);break;case"YXY":l.set(s*Z,f*r,s*w,f*a);break;case"ZYZ":l.set(s*w,s*Z,f*r,f*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ni(l,e){switch(e.constructor){case Float32Array:return l;case Uint32Array:return l/4294967295;case Uint16Array:return l/65535;case Uint8Array:return l/255;case Int32Array:return Math.max(l/2147483647,-1);case Int16Array:return Math.max(l/32767,-1);case Int8Array:return Math.max(l/127,-1);default:throw new Error("Invalid component type.")}}function Ut(l,e){switch(e.constructor){case Float32Array:return l;case Uint32Array:return Math.round(l*4294967295);case Uint16Array:return Math.round(l*65535);case Uint8Array:return Math.round(l*255);case Int32Array:return Math.round(l*2147483647);case Int16Array:return Math.round(l*32767);case Int8Array:return Math.round(l*127);default:throw new Error("Invalid component type.")}}var Qt={DEG2RAD:oo,RAD2DEG:_A,generateUUID:li,clamp:sn,euclideanModulo:Jr,mapLinear:Q6,inverseLerp:J6,lerp:fo,damp:V6,pingpong:X6,smoothstep:x6,smootherstep:H6,randInt:S6,randFloat:C6,randFloatSpread:E6,seededRandom:K6,degToRad:G6,radToDeg:T6,isPowerOfTwo:N6,ceilPowerOfTwo:W6,floorPowerOfTwo:Y6,setQuaternionFromProperEuler:D6,normalize:Ut,denormalize:ni},Me=class l{constructor(e=0,t=0){l.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),A=this.x-e.x,o=this.y-e.y;return this.x=A*n-o*i+e.x,this.y=A*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class l{constructor(e,t,n,i,A,o,f,s,a){l.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,A,o,f,s,a)}set(e,t,n,i,A,o,f,s,a){let r=this.elements;return r[0]=e,r[1]=i,r[2]=f,r[3]=t,r[4]=A,r[5]=s,r[6]=n,r[7]=o,r[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,A=this.elements,o=n[0],f=n[3],s=n[6],a=n[1],r=n[4],m=n[7],u=n[2],Z=n[5],w=n[8],y=i[0],j=i[3],c=i[6],p=i[1],$=i[4],k=i[7],b=i[2],h=i[5],_=i[8];return A[0]=o*y+f*p+s*b,A[3]=o*j+f*$+s*h,A[6]=o*c+f*k+s*_,A[1]=a*y+r*p+m*b,A[4]=a*j+r*$+m*h,A[7]=a*c+r*k+m*_,A[2]=u*y+Z*p+w*b,A[5]=u*j+Z*$+w*h,A[8]=u*c+Z*k+w*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],A=e[3],o=e[4],f=e[5],s=e[6],a=e[7],r=e[8];return t*o*r-t*f*a-n*A*r+n*f*s+i*A*a-i*o*s}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],A=e[3],o=e[4],f=e[5],s=e[6],a=e[7],r=e[8],m=r*o-f*a,u=f*s-r*A,Z=a*A-o*s,w=t*m+n*u+i*Z;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/w;return e[0]=m*y,e[1]=(i*a-r*n)*y,e[2]=(f*n-i*o)*y,e[3]=u*y,e[4]=(r*t-i*s)*y,e[5]=(i*A-f*t)*y,e[6]=Z*y,e[7]=(n*s-a*t)*y,e[8]=(o*t-n*A)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,A,o,f){let s=Math.cos(A),a=Math.sin(A);return this.set(n*s,n*a,-n*(s*o+a*f)+o+e,-i*a,i*s,-i*(-a*o+s*f)+f+t,0,0,1),this}scale(e,t){return this.premultiply(hs.makeScale(e,t)),this}rotate(e){return this.premultiply(hs.makeRotation(-e)),this}translate(e,t){return this.premultiply(hs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hs=new ct;function w5(l){for(let e=l.length-1;e>=0;--e)if(l[e]>=65535)return!0;return!1}function wo(l){return document.createElementNS("http://www.w3.org/1999/xhtml",l)}function F6(){let l=wo("canvas");return l.style.display="block",l}var Nc={};function io(l){l in Nc||(Nc[l]=!0,console.warn(l))}function L6(l,e,t){return new Promise(function(n,i){function A(){switch(l.clientWaitSync(e,l.SYNC_FLUSH_COMMANDS_BIT,0)){case l.WAIT_FAILED:i();break;case l.TIMEOUT_EXPIRED:setTimeout(A,t);break;default:n()}}setTimeout(A,t)})}function z6(l){let e=l.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function O6(l){let e=l.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var kt={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(l,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===It&&(l.r=qi(l.r),l.g=qi(l.g),l.b=qi(l.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(l.applyMatrix3(this.spaces[e].toXYZ),l.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===It&&(l.r=jA(l.r),l.g=jA(l.g),l.b=jA(l.b))),l},fromWorkingColorSpace:function(l,e){return this.convert(l,this.workingColorSpace,e)},toWorkingColorSpace:function(l,e){return this.convert(l,e,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Pi?es:this.spaces[l].transfer},getLuminanceCoefficients:function(l,e=this.workingColorSpace){return l.fromArray(this.spaces[e].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,e,t){return l.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}};function qi(l){return l<.04045?l*.0773993808:Math.pow(l*.9478672986+.0521327014,2.4)}function jA(l){return l<.0031308?l*12.92:1.055*Math.pow(l,.41666)-.055}var Wc=[.64,.33,.3,.6,.15,.06],Yc=[.2126,.7152,.0722],Dc=[.3127,.329],Fc=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);kt.define({[hn]:{primaries:Wc,whitePoint:Dc,transfer:es,toXYZ:Fc,fromXYZ:Lc,luminanceCoefficients:Yc,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:Wc,whitePoint:Dc,transfer:It,toXYZ:Fc,fromXYZ:Lc,luminanceCoefficients:Yc,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}});var Nl,Sa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Nl===void 0&&(Nl=wo("canvas")),Nl.width=e.width,Nl.height=e.height;let n=Nl.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Nl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),A=i.data;for(let o=0;o<A.length;o++)A[o]=qi(A[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},P6=0,Bf=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:P6++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let A;if(Array.isArray(i)){A=[];for(let o=0,f=i.length;o<f;o++)i[o].isDataTexture?A.push(gs(i[o].image)):A.push(gs(i[o]))}else A=gs(i);n.url=A}return t||(e.images[this.uuid]=n),n}};function gs(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap?Sa.getDataURL(l):l.data?{data:Array.from(l.data),width:l.width,height:l.height,type:l.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ew=0,rn=class l extends Ii{constructor(e=l.DEFAULT_IMAGE,t=l.DEFAULT_MAPPING,n=bi,i=bi,A=Lt,o=ui,f=En,s=Ui,a=l.DEFAULT_ANISOTROPY,r=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ew++}),this.uuid=li(),this.name="",this.source=new Bf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=A,this.minFilter=o,this.anisotropy=a,this.format=f,this.internalFormat=null,this.type=s,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=r,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==n5)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=n5;rn.DEFAULT_ANISOTROPY=1;var $t=class l{constructor(e=0,t=0,n=0,i=1){l.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,A=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*A,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*A,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*A,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*A,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,A,s=e.elements,a=s[0],r=s[4],m=s[8],u=s[1],Z=s[5],w=s[9],y=s[2],j=s[6],c=s[10];if(Math.abs(r-u)<.01&&Math.abs(m-y)<.01&&Math.abs(w-j)<.01){if(Math.abs(r+u)<.1&&Math.abs(m+y)<.1&&Math.abs(w+j)<.1&&Math.abs(a+Z+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let $=(a+1)/2,k=(Z+1)/2,b=(c+1)/2,h=(r+u)/4,_=(m+y)/4,q=(w+j)/4;return $>k&&$>b?$<.01?(n=0,i=.707106781,A=.707106781):(n=Math.sqrt($),i=h/n,A=_/n):k>b?k<.01?(n=.707106781,i=0,A=.707106781):(i=Math.sqrt(k),n=h/i,A=q/i):b<.01?(n=.707106781,i=.707106781,A=0):(A=Math.sqrt(b),n=_/A,i=q/A),this.set(n,i,A,t),this}let p=Math.sqrt((j-w)*(j-w)+(m-y)*(m-y)+(u-r)*(u-r));return Math.abs(p)<.001&&(p=1),this.x=(j-w)/p,this.y=(m-y)/p,this.z=(u-r)/p,this.w=Math.acos((a+Z+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends Ii{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let A=new rn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);A.flipY=!1,A.generateMipmaps=n.generateMipmaps,A.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let f=0;f<o;f++)this.textures[f]=A.clone(),this.textures[f].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,A=this.textures.length;i<A;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Bf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Ca{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bf=class extends rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kn,this.minFilter=kn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kn,this.minFilter=kn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,A,o,f){let s=n[i+0],a=n[i+1],r=n[i+2],m=n[i+3],u=A[o+0],Z=A[o+1],w=A[o+2],y=A[o+3];if(f===0){e[t+0]=s,e[t+1]=a,e[t+2]=r,e[t+3]=m;return}if(f===1){e[t+0]=u,e[t+1]=Z,e[t+2]=w,e[t+3]=y;return}if(m!==y||s!==u||a!==Z||r!==w){let j=1-f,c=s*u+a*Z+r*w+m*y,p=c>=0?1:-1,$=1-c*c;if($>Number.EPSILON){let b=Math.sqrt($),h=Math.atan2(b,c*p);j=Math.sin(j*h)/b,f=Math.sin(f*h)/b}let k=f*p;if(s=s*j+u*k,a=a*j+Z*k,r=r*j+w*k,m=m*j+y*k,j===1-f){let b=1/Math.sqrt(s*s+a*a+r*r+m*m);s*=b,a*=b,r*=b,m*=b}}e[t]=s,e[t+1]=a,e[t+2]=r,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,i,A,o){let f=n[i],s=n[i+1],a=n[i+2],r=n[i+3],m=A[o],u=A[o+1],Z=A[o+2],w=A[o+3];return e[t]=f*w+r*m+s*Z-a*u,e[t+1]=s*w+r*u+a*m-f*Z,e[t+2]=a*w+r*Z+f*u-s*m,e[t+3]=r*w-f*m-s*u-a*Z,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,A=e._z,o=e._order,f=Math.cos,s=Math.sin,a=f(n/2),r=f(i/2),m=f(A/2),u=s(n/2),Z=s(i/2),w=s(A/2);switch(o){case"XYZ":this._x=u*r*m+a*Z*w,this._y=a*Z*m-u*r*w,this._z=a*r*w+u*Z*m,this._w=a*r*m-u*Z*w;break;case"YXZ":this._x=u*r*m+a*Z*w,this._y=a*Z*m-u*r*w,this._z=a*r*w-u*Z*m,this._w=a*r*m+u*Z*w;break;case"ZXY":this._x=u*r*m-a*Z*w,this._y=a*Z*m+u*r*w,this._z=a*r*w+u*Z*m,this._w=a*r*m-u*Z*w;break;case"ZYX":this._x=u*r*m-a*Z*w,this._y=a*Z*m+u*r*w,this._z=a*r*w-u*Z*m,this._w=a*r*m+u*Z*w;break;case"YZX":this._x=u*r*m+a*Z*w,this._y=a*Z*m+u*r*w,this._z=a*r*w-u*Z*m,this._w=a*r*m-u*Z*w;break;case"XZY":this._x=u*r*m-a*Z*w,this._y=a*Z*m-u*r*w,this._z=a*r*w+u*Z*m,this._w=a*r*m+u*Z*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],A=t[8],o=t[1],f=t[5],s=t[9],a=t[2],r=t[6],m=t[10],u=n+f+m;if(u>0){let Z=.5/Math.sqrt(u+1);this._w=.25/Z,this._x=(r-s)*Z,this._y=(A-a)*Z,this._z=(o-i)*Z}else if(n>f&&n>m){let Z=2*Math.sqrt(1+n-f-m);this._w=(r-s)/Z,this._x=.25*Z,this._y=(i+o)/Z,this._z=(A+a)/Z}else if(f>m){let Z=2*Math.sqrt(1+f-n-m);this._w=(A-a)/Z,this._x=(i+o)/Z,this._y=.25*Z,this._z=(s+r)/Z}else{let Z=2*Math.sqrt(1+m-n-f);this._w=(o-i)/Z,this._x=(A+a)/Z,this._y=(s+r)/Z,this._z=.25*Z}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,A=e._z,o=e._w,f=t._x,s=t._y,a=t._z,r=t._w;return this._x=n*r+o*f+i*a-A*s,this._y=i*r+o*s+A*f-n*a,this._z=A*r+o*a+n*s-i*f,this._w=o*r-n*f-i*s-A*a,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,A=this._z,o=this._w,f=o*e._w+n*e._x+i*e._y+A*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=o,this._x=n,this._y=i,this._z=A,this;let s=1-f*f;if(s<=Number.EPSILON){let Z=1-t;return this._w=Z*o+t*this._w,this._x=Z*n+t*this._x,this._y=Z*i+t*this._y,this._z=Z*A+t*this._z,this.normalize(),this}let a=Math.sqrt(s),r=Math.atan2(a,f),m=Math.sin((1-t)*r)/a,u=Math.sin(t*r)/a;return this._w=o*m+this._w*u,this._x=n*m+this._x*u,this._y=i*m+this._y*u,this._z=A*m+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),A=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),A*Math.sin(t),A*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},v=class l{constructor(e=0,t=0,n=0){l.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,A=e.elements;return this.x=A[0]*t+A[3]*n+A[6]*i,this.y=A[1]*t+A[4]*n+A[7]*i,this.z=A[2]*t+A[5]*n+A[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,A=e.elements,o=1/(A[3]*t+A[7]*n+A[11]*i+A[15]);return this.x=(A[0]*t+A[4]*n+A[8]*i+A[12])*o,this.y=(A[1]*t+A[5]*n+A[9]*i+A[13])*o,this.z=(A[2]*t+A[6]*n+A[10]*i+A[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,A=e.x,o=e.y,f=e.z,s=e.w,a=2*(o*i-f*n),r=2*(f*t-A*i),m=2*(A*n-o*t);return this.x=t+s*a+o*m-f*r,this.y=n+s*r+f*a-A*m,this.z=i+s*m+A*r-o*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,A=e.elements;return this.x=A[0]*t+A[4]*n+A[8]*i,this.y=A[1]*t+A[5]*n+A[9]*i,this.z=A[2]*t+A[6]*n+A[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,A=e.z,o=t.x,f=t.y,s=t.z;return this.x=i*s-A*f,this.y=A*o-n*s,this.z=n*f-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ds.copy(this).projectOnVector(e),this.sub(ds)}reflect(e){return this.sub(ds.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ds=new v,zc=new vn,Gn=class{constructor(e=new v(1/0,1/0,1/0),t=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let A=n.getAttribute("position");if(t===!0&&A!==void 0&&e.isInstancedMesh!==!0)for(let o=0,f=A.count;o<f;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(A,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let i=e.children;for(let A=0,o=i.length;A<o;A++)this.expandByObject(i[A],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(WA),Eo.subVectors(this.max,WA),Wl.subVectors(e.a,WA),Yl.subVectors(e.b,WA),Dl.subVectors(e.c,WA),Yi.subVectors(Yl,Wl),Di.subVectors(Dl,Yl),pl.subVectors(Wl,Dl);let t=[0,-Yi.z,Yi.y,0,-Di.z,Di.y,0,-pl.z,pl.y,Yi.z,0,-Yi.x,Di.z,0,-Di.x,pl.z,0,-pl.x,-Yi.y,Yi.x,0,-Di.y,Di.x,0,-pl.y,pl.x,0];return!_s(t,Wl,Yl,Dl,Eo)||(t=[1,0,0,0,1,0,0,0,1],!_s(t,Wl,Yl,Dl,Eo))?!1:(Ko.crossVectors(Yi,Di),t=[Ko.x,Ko.y,Ko.z],_s(t,Wl,Yl,Dl,Eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pi=[new v,new v,new v,new v,new v,new v,new v,new v],zn=new v,Co=new Gn,Wl=new v,Yl=new v,Dl=new v,Yi=new v,Di=new v,pl=new v,WA=new v,Eo=new v,Ko=new v,$l=new v;function _s(l,e,t,n,i){for(let A=0,o=l.length-3;A<=o;A+=3){$l.fromArray(l,A);let f=i.x*Math.abs($l.x)+i.y*Math.abs($l.y)+i.z*Math.abs($l.z),s=e.dot($l),a=t.dot($l),r=n.dot($l);if(Math.max(-Math.max(s,a,r),Math.min(s,a,r))>f)return!1}return!0}var tw=new Gn,YA=new v,Bs=new v,Un=class{constructor(e=new v,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tw.setFromPoints(e).getCenter(n);let i=0;for(let A=0,o=e.length;A<o;A++)i=Math.max(i,n.distanceToSquared(e[A]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;YA.subVectors(e,this.center);let t=YA.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(YA,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(YA.copy(e.center).add(Bs)),this.expandByPoint(YA.copy(e.center).sub(Bs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new v,bs=new v,Go=new v,Fi=new v,Rs=new v,To=new v,qs=new v,BA=class{constructor(e=new v,t=new v(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){bs.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(bs);let A=e.distanceTo(t)*.5,o=-this.direction.dot(Go),f=Fi.dot(this.direction),s=-Fi.dot(Go),a=Fi.lengthSq(),r=Math.abs(1-o*o),m,u,Z,w;if(r>0)if(m=o*s-f,u=o*f-s,w=A*r,m>=0)if(u>=-w)if(u<=w){let y=1/r;m*=y,u*=y,Z=m*(m+o*u+2*f)+u*(o*m+u+2*s)+a}else u=A,m=Math.max(0,-(o*u+f)),Z=-m*m+u*(u+2*s)+a;else u=-A,m=Math.max(0,-(o*u+f)),Z=-m*m+u*(u+2*s)+a;else u<=-w?(m=Math.max(0,-(-o*A+f)),u=m>0?-A:Math.min(Math.max(-A,-s),A),Z=-m*m+u*(u+2*s)+a):u<=w?(m=0,u=Math.min(Math.max(-A,-s),A),Z=u*(u+2*s)+a):(m=Math.max(0,-(o*A+f)),u=m>0?A:Math.min(Math.max(-A,-s),A),Z=-m*m+u*(u+2*s)+a);else u=o>0?-A:A,m=Math.max(0,-(o*u+f)),Z=-m*m+u*(u+2*s)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,m),i&&i.copy(bs).addScaledVector(Go,u),Z}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),i=$i.dot($i)-n*n,A=e.radius*e.radius;if(i>A)return null;let o=Math.sqrt(A-i),f=n-o,s=n+o;return s<0?null:f<0?this.at(s,t):this.at(f,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,A,o,f,s,a=1/this.direction.x,r=1/this.direction.y,m=1/this.direction.z,u=this.origin;return a>=0?(n=(e.min.x-u.x)*a,i=(e.max.x-u.x)*a):(n=(e.max.x-u.x)*a,i=(e.min.x-u.x)*a),r>=0?(A=(e.min.y-u.y)*r,o=(e.max.y-u.y)*r):(A=(e.max.y-u.y)*r,o=(e.min.y-u.y)*r),n>o||A>i||((A>n||isNaN(n))&&(n=A),(o<i||isNaN(i))&&(i=o),m>=0?(f=(e.min.z-u.z)*m,s=(e.max.z-u.z)*m):(f=(e.max.z-u.z)*m,s=(e.min.z-u.z)*m),n>s||f>i)||((f>n||n!==n)&&(n=f),(s<i||i!==i)&&(i=s),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,i,A){Rs.subVectors(t,e),To.subVectors(n,e),qs.crossVectors(Rs,To);let o=this.direction.dot(qs),f;if(o>0){if(i)return null;f=1}else if(o<0)f=-1,o=-o;else return null;Fi.subVectors(this.origin,e);let s=f*this.direction.dot(To.crossVectors(Fi,To));if(s<0)return null;let a=f*this.direction.dot(Rs.cross(Fi));if(a<0||s+a>o)return null;let r=-f*Fi.dot(qs);return r<0?null:this.at(r/o,A)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class l{constructor(e,t,n,i,A,o,f,s,a,r,m,u,Z,w,y,j){l.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,A,o,f,s,a,r,m,u,Z,w,y,j)}set(e,t,n,i,A,o,f,s,a,r,m,u,Z,w,y,j){let c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=i,c[1]=A,c[5]=o,c[9]=f,c[13]=s,c[2]=a,c[6]=r,c[10]=m,c[14]=u,c[3]=Z,c[7]=w,c[11]=y,c[15]=j,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new l().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Fl.setFromMatrixColumn(e,0).length(),A=1/Fl.setFromMatrixColumn(e,1).length(),o=1/Fl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*A,t[5]=n[5]*A,t[6]=n[6]*A,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,A=e.z,o=Math.cos(n),f=Math.sin(n),s=Math.cos(i),a=Math.sin(i),r=Math.cos(A),m=Math.sin(A);if(e.order==="XYZ"){let u=o*r,Z=o*m,w=f*r,y=f*m;t[0]=s*r,t[4]=-s*m,t[8]=a,t[1]=Z+w*a,t[5]=u-y*a,t[9]=-f*s,t[2]=y-u*a,t[6]=w+Z*a,t[10]=o*s}else if(e.order==="YXZ"){let u=s*r,Z=s*m,w=a*r,y=a*m;t[0]=u+y*f,t[4]=w*f-Z,t[8]=o*a,t[1]=o*m,t[5]=o*r,t[9]=-f,t[2]=Z*f-w,t[6]=y+u*f,t[10]=o*s}else if(e.order==="ZXY"){let u=s*r,Z=s*m,w=a*r,y=a*m;t[0]=u-y*f,t[4]=-o*m,t[8]=w+Z*f,t[1]=Z+w*f,t[5]=o*r,t[9]=y-u*f,t[2]=-o*a,t[6]=f,t[10]=o*s}else if(e.order==="ZYX"){let u=o*r,Z=o*m,w=f*r,y=f*m;t[0]=s*r,t[4]=w*a-Z,t[8]=u*a+y,t[1]=s*m,t[5]=y*a+u,t[9]=Z*a-w,t[2]=-a,t[6]=f*s,t[10]=o*s}else if(e.order==="YZX"){let u=o*s,Z=o*a,w=f*s,y=f*a;t[0]=s*r,t[4]=y-u*m,t[8]=w*m+Z,t[1]=m,t[5]=o*r,t[9]=-f*r,t[2]=-a*r,t[6]=Z*m+w,t[10]=u-y*m}else if(e.order==="XZY"){let u=o*s,Z=o*a,w=f*s,y=f*a;t[0]=s*r,t[4]=-m,t[8]=a*r,t[1]=u*m+y,t[5]=o*r,t[9]=Z*m-w,t[2]=w*m-Z,t[6]=f*r,t[10]=y*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nw,e,iw)}lookAt(e,t,n){let i=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Li.crossVectors(n,Xn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Li.crossVectors(n,Xn)),Li.normalize(),No.crossVectors(Xn,Li),i[0]=Li.x,i[4]=No.x,i[8]=Xn.x,i[1]=Li.y,i[5]=No.y,i[9]=Xn.y,i[2]=Li.z,i[6]=No.z,i[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,A=this.elements,o=n[0],f=n[4],s=n[8],a=n[12],r=n[1],m=n[5],u=n[9],Z=n[13],w=n[2],y=n[6],j=n[10],c=n[14],p=n[3],$=n[7],k=n[11],b=n[15],h=i[0],_=i[4],q=i[8],g=i[12],d=i[1],U=i[5],X=i[9],V=i[13],N=i[2],Q=i[6],H=i[10],T=i[14],S=i[3],z=i[7],ie=i[11],me=i[15];return A[0]=o*h+f*d+s*N+a*S,A[4]=o*_+f*U+s*Q+a*z,A[8]=o*q+f*X+s*H+a*ie,A[12]=o*g+f*V+s*T+a*me,A[1]=r*h+m*d+u*N+Z*S,A[5]=r*_+m*U+u*Q+Z*z,A[9]=r*q+m*X+u*H+Z*ie,A[13]=r*g+m*V+u*T+Z*me,A[2]=w*h+y*d+j*N+c*S,A[6]=w*_+y*U+j*Q+c*z,A[10]=w*q+y*X+j*H+c*ie,A[14]=w*g+y*V+j*T+c*me,A[3]=p*h+$*d+k*N+b*S,A[7]=p*_+$*U+k*Q+b*z,A[11]=p*q+$*X+k*H+b*ie,A[15]=p*g+$*V+k*T+b*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],A=e[12],o=e[1],f=e[5],s=e[9],a=e[13],r=e[2],m=e[6],u=e[10],Z=e[14],w=e[3],y=e[7],j=e[11],c=e[15];return w*(+A*s*m-i*a*m-A*f*u+n*a*u+i*f*Z-n*s*Z)+y*(+t*s*Z-t*a*u+A*o*u-i*o*Z+i*a*r-A*s*r)+j*(+t*a*m-t*f*Z-A*o*m+n*o*Z+A*f*r-n*a*r)+c*(-i*f*r-t*s*m+t*f*u+i*o*m-n*o*u+n*s*r)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],A=e[3],o=e[4],f=e[5],s=e[6],a=e[7],r=e[8],m=e[9],u=e[10],Z=e[11],w=e[12],y=e[13],j=e[14],c=e[15],p=m*j*a-y*u*a+y*s*Z-f*j*Z-m*s*c+f*u*c,$=w*u*a-r*j*a-w*s*Z+o*j*Z+r*s*c-o*u*c,k=r*y*a-w*m*a+w*f*Z-o*y*Z-r*f*c+o*m*c,b=w*m*s-r*y*s-w*f*u+o*y*u+r*f*j-o*m*j,h=t*p+n*$+i*k+A*b;if(h===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/h;return e[0]=p*_,e[1]=(y*u*A-m*j*A-y*i*Z+n*j*Z+m*i*c-n*u*c)*_,e[2]=(f*j*A-y*s*A+y*i*a-n*j*a-f*i*c+n*s*c)*_,e[3]=(m*s*A-f*u*A-m*i*a+n*u*a+f*i*Z-n*s*Z)*_,e[4]=$*_,e[5]=(r*j*A-w*u*A+w*i*Z-t*j*Z-r*i*c+t*u*c)*_,e[6]=(w*s*A-o*j*A-w*i*a+t*j*a+o*i*c-t*s*c)*_,e[7]=(o*u*A-r*s*A+r*i*a-t*u*a-o*i*Z+t*s*Z)*_,e[8]=k*_,e[9]=(w*m*A-r*y*A-w*n*Z+t*y*Z+r*n*c-t*m*c)*_,e[10]=(o*y*A-w*f*A+w*n*a-t*y*a-o*n*c+t*f*c)*_,e[11]=(r*f*A-o*m*A-r*n*a+t*m*a+o*n*Z-t*f*Z)*_,e[12]=b*_,e[13]=(r*y*i-w*m*i+w*n*u-t*y*u-r*n*j+t*m*j)*_,e[14]=(w*f*i-o*y*i-w*n*s+t*y*s+o*n*j-t*f*j)*_,e[15]=(o*m*i-r*f*i+r*n*s-t*m*s-o*n*u+t*f*u)*_,this}scale(e){let t=this.elements,n=e.x,i=e.y,A=e.z;return t[0]*=n,t[4]*=i,t[8]*=A,t[1]*=n,t[5]*=i,t[9]*=A,t[2]*=n,t[6]*=i,t[10]*=A,t[3]*=n,t[7]*=i,t[11]*=A,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),A=1-n,o=e.x,f=e.y,s=e.z,a=A*o,r=A*f;return this.set(a*o+n,a*f-i*s,a*s+i*f,0,a*f+i*s,r*f+n,r*s-i*o,0,a*s-i*f,r*s+i*o,A*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,A,o){return this.set(1,n,A,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,A=t._x,o=t._y,f=t._z,s=t._w,a=A+A,r=o+o,m=f+f,u=A*a,Z=A*r,w=A*m,y=o*r,j=o*m,c=f*m,p=s*a,$=s*r,k=s*m,b=n.x,h=n.y,_=n.z;return i[0]=(1-(y+c))*b,i[1]=(Z+k)*b,i[2]=(w-$)*b,i[3]=0,i[4]=(Z-k)*h,i[5]=(1-(u+c))*h,i[6]=(j+p)*h,i[7]=0,i[8]=(w+$)*_,i[9]=(j-p)*_,i[10]=(1-(u+y))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,A=Fl.set(i[0],i[1],i[2]).length(),o=Fl.set(i[4],i[5],i[6]).length(),f=Fl.set(i[8],i[9],i[10]).length();this.determinant()<0&&(A=-A),e.x=i[12],e.y=i[13],e.z=i[14],On.copy(this);let a=1/A,r=1/o,m=1/f;return On.elements[0]*=a,On.elements[1]*=a,On.elements[2]*=a,On.elements[4]*=r,On.elements[5]*=r,On.elements[6]*=r,On.elements[8]*=m,On.elements[9]*=m,On.elements[10]*=m,t.setFromRotationMatrix(On),n.x=A,n.y=o,n.z=f,this}makePerspective(e,t,n,i,A,o,f=Ri){let s=this.elements,a=2*A/(t-e),r=2*A/(n-i),m=(t+e)/(t-e),u=(n+i)/(n-i),Z,w;if(f===Ri)Z=-(o+A)/(o-A),w=-2*o*A/(o-A);else if(f===_f)Z=-o/(o-A),w=-o*A/(o-A);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return s[0]=a,s[4]=0,s[8]=m,s[12]=0,s[1]=0,s[5]=r,s[9]=u,s[13]=0,s[2]=0,s[6]=0,s[10]=Z,s[14]=w,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,i,A,o,f=Ri){let s=this.elements,a=1/(t-e),r=1/(n-i),m=1/(o-A),u=(t+e)*a,Z=(n+i)*r,w,y;if(f===Ri)w=(o+A)*m,y=-2*m;else if(f===_f)w=A*m,y=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return s[0]=2*a,s[4]=0,s[8]=0,s[12]=-u,s[1]=0,s[5]=2*r,s[9]=0,s[13]=-Z,s[2]=0,s[6]=0,s[10]=y,s[14]=-w,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fl=new v,On=new We,nw=new v(0,0,0),iw=new v(1,1,1),Li=new v,No=new v,Xn=new v,Oc=new We,Pc=new vn,Tn=class l{constructor(e=0,t=0,n=0,i=l.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,A=i[0],o=i[4],f=i[8],s=i[1],a=i[5],r=i[9],m=i[2],u=i[6],Z=i[10];switch(t){case"XYZ":this._y=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-r,Z),this._z=Math.atan2(-o,A)):(this._x=Math.atan2(u,a),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(r,-1,1)),Math.abs(r)<.9999999?(this._y=Math.atan2(f,Z),this._z=Math.atan2(s,a)):(this._y=Math.atan2(-m,A),this._z=0);break;case"ZXY":this._x=Math.asin(sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,Z),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(s,A));break;case"ZYX":this._y=Math.asin(-sn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,Z),this._z=Math.atan2(s,A)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(sn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-r,a),this._y=Math.atan2(-m,A)):(this._x=0,this._y=Math.atan2(f,Z));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,a),this._y=Math.atan2(f,A)):(this._x=Math.atan2(-r,Z),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Rf=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lw=0,em=new v,Ll=new vn,hi=new We,Wo=new v,DA=new v,Aw=new v,ow=new vn,tm=new v(1,0,0),nm=new v(0,1,0),im=new v(0,0,1),lm={type:"added"},fw={type:"removed"},zl={type:"childadded",child:null},Us={type:"childremoved",child:null},vt=class l extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lw++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=l.DEFAULT_UP.clone();let e=new v,t=new Tn,n=new vn,i=new v(1,1,1);function A(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(A),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new ct}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=l.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=l.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ll.setFromAxisAngle(e,t),this.quaternion.multiply(Ll),this}rotateOnWorldAxis(e,t){return Ll.setFromAxisAngle(e,t),this.quaternion.premultiply(Ll),this}rotateX(e){return this.rotateOnAxis(tm,e)}rotateY(e){return this.rotateOnAxis(nm,e)}rotateZ(e){return this.rotateOnAxis(im,e)}translateOnAxis(e,t){return em.copy(e).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tm,e)}translateY(e){return this.translateOnAxis(nm,e)}translateZ(e){return this.translateOnAxis(im,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wo.copy(e):Wo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),DA.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(DA,Wo,this.up):hi.lookAt(Wo,DA,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),Ll.setFromRotationMatrix(hi),this.quaternion.premultiply(Ll.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lm),zl.child=e,this.dispatchEvent(zl),zl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fw),Us.child=e,this.dispatchEvent(Us),Us.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lm),zl.child=e,this.dispatchEvent(zl),zl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let A=0,o=i.length;A<o;A++)i[A].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(DA,e,Aw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(DA,ow,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let A=0,o=i.length;A<o;A++)i[A].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function A(f,s){return f[s.uuid]===void 0&&(f[s.uuid]=s.toJSON(e)),s.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=A(e.geometries,this.geometry);let f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){let s=f.shapes;if(Array.isArray(s))for(let a=0,r=s.length;a<r;a++){let m=s[a];A(e.shapes,m)}else A(e.shapes,s)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(A(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let f=[];for(let s=0,a=this.material.length;s<a;s++)f.push(A(e.materials,this.material[s]));i.material=f}else i.material=A(e.materials,this.material);if(this.children.length>0){i.children=[];for(let f=0;f<this.children.length;f++)i.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let f=0;f<this.animations.length;f++){let s=this.animations[f];i.animations.push(A(e.animations,s))}}if(t){let f=o(e.geometries),s=o(e.materials),a=o(e.textures),r=o(e.images),m=o(e.shapes),u=o(e.skeletons),Z=o(e.animations),w=o(e.nodes);f.length>0&&(n.geometries=f),s.length>0&&(n.materials=s),a.length>0&&(n.textures=a),r.length>0&&(n.images=r),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),Z.length>0&&(n.animations=Z),w.length>0&&(n.nodes=w)}return n.object=i,n;function o(f){let s=[];for(let a in f){let r=f[a];delete r.metadata,s.push(r)}return s}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};vt.DEFAULT_UP=new v(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new v,gi=new v,Ms=new v,di=new v,Ol=new v,Pl=new v,Am=new v,Is=new v,vs=new v,Qs=new v,Js=new $t,Vs=new $t,Xs=new $t,el=class l{constructor(e=new v,t=new v,n=new v){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Pn.subVectors(e,t),i.cross(Pn);let A=i.lengthSq();return A>0?i.multiplyScalar(1/Math.sqrt(A)):i.set(0,0,0)}static getBarycoord(e,t,n,i,A){Pn.subVectors(i,t),gi.subVectors(n,t),Ms.subVectors(e,t);let o=Pn.dot(Pn),f=Pn.dot(gi),s=Pn.dot(Ms),a=gi.dot(gi),r=gi.dot(Ms),m=o*a-f*f;if(m===0)return A.set(0,0,0),null;let u=1/m,Z=(a*s-f*r)*u,w=(o*r-f*s)*u;return A.set(1-Z-w,w,Z)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,i,A,o,f,s){return this.getBarycoord(e,t,n,i,di)===null?(s.x=0,s.y=0,"z"in s&&(s.z=0),"w"in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(A,di.x),s.addScaledVector(o,di.y),s.addScaledVector(f,di.z),s)}static getInterpolatedAttribute(e,t,n,i,A,o){return Js.setScalar(0),Vs.setScalar(0),Xs.setScalar(0),Js.fromBufferAttribute(e,t),Vs.fromBufferAttribute(e,n),Xs.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Js,A.x),o.addScaledVector(Vs,A.y),o.addScaledVector(Xs,A.z),o}static isFrontFacing(e,t,n,i){return Pn.subVectors(n,t),gi.subVectors(e,t),Pn.cross(gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Pn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return l.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return l.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,A){return l.getInterpolation(e,this.a,this.b,this.c,t,n,i,A)}containsPoint(e){return l.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return l.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,A=this.c,o,f;Ol.subVectors(i,n),Pl.subVectors(A,n),Is.subVectors(e,n);let s=Ol.dot(Is),a=Pl.dot(Is);if(s<=0&&a<=0)return t.copy(n);vs.subVectors(e,i);let r=Ol.dot(vs),m=Pl.dot(vs);if(r>=0&&m<=r)return t.copy(i);let u=s*m-r*a;if(u<=0&&s>=0&&r<=0)return o=s/(s-r),t.copy(n).addScaledVector(Ol,o);Qs.subVectors(e,A);let Z=Ol.dot(Qs),w=Pl.dot(Qs);if(w>=0&&Z<=w)return t.copy(A);let y=Z*a-s*w;if(y<=0&&a>=0&&w<=0)return f=a/(a-w),t.copy(n).addScaledVector(Pl,f);let j=r*w-Z*m;if(j<=0&&m-r>=0&&Z-w>=0)return Am.subVectors(A,i),f=(m-r)/(m-r+(Z-w)),t.copy(i).addScaledVector(Am,f);let c=1/(j+y+u);return o=y*c,f=u*c,t.copy(n).addScaledVector(Ol,o).addScaledVector(Pl,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},j5={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function xs(l,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?l+(e-l)*6*t:t<1/2?e:t<2/3?l+(e-l)*6*(2/3-t):l}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=kt.workingColorSpace){if(e=Jr(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let A=n<=.5?n*(1+t):n+t-n*t,o=2*n-A;this.r=xs(o,A,e+1/3),this.g=xs(o,A,e),this.b=xs(o,A,e-1/3)}return kt.toWorkingColorSpace(this,i),this}setStyle(e,t=pt){function n(A){A!==void 0&&parseFloat(A)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let A,o=i[1],f=i[2];switch(o){case"rgb":case"rgba":if(A=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return n(A[4]),this.setRGB(Math.min(255,parseInt(A[1],10))/255,Math.min(255,parseInt(A[2],10))/255,Math.min(255,parseInt(A[3],10))/255,t);if(A=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return n(A[4]),this.setRGB(Math.min(100,parseInt(A[1],10))/100,Math.min(100,parseInt(A[2],10))/100,Math.min(100,parseInt(A[3],10))/100,t);break;case"hsl":case"hsla":if(A=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return n(A[4]),this.setHSL(parseFloat(A[1])/360,parseFloat(A[2])/100,parseFloat(A[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let A=i[1],o=A.length;if(o===3)return this.setRGB(parseInt(A.charAt(0),16)/15,parseInt(A.charAt(1),16)/15,parseInt(A.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(A,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=j5[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=jA(e.r),this.g=jA(e.g),this.b=jA(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return kt.fromWorkingColorSpace(yn.copy(this),e),Math.round(sn(yn.r*255,0,255))*65536+Math.round(sn(yn.g*255,0,255))*256+Math.round(sn(yn.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.fromWorkingColorSpace(yn.copy(this),t);let n=yn.r,i=yn.g,A=yn.b,o=Math.max(n,i,A),f=Math.min(n,i,A),s,a,r=(f+o)/2;if(f===o)s=0,a=0;else{let m=o-f;switch(a=r<=.5?m/(o+f):m/(2-o-f),o){case n:s=(i-A)/m+(i<A?6:0);break;case i:s=(A-n)/m+2;break;case A:s=(n-i)/m+4;break}s/=6}return e.h=s,e.s=a,e.l=r,e}getRGB(e,t=kt.workingColorSpace){return kt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=pt){kt.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,i=yn.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Yo);let n=fo(zi.h,Yo.h,t),i=fo(zi.s,Yo.s,t),A=fo(zi.l,Yo.l,t);return this.setHSL(n,i,A),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,A=e.elements;return this.r=A[0]*t+A[3]*n+A[6]*i,this.g=A[1]*t+A[4]*n+A[7]*i,this.b=A[2]*t+A[5]*n+A[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ue;Ue.NAMES=j5;var sw=0,pn=class extends Ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sw++}),this.uuid=li(),this.name="",this.blending=uA,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=bl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=yA,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==uA&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==bl&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yA&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tl&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Tl&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Tl&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(A){let o=[];for(let f in A){let s=A[f];delete s.metadata,o.push(s)}return o}if(t){let A=i(e.textures),o=i(e.images);A.length>0&&(n.textures=A),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let A=0;A!==i;++A)n[A]=t[A].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},st=class extends pn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Lf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new v,Do=new Me,Mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ha,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,A=this.itemSize;i<A;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,A){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),i=Ut(i,this.array),A=Ut(A,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=A,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ha&&(e.usage=this.usage),e}};var qf=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Uf=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vt=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},aw=0,Cn=new We,Hs=new vt,eA=new v,xn=new Gn,FA=new Gn,fn=new v,Kt=class l extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aw++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w5(e)?Uf:qf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let A=new ct().getNormalMatrix(e);n.applyNormalMatrix(A),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Hs.lookAt(e),Hs.updateMatrix(),this.applyMatrix4(Hs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eA).negate(),this.translate(eA.x,eA.y,eA.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,A=e.length;i<A;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{for(let n=0,i=t.count;n<i;n++){let A=e[n];t.setXYZ(n,A.x,A.y,A.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let A=t[n];xn.setFromBufferAttribute(A),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let A=0,o=t.length;A<o;A++){let f=t[A];FA.setFromBufferAttribute(f),this.morphTargetsRelative?(fn.addVectors(xn.min,FA.min),xn.expandByPoint(fn),fn.addVectors(xn.max,FA.max),xn.expandByPoint(fn)):(xn.expandByPoint(FA.min),xn.expandByPoint(FA.max))}xn.getCenter(n);let i=0;for(let A=0,o=e.count;A<o;A++)fn.fromBufferAttribute(e,A),i=Math.max(i,n.distanceToSquared(fn));if(t)for(let A=0,o=t.length;A<o;A++){let f=t[A],s=this.morphTargetsRelative;for(let a=0,r=f.count;a<r;a++)fn.fromBufferAttribute(f,a),s&&(eA.fromBufferAttribute(e,a),fn.add(eA)),i=Math.max(i,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,A=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),f=[],s=[];for(let q=0;q<n.count;q++)f[q]=new v,s[q]=new v;let a=new v,r=new v,m=new v,u=new Me,Z=new Me,w=new Me,y=new v,j=new v;function c(q,g,d){a.fromBufferAttribute(n,q),r.fromBufferAttribute(n,g),m.fromBufferAttribute(n,d),u.fromBufferAttribute(A,q),Z.fromBufferAttribute(A,g),w.fromBufferAttribute(A,d),r.sub(a),m.sub(a),Z.sub(u),w.sub(u);let U=1/(Z.x*w.y-w.x*Z.y);isFinite(U)&&(y.copy(r).multiplyScalar(w.y).addScaledVector(m,-Z.y).multiplyScalar(U),j.copy(m).multiplyScalar(Z.x).addScaledVector(r,-w.x).multiplyScalar(U),f[q].add(y),f[g].add(y),f[d].add(y),s[q].add(j),s[g].add(j),s[d].add(j))}let p=this.groups;p.length===0&&(p=[{start:0,count:e.count}]);for(let q=0,g=p.length;q<g;++q){let d=p[q],U=d.start,X=d.count;for(let V=U,N=U+X;V<N;V+=3)c(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let $=new v,k=new v,b=new v,h=new v;function _(q){b.fromBufferAttribute(i,q),h.copy(b);let g=f[q];$.copy(g),$.sub(b.multiplyScalar(b.dot(g))).normalize(),k.crossVectors(h,g);let U=k.dot(s[q])<0?-1:1;o.setXYZW(q,$.x,$.y,$.z,U)}for(let q=0,g=p.length;q<g;++q){let d=p[q],U=d.start,X=d.count;for(let V=U,N=U+X;V<N;V+=3)_(e.getX(V+0)),_(e.getX(V+1)),_(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,Z=n.count;u<Z;u++)n.setXYZ(u,0,0,0);let i=new v,A=new v,o=new v,f=new v,s=new v,a=new v,r=new v,m=new v;if(e)for(let u=0,Z=e.count;u<Z;u+=3){let w=e.getX(u+0),y=e.getX(u+1),j=e.getX(u+2);i.fromBufferAttribute(t,w),A.fromBufferAttribute(t,y),o.fromBufferAttribute(t,j),r.subVectors(o,A),m.subVectors(i,A),r.cross(m),f.fromBufferAttribute(n,w),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,j),f.add(r),s.add(r),a.add(r),n.setXYZ(w,f.x,f.y,f.z),n.setXYZ(y,s.x,s.y,s.z),n.setXYZ(j,a.x,a.y,a.z)}else for(let u=0,Z=t.count;u<Z;u+=3)i.fromBufferAttribute(t,u+0),A.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),r.subVectors(o,A),m.subVectors(i,A),r.cross(m),n.setXYZ(u+0,r.x,r.y,r.z),n.setXYZ(u+1,r.x,r.y,r.z),n.setXYZ(u+2,r.x,r.y,r.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(f,s){let a=f.array,r=f.itemSize,m=f.normalized,u=new a.constructor(s.length*r),Z=0,w=0;for(let y=0,j=s.length;y<j;y++){f.isInterleavedBufferAttribute?Z=s[y]*f.data.stride+f.offset:Z=s[y]*r;for(let c=0;c<r;c++)u[w++]=a[Z++]}return new Mt(u,r,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new l,n=this.index.array,i=this.attributes;for(let f in i){let s=i[f],a=e(s,n);t.setAttribute(f,a)}let A=this.morphAttributes;for(let f in A){let s=[],a=A[f];for(let r=0,m=a.length;r<m;r++){let u=a[r],Z=e(u,n);s.push(Z)}t.morphAttributes[f]=s}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let f=0,s=o.length;f<s;f++){let a=o[f];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let s=this.parameters;for(let a in s)s[a]!==void 0&&(e[a]=s[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let s in n){let a=n[s];e.data.attributes[s]=a.toJSON(e.data)}let i={},A=!1;for(let s in this.morphAttributes){let a=this.morphAttributes[s],r=[];for(let m=0,u=a.length;m<u;m++){let Z=a[m];r.push(Z.toJSON(e.data))}r.length>0&&(i[s]=r,A=!0)}A&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let a in i){let r=i[a];this.setAttribute(a,r.clone(t))}let A=e.morphAttributes;for(let a in A){let r=[],m=A[a];for(let u=0,Z=m.length;u<Z;u++)r.push(m[u].clone(t));this.morphAttributes[a]=r}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let a=0,r=o.length;a<r;a++){let m=o[a];this.addGroup(m.start,m.count,m.materialIndex)}let f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},om=new We,hl=new BA,Fo=new Un,fm=new v,Lo=new v,zo=new v,Oo=new v,Ss=new v,Po=new v,sm=new v,ef=new v,ft=class extends vt{constructor(e=new Kt,t=new st){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let A=0,o=i.length;A<o;A++){let f=i[A].name||String(A);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=A}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,A=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let f=this.morphTargetInfluences;if(A&&f){Po.set(0,0,0);for(let s=0,a=A.length;s<a;s++){let r=f[s],m=A[s];r!==0&&(Ss.fromBufferAttribute(m,e),o?Po.addScaledVector(Ss,r):Po.addScaledVector(Ss.sub(t),r))}t.add(Po)}return t}raycast(e,t){let n=this.geometry,i=this.material,A=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(A),hl.copy(e.ray).recast(e.near),!(Fo.containsPoint(hl.origin)===!1&&(hl.intersectSphere(Fo,fm)===null||hl.origin.distanceToSquared(fm)>(e.far-e.near)**2))&&(om.copy(A).invert(),hl.copy(e.ray).applyMatrix4(om),!(n.boundingBox!==null&&hl.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hl)))}_computeIntersections(e,t,n){let i,A=this.geometry,o=this.material,f=A.index,s=A.attributes.position,a=A.attributes.uv,r=A.attributes.uv1,m=A.attributes.normal,u=A.groups,Z=A.drawRange;if(f!==null)if(Array.isArray(o))for(let w=0,y=u.length;w<y;w++){let j=u[w],c=o[j.materialIndex],p=Math.max(j.start,Z.start),$=Math.min(f.count,Math.min(j.start+j.count,Z.start+Z.count));for(let k=p,b=$;k<b;k+=3){let h=f.getX(k),_=f.getX(k+1),q=f.getX(k+2);i=tf(this,c,e,n,a,r,m,h,_,q),i&&(i.faceIndex=Math.floor(k/3),i.face.materialIndex=j.materialIndex,t.push(i))}}else{let w=Math.max(0,Z.start),y=Math.min(f.count,Z.start+Z.count);for(let j=w,c=y;j<c;j+=3){let p=f.getX(j),$=f.getX(j+1),k=f.getX(j+2);i=tf(this,o,e,n,a,r,m,p,$,k),i&&(i.faceIndex=Math.floor(j/3),t.push(i))}}else if(s!==void 0)if(Array.isArray(o))for(let w=0,y=u.length;w<y;w++){let j=u[w],c=o[j.materialIndex],p=Math.max(j.start,Z.start),$=Math.min(s.count,Math.min(j.start+j.count,Z.start+Z.count));for(let k=p,b=$;k<b;k+=3){let h=k,_=k+1,q=k+2;i=tf(this,c,e,n,a,r,m,h,_,q),i&&(i.faceIndex=Math.floor(k/3),i.face.materialIndex=j.materialIndex,t.push(i))}}else{let w=Math.max(0,Z.start),y=Math.min(s.count,Z.start+Z.count);for(let j=w,c=y;j<c;j+=3){let p=j,$=j+1,k=j+2;i=tf(this,o,e,n,a,r,m,p,$,k),i&&(i.faceIndex=Math.floor(j/3),t.push(i))}}}};function rw(l,e,t,n,i,A,o,f){let s;if(e.side===an?s=n.intersectTriangle(o,A,i,!0,f):s=n.intersectTriangle(i,A,o,e.side===Kn,f),s===null)return null;ef.copy(f),ef.applyMatrix4(l.matrixWorld);let a=t.ray.origin.distanceTo(ef);return a<t.near||a>t.far?null:{distance:a,point:ef.clone(),object:l}}function tf(l,e,t,n,i,A,o,f,s,a){l.getVertexPosition(f,Lo),l.getVertexPosition(s,zo),l.getVertexPosition(a,Oo);let r=rw(l,e,t,n,Lo,zo,Oo,sm);if(r){let m=new v;el.getBarycoord(sm,Lo,zo,Oo,m),i&&(r.uv=el.getInterpolatedAttribute(i,f,s,a,m,new Me)),A&&(r.uv1=el.getInterpolatedAttribute(A,f,s,a,m,new Me)),o&&(r.normal=el.getInterpolatedAttribute(o,f,s,a,m,new v),r.normal.dot(n.direction)>0&&r.normal.multiplyScalar(-1));let u={a:f,b:s,c:a,normal:new v,materialIndex:0};el.getNormal(Lo,zo,Oo,u.normal),r.face=u,r.barycoord=m}return r}var $n=class l extends Kt{constructor(e=1,t=1,n=1,i=1,A=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:A,depthSegments:o};let f=this;i=Math.floor(i),A=Math.floor(A),o=Math.floor(o);let s=[],a=[],r=[],m=[],u=0,Z=0;w("z","y","x",-1,-1,n,t,e,o,A,0),w("z","y","x",1,-1,n,t,-e,o,A,1),w("x","z","y",1,1,e,n,t,i,o,2),w("x","z","y",1,-1,e,n,-t,i,o,3),w("x","y","z",1,-1,e,t,n,i,A,4),w("x","y","z",-1,-1,e,t,-n,i,A,5),this.setIndex(s),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(m,2));function w(y,j,c,p,$,k,b,h,_,q,g){let d=k/_,U=b/q,X=k/2,V=b/2,N=h/2,Q=_+1,H=q+1,T=0,S=0,z=new v;for(let ie=0;ie<H;ie++){let me=ie*U-V;for(let re=0;re<Q;re++){let pe=re*d-X;z[y]=pe*p,z[j]=me*$,z[c]=N,a.push(z.x,z.y,z.z),z[y]=0,z[j]=0,z[c]=h>0?1:-1,r.push(z.x,z.y,z.z),m.push(re/_),m.push(1-ie/q),T+=1}}for(let ie=0;ie<q;ie++)for(let me=0;me<_;me++){let re=u+me+Q*ie,pe=u+me+Q*(ie+1),W=u+(me+1)+Q*(ie+1),O=u+(me+1)+Q*ie;s.push(re,pe,O),s.push(pe,W,O),S+=6}f.addGroup(Z,S,g),Z+=S,u+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bA(l){let e={};for(let t in l){e[t]={};for(let n in l[t]){let i=l[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Rn(l){let e={};for(let t=0;t<l.length;t++){let n=bA(l[t]);for(let i in n)e[i]=n[i]}return e}function cw(l){let e=[];for(let t=0;t<l.length;t++)e.push(l[t].clone());return e}function Z5(l){let e=l.getRenderTarget();return e===null?l.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}var Vr={clone:bA,merge:Rn},mw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends pn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mw,this.fragmentShader=uw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bA(e.uniforms),this.uniformsGroups=cw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mf=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new v,am=new Me,rm=new Me,xt=class extends Mf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_A*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _A*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,am,rm),t.subVectors(rm,am)}setViewOffset(e,t,n,i,A,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=A,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,A=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let s=o.fullWidth,a=o.fullHeight;A+=o.offsetX*i/s,t-=o.offsetY*n/a,i*=o.width/s,n*=o.height/a}let f=this.filmOffset;f!==0&&(A+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(A,A+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tA=-90,nA=1,Ka=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new xt(tA,nA,e,t);i.layers=this.layers,this.add(i);let A=new xt(tA,nA,e,t);A.layers=this.layers,this.add(A);let o=new xt(tA,nA,e,t);o.layers=this.layers,this.add(o);let f=new xt(tA,nA,e,t);f.layers=this.layers,this.add(f);let s=new xt(tA,nA,e,t);s.layers=this.layers,this.add(s);let a=new xt(tA,nA,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,A,o,f,s]=t;for(let a of t)this.remove(a);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),A.up.set(0,0,-1),A.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===_f)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),A.up.set(0,0,1),A.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[A,o,f,s,a,r]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),Z=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,A),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,f),e.setRenderTarget(n,3,i),e.render(t,s),e.setRenderTarget(n,4,i),e.render(t,a),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,r),e.setRenderTarget(m,u,Z),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},If=class extends rn{constructor(e,t,n,i,A,o,f,s,a,r){e=e!==void 0?e:[],t=t!==void 0?t:kA,super(e,t,n,i,A,o,f,s,a,r),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ga=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new If(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Lt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $n(5,5,5),A=new Xt({name:"CubemapFromEquirect",uniforms:bA(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:nl});A.uniforms.tEquirect.value=t;let o=new ft(i,A),f=t.minFilter;return t.minFilter===ui&&(t.minFilter=Lt),new Ka(1,10,this).update(e,o),t.minFilter=f,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let A=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(A)}},Cs=new v,ww=new v,jw=new ct,ei=class{constructor(e=new v(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Cs.subVectors(n,t).cross(ww.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Cs),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let A=-(e.start.dot(this.normal)+this.constant)/i;return A<0||A>1?null:t.copy(e.start).addScaledVector(n,A)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jw.getNormalMatrix(e),i=this.coplanarPoint(Cs).applyMatrix4(e),A=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(A),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gl=new Un,nf=new v,ql=class{constructor(e=new ei,t=new ei,n=new ei,i=new ei,A=new ei,o=new ei){this.planes=[e,t,n,i,A,o]}set(e,t,n,i,A,o){let f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(n),f[3].copy(i),f[4].copy(A),f[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri){let n=this.planes,i=e.elements,A=i[0],o=i[1],f=i[2],s=i[3],a=i[4],r=i[5],m=i[6],u=i[7],Z=i[8],w=i[9],y=i[10],j=i[11],c=i[12],p=i[13],$=i[14],k=i[15];if(n[0].setComponents(s-A,u-a,j-Z,k-c).normalize(),n[1].setComponents(s+A,u+a,j+Z,k+c).normalize(),n[2].setComponents(s+o,u+r,j+w,k+p).normalize(),n[3].setComponents(s-o,u-r,j-w,k-p).normalize(),n[4].setComponents(s-f,u-m,j-y,k-$).normalize(),t===Ri)n[5].setComponents(s+f,u+m,j+y,k+$).normalize();else if(t===_f)n[5].setComponents(f,m,y,$).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gl)}intersectsSprite(e){return gl.center.set(0,0,0),gl.radius=.7071067811865476,gl.applyMatrix4(e.matrixWorld),this.intersectsSphere(gl)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let A=0;A<6;A++)if(t[A].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(nf.x=i.normal.x>0?e.max.x:e.min.x,nf.y=i.normal.y>0?e.max.y:e.min.y,nf.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(nf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function y5(){let l=null,e=!1,t=null,n=null;function i(A,o){t(A,o),n=l.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=l.requestAnimationFrame(i),e=!0)},stop:function(){l.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(A){t=A},setContext:function(A){l=A}}}function Zw(l){let e=new WeakMap;function t(f,s){let a=f.array,r=f.usage,m=a.byteLength,u=l.createBuffer();l.bindBuffer(s,u),l.bufferData(s,a,r),f.onUploadCallback();let Z;if(a instanceof Float32Array)Z=l.FLOAT;else if(a instanceof Uint16Array)f.isFloat16BufferAttribute?Z=l.HALF_FLOAT:Z=l.UNSIGNED_SHORT;else if(a instanceof Int16Array)Z=l.SHORT;else if(a instanceof Uint32Array)Z=l.UNSIGNED_INT;else if(a instanceof Int32Array)Z=l.INT;else if(a instanceof Int8Array)Z=l.BYTE;else if(a instanceof Uint8Array)Z=l.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)Z=l.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:u,type:Z,bytesPerElement:a.BYTES_PER_ELEMENT,version:f.version,size:m}}function n(f,s,a){let r=s.array,m=s.updateRanges;if(l.bindBuffer(a,f),m.length===0)l.bufferSubData(a,0,r);else{m.sort((Z,w)=>Z.start-w.start);let u=0;for(let Z=1;Z<m.length;Z++){let w=m[u],y=m[Z];y.start<=w.start+w.count+1?w.count=Math.max(w.count,y.start+y.count-w.start):(++u,m[u]=y)}m.length=u+1;for(let Z=0,w=m.length;Z<w;Z++){let y=m[Z];l.bufferSubData(a,y.start*r.BYTES_PER_ELEMENT,r,y.start,y.count)}s.clearUpdateRanges()}s.onUploadCallback()}function i(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function A(f){f.isInterleavedBufferAttribute&&(f=f.data);let s=e.get(f);s&&(l.deleteBuffer(s.buffer),e.delete(f))}function o(f,s){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){let r=e.get(f);(!r||r.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}let a=e.get(f);if(a===void 0)e.set(f,t(f,s));else if(a.version<f.version){if(a.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,f,s),a.version=f.version}}return{get:i,remove:A,update:o}}var Ht=class l extends Kt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let A=e/2,o=t/2,f=Math.floor(n),s=Math.floor(i),a=f+1,r=s+1,m=e/f,u=t/s,Z=[],w=[],y=[],j=[];for(let c=0;c<r;c++){let p=c*u-o;for(let $=0;$<a;$++){let k=$*m-A;w.push(k,-p,0),y.push(0,0,1),j.push($/f),j.push(1-c/s)}}for(let c=0;c<s;c++)for(let p=0;p<f;p++){let $=p+a*c,k=p+a*(c+1),b=p+1+a*(c+1),h=p+1+a*c;Z.push($,k,h),Z.push(k,b,h)}this.setIndex(Z),this.setAttribute("position",new Vt(w,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(j,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.width,e.height,e.widthSegments,e.heightSegments)}},yw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kw=`#ifdef USE_ALPHAHASH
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
#endif`,pw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$w=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dw=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_w=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bw=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,bw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mw=`#ifdef USE_IRIDESCENCE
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
#endif`,Iw=`#ifdef USE_BUMPMAP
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
#endif`,vw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sw=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cw=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Ew=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Kw=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ww=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zw=`#ifdef USE_ENVMAP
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
#endif`,Ow=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,e4=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t4=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n4=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i4=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l4=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,A4=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o4=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s4=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,a4=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,r4=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m4=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w4=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,j4=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Z4=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,y4=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,k4=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p4=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$4=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h4=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g4=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d4=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_4=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B4=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b4=`#if defined( USE_POINTS_UV )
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
#endif`,R4=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q4=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U4=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M4=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I4=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v4=`#ifdef USE_MORPHTARGETS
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
#endif`,Q4=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J4=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,V4=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,X4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H4=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S4=`#ifdef USE_NORMALMAP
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
#endif`,C4=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,W4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O4=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,P4=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,e1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,t1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,n1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,o1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y1=`uniform sampler2D t2D;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_1=`#define DISTANCE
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
}`,B1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,I1=`uniform vec3 diffuse;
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
}`,v1=`#define LAMBERT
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
}`,Q1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,J1=`#define MATCAP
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
}`,V1=`#define MATCAP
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
}`,X1=`#define NORMAL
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
}`,x1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H1=`#define PHONG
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
}`,S1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,C1=`#define STANDARD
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
}`,E1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,K1=`#define TOON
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
}`,G1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,T1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,Y1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,D1=`uniform float rotation;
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
}`,F1=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:yw,alphahash_pars_fragment:kw,alphamap_fragment:pw,alphamap_pars_fragment:$w,alphatest_fragment:hw,alphatest_pars_fragment:gw,aomap_fragment:dw,aomap_pars_fragment:_w,batching_pars_vertex:Bw,batching_vertex:bw,begin_vertex:Rw,beginnormal_vertex:qw,bsdfs:Uw,iridescence_fragment:Mw,bumpmap_pars_fragment:Iw,clipping_planes_fragment:vw,clipping_planes_pars_fragment:Qw,clipping_planes_pars_vertex:Jw,clipping_planes_vertex:Vw,color_fragment:Xw,color_pars_fragment:xw,color_pars_vertex:Hw,color_vertex:Sw,common:Cw,cube_uv_reflection_fragment:Ew,defaultnormal_vertex:Kw,displacementmap_pars_vertex:Gw,displacementmap_vertex:Tw,emissivemap_fragment:Nw,emissivemap_pars_fragment:Ww,colorspace_fragment:Yw,colorspace_pars_fragment:Dw,envmap_fragment:Fw,envmap_common_pars_fragment:Lw,envmap_pars_fragment:zw,envmap_pars_vertex:Ow,envmap_physical_pars_fragment:a4,envmap_vertex:Pw,fog_vertex:e4,fog_pars_vertex:t4,fog_fragment:n4,fog_pars_fragment:i4,gradientmap_pars_fragment:l4,lightmap_pars_fragment:A4,lights_lambert_fragment:o4,lights_lambert_pars_fragment:f4,lights_pars_begin:s4,lights_toon_fragment:r4,lights_toon_pars_fragment:c4,lights_phong_fragment:m4,lights_phong_pars_fragment:u4,lights_physical_fragment:w4,lights_physical_pars_fragment:j4,lights_fragment_begin:Z4,lights_fragment_maps:y4,lights_fragment_end:k4,logdepthbuf_fragment:p4,logdepthbuf_pars_fragment:$4,logdepthbuf_pars_vertex:h4,logdepthbuf_vertex:g4,map_fragment:d4,map_pars_fragment:_4,map_particle_fragment:B4,map_particle_pars_fragment:b4,metalnessmap_fragment:R4,metalnessmap_pars_fragment:q4,morphinstance_vertex:U4,morphcolor_vertex:M4,morphnormal_vertex:I4,morphtarget_pars_vertex:v4,morphtarget_vertex:Q4,normal_fragment_begin:J4,normal_fragment_maps:V4,normal_pars_fragment:X4,normal_pars_vertex:x4,normal_vertex:H4,normalmap_pars_fragment:S4,clearcoat_normal_fragment_begin:C4,clearcoat_normal_fragment_maps:E4,clearcoat_pars_fragment:K4,iridescence_pars_fragment:G4,opaque_fragment:T4,packing:N4,premultiplied_alpha_fragment:W4,project_vertex:Y4,dithering_fragment:D4,dithering_pars_fragment:F4,roughnessmap_fragment:L4,roughnessmap_pars_fragment:z4,shadowmap_pars_fragment:O4,shadowmap_pars_vertex:P4,shadowmap_vertex:e1,shadowmask_pars_fragment:t1,skinbase_vertex:n1,skinning_pars_vertex:i1,skinning_vertex:l1,skinnormal_vertex:A1,specularmap_fragment:o1,specularmap_pars_fragment:f1,tonemapping_fragment:s1,tonemapping_pars_fragment:a1,transmission_fragment:r1,transmission_pars_fragment:c1,uv_pars_fragment:m1,uv_pars_vertex:u1,uv_vertex:w1,worldpos_vertex:j1,background_vert:Z1,background_frag:y1,backgroundCube_vert:k1,backgroundCube_frag:p1,cube_vert:$1,cube_frag:h1,depth_vert:g1,depth_frag:d1,distanceRGBA_vert:_1,distanceRGBA_frag:B1,equirect_vert:b1,equirect_frag:R1,linedashed_vert:q1,linedashed_frag:U1,meshbasic_vert:M1,meshbasic_frag:I1,meshlambert_vert:v1,meshlambert_frag:Q1,meshmatcap_vert:J1,meshmatcap_frag:V1,meshnormal_vert:X1,meshnormal_frag:x1,meshphong_vert:H1,meshphong_frag:S1,meshphysical_vert:C1,meshphysical_frag:E1,meshtoon_vert:K1,meshtoon_frag:G1,points_vert:T1,points_frag:N1,shadow_vert:W1,shadow_frag:Y1,sprite_vert:D1,sprite_frag:F1},Be={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},mi={basic:{uniforms:Rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Rn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Rn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Rn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Rn([Be.points,Be.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Rn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Rn([Be.common,Be.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Rn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Rn([Be.sprite,Be.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Rn([Be.common,Be.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Rn([Be.lights,Be.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};mi.physical={uniforms:Rn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var lf={r:0,b:0,g:0},dl=new Tn,L1=new We;function z1(l,e,t,n,i,A,o){let f=new Ue(0),s=A===!0?0:1,a,r,m=null,u=0,Z=null;function w(p){let $=p.isScene===!0?p.background:null;return $&&$.isTexture&&($=(p.backgroundBlurriness>0?t:e).get($)),$}function y(p){let $=!1,k=w(p);k===null?c(f,s):k&&k.isColor&&(c(k,1),$=!0);let b=l.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(l.autoClear||$)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),l.clear(l.autoClearColor,l.autoClearDepth,l.autoClearStencil))}function j(p,$){let k=w($);k&&(k.isCubeTexture||k.mapping===zf)?(r===void 0&&(r=new ft(new $n(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:bA(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),r.geometry.deleteAttribute("normal"),r.geometry.deleteAttribute("uv"),r.onBeforeRender=function(b,h,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(r.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(r)),dl.copy($.backgroundRotation),dl.x*=-1,dl.y*=-1,dl.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(dl.y*=-1,dl.z*=-1),r.material.uniforms.envMap.value=k,r.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,r.material.uniforms.backgroundBlurriness.value=$.backgroundBlurriness,r.material.uniforms.backgroundIntensity.value=$.backgroundIntensity,r.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(dl)),r.material.toneMapped=kt.getTransfer(k.colorSpace)!==It,(m!==k||u!==k.version||Z!==l.toneMapping)&&(r.material.needsUpdate=!0,m=k,u=k.version,Z=l.toneMapping),r.layers.enableAll(),p.unshift(r,r.geometry,r.material,0,0,null)):k&&k.isTexture&&(a===void 0&&(a=new ft(new Ht(2,2),new Xt({name:"BackgroundMaterial",uniforms:bA(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=k,a.material.uniforms.backgroundIntensity.value=$.backgroundIntensity,a.material.toneMapped=kt.getTransfer(k.colorSpace)!==It,k.matrixAutoUpdate===!0&&k.updateMatrix(),a.material.uniforms.uvTransform.value.copy(k.matrix),(m!==k||u!==k.version||Z!==l.toneMapping)&&(a.material.needsUpdate=!0,m=k,u=k.version,Z=l.toneMapping),a.layers.enableAll(),p.unshift(a,a.geometry,a.material,0,0,null))}function c(p,$){p.getRGB(lf,Z5(l)),n.buffers.color.setClear(lf.r,lf.g,lf.b,$,o)}return{getClearColor:function(){return f},setClearColor:function(p,$=1){f.set(p),s=$,c(f,s)},getClearAlpha:function(){return s},setClearAlpha:function(p){s=p,c(f,s)},render:y,addToRenderList:j}}function O1(l,e){let t=l.getParameter(l.MAX_VERTEX_ATTRIBS),n={},i=u(null),A=i,o=!1;function f(d,U,X,V,N){let Q=!1,H=m(V,X,U);A!==H&&(A=H,a(A.object)),Q=Z(d,V,X,N),Q&&w(d,V,X,N),N!==null&&e.update(N,l.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,k(d,U,X,V),N!==null&&l.bindBuffer(l.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function s(){return l.createVertexArray()}function a(d){return l.bindVertexArray(d)}function r(d){return l.deleteVertexArray(d)}function m(d,U,X){let V=X.wireframe===!0,N=n[d.id];N===void 0&&(N={},n[d.id]=N);let Q=N[U.id];Q===void 0&&(Q={},N[U.id]=Q);let H=Q[V];return H===void 0&&(H=u(s()),Q[V]=H),H}function u(d){let U=[],X=[],V=[];for(let N=0;N<t;N++)U[N]=0,X[N]=0,V[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:V,object:d,attributes:{},index:null}}function Z(d,U,X,V){let N=A.attributes,Q=U.attributes,H=0,T=X.getAttributes();for(let S in T)if(T[S].location>=0){let ie=N[S],me=Q[S];if(me===void 0&&(S==="instanceMatrix"&&d.instanceMatrix&&(me=d.instanceMatrix),S==="instanceColor"&&d.instanceColor&&(me=d.instanceColor)),ie===void 0||ie.attribute!==me||me&&ie.data!==me.data)return!0;H++}return A.attributesNum!==H||A.index!==V}function w(d,U,X,V){let N={},Q=U.attributes,H=0,T=X.getAttributes();for(let S in T)if(T[S].location>=0){let ie=Q[S];ie===void 0&&(S==="instanceMatrix"&&d.instanceMatrix&&(ie=d.instanceMatrix),S==="instanceColor"&&d.instanceColor&&(ie=d.instanceColor));let me={};me.attribute=ie,ie&&ie.data&&(me.data=ie.data),N[S]=me,H++}A.attributes=N,A.attributesNum=H,A.index=V}function y(){let d=A.newAttributes;for(let U=0,X=d.length;U<X;U++)d[U]=0}function j(d){c(d,0)}function c(d,U){let X=A.newAttributes,V=A.enabledAttributes,N=A.attributeDivisors;X[d]=1,V[d]===0&&(l.enableVertexAttribArray(d),V[d]=1),N[d]!==U&&(l.vertexAttribDivisor(d,U),N[d]=U)}function p(){let d=A.newAttributes,U=A.enabledAttributes;for(let X=0,V=U.length;X<V;X++)U[X]!==d[X]&&(l.disableVertexAttribArray(X),U[X]=0)}function $(d,U,X,V,N,Q,H){H===!0?l.vertexAttribIPointer(d,U,X,N,Q):l.vertexAttribPointer(d,U,X,V,N,Q)}function k(d,U,X,V){y();let N=V.attributes,Q=X.getAttributes(),H=U.defaultAttributeValues;for(let T in Q){let S=Q[T];if(S.location>=0){let z=N[T];if(z===void 0&&(T==="instanceMatrix"&&d.instanceMatrix&&(z=d.instanceMatrix),T==="instanceColor"&&d.instanceColor&&(z=d.instanceColor)),z!==void 0){let ie=z.normalized,me=z.itemSize,re=e.get(z);if(re===void 0)continue;let pe=re.buffer,W=re.type,O=re.bytesPerElement,ae=W===l.INT||W===l.UNSIGNED_INT||z.gpuType===br;if(z.isInterleavedBufferAttribute){let se=z.data,we=se.stride,he=z.offset;if(se.isInstancedInterleavedBuffer){for(let Je=0;Je<S.locationSize;Je++)c(S.location+Je,se.meshPerAttribute);d.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Je=0;Je<S.locationSize;Je++)j(S.location+Je);l.bindBuffer(l.ARRAY_BUFFER,pe);for(let Je=0;Je<S.locationSize;Je++)$(S.location+Je,me/S.locationSize,W,ie,we*O,(he+me/S.locationSize*Je)*O,ae)}else{if(z.isInstancedBufferAttribute){for(let se=0;se<S.locationSize;se++)c(S.location+se,z.meshPerAttribute);d.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let se=0;se<S.locationSize;se++)j(S.location+se);l.bindBuffer(l.ARRAY_BUFFER,pe);for(let se=0;se<S.locationSize;se++)$(S.location+se,me/S.locationSize,W,ie,me*O,me/S.locationSize*se*O,ae)}}else if(H!==void 0){let ie=H[T];if(ie!==void 0)switch(ie.length){case 2:l.vertexAttrib2fv(S.location,ie);break;case 3:l.vertexAttrib3fv(S.location,ie);break;case 4:l.vertexAttrib4fv(S.location,ie);break;default:l.vertexAttrib1fv(S.location,ie)}}}}p()}function b(){q();for(let d in n){let U=n[d];for(let X in U){let V=U[X];for(let N in V)r(V[N].object),delete V[N];delete U[X]}delete n[d]}}function h(d){if(n[d.id]===void 0)return;let U=n[d.id];for(let X in U){let V=U[X];for(let N in V)r(V[N].object),delete V[N];delete U[X]}delete n[d.id]}function _(d){for(let U in n){let X=n[U];if(X[d.id]===void 0)continue;let V=X[d.id];for(let N in V)r(V[N].object),delete V[N];delete X[d.id]}}function q(){g(),o=!0,A!==i&&(A=i,a(A.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:f,reset:q,resetDefaultState:g,dispose:b,releaseStatesOfGeometry:h,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:j,disableUnusedAttributes:p}}function P1(l,e,t){let n;function i(a){n=a}function A(a,r){l.drawArrays(n,a,r),t.update(r,n,1)}function o(a,r,m){m!==0&&(l.drawArraysInstanced(n,a,r,m),t.update(r,n,m))}function f(a,r,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,r,0,m);let Z=0;for(let w=0;w<m;w++)Z+=r[w];t.update(Z,n,1)}function s(a,r,m,u){if(m===0)return;let Z=e.get("WEBGL_multi_draw");if(Z===null)for(let w=0;w<a.length;w++)o(a[w],r[w],u[w]);else{Z.multiDrawArraysInstancedWEBGL(n,a,0,r,0,u,0,m);let w=0;for(let y=0;y<m;y++)w+=r[y]*u[y];t.update(w,n,1)}}this.setMode=i,this.render=A,this.renderInstances=o,this.renderMultiDraw=f,this.renderMultiDrawInstances=s}function e9(l,e,t,n){let i;function A(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=l.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==En&&n.convert(_)!==l.getParameter(l.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(_){let q=_===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Ui&&n.convert(_)!==l.getParameter(l.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==ii&&!q)}function s(_){if(_==="highp"){if(l.getShaderPrecisionFormat(l.VERTEX_SHADER,l.HIGH_FLOAT).precision>0&&l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&l.getShaderPrecisionFormat(l.VERTEX_SHADER,l.MEDIUM_FLOAT).precision>0&&l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",r=s(a);r!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",r,"instead."),a=r);let m=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),Z=l.getParameter(l.MAX_TEXTURE_IMAGE_UNITS),w=l.getParameter(l.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=l.getParameter(l.MAX_TEXTURE_SIZE),j=l.getParameter(l.MAX_CUBE_MAP_TEXTURE_SIZE),c=l.getParameter(l.MAX_VERTEX_ATTRIBS),p=l.getParameter(l.MAX_VERTEX_UNIFORM_VECTORS),$=l.getParameter(l.MAX_VARYING_VECTORS),k=l.getParameter(l.MAX_FRAGMENT_UNIFORM_VECTORS),b=w>0,h=l.getParameter(l.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:A,getMaxPrecision:s,textureFormatReadable:o,textureTypeReadable:f,precision:a,logarithmicDepthBuffer:m,reverseDepthBuffer:u,maxTextures:Z,maxVertexTextures:w,maxTextureSize:y,maxCubemapSize:j,maxAttributes:c,maxVertexUniforms:p,maxVaryings:$,maxFragmentUniforms:k,vertexTextures:b,maxSamples:h}}function t9(l){let e=this,t=null,n=0,i=!1,A=!1,o=new ei,f=new ct,s={value:null,needsUpdate:!1};this.uniform=s,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let Z=m.length!==0||u||n!==0||i;return i=u,n=m.length,Z},this.beginShadows=function(){A=!0,r(null)},this.endShadows=function(){A=!1},this.setGlobalState=function(m,u){t=r(m,u,0)},this.setState=function(m,u,Z){let w=m.clippingPlanes,y=m.clipIntersection,j=m.clipShadows,c=l.get(m);if(!i||w===null||w.length===0||A&&!j)A?r(null):a();else{let p=A?0:n,$=p*4,k=c.clippingState||null;s.value=k,k=r(w,u,$,Z);for(let b=0;b!==$;++b)k[b]=t[b];c.clippingState=k,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=p}};function a(){s.value!==t&&(s.value=t,s.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function r(m,u,Z,w){let y=m!==null?m.length:0,j=null;if(y!==0){if(j=s.value,w!==!0||j===null){let c=Z+y*4,p=u.matrixWorldInverse;f.getNormalMatrix(p),(j===null||j.length<c)&&(j=new Float32Array(c));for(let $=0,k=Z;$!==y;++$,k+=4)o.copy(m[$]).applyMatrix4(p,f),o.normal.toArray(j,k),j[k+3]=o.constant}s.value=j,s.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,j}}function n9(l){let e=new WeakMap;function t(o,f){return f===co?o.mapping=kA:f===ca&&(o.mapping=pA),o}function n(o){if(o&&o.isTexture){let f=o.mapping;if(f===co||f===ca)if(e.has(o)){let s=e.get(o).texture;return t(s,o.mapping)}else{let s=o.image;if(s&&s.height>0){let a=new Ga(s.height);return a.fromEquirectangularTexture(l,o),e.set(o,a),o.addEventListener("dispose",i),t(a.texture,o.mapping)}else return null}}return o}function i(o){let f=o.target;f.removeEventListener("dispose",i);let s=e.get(f);s!==void 0&&(e.delete(f),s.dispose())}function A(){e=new WeakMap}return{get:n,dispose:A}}var ll=class extends Mf{constructor(e=-1,t=1,n=1,i=-1,A=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=A,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,A,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=A,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,A=n-e,o=n+e,f=i+t,s=i-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,r=(this.top-this.bottom)/this.view.fullHeight/this.zoom;A+=a*this.view.offsetX,o=A+a*this.view.width,f-=r*this.view.offsetY,s=f-r*this.view.height}this.projectionMatrix.makeOrthographic(A,o,f,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mA=4,cm=[.125,.215,.35,.446,.526,.582],Rl=20,Es=new ll,mm=new Ue,Ks=null,Gs=0,Ts=0,Ns=!1,Bl=(1+Math.sqrt(5))/2,iA=1/Bl,um=[new v(-Bl,iA,0),new v(Bl,iA,0),new v(-iA,0,Bl),new v(iA,0,Bl),new v(0,Bl,-iA),new v(0,Bl,iA),new v(-1,1,-1),new v(1,1,-1),new v(-1,1,1),new v(1,1,1)],vf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ks=this._renderer.getRenderTarget(),Gs=this._renderer.getActiveCubeFace(),Ts=this._renderer.getActiveMipmapLevel(),Ns=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let A=this._allocateTargets();return A.depthBuffer=!0,this._sceneToCubeUV(e,n,i,A),t>0&&this._blur(A,0,0,t),this._applyPMREM(A),this._cleanup(A),A}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ks,Gs,Ts),this._renderer.xr.enabled=Ns,e.scissorTest=!1,Af(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===kA||e.mapping===pA?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ks=this._renderer.getRenderTarget(),Gs=this._renderer.getActiveCubeFace(),Ts=this._renderer.getActiveMipmapLevel(),Ns=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:Si,format:En,colorSpace:hn,depthBuffer:!1},i=wm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wm(e,t,n);let{_lodMax:A}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i9(A)),this._blurMaterial=l9(A,e,t)}return i}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Es)}_sceneToCubeUV(e,t,n,i){let f=new xt(90,1,t,n),s=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],r=this._renderer,m=r.autoClear,u=r.toneMapping;r.getClearColor(mm),r.toneMapping=il,r.autoClear=!1;let Z=new st({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),w=new ft(new $n,Z),y=!1,j=e.background;j?j.isColor&&(Z.color.copy(j),e.background=null,y=!0):(Z.color.copy(mm),y=!0);for(let c=0;c<6;c++){let p=c%3;p===0?(f.up.set(0,s[c],0),f.lookAt(a[c],0,0)):p===1?(f.up.set(0,0,s[c]),f.lookAt(0,a[c],0)):(f.up.set(0,s[c],0),f.lookAt(0,0,a[c]));let $=this._cubeSize;Af(i,p*$,c>2?$:0,$,$),r.setRenderTarget(i),y&&r.render(w,f),r.render(e,f)}w.geometry.dispose(),w.material.dispose(),r.toneMapping=u,r.autoClear=m,e.background=j}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===kA||e.mapping===pA;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jm());let A=i?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],A),f=A.uniforms;f.envMap.value=e;let s=this._cubeSize;Af(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(o,Es)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let A=1;A<i;A++){let o=Math.sqrt(this._sigmas[A]*this._sigmas[A]-this._sigmas[A-1]*this._sigmas[A-1]),f=um[(i-A-1)%um.length];this._blur(e,A-1,A,o,f)}t.autoClear=n}_blur(e,t,n,i,A){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",A),this._halfBlur(o,e,n,n,i,"longitudinal",A)}_halfBlur(e,t,n,i,A,o,f){let s=this._renderer,a=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let r=3,m=new ft(this._lodPlanes[i],a),u=a.uniforms,Z=this._sizeLods[n]-1,w=isFinite(A)?Math.PI/(2*Z):2*Math.PI/(2*Rl-1),y=A/w,j=isFinite(A)?1+Math.floor(r*y):Rl;j>Rl&&console.warn(`sigmaRadians, ${A}, is too large and will clip, as it requested ${j} samples when the maximum is set to ${Rl}`);let c=[],p=0;for(let _=0;_<Rl;++_){let q=_/y,g=Math.exp(-q*q/2);c.push(g),_===0?p+=g:_<j&&(p+=2*g)}for(let _=0;_<c.length;_++)c[_]=c[_]/p;u.envMap.value=e.texture,u.samples.value=j,u.weights.value=c,u.latitudinal.value=o==="latitudinal",f&&(u.poleAxis.value=f);let{_lodMax:$}=this;u.dTheta.value=w,u.mipInt.value=$-n;let k=this._sizeLods[i],b=3*k*(i>$-mA?i-$+mA:0),h=4*(this._cubeSize-k);Af(t,b,h,3*k,2*k),s.setRenderTarget(t),s.render(m,Es)}};function i9(l){let e=[],t=[],n=[],i=l,A=l-mA+1+cm.length;for(let o=0;o<A;o++){let f=Math.pow(2,i);t.push(f);let s=1/f;o>l-mA?s=cm[o-l+mA-1]:o===0&&(s=0),n.push(s);let a=1/(f-2),r=-a,m=1+a,u=[r,r,m,r,m,m,r,r,m,m,r,m],Z=6,w=6,y=3,j=2,c=1,p=new Float32Array(y*w*Z),$=new Float32Array(j*w*Z),k=new Float32Array(c*w*Z);for(let h=0;h<Z;h++){let _=h%3*2/3-1,q=h>2?0:-1,g=[_,q,0,_+2/3,q,0,_+2/3,q+1,0,_,q,0,_+2/3,q+1,0,_,q+1,0];p.set(g,y*w*h),$.set(u,j*w*h);let d=[h,h,h,h,h,h];k.set(d,c*w*h)}let b=new Kt;b.setAttribute("position",new Mt(p,y)),b.setAttribute("uv",new Mt($,j)),b.setAttribute("faceIndex",new Mt(k,c)),e.push(b),i>mA&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wm(l,e,t){let n=new qn(l,e,t);return n.texture.mapping=zf,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Af(l,e,t,n,i){l.viewport.set(e,t,n,i),l.scissor.set(e,t,n,i)}function l9(l,e,t){let n=new Float32Array(Rl),i=new v(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:Rl,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${l}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:nl,depthTest:!1,depthWrite:!1})}function jm(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:nl,depthTest:!1,depthWrite:!1})}function Zm(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nl,depthTest:!1,depthWrite:!1})}function Xr(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function A9(l){let e=new WeakMap,t=null;function n(f){if(f&&f.isTexture){let s=f.mapping,a=s===co||s===ca,r=s===kA||s===pA;if(a||r){let m=e.get(f),u=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return t===null&&(t=new vf(l)),m=a?t.fromEquirectangular(f,m):t.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let Z=f.image;return a&&Z&&Z.height>0||r&&Z&&i(Z)?(t===null&&(t=new vf(l)),m=a?t.fromEquirectangular(f):t.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",A),m.texture):null}}}return f}function i(f){let s=0,a=6;for(let r=0;r<a;r++)f[r]!==void 0&&s++;return s===a}function A(f){let s=f.target;s.removeEventListener("dispose",A);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function o9(l){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=l.getExtension("WEBGL_depth_texture")||l.getExtension("MOZ_WEBGL_depth_texture")||l.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=l.getExtension("EXT_texture_filter_anisotropic")||l.getExtension("MOZ_EXT_texture_filter_anisotropic")||l.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=l.getExtension("WEBGL_compressed_texture_s3tc")||l.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||l.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=l.getExtension("WEBGL_compressed_texture_pvrtc")||l.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=l.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&io("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function f9(l,e,t,n){let i={},A=new WeakMap;function o(m){let u=m.target;u.index!==null&&e.remove(u.index);for(let w in u.attributes)e.remove(u.attributes[w]);for(let w in u.morphAttributes){let y=u.morphAttributes[w];for(let j=0,c=y.length;j<c;j++)e.remove(y[j])}u.removeEventListener("dispose",o),delete i[u.id];let Z=A.get(u);Z&&(e.remove(Z),A.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function f(m,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function s(m){let u=m.attributes;for(let w in u)e.update(u[w],l.ARRAY_BUFFER);let Z=m.morphAttributes;for(let w in Z){let y=Z[w];for(let j=0,c=y.length;j<c;j++)e.update(y[j],l.ARRAY_BUFFER)}}function a(m){let u=[],Z=m.index,w=m.attributes.position,y=0;if(Z!==null){let p=Z.array;y=Z.version;for(let $=0,k=p.length;$<k;$+=3){let b=p[$+0],h=p[$+1],_=p[$+2];u.push(b,h,h,_,_,b)}}else if(w!==void 0){let p=w.array;y=w.version;for(let $=0,k=p.length/3-1;$<k;$+=3){let b=$+0,h=$+1,_=$+2;u.push(b,h,h,_,_,b)}}else return;let j=new(w5(u)?Uf:qf)(u,1);j.version=y;let c=A.get(m);c&&e.remove(c),A.set(m,j)}function r(m){let u=A.get(m);if(u){let Z=m.index;Z!==null&&u.version<Z.version&&a(m)}else a(m);return A.get(m)}return{get:f,update:s,getWireframeAttribute:r}}function s9(l,e,t){let n;function i(u){n=u}let A,o;function f(u){A=u.type,o=u.bytesPerElement}function s(u,Z){l.drawElements(n,Z,A,u*o),t.update(Z,n,1)}function a(u,Z,w){w!==0&&(l.drawElementsInstanced(n,Z,A,u*o,w),t.update(Z,n,w))}function r(u,Z,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,Z,0,A,u,0,w);let j=0;for(let c=0;c<w;c++)j+=Z[c];t.update(j,n,1)}function m(u,Z,w,y){if(w===0)return;let j=e.get("WEBGL_multi_draw");if(j===null)for(let c=0;c<u.length;c++)a(u[c]/o,Z[c],y[c]);else{j.multiDrawElementsInstancedWEBGL(n,Z,0,A,u,0,y,0,w);let c=0;for(let p=0;p<w;p++)c+=Z[p]*y[p];t.update(c,n,1)}}this.setMode=i,this.setIndex=f,this.render=s,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=m}function a9(l){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(A,o,f){switch(t.calls++,o){case l.TRIANGLES:t.triangles+=f*(A/3);break;case l.LINES:t.lines+=f*(A/2);break;case l.LINE_STRIP:t.lines+=f*(A-1);break;case l.LINE_LOOP:t.lines+=f*A;break;case l.POINTS:t.points+=f*A;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function r9(l,e,t){let n=new WeakMap,i=new $t;function A(o,f,s){let a=o.morphTargetInfluences,r=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,m=r!==void 0?r.length:0,u=n.get(f);if(u===void 0||u.count!==m){let g=function(){_.dispose(),n.delete(f),f.removeEventListener("dispose",g)};u!==void 0&&u.texture.dispose();let Z=f.morphAttributes.position!==void 0,w=f.morphAttributes.normal!==void 0,y=f.morphAttributes.color!==void 0,j=f.morphAttributes.position||[],c=f.morphAttributes.normal||[],p=f.morphAttributes.color||[],$=0;Z===!0&&($=1),w===!0&&($=2),y===!0&&($=3);let k=f.attributes.position.count*$,b=1;k>e.maxTextureSize&&(b=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);let h=new Float32Array(k*b*4*m),_=new bf(h,k,b,m);_.type=ii,_.needsUpdate=!0;let q=$*4;for(let d=0;d<m;d++){let U=j[d],X=c[d],V=p[d],N=k*b*4*d;for(let Q=0;Q<U.count;Q++){let H=Q*q;Z===!0&&(i.fromBufferAttribute(U,Q),h[N+H+0]=i.x,h[N+H+1]=i.y,h[N+H+2]=i.z,h[N+H+3]=0),w===!0&&(i.fromBufferAttribute(X,Q),h[N+H+4]=i.x,h[N+H+5]=i.y,h[N+H+6]=i.z,h[N+H+7]=0),y===!0&&(i.fromBufferAttribute(V,Q),h[N+H+8]=i.x,h[N+H+9]=i.y,h[N+H+10]=i.z,h[N+H+11]=V.itemSize===4?i.w:1)}}u={count:m,texture:_,size:new Me(k,b)},n.set(f,u),f.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)s.getUniforms().setValue(l,"morphTexture",o.morphTexture,t);else{let Z=0;for(let y=0;y<a.length;y++)Z+=a[y];let w=f.morphTargetsRelative?1:1-Z;s.getUniforms().setValue(l,"morphTargetBaseInfluence",w),s.getUniforms().setValue(l,"morphTargetInfluences",a)}s.getUniforms().setValue(l,"morphTargetsTexture",u.texture,t),s.getUniforms().setValue(l,"morphTargetsTextureSize",u.size)}return{update:A}}function c9(l,e,t,n){let i=new WeakMap;function A(s){let a=n.render.frame,r=s.geometry,m=e.get(s,r);if(i.get(m)!==a&&(e.update(m),i.set(m,a)),s.isInstancedMesh&&(s.hasEventListener("dispose",f)===!1&&s.addEventListener("dispose",f),i.get(s)!==a&&(t.update(s.instanceMatrix,l.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,l.ARRAY_BUFFER),i.set(s,a))),s.isSkinnedMesh){let u=s.skeleton;i.get(u)!==a&&(u.update(),i.set(u,a))}return m}function o(){i=new WeakMap}function f(s){let a=s.target;a.removeEventListener("dispose",f),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:A,dispose:o}}var RA=class extends rn{constructor(e,t,n,i,A,o,f,s,a,r=wA){if(r!==wA&&r!==hA)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&r===wA&&(n=Mi),n===void 0&&r===hA&&(n=$A),super(null,i,A,o,f,s,r,n,a),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=f!==void 0?f:kn,this.minFilter=s!==void 0?s:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},k5=new rn,ym=new RA(1,1),p5=new bf,$5=new Ea,h5=new If,km=[],pm=[],$m=new Float32Array(16),hm=new Float32Array(9),gm=new Float32Array(4);function XA(l,e,t){let n=l[0];if(n<=0||n>0)return l;let i=e*t,A=km[i];if(A===void 0&&(A=new Float32Array(i),km[i]=A),e!==0){n.toArray(A,0);for(let o=1,f=0;o!==e;++o)f+=t,l[o].toArray(A,f)}return A}function nn(l,e){if(l.length!==e.length)return!1;for(let t=0,n=l.length;t<n;t++)if(l[t]!==e[t])return!1;return!0}function ln(l,e){for(let t=0,n=e.length;t<n;t++)l[t]=e[t]}function ts(l,e){let t=pm[e];t===void 0&&(t=new Int32Array(e),pm[e]=t);for(let n=0;n!==e;++n)t[n]=l.allocateTextureUnit();return t}function m9(l,e){let t=this.cache;t[0]!==e&&(l.uniform1f(this.addr,e),t[0]=e)}function u9(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(l.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;l.uniform2fv(this.addr,e),ln(t,e)}}function w9(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(l.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(l.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;l.uniform3fv(this.addr,e),ln(t,e)}}function j9(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(l.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;l.uniform4fv(this.addr,e),ln(t,e)}}function Z9(l,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;l.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(nn(t,n))return;gm.set(n),l.uniformMatrix2fv(this.addr,!1,gm),ln(t,n)}}function y9(l,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;l.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(nn(t,n))return;hm.set(n),l.uniformMatrix3fv(this.addr,!1,hm),ln(t,n)}}function k9(l,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;l.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(nn(t,n))return;$m.set(n),l.uniformMatrix4fv(this.addr,!1,$m),ln(t,n)}}function p9(l,e){let t=this.cache;t[0]!==e&&(l.uniform1i(this.addr,e),t[0]=e)}function $9(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(l.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;l.uniform2iv(this.addr,e),ln(t,e)}}function h9(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(l.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;l.uniform3iv(this.addr,e),ln(t,e)}}function g9(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(l.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;l.uniform4iv(this.addr,e),ln(t,e)}}function d9(l,e){let t=this.cache;t[0]!==e&&(l.uniform1ui(this.addr,e),t[0]=e)}function _9(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(l.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;l.uniform2uiv(this.addr,e),ln(t,e)}}function B9(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(l.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;l.uniform3uiv(this.addr,e),ln(t,e)}}function b9(l,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(l.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;l.uniform4uiv(this.addr,e),ln(t,e)}}function R9(l,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(l.uniform1i(this.addr,i),n[0]=i);let A;this.type===l.SAMPLER_2D_SHADOW?(ym.compareFunction=u5,A=ym):A=k5,t.setTexture2D(e||A,i)}function q9(l,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(l.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$5,i)}function U9(l,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(l.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||h5,i)}function M9(l,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(l.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||p5,i)}function I9(l){switch(l){case 5126:return m9;case 35664:return u9;case 35665:return w9;case 35666:return j9;case 35674:return Z9;case 35675:return y9;case 35676:return k9;case 5124:case 35670:return p9;case 35667:case 35671:return $9;case 35668:case 35672:return h9;case 35669:case 35673:return g9;case 5125:return d9;case 36294:return _9;case 36295:return B9;case 36296:return b9;case 35678:case 36198:case 36298:case 36306:case 35682:return R9;case 35679:case 36299:case 36307:return q9;case 35680:case 36300:case 36308:case 36293:return U9;case 36289:case 36303:case 36311:case 36292:return M9}}function v9(l,e){l.uniform1fv(this.addr,e)}function Q9(l,e){let t=XA(e,this.size,2);l.uniform2fv(this.addr,t)}function J9(l,e){let t=XA(e,this.size,3);l.uniform3fv(this.addr,t)}function V9(l,e){let t=XA(e,this.size,4);l.uniform4fv(this.addr,t)}function X9(l,e){let t=XA(e,this.size,4);l.uniformMatrix2fv(this.addr,!1,t)}function x9(l,e){let t=XA(e,this.size,9);l.uniformMatrix3fv(this.addr,!1,t)}function H9(l,e){let t=XA(e,this.size,16);l.uniformMatrix4fv(this.addr,!1,t)}function S9(l,e){l.uniform1iv(this.addr,e)}function C9(l,e){l.uniform2iv(this.addr,e)}function E9(l,e){l.uniform3iv(this.addr,e)}function K9(l,e){l.uniform4iv(this.addr,e)}function G9(l,e){l.uniform1uiv(this.addr,e)}function T9(l,e){l.uniform2uiv(this.addr,e)}function N9(l,e){l.uniform3uiv(this.addr,e)}function W9(l,e){l.uniform4uiv(this.addr,e)}function Y9(l,e,t){let n=this.cache,i=e.length,A=ts(t,i);nn(n,A)||(l.uniform1iv(this.addr,A),ln(n,A));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||k5,A[o])}function D9(l,e,t){let n=this.cache,i=e.length,A=ts(t,i);nn(n,A)||(l.uniform1iv(this.addr,A),ln(n,A));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||$5,A[o])}function F9(l,e,t){let n=this.cache,i=e.length,A=ts(t,i);nn(n,A)||(l.uniform1iv(this.addr,A),ln(n,A));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||h5,A[o])}function L9(l,e,t){let n=this.cache,i=e.length,A=ts(t,i);nn(n,A)||(l.uniform1iv(this.addr,A),ln(n,A));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||p5,A[o])}function z9(l){switch(l){case 5126:return v9;case 35664:return Q9;case 35665:return J9;case 35666:return V9;case 35674:return X9;case 35675:return x9;case 35676:return H9;case 5124:case 35670:return S9;case 35667:case 35671:return C9;case 35668:case 35672:return E9;case 35669:case 35673:return K9;case 5125:return G9;case 36294:return T9;case 36295:return N9;case 36296:return W9;case 35678:case 36198:case 36298:case 36306:case 35682:return Y9;case 35679:case 36299:case 36307:return D9;case 35680:case 36300:case 36308:case 36293:return F9;case 36289:case 36303:case 36311:case 36292:return L9}}var Ta=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I9(t.type)}},Na=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z9(t.type)}},Wa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let A=0,o=i.length;A!==o;++A){let f=i[A];f.setValue(e,t[f.id],n)}}},Ws=/(\w+)(\])?(\[|\.)?/g;function dm(l,e){l.seq.push(e),l.map[e.id]=e}function O9(l,e,t){let n=l.name,i=n.length;for(Ws.lastIndex=0;;){let A=Ws.exec(n),o=Ws.lastIndex,f=A[1],s=A[2]==="]",a=A[3];if(s&&(f=f|0),a===void 0||a==="["&&o+2===i){dm(t,a===void 0?new Ta(f,l,e):new Na(f,l,e));break}else{let m=t.map[f];m===void 0&&(m=new Wa(f),dm(t,m)),t=m}}}var ZA=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let A=e.getActiveUniform(t,i),o=e.getUniformLocation(t,A.name);O9(A,o,this)}}setValue(e,t,n,i){let A=this.map[t];A!==void 0&&A.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let A=0,o=t.length;A!==o;++A){let f=t[A],s=n[f.id];s.needsUpdate!==!1&&f.setValue(e,s.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,A=e.length;i!==A;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function _m(l,e,t){let n=l.createShader(e);return l.shaderSource(n,t),l.compileShader(n),n}var P9=37297,ej=0;function tj(l,e){let t=l.split(`
`),n=[],i=Math.max(e-6,0),A=Math.min(e+6,t.length);for(let o=i;o<A;o++){let f=o+1;n.push(`${f===e?">":" "} ${f}: ${t[o]}`)}return n.join(`
`)}var Bm=new ct;function nj(l){kt._getMatrix(Bm,kt.workingColorSpace,l);let e=`mat3( ${Bm.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(l)){case es:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",l),[e,"LinearTransferOETF"]}}function bm(l,e,t){let n=l.getShaderParameter(e,l.COMPILE_STATUS),i=l.getShaderInfoLog(e).trim();if(n&&i==="")return"";let A=/ERROR: 0:(\d+)/.exec(i);if(A){let o=parseInt(A[1]);return t.toUpperCase()+`

`+i+`

`+tj(l.getShaderSource(e),o)}else return i}function ij(l,e){let t=nj(e);return[`vec4 ${l}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lj(l,e){let t;switch(e){case m6:t="Linear";break;case u6:t="Reinhard";break;case w6:t="Cineon";break;case _r:t="ACESFilmic";break;case Z6:t="AgX";break;case y6:t="Neutral";break;case j6:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+l+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var of=new v;function Aj(){kt.getLuminanceCoefficients(of);let l=of.x.toFixed(4),e=of.y.toFixed(4),t=of.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${l}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oj(l){return[l.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",l.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function fj(l){let e=[];for(let t in l){let n=l[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sj(l,e){let t={},n=l.getProgramParameter(e,l.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let A=l.getActiveAttrib(e,i),o=A.name,f=1;A.type===l.FLOAT_MAT2&&(f=2),A.type===l.FLOAT_MAT3&&(f=3),A.type===l.FLOAT_MAT4&&(f=4),t[o]={type:A.type,location:l.getAttribLocation(e,o),locationSize:f}}return t}function lo(l){return l!==""}function Rm(l,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return l.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qm(l,e){return l.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aj=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ya(l){return l.replace(aj,cj)}var rj=new Map;function cj(l,e){let t=ot[e];if(t===void 0){let n=rj.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ya(t)}var mj=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Um(l){return l.replace(mj,uj)}function uj(l,e,t,n){let i="";for(let A=parseInt(e);A<parseInt(t);A++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+A+" ]").replace(/UNROLLED_LOOP_INDEX/g,A);return i}function Mm(l){let e=`precision ${l.precision} float;
	precision ${l.precision} int;
	precision ${l.precision} sampler2D;
	precision ${l.precision} samplerCube;
	precision ${l.precision} sampler3D;
	precision ${l.precision} sampler2DArray;
	precision ${l.precision} sampler2DShadow;
	precision ${l.precision} samplerCubeShadow;
	precision ${l.precision} sampler2DArrayShadow;
	precision ${l.precision} isampler2D;
	precision ${l.precision} isampler3D;
	precision ${l.precision} isamplerCube;
	precision ${l.precision} isampler2DArray;
	precision ${l.precision} usampler2D;
	precision ${l.precision} usampler3D;
	precision ${l.precision} usamplerCube;
	precision ${l.precision} usampler2DArray;
	`;return l.precision==="highp"?e+=`
#define HIGH_PRECISION`:l.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:l.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wj(l){let e="SHADOWMAP_TYPE_BASIC";return l.shadowMapType===Ff?e="SHADOWMAP_TYPE_PCF":l.shadowMapType===Wu?e="SHADOWMAP_TYPE_PCF_SOFT":l.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function jj(l){let e="ENVMAP_TYPE_CUBE";if(l.envMap)switch(l.envMapMode){case kA:case pA:e="ENVMAP_TYPE_CUBE";break;case zf:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zj(l){let e="ENVMAP_MODE_REFLECTION";if(l.envMap)switch(l.envMapMode){case pA:e="ENVMAP_MODE_REFRACTION";break}return e}function yj(l){let e="ENVMAP_BLENDING_NONE";if(l.envMap)switch(l.combine){case Lf:e="ENVMAP_BLENDING_MULTIPLY";break;case dr:e="ENVMAP_BLENDING_MIX";break;case c6:e="ENVMAP_BLENDING_ADD";break}return e}function kj(l){let e=l.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function pj(l,e,t,n){let i=l.getContext(),A=t.defines,o=t.vertexShader,f=t.fragmentShader,s=wj(t),a=jj(t),r=Zj(t),m=yj(t),u=kj(t),Z=oj(t),w=fj(A),y=i.createProgram(),j,c,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(j=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(lo).join(`
`),j.length>0&&(j+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(lo).join(`
`),c.length>0&&(c+=`
`)):(j=[Mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+r:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+s:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),c=[Mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+r:"",t.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+s:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==il?"#define TONE_MAPPING":"",t.toneMapping!==il?ot.tonemapping_pars_fragment:"",t.toneMapping!==il?lj("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,ij("linearToOutputTexel",t.outputColorSpace),Aj(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),o=Ya(o),o=Rm(o,t),o=qm(o,t),f=Ya(f),f=Rm(f,t),f=qm(f,t),o=Um(o),f=Um(f),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,j=[Z,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+j,c=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let $=p+j+o,k=p+c+f,b=_m(i,i.VERTEX_SHADER,$),h=_m(i,i.FRAGMENT_SHADER,k);i.attachShader(y,b),i.attachShader(y,h),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function _(U){if(l.debug.checkShaderErrors){let X=i.getProgramInfoLog(y).trim(),V=i.getShaderInfoLog(b).trim(),N=i.getShaderInfoLog(h).trim(),Q=!0,H=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(Q=!1,typeof l.debug.onShaderError=="function")l.debug.onShaderError(i,y,b,h);else{let T=bm(i,b,"vertex"),S=bm(i,h,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+T+`
`+S)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(V===""||N==="")&&(H=!1);H&&(U.diagnostics={runnable:Q,programLog:X,vertexShader:{log:V,prefix:j},fragmentShader:{log:N,prefix:c}})}i.deleteShader(b),i.deleteShader(h),q=new ZA(i,y),g=sj(i,y)}let q;this.getUniforms=function(){return q===void 0&&_(this),q};let g;this.getAttributes=function(){return g===void 0&&_(this),g};let d=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return d===!1&&(d=i.getProgramParameter(y,P9)),d},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ej++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=h,this}var $j=0,Da=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),A=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(A)===!1&&(o.add(A),A.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fa(e),t.set(e,n)),n}},Fa=class{constructor(e){this.id=$j++,this.code=e,this.usedTimes=0}};function hj(l,e,t,n,i,A,o){let f=new Rf,s=new Da,a=new Set,r=[],m=i.logarithmicDepthBuffer,u=i.vertexTextures,Z=i.precision,w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(g){return a.add(g),g===0?"uv":`uv${g}`}function j(g,d,U,X,V){let N=X.fog,Q=V.geometry,H=g.isMeshStandardMaterial?X.environment:null,T=(g.isMeshStandardMaterial?t:e).get(g.envMap||H),S=T&&T.mapping===zf?T.image.height:null,z=w[g.type];g.precision!==null&&(Z=i.getMaxPrecision(g.precision),Z!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",Z,"instead."));let ie=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,me=ie!==void 0?ie.length:0,re=0;Q.morphAttributes.position!==void 0&&(re=1),Q.morphAttributes.normal!==void 0&&(re=2),Q.morphAttributes.color!==void 0&&(re=3);let pe,W,O,ae;if(z){let ut=mi[z];pe=ut.vertexShader,W=ut.fragmentShader}else pe=g.vertexShader,W=g.fragmentShader,s.update(g),O=s.getVertexShaderID(g),ae=s.getFragmentShaderID(g);let se=l.getRenderTarget(),we=l.state.buffers.depth.getReversed(),he=V.isInstancedMesh===!0,Je=V.isBatchedMesh===!0,Pe=!!g.map,Ke=!!g.matcap,Te=!!T,C=!!g.aoMap,Gt=!!g.lightMap,tt=!!g.bumpMap,at=!!g.normalMap,Ce=!!g.displacementMap,Rt=!!g.emissiveMap,De=!!g.metalnessMap,I=!!g.roughnessMap,B=g.anisotropy>0,Y=g.clearcoat>0,oe=g.dispersion>0,ce=g.iridescence>0,ne=g.sheen>0,Ve=g.transmission>0,Ze=B&&!!g.anisotropyMap,Ae=Y&&!!g.clearcoatMap,et=Y&&!!g.clearcoatNormalMap,ue=Y&&!!g.clearcoatRoughnessMap,Re=ce&&!!g.iridescenceMap,Fe=ce&&!!g.iridescenceThicknessMap,Xe=ne&&!!g.sheenColorMap,Ie=ne&&!!g.sheenRoughnessMap,ze=!!g.specularMap,lt=!!g.specularColorMap,gt=!!g.specularIntensityMap,E=Ve&&!!g.transmissionMap,ge=Ve&&!!g.thicknessMap,P=!!g.gradientMap,le=!!g.alphaMap,de=g.alphaTest>0,_e=!!g.alphaHash,nt=!!g.extensions,St=il;g.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(St=l.toneMapping);let Tt={shaderID:z,shaderType:g.type,shaderName:g.name,vertexShader:pe,fragmentShader:W,defines:g.defines,customVertexShaderID:O,customFragmentShaderID:ae,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Z,batching:Je,batchingColor:Je&&V._colorsTexture!==null,instancing:he,instancingColor:he&&V.instanceColor!==null,instancingMorph:he&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:se===null?l.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:hn,alphaToCoverage:!!g.alphaToCoverage,map:Pe,matcap:Ke,envMap:Te,envMapMode:Te&&T.mapping,envMapCubeUVHeight:S,aoMap:C,lightMap:Gt,bumpMap:tt,normalMap:at,displacementMap:u&&Ce,emissiveMap:Rt,normalMapObjectSpace:at&&g.normalMapType===B6,normalMapTangentSpace:at&&g.normalMapType===Pf,metalnessMap:De,roughnessMap:I,anisotropy:B,anisotropyMap:Ze,clearcoat:Y,clearcoatMap:Ae,clearcoatNormalMap:et,clearcoatRoughnessMap:ue,dispersion:oe,iridescence:ce,iridescenceMap:Re,iridescenceThicknessMap:Fe,sheen:ne,sheenColorMap:Xe,sheenRoughnessMap:Ie,specularMap:ze,specularColorMap:lt,specularIntensityMap:gt,transmission:Ve,transmissionMap:E,thicknessMap:ge,gradientMap:P,opaque:g.transparent===!1&&g.blending===uA&&g.alphaToCoverage===!1,alphaMap:le,alphaTest:de,alphaHash:_e,combine:g.combine,mapUv:Pe&&y(g.map.channel),aoMapUv:C&&y(g.aoMap.channel),lightMapUv:Gt&&y(g.lightMap.channel),bumpMapUv:tt&&y(g.bumpMap.channel),normalMapUv:at&&y(g.normalMap.channel),displacementMapUv:Ce&&y(g.displacementMap.channel),emissiveMapUv:Rt&&y(g.emissiveMap.channel),metalnessMapUv:De&&y(g.metalnessMap.channel),roughnessMapUv:I&&y(g.roughnessMap.channel),anisotropyMapUv:Ze&&y(g.anisotropyMap.channel),clearcoatMapUv:Ae&&y(g.clearcoatMap.channel),clearcoatNormalMapUv:et&&y(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&y(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&y(g.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&y(g.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&y(g.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&y(g.sheenRoughnessMap.channel),specularMapUv:ze&&y(g.specularMap.channel),specularColorMapUv:lt&&y(g.specularColorMap.channel),specularIntensityMapUv:gt&&y(g.specularIntensityMap.channel),transmissionMapUv:E&&y(g.transmissionMap.channel),thicknessMapUv:ge&&y(g.thicknessMap.channel),alphaMapUv:le&&y(g.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(at||B),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Q.attributes.uv&&(Pe||le),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:we,skinning:V.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:re,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbes:d.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:l.shadowMap.enabled&&U.length>0,shadowMapType:l.shadowMap.type,toneMapping:St,decodeVideoTexture:Pe&&g.map.isVideoTexture===!0&&kt.getTransfer(g.map.colorSpace)===It,decodeVideoTextureEmissive:Rt&&g.emissiveMap.isVideoTexture===!0&&kt.getTransfer(g.emissiveMap.colorSpace)===It,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ti,flipSided:g.side===an,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:nt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&g.extensions.multiDraw===!0||Je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Tt.vertexUv1s=a.has(1),Tt.vertexUv2s=a.has(2),Tt.vertexUv3s=a.has(3),a.clear(),Tt}function c(g){let d=[];if(g.shaderID?d.push(g.shaderID):(d.push(g.customVertexShaderID),d.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)d.push(U),d.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(p(d,g),$(d,g),d.push(l.outputColorSpace)),d.push(g.customProgramCacheKey),d.join()}function p(g,d){g.push(d.precision),g.push(d.outputColorSpace),g.push(d.envMapMode),g.push(d.envMapCubeUVHeight),g.push(d.mapUv),g.push(d.alphaMapUv),g.push(d.lightMapUv),g.push(d.aoMapUv),g.push(d.bumpMapUv),g.push(d.normalMapUv),g.push(d.displacementMapUv),g.push(d.emissiveMapUv),g.push(d.metalnessMapUv),g.push(d.roughnessMapUv),g.push(d.anisotropyMapUv),g.push(d.clearcoatMapUv),g.push(d.clearcoatNormalMapUv),g.push(d.clearcoatRoughnessMapUv),g.push(d.iridescenceMapUv),g.push(d.iridescenceThicknessMapUv),g.push(d.sheenColorMapUv),g.push(d.sheenRoughnessMapUv),g.push(d.specularMapUv),g.push(d.specularColorMapUv),g.push(d.specularIntensityMapUv),g.push(d.transmissionMapUv),g.push(d.thicknessMapUv),g.push(d.combine),g.push(d.fogExp2),g.push(d.sizeAttenuation),g.push(d.morphTargetsCount),g.push(d.morphAttributeCount),g.push(d.numDirLights),g.push(d.numPointLights),g.push(d.numSpotLights),g.push(d.numSpotLightMaps),g.push(d.numHemiLights),g.push(d.numRectAreaLights),g.push(d.numDirLightShadows),g.push(d.numPointLightShadows),g.push(d.numSpotLightShadows),g.push(d.numSpotLightShadowsWithMaps),g.push(d.numLightProbes),g.push(d.shadowMapType),g.push(d.toneMapping),g.push(d.numClippingPlanes),g.push(d.numClipIntersection),g.push(d.depthPacking)}function $(g,d){f.disableAll(),d.supportsVertexTextures&&f.enable(0),d.instancing&&f.enable(1),d.instancingColor&&f.enable(2),d.instancingMorph&&f.enable(3),d.matcap&&f.enable(4),d.envMap&&f.enable(5),d.normalMapObjectSpace&&f.enable(6),d.normalMapTangentSpace&&f.enable(7),d.clearcoat&&f.enable(8),d.iridescence&&f.enable(9),d.alphaTest&&f.enable(10),d.vertexColors&&f.enable(11),d.vertexAlphas&&f.enable(12),d.vertexUv1s&&f.enable(13),d.vertexUv2s&&f.enable(14),d.vertexUv3s&&f.enable(15),d.vertexTangents&&f.enable(16),d.anisotropy&&f.enable(17),d.alphaHash&&f.enable(18),d.batching&&f.enable(19),d.dispersion&&f.enable(20),d.batchingColor&&f.enable(21),g.push(f.mask),f.disableAll(),d.fog&&f.enable(0),d.useFog&&f.enable(1),d.flatShading&&f.enable(2),d.logarithmicDepthBuffer&&f.enable(3),d.reverseDepthBuffer&&f.enable(4),d.skinning&&f.enable(5),d.morphTargets&&f.enable(6),d.morphNormals&&f.enable(7),d.morphColors&&f.enable(8),d.premultipliedAlpha&&f.enable(9),d.shadowMapEnabled&&f.enable(10),d.doubleSided&&f.enable(11),d.flipSided&&f.enable(12),d.useDepthPacking&&f.enable(13),d.dithering&&f.enable(14),d.transmission&&f.enable(15),d.sheen&&f.enable(16),d.opaque&&f.enable(17),d.pointsUvs&&f.enable(18),d.decodeVideoTexture&&f.enable(19),d.decodeVideoTextureEmissive&&f.enable(20),d.alphaToCoverage&&f.enable(21),g.push(f.mask)}function k(g){let d=w[g.type],U;if(d){let X=mi[d];U=Vr.clone(X.uniforms)}else U=g.uniforms;return U}function b(g,d){let U;for(let X=0,V=r.length;X<V;X++){let N=r[X];if(N.cacheKey===d){U=N,++U.usedTimes;break}}return U===void 0&&(U=new pj(l,d,g,A),r.push(U)),U}function h(g){if(--g.usedTimes===0){let d=r.indexOf(g);r[d]=r[r.length-1],r.pop(),g.destroy()}}function _(g){s.remove(g)}function q(){s.dispose()}return{getParameters:j,getProgramCacheKey:c,getUniforms:k,acquireProgram:b,releaseProgram:h,releaseShaderCache:_,programs:r,dispose:q}}function gj(){let l=new WeakMap;function e(o){return l.has(o)}function t(o){let f=l.get(o);return f===void 0&&(f={},l.set(o,f)),f}function n(o){l.delete(o)}function i(o,f,s){l.get(o)[f]=s}function A(){l=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:A}}function dj(l,e){return l.groupOrder!==e.groupOrder?l.groupOrder-e.groupOrder:l.renderOrder!==e.renderOrder?l.renderOrder-e.renderOrder:l.material.id!==e.material.id?l.material.id-e.material.id:l.z!==e.z?l.z-e.z:l.id-e.id}function Im(l,e){return l.groupOrder!==e.groupOrder?l.groupOrder-e.groupOrder:l.renderOrder!==e.renderOrder?l.renderOrder-e.renderOrder:l.z!==e.z?e.z-l.z:l.id-e.id}function vm(){let l=[],e=0,t=[],n=[],i=[];function A(){e=0,t.length=0,n.length=0,i.length=0}function o(m,u,Z,w,y,j){let c=l[e];return c===void 0?(c={id:m.id,object:m,geometry:u,material:Z,groupOrder:w,renderOrder:m.renderOrder,z:y,group:j},l[e]=c):(c.id=m.id,c.object=m,c.geometry=u,c.material=Z,c.groupOrder=w,c.renderOrder=m.renderOrder,c.z=y,c.group=j),e++,c}function f(m,u,Z,w,y,j){let c=o(m,u,Z,w,y,j);Z.transmission>0?n.push(c):Z.transparent===!0?i.push(c):t.push(c)}function s(m,u,Z,w,y,j){let c=o(m,u,Z,w,y,j);Z.transmission>0?n.unshift(c):Z.transparent===!0?i.unshift(c):t.unshift(c)}function a(m,u){t.length>1&&t.sort(m||dj),n.length>1&&n.sort(u||Im),i.length>1&&i.sort(u||Im)}function r(){for(let m=e,u=l.length;m<u;m++){let Z=l[m];if(Z.id===null)break;Z.id=null,Z.object=null,Z.geometry=null,Z.material=null,Z.group=null}}return{opaque:t,transmissive:n,transparent:i,init:A,push:f,unshift:s,finish:r,sort:a}}function _j(){let l=new WeakMap;function e(n,i){let A=l.get(n),o;return A===void 0?(o=new vm,l.set(n,[o])):i>=A.length?(o=new vm,A.push(o)):o=A[i],o}function t(){l=new WeakMap}return{get:e,dispose:t}}function Bj(){let l={};return{get:function(e){if(l[e.id]!==void 0)return l[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new v,color:new Ue};break;case"SpotLight":t={position:new v,direction:new v,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new v,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new v,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new v,halfWidth:new v,halfHeight:new v};break}return l[e.id]=t,t}}}function bj(){let l={};return{get:function(e){if(l[e.id]!==void 0)return l[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return l[e.id]=t,t}}}var Rj=0;function qj(l,e){return(e.castShadow?2:0)-(l.castShadow?2:0)+(e.map?1:0)-(l.map?1:0)}function Uj(l){let e=new Bj,t=bj(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new v);let i=new v,A=new We,o=new We;function f(a){let r=0,m=0,u=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let Z=0,w=0,y=0,j=0,c=0,p=0,$=0,k=0,b=0,h=0,_=0;a.sort(qj);for(let g=0,d=a.length;g<d;g++){let U=a[g],X=U.color,V=U.intensity,N=U.distance,Q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)r+=X.r*V,m+=X.g*V,u+=X.b*V;else if(U.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(U.sh.coefficients[H],V);_++}else if(U.isDirectionalLight){let H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let T=U.shadow,S=t.get(U);S.shadowIntensity=T.intensity,S.shadowBias=T.bias,S.shadowNormalBias=T.normalBias,S.shadowRadius=T.radius,S.shadowMapSize=T.mapSize,n.directionalShadow[Z]=S,n.directionalShadowMap[Z]=Q,n.directionalShadowMatrix[Z]=U.shadow.matrix,p++}n.directional[Z]=H,Z++}else if(U.isSpotLight){let H=e.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(X).multiplyScalar(V),H.distance=N,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,n.spot[y]=H;let T=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,T.updateMatrices(U),U.castShadow&&h++),n.spotLightMatrix[y]=T.matrix,U.castShadow){let S=t.get(U);S.shadowIntensity=T.intensity,S.shadowBias=T.bias,S.shadowNormalBias=T.normalBias,S.shadowRadius=T.radius,S.shadowMapSize=T.mapSize,n.spotShadow[y]=S,n.spotShadowMap[y]=Q,k++}y++}else if(U.isRectAreaLight){let H=e.get(U);H.color.copy(X).multiplyScalar(V),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),n.rectArea[j]=H,j++}else if(U.isPointLight){let H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),H.distance=U.distance,H.decay=U.decay,U.castShadow){let T=U.shadow,S=t.get(U);S.shadowIntensity=T.intensity,S.shadowBias=T.bias,S.shadowNormalBias=T.normalBias,S.shadowRadius=T.radius,S.shadowMapSize=T.mapSize,S.shadowCameraNear=T.camera.near,S.shadowCameraFar=T.camera.far,n.pointShadow[w]=S,n.pointShadowMap[w]=Q,n.pointShadowMatrix[w]=U.shadow.matrix,$++}n.point[w]=H,w++}else if(U.isHemisphereLight){let H=e.get(U);H.skyColor.copy(U.color).multiplyScalar(V),H.groundColor.copy(U.groundColor).multiplyScalar(V),n.hemi[c]=H,c++}}j>0&&(l.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=r,n.ambient[1]=m,n.ambient[2]=u;let q=n.hash;(q.directionalLength!==Z||q.pointLength!==w||q.spotLength!==y||q.rectAreaLength!==j||q.hemiLength!==c||q.numDirectionalShadows!==p||q.numPointShadows!==$||q.numSpotShadows!==k||q.numSpotMaps!==b||q.numLightProbes!==_)&&(n.directional.length=Z,n.spot.length=y,n.rectArea.length=j,n.point.length=w,n.hemi.length=c,n.directionalShadow.length=p,n.directionalShadowMap.length=p,n.pointShadow.length=$,n.pointShadowMap.length=$,n.spotShadow.length=k,n.spotShadowMap.length=k,n.directionalShadowMatrix.length=p,n.pointShadowMatrix.length=$,n.spotLightMatrix.length=k+b-h,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=h,n.numLightProbes=_,q.directionalLength=Z,q.pointLength=w,q.spotLength=y,q.rectAreaLength=j,q.hemiLength=c,q.numDirectionalShadows=p,q.numPointShadows=$,q.numSpotShadows=k,q.numSpotMaps=b,q.numLightProbes=_,n.version=Rj++)}function s(a,r){let m=0,u=0,Z=0,w=0,y=0,j=r.matrixWorldInverse;for(let c=0,p=a.length;c<p;c++){let $=a[c];if($.isDirectionalLight){let k=n.directional[m];k.direction.setFromMatrixPosition($.matrixWorld),i.setFromMatrixPosition($.target.matrixWorld),k.direction.sub(i),k.direction.transformDirection(j),m++}else if($.isSpotLight){let k=n.spot[Z];k.position.setFromMatrixPosition($.matrixWorld),k.position.applyMatrix4(j),k.direction.setFromMatrixPosition($.matrixWorld),i.setFromMatrixPosition($.target.matrixWorld),k.direction.sub(i),k.direction.transformDirection(j),Z++}else if($.isRectAreaLight){let k=n.rectArea[w];k.position.setFromMatrixPosition($.matrixWorld),k.position.applyMatrix4(j),o.identity(),A.copy($.matrixWorld),A.premultiply(j),o.extractRotation(A),k.halfWidth.set($.width*.5,0,0),k.halfHeight.set(0,$.height*.5,0),k.halfWidth.applyMatrix4(o),k.halfHeight.applyMatrix4(o),w++}else if($.isPointLight){let k=n.point[u];k.position.setFromMatrixPosition($.matrixWorld),k.position.applyMatrix4(j),u++}else if($.isHemisphereLight){let k=n.hemi[y];k.direction.setFromMatrixPosition($.matrixWorld),k.direction.transformDirection(j),y++}}}return{setup:f,setupView:s,state:n}}function Qm(l){let e=new Uj(l),t=[],n=[];function i(r){a.camera=r,t.length=0,n.length=0}function A(r){t.push(r)}function o(r){n.push(r)}function f(){e.setup(t)}function s(r){e.setupView(t,r)}let a={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:a,setupLights:f,setupLightsView:s,pushLight:A,pushShadow:o}}function Mj(l){let e=new WeakMap;function t(i,A=0){let o=e.get(i),f;return o===void 0?(f=new Qm(l),e.set(i,[f])):A>=o.length?(f=new Qm(l),o.push(f)):f=o[A],f}function n(){e=new WeakMap}return{get:t,dispose:n}}var La=class extends pn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=d6,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},za=class extends pn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ij=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vj=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Qj(l,e,t){let n=new ql,i=new Me,A=new Me,o=new $t,f=new La({depthPacking:_6}),s=new za,a={},r=t.maxTextureSize,m={[Kn]:an,[an]:Kn,[ti]:ti},u=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Ij,fragmentShader:vj}),Z=u.clone();Z.defines.HORIZONTAL_PASS=1;let w=new Kt;w.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ft(w,u),j=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ff;let c=this.type;this.render=function(h,_,q){if(j.enabled===!1||j.autoUpdate===!1&&j.needsUpdate===!1||h.length===0)return;let g=l.getRenderTarget(),d=l.getActiveCubeFace(),U=l.getActiveMipmapLevel(),X=l.state;X.setBlending(nl),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let V=c!==Bi&&this.type===Bi,N=c===Bi&&this.type!==Bi;for(let Q=0,H=h.length;Q<H;Q++){let T=h[Q],S=T.shadow;if(S===void 0){console.warn("THREE.WebGLShadowMap:",T,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;i.copy(S.mapSize);let z=S.getFrameExtents();if(i.multiply(z),A.copy(S.mapSize),(i.x>r||i.y>r)&&(i.x>r&&(A.x=Math.floor(r/z.x),i.x=A.x*z.x,S.mapSize.x=A.x),i.y>r&&(A.y=Math.floor(r/z.y),i.y=A.y*z.y,S.mapSize.y=A.y)),S.map===null||V===!0||N===!0){let me=this.type!==Bi?{minFilter:kn,magFilter:kn}:{};S.map!==null&&S.map.dispose(),S.map=new qn(i.x,i.y,me),S.map.texture.name=T.name+".shadowMap",S.camera.updateProjectionMatrix()}l.setRenderTarget(S.map),l.clear();let ie=S.getViewportCount();for(let me=0;me<ie;me++){let re=S.getViewport(me);o.set(A.x*re.x,A.y*re.y,A.x*re.z,A.y*re.w),X.viewport(o),S.updateMatrices(T,me),n=S.getFrustum(),k(_,q,S.camera,T,this.type)}S.isPointLightShadow!==!0&&this.type===Bi&&p(S,q),S.needsUpdate=!1}c=this.type,j.needsUpdate=!1,l.setRenderTarget(g,d,U)};function p(h,_){let q=e.update(y);u.defines.VSM_SAMPLES!==h.blurSamples&&(u.defines.VSM_SAMPLES=h.blurSamples,Z.defines.VSM_SAMPLES=h.blurSamples,u.needsUpdate=!0,Z.needsUpdate=!0),h.mapPass===null&&(h.mapPass=new qn(i.x,i.y)),u.uniforms.shadow_pass.value=h.map.texture,u.uniforms.resolution.value=h.mapSize,u.uniforms.radius.value=h.radius,l.setRenderTarget(h.mapPass),l.clear(),l.renderBufferDirect(_,null,q,u,y,null),Z.uniforms.shadow_pass.value=h.mapPass.texture,Z.uniforms.resolution.value=h.mapSize,Z.uniforms.radius.value=h.radius,l.setRenderTarget(h.map),l.clear(),l.renderBufferDirect(_,null,q,Z,y,null)}function $(h,_,q,g){let d=null,U=q.isPointLight===!0?h.customDistanceMaterial:h.customDepthMaterial;if(U!==void 0)d=U;else if(d=q.isPointLight===!0?s:f,l.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){let X=d.uuid,V=_.uuid,N=a[X];N===void 0&&(N={},a[X]=N);let Q=N[V];Q===void 0&&(Q=d.clone(),N[V]=Q,_.addEventListener("dispose",b)),d=Q}if(d.visible=_.visible,d.wireframe=_.wireframe,g===Bi?d.side=_.shadowSide!==null?_.shadowSide:_.side:d.side=_.shadowSide!==null?_.shadowSide:m[_.side],d.alphaMap=_.alphaMap,d.alphaTest=_.alphaTest,d.map=_.map,d.clipShadows=_.clipShadows,d.clippingPlanes=_.clippingPlanes,d.clipIntersection=_.clipIntersection,d.displacementMap=_.displacementMap,d.displacementScale=_.displacementScale,d.displacementBias=_.displacementBias,d.wireframeLinewidth=_.wireframeLinewidth,d.linewidth=_.linewidth,q.isPointLight===!0&&d.isMeshDistanceMaterial===!0){let X=l.properties.get(d);X.light=q}return d}function k(h,_,q,g,d){if(h.visible===!1)return;if(h.layers.test(_.layers)&&(h.isMesh||h.isLine||h.isPoints)&&(h.castShadow||h.receiveShadow&&d===Bi)&&(!h.frustumCulled||n.intersectsObject(h))){h.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,h.matrixWorld);let V=e.update(h),N=h.material;if(Array.isArray(N)){let Q=V.groups;for(let H=0,T=Q.length;H<T;H++){let S=Q[H],z=N[S.materialIndex];if(z&&z.visible){let ie=$(h,z,g,d);h.onBeforeShadow(l,h,_,q,V,ie,S),l.renderBufferDirect(q,null,V,ie,h,S),h.onAfterShadow(l,h,_,q,V,ie,S)}}}else if(N.visible){let Q=$(h,N,g,d);h.onBeforeShadow(l,h,_,q,V,Q,null),l.renderBufferDirect(q,null,V,Q,h,null),h.onAfterShadow(l,h,_,q,V,Q,null)}}let X=h.children;for(let V=0,N=X.length;V<N;V++)k(X[V],_,q,g,d)}function b(h){h.target.removeEventListener("dispose",b);for(let q in a){let g=a[q],d=h.target.uuid;d in g&&(g[d].dispose(),delete g[d])}}}var Jj={[la]:Aa,[oa]:aa,[fa]:ra,[yA]:sa,[Aa]:la,[aa]:oa,[ra]:fa,[sa]:yA};function Vj(l,e){function t(){let E=!1,ge=new $t,P=null,le=new $t(0,0,0,0);return{setMask:function(de){P!==de&&!E&&(l.colorMask(de,de,de,de),P=de)},setLocked:function(de){E=de},setClear:function(de,_e,nt,St,Tt){Tt===!0&&(de*=St,_e*=St,nt*=St),ge.set(de,_e,nt,St),le.equals(ge)===!1&&(l.clearColor(de,_e,nt,St),le.copy(ge))},reset:function(){E=!1,P=null,le.set(-1,0,0,0)}}}function n(){let E=!1,ge=!1,P=null,le=null,de=null;return{setReversed:function(_e){if(ge!==_e){let nt=e.get("EXT_clip_control");ge?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let St=de;de=null,this.setClear(St)}ge=_e},getReversed:function(){return ge},setTest:function(_e){_e?se(l.DEPTH_TEST):we(l.DEPTH_TEST)},setMask:function(_e){P!==_e&&!E&&(l.depthMask(_e),P=_e)},setFunc:function(_e){if(ge&&(_e=Jj[_e]),le!==_e){switch(_e){case la:l.depthFunc(l.NEVER);break;case Aa:l.depthFunc(l.ALWAYS);break;case oa:l.depthFunc(l.LESS);break;case yA:l.depthFunc(l.LEQUAL);break;case fa:l.depthFunc(l.EQUAL);break;case sa:l.depthFunc(l.GEQUAL);break;case aa:l.depthFunc(l.GREATER);break;case ra:l.depthFunc(l.NOTEQUAL);break;default:l.depthFunc(l.LEQUAL)}le=_e}},setLocked:function(_e){E=_e},setClear:function(_e){de!==_e&&(ge&&(_e=1-_e),l.clearDepth(_e),de=_e)},reset:function(){E=!1,P=null,le=null,de=null,ge=!1}}}function i(){let E=!1,ge=null,P=null,le=null,de=null,_e=null,nt=null,St=null,Tt=null;return{setTest:function(ut){E||(ut?se(l.STENCIL_TEST):we(l.STENCIL_TEST))},setMask:function(ut){ge!==ut&&!E&&(l.stencilMask(ut),ge=ut)},setFunc:function(ut,Pt,dn){(P!==ut||le!==Pt||de!==dn)&&(l.stencilFunc(ut,Pt,dn),P=ut,le=Pt,de=dn)},setOp:function(ut,Pt,dn){(_e!==ut||nt!==Pt||St!==dn)&&(l.stencilOp(ut,Pt,dn),_e=ut,nt=Pt,St=dn)},setLocked:function(ut){E=ut},setClear:function(ut){Tt!==ut&&(l.clearStencil(ut),Tt=ut)},reset:function(){E=!1,ge=null,P=null,le=null,de=null,_e=null,nt=null,St=null,Tt=null}}}let A=new t,o=new n,f=new i,s=new WeakMap,a=new WeakMap,r={},m={},u=new WeakMap,Z=[],w=null,y=!1,j=null,c=null,p=null,$=null,k=null,b=null,h=null,_=new Ue(0,0,0),q=0,g=!1,d=null,U=null,X=null,V=null,N=null,Q=l.getParameter(l.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,T=0,S=l.getParameter(l.VERSION);S.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(S)[1]),H=T>=1):S.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(S)[1]),H=T>=2);let z=null,ie={},me=l.getParameter(l.SCISSOR_BOX),re=l.getParameter(l.VIEWPORT),pe=new $t().fromArray(me),W=new $t().fromArray(re);function O(E,ge,P,le){let de=new Uint8Array(4),_e=l.createTexture();l.bindTexture(E,_e),l.texParameteri(E,l.TEXTURE_MIN_FILTER,l.NEAREST),l.texParameteri(E,l.TEXTURE_MAG_FILTER,l.NEAREST);for(let nt=0;nt<P;nt++)E===l.TEXTURE_3D||E===l.TEXTURE_2D_ARRAY?l.texImage3D(ge,0,l.RGBA,1,1,le,0,l.RGBA,l.UNSIGNED_BYTE,de):l.texImage2D(ge+nt,0,l.RGBA,1,1,0,l.RGBA,l.UNSIGNED_BYTE,de);return _e}let ae={};ae[l.TEXTURE_2D]=O(l.TEXTURE_2D,l.TEXTURE_2D,1),ae[l.TEXTURE_CUBE_MAP]=O(l.TEXTURE_CUBE_MAP,l.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[l.TEXTURE_2D_ARRAY]=O(l.TEXTURE_2D_ARRAY,l.TEXTURE_2D_ARRAY,1,1),ae[l.TEXTURE_3D]=O(l.TEXTURE_3D,l.TEXTURE_3D,1,1),A.setClear(0,0,0,1),o.setClear(1),f.setClear(0),se(l.DEPTH_TEST),o.setFunc(yA),tt(!1),at(Hc),se(l.CULL_FACE),C(nl);function se(E){r[E]!==!0&&(l.enable(E),r[E]=!0)}function we(E){r[E]!==!1&&(l.disable(E),r[E]=!1)}function he(E,ge){return m[E]!==ge?(l.bindFramebuffer(E,ge),m[E]=ge,E===l.DRAW_FRAMEBUFFER&&(m[l.FRAMEBUFFER]=ge),E===l.FRAMEBUFFER&&(m[l.DRAW_FRAMEBUFFER]=ge),!0):!1}function Je(E,ge){let P=Z,le=!1;if(E){P=u.get(ge),P===void 0&&(P=[],u.set(ge,P));let de=E.textures;if(P.length!==de.length||P[0]!==l.COLOR_ATTACHMENT0){for(let _e=0,nt=de.length;_e<nt;_e++)P[_e]=l.COLOR_ATTACHMENT0+_e;P.length=de.length,le=!0}}else P[0]!==l.BACK&&(P[0]=l.BACK,le=!0);le&&l.drawBuffers(P)}function Pe(E){return w!==E?(l.useProgram(E),w=E,!0):!1}let Ke={[bl]:l.FUNC_ADD,[Du]:l.FUNC_SUBTRACT,[Fu]:l.FUNC_REVERSE_SUBTRACT};Ke[Lu]=l.MIN,Ke[zu]=l.MAX;let Te={[Ou]:l.ZERO,[Pu]:l.ONE,[e6]:l.SRC_COLOR,[na]:l.SRC_ALPHA,[o6]:l.SRC_ALPHA_SATURATE,[l6]:l.DST_COLOR,[n6]:l.DST_ALPHA,[t6]:l.ONE_MINUS_SRC_COLOR,[ia]:l.ONE_MINUS_SRC_ALPHA,[A6]:l.ONE_MINUS_DST_COLOR,[i6]:l.ONE_MINUS_DST_ALPHA,[f6]:l.CONSTANT_COLOR,[s6]:l.ONE_MINUS_CONSTANT_COLOR,[a6]:l.CONSTANT_ALPHA,[r6]:l.ONE_MINUS_CONSTANT_ALPHA};function C(E,ge,P,le,de,_e,nt,St,Tt,ut){if(E===nl){y===!0&&(we(l.BLEND),y=!1);return}if(y===!1&&(se(l.BLEND),y=!0),E!==Yu){if(E!==j||ut!==g){if((c!==bl||k!==bl)&&(l.blendEquation(l.FUNC_ADD),c=bl,k=bl),ut)switch(E){case uA:l.blendFuncSeparate(l.ONE,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE_MINUS_SRC_ALPHA);break;case Hn:l.blendFunc(l.ONE,l.ONE);break;case Sc:l.blendFuncSeparate(l.ZERO,l.ONE_MINUS_SRC_COLOR,l.ZERO,l.ONE);break;case Cc:l.blendFuncSeparate(l.ZERO,l.SRC_COLOR,l.ZERO,l.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case uA:l.blendFuncSeparate(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE_MINUS_SRC_ALPHA);break;case Hn:l.blendFunc(l.SRC_ALPHA,l.ONE);break;case Sc:l.blendFuncSeparate(l.ZERO,l.ONE_MINUS_SRC_COLOR,l.ZERO,l.ONE);break;case Cc:l.blendFunc(l.ZERO,l.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}p=null,$=null,b=null,h=null,_.set(0,0,0),q=0,j=E,g=ut}return}de=de||ge,_e=_e||P,nt=nt||le,(ge!==c||de!==k)&&(l.blendEquationSeparate(Ke[ge],Ke[de]),c=ge,k=de),(P!==p||le!==$||_e!==b||nt!==h)&&(l.blendFuncSeparate(Te[P],Te[le],Te[_e],Te[nt]),p=P,$=le,b=_e,h=nt),(St.equals(_)===!1||Tt!==q)&&(l.blendColor(St.r,St.g,St.b,Tt),_.copy(St),q=Tt),j=E,g=!1}function Gt(E,ge){E.side===ti?we(l.CULL_FACE):se(l.CULL_FACE);let P=E.side===an;ge&&(P=!P),tt(P),E.blending===uA&&E.transparent===!1?C(nl):C(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),A.setMask(E.colorWrite);let le=E.stencilWrite;f.setTest(le),le&&(f.setMask(E.stencilWriteMask),f.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),f.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Rt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?se(l.SAMPLE_ALPHA_TO_COVERAGE):we(l.SAMPLE_ALPHA_TO_COVERAGE)}function tt(E){d!==E&&(E?l.frontFace(l.CW):l.frontFace(l.CCW),d=E)}function at(E){E!==Tu?(se(l.CULL_FACE),E!==U&&(E===Hc?l.cullFace(l.BACK):E===Nu?l.cullFace(l.FRONT):l.cullFace(l.FRONT_AND_BACK))):we(l.CULL_FACE),U=E}function Ce(E){E!==X&&(H&&l.lineWidth(E),X=E)}function Rt(E,ge,P){E?(se(l.POLYGON_OFFSET_FILL),(V!==ge||N!==P)&&(l.polygonOffset(ge,P),V=ge,N=P)):we(l.POLYGON_OFFSET_FILL)}function De(E){E?se(l.SCISSOR_TEST):we(l.SCISSOR_TEST)}function I(E){E===void 0&&(E=l.TEXTURE0+Q-1),z!==E&&(l.activeTexture(E),z=E)}function B(E,ge,P){P===void 0&&(z===null?P=l.TEXTURE0+Q-1:P=z);let le=ie[P];le===void 0&&(le={type:void 0,texture:void 0},ie[P]=le),(le.type!==E||le.texture!==ge)&&(z!==P&&(l.activeTexture(P),z=P),l.bindTexture(E,ge||ae[E]),le.type=E,le.texture=ge)}function Y(){let E=ie[z];E!==void 0&&E.type!==void 0&&(l.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function oe(){try{l.compressedTexImage2D.apply(l,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ce(){try{l.compressedTexImage3D.apply(l,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ne(){try{l.texSubImage2D.apply(l,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ve(){try{l.texSubImage3D.apply(l,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ze(){try{l.compressedTexSubImage2D.apply(l,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ae(){try{l.compressedTexSubImage3D.apply(l,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function et(){try{l.texStorage2D.apply(l,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ue(){try{l.texStorage3D.apply(l,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Re(){try{l.texImage2D.apply(l,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Fe(){try{l.texImage3D.apply(l,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Xe(E){pe.equals(E)===!1&&(l.scissor(E.x,E.y,E.z,E.w),pe.copy(E))}function Ie(E){W.equals(E)===!1&&(l.viewport(E.x,E.y,E.z,E.w),W.copy(E))}function ze(E,ge){let P=a.get(ge);P===void 0&&(P=new WeakMap,a.set(ge,P));let le=P.get(E);le===void 0&&(le=l.getUniformBlockIndex(ge,E.name),P.set(E,le))}function lt(E,ge){let le=a.get(ge).get(E);s.get(ge)!==le&&(l.uniformBlockBinding(ge,le,E.__bindingPointIndex),s.set(ge,le))}function gt(){l.disable(l.BLEND),l.disable(l.CULL_FACE),l.disable(l.DEPTH_TEST),l.disable(l.POLYGON_OFFSET_FILL),l.disable(l.SCISSOR_TEST),l.disable(l.STENCIL_TEST),l.disable(l.SAMPLE_ALPHA_TO_COVERAGE),l.blendEquation(l.FUNC_ADD),l.blendFunc(l.ONE,l.ZERO),l.blendFuncSeparate(l.ONE,l.ZERO,l.ONE,l.ZERO),l.blendColor(0,0,0,0),l.colorMask(!0,!0,!0,!0),l.clearColor(0,0,0,0),l.depthMask(!0),l.depthFunc(l.LESS),o.setReversed(!1),l.clearDepth(1),l.stencilMask(4294967295),l.stencilFunc(l.ALWAYS,0,4294967295),l.stencilOp(l.KEEP,l.KEEP,l.KEEP),l.clearStencil(0),l.cullFace(l.BACK),l.frontFace(l.CCW),l.polygonOffset(0,0),l.activeTexture(l.TEXTURE0),l.bindFramebuffer(l.FRAMEBUFFER,null),l.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),l.bindFramebuffer(l.READ_FRAMEBUFFER,null),l.useProgram(null),l.lineWidth(1),l.scissor(0,0,l.canvas.width,l.canvas.height),l.viewport(0,0,l.canvas.width,l.canvas.height),r={},z=null,ie={},m={},u=new WeakMap,Z=[],w=null,y=!1,j=null,c=null,p=null,$=null,k=null,b=null,h=null,_=new Ue(0,0,0),q=0,g=!1,d=null,U=null,X=null,V=null,N=null,pe.set(0,0,l.canvas.width,l.canvas.height),W.set(0,0,l.canvas.width,l.canvas.height),A.reset(),o.reset(),f.reset()}return{buffers:{color:A,depth:o,stencil:f},enable:se,disable:we,bindFramebuffer:he,drawBuffers:Je,useProgram:Pe,setBlending:C,setMaterial:Gt,setFlipSided:tt,setCullFace:at,setLineWidth:Ce,setPolygonOffset:Rt,setScissorTest:De,activeTexture:I,bindTexture:B,unbindTexture:Y,compressedTexImage2D:oe,compressedTexImage3D:ce,texImage2D:Re,texImage3D:Fe,updateUBOMapping:ze,uniformBlockBinding:lt,texStorage2D:et,texStorage3D:ue,texSubImage2D:ne,texSubImage3D:Ve,compressedTexSubImage2D:Ze,compressedTexSubImage3D:Ae,scissor:Xe,viewport:Ie,reset:gt}}function Jm(l,e,t,n){let i=Xj(n);switch(t){case o5:return l*e;case s5:return l*e;case a5:return l*e*2;case Ur:return l*e/i.components*i.byteLength;case Mr:return l*e/i.components*i.byteLength;case r5:return l*e*2/i.components*i.byteLength;case Ir:return l*e*2/i.components*i.byteLength;case f5:return l*e*3/i.components*i.byteLength;case En:return l*e*4/i.components*i.byteLength;case vr:return l*e*4/i.components*i.byteLength;case kf:case pf:return Math.floor((l+3)/4)*Math.floor((e+3)/4)*8;case $f:case hf:return Math.floor((l+3)/4)*Math.floor((e+3)/4)*16;case ua:case ja:return Math.max(l,16)*Math.max(e,8)/4;case ma:case wa:return Math.max(l,8)*Math.max(e,8)/2;case Za:case ya:return Math.floor((l+3)/4)*Math.floor((e+3)/4)*8;case ka:return Math.floor((l+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((l+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((l+4)/5)*Math.floor((e+3)/4)*16;case ha:return Math.floor((l+4)/5)*Math.floor((e+4)/5)*16;case ga:return Math.floor((l+5)/6)*Math.floor((e+4)/5)*16;case da:return Math.floor((l+5)/6)*Math.floor((e+5)/6)*16;case _a:return Math.floor((l+7)/8)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((l+7)/8)*Math.floor((e+5)/6)*16;case ba:return Math.floor((l+7)/8)*Math.floor((e+7)/8)*16;case Ra:return Math.floor((l+9)/10)*Math.floor((e+4)/5)*16;case qa:return Math.floor((l+9)/10)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((l+9)/10)*Math.floor((e+7)/8)*16;case Ma:return Math.floor((l+9)/10)*Math.floor((e+9)/10)*16;case Ia:return Math.floor((l+11)/12)*Math.floor((e+9)/10)*16;case va:return Math.floor((l+11)/12)*Math.floor((e+11)/12)*16;case gf:case Qa:case Ja:return Math.ceil(l/4)*Math.ceil(e/4)*16;case c5:case Va:return Math.ceil(l/4)*Math.ceil(e/4)*8;case Xa:case xa:return Math.ceil(l/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xj(l){switch(l){case Ui:case i5:return{byteLength:1,components:1};case uo:case l5:case Si:return{byteLength:2,components:1};case Rr:case qr:return{byteLength:2,components:4};case Mi:case br:case ii:return{byteLength:4,components:1};case A5:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${l}.`)}function xj(l,e,t,n,i,A,o){let f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,s=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Me,r=new WeakMap,m,u=new WeakMap,Z=!1;try{Z=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(I,B){return Z?new OffscreenCanvas(I,B):wo("canvas")}function y(I,B,Y){let oe=1,ce=De(I);if((ce.width>Y||ce.height>Y)&&(oe=Y/Math.max(ce.width,ce.height)),oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ne=Math.floor(oe*ce.width),Ve=Math.floor(oe*ce.height);m===void 0&&(m=w(ne,Ve));let Ze=B?w(ne,Ve):m;return Ze.width=ne,Ze.height=Ve,Ze.getContext("2d").drawImage(I,0,0,ne,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ne+"x"+Ve+")."),Ze}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function j(I){return I.generateMipmaps}function c(I){l.generateMipmap(I)}function p(I){return I.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?l.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function $(I,B,Y,oe,ce=!1){if(I!==null){if(l[I]!==void 0)return l[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ne=B;if(B===l.RED&&(Y===l.FLOAT&&(ne=l.R32F),Y===l.HALF_FLOAT&&(ne=l.R16F),Y===l.UNSIGNED_BYTE&&(ne=l.R8)),B===l.RED_INTEGER&&(Y===l.UNSIGNED_BYTE&&(ne=l.R8UI),Y===l.UNSIGNED_SHORT&&(ne=l.R16UI),Y===l.UNSIGNED_INT&&(ne=l.R32UI),Y===l.BYTE&&(ne=l.R8I),Y===l.SHORT&&(ne=l.R16I),Y===l.INT&&(ne=l.R32I)),B===l.RG&&(Y===l.FLOAT&&(ne=l.RG32F),Y===l.HALF_FLOAT&&(ne=l.RG16F),Y===l.UNSIGNED_BYTE&&(ne=l.RG8)),B===l.RG_INTEGER&&(Y===l.UNSIGNED_BYTE&&(ne=l.RG8UI),Y===l.UNSIGNED_SHORT&&(ne=l.RG16UI),Y===l.UNSIGNED_INT&&(ne=l.RG32UI),Y===l.BYTE&&(ne=l.RG8I),Y===l.SHORT&&(ne=l.RG16I),Y===l.INT&&(ne=l.RG32I)),B===l.RGB_INTEGER&&(Y===l.UNSIGNED_BYTE&&(ne=l.RGB8UI),Y===l.UNSIGNED_SHORT&&(ne=l.RGB16UI),Y===l.UNSIGNED_INT&&(ne=l.RGB32UI),Y===l.BYTE&&(ne=l.RGB8I),Y===l.SHORT&&(ne=l.RGB16I),Y===l.INT&&(ne=l.RGB32I)),B===l.RGBA_INTEGER&&(Y===l.UNSIGNED_BYTE&&(ne=l.RGBA8UI),Y===l.UNSIGNED_SHORT&&(ne=l.RGBA16UI),Y===l.UNSIGNED_INT&&(ne=l.RGBA32UI),Y===l.BYTE&&(ne=l.RGBA8I),Y===l.SHORT&&(ne=l.RGBA16I),Y===l.INT&&(ne=l.RGBA32I)),B===l.RGB&&Y===l.UNSIGNED_INT_5_9_9_9_REV&&(ne=l.RGB9_E5),B===l.RGBA){let Ve=ce?es:kt.getTransfer(oe);Y===l.FLOAT&&(ne=l.RGBA32F),Y===l.HALF_FLOAT&&(ne=l.RGBA16F),Y===l.UNSIGNED_BYTE&&(ne=Ve===It?l.SRGB8_ALPHA8:l.RGBA8),Y===l.UNSIGNED_SHORT_4_4_4_4&&(ne=l.RGBA4),Y===l.UNSIGNED_SHORT_5_5_5_1&&(ne=l.RGB5_A1)}return(ne===l.R16F||ne===l.R32F||ne===l.RG16F||ne===l.RG32F||ne===l.RGBA16F||ne===l.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function k(I,B){let Y;return I?B===null||B===Mi||B===$A?Y=l.DEPTH24_STENCIL8:B===ii?Y=l.DEPTH32F_STENCIL8:B===uo&&(Y=l.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===Mi||B===$A?Y=l.DEPTH_COMPONENT24:B===ii?Y=l.DEPTH_COMPONENT32F:B===uo&&(Y=l.DEPTH_COMPONENT16),Y}function b(I,B){return j(I)===!0||I.isFramebufferTexture&&I.minFilter!==kn&&I.minFilter!==Lt?Math.log2(Math.max(B.width,B.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?B.mipmaps.length:1}function h(I){let B=I.target;B.removeEventListener("dispose",h),q(B),B.isVideoTexture&&r.delete(B)}function _(I){let B=I.target;B.removeEventListener("dispose",_),d(B)}function q(I){let B=n.get(I);if(B.__webglInit===void 0)return;let Y=I.source,oe=u.get(Y);if(oe){let ce=oe[B.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&g(I),Object.keys(oe).length===0&&u.delete(Y)}n.remove(I)}function g(I){let B=n.get(I);l.deleteTexture(B.__webglTexture);let Y=I.source,oe=u.get(Y);delete oe[B.__cacheKey],o.memory.textures--}function d(I){let B=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(B.__webglFramebuffer[oe]))for(let ce=0;ce<B.__webglFramebuffer[oe].length;ce++)l.deleteFramebuffer(B.__webglFramebuffer[oe][ce]);else l.deleteFramebuffer(B.__webglFramebuffer[oe]);B.__webglDepthbuffer&&l.deleteRenderbuffer(B.__webglDepthbuffer[oe])}else{if(Array.isArray(B.__webglFramebuffer))for(let oe=0;oe<B.__webglFramebuffer.length;oe++)l.deleteFramebuffer(B.__webglFramebuffer[oe]);else l.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&l.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&l.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let oe=0;oe<B.__webglColorRenderbuffer.length;oe++)B.__webglColorRenderbuffer[oe]&&l.deleteRenderbuffer(B.__webglColorRenderbuffer[oe]);B.__webglDepthRenderbuffer&&l.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let Y=I.textures;for(let oe=0,ce=Y.length;oe<ce;oe++){let ne=n.get(Y[oe]);ne.__webglTexture&&(l.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(Y[oe])}n.remove(I)}let U=0;function X(){U=0}function V(){let I=U;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),U+=1,I}function N(I){let B=[];return B.push(I.wrapS),B.push(I.wrapT),B.push(I.wrapR||0),B.push(I.magFilter),B.push(I.minFilter),B.push(I.anisotropy),B.push(I.internalFormat),B.push(I.format),B.push(I.type),B.push(I.generateMipmaps),B.push(I.premultiplyAlpha),B.push(I.flipY),B.push(I.unpackAlignment),B.push(I.colorSpace),B.join()}function Q(I,B){let Y=n.get(I);if(I.isVideoTexture&&Ce(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){let oe=I.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,I,B);return}}t.bindTexture(l.TEXTURE_2D,Y.__webglTexture,l.TEXTURE0+B)}function H(I,B){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){W(Y,I,B);return}t.bindTexture(l.TEXTURE_2D_ARRAY,Y.__webglTexture,l.TEXTURE0+B)}function T(I,B){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){W(Y,I,B);return}t.bindTexture(l.TEXTURE_3D,Y.__webglTexture,l.TEXTURE0+B)}function S(I,B){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){O(Y,I,B);return}t.bindTexture(l.TEXTURE_CUBE_MAP,Y.__webglTexture,l.TEXTURE0+B)}let z={[wi]:l.REPEAT,[bi]:l.CLAMP_TO_EDGE,[mo]:l.MIRRORED_REPEAT},ie={[kn]:l.NEAREST,[Br]:l.NEAREST_MIPMAP_NEAREST,[aA]:l.NEAREST_MIPMAP_LINEAR,[Lt]:l.LINEAR,[Ao]:l.LINEAR_MIPMAP_NEAREST,[ui]:l.LINEAR_MIPMAP_LINEAR},me={[b6]:l.NEVER,[v6]:l.ALWAYS,[R6]:l.LESS,[u5]:l.LEQUAL,[q6]:l.EQUAL,[I6]:l.GEQUAL,[U6]:l.GREATER,[M6]:l.NOTEQUAL};function re(I,B){if(B.type===ii&&e.has("OES_texture_float_linear")===!1&&(B.magFilter===Lt||B.magFilter===Ao||B.magFilter===aA||B.magFilter===ui||B.minFilter===Lt||B.minFilter===Ao||B.minFilter===aA||B.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),l.texParameteri(I,l.TEXTURE_WRAP_S,z[B.wrapS]),l.texParameteri(I,l.TEXTURE_WRAP_T,z[B.wrapT]),(I===l.TEXTURE_3D||I===l.TEXTURE_2D_ARRAY)&&l.texParameteri(I,l.TEXTURE_WRAP_R,z[B.wrapR]),l.texParameteri(I,l.TEXTURE_MAG_FILTER,ie[B.magFilter]),l.texParameteri(I,l.TEXTURE_MIN_FILTER,ie[B.minFilter]),B.compareFunction&&(l.texParameteri(I,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(I,l.TEXTURE_COMPARE_FUNC,me[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===kn||B.minFilter!==aA&&B.minFilter!==ui||B.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");l.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,i.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function pe(I,B){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,B.addEventListener("dispose",h));let oe=B.source,ce=u.get(oe);ce===void 0&&(ce={},u.set(oe,ce));let ne=N(B);if(ne!==I.__cacheKey){ce[ne]===void 0&&(ce[ne]={texture:l.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ce[ne].usedTimes++;let Ve=ce[I.__cacheKey];Ve!==void 0&&(ce[I.__cacheKey].usedTimes--,Ve.usedTimes===0&&g(B)),I.__cacheKey=ne,I.__webglTexture=ce[ne].texture}return Y}function W(I,B,Y){let oe=l.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(oe=l.TEXTURE_2D_ARRAY),B.isData3DTexture&&(oe=l.TEXTURE_3D);let ce=pe(I,B),ne=B.source;t.bindTexture(oe,I.__webglTexture,l.TEXTURE0+Y);let Ve=n.get(ne);if(ne.version!==Ve.__version||ce===!0){t.activeTexture(l.TEXTURE0+Y);let Ze=kt.getPrimaries(kt.workingColorSpace),Ae=B.colorSpace===Pi?null:kt.getPrimaries(B.colorSpace),et=B.colorSpace===Pi||Ze===Ae?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,B.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,B.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ue=y(B.image,!1,i.maxTextureSize);ue=Rt(B,ue);let Re=A.convert(B.format,B.colorSpace),Fe=A.convert(B.type),Xe=$(B.internalFormat,Re,Fe,B.colorSpace,B.isVideoTexture);re(oe,B);let Ie,ze=B.mipmaps,lt=B.isVideoTexture!==!0,gt=Ve.__version===void 0||ce===!0,E=ne.dataReady,ge=b(B,ue);if(B.isDepthTexture)Xe=k(B.format===hA,B.type),gt&&(lt?t.texStorage2D(l.TEXTURE_2D,1,Xe,ue.width,ue.height):t.texImage2D(l.TEXTURE_2D,0,Xe,ue.width,ue.height,0,Re,Fe,null));else if(B.isDataTexture)if(ze.length>0){lt&&gt&&t.texStorage2D(l.TEXTURE_2D,ge,Xe,ze[0].width,ze[0].height);for(let P=0,le=ze.length;P<le;P++)Ie=ze[P],lt?E&&t.texSubImage2D(l.TEXTURE_2D,P,0,0,Ie.width,Ie.height,Re,Fe,Ie.data):t.texImage2D(l.TEXTURE_2D,P,Xe,Ie.width,Ie.height,0,Re,Fe,Ie.data);B.generateMipmaps=!1}else lt?(gt&&t.texStorage2D(l.TEXTURE_2D,ge,Xe,ue.width,ue.height),E&&t.texSubImage2D(l.TEXTURE_2D,0,0,0,ue.width,ue.height,Re,Fe,ue.data)):t.texImage2D(l.TEXTURE_2D,0,Xe,ue.width,ue.height,0,Re,Fe,ue.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){lt&&gt&&t.texStorage3D(l.TEXTURE_2D_ARRAY,ge,Xe,ze[0].width,ze[0].height,ue.depth);for(let P=0,le=ze.length;P<le;P++)if(Ie=ze[P],B.format!==En)if(Re!==null)if(lt){if(E)if(B.layerUpdates.size>0){let de=Jm(Ie.width,Ie.height,B.format,B.type);for(let _e of B.layerUpdates){let nt=Ie.data.subarray(_e*de/Ie.data.BYTES_PER_ELEMENT,(_e+1)*de/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,P,0,0,_e,Ie.width,Ie.height,1,Re,nt)}B.clearLayerUpdates()}else t.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,P,0,0,0,Ie.width,Ie.height,ue.depth,Re,Ie.data)}else t.compressedTexImage3D(l.TEXTURE_2D_ARRAY,P,Xe,Ie.width,Ie.height,ue.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?E&&t.texSubImage3D(l.TEXTURE_2D_ARRAY,P,0,0,0,Ie.width,Ie.height,ue.depth,Re,Fe,Ie.data):t.texImage3D(l.TEXTURE_2D_ARRAY,P,Xe,Ie.width,Ie.height,ue.depth,0,Re,Fe,Ie.data)}else{lt&&gt&&t.texStorage2D(l.TEXTURE_2D,ge,Xe,ze[0].width,ze[0].height);for(let P=0,le=ze.length;P<le;P++)Ie=ze[P],B.format!==En?Re!==null?lt?E&&t.compressedTexSubImage2D(l.TEXTURE_2D,P,0,0,Ie.width,Ie.height,Re,Ie.data):t.compressedTexImage2D(l.TEXTURE_2D,P,Xe,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?E&&t.texSubImage2D(l.TEXTURE_2D,P,0,0,Ie.width,Ie.height,Re,Fe,Ie.data):t.texImage2D(l.TEXTURE_2D,P,Xe,Ie.width,Ie.height,0,Re,Fe,Ie.data)}else if(B.isDataArrayTexture)if(lt){if(gt&&t.texStorage3D(l.TEXTURE_2D_ARRAY,ge,Xe,ue.width,ue.height,ue.depth),E)if(B.layerUpdates.size>0){let P=Jm(ue.width,ue.height,B.format,B.type);for(let le of B.layerUpdates){let de=ue.data.subarray(le*P/ue.data.BYTES_PER_ELEMENT,(le+1)*P/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,le,ue.width,ue.height,1,Re,Fe,de)}B.clearLayerUpdates()}else t.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Re,Fe,ue.data)}else t.texImage3D(l.TEXTURE_2D_ARRAY,0,Xe,ue.width,ue.height,ue.depth,0,Re,Fe,ue.data);else if(B.isData3DTexture)lt?(gt&&t.texStorage3D(l.TEXTURE_3D,ge,Xe,ue.width,ue.height,ue.depth),E&&t.texSubImage3D(l.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Re,Fe,ue.data)):t.texImage3D(l.TEXTURE_3D,0,Xe,ue.width,ue.height,ue.depth,0,Re,Fe,ue.data);else if(B.isFramebufferTexture){if(gt)if(lt)t.texStorage2D(l.TEXTURE_2D,ge,Xe,ue.width,ue.height);else{let P=ue.width,le=ue.height;for(let de=0;de<ge;de++)t.texImage2D(l.TEXTURE_2D,de,Xe,P,le,0,Re,Fe,null),P>>=1,le>>=1}}else if(ze.length>0){if(lt&&gt){let P=De(ze[0]);t.texStorage2D(l.TEXTURE_2D,ge,Xe,P.width,P.height)}for(let P=0,le=ze.length;P<le;P++)Ie=ze[P],lt?E&&t.texSubImage2D(l.TEXTURE_2D,P,0,0,Re,Fe,Ie):t.texImage2D(l.TEXTURE_2D,P,Xe,Re,Fe,Ie);B.generateMipmaps=!1}else if(lt){if(gt){let P=De(ue);t.texStorage2D(l.TEXTURE_2D,ge,Xe,P.width,P.height)}E&&t.texSubImage2D(l.TEXTURE_2D,0,0,0,Re,Fe,ue)}else t.texImage2D(l.TEXTURE_2D,0,Xe,Re,Fe,ue);j(B)&&c(oe),Ve.__version=ne.version,B.onUpdate&&B.onUpdate(B)}I.__version=B.version}function O(I,B,Y){if(B.image.length!==6)return;let oe=pe(I,B),ce=B.source;t.bindTexture(l.TEXTURE_CUBE_MAP,I.__webglTexture,l.TEXTURE0+Y);let ne=n.get(ce);if(ce.version!==ne.__version||oe===!0){t.activeTexture(l.TEXTURE0+Y);let Ve=kt.getPrimaries(kt.workingColorSpace),Ze=B.colorSpace===Pi?null:kt.getPrimaries(B.colorSpace),Ae=B.colorSpace===Pi||Ve===Ze?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,B.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,B.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let et=B.isCompressedTexture||B.image[0].isCompressedTexture,ue=B.image[0]&&B.image[0].isDataTexture,Re=[];for(let le=0;le<6;le++)!et&&!ue?Re[le]=y(B.image[le],!0,i.maxCubemapSize):Re[le]=ue?B.image[le].image:B.image[le],Re[le]=Rt(B,Re[le]);let Fe=Re[0],Xe=A.convert(B.format,B.colorSpace),Ie=A.convert(B.type),ze=$(B.internalFormat,Xe,Ie,B.colorSpace),lt=B.isVideoTexture!==!0,gt=ne.__version===void 0||oe===!0,E=ce.dataReady,ge=b(B,Fe);re(l.TEXTURE_CUBE_MAP,B);let P;if(et){lt&&gt&&t.texStorage2D(l.TEXTURE_CUBE_MAP,ge,ze,Fe.width,Fe.height);for(let le=0;le<6;le++){P=Re[le].mipmaps;for(let de=0;de<P.length;de++){let _e=P[de];B.format!==En?Xe!==null?lt?E&&t.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+le,de,0,0,_e.width,_e.height,Xe,_e.data):t.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+le,de,ze,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?E&&t.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+le,de,0,0,_e.width,_e.height,Xe,Ie,_e.data):t.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+le,de,ze,_e.width,_e.height,0,Xe,Ie,_e.data)}}}else{if(P=B.mipmaps,lt&&gt){P.length>0&&ge++;let le=De(Re[0]);t.texStorage2D(l.TEXTURE_CUBE_MAP,ge,ze,le.width,le.height)}for(let le=0;le<6;le++)if(ue){lt?E&&t.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Re[le].width,Re[le].height,Xe,Ie,Re[le].data):t.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ze,Re[le].width,Re[le].height,0,Xe,Ie,Re[le].data);for(let de=0;de<P.length;de++){let nt=P[de].image[le].image;lt?E&&t.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+le,de+1,0,0,nt.width,nt.height,Xe,Ie,nt.data):t.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+le,de+1,ze,nt.width,nt.height,0,Xe,Ie,nt.data)}}else{lt?E&&t.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Xe,Ie,Re[le]):t.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ze,Xe,Ie,Re[le]);for(let de=0;de<P.length;de++){let _e=P[de];lt?E&&t.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+le,de+1,0,0,Xe,Ie,_e.image[le]):t.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+le,de+1,ze,Xe,Ie,_e.image[le])}}}j(B)&&c(l.TEXTURE_CUBE_MAP),ne.__version=ce.version,B.onUpdate&&B.onUpdate(B)}I.__version=B.version}function ae(I,B,Y,oe,ce,ne){let Ve=A.convert(Y.format,Y.colorSpace),Ze=A.convert(Y.type),Ae=$(Y.internalFormat,Ve,Ze,Y.colorSpace),et=n.get(B),ue=n.get(Y);if(ue.__renderTarget=B,!et.__hasExternalTextures){let Re=Math.max(1,B.width>>ne),Fe=Math.max(1,B.height>>ne);ce===l.TEXTURE_3D||ce===l.TEXTURE_2D_ARRAY?t.texImage3D(ce,ne,Ae,Re,Fe,B.depth,0,Ve,Ze,null):t.texImage2D(ce,ne,Ae,Re,Fe,0,Ve,Ze,null)}t.bindFramebuffer(l.FRAMEBUFFER,I),at(B)?f.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,oe,ce,ue.__webglTexture,0,tt(B)):(ce===l.TEXTURE_2D||ce>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,oe,ce,ue.__webglTexture,ne),t.bindFramebuffer(l.FRAMEBUFFER,null)}function se(I,B,Y){if(l.bindRenderbuffer(l.RENDERBUFFER,I),B.depthBuffer){let oe=B.depthTexture,ce=oe&&oe.isDepthTexture?oe.type:null,ne=k(B.stencilBuffer,ce),Ve=B.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,Ze=tt(B);at(B)?f.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ze,ne,B.width,B.height):Y?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ze,ne,B.width,B.height):l.renderbufferStorage(l.RENDERBUFFER,ne,B.width,B.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,Ve,l.RENDERBUFFER,I)}else{let oe=B.textures;for(let ce=0;ce<oe.length;ce++){let ne=oe[ce],Ve=A.convert(ne.format,ne.colorSpace),Ze=A.convert(ne.type),Ae=$(ne.internalFormat,Ve,Ze,ne.colorSpace),et=tt(B);Y&&at(B)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,et,Ae,B.width,B.height):at(B)?f.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,et,Ae,B.width,B.height):l.renderbufferStorage(l.RENDERBUFFER,Ae,B.width,B.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(I,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(l.FRAMEBUFFER,I),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=n.get(B.depthTexture);oe.__renderTarget=B,(!oe.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)&&(B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0),Q(B.depthTexture,0);let ce=oe.__webglTexture,ne=tt(B);if(B.depthTexture.format===wA)at(B)?f.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,ce,0,ne):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,ce,0);else if(B.depthTexture.format===hA)at(B)?f.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,ce,0,ne):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function he(I){let B=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==I.depthTexture){let oe=I.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),oe){let ce=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,oe.removeEventListener("dispose",ce)};oe.addEventListener("dispose",ce),B.__depthDisposeCallback=ce}B.__boundDepthTexture=oe}if(I.depthTexture&&!B.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");we(B.__webglFramebuffer,I)}else if(Y){B.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(l.FRAMEBUFFER,B.__webglFramebuffer[oe]),B.__webglDepthbuffer[oe]===void 0)B.__webglDepthbuffer[oe]=l.createRenderbuffer(),se(B.__webglDepthbuffer[oe],I,!1);else{let ce=I.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,ne=B.__webglDepthbuffer[oe];l.bindRenderbuffer(l.RENDERBUFFER,ne),l.framebufferRenderbuffer(l.FRAMEBUFFER,ce,l.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(l.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=l.createRenderbuffer(),se(B.__webglDepthbuffer,I,!1);else{let oe=I.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,ce=B.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,ce),l.framebufferRenderbuffer(l.FRAMEBUFFER,oe,l.RENDERBUFFER,ce)}t.bindFramebuffer(l.FRAMEBUFFER,null)}function Je(I,B,Y){let oe=n.get(I);B!==void 0&&ae(oe.__webglFramebuffer,I,I.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),Y!==void 0&&he(I)}function Pe(I){let B=I.texture,Y=n.get(I),oe=n.get(B);I.addEventListener("dispose",_);let ce=I.textures,ne=I.isWebGLCubeRenderTarget===!0,Ve=ce.length>1;if(Ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=l.createTexture()),oe.__version=B.version,o.memory.textures++),ne){Y.__webglFramebuffer=[];for(let Ze=0;Ze<6;Ze++)if(B.mipmaps&&B.mipmaps.length>0){Y.__webglFramebuffer[Ze]=[];for(let Ae=0;Ae<B.mipmaps.length;Ae++)Y.__webglFramebuffer[Ze][Ae]=l.createFramebuffer()}else Y.__webglFramebuffer[Ze]=l.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ze=0;Ze<B.mipmaps.length;Ze++)Y.__webglFramebuffer[Ze]=l.createFramebuffer()}else Y.__webglFramebuffer=l.createFramebuffer();if(Ve)for(let Ze=0,Ae=ce.length;Ze<Ae;Ze++){let et=n.get(ce[Ze]);et.__webglTexture===void 0&&(et.__webglTexture=l.createTexture(),o.memory.textures++)}if(I.samples>0&&at(I)===!1){Y.__webglMultisampledFramebuffer=l.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(l.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ze=0;Ze<ce.length;Ze++){let Ae=ce[Ze];Y.__webglColorRenderbuffer[Ze]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,Y.__webglColorRenderbuffer[Ze]);let et=A.convert(Ae.format,Ae.colorSpace),ue=A.convert(Ae.type),Re=$(Ae.internalFormat,et,ue,Ae.colorSpace,I.isXRRenderTarget===!0),Fe=tt(I);l.renderbufferStorageMultisample(l.RENDERBUFFER,Fe,Re,I.width,I.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ze,l.RENDERBUFFER,Y.__webglColorRenderbuffer[Ze])}l.bindRenderbuffer(l.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=l.createRenderbuffer(),se(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(l.FRAMEBUFFER,null)}}if(ne){t.bindTexture(l.TEXTURE_CUBE_MAP,oe.__webglTexture),re(l.TEXTURE_CUBE_MAP,B);for(let Ze=0;Ze<6;Ze++)if(B.mipmaps&&B.mipmaps.length>0)for(let Ae=0;Ae<B.mipmaps.length;Ae++)ae(Y.__webglFramebuffer[Ze][Ae],I,B,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Ae);else ae(Y.__webglFramebuffer[Ze],I,B,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0);j(B)&&c(l.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let Ze=0,Ae=ce.length;Ze<Ae;Ze++){let et=ce[Ze],ue=n.get(et);t.bindTexture(l.TEXTURE_2D,ue.__webglTexture),re(l.TEXTURE_2D,et),ae(Y.__webglFramebuffer,I,et,l.COLOR_ATTACHMENT0+Ze,l.TEXTURE_2D,0),j(et)&&c(l.TEXTURE_2D)}t.unbindTexture()}else{let Ze=l.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ze=I.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),t.bindTexture(Ze,oe.__webglTexture),re(Ze,B),B.mipmaps&&B.mipmaps.length>0)for(let Ae=0;Ae<B.mipmaps.length;Ae++)ae(Y.__webglFramebuffer[Ae],I,B,l.COLOR_ATTACHMENT0,Ze,Ae);else ae(Y.__webglFramebuffer,I,B,l.COLOR_ATTACHMENT0,Ze,0);j(B)&&c(Ze),t.unbindTexture()}I.depthBuffer&&he(I)}function Ke(I){let B=I.textures;for(let Y=0,oe=B.length;Y<oe;Y++){let ce=B[Y];if(j(ce)){let ne=p(I),Ve=n.get(ce).__webglTexture;t.bindTexture(ne,Ve),c(ne),t.unbindTexture()}}}let Te=[],C=[];function Gt(I){if(I.samples>0){if(at(I)===!1){let B=I.textures,Y=I.width,oe=I.height,ce=l.COLOR_BUFFER_BIT,ne=I.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,Ve=n.get(I),Ze=B.length>1;if(Ze)for(let Ae=0;Ae<B.length;Ae++)t.bindFramebuffer(l.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ae,l.RENDERBUFFER,null),t.bindFramebuffer(l.FRAMEBUFFER,Ve.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ae,l.TEXTURE_2D,null,0);t.bindFramebuffer(l.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),t.bindFramebuffer(l.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ae=0;Ae<B.length;Ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=l.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=l.STENCIL_BUFFER_BIT)),Ze){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ae]);let et=n.get(B[Ae]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,et,0)}l.blitFramebuffer(0,0,Y,oe,0,0,Y,oe,ce,l.NEAREST),s===!0&&(Te.length=0,C.length=0,Te.push(l.COLOR_ATTACHMENT0+Ae),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Te.push(ne),C.push(ne),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,C)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(l.READ_FRAMEBUFFER,null),t.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),Ze)for(let Ae=0;Ae<B.length;Ae++){t.bindFramebuffer(l.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ae,l.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ae]);let et=n.get(B[Ae]).__webglTexture;t.bindFramebuffer(l.FRAMEBUFFER,Ve.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ae,l.TEXTURE_2D,et,0)}t.bindFramebuffer(l.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&s){let B=I.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[B])}}}function tt(I){return Math.min(i.maxSamples,I.samples)}function at(I){let B=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function Ce(I){let B=o.render.frame;r.get(I)!==B&&(r.set(I,B),I.update())}function Rt(I,B){let Y=I.colorSpace,oe=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==hn&&Y!==Pi&&(kt.getTransfer(Y)===It?(oe!==En||ce!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),B}function De(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(a.width=I.naturalWidth||I.width,a.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(a.width=I.displayWidth,a.height=I.displayHeight):(a.width=I.width,a.height=I.height),a}this.allocateTextureUnit=V,this.resetTextureUnits=X,this.setTexture2D=Q,this.setTexture2DArray=H,this.setTexture3D=T,this.setTextureCube=S,this.rebindTextures=Je,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=at}function Hj(l,e){function t(n,i=Pi){let A,o=kt.getTransfer(i);if(n===Ui)return l.UNSIGNED_BYTE;if(n===Rr)return l.UNSIGNED_SHORT_4_4_4_4;if(n===qr)return l.UNSIGNED_SHORT_5_5_5_1;if(n===A5)return l.UNSIGNED_INT_5_9_9_9_REV;if(n===i5)return l.BYTE;if(n===l5)return l.SHORT;if(n===uo)return l.UNSIGNED_SHORT;if(n===br)return l.INT;if(n===Mi)return l.UNSIGNED_INT;if(n===ii)return l.FLOAT;if(n===Si)return l.HALF_FLOAT;if(n===o5)return l.ALPHA;if(n===f5)return l.RGB;if(n===En)return l.RGBA;if(n===s5)return l.LUMINANCE;if(n===a5)return l.LUMINANCE_ALPHA;if(n===wA)return l.DEPTH_COMPONENT;if(n===hA)return l.DEPTH_STENCIL;if(n===Ur)return l.RED;if(n===Mr)return l.RED_INTEGER;if(n===r5)return l.RG;if(n===Ir)return l.RG_INTEGER;if(n===vr)return l.RGBA_INTEGER;if(n===kf||n===pf||n===$f||n===hf)if(o===It)if(A=e.get("WEBGL_compressed_texture_s3tc_srgb"),A!==null){if(n===kf)return A.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pf)return A.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$f)return A.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hf)return A.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(A=e.get("WEBGL_compressed_texture_s3tc"),A!==null){if(n===kf)return A.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pf)return A.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$f)return A.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hf)return A.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ua||n===wa||n===ja)if(A=e.get("WEBGL_compressed_texture_pvrtc"),A!==null){if(n===ma)return A.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return A.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wa)return A.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return A.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===ya||n===ka)if(A=e.get("WEBGL_compressed_texture_etc"),A!==null){if(n===Za||n===ya)return o===It?A.COMPRESSED_SRGB8_ETC2:A.COMPRESSED_RGB8_ETC2;if(n===ka)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:A.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pa||n===$a||n===ha||n===ga||n===da||n===_a||n===Ba||n===ba||n===Ra||n===qa||n===Ua||n===Ma||n===Ia||n===va)if(A=e.get("WEBGL_compressed_texture_astc"),A!==null){if(n===pa)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:A.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:A.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ha)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:A.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ga)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:A.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===da)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:A.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_a)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:A.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ba)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:A.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:A.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ra)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:A.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:A.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:A.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ma)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:A.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ia)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:A.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===va)return o===It?A.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:A.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gf||n===Qa||n===Ja)if(A=e.get("EXT_texture_compression_bptc"),A!==null){if(n===gf)return o===It?A.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:A.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return A.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return A.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===c5||n===Va||n===Xa||n===xa)if(A=e.get("EXT_texture_compression_rgtc"),A!==null){if(n===gf)return A.COMPRESSED_RED_RGTC1_EXT;if(n===Va)return A.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return A.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xa)return A.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$A?l.UNSIGNED_INT_24_8:l[n]!==void 0?l[n]:null}return{convert:t}}var Oa=class extends xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Yt=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sj={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,A=null,o=null,f=this._targetRay,s=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){o=!0;for(let y of e.hand.values()){let j=t.getJointPose(y,n),c=this._getHandJoint(a,y);j!==null&&(c.matrix.fromArray(j.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=j.radius),c.visible=j!==null}let r=a.joints["index-finger-tip"],m=a.joints["thumb-tip"],u=r.position.distanceTo(m.position),Z=.02,w=.005;a.inputState.pinching&&u>Z+w?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&u<=Z-w&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(A=t.getPose(e.gripSpace,n),A!==null&&(s.matrix.fromArray(A.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,A.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(A.linearVelocity)):s.hasLinearVelocity=!1,A.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(A.angularVelocity)):s.hasAngularVelocity=!1));f!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&A!==null&&(i=A),i!==null&&(f.matrix.fromArray(i.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,i.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(i.linearVelocity)):f.hasLinearVelocity=!1,i.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(i.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(Sj)))}return f!==null&&(f.visible=i!==null),s!==null&&(s.visible=A!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cj=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ej=`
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

}`,Pa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new rn,A=e.properties.get(i);A.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:Cj,fragmentShader:Ej,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},er=class extends Ii{constructor(e,t){super();let n=this,i=null,A=1,o=null,f="local-floor",s=1,a=null,r=null,m=null,u=null,Z=null,w=null,y=new Pa,j=t.getContextAttributes(),c=null,p=null,$=[],k=[],b=new Me,h=null,_=new xt;_.viewport=new $t;let q=new xt;q.viewport=new $t;let g=[_,q],d=new Oa,U=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let O=$[W];return O===void 0&&(O=new so,$[W]=O),O.getTargetRaySpace()},this.getControllerGrip=function(W){let O=$[W];return O===void 0&&(O=new so,$[W]=O),O.getGripSpace()},this.getHand=function(W){let O=$[W];return O===void 0&&(O=new so,$[W]=O),O.getHandSpace()};function V(W){let O=k.indexOf(W.inputSource);if(O===-1)return;let ae=$[O];ae!==void 0&&(ae.update(W.inputSource,W.frame,a||o),ae.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",Q);for(let W=0;W<$.length;W++){let O=k[W];O!==null&&(k[W]=null,$[W].disconnect(O))}U=null,X=null,y.reset(),e.setRenderTarget(c),Z=null,u=null,m=null,i=null,p=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(h),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){A=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){f=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(W){a=W},this.getBaseLayer=function(){return u!==null?u:Z},this.getBinding=function(){return m},this.getFrame=function(){return w},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(c=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",N),i.addEventListener("inputsourceschange",Q),j.xrCompatible!==!0&&await t.makeXRCompatible(),h=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0){let O={antialias:j.antialias,alpha:!0,depth:j.depth,stencil:j.stencil,framebufferScaleFactor:A};Z=new XRWebGLLayer(i,t,O),i.updateRenderState({baseLayer:Z}),e.setPixelRatio(1),e.setSize(Z.framebufferWidth,Z.framebufferHeight,!1),p=new qn(Z.framebufferWidth,Z.framebufferHeight,{format:En,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:j.stencil})}else{let O=null,ae=null,se=null;j.depth&&(se=j.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,O=j.stencil?hA:wA,ae=j.stencil?$A:Mi);let we={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:A};m=new XRWebGLBinding(i,t),u=m.createProjectionLayer(we),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new qn(u.textureWidth,u.textureHeight,{format:En,type:Ui,depthTexture:new RA(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:j.stencil,colorSpace:e.outputColorSpace,samples:j.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(s),a=null,o=await i.requestReferenceSpace(f),pe.setContext(i),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Q(W){for(let O=0;O<W.removed.length;O++){let ae=W.removed[O],se=k.indexOf(ae);se>=0&&(k[se]=null,$[se].disconnect(ae))}for(let O=0;O<W.added.length;O++){let ae=W.added[O],se=k.indexOf(ae);if(se===-1){for(let he=0;he<$.length;he++)if(he>=k.length){k.push(ae),se=he;break}else if(k[he]===null){k[he]=ae,se=he;break}if(se===-1)break}let we=$[se];we&&we.connect(ae)}}let H=new v,T=new v;function S(W,O,ae){H.setFromMatrixPosition(O.matrixWorld),T.setFromMatrixPosition(ae.matrixWorld);let se=H.distanceTo(T),we=O.projectionMatrix.elements,he=ae.projectionMatrix.elements,Je=we[14]/(we[10]-1),Pe=we[14]/(we[10]+1),Ke=(we[9]+1)/we[5],Te=(we[9]-1)/we[5],C=(we[8]-1)/we[0],Gt=(he[8]+1)/he[0],tt=Je*C,at=Je*Gt,Ce=se/(-C+Gt),Rt=Ce*-C;if(O.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Rt),W.translateZ(Ce),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),we[10]===-1)W.projectionMatrix.copy(O.projectionMatrix),W.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let De=Je+Ce,I=Pe+Ce,B=tt-Rt,Y=at+(se-Rt),oe=Ke*Pe/I*De,ce=Te*Pe/I*De;W.projectionMatrix.makePerspective(B,Y,oe,ce,De,I),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function z(W,O){O===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(O.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let O=W.near,ae=W.far;y.texture!==null&&(y.depthNear>0&&(O=y.depthNear),y.depthFar>0&&(ae=y.depthFar)),d.near=q.near=_.near=O,d.far=q.far=_.far=ae,(U!==d.near||X!==d.far)&&(i.updateRenderState({depthNear:d.near,depthFar:d.far}),U=d.near,X=d.far),_.layers.mask=W.layers.mask|2,q.layers.mask=W.layers.mask|4,d.layers.mask=_.layers.mask|q.layers.mask;let se=W.parent,we=d.cameras;z(d,se);for(let he=0;he<we.length;he++)z(we[he],se);we.length===2?S(d,_,q):d.projectionMatrix.copy(_.projectionMatrix),ie(W,d,se)};function ie(W,O,ae){ae===null?W.matrix.copy(O.matrixWorld):(W.matrix.copy(ae.matrixWorld),W.matrix.invert(),W.matrix.multiply(O.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(O.projectionMatrix),W.projectionMatrixInverse.copy(O.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=_A*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return d},this.getFoveation=function(){if(!(u===null&&Z===null))return s},this.setFoveation=function(W){s=W,u!==null&&(u.fixedFoveation=W),Z!==null&&Z.fixedFoveation!==void 0&&(Z.fixedFoveation=W)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(d)};let me=null;function re(W,O){if(r=O.getViewerPose(a||o),w=O,r!==null){let ae=r.views;Z!==null&&(e.setRenderTargetFramebuffer(p,Z.framebuffer),e.setRenderTarget(p));let se=!1;ae.length!==d.cameras.length&&(d.cameras.length=0,se=!0);for(let he=0;he<ae.length;he++){let Je=ae[he],Pe=null;if(Z!==null)Pe=Z.getViewport(Je);else{let Te=m.getViewSubImage(u,Je);Pe=Te.viewport,he===0&&(e.setRenderTargetTextures(p,Te.colorTexture,u.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(p))}let Ke=g[he];Ke===void 0&&(Ke=new xt,Ke.layers.enable(he),Ke.viewport=new $t,g[he]=Ke),Ke.matrix.fromArray(Je.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Je.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),he===0&&(d.matrix.copy(Ke.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale)),se===!0&&d.cameras.push(Ke)}let we=i.enabledFeatures;if(we&&we.includes("depth-sensing")){let he=m.getDepthInformation(ae[0]);he&&he.isValid&&he.texture&&y.init(e,he,i.renderState)}}for(let ae=0;ae<$.length;ae++){let se=k[ae],we=$[ae];se!==null&&we!==void 0&&we.update(se,O,a||o)}me&&me(W,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),w=null}let pe=new y5;pe.setAnimationLoop(re),this.setAnimationLoop=function(W){me=W},this.dispose=function(){}}},_l=new Tn,Kj=new We;function Gj(l,e){function t(j,c){j.matrixAutoUpdate===!0&&j.updateMatrix(),c.value.copy(j.matrix)}function n(j,c){c.color.getRGB(j.fogColor.value,Z5(l)),c.isFog?(j.fogNear.value=c.near,j.fogFar.value=c.far):c.isFogExp2&&(j.fogDensity.value=c.density)}function i(j,c,p,$,k){c.isMeshBasicMaterial||c.isMeshLambertMaterial?A(j,c):c.isMeshToonMaterial?(A(j,c),m(j,c)):c.isMeshPhongMaterial?(A(j,c),r(j,c)):c.isMeshStandardMaterial?(A(j,c),u(j,c),c.isMeshPhysicalMaterial&&Z(j,c,k)):c.isMeshMatcapMaterial?(A(j,c),w(j,c)):c.isMeshDepthMaterial?A(j,c):c.isMeshDistanceMaterial?(A(j,c),y(j,c)):c.isMeshNormalMaterial?A(j,c):c.isLineBasicMaterial?(o(j,c),c.isLineDashedMaterial&&f(j,c)):c.isPointsMaterial?s(j,c,p,$):c.isSpriteMaterial?a(j,c):c.isShadowMaterial?(j.color.value.copy(c.color),j.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function A(j,c){j.opacity.value=c.opacity,c.color&&j.diffuse.value.copy(c.color),c.emissive&&j.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(j.map.value=c.map,t(c.map,j.mapTransform)),c.alphaMap&&(j.alphaMap.value=c.alphaMap,t(c.alphaMap,j.alphaMapTransform)),c.bumpMap&&(j.bumpMap.value=c.bumpMap,t(c.bumpMap,j.bumpMapTransform),j.bumpScale.value=c.bumpScale,c.side===an&&(j.bumpScale.value*=-1)),c.normalMap&&(j.normalMap.value=c.normalMap,t(c.normalMap,j.normalMapTransform),j.normalScale.value.copy(c.normalScale),c.side===an&&j.normalScale.value.negate()),c.displacementMap&&(j.displacementMap.value=c.displacementMap,t(c.displacementMap,j.displacementMapTransform),j.displacementScale.value=c.displacementScale,j.displacementBias.value=c.displacementBias),c.emissiveMap&&(j.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,j.emissiveMapTransform)),c.specularMap&&(j.specularMap.value=c.specularMap,t(c.specularMap,j.specularMapTransform)),c.alphaTest>0&&(j.alphaTest.value=c.alphaTest);let p=e.get(c),$=p.envMap,k=p.envMapRotation;$&&(j.envMap.value=$,_l.copy(k),_l.x*=-1,_l.y*=-1,_l.z*=-1,$.isCubeTexture&&$.isRenderTargetTexture===!1&&(_l.y*=-1,_l.z*=-1),j.envMapRotation.value.setFromMatrix4(Kj.makeRotationFromEuler(_l)),j.flipEnvMap.value=$.isCubeTexture&&$.isRenderTargetTexture===!1?-1:1,j.reflectivity.value=c.reflectivity,j.ior.value=c.ior,j.refractionRatio.value=c.refractionRatio),c.lightMap&&(j.lightMap.value=c.lightMap,j.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,j.lightMapTransform)),c.aoMap&&(j.aoMap.value=c.aoMap,j.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,j.aoMapTransform))}function o(j,c){j.diffuse.value.copy(c.color),j.opacity.value=c.opacity,c.map&&(j.map.value=c.map,t(c.map,j.mapTransform))}function f(j,c){j.dashSize.value=c.dashSize,j.totalSize.value=c.dashSize+c.gapSize,j.scale.value=c.scale}function s(j,c,p,$){j.diffuse.value.copy(c.color),j.opacity.value=c.opacity,j.size.value=c.size*p,j.scale.value=$*.5,c.map&&(j.map.value=c.map,t(c.map,j.uvTransform)),c.alphaMap&&(j.alphaMap.value=c.alphaMap,t(c.alphaMap,j.alphaMapTransform)),c.alphaTest>0&&(j.alphaTest.value=c.alphaTest)}function a(j,c){j.diffuse.value.copy(c.color),j.opacity.value=c.opacity,j.rotation.value=c.rotation,c.map&&(j.map.value=c.map,t(c.map,j.mapTransform)),c.alphaMap&&(j.alphaMap.value=c.alphaMap,t(c.alphaMap,j.alphaMapTransform)),c.alphaTest>0&&(j.alphaTest.value=c.alphaTest)}function r(j,c){j.specular.value.copy(c.specular),j.shininess.value=Math.max(c.shininess,1e-4)}function m(j,c){c.gradientMap&&(j.gradientMap.value=c.gradientMap)}function u(j,c){j.metalness.value=c.metalness,c.metalnessMap&&(j.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,j.metalnessMapTransform)),j.roughness.value=c.roughness,c.roughnessMap&&(j.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,j.roughnessMapTransform)),c.envMap&&(j.envMapIntensity.value=c.envMapIntensity)}function Z(j,c,p){j.ior.value=c.ior,c.sheen>0&&(j.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),j.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(j.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,j.sheenColorMapTransform)),c.sheenRoughnessMap&&(j.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,j.sheenRoughnessMapTransform))),c.clearcoat>0&&(j.clearcoat.value=c.clearcoat,j.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(j.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,j.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(j.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,j.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(j.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,j.clearcoatNormalMapTransform),j.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===an&&j.clearcoatNormalScale.value.negate())),c.dispersion>0&&(j.dispersion.value=c.dispersion),c.iridescence>0&&(j.iridescence.value=c.iridescence,j.iridescenceIOR.value=c.iridescenceIOR,j.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],j.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(j.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,j.iridescenceMapTransform)),c.iridescenceThicknessMap&&(j.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,j.iridescenceThicknessMapTransform))),c.transmission>0&&(j.transmission.value=c.transmission,j.transmissionSamplerMap.value=p.texture,j.transmissionSamplerSize.value.set(p.width,p.height),c.transmissionMap&&(j.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,j.transmissionMapTransform)),j.thickness.value=c.thickness,c.thicknessMap&&(j.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,j.thicknessMapTransform)),j.attenuationDistance.value=c.attenuationDistance,j.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(j.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(j.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,j.anisotropyMapTransform))),j.specularIntensity.value=c.specularIntensity,j.specularColor.value.copy(c.specularColor),c.specularColorMap&&(j.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,j.specularColorMapTransform)),c.specularIntensityMap&&(j.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,j.specularIntensityMapTransform))}function w(j,c){c.matcap&&(j.matcap.value=c.matcap)}function y(j,c){let p=e.get(c).light;j.referencePosition.value.setFromMatrixPosition(p.matrixWorld),j.nearDistance.value=p.shadow.camera.near,j.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Tj(l,e,t,n){let i={},A={},o=[],f=l.getParameter(l.MAX_UNIFORM_BUFFER_BINDINGS);function s(p,$){let k=$.program;n.uniformBlockBinding(p,k)}function a(p,$){let k=i[p.id];k===void 0&&(w(p),k=r(p),i[p.id]=k,p.addEventListener("dispose",j));let b=$.program;n.updateUBOMapping(p,b);let h=e.render.frame;A[p.id]!==h&&(u(p),A[p.id]=h)}function r(p){let $=m();p.__bindingPointIndex=$;let k=l.createBuffer(),b=p.__size,h=p.usage;return l.bindBuffer(l.UNIFORM_BUFFER,k),l.bufferData(l.UNIFORM_BUFFER,b,h),l.bindBuffer(l.UNIFORM_BUFFER,null),l.bindBufferBase(l.UNIFORM_BUFFER,$,k),k}function m(){for(let p=0;p<f;p++)if(o.indexOf(p)===-1)return o.push(p),p;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(p){let $=i[p.id],k=p.uniforms,b=p.__cache;l.bindBuffer(l.UNIFORM_BUFFER,$);for(let h=0,_=k.length;h<_;h++){let q=Array.isArray(k[h])?k[h]:[k[h]];for(let g=0,d=q.length;g<d;g++){let U=q[g];if(Z(U,h,g,b)===!0){let X=U.__offset,V=Array.isArray(U.value)?U.value:[U.value],N=0;for(let Q=0;Q<V.length;Q++){let H=V[Q],T=y(H);typeof H=="number"||typeof H=="boolean"?(U.__data[0]=H,l.bufferSubData(l.UNIFORM_BUFFER,X+N,U.__data)):H.isMatrix3?(U.__data[0]=H.elements[0],U.__data[1]=H.elements[1],U.__data[2]=H.elements[2],U.__data[3]=0,U.__data[4]=H.elements[3],U.__data[5]=H.elements[4],U.__data[6]=H.elements[5],U.__data[7]=0,U.__data[8]=H.elements[6],U.__data[9]=H.elements[7],U.__data[10]=H.elements[8],U.__data[11]=0):(H.toArray(U.__data,N),N+=T.storage/Float32Array.BYTES_PER_ELEMENT)}l.bufferSubData(l.UNIFORM_BUFFER,X,U.__data)}}}l.bindBuffer(l.UNIFORM_BUFFER,null)}function Z(p,$,k,b){let h=p.value,_=$+"_"+k;if(b[_]===void 0)return typeof h=="number"||typeof h=="boolean"?b[_]=h:b[_]=h.clone(),!0;{let q=b[_];if(typeof h=="number"||typeof h=="boolean"){if(q!==h)return b[_]=h,!0}else if(q.equals(h)===!1)return q.copy(h),!0}return!1}function w(p){let $=p.uniforms,k=0,b=16;for(let _=0,q=$.length;_<q;_++){let g=Array.isArray($[_])?$[_]:[$[_]];for(let d=0,U=g.length;d<U;d++){let X=g[d],V=Array.isArray(X.value)?X.value:[X.value];for(let N=0,Q=V.length;N<Q;N++){let H=V[N],T=y(H),S=k%b,z=S%T.boundary,ie=S+z;k+=z,ie!==0&&b-ie<T.storage&&(k+=b-ie),X.__data=new Float32Array(T.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=k,k+=T.storage}}}let h=k%b;return h>0&&(k+=b-h),p.__size=k,p.__cache={},this}function y(p){let $={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?($.boundary=4,$.storage=4):p.isVector2?($.boundary=8,$.storage=8):p.isVector3||p.isColor?($.boundary=16,$.storage=12):p.isVector4?($.boundary=16,$.storage=16):p.isMatrix3?($.boundary=48,$.storage=48):p.isMatrix4?($.boundary=64,$.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),$}function j(p){let $=p.target;$.removeEventListener("dispose",j);let k=o.indexOf($.__bindingPointIndex);o.splice(k,1),l.deleteBuffer(i[$.id]),delete i[$.id],delete A[$.id]}function c(){for(let p in i)l.deleteBuffer(i[p]);o=[],i={},A={}}return{bind:s,update:a,dispose:c}}var Qf=class{constructor(e={}){let{canvas:t=F6(),context:n=null,depth:i=!0,stencil:A=!1,alpha:o=!1,antialias:f=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:a=!1,powerPreference:r="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let Z;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");Z=n.getContextAttributes().alpha}else Z=o;let w=new Uint32Array(4),y=new Int32Array(4),j=null,c=null,p=[],$=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pt,this.toneMapping=il,this.toneMappingExposure=1;let k=this,b=!1,h=0,_=0,q=null,g=-1,d=null,U=new $t,X=new $t,V=null,N=new Ue(0),Q=0,H=t.width,T=t.height,S=1,z=null,ie=null,me=new $t(0,0,H,T),re=new $t(0,0,H,T),pe=!1,W=new ql,O=!1,ae=!1,se=new We,we=new We,he=new v,Je=new $t,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function Te(){return q===null?S:1}let C=n;function Gt(R,G){return t.getContext(R,G)}try{let R={alpha:!0,depth:i,stencil:A,antialias:f,premultipliedAlpha:s,preserveDrawingBuffer:a,powerPreference:r,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gr}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",_e,!1),C===null){let G="webgl2";if(C=Gt(G,R),C===null)throw Gt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let tt,at,Ce,Rt,De,I,B,Y,oe,ce,ne,Ve,Ze,Ae,et,ue,Re,Fe,Xe,Ie,ze,lt,gt,E;function ge(){tt=new o9(C),tt.init(),lt=new Hj(C,tt),at=new e9(C,tt,e,lt),Ce=new Vj(C,tt),at.reverseDepthBuffer&&u&&Ce.buffers.depth.setReversed(!0),Rt=new a9(C),De=new gj,I=new xj(C,tt,Ce,De,at,lt,Rt),B=new n9(k),Y=new A9(k),oe=new Zw(C),gt=new O1(C,oe),ce=new f9(C,oe,Rt,gt),ne=new c9(C,ce,oe,Rt),Xe=new r9(C,at,I),ue=new t9(De),Ve=new hj(k,B,Y,tt,at,gt,ue),Ze=new Gj(k,De),Ae=new _j,et=new Mj(tt),Fe=new z1(k,B,Y,Ce,ne,Z,s),Re=new Qj(k,ne,at),E=new Tj(C,Rt,at,Ce),Ie=new P1(C,tt,Rt),ze=new s9(C,tt,Rt),Rt.programs=Ve.programs,k.capabilities=at,k.extensions=tt,k.properties=De,k.renderLists=Ae,k.shadowMap=Re,k.state=Ce,k.info=Rt}ge();let P=new er(k,C);this.xr=P,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let R=tt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=tt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return S},this.setPixelRatio=function(R){R!==void 0&&(S=R,this.setSize(H,T,!1))},this.getSize=function(R){return R.set(H,T)},this.setSize=function(R,G,D=!0){if(P.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,T=G,t.width=Math.floor(R*S),t.height=Math.floor(G*S),D===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(H*S,T*S).floor()},this.setDrawingBufferSize=function(R,G,D){H=R,T=G,S=D,t.width=Math.floor(R*D),t.height=Math.floor(G*D),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(U)},this.getViewport=function(R){return R.copy(me)},this.setViewport=function(R,G,D,F){R.isVector4?me.set(R.x,R.y,R.z,R.w):me.set(R,G,D,F),Ce.viewport(U.copy(me).multiplyScalar(S).round())},this.getScissor=function(R){return R.copy(re)},this.setScissor=function(R,G,D,F){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,G,D,F),Ce.scissor(X.copy(re).multiplyScalar(S).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(R){Ce.setScissorTest(pe=R)},this.setOpaqueSort=function(R){z=R},this.setTransparentSort=function(R){ie=R},this.getClearColor=function(R){return R.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(R=!0,G=!0,D=!0){let F=0;if(R){let K=!1;if(q!==null){let je=q.texture.format;K=je===vr||je===Ir||je===Mr}if(K){let je=q.texture.type,ye=je===Ui||je===Mi||je===uo||je===$A||je===Rr||je===qr,Qe=Fe.getClearColor(),$e=Fe.getClearAlpha(),ve=Qe.r,xe=Qe.g,te=Qe.b;ye?(w[0]=ve,w[1]=xe,w[2]=te,w[3]=$e,C.clearBufferuiv(C.COLOR,0,w)):(y[0]=ve,y[1]=xe,y[2]=te,y[3]=$e,C.clearBufferiv(C.COLOR,0,y))}else F|=C.COLOR_BUFFER_BIT}G&&(F|=C.DEPTH_BUFFER_BIT),D&&(F|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ae.dispose(),et.dispose(),De.dispose(),B.dispose(),Y.dispose(),ne.dispose(),gt.dispose(),E.dispose(),Ve.dispose(),P.dispose(),P.removeEventListener("sessionstart",CA),P.removeEventListener("sessionend",yl),Ln.stop()};function le(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=Rt.autoReset,G=Re.enabled,D=Re.autoUpdate,F=Re.needsUpdate,K=Re.type;ge(),Rt.autoReset=R,Re.enabled=G,Re.autoUpdate=D,Re.needsUpdate=F,Re.type=K}function _e(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function nt(R){let G=R.target;G.removeEventListener("dispose",nt),St(G)}function St(R){Tt(R),De.remove(R)}function Tt(R){let G=De.get(R).programs;G!==void 0&&(G.forEach(function(D){Ve.releaseProgram(D)}),R.isShaderMaterial&&Ve.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,D,F,K,je){G===null&&(G=Pe);let ye=K.isMesh&&K.matrixWorld.determinant()<0,Qe=Cl(R,G,D,F,K);Ce.setMaterial(F,ye);let $e=D.index,ve=1;if(F.wireframe===!0){if($e=ce.getWireframeAttribute(D),$e===void 0)return;ve=2}let xe=D.drawRange,te=D.attributes.position,Ne=xe.start*ve,dt=(xe.start+xe.count)*ve;je!==null&&(Ne=Math.max(Ne,je.start*ve),dt=Math.min(dt,(je.start+je.count)*ve)),$e!==null?(Ne=Math.max(Ne,0),dt=Math.min(dt,$e.count)):te!=null&&(Ne=Math.max(Ne,0),dt=Math.min(dt,te.count));let ht=dt-Ne;if(ht<0||ht===1/0)return;gt.setup(K,F,Qe,D,$e);let Nt,yt=Ie;if($e!==null&&(Nt=oe.get($e),yt=ze,yt.setIndex(Nt)),K.isMesh)F.wireframe===!0?(Ce.setLineWidth(F.wireframeLinewidth*Te()),yt.setMode(C.LINES)):yt.setMode(C.TRIANGLES);else if(K.isLine){let fe=F.linewidth;fe===void 0&&(fe=1),Ce.setLineWidth(fe*Te()),K.isLineSegments?yt.setMode(C.LINES):K.isLineLoop?yt.setMode(C.LINE_LOOP):yt.setMode(C.LINE_STRIP)}else K.isPoints?yt.setMode(C.POINTS):K.isSprite&&yt.setMode(C.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)yt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))yt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let fe=K._multiDrawStarts,Ye=K._multiDrawCounts,be=K._multiDrawCount,en=$e?oe.get($e).bytesPerElement:1,Vn=De.get(F).currentProgram.getUniforms();for(let Wt=0;Wt<be;Wt++)Vn.setValue(C,"_gl_DrawID",Wt),yt.render(fe[Wt]/en,Ye[Wt])}else if(K.isInstancedMesh)yt.renderInstances(Ne,ht,K.count);else if(D.isInstancedBufferGeometry){let fe=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Ye=Math.min(D.instanceCount,fe);yt.renderInstances(Ne,ht,Ye)}else yt.render(Ne,ht)};function ut(R,G,D){R.transparent===!0&&R.side===ti&&R.forceSinglePass===!1?(R.side=an,R.needsUpdate=!0,Sl(R,G,D),R.side=Kn,R.needsUpdate=!0,Sl(R,G,D),R.side=ti):Sl(R,G,D)}this.compile=function(R,G,D=null){D===null&&(D=R),c=et.get(D),c.init(G),$.push(c),D.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(c.pushLight(K),K.castShadow&&c.pushShadow(K))}),R!==D&&R.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(c.pushLight(K),K.castShadow&&c.pushShadow(K))}),c.setupLights();let F=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let je=K.material;if(je)if(Array.isArray(je))for(let ye=0;ye<je.length;ye++){let Qe=je[ye];ut(Qe,D,K),F.add(Qe)}else ut(je,D,K),F.add(je)}),$.pop(),c=null,F},this.compileAsync=function(R,G,D=null){let F=this.compile(R,G,D);return new Promise(K=>{function je(){if(F.forEach(function(ye){De.get(ye).currentProgram.isReady()&&F.delete(ye)}),F.size===0){K(R);return}setTimeout(je,10)}tt.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)})};let Pt=null;function dn(R){Pt&&Pt(R)}function CA(){Ln.stop()}function yl(){Ln.start()}let Ln=new y5;Ln.setAnimationLoop(dn),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(R){Pt=R,P.setAnimationLoop(R),R===null?Ln.stop():Ln.start()},P.addEventListener("sessionstart",CA),P.addEventListener("sessionend",yl),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(P.cameraAutoUpdate===!0&&P.updateCamera(G),G=P.getCamera()),R.isScene===!0&&R.onBeforeRender(k,R,G,q),c=et.get(R,$.length),c.init(G),$.push(c),we.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),W.setFromProjectionMatrix(we),ae=this.localClippingEnabled,O=ue.init(this.clippingPlanes,ae),j=Ae.get(R,p.length),j.init(),p.push(j),P.enabled===!0&&P.isPresenting===!0){let je=k.xr.getDepthSensingMesh();je!==null&&xl(je,G,-1/0,k.sortObjects)}xl(R,G,0,k.sortObjects),j.finish(),k.sortObjects===!0&&j.sort(z,ie),Ke=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,Ke&&Fe.addToRenderList(j,R),this.info.render.frame++,O===!0&&ue.beginShadows();let D=c.state.shadowsArray;Re.render(D,R,G),O===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=j.opaque,K=j.transmissive;if(c.setupLights(),G.isArrayCamera){let je=G.cameras;if(K.length>0)for(let ye=0,Qe=je.length;ye<Qe;ye++){let $e=je[ye];EA(F,K,R,$e)}Ke&&Fe.render(R);for(let ye=0,Qe=je.length;ye<Qe;ye++){let $e=je[ye];Hl(j,R,$e,$e.viewport)}}else K.length>0&&EA(F,K,R,G),Ke&&Fe.render(R),Hl(j,R,G);q!==null&&(I.updateMultisampleRenderTarget(q),I.updateRenderTargetMipmap(q)),R.isScene===!0&&R.onAfterRender(k,R,G),gt.resetDefaultState(),g=-1,d=null,$.pop(),$.length>0?(c=$[$.length-1],O===!0&&ue.setGlobalState(k.clippingPlanes,c.state.camera)):c=null,p.pop(),p.length>0?j=p[p.length-1]:j=null};function xl(R,G,D,F){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)D=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)c.pushLight(R),R.castShadow&&c.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||W.intersectsSprite(R)){F&&Je.setFromMatrixPosition(R.matrixWorld).applyMatrix4(we);let ye=ne.update(R),Qe=R.material;Qe.visible&&j.push(R,ye,Qe,D,Je.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||W.intersectsObject(R))){let ye=ne.update(R),Qe=R.material;if(F&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Je.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Je.copy(ye.boundingSphere.center)),Je.applyMatrix4(R.matrixWorld).applyMatrix4(we)),Array.isArray(Qe)){let $e=ye.groups;for(let ve=0,xe=$e.length;ve<xe;ve++){let te=$e[ve],Ne=Qe[te.materialIndex];Ne&&Ne.visible&&j.push(R,ye,Ne,D,Je.z,te)}}else Qe.visible&&j.push(R,ye,Qe,D,Je.z,null)}}let je=R.children;for(let ye=0,Qe=je.length;ye<Qe;ye++)xl(je[ye],G,D,F)}function Hl(R,G,D,F){let K=R.opaque,je=R.transmissive,ye=R.transparent;c.setupLightsView(D),O===!0&&ue.setGlobalState(k.clippingPlanes,D),F&&Ce.viewport(U.copy(F)),K.length>0&&yi(K,G,D),je.length>0&&yi(je,G,D),ye.length>0&&yi(ye,G,D),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function EA(R,G,D,F){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[F.id]===void 0&&(c.state.transmissionRenderTarget[F.id]=new qn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Si:Ui,minFilter:ui,samples:4,stencilBuffer:A,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kt.workingColorSpace}));let je=c.state.transmissionRenderTarget[F.id],ye=F.viewport||U;je.setSize(ye.z,ye.w);let Qe=k.getRenderTarget();k.setRenderTarget(je),k.getClearColor(N),Q=k.getClearAlpha(),Q<1&&k.setClearColor(16777215,.5),k.clear(),Ke&&Fe.render(D);let $e=k.toneMapping;k.toneMapping=il;let ve=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),c.setupLightsView(F),O===!0&&ue.setGlobalState(k.clippingPlanes,F),yi(R,D,F),I.updateMultisampleRenderTarget(je),I.updateRenderTargetMipmap(je),tt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let te=0,Ne=G.length;te<Ne;te++){let dt=G[te],ht=dt.object,Nt=dt.geometry,yt=dt.material,fe=dt.group;if(yt.side===ti&&ht.layers.test(F.layers)){let Ye=yt.side;yt.side=an,yt.needsUpdate=!0,_n(ht,D,F,Nt,yt,fe),yt.side=Ye,yt.needsUpdate=!0,xe=!0}}xe===!0&&(I.updateMultisampleRenderTarget(je),I.updateRenderTargetMipmap(je))}k.setRenderTarget(Qe),k.setClearColor(N,Q),ve!==void 0&&(F.viewport=ve),k.toneMapping=$e}function yi(R,G,D){let F=G.isScene===!0?G.overrideMaterial:null;for(let K=0,je=R.length;K<je;K++){let ye=R[K],Qe=ye.object,$e=ye.geometry,ve=F===null?ye.material:F,xe=ye.group;Qe.layers.test(D.layers)&&_n(Qe,G,D,$e,ve,xe)}}function _n(R,G,D,F,K,je){R.onBeforeRender(k,G,D,F,K,je),R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(k,G,D,F,R,je),K.transparent===!0&&K.side===ti&&K.forceSinglePass===!1?(K.side=an,K.needsUpdate=!0,k.renderBufferDirect(D,G,F,K,R,je),K.side=Kn,K.needsUpdate=!0,k.renderBufferDirect(D,G,F,K,R,je),K.side=ti):k.renderBufferDirect(D,G,F,K,R,je),R.onAfterRender(k,G,D,F,K,je)}function Sl(R,G,D){G.isScene!==!0&&(G=Pe);let F=De.get(R),K=c.state.lights,je=c.state.shadowsArray,ye=K.state.version,Qe=Ve.getParameters(R,K.state,je,G,D),$e=Ve.getProgramCacheKey(Qe),ve=F.programs;F.environment=R.isMeshStandardMaterial?G.environment:null,F.fog=G.fog,F.envMap=(R.isMeshStandardMaterial?Y:B).get(R.envMap||F.environment),F.envMapRotation=F.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,ve===void 0&&(R.addEventListener("dispose",nt),ve=new Map,F.programs=ve);let xe=ve.get($e);if(xe!==void 0){if(F.currentProgram===xe&&F.lightsStateVersion===ye)return Io(R,Qe),xe}else Qe.uniforms=Ve.getUniforms(R),R.onBeforeCompile(Qe,k),xe=Ve.acquireProgram(Qe,$e),ve.set($e,xe),F.uniforms=Qe.uniforms;let te=F.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(te.clippingPlanes=ue.uniform),Io(R,Qe),F.needsLights=vo(R),F.lightsStateVersion=ye,F.needsLights&&(te.ambientLightColor.value=K.state.ambient,te.lightProbe.value=K.state.probe,te.directionalLights.value=K.state.directional,te.directionalLightShadows.value=K.state.directionalShadow,te.spotLights.value=K.state.spot,te.spotLightShadows.value=K.state.spotShadow,te.rectAreaLights.value=K.state.rectArea,te.ltc_1.value=K.state.rectAreaLTC1,te.ltc_2.value=K.state.rectAreaLTC2,te.pointLights.value=K.state.point,te.pointLightShadows.value=K.state.pointShadow,te.hemisphereLights.value=K.state.hemi,te.directionalShadowMap.value=K.state.directionalShadowMap,te.directionalShadowMatrix.value=K.state.directionalShadowMatrix,te.spotShadowMap.value=K.state.spotShadowMap,te.spotLightMatrix.value=K.state.spotLightMatrix,te.spotLightMap.value=K.state.spotLightMap,te.pointShadowMap.value=K.state.pointShadowMap,te.pointShadowMatrix.value=K.state.pointShadowMatrix),F.currentProgram=xe,F.uniformsList=null,xe}function Gi(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=ZA.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Io(R,G){let D=De.get(R);D.outputColorSpace=G.outputColorSpace,D.batching=G.batching,D.batchingColor=G.batchingColor,D.instancing=G.instancing,D.instancingColor=G.instancingColor,D.instancingMorph=G.instancingMorph,D.skinning=G.skinning,D.morphTargets=G.morphTargets,D.morphNormals=G.morphNormals,D.morphColors=G.morphColors,D.morphTargetsCount=G.morphTargetsCount,D.numClippingPlanes=G.numClippingPlanes,D.numIntersection=G.numClipIntersection,D.vertexAlphas=G.vertexAlphas,D.vertexTangents=G.vertexTangents,D.toneMapping=G.toneMapping}function Cl(R,G,D,F,K){G.isScene!==!0&&(G=Pe),I.resetTextureUnits();let je=G.fog,ye=F.isMeshStandardMaterial?G.environment:null,Qe=q===null?k.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:hn,$e=(F.isMeshStandardMaterial?Y:B).get(F.envMap||ye),ve=F.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,xe=!!D.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),te=!!D.morphAttributes.position,Ne=!!D.morphAttributes.normal,dt=!!D.morphAttributes.color,ht=il;F.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ht=k.toneMapping);let Nt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,yt=Nt!==void 0?Nt.length:0,fe=De.get(F),Ye=c.state.lights;if(O===!0&&(ae===!0||R!==d)){let An=R===d&&F.id===g;ue.setState(F,R,An)}let be=!1;F.version===fe.__version?(fe.needsLights&&fe.lightsStateVersion!==Ye.state.version||fe.outputColorSpace!==Qe||K.isBatchedMesh&&fe.batching===!1||!K.isBatchedMesh&&fe.batching===!0||K.isBatchedMesh&&fe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&fe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&fe.instancing===!1||!K.isInstancedMesh&&fe.instancing===!0||K.isSkinnedMesh&&fe.skinning===!1||!K.isSkinnedMesh&&fe.skinning===!0||K.isInstancedMesh&&fe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&fe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&fe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&fe.instancingMorph===!1&&K.morphTexture!==null||fe.envMap!==$e||F.fog===!0&&fe.fog!==je||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==ue.numPlanes||fe.numIntersection!==ue.numIntersection)||fe.vertexAlphas!==ve||fe.vertexTangents!==xe||fe.morphTargets!==te||fe.morphNormals!==Ne||fe.morphColors!==dt||fe.toneMapping!==ht||fe.morphTargetsCount!==yt)&&(be=!0):(be=!0,fe.__version=F.version);let en=fe.currentProgram;be===!0&&(en=Sl(F,G,K));let Vn=!1,Wt=!1,Et=!1,Bt=en.getUniforms(),Ft=fe.uniforms;if(Ce.useProgram(en.program)&&(Vn=!0,Wt=!0,Et=!0),F.id!==g&&(g=F.id,Wt=!0),Vn||d!==R){Ce.buffers.depth.getReversed()?(se.copy(R.projectionMatrix),z6(se),O6(se),Bt.setValue(C,"projectionMatrix",se)):Bt.setValue(C,"projectionMatrix",R.projectionMatrix),Bt.setValue(C,"viewMatrix",R.matrixWorldInverse);let At=Bt.map.cameraPosition;At!==void 0&&At.setValue(C,he.setFromMatrixPosition(R.matrixWorld)),at.logarithmicDepthBuffer&&Bt.setValue(C,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Bt.setValue(C,"isOrthographic",R.isOrthographicCamera===!0),d!==R&&(d=R,Wt=!0,Et=!0)}if(K.isSkinnedMesh){Bt.setOptional(C,K,"bindMatrix"),Bt.setOptional(C,K,"bindMatrixInverse");let An=K.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Bt.setValue(C,"boneTexture",An.boneTexture,I))}K.isBatchedMesh&&(Bt.setOptional(C,K,"batchingTexture"),Bt.setValue(C,"batchingTexture",K._matricesTexture,I),Bt.setOptional(C,K,"batchingIdTexture"),Bt.setValue(C,"batchingIdTexture",K._indirectTexture,I),Bt.setOptional(C,K,"batchingColorTexture"),K._colorsTexture!==null&&Bt.setValue(C,"batchingColorTexture",K._colorsTexture,I));let ri=D.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&Xe.update(K,D,en),(Wt||fe.receiveShadow!==K.receiveShadow)&&(fe.receiveShadow=K.receiveShadow,Bt.setValue(C,"receiveShadow",K.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(Ft.envMap.value=$e,Ft.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&G.environment!==null&&(Ft.envMapIntensity.value=G.environmentIntensity),Wt&&(Bt.setValue(C,"toneMappingExposure",k.toneMappingExposure),fe.needsLights&&us(Ft,Et),je&&F.fog===!0&&Ze.refreshFogUniforms(Ft,je),Ze.refreshMaterialUniforms(Ft,F,S,T,c.state.transmissionRenderTarget[R.id]),ZA.upload(C,Gi(fe),Ft,I)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(ZA.upload(C,Gi(fe),Ft,I),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Bt.setValue(C,"center",K.center),Bt.setValue(C,"modelViewMatrix",K.modelViewMatrix),Bt.setValue(C,"normalMatrix",K.normalMatrix),Bt.setValue(C,"modelMatrix",K.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let An=F.uniformsGroups;for(let At=0,bt=An.length;At<bt;At++){let KA=An[At];E.update(KA,en),E.bind(KA,en)}}return en}function us(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function vo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return h},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(R,G,D){De.get(R.texture).__webglTexture=G,De.get(R.depthTexture).__webglTexture=D;let F=De.get(R);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=D===void 0,F.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){let D=De.get(R);D.__webglFramebuffer=G,D.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,D=0){q=R,h=G,_=D;let F=!0,K=null,je=!1,ye=!1;if(R){let $e=De.get(R);if($e.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(C.FRAMEBUFFER,null),F=!1;else if($e.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if($e.__hasExternalTextures)I.rebindTextures(R,De.get(R.texture).__webglTexture,De.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let te=R.depthTexture;if($e.__boundDepthTexture!==te){if(te!==null&&De.has(te)&&(R.width!==te.image.width||R.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let ve=R.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(ye=!0);let xe=De.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(xe[G])?K=xe[G][D]:K=xe[G],je=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?K=De.get(R).__webglMultisampledFramebuffer:Array.isArray(xe)?K=xe[D]:K=xe,U.copy(R.viewport),X.copy(R.scissor),V=R.scissorTest}else U.copy(me).multiplyScalar(S).floor(),X.copy(re).multiplyScalar(S).floor(),V=pe;if(Ce.bindFramebuffer(C.FRAMEBUFFER,K)&&F&&Ce.drawBuffers(R,K),Ce.viewport(U),Ce.scissor(X),Ce.setScissorTest(V),je){let $e=De.get(R.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+G,$e.__webglTexture,D)}else if(ye){let $e=De.get(R.texture),ve=G||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,$e.__webglTexture,D||0,ve)}g=-1},this.readRenderTargetPixels=function(R,G,D,F,K,je,ye){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=De.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ye!==void 0&&(Qe=Qe[ye]),Qe){Ce.bindFramebuffer(C.FRAMEBUFFER,Qe);try{let $e=R.texture,ve=$e.format,xe=$e.type;if(!at.textureFormatReadable(ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-F&&D>=0&&D<=R.height-K&&C.readPixels(G,D,F,K,lt.convert(ve),lt.convert(xe),je)}finally{let $e=q!==null?De.get(q).__webglFramebuffer:null;Ce.bindFramebuffer(C.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(R,G,D,F,K,je,ye){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=De.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ye!==void 0&&(Qe=Qe[ye]),Qe){let $e=R.texture,ve=$e.format,xe=$e.type;if(!at.textureFormatReadable(ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=R.width-F&&D>=0&&D<=R.height-K){Ce.bindFramebuffer(C.FRAMEBUFFER,Qe);let te=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,te),C.bufferData(C.PIXEL_PACK_BUFFER,je.byteLength,C.STREAM_READ),C.readPixels(G,D,F,K,lt.convert(ve),lt.convert(xe),0);let Ne=q!==null?De.get(q).__webglFramebuffer:null;Ce.bindFramebuffer(C.FRAMEBUFFER,Ne);let dt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await L6(C,dt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,te),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,je),C.deleteBuffer(te),C.deleteSync(dt),je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,G=null,D=0){R.isTexture!==!0&&(io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,R=arguments[1]);let F=Math.pow(2,-D),K=Math.floor(R.image.width*F),je=Math.floor(R.image.height*F),ye=G!==null?G.x:0,Qe=G!==null?G.y:0;I.setTexture2D(R,0),C.copyTexSubImage2D(C.TEXTURE_2D,D,0,0,ye,Qe,K,je),Ce.unbindTexture()},this.copyTextureToTexture=function(R,G,D=null,F=null,K=0){R.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,R=arguments[1],G=arguments[2],K=arguments[3]||0,D=null);let je,ye,Qe,$e,ve,xe,te,Ne,dt,ht=R.isCompressedTexture?R.mipmaps[K]:R.image;D!==null?(je=D.max.x-D.min.x,ye=D.max.y-D.min.y,Qe=D.isBox3?D.max.z-D.min.z:1,$e=D.min.x,ve=D.min.y,xe=D.isBox3?D.min.z:0):(je=ht.width,ye=ht.height,Qe=ht.depth||1,$e=0,ve=0,xe=0),F!==null?(te=F.x,Ne=F.y,dt=F.z):(te=0,Ne=0,dt=0);let Nt=lt.convert(G.format),yt=lt.convert(G.type),fe;G.isData3DTexture?(I.setTexture3D(G,0),fe=C.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),fe=C.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),fe=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,G.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,G.unpackAlignment);let Ye=C.getParameter(C.UNPACK_ROW_LENGTH),be=C.getParameter(C.UNPACK_IMAGE_HEIGHT),en=C.getParameter(C.UNPACK_SKIP_PIXELS),Vn=C.getParameter(C.UNPACK_SKIP_ROWS),Wt=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ht.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ht.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,$e),C.pixelStorei(C.UNPACK_SKIP_ROWS,ve),C.pixelStorei(C.UNPACK_SKIP_IMAGES,xe);let Et=R.isDataArrayTexture||R.isData3DTexture,Bt=G.isDataArrayTexture||G.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Ft=De.get(R),ri=De.get(G),An=De.get(Ft.__renderTarget),At=De.get(ri.__renderTarget);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,An.__webglFramebuffer),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let bt=0;bt<Qe;bt++)Et&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,De.get(R).__webglTexture,K,xe+bt),R.isDepthTexture?(Bt&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,De.get(G).__webglTexture,K,dt+bt),C.blitFramebuffer($e,ve,je,ye,te,Ne,je,ye,C.DEPTH_BUFFER_BIT,C.NEAREST)):Bt?C.copyTexSubImage3D(fe,K,te,Ne,dt+bt,$e,ve,je,ye):C.copyTexSubImage2D(fe,K,te,Ne,dt+bt,$e,ve,je,ye);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Bt?R.isDataTexture||R.isData3DTexture?C.texSubImage3D(fe,K,te,Ne,dt,je,ye,Qe,Nt,yt,ht.data):G.isCompressedArrayTexture?C.compressedTexSubImage3D(fe,K,te,Ne,dt,je,ye,Qe,Nt,ht.data):C.texSubImage3D(fe,K,te,Ne,dt,je,ye,Qe,Nt,yt,ht):R.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,K,te,Ne,je,ye,Nt,yt,ht.data):R.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,K,te,Ne,ht.width,ht.height,Nt,ht.data):C.texSubImage2D(C.TEXTURE_2D,K,te,Ne,je,ye,Nt,yt,ht);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ye),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,be),C.pixelStorei(C.UNPACK_SKIP_PIXELS,en),C.pixelStorei(C.UNPACK_SKIP_ROWS,Vn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Wt),K===0&&G.generateMipmaps&&C.generateMipmap(fe),Ce.unbindTexture()},this.copyTextureToTexture3D=function(R,G,D=null,F=null,K=0){return R.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),D=arguments[0]||null,F=arguments[1]||null,R=arguments[2],G=arguments[3],K=arguments[4]||0),io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,G,D,F,K)},this.initRenderTarget=function(R){De.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),Ce.unbindTexture()},this.resetState=function(){h=0,_=0,q=null,Ce.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}},Jf=class l{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new l(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ul=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qA=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ha,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,A=this.stride;i<A;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new v,Ml=class l{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,A){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),i=Ut(i,this.array),A=Ut(A,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=A,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let A=0;A<this.itemSize;A++)t.push(this.data.array[i+A])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new l(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let A=0;A<this.itemSize;A++)t.push(this.data.array[i+A])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},UA=class extends pn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lA,LA=new v,AA=new v,oA=new v,fA=new Me,zA=new Me,g5=new We,ff=new v,OA=new v,sf=new v,Vm=new Me,Ys=new Me,Xm=new Me,Il=class extends vt{constructor(e=new UA){if(super(),this.isSprite=!0,this.type="Sprite",lA===void 0){lA=new Kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qA(t,5);lA.setIndex([0,1,2,0,2,3]),lA.setAttribute("position",new Ml(n,3,0,!1)),lA.setAttribute("uv",new Ml(n,2,3,!1))}this.geometry=lA,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),AA.setFromMatrixScale(this.matrixWorld),g5.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),oA.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&AA.multiplyScalar(-oA.z);let n=this.material.rotation,i,A;n!==0&&(A=Math.cos(n),i=Math.sin(n));let o=this.center;af(ff.set(-.5,-.5,0),oA,o,AA,i,A),af(OA.set(.5,-.5,0),oA,o,AA,i,A),af(sf.set(.5,.5,0),oA,o,AA,i,A),Vm.set(0,0),Ys.set(1,0),Xm.set(1,1);let f=e.ray.intersectTriangle(ff,OA,sf,!1,LA);if(f===null&&(af(OA.set(-.5,.5,0),oA,o,AA,i,A),Ys.set(0,1),f=e.ray.intersectTriangle(ff,sf,OA,!1,LA),f===null))return;let s=e.ray.origin.distanceTo(LA);s<e.near||s>e.far||t.push({distance:s,point:LA.clone(),uv:el.getInterpolation(LA,ff,OA,sf,Vm,Ys,Xm,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function af(l,e,t,n,i,A){fA.subVectors(l,t).addScalar(.5).multiply(n),i!==void 0?(zA.x=A*fA.x-i*fA.y,zA.y=i*fA.x+A*fA.y):zA.copy(fA),l.copy(e),l.x+=zA.x,l.y+=zA.y,l.applyMatrix4(g5)}var xm=new v,Hm=new $t,Sm=new $t,Nj=new v,Cm=new We,rf=new v,Ds=new Un,Em=new We,Fs=new BA,Vf=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ec,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rf),this.boundingBox.expandByPoint(rf)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rf),this.boundingSphere.expandByPoint(rf)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(i),e.ray.intersectsSphere(Ds)!==!1&&(Em.copy(i).invert(),Fs.copy(e.ray).applyMatrix4(Em),!(this.boundingBox!==null&&Fs.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let A=1/e.manhattanLength();A!==1/0?e.multiplyScalar(A):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ec?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===k6?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Hm.fromBufferAttribute(i.attributes.skinIndex,e),Sm.fromBufferAttribute(i.attributes.skinWeight,e),xm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let A=0;A<4;A++){let o=Sm.getComponent(A);if(o!==0){let f=Hm.getComponent(A);Cm.multiplyMatrices(n.bones[f].matrixWorld,n.boneInverses[f]),t.addScaledVector(Nj.copy(xm).applyMatrix4(Cm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},jo=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xf=class extends rn{constructor(e=null,t=1,n=1,i,A,o,f,s,a=kn,r=kn,m,u){super(null,o,f,s,a,r,i,A,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Km=new We,Wj=new We,xf=class l{constructor(e=[],t=[]){this.uuid=li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let A=0,o=e.length;A<o;A++){let f=e[A]?e[A].matrixWorld:Wj;Km.multiplyMatrices(f,t[A]),Km.toArray(n,A*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new l(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xf(t,e,e,En,ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let A=e.bones[n],o=t[A];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",A),o=new jo),this.bones.push(o),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,A=t.length;i<A;i++){let o=t[i];e.bones.push(o.uuid);let f=n[i];e.boneInverses.push(f.toArray())}return e}},vi=class extends Mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sA=new We,Gm=new We,cf=[],Tm=new Gn,Yj=new We,PA=new ft,eo=new Un,Mn=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yj)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sA),Tm.copy(e.boundingBox).applyMatrix4(sA),this.boundingBox.union(Tm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sA),eo.copy(e.boundingSphere).applyMatrix4(sA),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,A=n.length+1,o=e*A+1;for(let f=0;f<n.length;f++)n[f]=i[o+f]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(PA.geometry=this.geometry,PA.material=this.material,PA.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1))for(let A=0;A<i;A++){this.getMatrixAt(A,sA),Gm.multiplyMatrices(n,sA),PA.matrixWorld=Gm,PA.raycast(e,cf);for(let o=0,f=cf.length;o<f;o++){let s=cf[o];s.instanceId=A,s.object=this,t.push(s)}cf.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xf(new Float32Array(i*this.count),i,this.count,Ur,ii));let A=this.morphTexture.source.data.data,o=0;for(let a=0;a<n.length;a++)o+=n[a];let f=this.geometry.morphTargetsRelative?1:1-o,s=i*e;A[s]=f,A.set(n,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Zo=class extends pn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hf=new v,Sf=new v,Nm=new We,to=new BA,mf=new Un,Ls=new v,Wm=new v,MA=class extends vt{constructor(e=new Kt,t=new Zo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,A=t.count;i<A;i++)Hf.fromBufferAttribute(t,i-1),Sf.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Hf.distanceTo(Sf);e.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,A=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mf.copy(n.boundingSphere),mf.applyMatrix4(i),mf.radius+=A,e.ray.intersectsSphere(mf)===!1)return;Nm.copy(i).invert(),to.copy(e.ray).applyMatrix4(Nm);let f=A/((this.scale.x+this.scale.y+this.scale.z)/3),s=f*f,a=this.isLineSegments?2:1,r=n.index,u=n.attributes.position;if(r!==null){let Z=Math.max(0,o.start),w=Math.min(r.count,o.start+o.count);for(let y=Z,j=w-1;y<j;y+=a){let c=r.getX(y),p=r.getX(y+1),$=uf(this,e,to,s,c,p);$&&t.push($)}if(this.isLineLoop){let y=r.getX(w-1),j=r.getX(Z),c=uf(this,e,to,s,y,j);c&&t.push(c)}}else{let Z=Math.max(0,o.start),w=Math.min(u.count,o.start+o.count);for(let y=Z,j=w-1;y<j;y+=a){let c=uf(this,e,to,s,y,y+1);c&&t.push(c)}if(this.isLineLoop){let y=uf(this,e,to,s,w-1,Z);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let A=0,o=i.length;A<o;A++){let f=i[A].name||String(A);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=A}}}}};function uf(l,e,t,n,i,A){let o=l.geometry.attributes.position;if(Hf.fromBufferAttribute(o,i),Sf.fromBufferAttribute(o,A),t.distanceSqToSegment(Hf,Sf,Ls,Wm)>n)return;Ls.applyMatrix4(l.matrixWorld);let s=e.ray.origin.distanceTo(Ls);if(!(s<e.near||s>e.far))return{distance:s,point:Wm.clone().applyMatrix4(l.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:l}}var Ym=new v,Dm=new v,Cf=class extends MA{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,A=t.count;i<A;i+=2)Ym.fromBufferAttribute(t,i),Dm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ym.distanceTo(Dm);e.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ef=class extends MA{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},yo=class extends pn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fm=new We,tr=new BA,wf=new Un,jf=new v,Kf=class extends vt{constructor(e=new Kt,t=new yo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,A=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wf.copy(n.boundingSphere),wf.applyMatrix4(i),wf.radius+=A,e.ray.intersectsSphere(wf)===!1)return;Fm.copy(i).invert(),tr.copy(e.ray).applyMatrix4(Fm);let f=A/((this.scale.x+this.scale.y+this.scale.z)/3),s=f*f,a=n.index,m=n.attributes.position;if(a!==null){let u=Math.max(0,o.start),Z=Math.min(a.count,o.start+o.count);for(let w=u,y=Z;w<y;w++){let j=a.getX(w);jf.fromBufferAttribute(m,j),Lm(jf,j,s,i,e,t,this)}}else{let u=Math.max(0,o.start),Z=Math.min(m.count,o.start+o.count);for(let w=u,y=Z;w<y;w++)jf.fromBufferAttribute(m,w),Lm(jf,w,s,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let A=0,o=i.length;A<o;A++){let f=i[A].name||String(A);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=A}}}}};function Lm(l,e,t,n,i,A,o){let f=tr.distanceSqToPoint(l);if(f<t){let s=new v;tr.closestPointToPoint(l,s),s.applyMatrix4(n);let a=i.ray.origin.distanceTo(s);if(a<i.near||a>i.far)return;A.push({distance:a,distanceToRay:Math.sqrt(f),point:s,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var cn=class extends rn{constructor(e,t,n,i,A,o,f,s,a){super(e,t,n,i,A,o,f,s,a),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),A=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),A+=n.distanceTo(i),t.push(A),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,A=n.length,o;t?o=t:o=e*n[A-1];let f=0,s=A-1,a;for(;f<=s;)if(i=Math.floor(f+(s-f)/2),a=n[i]-o,a<0)f=i+1;else if(a>0)s=i-1;else{s=i;break}if(i=s,n[i]===o)return i/(A-1);let r=n[i],u=n[i+1]-r,Z=(o-r)/u;return(i+Z)/(A-1)}getTangent(e,t){let i=e-1e-4,A=e+1e-4;i<0&&(i=0),A>1&&(A=1);let o=this.getPoint(i),f=this.getPoint(A),s=t||(o.isVector2?new Me:new v);return s.copy(f).sub(o).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new v,i=[],A=[],o=[],f=new v,s=new We;for(let Z=0;Z<=e;Z++){let w=Z/e;i[Z]=this.getTangentAt(w,new v)}A[0]=new v,o[0]=new v;let a=Number.MAX_VALUE,r=Math.abs(i[0].x),m=Math.abs(i[0].y),u=Math.abs(i[0].z);r<=a&&(a=r,n.set(1,0,0)),m<=a&&(a=m,n.set(0,1,0)),u<=a&&n.set(0,0,1),f.crossVectors(i[0],n).normalize(),A[0].crossVectors(i[0],f),o[0].crossVectors(i[0],A[0]);for(let Z=1;Z<=e;Z++){if(A[Z]=A[Z-1].clone(),o[Z]=o[Z-1].clone(),f.crossVectors(i[Z-1],i[Z]),f.length()>Number.EPSILON){f.normalize();let w=Math.acos(sn(i[Z-1].dot(i[Z]),-1,1));A[Z].applyMatrix4(s.makeRotationAxis(f,w))}o[Z].crossVectors(i[Z],A[Z])}if(t===!0){let Z=Math.acos(sn(A[0].dot(A[e]),-1,1));Z/=e,i[0].dot(f.crossVectors(A[0],A[e]))>0&&(Z=-Z);for(let w=1;w<=e;w++)A[w].applyMatrix4(s.makeRotationAxis(i[w],Z*w)),o[w].crossVectors(i[w],A[w])}return{tangents:i,normals:A,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gf=class extends Ai{constructor(e=0,t=0,n=1,i=1,A=0,o=Math.PI*2,f=!1,s=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=A,this.aEndAngle=o,this.aClockwise=f,this.aRotation=s}getPoint(e,t=new Me){let n=t,i=Math.PI*2,A=this.aEndAngle-this.aStartAngle,o=Math.abs(A)<Number.EPSILON;for(;A<0;)A+=i;for(;A>i;)A-=i;A<Number.EPSILON&&(o?A=0:A=i),this.aClockwise===!0&&!o&&(A===i?A=-i:A=A-i);let f=this.aStartAngle+e*A,s=this.aX+this.xRadius*Math.cos(f),a=this.aY+this.yRadius*Math.sin(f);if(this.aRotation!==0){let r=Math.cos(this.aRotation),m=Math.sin(this.aRotation),u=s-this.aX,Z=a-this.aY;s=u*r-Z*m+this.aX,a=u*m+Z*r+this.aY}return n.set(s,a)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nr=class extends Gf{constructor(e,t,n,i,A,o){super(e,t,n,n,i,A,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xr(){let l=0,e=0,t=0,n=0;function i(A,o,f,s){l=A,e=f,t=-3*A+3*o-2*f-s,n=2*A-2*o+f+s}return{initCatmullRom:function(A,o,f,s,a){i(o,f,a*(f-A),a*(s-o))},initNonuniformCatmullRom:function(A,o,f,s,a,r,m){let u=(o-A)/a-(f-A)/(a+r)+(f-o)/r,Z=(f-o)/r-(s-o)/(r+m)+(s-f)/m;u*=r,Z*=r,i(o,f,u,Z)},calc:function(A){let o=A*A,f=o*A;return l+e*A+t*o+n*f}}}var Zf=new v,zs=new xr,Os=new xr,Ps=new xr,ir=class extends Ai{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new v){let n=t,i=this.points,A=i.length,o=(A-(this.closed?0:1))*e,f=Math.floor(o),s=o-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/A)+1)*A:s===0&&f===A-1&&(f=A-2,s=1);let a,r;this.closed||f>0?a=i[(f-1)%A]:(Zf.subVectors(i[0],i[1]).add(i[0]),a=Zf);let m=i[f%A],u=i[(f+1)%A];if(this.closed||f+2<A?r=i[(f+2)%A]:(Zf.subVectors(i[A-1],i[A-2]).add(i[A-1]),r=Zf),this.curveType==="centripetal"||this.curveType==="chordal"){let Z=this.curveType==="chordal"?.5:.25,w=Math.pow(a.distanceToSquared(m),Z),y=Math.pow(m.distanceToSquared(u),Z),j=Math.pow(u.distanceToSquared(r),Z);y<1e-4&&(y=1),w<1e-4&&(w=y),j<1e-4&&(j=y),zs.initNonuniformCatmullRom(a.x,m.x,u.x,r.x,w,y,j),Os.initNonuniformCatmullRom(a.y,m.y,u.y,r.y,w,y,j),Ps.initNonuniformCatmullRom(a.z,m.z,u.z,r.z,w,y,j)}else this.curveType==="catmullrom"&&(zs.initCatmullRom(a.x,m.x,u.x,r.x,this.tension),Os.initCatmullRom(a.y,m.y,u.y,r.y,this.tension),Ps.initCatmullRom(a.z,m.z,u.z,r.z,this.tension));return n.set(zs.calc(s),Os.calc(s),Ps.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new v().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zm(l,e,t,n,i){let A=(n-e)*.5,o=(i-t)*.5,f=l*l,s=l*f;return(2*t-2*n+A+o)*s+(-3*t+3*n-2*A-o)*f+A*l+t}function Dj(l,e){let t=1-l;return t*t*e}function Fj(l,e){return 2*(1-l)*l*e}function Lj(l,e){return l*l*e}function ao(l,e,t,n){return Dj(l,e)+Fj(l,t)+Lj(l,n)}function zj(l,e){let t=1-l;return t*t*t*e}function Oj(l,e){let t=1-l;return 3*t*t*l*e}function Pj(l,e){return 3*(1-l)*l*l*e}function e8(l,e){return l*l*l*e}function ro(l,e,t,n,i){return zj(l,e)+Oj(l,t)+Pj(l,n)+e8(l,i)}var lr=class extends Ai{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){let n=t,i=this.v0,A=this.v1,o=this.v2,f=this.v3;return n.set(ro(e,i.x,A.x,o.x,f.x),ro(e,i.y,A.y,o.y,f.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ar=class extends Ai{constructor(e=new v,t=new v,n=new v,i=new v){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new v){let n=t,i=this.v0,A=this.v1,o=this.v2,f=this.v3;return n.set(ro(e,i.x,A.x,o.x,f.x),ro(e,i.y,A.y,o.y,f.y),ro(e,i.z,A.z,o.z,f.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},or=class extends Ai{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fr=class extends Ai{constructor(e=new v,t=new v){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new v){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new v){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sr=class extends Ai{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,i=this.v0,A=this.v1,o=this.v2;return n.set(ao(e,i.x,A.x,o.x),ao(e,i.y,A.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends Ai{constructor(e=new v,t=new v,n=new v){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new v){let n=t,i=this.v0,A=this.v1,o=this.v2;return n.set(ao(e,i.x,A.x,o.x),ao(e,i.y,A.y,o.y),ao(e,i.z,A.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ar=class extends Ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,i=this.points,A=(i.length-1)*e,o=Math.floor(A),f=A-o,s=i[o===0?o:o-1],a=i[o],r=i[o>i.length-2?i.length-1:o+1],m=i[o>i.length-3?i.length-1:o+2];return n.set(zm(f,s.x,a.x,r.x,m.x),zm(f,s.y,a.y,r.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},t8=Object.freeze({__proto__:null,ArcCurve:nr,CatmullRomCurve3:ir,CubicBezierCurve:lr,CubicBezierCurve3:Ar,EllipseCurve:Gf,LineCurve:or,LineCurve3:fr,QuadraticBezierCurve:sr,QuadraticBezierCurve3:Al,SplineCurve:ar});var Qi=class l extends Kt{constructor(e=1,t=1,n=1,i=32,A=1,o=!1,f=0,s=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:A,openEnded:o,thetaStart:f,thetaLength:s};let a=this;i=Math.floor(i),A=Math.floor(A);let r=[],m=[],u=[],Z=[],w=0,y=[],j=n/2,c=0;p(),o===!1&&(e>0&&$(!0),t>0&&$(!1)),this.setIndex(r),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(Z,2));function p(){let k=new v,b=new v,h=0,_=(t-e)/n;for(let q=0;q<=A;q++){let g=[],d=q/A,U=d*(t-e)+e;for(let X=0;X<=i;X++){let V=X/i,N=V*s+f,Q=Math.sin(N),H=Math.cos(N);b.x=U*Q,b.y=-d*n+j,b.z=U*H,m.push(b.x,b.y,b.z),k.set(Q,_,H).normalize(),u.push(k.x,k.y,k.z),Z.push(V,1-d),g.push(w++)}y.push(g)}for(let q=0;q<i;q++)for(let g=0;g<A;g++){let d=y[g][q],U=y[g+1][q],X=y[g+1][q+1],V=y[g][q+1];(e>0||g!==0)&&(r.push(d,U,V),h+=3),(t>0||g!==A-1)&&(r.push(U,X,V),h+=3)}a.addGroup(c,h,0),c+=h}function $(k){let b=w,h=new Me,_=new v,q=0,g=k===!0?e:t,d=k===!0?1:-1;for(let X=1;X<=i;X++)m.push(0,j*d,0),u.push(0,d,0),Z.push(.5,.5),w++;let U=w;for(let X=0;X<=i;X++){let N=X/i*s+f,Q=Math.cos(N),H=Math.sin(N);_.x=g*H,_.y=j*d,_.z=g*Q,m.push(_.x,_.y,_.z),u.push(0,d,0),h.x=Q*.5+.5,h.y=H*.5*d+.5,Z.push(h.x,h.y),w++}for(let X=0;X<i;X++){let V=b+X,N=U+X;k===!0?r.push(N,N+1,V):r.push(N+1,N,V),q+=3}a.addGroup(c,q,k===!0?1:2),c+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ol=class l extends Kt{constructor(e=1,t=32,n=16,i=0,A=Math.PI*2,o=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:A,thetaStart:o,thetaLength:f},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(o+f,Math.PI),a=0,r=[],m=new v,u=new v,Z=[],w=[],y=[],j=[];for(let c=0;c<=n;c++){let p=[],$=c/n,k=0;c===0&&o===0?k=.5/t:c===n&&s===Math.PI&&(k=-.5/t);for(let b=0;b<=t;b++){let h=b/t;m.x=-e*Math.cos(i+h*A)*Math.sin(o+$*f),m.y=e*Math.cos(o+$*f),m.z=e*Math.sin(i+h*A)*Math.sin(o+$*f),w.push(m.x,m.y,m.z),u.copy(m).normalize(),y.push(u.x,u.y,u.z),j.push(h+k,1-$),p.push(a++)}r.push(p)}for(let c=0;c<n;c++)for(let p=0;p<t;p++){let $=r[c][p+1],k=r[c][p],b=r[c+1][p],h=r[c+1][p+1];(c!==0||o>0)&&Z.push($,k,h),(c!==n-1||s<Math.PI)&&Z.push(k,b,h)}this.setIndex(Z),this.setAttribute("position",new Vt(w,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(j,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Tf=class l extends Kt{constructor(e=1,t=.4,n=12,i=48,A=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:A},n=Math.floor(n),i=Math.floor(i);let o=[],f=[],s=[],a=[],r=new v,m=new v,u=new v;for(let Z=0;Z<=n;Z++)for(let w=0;w<=i;w++){let y=w/i*A,j=Z/n*Math.PI*2;m.x=(e+t*Math.cos(j))*Math.cos(y),m.y=(e+t*Math.cos(j))*Math.sin(y),m.z=t*Math.sin(j),f.push(m.x,m.y,m.z),r.x=e*Math.cos(y),r.y=e*Math.sin(y),u.subVectors(m,r).normalize(),s.push(u.x,u.y,u.z),a.push(w/i),a.push(Z/n)}for(let Z=1;Z<=n;Z++)for(let w=1;w<=i;w++){let y=(i+1)*Z+w-1,j=(i+1)*(Z-1)+w-1,c=(i+1)*(Z-1)+w,p=(i+1)*Z+w;o.push(y,j,p),o.push(j,c,p)}this.setIndex(o),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(s,3)),this.setAttribute("uv",new Vt(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var IA=class l extends Kt{constructor(e=new Al(new v(-1,-1,0),new v(-1,1,0),new v(1,1,0)),t=64,n=1,i=8,A=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:A};let o=e.computeFrenetFrames(t,A);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let f=new v,s=new v,a=new Me,r=new v,m=[],u=[],Z=[],w=[];y(),this.setIndex(w),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(Z,2));function y(){for(let $=0;$<t;$++)j($);j(A===!1?t:0),p(),c()}function j($){r=e.getPointAt($/t,r);let k=o.normals[$],b=o.binormals[$];for(let h=0;h<=i;h++){let _=h/i*Math.PI*2,q=Math.sin(_),g=-Math.cos(_);s.x=g*k.x+q*b.x,s.y=g*k.y+q*b.y,s.z=g*k.z+q*b.z,s.normalize(),u.push(s.x,s.y,s.z),f.x=r.x+n*s.x,f.y=r.y+n*s.y,f.z=r.z+n*s.z,m.push(f.x,f.y,f.z)}}function c(){for(let $=1;$<=t;$++)for(let k=1;k<=i;k++){let b=(i+1)*($-1)+(k-1),h=(i+1)*$+(k-1),_=(i+1)*$+k,q=(i+1)*($-1)+k;w.push(b,h,q),w.push(h,_,q)}}function p(){for(let $=0;$<=t;$++)for(let k=0;k<=i;k++)a.x=$/t,a.y=k/i,Z.push(a.x,a.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new l(new t8[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Nn=class extends pn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pf,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends Nn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return sn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Qn=class extends pn{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pf,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Lf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wn=class extends pn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pf,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Lf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function yf(l,e,t){return!l||!t&&l.constructor===e?l:typeof e.BYTES_PER_ELEMENT=="number"?new e(l):Array.prototype.slice.call(l)}function n8(l){return ArrayBuffer.isView(l)&&!(l instanceof DataView)}function i8(l){function e(i,A){return l[i]-l[A]}let t=l.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Om(l,e,t){let n=l.length,i=new l.constructor(n);for(let A=0,o=0;o!==n;++A){let f=t[A]*e;for(let s=0;s!==e;++s)i[o++]=l[f+s]}return i}function d5(l,e,t,n){let i=1,A=l[0];for(;A!==void 0&&A[n]===void 0;)A=l[i++];if(A===void 0)return;let o=A[n];if(o!==void 0)if(Array.isArray(o))do o=A[n],o!==void 0&&(e.push(A.time),t.push.apply(t,o)),A=l[i++];while(A!==void 0);else if(o.toArray!==void 0)do o=A[n],o!==void 0&&(e.push(A.time),o.toArray(t,t.length)),A=l[i++];while(A!==void 0);else do o=A[n],o!==void 0&&(e.push(A.time),t.push(o)),A=l[i++];while(A!==void 0)}var fl=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],A=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let f=n+2;;){if(i===void 0){if(e<A)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===f)break;if(A=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=A)){let f=t[1];e<f&&(n=2,A=f);for(let s=n-2;;){if(A===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===s)break;if(i=A,A=t[--n-1],e>=A)break t}o=n,n=0;break n}break e}for(;n<o;){let f=n+o>>>1;e<t[f]?o=f:n=f+1}if(i=t[n],A=t[n-1],A===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,A,i)}return this.interpolate_(n,A,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,A=e*i;for(let o=0;o!==i;++o)t[o]=n[A+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rr=class extends fl{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rA,endingEnd:rA}}intervalChanged_(e,t,n){let i=this.parameterPositions,A=e-2,o=e+1,f=i[A],s=i[o];if(f===void 0)switch(this.getSettings_().endingStart){case cA:A=e,f=2*t-n;break;case df:A=i.length-2,f=t+i[A]-i[A+1];break;default:A=e,f=n}if(s===void 0)switch(this.getSettings_().endingEnd){case cA:o=e,s=2*n-t;break;case df:o=1,s=n+i[1]-i[0];break;default:o=e-1,s=t}let a=(n-t)*.5,r=this.valueSize;this._weightPrev=a/(t-f),this._weightNext=a/(s-n),this._offsetPrev=A*r,this._offsetNext=o*r}interpolate_(e,t,n,i){let A=this.resultBuffer,o=this.sampleValues,f=this.valueSize,s=e*f,a=s-f,r=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,Z=this._weightNext,w=(n-t)/(i-t),y=w*w,j=y*w,c=-u*j+2*u*y-u*w,p=(1+u)*j+(-1.5-2*u)*y+(-.5+u)*w+1,$=(-1-Z)*j+(1.5+Z)*y+.5*w,k=Z*j-Z*y;for(let b=0;b!==f;++b)A[b]=c*o[r+b]+p*o[a+b]+$*o[s+b]+k*o[m+b];return A}},Nf=class extends fl{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let A=this.resultBuffer,o=this.sampleValues,f=this.valueSize,s=e*f,a=s-f,r=(n-t)/(i-t),m=1-r;for(let u=0;u!==f;++u)A[u]=o[a+u]*m+o[s+u]*r;return A}},cr=class extends fl{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yf(t,this.TimeBufferType),this.values=yf(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yf(e.times,Array),values:yf(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gA:t=this.InterpolantFactoryMethodDiscrete;break;case dA:t=this.InterpolantFactoryMethodLinear;break;case $s:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gA;case this.InterpolantFactoryMethodLinear:return dA;case this.InterpolantFactoryMethodSmooth:return $s}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,A=0,o=i-1;for(;A!==i&&n[A]<e;)++A;for(;o!==-1&&n[o]>t;)--o;if(++o,A!==0||o!==i){A>=o&&(o=Math.max(o,1),A=o-1);let f=this.getValueSize();this.times=n.slice(A,o),this.values=this.values.slice(A*f,o*f)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,A=n.length;A===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let f=0;f!==A;f++){let s=n[f];if(typeof s=="number"&&isNaN(s)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,f,s),e=!1;break}if(o!==null&&o>s){console.error("THREE.KeyframeTrack: Out of order keys.",this,f,s,o),e=!1;break}o=s}if(i!==void 0&&n8(i))for(let f=0,s=i.length;f!==s;++f){let a=i[f];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,f,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===$s,A=e.length-1,o=1;for(let f=1;f<A;++f){let s=!1,a=e[f],r=e[f+1];if(a!==r&&(f!==1||a!==e[0]))if(i)s=!0;else{let m=f*n,u=m-n,Z=m+n;for(let w=0;w!==n;++w){let y=t[m+w];if(y!==t[u+w]||y!==t[Z+w]){s=!0;break}}}if(s){if(f!==o){e[o]=e[f];let m=f*n,u=o*n;for(let Z=0;Z!==n;++Z)t[u+Z]=t[m+Z]}++o}}if(A>0){e[o]=e[A];for(let f=A*n,s=o*n,a=0;a!==n;++a)t[s+a]=t[f+a];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=dA;var sl=class extends Yn{constructor(e,t,n){super(e,t,n)}};sl.prototype.ValueTypeName="bool";sl.prototype.ValueBufferType=Array;sl.prototype.DefaultInterpolation=gA;sl.prototype.InterpolantFactoryMethodLinear=void 0;sl.prototype.InterpolantFactoryMethodSmooth=void 0;var Wf=class extends Yn{};Wf.prototype.ValueTypeName="color";var Ji=class extends Yn{};Ji.prototype.ValueTypeName="number";var mr=class extends fl{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let A=this.resultBuffer,o=this.sampleValues,f=this.valueSize,s=(n-t)/(i-t),a=e*f;for(let r=a+f;a!==r;a+=4)vn.slerpFlat(A,0,o,a-f,o,a,s);return A}},Vi=class extends Yn{InterpolantFactoryMethodLinear(e){return new mr(this.times,this.values,this.getValueSize(),e)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Yn{constructor(e,t,n){super(e,t,n)}};al.prototype.ValueTypeName="string";al.prototype.ValueBufferType=Array;al.prototype.DefaultInterpolation=gA;al.prototype.InterpolantFactoryMethodLinear=void 0;al.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Yn{};Xi.prototype.ValueTypeName="vector";var vA=class{constructor(e="",t=-1,n=[],i=Qr){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=li(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,f=n.length;o!==f;++o)t.push(A8(n[o]).scale(i));let A=new this(e.name,e.duration,t,e.blendMode);return A.uuid=e.uuid,A}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let A=0,o=n.length;A!==o;++A)t.push(Yn.toJSON(n[A]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let A=t.length,o=[];for(let f=0;f<A;f++){let s=[],a=[];s.push((f+A-1)%A,f,(f+1)%A),a.push(0,1,0);let r=i8(s);s=Om(s,1,r),a=Om(a,1,r),!i&&s[0]===0&&(s.push(A),a.push(a[0])),o.push(new Ji(".morphTargetInfluences["+t[f].name+"]",s,a).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},A=/^([\w-]*?)([\d]+)$/;for(let f=0,s=e.length;f<s;f++){let a=e[f],r=a.name.match(A);if(r&&r.length>1){let m=r[1],u=i[m];u||(i[m]=u=[]),u.push(a)}}let o=[];for(let f in i)o.push(this.CreateFromMorphTargetSequence(f,i[f],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(m,u,Z,w,y){if(Z.length!==0){let j=[],c=[];d5(Z,j,c,w),j.length!==0&&y.push(new m(u,j,c))}},i=[],A=e.name||"default",o=e.fps||30,f=e.blendMode,s=e.length||-1,a=e.hierarchy||[];for(let m=0;m<a.length;m++){let u=a[m].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let Z={},w;for(w=0;w<u.length;w++)if(u[w].morphTargets)for(let y=0;y<u[w].morphTargets.length;y++)Z[u[w].morphTargets[y]]=-1;for(let y in Z){let j=[],c=[];for(let p=0;p!==u[w].morphTargets.length;++p){let $=u[w];j.push($.time),c.push($.morphTarget===y?1:0)}i.push(new Ji(".morphTargetInfluence["+y+"]",j,c))}s=Z.length*o}else{let Z=".bones["+t[m].name+"]";n(Xi,Z+".position",u,"pos",i),n(Vi,Z+".quaternion",u,"rot",i),n(Xi,Z+".scale",u,"scl",i)}}return i.length===0?null:new this(A,s,i,f)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let A=this.tracks[n];t=Math.max(t,A.times[A.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function l8(l){switch(l.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ji;case"vector":case"vector2":case"vector3":case"vector4":return Xi;case"color":return Wf;case"quaternion":return Vi;case"bool":case"boolean":return sl;case"string":return al}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+l)}function A8(l){if(l.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=l8(l.type);if(l.times===void 0){let t=[],n=[];d5(l.keys,t,n,"value"),l.times=t,l.values=n}return e.parse!==void 0?e.parse(l):new e(l.name,l.times,l.values,l.interpolation)}var tl={enabled:!1,files:{},add:function(l,e){this.enabled!==!1&&(this.files[l]=e)},get:function(l){if(this.enabled!==!1)return this.files[l]},remove:function(l){delete this.files[l]},clear:function(){this.files={}}},ur=class{constructor(e,t,n){let i=this,A=!1,o=0,f=0,s,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(r){f++,A===!1&&i.onStart!==void 0&&i.onStart(r,o,f),A=!0},this.itemEnd=function(r){o++,i.onProgress!==void 0&&i.onProgress(r,o,f),o===f&&(A=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(r){i.onError!==void 0&&i.onError(r)},this.resolveURL=function(r){return s?s(r):r},this.setURLModifier=function(r){return s=r,this},this.addHandler=function(r,m){return a.push(r,m),this},this.removeHandler=function(r){let m=a.indexOf(r);return m!==-1&&a.splice(m,2),this},this.getHandler=function(r){for(let m=0,u=a.length;m<u;m+=2){let Z=a[m],w=a[m+1];if(Z.global&&(Z.lastIndex=0),Z.test(r))return w}return null}}},o8=new ur,xi=class{constructor(e){this.manager=e!==void 0?e:o8,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,A){n.load(e,i,t,A)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var _i={},wr=class extends Error{constructor(e,t){super(e),this.response=t}},ko=class extends xi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let A=tl.get(e);if(A!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(A),this.manager.itemEnd(e)},0),A;if(_i[e]!==void 0){_i[e].push({onLoad:t,onProgress:n,onError:i});return}_i[e]=[],_i[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),f=this.mimeType,s=this.responseType;fetch(o).then(a=>{if(a.status===200||a.status===0){if(a.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||a.body===void 0||a.body.getReader===void 0)return a;let r=_i[e],m=a.body.getReader(),u=a.headers.get("X-File-Size")||a.headers.get("Content-Length"),Z=u?parseInt(u):0,w=Z!==0,y=0,j=new ReadableStream({start(c){p();function p(){m.read().then(({done:$,value:k})=>{if($)c.close();else{y+=k.byteLength;let b=new ProgressEvent("progress",{lengthComputable:w,loaded:y,total:Z});for(let h=0,_=r.length;h<_;h++){let q=r[h];q.onProgress&&q.onProgress(b)}c.enqueue(k),p()}},$=>{c.error($)})}}});return new Response(j)}else throw new wr(`fetch for "${a.url}" responded with ${a.status}: ${a.statusText}`,a)}).then(a=>{switch(s){case"arraybuffer":return a.arrayBuffer();case"blob":return a.blob();case"document":return a.text().then(r=>new DOMParser().parseFromString(r,f));case"json":return a.json();default:if(f===void 0)return a.text();{let m=/charset="?([^;"\s]*)"?/i.exec(f),u=m&&m[1]?m[1].toLowerCase():void 0,Z=new TextDecoder(u);return a.arrayBuffer().then(w=>Z.decode(w))}}}).then(a=>{tl.add(e,a);let r=_i[e];delete _i[e];for(let m=0,u=r.length;m<u;m++){let Z=r[m];Z.onLoad&&Z.onLoad(a)}}).catch(a=>{let r=_i[e];if(r===void 0)throw this.manager.itemError(e),a;delete _i[e];for(let m=0,u=r.length;m<u;m++){let Z=r[m];Z.onError&&Z.onError(a)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var jr=class extends xi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let A=this,o=tl.get(e);if(o!==void 0)return A.manager.itemStart(e),setTimeout(function(){t&&t(o),A.manager.itemEnd(e)},0),o;let f=wo("img");function s(){r(),tl.add(e,this),t&&t(this),A.manager.itemEnd(e)}function a(m){r(),i&&i(m),A.manager.itemError(e),A.manager.itemEnd(e)}function r(){f.removeEventListener("load",s,!1),f.removeEventListener("error",a,!1)}return f.addEventListener("load",s,!1),f.addEventListener("error",a,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(f.crossOrigin=this.crossOrigin),A.manager.itemStart(e),f.src=e,f}};var rl=class extends xi{constructor(e){super(e)}load(e,t,n,i){let A=new rn,o=new jr(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(f){A.image=f,A.needsUpdate=!0,t!==void 0&&t(A)},n,i),A}},QA=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},vl=class extends QA{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ea=new We,Pm=new v,e5=new v,po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ql,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Pm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pm),e5.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(e5),t.updateMatrixWorld(),ea.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ea),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ea)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zr=class extends po{constructor(){super(new xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=_A*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,A=e.distance||t.far;(n!==t.fov||i!==t.aspect||A!==t.far)&&(t.fov=n,t.aspect=i,t.far=A,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},JA=class extends QA{constructor(e,t,n=0,i=Math.PI/3,A=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=i,this.penumbra=A,this.decay=o,this.map=null,this.shadow=new Zr}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},t5=new We,no=new v,ta=new v,yr=class extends po{constructor(){super(new xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new v(1,0,0),new v(-1,0,0),new v(0,0,1),new v(0,0,-1),new v(0,1,0),new v(0,-1,0)],this._cubeUps=[new v(0,1,0),new v(0,1,0),new v(0,1,0),new v(0,1,0),new v(0,0,1),new v(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,A=e.distance||n.far;A!==n.far&&(n.far=A,n.updateProjectionMatrix()),no.setFromMatrixPosition(e.matrixWorld),n.position.copy(no),ta.copy(n.position),ta.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ta),n.updateMatrixWorld(),i.makeTranslation(-no.x,-no.y,-no.z),t5.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(t5)}},Hi=class extends QA{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yr}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},kr=class extends po{constructor(){super(new ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oi=class extends QA{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new kr}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var cl=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Yf=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let A=this,o=tl.get(e);if(o!==void 0){if(A.manager.itemStart(e),o.then){o.then(a=>{t&&t(a),A.manager.itemEnd(e)}).catch(a=>{i&&i(a)});return}return setTimeout(function(){t&&t(o),A.manager.itemEnd(e)},0),o}let f={};f.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",f.headers=this.requestHeader;let s=fetch(e,f).then(function(a){return a.blob()}).then(function(a){return createImageBitmap(a,Object.assign(A.options,{colorSpaceConversion:"none"}))}).then(function(a){return tl.add(e,a),t&&t(a),A.manager.itemEnd(e),a}).catch(function(a){i&&i(a),tl.remove(e),A.manager.itemError(e),A.manager.itemEnd(e)});tl.add(e,s),A.manager.itemStart(e)}};var pr=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,A,o;switch(t){case"quaternion":i=this._slerp,A=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,A=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,A=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=A,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,A=e*i+i,o=this.cumulativeWeight;if(o===0){for(let f=0;f!==i;++f)n[A+f]=n[f];o=t}else{o+=t;let f=t/o;this._mixBufferRegion(n,A,0,f,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,A=this.cumulativeWeight,o=this.cumulativeWeightAdditive,f=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,A<1){let s=t*this._origIndex;this._mixBufferRegion(n,i,s,1-A,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let s=t,a=t+t;s!==a;++s)if(n[s]!==n[s+t]){f.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let A=n,o=i;A!==o;++A)t[A]=t[i+A%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,A){if(i>=.5)for(let o=0;o!==A;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){vn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,A){let o=this._workIndex*A;vn.multiplyQuaternionsFlat(e,o,e,t,e,n),vn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,A){let o=1-i;for(let f=0;f!==A;++f){let s=t+f;e[s]=e[s]*o+e[n+f]*i}}_lerpAdditive(e,t,n,i,A){for(let o=0;o!==A;++o){let f=t+o;e[f]=e[f]+e[n+o]*i}}},Hr="\\[\\]\\.:\\/",f8=new RegExp("["+Hr+"]","g"),Sr="[^"+Hr+"]",s8="[^"+Hr.replace("\\.","")+"]",a8=/((?:WC+[\/:])*)/.source.replace("WC",Sr),r8=/(WCOD+)?/.source.replace("WCOD",s8),c8=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sr),m8=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sr),u8=new RegExp("^"+a8+r8+c8+m8+"$"),w8=["material","materials","bones","map"],$r=class{constructor(e,t,n){let i=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,A=n.length;i!==A;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class l{constructor(e,t,n){this.path=t,this.parsedPath=n||l.parseTrackName(t),this.node=l.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new l.Composite(e,t,n):new l(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f8,"")}static parseTrackName(e){let t=u8.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let A=n.nodeName.substring(i+1);w8.indexOf(A)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=A)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(A){for(let o=0;o<A.length;o++){let f=A[o];if(f.name===t||f.uuid===t)return f;let s=n(f.children);if(s)return s}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,A=n.length;i!==A;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,A=n.length;i!==A;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,A=n.length;i!==A;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,A=n.length;i!==A;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,A=t.propertyIndex;if(e||(e=l.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let r=0;r<e.length;r++)if(e[r].name===a){a=r;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(a!==void 0){if(e[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[a]}}let o=e[i];if(o===void 0){let a=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",e);return}let f=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?f=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(f=this.Versioning.MatrixWorldNeedsUpdate);let s=this.BindingType.Direct;if(A!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[A]!==void 0&&(A=e.morphTargetDictionary[A])}s=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=A}else o.fromArray!==void 0&&o.toArray!==void 0?(s=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(s=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[s],this.setValue=this.SetterByBindingTypeAndVersioning[s][f]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=$r;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hr=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let A=t.tracks,o=A.length,f=new Array(o),s={endingStart:rA,endingEnd:rA};for(let a=0;a!==o;++a){let r=A[a].createInterpolant(null);f[a]=r,r.settings=s}this._interpolantSettings=s,this._interpolants=f,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=$6,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,A=e._clip.duration,o=A/i,f=i/A;e.warp(1,o,t),this.warp(f,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,A=i.time,o=this.timeScale,f=this._timeScaleInterpolant;f===null&&(f=i._lendControlInterpolant(),this._timeScaleInterpolant=f);let s=f.parameterPositions,a=f.sampleValues;return s[0]=A,s[1]=A+n,a[0]=e/o,a[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let A=this._startTime;if(A!==null){let s=(e-A)*n;s<0||n===0?t=0:(this._startTime=null,t=n*s)}t*=this._updateTimeScale(e);let o=this._updateTime(t),f=this._updateWeight(e);if(f>0){let s=this._interpolants,a=this._propertyBindings;switch(this.blendMode){case g6:for(let r=0,m=s.length;r!==m;++r)s[r].evaluate(o),a[r].accumulateAdditive(f);break;case Qr:default:for(let r=0,m=s.length;r!==m;++r)s[r].evaluate(o),a[r].accumulate(i,f)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,A=this._loopCount,o=n===h6;if(e===0)return A===-1?i:o&&(A&1)===1?t-i:i;if(n===p6){A===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(A===-1&&(e>=0?(A=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let f=Math.floor(i/t);i-=t*f,A+=Math.abs(f);let s=this.repetitions-A;if(s<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(s===1){let a=e<0;this._setEndings(a,!a,o)}else this._setEndings(!1,!1,o);this._loopCount=A,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:f})}}else this.time=i;if(o&&(A&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=cA,i.endingEnd=cA):(e?i.endingStart=this.zeroSlopeAtStart?cA:rA:i.endingStart=df,t?i.endingEnd=this.zeroSlopeAtEnd?cA:rA:i.endingEnd=df)}_scheduleFading(e,t,n){let i=this._mixer,A=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let f=o.parameterPositions,s=o.sampleValues;return f[0]=A,s[0]=t,f[1]=A+e,s[1]=n,this}},j8=new Float32Array(1),Df=class extends Ii{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,A=i.length,o=e._propertyBindings,f=e._interpolants,s=n.uuid,a=this._bindingsByRootAndName,r=a[s];r===void 0&&(r={},a[s]=r);for(let m=0;m!==A;++m){let u=i[m],Z=u.name,w=r[Z];if(w!==void 0)++w.referenceCount,o[m]=w;else{if(w=o[m],w!==void 0){w._cacheIndex===null&&(++w.referenceCount,this._addInactiveBinding(w,s,Z));continue}let y=t&&t._propertyBindings[m].binding.parsedPath;w=new pr(Jt.create(n,Z,y),u.ValueTypeName,u.getValueSize()),++w.referenceCount,this._addInactiveBinding(w,s,Z),o[m]=w}f[m].resultBuffer=w.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,A=this._actionsByClip[i];this._bindAction(e,A&&A.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let A=t[n];A.useCount++===0&&(this._lendBinding(A),A.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let A=t[n];--A.useCount===0&&(A.restoreOriginalState(),this._takeBackBinding(A))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,A=this._actionsByClip,o=A[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,A[t]=o;else{let f=o.knownActions;e._byClipCacheIndex=f.length,f.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let A=e._clip.uuid,o=this._actionsByClip,f=o[A],s=f.knownActions,a=s[s.length-1],r=e._byClipCacheIndex;a._byClipCacheIndex=r,s[r]=a,s.pop(),e._byClipCacheIndex=null;let m=f.actionByRoot,u=(e._localRoot||this._root).uuid;delete m[u],s.length===0&&delete o[A],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let A=t[n];--A.referenceCount===0&&this._removeInactiveBinding(A)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,A=t[i];e._cacheIndex=i,t[i]=e,A._cacheIndex=n,t[n]=A}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,A=t[i];e._cacheIndex=i,t[i]=e,A._cacheIndex=n,t[n]=A}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,A=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=A.length,A.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,A=n.path,o=this._bindingsByRootAndName,f=o[i],s=t[t.length-1],a=e._cacheIndex;s._cacheIndex=a,t[a]=s,t.pop(),delete f[A],Object.keys(f).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,A=t[i];e._cacheIndex=i,t[i]=e,A._cacheIndex=n,t[n]=A}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,A=t[i];e._cacheIndex=i,t[i]=e,A._cacheIndex=n,t[n]=A}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Nf(new Float32Array(2),new Float32Array(2),1,j8),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,A=t[i];e.__cacheIndex=i,t[i]=e,A.__cacheIndex=n,t[n]=A}clipAction(e,t,n){let i=t||this._root,A=i.uuid,o=typeof e=="string"?vA.findByName(i,e):e,f=o!==null?o.uuid:e,s=this._actionsByClip[f],a=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Qr),s!==void 0){let m=s.actionByRoot[A];if(m!==void 0&&m.blendMode===n)return m;a=s.knownActions[0],o===null&&(o=a._clip)}if(o===null)return null;let r=new hr(this,o,t,n);return this._bindAction(r,a),this._addInactiveAction(r,f,A),r}existingAction(e,t){let n=t||this._root,i=n.uuid,A=typeof e=="string"?vA.findByName(n,e):e,o=A?A.uuid:e,f=this._actionsByClip[o];return f!==void 0&&f.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,A=Math.sign(e),o=this._accuIndex^=1;for(let a=0;a!==n;++a)t[a]._update(i,e,A,o);let f=this._bindings,s=this._nActiveBindings;for(let a=0;a!==s;++a)f[a].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,A=i[n];if(A!==void 0){let o=A.knownActions;for(let f=0,s=o.length;f!==s;++f){let a=o[f];this._deactivateAction(a);let r=a._cacheIndex,m=t[t.length-1];a._cacheIndex=null,a._byClipCacheIndex=null,m._cacheIndex=r,t[r]=m,t.pop(),this._removeInactiveBindingsForAction(a)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let f=n[o].actionByRoot,s=f[t];s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let i=this._bindingsByRootAndName,A=i[t];if(A!==void 0)for(let o in A){let f=A[o];f.restoreOriginalState(),this._removeInactiveBinding(f)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gr);function _5(l,e,t,n){let i=[],A=new Ht,o=(p,$)=>{let k=new Mn(A,p,$);return k.instanceMatrix.setUsage(VA),k.frustumCulled=!1,k.count=0,l.add(k),k},f=o(t,384),s=o(n,768),a=o(new Xt({uniforms:{map:{value:e},fogTint:{value:l.fog.color},density:{value:l.fog.density}},transparent:!0,depthWrite:!1,blending:Hn,vertexShader:`
     varying vec2 v;
     varying vec3 tint;
     uniform float density;
     uniform vec3 fogTint;
     void main(){
       v=uv;
       vec4 p=modelViewMatrix*instanceMatrix[3];
       p.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
       float a=density*p.z*1.12;
       tint=mix(fogTint,instanceColor,exp(-a*a));
       gl_Position=projectionMatrix*p;
     }`,fragmentShader:`
     uniform sampler2D map;varying vec2 v;varying vec3 tint;
     void main(){gl_FragColor=vec4(tint,.58*texture2D(map,v).a);}
   `}),1536),r=new We,m=new v,u=new Ue(16717357),Z=new Ue(13236735),w=(p,$,k,b,h)=>new We().makeRotationX(-Math.PI/2).scale(new v(b,h,1)).setPosition(p,$,k),y=w(0,.026,0,5.6,9),j=[w(-.83,.023,-6,5,8),w(.83,.023,-6,5,8)];for(let p=0;p<1536;p++)a.setColorAt(p,p%2?Z:u);function c(p,$,k,b,h,_){m.set($,k,b).applyMatrix4(p.matrixWorld),a.setMatrixAt(a.count++,r.makeScale(h,_,1).setPosition(m))}return{add(p,$){i.push({g:p,type:$})},update(){f.count=s.count=a.count=0;for(let{g:p,type:$}of i)if(p.visible){f.setMatrixAt(f.count++,r.multiplyMatrices(p.matrixWorld,y));for(let k=0;k<2;k++){s.setMatrixAt(s.count++,r.multiplyMatrices(p.matrixWorld,j[k]));let b=k?1:-1;c(p,b*.72,$?.73:.62,2.28,1.35,.66),c(p,b*.72,$?.66:.55,-2.29,1.52,.89)}}for(let p of[f,s,a])p.visible=p.count>0,p.visible&&(p.instanceMatrix.clearUpdateRanges(),p.instanceMatrix.addUpdateRange(0,p.count*16),p.instanceMatrix.needsUpdate=!0)}}}function B5(l,e,t){let n=new We,i=new ql,A=new Un(new v,2.15),o=[],f=[];function s(){for(let r of f)r.visible=!0;f.length=0}let a=new v;l.onBeforeRender=(r,m,u)=>{o.push(f.slice()),s(),a.setFromMatrixPosition(u.matrixWorld);for(let Z of t)if(Z.root.visible)for(let{mesh:w,normal:y,offset:j}of Z.faces)w.visible&&y.dot(a)<j-.001&&(w.visible=!1,f.push(w));i.setFromProjectionMatrix(n.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(let Z of e)Z.visible&&(A.center.copy(Z.position),A.center.y+=.94,i.intersectsSphere(A)||(f.push(Z),Z.visible=!1))},l.onAfterRender=()=>{s();for(let r of o.pop())r.visible=!1,f.push(r)}}function b5(l){let e=[];for(let[t]of l){if(!t.isGroup)continue;let n=[];for(let i of t.children){if(i.isInstancedMesh||!i.isMesh||i.geometry.type!=="PlaneGeometry"||i.material.side!==Kn||i.castShadow)continue;let A=new v(0,0,1).transformDirection(i.matrixWorld);n.push({mesh:i,normal:A,offset:A.dot(new v().setFromMatrixPosition(i.matrixWorld))})}n.length&&e.push({root:t,faces:n})}return e}var ho=class l extends ft{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new xt;let n=this,i=t.color!==void 0?new Ue(t.color):new Ue(8355711),A=t.textureWidth||512,o=t.textureHeight||512,f=t.clipBias||0,s=t.shader||l.ReflectorShader,a=t.multisample!==void 0?t.multisample:4,r=new ei,m=new v,u=new v,Z=new v,w=new We,y=new v(0,0,-1),j=new $t,c=new v,p=new v,$=new $t,k=new We,b=this.camera,h=new qn(A,o,{samples:a,type:Si}),_=new Xt({name:s.name!==void 0?s.name:"unspecified",uniforms:Vr.clone(s.uniforms),fragmentShader:s.fragmentShader,vertexShader:s.vertexShader});_.uniforms.tDiffuse.value=h.texture,_.uniforms.color.value=i,_.uniforms.textureMatrix.value=k,this.material=_,this.onBeforeRender=function(q,g,d){if(u.setFromMatrixPosition(n.matrixWorld),Z.setFromMatrixPosition(d.matrixWorld),w.extractRotation(n.matrixWorld),m.set(0,0,1),m.applyMatrix4(w),c.subVectors(u,Z),c.dot(m)>0)return;c.reflect(m).negate(),c.add(u),w.extractRotation(d.matrixWorld),y.set(0,0,-1),y.applyMatrix4(w),y.add(Z),p.subVectors(u,y),p.reflect(m).negate(),p.add(u),b.position.copy(c),b.up.set(0,1,0),b.up.applyMatrix4(w),b.up.reflect(m),b.lookAt(p),b.far=d.far,b.updateMatrixWorld(),b.projectionMatrix.copy(d.projectionMatrix),k.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),k.multiply(b.projectionMatrix),k.multiply(b.matrixWorldInverse),k.multiply(n.matrixWorld),r.setFromNormalAndCoplanarPoint(m,u),r.applyMatrix4(b.matrixWorldInverse),j.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let U=b.projectionMatrix;$.x=(Math.sign(j.x)+U.elements[8])/U.elements[0],$.y=(Math.sign(j.y)+U.elements[9])/U.elements[5],$.z=-1,$.w=(1+U.elements[10])/U.elements[14],j.multiplyScalar(2/j.dot($)),U.elements[2]=j.x,U.elements[6]=j.y,U.elements[10]=j.z+1-f,U.elements[14]=j.w,n.visible=!1;let X=q.getRenderTarget(),V=q.xr.enabled,N=q.shadowMap.autoUpdate;q.xr.enabled=!1,q.shadowMap.autoUpdate=!1,q.setRenderTarget(h),q.state.buffers.depth.setMask(!0),q.autoClear===!1&&q.clear(),q.render(g,b),q.xr.enabled=V,q.shadowMap.autoUpdate=N,q.setRenderTarget(X);let Q=d.viewport;Q!==void 0&&q.state.viewport(Q),n.visible=!0},this.getRenderTarget=function(){return h},this.dispose=function(){h.dispose(),n.material.dispose()}}};ho.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function R5(l,e,t){l.background=new Ue(329486),l.fog=new Jf(1319992,.016),l.add(new vl(3553144,1511737,.14)),ot.fog_vertex=ot.fog_vertex.replace("vFogDepth = - mvPosition.z;",`
 float altitude=dot(mvPosition.xyz,vec3(viewMatrix[1]))+cameraPosition.y;
 vFogDepth=-mvPosition.z*mix(1.12,.44,smoothstep(3.,86.,altitude));
 `);let n=new ft(new ol(395,32,16),new Xt({side:an,depthWrite:!1,vertexShader:`varying float elevation;void main(){
 elevation=position.y/395.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float elevation;void main(){
 vec3 haze=mix(vec3(.009,.028,.049),vec3(.022,.014,.047),smoothstep(.0,.34,elevation));
 gl_FragColor=vec4(mix(haze,vec3(.00152,.00212,.00439),smoothstep(.08,.74,elevation)),1.);}`}));n.renderOrder=100,l.add(n);let i=new oi(10008831,1.46);i.position.set(4,8,6),l.add(i);let A=[new Hi(16711765,68,16,2),new Hi(61695,79,16,2)];l.add(...A);let o=new JA(16755200,108,15,.72,.58,2);l.add(o,o.target),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.near=.35,o.shadow.bias=-28e-5,o.shadow.normalBias=.024,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=Ff;let f=-1;return{points:A,update:a=>{n.position.copy(e.position);let{x:r,z:m}=e.position,u=Math.round(r/40)*40,Z=Math.round(m/40)*40,w=Math.abs(r-u)<Math.abs(m-Z),y=Math.round(((w?m:r)-10)/20)*20+10,j=(w?r-u:m-Z)<0?-1:1;o.position.set(w?u+4*j:y,5.72,w?y:Z+4*j),o.target.position.copy(o.position),o.target.position.y=0,a-f>.095&&(t.shadowMap.needsUpdate=!0,f=a)}}}var q5=()=>new ho(new Ht(510,510),{textureWidth:768,textureHeight:512,multisample:0});var Ci={value:0},U5=`
 varying vec2 v; varying vec3 world; varying vec3 eye;
 void main(){
 v=uv;world=(modelMatrix*vec4(position,1.)).xyz;
 vec4 p=modelViewMatrix*vec4(position,1.);
 eye=normalize(-p.xyz)*mat3(modelViewMatrix);
 gl_Position=projectionMatrix*p;
 }`,go=`
 float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
`;function M5(l){return new Xt({uniforms:{poster:{value:l},time:Ci},vertexShader:U5,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Hn,fragmentShader:`uniform sampler2D poster;uniform float time;
 varying vec2 v;varying vec3 eye,world;
 ${go}
 void main(){
 float glitch=step(.965,hash(vec2(floor(time*9.),floor(v.y*19.))));
 vec2 offset=vec2(.00045+glitch*.002,0.);
 vec3 rgb=vec3(texture2D(poster,v+offset).r,texture2D(poster,v).g,texture2D(poster,v-offset).b);
 float edge=pow(1.-abs(normalize(eye).z),3.);
 float scan=.88+.12*sin(623.*v.y-time*6.);
 float fade=exp(-.00021*dot(world-cameraPosition,world-cameraPosition));
 gl_FragColor=vec4((rgb*2.5+edge*vec3(.07,.26,.35))*scan,fade*(.91-.22*glitch));
 }`})}function I5(l,e){return new Xt({vertexShader:U5,uniforms:{atlas:{value:l},cols:{value:e}},fragmentShader:`uniform sampler2D atlas;uniform float cols;varying vec2 v;varying vec3 eye,world;
 ${go}
 void main(){
 vec2 tiles=vec2(cols,8.),cell=fract(v*tiles);
 vec2 id=floor(v*tiles)+floor(world.xz*.01)*91.;
 float seed=hash(id);
 vec2 margin=min(cell,1.-cell);
 float pane=smoothstep(.055,.11,min(margin.x,margin.y))*(1.-smoothstep(.68,.82,cell.y));
 vec2 shift=clamp(eye.xy/max(abs(eye.z),.3),-1.,1.)*.069*pane;
 vec3 glass=texture2D(atlas,v-shift/tiles).rgb;
 vec3 room=mix(vec3(.22,.6,1.),vec3(1.,.55,.22),step(.58,hash(id+27.)));
 glass=glass*(.47+seed*.61)+room*pane*step(.73,seed)*(.07+.22*cell.y);
 float d=distance(world,cameraPosition);
 gl_FragColor=vec4(mix(glass,vec3(.009,.023,.055),1.-exp(-.00024*d*d)),1.);
 }`})}var Z8=go+`
 uniform float seconds;
 float rings(vec2 p){
 vec2 grid=p*2.1;vec2 id=floor(grid);
 float age=fract(seconds*1.52+hash(id));
 float r=length(fract(grid)-.5)-.46*age;
 return (1.-smoothstep(.001,.034,abs(r)))*(1.-age)*step(.63,hash(id+1.));
 }
 float puddleMask(vec2 p){
 vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
`;function v5(l){return Z8+l.replace("vec2 uv=vUv.xy",`
 slick=smoothstep(.24,.81,.53*slick+.59*puddleMask(road*.83));
 float roughness=mix(.82,.05,slick);
 float ring=rings(road)*slick*(1.-smoothstep(7.,24.,vUv.w));
 ripple+=vec2(.24,-.16)*ring;
 vec2 uv=vUv.xy`).replace("(.065-.045*slick)","(.002+.071*roughness)").replaceAll("vec2(0.,.003)","vec2(0.,.010*roughness)").replace("(.12+.55*slick)","(.16+.58*slick)*(.64+.7*pow(1.-clamp(cameraPosition.y/max(.1,vUv.w),.0,1.),5.))").replace("gl_FragColor=vec4(mix(lit","lit+=ring*vec3(.055,.106,.14);gl_FragColor=vec4(mix(lit").replace("vec3(.018,.037,.098)","vec3(.006,.016,.036)")}function ns(l,e){let t=new Nn({color:e,envMap:l,metalness:.88,roughness:.34,envMapIntensity:1.35});return t.onBeforeCompile=n=>{n.vertexShader=`varying vec3 part;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 part=position;`),n.fragmentShader=`varying vec3 part;
`+n.fragmentShader.replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 float scratch=fract(52.982*fract(dot(part,vec3(1.12,72.8,3.1))));
 roughnessFactor+=.21*smoothstep(.94,.99,scratch);
 `)},t}var Cr={transparent:!0,depthWrite:!1,toneMapped:!1,blending:Hn};function Q5(l,e){let t=new vt;function n(Z,w,y){let j=new Mn(Z,w,y.length);return y.forEach(([c,p,$,k=0],b)=>{t.position.set(c,p,$),t.rotation.y=k,t.updateMatrix(),j.setMatrixAt(b,t.matrix)}),j.computeBoundingSphere(),l.add(j),j}let i=new Xt({...Cr,side:an,vertexShader:`varying float weight;void main(){
 vec4 pos=modelViewMatrix*instanceMatrix*vec4(position,1.);
 if(pos.z< -49.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float fresnel=pow(1.-abs(dot(normalize(normalMatrix*normal),normalize(-pos.xyz))),2.);
 weight=(1.-fresnel)*pow(uv.y,2.)*(1.-smoothstep(12.,48.,-pos.z));
 gl_Position=projectionMatrix*pos;}`,fragmentShader:"varying float weight;void main(){gl_FragColor=vec4(1.,.62,.28,.061*weight);}"});n(new Qi(.12,1.92,5.47,10,1,!0),i,e);let A=[],o=[],f=[],s=[];for(let Z=-6;Z<=6;Z++)for(let w=-6;w<6;w++){let y=Z*40,j=w*40+17;A.push([y,8,j],[y,8.23,j+.31],[j,8,y,Math.PI/2]),o.push([y+5.94,.21,j],[j,.21,y-5.94])}let a=new Al(new v(-7.54,0,0),new v(0,-2.8,.3),new v(7.54,0,0));n(new IA(a,10,.035,3),new st({color:592147}),A),n(new $n(.8,.06,.78),new Nn({metalness:.88,roughness:.42,color:5071220}),o);for(let Z=0;Z<58;Z++){let w=Math.sin(2.4*Z)*314,y=Math.cos(2.4*Z)*314,j=83+37*Math.sin(Z*3.6);s.push([w,j,y]),f.push([w,j+89,y])}n(new Qi(1,14,178,6),new st({color:1120298,fog:!1}),s);let r=new st({toneMapped:!1,fog:!1});n(new ol(.68,6,4),r,f);function m(Z,w){let y=new Xt({...Cr,uniforms:{time:Ci},defines:w?{RAIN:1}:{},vertexShader:`varying vec2 v;varying float fade;uniform float time;
 ${go}
 void main(){
 vec3 p=instanceMatrix[3].xyz;v=uv;
 #ifdef RAIN
 p.y=mod(p.y-time*12.,22.)-11.;
 p.x=mod(p.x+time*1.8,42.)-21.;
 vec4 pos=modelViewMatrix*vec4(p,1.);
 pos.xy+=vec2(position.x*.012-position.y*.059,position.y*.39);
 fade=.36*smoothstep(.6,2.,-pos.z);
 #else
 if(distance(p,cameraPosition)>42.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float age=fract(time*.44+hash(p.xz+vec2(float(gl_InstanceID))));
 p.y+=age*2.;p.x+=age*.24*sin(time+p.z);
 vec4 pos=modelViewMatrix*vec4(p,1.);
 pos.xy+=position.xy*(.56+age*1.57);
 fade=.12*(1.-age)*(1.-smoothstep(10.,38.,-pos.z));
 #endif
 gl_Position=projectionMatrix*pos;}`,fragmentShader:`varying vec2 v;varying float fade;
 void main(){gl_FragColor=vec4(.44,.7,1.,fade*(1.-smoothstep(.0,.5,length(v-.5))));}`});return n(new Ht,y,Z)}m(o.flatMap(Z=>[Z,Z,Z,Z,Z]),!1);let u=m(Array.from({length:2100},()=>[Math.random()*42,Math.random()*22,Math.random()*42-21]),!0);return u.frustumCulled=!1,(Z,w)=>{Ci.value=w,u.position.copy(Z.position),r.color.setRGB(Math.sin(w*4.5)>.57?6:.35,.008,.018)}}function J5(l,e,t){let n=document.createElement("canvas"),i=5,A=Math.ceil(e.size/i);n.width=768*i,n.height=192*A;let o=n.getContext("2d"),f=new Map;e.forEach((u,Z)=>{let w=f.size;f.set(u,w),o.drawImage(Z.image,w%i*768,Math.floor(w/i)*192)});let s=new cn(n);s.colorSpace=pt,s.anisotropy=4;let a=new Xt({toneMapped:!1,uniforms:{atlas:{value:s},time:Ci},vertexShader:`attribute vec2 tile;varying vec2 v;varying float depth;
 void main(){v=(tile+clamp(uv,vec2(.002,.006),vec2(.998,.994)))/vec2(${i}.,${A}.);
 vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);depth=-p.z;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform sampler2D atlas;uniform float time;varying vec2 v;varying float depth;
 void main(){float pulse=3.95+.09*sin(time*31.+v.x*22.);
 if(v.x<.2&&sin(time*2.37)>.997)pulse*=.6;
 gl_FragColor=vec4(mix(vec3(.007,.018,.04),texture2D(atlas,v).rgb*pulse,exp(-.000256*depth*depth)),1.);}`}),r=new Xt({...Cr,uniforms:{map:{value:t}},vertexShader:`varying vec2 v;varying vec3 tint;
 void main(){
 v=uv;vec4 p=modelViewMatrix*instanceMatrix[3];
 p.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
 tint=instanceColor*.58*exp(-.000256*p.z*p.z);
 gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform sampler2D map;varying vec2 v;varying vec3 tint;
 void main(){gl_FragColor=vec4(tint,texture2D(map,v).a);}`}),m=new Ht;for(let u of l){let Z=u.children.filter(y=>f.has(y.material)),w=u.children.filter(y=>y instanceof Il);if(Z.length){let y=m.clone(),j=new Float32Array(Z.length*2),c=new Mn(y,a,Z.length);Z.forEach((p,$)=>{let k=p,b=f.get(k.material);j[2*$]=b%i,j[2*$+1]=A-1-Math.floor(b/i),k.scale.set(k.geometry.parameters.width,k.geometry.parameters.height,1),k.updateMatrix(),c.setMatrixAt($,k.matrix),u.remove(k),k.geometry.dispose()}),y.setAttribute("tile",new vi(j,2)),u.add(c)}if(w.length){let y=new Mn(m,r,w.length);w.forEach((j,c)=>{j.updateMatrix(),y.setMatrixAt(c,j.matrix),y.setColorAt(c,j.material.color),u.remove(j)}),u.add(y)}}}var y8=new ll(-1,1,1,-1,0,1),Er=class extends Kt{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},k8=new Er,is=class{constructor(e){this._mesh=new ft(k8,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,y8)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var V5="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";function _o(l=!1){let e=new qn(1,1,{samples:0,type:Si,depthBuffer:l});return l&&(e.depthTexture=new RA(1,1,Mi)),e}function X5(l){let e=_o(!0),t=[_o(),_o(),_o(),_o()],n=new Me,i=new Me,A=new Xt({vertexShader:V5,depthWrite:!1,depthTest:!1,uniforms:{src:{value:e.texture},first:{value:!0},stepUV:{value:i}},fragmentShader:`varying vec2 v;uniform sampler2D src;uniform vec2 stepUV;uniform bool first;
 vec3 tap(vec2 uv){
 vec3 c=texture2D(src,uv).rgb;
 float y=dot(c,vec3(.2126,.7152,.0722));
 return first?c*max(0.,y-1.)/max(y,.001):c;}
 void main(){
 vec2 a=stepUV,b=a*vec2(-1.,1.);
 gl_FragColor=vec4((tap(v+a)+tap(v-a)+tap(v+b)+tap(v-b))*.25,1.);
 }`}),o=new Xt({vertexShader:V5,depthWrite:!1,depthTest:!1,uniforms:{image:{value:e.texture},zmap:{value:e.depthTexture},time:Ci,glow:{value:t.map(a=>a.texture)},size:{value:n},nearFar:{value:new Me}},fragmentShader:`varying vec2 v; uniform sampler2D image,zmap,glow[4];uniform vec2 size,nearFar;uniform float time;
 float depthAt(vec2 p){float z=texture2D(zmap,p).x;return nearFar.x/(1.-z*(1.-nearFar.x/nearFar.y));}
 float occlusion(){
 float z=depthAt(v);if(z>46.)return 1.;
 vec2 delta=vec2(clamp(.16*size.y/z,2.,24.))/size;float ao=0.;
 for(int i=0;i<4;i++){
 float angle=float(i)*.785398;
 vec2 d=delta*vec2(cos(angle),sin(angle));
 vec2 gap=z-vec2(depthAt(v+d),depthAt(v-d));
 vec2 occ=smoothstep(vec2(.012),vec2(.16),gap)*(1.-smoothstep(vec2(.25),vec2(.72),gap));
 ao+=max(occ.x,occ.y)*smoothstep(.01,.18,gap.x+gap.y);
 }
 return 1.-.085*ao;}
 void main(){
 vec2 p=v-.5;float r=dot(p,p);
 vec2 offset=.0008*p*4.*r;
 vec3 c=vec3(texture2D(image,v+offset).r,texture2D(image,v).g,texture2D(image,v-offset).b);
 vec3 bloom=texture2D(glow[0],v).rgb*.11+texture2D(glow[1],v).rgb*.17+texture2D(glow[2],v).rgb*.28+texture2D(glow[3],v).rgb*.44;
 c=c*occlusion()+1.32*bloom;
 c*=1.-.65*smoothstep(.10,.7,r);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb+=.021*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))+time))-.5);
 }`}),f=new is(A);l.toneMapping=_r,l.toneMappingExposure=1.1;let s=l.extensions.has("EXT_color_buffer_float");return(a,r)=>{if(!s){l.render(a,r);return}l.getDrawingBufferSize(n),(e.width!==n.x||e.height!==n.y)&&(e.setSize(n.x,n.y),t.forEach((u,Z)=>u.setSize(Math.max(1,n.x>>Z+1),Math.max(1,n.y>>Z+1)))),l.setRenderTarget(e),l.render(a,r),l.autoClear=!1,f.material=A;let m=e;for(let u of t)A.uniforms.src.value=m.texture,A.uniforms.first.value=m===e,i.set(.89/m.width,.89/m.height),A.uniformsNeedUpdate=!0,l.setRenderTarget(u),f.render(l),m=u;o.uniforms.nearFar.value.set(r.near,r.far),f.material=o,l.setRenderTarget(null),f.render(l),l.autoClear=!0}}var Ql={volume:.3,sampleRate:44100,audioContext:new AudioContext,play:function(...l){return this.playSamples([this.buildSamples(...l)])},playSamples:function(l,e=1,t=1,n=0,i=!1){let A=l.length,o=l[0].length,f=this.audioContext.createBuffer(A,o,this.sampleRate),s=this.audioContext.createBufferSource();l.forEach((m,u)=>f.getChannelData(u).set(m)),s.buffer=f,s.playbackRate.value=t,s.loop=i;let a=this.audioContext.createGain();a.gain.value=this.volume*e,a.connect(this.audioContext.destination),s.gainNode=a;let r=new StereoPannerNode(this.audioContext,{pan:n});return s.connect(r).connect(a),s.start(),s},buildSamples:function(l=1,e=.05,t=220,n=0,i=0,A=.1,o=0,f=1,s=0,a=0,r=0,m=0,u=0,Z=0,w=0,y=0,j=0,c=1,p=0,$=0,k=0){let b=this.sampleRate,h=Math.PI*2,_=Math.abs,q=tt=>tt<0?-1:1,g=s*=500*h/b/b,d=t*=(1+e*2*Math.random()-e)*h/b,U=0,X=0,V=0,N=1,Q,H,T=0,S=0,z=0,ie,me=2,re=h*_(k)*2/b,pe=Math.cos(re),W=Math.sin(re)/2/me,O=1+W,ae=-2*pe/O,se=(1-W)/O,we=(1+q(k)*pe)/2/O,he=-(q(k)+pe)/O,Je=we,Pe=0,Ke=0,Te=0,C=0;for(n=n*b||9,p*=b,i*=b,A*=b,j*=b,a*=500*h/b**3,w*=h/b,r*=h/b,m*=b,u=u*b|0,Q=n+p+i+A+j|0,H=new Float32Array(Q>0?Q:0);S<Q;H[S++]=z*l)++V%(y*100|0)||(z=o?o>1?o>2?o>3?o>4?T/h%1<f/2?1:-1:Math.sin(T**3):Math.max(Math.min(Math.tan(T),1),-1):1-(2*T/h%2+2)%2:1-4*_(Math.round(T/h)-T/h):Math.sin(T),z=(u?1-$+$*Math.sin(h*S/u):1)*(o>4?z:q(z)*_(z)**f)*(S<n?S/n:S<n+p?1-(S-n)/p*(1-c):S<n+p+i?c:S<Q-j?(Q-S-j)/A*c:0),z=j?z/2+(j>S?0:(S<Q-j?1:(Q-S)/j)*H[S-j|0]/2/l):z,k&&(z=C=Je*Pe+he*(Pe=Ke)+we*(Ke=z)-se*Te-ae*(Te=C))),ie=(t+=s+=a)*Math.cos(w*U++),T+=ie+ie*Z*(S*S*h%2-1),N&&++N>m&&(t+=r,d+=r,N=0),u&&!(++X%u)&&(t=d,s=g,N||=1);return H},getNote:function(l=0,e=440){return e*2**(l/12)}};var ls=Qt.clamp,ml=l=>Math.round(l/40)*40,Gr=(l,e)=>Math.max(Math.abs(l),Math.abs(e))<245&&Math.min(Math.abs(l-ml(l)),Math.abs(e-ml(e)))<5.85;function x5(l,e){for(let t=1;t<14;t++){let n=t/14;if(!Gr(l.x+(e.x-l.x)*n,l.z+(e.z-l.z)*n))return!1}return!0}function p8(l,e){if(x5(l,e))return e;let t=ml(l.x),n=ml(l.z),i=ml(e.x),A=ml(e.z);return Math.hypot(l.x-t,l.z-n)>3.2?Math.abs(l.x-t)<Math.abs(l.z-n)?n=ls(Math.round((l.z+Math.sign(e.z-l.z)*19)/40)*40,-240,240):t=ls(Math.round((l.x+Math.sign(e.x-l.x)*19)/40)*40,-240,240):Math.abs(i-t)>Math.abs(A-n)?t+=40*Math.sign(i-t):n+=40*Math.sign(A-n),{x:t,z:n}}function H5(l,e,t){let n=[],i=0,A=0,o=0,f=0,s,a,r,m=0,u=1/0;for(let p=0;p<3;p++){let $=l(0,0,"#172333",1);$.userData.unit=!0,$.visible=!1;let k=[];e(0,1.36,.12,1.55,.12,.28,"#12152a",!1,$);for(let b of[-1,1]){let h=b<0?"#ff173c":"#178bff",_=e(.38*b,1.45,.12,.7,.13,.27,h,!0,$),q=new Yt;$.add(q),t(.38*b,1.57,.12,3.7,2,h,q),k.push({lamp:_,glow:q}),e(b*1.006,.64,0,.055,.36,1.69,"#c5d6f0",!1,$),e(b*1.045,.64,0,.01,.11,1.6,"#193262",!0,$)}n.push({g:$,lamps:k,v:0,active:!1})}function Z(p,$,k,b){let h=$.x,_=$.z;for(let q=0;q<12;q++){let g=k+q%4*Math.PI/2,d=18+b*8+5*Math.floor(q/4),U=$.x+Math.sin(g)*d,X=$.z+Math.cos(g)*d;if(Gr(U,X)){h=U,_=X;break}}p.g.position.set(h,0,_),p.g.rotation.y=Math.atan2(h-$.x,_-$.z),p.v=6,p.active=!0,p.g.visible=!0}function w(p,$,k,b){if(!(b<m)){m=b+1.05,A=0,i=Math.min(3,i+k);for(let h=0;h<i;h++)n[h].active||Z(n[h],p,$,h)}}function y(){i=o=A=f=m=0;for(let p of n)p.active=p.g.visible=!1;r&&(r.gain.value=0)}function j(p,$,k){p&&(!a&&i&&(s=p,a=p.createOscillator(),a.type="triangle",r=p.createGain(),r.gain.value=0,a.connect(r).connect(p.destination),a.start()),a&&(a.frequency.setTargetAtTime(745+239*Math.sin($*6.4),p.currentTime,.033),r.gain.setTargetAtTime(k&&i?.051*ls(1-u/58,0,1):0,p.currentTime,.06)))}function c(p,$,k,b,h){if(i){u=1e4,f=0;for(let[_,q]of n.entries()){if(!q.active)continue;let{g,lamps:d}=q,U=g.position,X=Math.hypot(p.x-U.x,p.z-U.z);u=Math.min(u,X),(X<38&&x5(U,p)||X<11)&&f++;let V=p8(U,p),N=Math.atan2(U.x-V.x,U.z-V.z),Q=N-g.rotation.y,H=ls(Math.atan2(Math.sin(Q),Math.cos(Q)),-3.1*b,3.1*b);g.rotation.y+=H;let T=Math.min(15+i*3+_,Math.max(0,(X-3.6-_)*1.62+Math.abs(k)*.58));X<4+_*.6&&(T=0),Math.cos(Q)<.52&&(T*=.22);for(let ie of n)if(ie.active&&ie!==q){let me=ie.g.position.x-U.x,re=ie.g.position.z-U.z;me*me+re*re<24&&me*Math.sin(g.rotation.y)+re*Math.cos(g.rotation.y)<0&&(T*=.14)}q.v=Qt.damp(q.v,T,T<q.v?9:1.85,b);let S=U.x-Math.sin(g.rotation.y)*q.v*b,z=U.z-Math.cos(g.rotation.y)*q.v*b;if(Gr(S,z))U.set(S,0,z);else{let ie=ml(U.x),me=ml(U.z);U.x=Qt.damp(U.x,ie,3,b),U.z=Qt.damp(U.z,me,3,b)}g.userData.roll?.(b,q.v,H*4);for(let[ie,me]of d.entries()){let re=Math.floor(h*7+_)%2===ie;me.lamp.visible=re,me.glow.visible=re}}if(A=f?0:A+b,o=u<6.6&&Math.abs(k)<2.5?o+b:Math.max(0,o-b*2),A>8)return y(),"escaped";if(o>4)return y(),"arrest"}}return{patrol:n,crime:w,update:c,reset:y,audio:j,get heat(){return i},get closest(){return u},status(){return i?"\u2605".repeat(i)+"   "+(o>.05?"DETAINING "+Math.round(o*25)+"%":A>.25?"SEARCH  "+Math.ceil(8-A)+"s":"PURSUIT  "+Math.round(u)+" m"):""}}}var Kr=new WeakMap;function Tr(l){if(Kr.has(l))return Kr.get(l);let e=l.attributes.position.array,t=[];for(let i=0;i<e.length;i+=3){let A=e[i],o=e[i+1],f=e[i+2];if(f<=1.19)continue;let s=Math.sin(27*A+3*o)*Math.cos(21*f),a=.0105*(f-1.19);t.push(i,a*s*.043,a*(.19+s*.095),-a*(.46+s*.08))}let n=new Float64Array(t);return Kr.set(l,n),n}function As(l){let e=l.userData.damage||0,t=l.userData.side||0,n=l.getObjectByName("paint");if(!n)return;let i=n.userData;if(i.applied===e&&i.side===t||!e&&!i.original)return;if(!i.original){let s=i.original=n.geometry,a=new Kt;a.setIndex(s.index);for(let[r,m]of Object.entries(s.attributes))a.setAttribute(r,r==="position"||r==="normal"?m.clone():m);n.geometry=a}let A=Tr(i.original),o=i.original.attributes.position.array,f=n.geometry.attributes.position;for(let s=0;s<A.length;s+=4){let a=A[s],r=e*(1-.39*Math.abs(o[a]-t));f.array[a]=o[a]+r*A[s+1],f.array[a+1]=o[a+1]+r*A[s+2],f.array[a+2]=o[a+2]+r*A[s+3]}f.needsUpdate=!0,!e&&i.original.attributes.normal?(n.geometry.attributes.normal.copyArray(i.original.attributes.normal.array),n.geometry.attributes.normal.needsUpdate=!0):n.geometry.computeVertexNormals(),n.geometry.computeBoundingSphere(),i.applied=e,i.side=t}var ji=1024,Ei=576,Jl=Math.PI;function os(l,e){let t=document.createElement("canvas");return t.width=l,t.height=e,t.getContext("2d")}function S5(l,e,t,n){let i=os(ji,Ei),A=os(32,40),o=new cn(i.canvas);o.colorSpace=pt,o.generateMipmaps=!1,o.minFilter=Lt;let f=new ft(new Ht(1,1),new st({map:o,transparent:!0,depthWrite:!1}));f.position.z=-2,e.add(f);let s=i.createLinearGradient(0,0,0,Ei);s.addColorStop(0,"#101b36d0"),s.addColorStop(.34,"#2266790c"),s.addColorStop(.75,"#19376026"),s.addColorStop(1,"#00000070"),i.fillStyle=s,i.fillRect(0,0,ji,Ei);let a=A.createRadialGradient(12,10,1,16,20,15);for(let[re,pe]of[[0,"#eeffffad"],[.21,"#acc8e225"],[.67,"#11182b82"],[.91,"#acdbffbd"],[1,"#ffffff00"]])a.addColorStop(re,pe);A.fillStyle=a,A.scale(1,1.16),A.beginPath(),A.arc(16,17,15,0,Jl*2),A.fill();let r=new cn(A.canvas);r.colorSpace=pt;let m=re=>new st({map:re,transparent:!0,depthWrite:!1,toneMapped:!1}),u=new Mn(new Ht,m(r),801);u.frustumCulled=!1,u.instanceMatrix.setUsage(VA),u.count=0,f.add(u);let Z=new We,w=os(864,64);w.scale(2,2),w.translate(6,16),w.lineCap="round";for(let[re,pe,W,O,ae]of[[0,256,0,9,"#080e18"],[0,246,-2,2,"#465165"],[76,421,0,7,"#090c15"],[78,419,-2,1,"#8693a8"],[193,282,0,10,"#191e29"]])w.strokeStyle=ae,w.lineWidth=O,w.beginPath(),w.moveTo(re,W),w.lineTo(pe,W),w.stroke();let y=new cn(w.canvas);y.colorSpace=pt;let j=[477,907].map(re=>{let pe=new Yt;f.add(pe),pe.position.set(re/ji-.5,.5-389/Ei,0),pe.scale.set(1/ji,1/Ei,1);let W=new ft(new Ht(432,32),m(y));return W.position.x=210,pe.add(W),W.renderOrder=4,W});f.renderOrder=1,u.renderOrder=2;let c=1,p=0,$=.85,k=0,b=0,h=0,_=[],q=[477,907];function g(re){for(let pe=0;pe<re;pe++){let W=2.4+Math.random()**3*7.8;_.push({x:Math.random()*ji,y:Math.random()*377,r:W,v:W*W*.39+Math.random()*1.8})}}g(695);let d=-1,U=!1;function X(re,pe,W,O,ae){let se=os(384,384);se.translate(192,192),se.translate(-pe,-W);let we=new ft(new Ht,m(new cn(se.canvas)));we.material.map.colorSpace=pt,we.renderOrder=3,we.visible=!1,f.add(we),we.position.set(pe/ji-.5,.5-W/Ei,0);let he=()=>(re=re*16807%2147483647,re/2147483647),Je=new Path2D,Pe=[];for(let Ke=0;Ke<11;Ke++){let Te=Ke*.571+he()*.25,C=O*(.3+he()*.88),Gt=pe,tt=W;Je.moveTo(Gt,tt);for(let at=1;at<=7;at++){let Ce=Te+(he()-.5)*.84;Gt+=Math.cos(Ce)*C/7,tt+=Math.sin(Ce)*C/7,Je.lineTo(Gt,tt),at===2&&(Pe.push([Gt,tt]),Ke&&he()>.4&&(Je.lineTo(...Pe[Ke-1]),Je.moveTo(Gt,tt))),he()<.31&&(Je.lineTo(Gt+Math.cos(Te+.67)*C*.23,tt+Math.sin(Te+.67)*C*.23),Je.moveTo(Gt,tt))}}return se.lineWidth=2,se.strokeStyle="#04112e83",se.stroke(Je),se.lineWidth=.9,se.strokeStyle="#e1ffffde",se.stroke(Je),{fracture:we,threshold:ae}}let V=[X(13,813,143,135,16),X(11,204,303,121,43),X(19,679,306,85,78)];function N(re,pe){$>0&&($-=re),(c&&$<=0||p>0)&&(p+=re*(c===2?1.34:1.04),p>=1&&(p=0,$=c===2?.05:Math.max(.19,1.67-pe*.045)));let W=Jl+.058+1.45*(1-Math.cos(p*2*Jl))*.5;g(Math.floor((135+pe*6)*re));let O=0;for(let ae of _){if(ae.y+=ae.v*re,ae.x+=pe*.033*re*(ae.x-512)/26,ae.y>388||ae.x<0||ae.x>ji)continue;let se=!1;if(p)for(let we of q){let he=ae.x-we,Je=ae.y-389,Pe=Math.hypot(he,Je);if(Pe>66&&Pe<423&&Math.abs(Math.atan2(-Je,-he)-W+Jl)<.205){se=!0;break}}se||O>800||(Z.makeScale(ae.r/ji,ae.r*1.21/Ei,1),Z.setPosition((ae.x+ae.r*.5)/ji-.5,.5-(ae.y+ae.r*.605)/Ei,0),u.setMatrixAt(O,Z),_[O++]=ae)}if(_.length=O,u.count=O,O&&(u.instanceMatrix.clearUpdateRanges(),u.instanceMatrix.addUpdateRange(0,O*16),u.instanceMatrix.needsUpdate=!0),d!==h){d=h;for(let{fracture:ae,threshold:se}of V){ae.visible=h>=se;let we=384*(se===16?(51+h*.84)/135:1);ae.scale.set(we/ji,we/Ei,1)}}for(let ae of j)ae.rotation.z=-W,ae.position.set(210*Math.cos(W),-210*Math.sin(W),0)}let Q=new xt(33,4.15,.18,85),H=new qn(400,98,{minFilter:Lt,magFilter:Lt}),T=n.clone();T.repeat.set(90,90);let S=new ft(new Ht(510,510),new st({map:T,color:5530498}));S.rotation.x=-Jl/2,S.visible=!1,l.add(S),S.updateMatrixWorld(!0);let z=new Yt;e.add(z);let ie=[];for(let[re,pe,W]of[[0,.245,.755],[-1,0,.32],[1,.68,1]]){let O=new Yt;z.add(O),ie.push({side:re,group:O});let ae=re?.274:.523,se=re?.151:.137,we=new Ht(ae,se),he=we.attributes.uv;for(let Te=0;Te<4;Te++)he.setX(Te,1-pe-he.getX(Te)*(W-pe));let Je=new ft(we,new st({map:H.texture,color:14872063})),Pe=new ft(new $n(ae+.034,se+.033,.035),new Qn({color:790813,shininess:42}));if(Pe.position.z=-.019,O.add(Pe,Je),re){let Te=new ft(new $n(.04,.13,.035),new Qn({color:2568514}));Te.position.set(re*.09,-.127,-.04),Te.rotation.z=.42*re,O.add(Te)}else{let Te=new ft(new $n(.044,.11,.06),new Qn({color:1185309}));Te.position.set(0,.11,-.03),O.add(Te)}let Ke=new ft(new $n(ae,.002,.002),new st({color:7833761}));Ke.position.set(0,-se/2,.001),O.add(Ke)}function me(re,pe,W,O,ae,se,we,he,Je){if(!U){for(let{fracture:Te}of V)re.initTexture(Te.material.map);U=!0}let Pe=2*Math.tan((pe.aspect<1.45?75:68)*Jl/360);f.scale.set(Pe*2*pe.aspect,Pe*2,1);for(let{side:Te,group:C}of ie)C.position.set(Te?Te*(Pe*pe.aspect*.5-.215):0,Te?-.104:Pe*.338,-1),Te&&(C.position.multiplyScalar(.73),C.scale.setScalar(.73)),C.rotation.y=-Te*.12;if(k+=se,h=he,(k>=(p?.034:.102)||d!==h)&&(N(k,Math.abs(ae)),k=0),we<b)return!1;b=we+(Je<.9?.18:.107),Q.position.copy(W),Q.position.y=1.34,Q.rotation.set(-.047,O+Jl,0,"YXZ"),Q.translateZ(-1.8);let Ke=re.getRenderTarget();return t.visible=!1,S.visible=!0,re.setRenderTarget(H),re.render(l,Q),re.setRenderTarget(Ke),t.visible=!0,S.visible=!1,!0}return{update:me,toggle(){return c=(c+1)%3,$=0,["OFF","AUTO","FAST"][c]}}}var Bo=(l,e,t)=>Math.max(e,Math.min(t,l)),$8=(l,e,t)=>l+Bo(e-l,-t,t);function C5(l,e,t){let n=0,i=-10,A=-10,o={x:0,z:0},f=[];for(let u of[...e,...l])u.sign=Math.sign(u.rate),u.limit=Math.abs(u.rate),u.v=u.rate,u.goal=u.rate,u.bias=u.offset=u.phase=0,u.flee=0;function s(u,Z,w){u==="horn"?A=w:(i=w,o={x:Z.x,z:Z.z}),n=0}function a(u,Z,w,y,j){if(!u||j<n)return;n=j+.1;let c=!!Z,p=j-A<1.45,$=j-i<2.6,k=c?-Math.sin(y)*w:0,b=c?-Math.cos(y)*w:0;f.length=0;for(let h of l){let _=h.axis?u.x:u.z,q=h.axis?u.z:u.x;if(Math.abs(h.u-_)>62||Math.abs(h.lane-q)>35){h.goal=h.rate,h.bias=0;continue}f.push(h);let g=(_-h.u)*h.sign,d=q-h.lane,U=(h.axis?k:b)*h.sign,X=g>0&&g<28,V=Math.abs(d-h.offset),N=V<(c?2.1:1.44),Q=p&&Math.abs(g)<26&&V<5,H=$&&Math.hypot((h.axis?o.x:o.z)-h.u,(h.axis?o.z:o.x)-h.lane)<26,T=h.limit,S=0;if(X&&N){let z=g-(c?5.4:3.3);T=Math.min(T,Math.max(0,z*.76+Math.max(0,U)*.7)),g<13&&Math.abs(U)<2&&(S=d>=0?-1.1:1.1)}if(Q||H){let z=Math.sign(h.lane-Math.round(h.lane/40)*40);S=d*z>.13?-z*2.22:z*2.22,Q&&g>0&&g<9&&V<2.12&&(T=0),T=Math.min(T,Q?2.4:4)}g<0&&g>-18&&c&&V<2.1&&U>h.limit+1&&(S=(d>0?-1:1)*2.12);for(let z of t){if(z===Z)continue;let ie=z.position,me=((h.axis?ie.x:ie.z)-h.u)*h.sign,re=(h.axis?ie.z:ie.x)-h.lane;me<18&&me>-5&&Math.abs(re)<2.1&&(S=re>=0?-2:2,T=Math.min(T,6))}h.bias=S,h.goal=T*h.sign}for(let h of f)for(let _ of f){if(h===_||h.lane!==_.lane||h.axis!==_.axis)continue;let q=(_.u-h.u)*h.sign;q>0&&q<19&&(h.goal=h.sign*Math.min(Math.abs(h.goal),Math.max(0,(q-5.5)*.8+Math.abs(_.v)*.65)))}for(let h of e){let _=(h.axis?h.u:h.lane+h.offset)-u.x,q=(h.axis?h.lane+h.offset:h.u)-u.z,g=_*_+q*q;if(g>32*32){h.goal=h.rate,h.bias=0,h.mode="Walk",h.face=h.axis?h.sign*Math.PI/2:h.sign>0?0:Math.PI;continue}let d=h.axis?_:q,U=h.axis?q:_,X=$&&Math.hypot(_+u.x-o.x,q+u.z-o.z)<23,V=Bo((k*_+b*q)/(w*w+.01),0,1.2),N=c&&Math.abs(w)>2&&Math.hypot(_-k*V,q-b*V)<3;(X||N||p&&g<135)&&(j>h.flee&&(h.dir=Math.sign(d)||h.sign),h.flee=j+(X?2.4:1.25));let Q=j<h.flee,H=g<3.6,T=g<11&&!Q&&!c&&!H;h.goal=Q?h.dir*4.45:T?0:h.rate;let S=Math.round(h.lane/40)*40;h.bias=H||Q?Bo(h.lane+(U>=0?1.24:-1.24),S+(h.lane>S?5.48:-7.08),S+(h.lane>S?7.08:-5.48))-h.lane:0,h.mode=Q?"Run":T?"Idle":"Walk",h.face=T?Math.atan2(-_,-q):h.axis?Math.sign(h.goal)*Math.PI/2:h.goal>0?0:Math.PI}}function r(u,Z,w){u.v=$8(u.v,u.goal,Z*(w?14:Math.abs(u.goal)<Math.abs(u.v)?12:3.5));let y=Bo((u.bias-u.offset)*3,-3,3);if(u.offset+=y*Z,u.u+=u.v*Z,u.u>242&&(u.u-=484),u.u<-242&&(u.u+=484),w){u.phase+=Z*(u.mode==="Run"?1.26:u.mode==="Idle"?.83:Math.max(.4,Math.abs(u.v)*.76));let j=(u.face??u.g.rotation.y)-u.g.rotation.y;u.g.rotation.y+=Bo(Math.atan2(Math.sin(j),Math.cos(j)),-Z*7,Z*7)}else u.g.rotation.y=(u.axis?-u.sign*Math.PI/2:u.sign>0?Math.PI:0)+(u.axis?-1:1)*u.sign*y*.046,u.g.userData.roll?.(Z,Math.abs(u.v),y*.14),u.g.userData.braking=Math.abs(u.v)<u.limit*.75||Math.abs(u.goal)<Math.abs(u.v)-1}function m(u,Z,w){let y=w?.userData.body;for(let j of f){let c=(j.axis?u:Z)-j.u,p=(j.axis?Z:u)-j.lane-j.offset;if(Math.abs(c)<(y?2.55:3.62)&&Math.abs(p)<(y?1.13:1.72))return j}return null}return{think:a,step:r,signal:s,contact:m}}var qZ=function(){var l="b9H79Tebbbe9nk9Geueu9Geub9Gbb9Gouuuuuueu9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiYKdilveoveovrrwrrDDoDbqqbelve9Weiiviebeoweuec;G:Qdkr:nlAo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9mW4W2be8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbd8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbiE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UblY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbv8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbo8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UbrE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbwa9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbDL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbqK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbkL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbxE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbsa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9Wbza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbHK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbOl79IV9RbADwebcekdLQq:X9MKdbk:xhdgud9:8Jjjjjbc;qw9Rgo8Kjjjjbdndnaembcbhrxekabcbyd;C:kjjbgwc:GeV86bbaoc;adfcbcjdz:vjjjb8AdnaiTmbaoc;adfadalzNjjjb8Akaoc;abfalfcbcbcjdal9RalcFe0Ez:vjjjb8Aaoc;abfaoc;adfalzNjjjb8AaocUf9cb83ibaoc8Wf9cb83ibaocyf9cb83ibaocaf9cb83ibaocKf9cb83ibaoczf9cb83ibao9cb83iwao9cb83ibcj;abal9Uc;WFbGcjdalca0EhDdnaicd6mbavcd9imbawTmbadcefhqaDci2gkal2hxaoc;alfclfhmaoc;qlfceVhPaoc;qofclVhsaoc;qofcKfhzaoc;qofczfhHcbhOincdhAcbhrdnavci6mbaz9cb83ibaH9cb83ibao9cb83i;yoao9cb83i;qoadaOfgrybbhCcbhXincbhQcbhLdninaralfhKarybbgYaC7aLVhLaQcP0meaKhraYhCaQcefgQaXfai6mbkkcbhCaoc;qofhQincwh8AcwhEdnaLaC93grcFeGg3cs0mbclhEa3ci0mba3cb9hcethEkdnarcw4cFeGg3cs0mbclh8Aa3ci0mba3cb9hceth8Aka8AaEfh3aQydbh5cwh8AcwhEdnarcz4cFeGg8Ecs0mbclhEa8Eci0mba8Ecb9hcethEka3a5fh3dnarcFFFFb0mbclh8AarcFFF8F0mbarcFFFr0ceth8AkaQa3aEfa8AfBdbaQclfhQaCcefgCcw9hmbkaKhraYhCaXczfgXai6mbkcbhrcehQashLinaQaraLydbaoc;qofarcdtfydb6EhraLclfhLaQcefgQcw9hmbkcihAkcbh3aoc;qlfcbcjdz:vjjjb8Aaoc;alfcwfcbBdbao9cb83i;alarclth8FadhaaDhhaqh5inaoc;qlfadcba3cufgrara30Eal2falzNjjjb8Aaiahaiah6EhgdnaDaia39Ra3aDfai6EgYcsfc9WGgraY9nmbaoc;qofaYfcbaraY9Rz:vjjjb8Akada3al2fh8Jcbh8Kina8Ka8FVcl4hXaoc;alfa8Kcdtfh8LaOh8Mcbh8Nina8NaOfhQdndndndndndna8KPldebidkaPa8Mc98GgLfhra5aLfh8Aaoc;qlfaQc98GgLfRbbhCcwhQinarRbbaQtaCVhCarcefhraQcwfgQca9hmbkaYTmla8Ncith8Ea8JaLfhEcbhKinaERbbhLcwhra8AhQinaQRbbartaLVhLaQcefhQarcwfgrca9hmbkaoc;qofaKfaLaC7aX93a8E486bba8Aalfh8AaEalfhEaLhCaKcefgKaY9hmbxlkkaYTmia8Mc9:Ghra8NcitcwGhEaoc;qlfaQceVfRbbcwtaoc;qlfaQc9:GfRbbVhLaoc;qofhQaghCinaQa5arfRbbcwtaaarfRbbVg8AaL9RgLcetaLcztcz91cs47cFFiGaE486bbaralfhraQcefhQa8AhLa3aCcufgC9hmbxikkaYTmda8JaQfhraoc;qlfaQfRbbhLaoc;qofhQaghCinaQarRbbg8AaL9RgLcetaLcKtcK91cr4786bbaQcefhQaralfhra8AhLa3aCcufgC9hmbxdkkaYTmeka8LydbhEcbhKaoc;qofhrincdhLcbhQinaLaraQfRbbcb9hfhLaQcefgQcz9hmbkclhCcbhQinaCaraQfRbbcd0fhCaQcefgQcz9hmbkcwh8AcbhQina8AaraQfRbbcP0fh8AaQcefgQcz9hmbkaLaCaLaC6EgQa8AaQa8A6EgQczaQcz6EaEfhEarczfhraKczfgKaY6mbka8LaEBdbka8Mcefh8Ma8Ncefg8Ncl9hmbka8Kcefg8KaA9hmbkaaaxfhaahakfhha5axfh5a3akfg3ai6mbkcbhrcehQamhLinaQaraLydbaoc;alfarcdtfydb6EhraLclfhLaQcefgChQaAaC9hmbkaoaOcd4fa8FcdVararcdSE86bbaOclfgOal6mbkkabaefh8Kabcefhralcd4gecbawEhqadcefhHaoc;abfceVhzcbhxdndninaiax9nmeaoc;qofcbcjdz:vjjjb8Aa8Kar9Raq6mdadaxal2gQfhkcbh8JaHaQfhsarcbaqz:vjjjbghaqfh5aDaiax9RaxaDfai6EgPcsfgrcl4cifcd4hAarc9WGg8LThmindndndndndndndndndndnawTmbaoa8Jcd4fRbbgLciGPlbedlbkaPTmdaka8Jfhraoc;abfa8JfRbbhLaoc;qofhQaPhCinaQarRbbg8AaL9RgLcetaLcKtcK91cr4786bbaQcefhQaralfhra8AhLaCcufgCmbxikkaPTmia8JcitcwGhEaoc;abfa8JceVfRbbcwtaoc;abfa8Jc9:GgrfRbbVhLakarfhraoc;qofhQaPhCinaQar8Vbbg8AaL9RgLcetaLcztcz91cs47cFFiGaE486bbaQcefhQaralfhra8AhLaCcufgCmbxdkkaza8Jc98GgEfhrasaEfh8Aaoc;abfaEfRbbhCcwhQinarRbbaQtaCVhCarcefhraQcwfgQca9hmbkaPTmbaLcl4hYa8JcitcKGh3akaEfhEcbhKinaERbbhLcwhra8AhQinaQRbbartaLVhLaQcefhQarcwfgrca9hmbkaoc;qofaKfaLaC7aY93a3486bba8Aalfh8AaEalfhEaLhCaKcefgKaP9hmbkkawmbcbhrxlka8LTmbcbhrdninaoc;qofarfgQcwf8PibaQ8Pib:e9qTmearczfgra8L9pmdxbkkdnavmbcehrxikcbhEaAhKaAhYinaoc;qofaEfgrcwf8Pibhyar8Pibh8PcdhLcbhQinaLaraQfRbbcb9hfhLaQcefgQcz9hmbkclhCcbhQinaCaraQfRbbcd0fhCaQcefgQcz9hmbkcwh8AcbhQina8AaraQfRbbcP0fh8AaQcefgQcz9hmbkaLaCaLaC6Egra8Aara8A6Egrczarcz6EaYfhYarcucbaya8P:e9cb9sEgQaraQ6EaKfhKaEczfgEa8L9pmdxbkkaha8Jcd4fgrarRbbcda8JcetcoGtV86bbxikdnaKaP6mbaYaP6mbaha8Jcd4fgrarRbbcia8JcetcoGtV86bba8Ka59RaP6mra5aoc;qofaPzNjjjbaPfh5xikaKaY9phrkaha8Jcd4fgQaQRbbara8JcetcoGtV86bbka8Ka59RaA6mla5cbaAz:vjjjbgOaAfhYdndna8Lmbamhrxekdna8KaY9RcK9pmbamhrxekarcdtc:q1jjbfcj1jjbawEg5ydxggcetc;:FFFeGh8Fcuh3cuagtcu7cFeGhacbh8Maoc;qofhLinaoc;qofa8MfhXczhEdndndnagPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEhExekcbhra8FhEinaEaaaLarfRbb9nfhEarcefgrcz9hmbkkcih8Ecbh8AinczhQdndndna5a8AcdtfydbgKPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEhQxekaKcetc;:FFFeGhQcuaKtcu7cFeGhCcbhrinaQaCaLarfRbb9nfhQarcefgrcz9hmbkkdndnaQaE6mbaKa39hmeaQaE9hmea5a8EcdtfydbcwSmeka8Ah8EaQhEka8Acefg8Aci9hmbkaOa8Mco4fgrarRbba8Ea8Mci4coGtV86bbdndndna5a8Ecdtfydbg3PDdbbbbbbbebkdncwa39Tg8ETmbcua3tcu7hQdndna3ceSmbcbh8NaLhXinaXhra8Eh8AcbhCinarRbbgEaQcFeGgKaEaK6EaCa3tVhCarcefhra8Acufg8AmbkaYaC86bbaXa8EfhXaYcefhYa8Na8Efg8Ncz6mbxdkkcbh8NaLhXinaXhra8Eh8AcbhCinarRbbgEaQcFeGgKaEaK6EaCcetVhCarcefhra8Acufg8AmbkaYaC:T9cFe:d9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:9ca188bbaXa8EfhXaYcefhYa8Na8Efg8Ncz6mbkkcbhrinaYaLarfRbbgC86bbaYaCaQcFeG9pfhYarcefgrcz9hmbxikkdna3ceSmbinaYcb86bbaYcefhYxbkkinaYcb86bbaYcefhYxbkkaYaX8Pbb83bbaYcwfaXcwf8Pbb83bbaYczfhYka8Mczfg8Ma8L9pgrmeaLczfhLa8KaY9RcK9pmbkkarTmlaYh5aYTmlka8Jcefg8Jal9hmbkaoc;abfakaPcufal2falzNjjjb8AaPaxfhxa5hra5mbkcbhrxdkdna8Kar9RaqalfgQcKcaawEgLaQaL0EgC9pmbcbhrxdkdnaQaL9pmbarcbaCaQ9RgQz:vjjjbaQfhrkaraoc;adfalzNjjjbalfhrdnawTmbaraoaezNjjjbaefhrkarab9Rhrxekcbhrkaoc;qwf8KjjjjbarkCbabaeadaialcdz:bjjjbk9reduaecd4gdaefgicaaica0Eabcj;abae9Uc;WFbGcjdaeca0Egifcufai9Uae2aiadfaicl4cifcd4f2fcefkmbcbabBd;C:kjjbk:Ese5u8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaici9UgocHfae0mbabcbyd;m:kjjbgrc;GeV86bbalc;abfcFecjez:vjjjb8AalcUfgw9cu83ibalc8WfgD9cu83ibalcyfgq9cu83ibalcafgk9cu83ibalcKfgx9cu83ibalczfgm9cu83ibal9cu83iwal9cu83ibabaefc9WfhPabcefgsaofhednaiTmbcmcsarcb9kgzEhHcbhOcbhAcbhCcbhXcbhQindnaeaP9nmbcbhvxikaQcufhvadaCcdtfgLydbhKaLcwfydbhYaLclfydbh8AcbhEdndndninalc;abfavcsGcitfgoydlh3dndndnaoydbgoaK9hmba3a8ASmekdnaoa8A9hmba3aY9hmbaEcefhExekaoaY9hmea3aK9hmeaEcdfhEkaEc870mdaXcufhvaLaEciGcx2goc;i1jjbfydbcdtfydbh3aLaoc;e1jjbfydbcdtfydbh8AaLaoc;a1jjbfydbcdtfydbhKcbhodnindnalavcsGcdtfydba39hmbaohYxdkcuhYavcufhvaocefgocz9hmbkkaOa3aOSgvaYce9iaYaH9oVgoGfhOdndndncbcsavEaYaoEgvcs9hmbarce9imba3a3aAa3cefaASgvEgAcefSmecmcsavEhvkasavaEcdtc;WeGV86bbavcs9hmea3aA9Rgvcetavc8F917hvinaeavcFb0crtavcFbGV86bbaecefheavcje6hoavcr4hvaoTmbka3hAxvkcPhvasaEcdtcPV86bba3hAkavTmiavaH9omicdhocehEaQhYxlkavcufhvaEclfgEc;ab9hmbkkdnaLceaYaOSceta8AaOSEcx2gvc;a1jjbfydbcdtfydbgKTaLavc;e1jjbfydbcdtfydbg8AceSGaLavc;i1jjbfydbcdtfydbg3cdSGaOcb9hGazGg5ce9hmbaw9cu83ibaD9cu83ibaq9cu83ibak9cu83ibax9cu83ibam9cu83ibal9cu83iwal9cu83ibcbhOkcbhEaXcufgvhodnindnalaocsGcdtfydba8A9hmbaEhYxdkcuhYaocufhoaEcefgEcz9hmbkkcbhodnindnalavcsGcdtfydba39hmbaohExdkcuhEavcufhvaocefgocz9hmbkkaOaKaOSg8EfhLdndnaYcm0mbaYcefhYxekcbcsa8AaLSgvEhYaLavfhLkdndnaEcm0mbaEcefhExekcbcsa3aLSgvEhEaLavfhLkc9:cua8EEh8FcbhvaEaYcltVgacFeGhodndndninavc:W1jjbfRbbaoSmeavcefgvcz9hmbxdkka5aKaO9havcm0VVmbasavc;WeV86bbxekasa8F86bbaeaa86bbaecefhekdna8EmbaKaA9Rgvcetavc8F917hvinaeavcFb0gocrtavcFbGV86bbavcr4hvaecefheaombkaKhAkdnaYcs9hmba8AaA9Rgvcetavc8F917hvinaeavcFb0gocrtavcFbGV86bbavcr4hvaecefheaombka8AhAkdnaEcs9hmba3aA9Rgvcetavc8F917hvinaeavcFb0gocrtavcFbGV86bbavcr4hvaecefheaombka3hAkalaXcdtfaKBdbaXcefcsGhvdndnaYPzbeeeeeeeeeeeeeebekalavcdtfa8ABdbaXcdfcsGhvkdndnaEPzbeeeeeeeeeeeeeebekalavcdtfa3BdbavcefcsGhvkcihoalc;abfaQcitfgEaKBdlaEa8ABdbaQcefcsGhYcdhEavhXaLhOxekcdhoalaXcdtfa3BdbcehEaXcefcsGhXaQhYkalc;abfaYcitfgva8ABdlava3Bdbalc;abfaQaEfcsGcitfgva3BdlavaKBdbascefhsaQaofcsGhQaCcifgCai6mbkkdnaeaP9nmbcbhvxekcbhvinaeavfavc:W1jjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meceadtae6mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd;m:kjjbk:Adewu8Jjjjjbcz9Rhlcbhvdnaicvfae0mbcbhvabcbRb;m:kjjbc;qeV86bbal9cb83iwabcefhoabaefc98fhrdnaiTmbcbhwcbhDindnaoar6mbcbskadaDcdtfydbgqalcwfawaqav9Rgvavc8F91gv7av9Rc507gwcdtfgkydb9Rgvc8E91c9:Gavcdt7awVhvinaoavcFb0gecrtavcFbGV86bbavcr4hvaocefhoaembkakaqBdbaqhvaDcefgDai9hmbkkdnaoar9nmbcbskaocbBbbaoab9RclfhvkavkBeeucbhddninadcefgdc8F0meceadtae6mbkkadcwfcFeGcr9Uab2cvfk:bvli99dui99ludnaeTmbcuadcetcuftcu7:Zhvdndncuaicuftcu7:ZgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhrdndnakJbbbb9GTmbaxhqxekJbbjZar:l:tgqaq:maxJbbbb9GEhqJbbjZax:l:tgxax:marJbbbb9GEhrkdndnalcxfIdbgxJbbj:;axJbbj:;9GEgkJbbjZakJbbjZ9FEavNJbbbZJbbb:;axJbbbb9GEMgx:lJbbb9p9DTmbax:Ohmxekcjjjj94hmkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEaoNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaifgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaDfgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkalczfhlaiclfhiaDcwfhDaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:ZgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;3viDue99eu8Jjjjjbcjd9Rgo8Kjjjjbadcd4hrdndndndnavcd9hmbadcl6meaohwarhDinawc:CuBdbawclfhwaDcufgDmbkaeTmiadcl6mdarcdthqalhkcbhxinaohwakhDarhminawawydbgPcbaDIdbgs:8cL4cFeGc:cufasJbbbb9BEgzaPaz9kEBdbaDclfhDawclfhwamcufgmmbkakaqfhkaxcefgxaeSmixbkkaeTmdxekaeTmekarcdthkavce9hhqadcl6hdcbhxindndndnaqmbadmdc:CuhDalhwarhminaDcbawIdbgs:8cL4cFeGc:cufasJbbbb9BEgPaDaP9kEhDawclfhwamcufgmmbxdkkc:CuhDdndnavPleddbdkadmdaohwalhmarhPinawcbamIdbgs:8cL4cFeGgzc;:bazc;:b0Ec:cufasJbbbb9BEBdbamclfhmawclfhwaPcufgPmbxdkkadmecbhwarhminaoawfcbalawfIdbgs:8cL4cFeGgPc8AaPc8A0Ec:cufasJbbbb9BEBdbawclfhwamcufgmmbkkadmbcbhwarhPinaDhmdnavceSmbaoawfydbhmkdndnalawfIdbgscjjj;8iamai9RcefgmcLt9R::NJbbbZJbbb:;asJbbbb9GEMgs:lJbbb9p9DTmbas:Ohzxekcjjjj94hzkabawfazcFFFrGamcKtVBdbawclfhwaPcufgPmbkkabakfhbalakfhlaxcefgxae9hmbkkaocjdf8Kjjjjbk;YqdXui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;Kbz:vjjjb8AcbhodnadTmbcbhoaiTmbdndnabaeSmbaehrxekavcuadcdtgwadcFFFFi0Ecbyd;u:kjjbHjjjjbbgrBd:SeavceBd:mdaraeawzNjjjb8Akavc:GefcwfcbBdbav9cb83i:Geavc:Gefaradaiavc:Sefz:ojjjbavyd:GehDadci9Ugqcbyd;u:kjjbHjjjjbbheavc:Sefavyd:mdgkcdtfaeBdbavakcefgwBd:mdaecbaqz:vjjjbhxavc:SefawcdtfcuaicdtaicFFFFi0Ecbyd;u:kjjbHjjjjbbgmBdbavakcdfgPBd:mdalc;ebfhsaDheamhwinawalIdbasaeydbgzcwazcw6EcdtfIdbMUdbaeclfheawclfhwaicufgimbkavc:SefaPcdtfcuaqcdtadcFFFF970Ecbyd;u:kjjbHjjjjbbgPBdbdnadci6mbarheaPhwaqhiinawamaeydbcdtfIdbamaeclfydbcdtfIdbMamaecwfydbcdtfIdbMUdbaecxfheawclfhwaicufgimbkkakcifhoalc;ebfhHavc;qbfhOavheavyd:KehAavyd:OehCcbhzcbhwcbhXcehQinaehLcihkarawci2gKcdtfgeydbhsaeclfydbhdabaXcx2fgicwfaecwfydbgYBdbaiclfadBdbaiasBdbaxawfce86bbaOaYBdwaOadBdlaOasBdbaPawcdtfcbBdbdnazTmbcihkaLhiinaOakcdtfaiydbgeBdbakaeaY9haeas9haead9hGGfhkaiclfhiazcufgzmbkkaXcefhXcbhzinaCaAarazaKfcdtfydbcdtgifydbcdtfgYheaDaifgdydbgshidnasTmbdninaeydbawSmeaeclfheaicufgiTmdxbkkaeaYascdtfc98fydbBdbadadydbcufBdbkazcefgzci9hmbkdndnakTmbcuhwJbbbbh8Acbhdavyd:KehYavyd:OehKindndnaDaOadcdtfydbcdtgzfydbgembadcefhdxekadcs0hiamazfgsIdbhEasalcbadcefgdaiEcdtfIdbaHaecwaecw6EcdtfIdbMg3Udba3aE:th3aecdthiaKaYazfydbcdtfheinaPaeydbgzcdtfgsa3asIdbMgEUdbaEa8Aa8AaE9DgsEh8AazawasEhwaeclfheaic98fgimbkkadak9hmbkawcu9hmekaQaq9pmdindnaxaQfRbbmbaQhwxdkaqaQcefgQ9hmbxikkakczakcz6EhzaOheaLhOawcu9hmbkkaocdtavc:Seffc98fhedninaoTmeaeydbcbyd;q:kjjbH:bjjjbbaec98fheaocufhoxbkkavc:qdf8Kjjjjbk;IlevucuaicdtgvaicFFFFi0Egocbyd;u:kjjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd;u:kjjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd;u:kjjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavz:vjjjb8Aadci9UhDdnadTmbabydbhoaehladhrinaoalydbcdtfgvavydbcefBdbalclfhlarcufgrmbkkdnaiTmbabydbhlabydlhrcbhvaihoinaravBdbarclfhralydbavfhvalclfhlaocufgombkkdnadci6mbabydlhrabydwhvcbhlinaecwfydbhoaeclfydbhdaraeydbcdtfgwawydbgwcefBdbavawcdtfalBdbaradcdtfgdadydbgdcefBdbavadcdtfalBdbaraocdtfgoaoydbgocefBdbavaocdtfalBdbaecxfheaDalcefgl9hmbkkdnaiTmbabydlheabydbhlinaeaeydbalydb9RBdbalclfhlaeclfheaicufgimbkkkQbabaeadaic;K1jjbz:njjjbkQbabaeadaic;m:jjjbz:njjjbk9DeeuabcFeaicdtz:vjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;:kivuo99lu8Jjjjjbcj;Hb9Rgl8Kjjjjbcbhvalc:m;Gbfcbc;Kbz:vjjjb8AalcuadcdtadcFFFFi0Egocbyd;u:kjjbHjjjjbbgrBd:m9GalceBd;S9Galcwfcbyd:8:kjjbBdbalcb8Pd:0:kjjb83ibalc;W;Gbfcwfcbyd;i:kjjbBdbalcb8Pd;a:kjjb83i;W9Gaicd4hwdndnadmbJFFuFhDJFFuuhqJFFuuhkJFFuFhxJFFuuhmJFFuFhPxekawcdthsaehzincbhiinalaifgHazaifIdbgDaHIdbgxaxaD9EEUdbalc;W;GbfaifgHaDaHIdbgxaxaD9DEUdbaiclfgicx9hmbkazasfhzavcefgvad9hmbkalIdwhqalId;49GhDalIdlhkalId;09GhxalIdbhmalId;W9GhPkdndnadTmbJbbbbJbbjZJbbbbaPam:tgPaPJbbbb9DEgPaxak:tgxaxaP9DEgxaDaq:tgDaDax9DEgD:vaDJbbbb9BEhDawcdthsarhHadhzindndnaDaeIdbam:tNJb;au9eNJbbbZMgx:lJbbb9p9DTmbax:Ohixekcjjjj94hikaicztaicwtcj;GiGVaicsGVc:p;G:dKGcH2c;d;H:WKGcv2c;j:KM;jbGhvdndnaDaeclfIdbak:tNJb;au9eNJbbbZMgx:lJbbb9p9DTmbax:Ohixekcjjjj94hikaicztaicwtcj;GiGVaicsGVc:p;G:dKGcH2c;d;H:WKGcq2cM;j:KMeGavVhvdndnaDaecwfIdbaq:tNJb;au9eNJbbbZMgx:lJbbb9p9DTmbax:Ohixekcjjjj94hikaHavaicztaicwtcj;GiGVaicsGVc:p;G:dKGcH2c;d;H:WKGcC2c:KM;j:KdGVBdbaeasfheaHclfhHazcufgzmbkalcbcj;Gbz:vjjjbhiarhHadheinaiaHydbgzcFrGcx2fgvavydbcefBdbaiazcq4cFrGcx2fgvavydlcefBdlaiazcC4cFrGcx2fgzazydwcefBdwaHclfhHaecufgembxdkkalcbcj;Gbz:vjjjb8AkcbhHcbhzcbhecbhvinalaHfgiydbhsaiazBdbaicwfgwydbhOawavBdbaiclfgiydbhwaiaeBdbasazfhzaOavfhvawaefheaHcxfgHcj;Gb9hmbkcbhHalaocbyd;u:kjjbHjjjjbbgiBd:q9GdnadTmbabhzinazaHBdbazclfhzadaHcefgH9hmbkabhHadhzinalaraHydbgecdtfydbcFrGcx2fgvavydbgvcefBdbaiavcdtfaeBdbaHclfhHazcufgzmbkaihHadhzinalaraHydbgecdtfydbcq4cFrGcx2fgvavydlgvcefBdlabavcdtfaeBdbaHclfhHazcufgzmbkabhHadhzinalaraHydbgecdtfydbcC4cFrGcx2fgvavydwgvcefBdwaiavcdtfaeBdbaHclfhHazcufgzmbkcbhHinabaiydbcdtfaHBdbaiclfhiadaHcefgH9hmbkkclhidninaic98Smealc:m;Gbfaifydbcbyd;q:kjjbH:bjjjbbaic98fhixbkkalcj;Hbf8Kjjjjbk9teiucbcbyd;y:kjjbgeabcifc98GfgbBd;y:kjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;y:kjjbgeabcrfc94GfgbBd;y:kjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd;y:kjjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd;y:kjjbfgdBd;y:kjjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akkk;Qddbcjwk;mdbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbbbbbbbbbbbbb4:h9w9N94:P:gW:j9O:ye9Pbbbbbbebbbdbbbebbbdbbbbbbbdbbbbbbbebbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:FFuuFFuuFFuuFFuFFFuFFFuFbc;mqkzebbbebbbdbbb9G:vbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(l),{}).then(function(Z){t=Z.instance,t.exports.__wasm_call_ctors(),t.exports.meshopt_encodeVertexVersion(0),t.exports.meshopt_encodeIndexVersion(1)});function i(Z){for(var w=new Uint8Array(Z.length),y=0;y<Z.length;++y){var j=Z.charCodeAt(y);w[y]=j>96?j-97:j>64?j-39:j+4}for(var c=0,y=0;y<Z.length;++y)w[c++]=w[y]<60?e[w[y]]:(w[y]-60)*64+w[++y];return w.buffer.slice(0,c)}function A(Z){if(!Z)throw new Error("Assertion failed")}function o(Z){return new Uint8Array(Z.buffer,Z.byteOffset,Z.byteLength)}function f(Z,w,y,j){var c=t.exports.sbrk,p=c(w.length*4),$=c(y*4),k=new Uint8Array(t.exports.memory.buffer),b=o(w);k.set(b,p),j&&j(p,p,w.length,y);var h=Z($,p,w.length,y);k=new Uint8Array(t.exports.memory.buffer);var _=new Uint32Array(y);new Uint8Array(_.buffer).set(k.subarray($,$+y*4)),b.set(k.subarray(p,p+w.length*4)),c(p-c(0));for(var q=0;q<w.length;++q)w[q]=_[w[q]];return[_,h]}function s(Z,w,y,j){var c=t.exports.sbrk,p=c(y*4),$=c(y*j),k=new Uint8Array(t.exports.memory.buffer);k.set(o(w),$),Z(p,$,y,j),k=new Uint8Array(t.exports.memory.buffer);var b=new Uint32Array(y);return new Uint8Array(b.buffer).set(k.subarray(p,p+y*4)),c(p-c(0)),b}function a(Z,w,y,j,c){var p=t.exports.sbrk,$=p(w),k=p(j*c),b=new Uint8Array(t.exports.memory.buffer);b.set(o(y),k);var h=Z($,w,k,j,c),_=new Uint8Array(h);return _.set(b.subarray($,$+h)),p($-p(0)),_}function r(Z){for(var w=0,y=0;y<Z.length;++y){var j=Z[y];w=w<j?j:w}return w}function m(Z,w){if(A(w==2||w==4),w==4)return new Uint32Array(Z.buffer,Z.byteOffset,Z.byteLength/4);var y=new Uint16Array(Z.buffer,Z.byteOffset,Z.byteLength/2);return new Uint32Array(y)}function u(Z,w,y,j,c,p,$){var k=t.exports.sbrk,b=k(y*j),h=k(y*p),_=new Uint8Array(t.exports.memory.buffer);_.set(o(w),h),Z(b,y,j,c,h,$);var q=new Uint8Array(y*j);return q.set(_.subarray(b,b+y*j)),k(b-k(0)),q}return{ready:n,supported:!0,reorderMesh:function(Z,w,y){var j=w?y?t.exports.meshopt_optimizeVertexCacheStrip:t.exports.meshopt_optimizeVertexCache:void 0;return f(t.exports.meshopt_optimizeVertexFetchRemap,Z,r(Z)+1,j)},reorderPoints:function(Z,w){return A(Z instanceof Float32Array),A(Z.length%w==0),A(w>=3),s(t.exports.meshopt_spatialSortRemap,Z,Z.length/w,w*4)},encodeVertexBuffer:function(Z,w,y){A(y>0&&y<=256),A(y%4==0);var j=t.exports.meshopt_encodeVertexBufferBound(w,y);return a(t.exports.meshopt_encodeVertexBuffer,j,Z,w,y)},encodeIndexBuffer:function(Z,w,y){A(y==2||y==4),A(w%3==0);var j=m(Z,y),c=t.exports.meshopt_encodeIndexBufferBound(w,r(j)+1);return a(t.exports.meshopt_encodeIndexBuffer,c,j,w,4)},encodeIndexSequence:function(Z,w,y){A(y==2||y==4);var j=m(Z,y),c=t.exports.meshopt_encodeIndexSequenceBound(w,r(j)+1);return a(t.exports.meshopt_encodeIndexSequence,c,j,w,4)},encodeGltfBuffer:function(Z,w,y,j){var c={ATTRIBUTES:this.encodeVertexBuffer,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return A(c[j]),c[j](Z,w,y)},encodeFilterOct:function(Z,w,y,j){return A(y==4||y==8),A(j>=1&&j<=16),u(t.exports.meshopt_encodeFilterOct,Z,w,y,j,16)},encodeFilterQuat:function(Z,w,y,j){return A(y==8),A(j>=4&&j<=16),u(t.exports.meshopt_encodeFilterQuat,Z,w,y,j,16)},encodeFilterExp:function(Z,w,y,j,c){A(y>0&&y%4==0),A(j>=1&&j<=24);var p={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return u(t.exports.meshopt_encodeFilterExp,Z,w,y,j,y,c?p[c]:1)}}}();var MZ=function(){var l="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:W:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:986qdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz1jjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz1jjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:jjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z1jjjb8AazazcjdfaAcufad2fadz1jjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;X9Mqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:SPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbdnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:oDllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgkpklbaiakpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?f(e):f(l),A,o=WebAssembly.instantiate(i,{}).then(function(c){A=c.instance,A.exports.__wasm_call_ctors()});function f(c){for(var p=new Uint8Array(c.length),$=0;$<c.length;++$){var k=c.charCodeAt($);p[$]=k>96?k-97:k>64?k-39:k+4}for(var b=0,$=0;$<c.length;++$)p[b++]=p[$]<60?n[p[$]]:(p[$]-60)*64+p[++$];return p.buffer.slice(0,b)}function s(c,p,$,k,b,h,_){var q=c.exports.sbrk,g=k+3&-4,d=q(g*b),U=q(h.length),X=new Uint8Array(c.exports.memory.buffer);X.set(h,U);var V=p(d,k,b,U,h.length);if(V==0&&_&&_(d,g,b),$.set(X.subarray(d,d+k*b)),q(d-q(0)),V!=0)throw new Error("Malformed buffer data: "+V)}var a={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},r={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},m=[],u=0;function Z(c){var p={object:new Worker(c),pending:0,requests:{}};return p.object.onmessage=function($){var k=$.data;p.pending-=k.count,p.requests[k.id][k.action](k.value),delete p.requests[k.id]},p}function w(c){for(var p="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+j.name+";"+s.toString()+j.toString(),$=new Blob([p],{type:"text/javascript"}),k=URL.createObjectURL($),b=m.length;b<c;++b)m[b]=Z(k);for(var b=c;b<m.length;++b)m[b].object.postMessage({});m.length=c,URL.revokeObjectURL(k)}function y(c,p,$,k,b){for(var h=m[0],_=1;_<m.length;++_)m[_].pending<h.pending&&(h=m[_]);return new Promise(function(q,g){var d=new Uint8Array($),U=++u;h.pending+=c,h.requests[U]={resolve:q,reject:g},h.object.postMessage({id:U,count:c,size:p,source:d,mode:k,filter:b},[d.buffer])})}function j(c){var p=c.data;if(!p.id)return self.close();self.ready.then(function($){try{var k=new Uint8Array(p.count*p.size);s($,$.exports[p.mode],k,p.count,p.size,p.source,$.exports[p.filter]),self.postMessage({id:p.id,count:p.count,action:"resolve",value:k},[k.buffer])}catch(b){self.postMessage({id:p.id,count:p.count,action:"reject",value:b})}})}return{ready:o,supported:!0,useWorkers:function(c){w(c)},decodeVertexBuffer:function(c,p,$,k,b){s(A,A.exports.meshopt_decodeVertexBuffer,c,p,$,k,A.exports[a[b]])},decodeIndexBuffer:function(c,p,$,k){s(A,A.exports.meshopt_decodeIndexBuffer,c,p,$,k)},decodeIndexSequence:function(c,p,$,k){s(A,A.exports.meshopt_decodeIndexSequence,c,p,$,k)},decodeGltfBuffer:function(c,p,$,k,b,h){s(A,A.exports[r[b]],c,p,$,k,A.exports[a[h]])},decodeGltfBufferAsync:function(c,p,$,k,b){return m.length>0?y(c,p,$,r[k],a[b]):o.then(function(){var h=new Uint8Array(c*p);return s(A,A.exports[r[k]],h,c,p,$,A.exports[a[b]]),h})}}}();var xA=function(){var l="b9H79Tebbbe9Hk9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gvuuuuue999Gquuuuuuu99uueu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9GiuuueuizsdilvoirwDbqqbeqlve9Weiiviebeoweuec:G:Pdkr:Tewo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bl8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bvQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7boX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2Wbra9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbwl79IV9RbDDwebcekdmxq:x:yesdbk:Z9VvKue99euY99Ou8Jjjjjbc;W;qb9Rgs8Kjjjjbcbhzascxfcbc;Kbz:ljjjb8AdnabaeSmbabaeadcdtz:kjjjb8AkdnamcdGTmbalcrfci4gHcbyd:m:jjjbHjjjjbbheascxfasyd2gOcdtfaeBdbasaOcefBd2aecbaHz:ljjjbhAcbhlcbhednadTmbcbhlabheadhHinaAaeydbgOci4fgCaCRbbgCceaOcrGgOtV86bbaCcu7aO4ceGalfhlaeclfheaHcufgHmbkcualcdtalcFFFFi0Ehekaecbyd:m:jjjbHjjjjbbhzascxfasyd2gecdtfazBdbasaecefBd2alcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd:m:jjjbHjjjjbbhHascxfasyd2gCcdtfaHBdbasaCcefBd2aHcFeaOz:ljjjbhQdnadTmbaecufhLcbhKindndnaQabaXcdtfgYydbgCc:v;t;h;Ev2aLGgOcdtfgAydbgHcuSmbceheinazaHcdtfydbaCSmdaOaefhHaecefheaQaHaLGgOcdtfgAydbgHcu9hmbkkazaKcdtfaCBdbaAaKBdbaKhHaKcefhKkaYaHBdbaXcefgXad9hmbkkaQcbyd1:jjjbH:bjjjbbasasyd2cufBd2kcualcefgecdtaecFFFFi0Ecbyd:m:jjjbHjjjjbbh8Aascxfasyd2gecdtfa8ABdbasa8ABdlasaecefBd2cuadcitadcFFFFe0Ecbyd:m:jjjbHjjjjbbhEascxfasyd2gecdtfaEBdbasaEBdwasaecefBd2asclfabadalcbz:cjjjbcualcdtg3alcFFFFi0Eg5cbyd:m:jjjbHjjjjbbhLascxfasyd2gecdtfaLBdbasaecefBd2a5cbyd:m:jjjbHjjjjbbh8Eascxfasyd2gecdtfa8EBdbasaecefBd2alcd4alfhOcehHinaHgecethHaeaO6mbkcbhYcuaecdtgOaecFFFFi0Ecbyd:m:jjjbHjjjjbbhHascxfasyd2gCcdtfaHBdbasaCcefBd2aHcFeaOz:ljjjbhQdnalTmbavcd4hCaecufhKinaYhednazTmbazaYcdtfydbhekaiaeaC2cdtfgeydlgHcH4aH7c:F:b:DD2aeydbgHcH4aH7c;D;O:B8J27aeydwgecH4ae7c:3F;N8N27aKGhHaYcdth8FdndndnazTmbaQaHcdtfgAydbgecuSmeaiaza8FfydbaC2cdtfhXcehOinaiazaecdtfydbaC2cdtfaXcxz:ojjjbTmiaHaOfheaOcefhOaQaeaKGgHcdtfgAydbgecu9hmbxdkkaQaHcdtfgAydbgecuSmbaiaYaC2cdtfhXcehOinaiaeaC2cdtfaXcxz:ojjjbTmdaHaOfheaOcefhOaQaeaKGgHcdtfgAydbgecu9hmbkkaAaYBdbaYhekaLa8FfaeBdbaYcefgYal9hmbkcbhea8EhHinaHaeBdbaHclfhHalaecefge9hmbkcbheaLhHa8EhOindnaeaHydbgCSmbaOa8EaCcdtfgCydbBdbaCaeBdbkaHclfhHaOclfhOalaecefge9hmbkkcbhaaQcbyd1:jjjbH:bjjjbbasasyd2cufBd2alcbyd:m:jjjbHjjjjbbhKascxfasyd2gecdtfaKBdbasaecefBd2a5cbyd:m:jjjbHjjjjbbheascxfasyd2gHcdtfaeBdbasaHcefBd2a5cbyd:m:jjjbHjjjjbbhHascxfasyd2gOcdtfaHBdbasaOcefBd2aecFea3z:ljjjbhhaHcFea3z:ljjjbhgdnalTmbaEcwfh8Jindna8AaagOcefgacdtfydbgCa8AaOcdtgefydbgHSmbaCaH9Rh8FaEaHcitfh3agaefh8KahaefhYcbhAindndna3aAcitfydbgQaO9hmbaYaOBdba8KaOBdbxekdna8AaQcdtg8LfgeclfydbgHaeydbgeSmbaEaecitgCfydbaOSmeaHae9Rh8Maecu7aHfhXa8JaCfhHcbheinaXaeSmeaecefheaHydbhCaHcwfhHaCaO9hmbkaea8M6mekaga8LfgeaOaQaeydbcuSEBdbaYaQaOaYydbcuSEBdbkaAcefgAa8F9hmbkkaaal9hmbkaLhHa8EhOaghCahhAcbheindndnaeaHydbgQ9hmbdnaeaOydbgQ9hmbaAydbhQdnaCydbgXcu9hmbaQcu9hmbaKaefcb86bbxikaKaefhYdnaeaXSmbaeaQSmbaYce86bbxikaYcl86bbxdkdnaea8EaQcdtgXfydb9hmbdnaCydbgYcuSmbaeaYSmbaAydbg8FcuSmbaea8FSmbagaXfydbg3cuSmba3aQSmbahaXfydbgXcuSmbaXaQSmbdnaLaYcdtfydbgQaLaXcdtfydb9hmbaQaLa8FcdtfydbgXSmbaXaLa3cdtfydb9hmbaKaefcd86bbxlkaKaefcl86bbxikaKaefcl86bbxdkaKaefcl86bbxekaKaefaKaQfRbb86bbkaHclfhHaOclfhOaCclfhCaAclfhAalaecefge9hmbkdnaqTmbdndnazTmbazheaLhHalhOindnaqaeydbfRbbTmbaKaHydbfcl86bbkaeclfheaHclfhHaOcufgOmbxdkkaLhealhHindnaqRbbTmbaKaeydbfcl86bbkaqcefhqaeclfheaHcufgHmbkkaLhealhOaKhHindnaKaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaOcufgOmbkkamceGTmbaKhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcualcx2alc;v:Q;v:Qe0Ecbyd:m:jjjbHjjjjbbhaascxfasyd2gecdtfaaBdbasaecefBd2aaaialavazz:djjjbh8NdndnaDmbcbhycbh8Jxekcbh8JawhecbhHindnaeIdbJbbbb9ETmbasc;Wbfa8JcdtfaHBdba8Jcefh8JkaeclfheaDaHcefgH9hmbkcua8Jal2gecdtaecFFFFi0Ecbyd:m:jjjbHjjjjbbhyascxfasyd2gecdtfayBdbasaecefBd2alTmba8JTmbarcd4hYdnazTmba8Jcdth8FcbhQayhXinaoazaQcdtfydbaY2cdtfhAasc;WbfheaXhHa8JhOinaHaAaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaHclfhHaOcufgOmbkaXa8FfhXaQcefgQal9hmbxdkka8Jcdth8FcbhQayhXinaoaQaY2cdtfhAasc;WbfheaXhHa8JhOinaHaAaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaHclfhHaOcufgOmbkaXa8FfhXaQcefgQal9hmbkkcualc8S2gHalc;D;O;f8U0EgCcbyd:m:jjjbHjjjjbbheascxfasyd2gOcdtfaeBdbasaOcefBd2aecbaHz:ljjjbhqdndndndna8JTmbaCcbyd:m:jjjbHjjjjbbhvascxfasyd2gecdtfavBdbcehOasaecefBd2avcbaHz:ljjjb8Acua8Jal2gecltgHaecFFFFb0Ecbyd:m:jjjbHjjjjbbhrascxfasyd2gecdtfarBdbasaecefBd2arcbaHz:ljjjb8AadmexikcbhvadTmecbhrkcbhAabhHindnaaaHclfydbgQcx2fgeIdbaaaHydbgXcx2fgOIdbg8P:tgIaaaHcwfydbgYcx2fgCIdlaOIdlg8R:tg8SNaCIdba8P:tgRaeIdla8R:tg8UN:tg8Va8VNa8UaCIdwaOIdwg8W:tg8XNa8SaeIdwa8W:tg8UN:tg8Sa8SNa8UaRNa8XaIN:tgIaINMM:rgRJbbbb9ETmba8VaR:vh8VaIaR:vhIa8SaR:vh8SkaqaLaXcdtfydbc8S2fgea8SaR:rgRa8SNNg8UaeIdbMUdbaeaIaRaINg8YNg8XaeIdlMUdlaea8VaRa8VNg8ZNg80aeIdwMUdwaea8Ya8SNg8YaeIdxMUdxaea8Za8SNg81aeIdzMUdzaea8ZaINg8ZaeIdCMUdCaea8SaRa8Va8WNa8Sa8PNa8RaINMM:mg8RNg8PNg8SaeIdKMUdKaeaIa8PNgIaeId3MUd3aea8Va8PNg8VaeIdaMUdaaea8Pa8RNg8PaeId8KMUd8KaeaRaeIdyMUdyaqaLaQcdtfydbc8S2fgea8UaeIdbMUdbaea8XaeIdlMUdlaea80aeIdwMUdwaea8YaeIdxMUdxaea81aeIdzMUdzaea8ZaeIdCMUdCaea8SaeIdKMUdKaeaIaeId3MUd3aea8VaeIdaMUdaaea8PaeId8KMUd8KaeaRaeIdyMUdyaqaLaYcdtfydbc8S2fgea8UaeIdbMUdbaea8XaeIdlMUdlaea80aeIdwMUdwaea8YaeIdxMUdxaea81aeIdzMUdzaea8ZaeIdCMUdCaea8SaeIdKMUdKaeaIaeId3MUd3aea8VaeIdaMUdaaea8PaeId8KMUd8KaeaRaeIdyMUdyaHcxfhHaAcifgAad6mbkcbh8FabhXinaba8FcdtfhQcbhHinaKaQaHc;a1jjbfydbcdtfydbgOfRbbhedndnaKaXaHfydbgCfRbbgAc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaAcufcFeGce0mbahaCcdtfydbaO9hmekdnaecufcFeGce0mbagaOcdtfydbaC9hmekdnaAcv2aefc:G1jjbfRbbTmbaLaOcdtfydbaLaCcdtfydb0mekJbbacJbbacJbbjZaecFeGceSEaAceSEh8ZdnaaaQaHc;e1jjbfydbcdtfydbcx2fgeIdwaaaCcx2fgAIdwg8R:tg8VaaaOcx2fgYIdwa8R:tg8Sa8SNaYIdbaAIdbg8W:tgIaINaYIdlaAIdlg8U:tgRaRNMMg8PNa8Va8SNaeIdba8W:tg80aINaRaeIdla8U:tg8YNMMg8Xa8SN:tg8Va8VNa80a8PNa8XaIN:tg8Sa8SNa8Ya8PNa8XaRN:tgIaINMM:rgRJbbbb9ETmba8VaR:vh8VaIaR:vhIa8SaR:vh8SkaqaLaCcdtfydbc8S2fgea8Sa8Za8P:rNgRa8SNNg8XaeIdbMUdbaeaIaRaINg8ZNg80aeIdlMUdlaea8VaRa8VNg8PNg8YaeIdwMUdwaea8Za8SNg8ZaeIdxMUdxaea8Pa8SNg81aeIdzMUdzaea8PaINgBaeIdCMUdCaea8SaRa8Va8RNa8Sa8WNa8UaINMM:mg8RNg8PNg8SaeIdKMUdKaeaIa8PNgIaeId3MUd3aea8Va8PNg8VaeIdaMUdaaea8Pa8RNg8PaeId8KMUd8KaeaRaeIdyMUdyaqaLaOcdtfydbc8S2fgea8XaeIdbMUdbaea80aeIdlMUdlaea8YaeIdwMUdwaea8ZaeIdxMUdxaea81aeIdzMUdzaeaBaeIdCMUdCaea8SaeIdKMUdKaeaIaeId3MUd3aea8VaeIdaMUdaaea8PaeId8KMUd8KaeaRaeIdyMUdykaHclfgHcx9hmbkaXcxfhXa8Fcifg8Fad6mbkdna8JTmbcbhXinJbbbbh8WaaabaXcdtfgeclfydbgYcx2fgHIdwaaaeydbg8Fcx2fgOIdwg8Y:tgIaINaHIdbaOIdbg81:tg8Va8VNaHIdlaOIdlgB:tgRaRNMMg8Zaaaecwfydbg3cx2fgeIdwa8Y:tg8PNaIaIa8PNa8VaeIdba81:tg8RNaRaeIdlaB:tg8UNMMg8SN:tJbbbbJbbjZa8Za8Pa8PNa8Ra8RNa8Ua8UNMMg80Na8Sa8SN:tg8X:va8XJbbbb9BEg8XNh83a80aINa8Pa8SN:ta8XNhUa8Za8UNaRa8SN:ta8XNh85a80aRNa8Ua8SN:ta8XNh86a8Za8RNa8Va8SN:ta8XNh87a80a8VNa8Ra8SN:ta8XNh88a8Va8UNa8RaRN:tg8Sa8SNaRa8PNa8UaIN:tg8Sa8SNaIa8RNa8Pa8VN:tg8Sa8SNMM:rJbbbZNh8Saya8Fa8J2gwcdtfhHaya3a8J2g8LcdtfhOayaYa8J2gicdtfhCa8Y:mh89aB:mh8:a81:mhZcbhAa8JhQJbbbbh8UJbbbbh8XJbbbbh8ZJbbbbh80Jbbbbh8YJbbbbh81JbbbbhBJbbbbhnJbbbbhcinasc;WbfaAfgecwfa8SaUaCIdbaHIdbg8P:tgRNa83aOIdba8P:tg8RNMgINUdbaeclfa8Sa86aRNa85a8RNMg8VNUdbaea8Sa88aRNa87a8RNMgRNUdbaecxfa8Sa89aINa8:a8VNa8PaZaRNMMMg8PNUdba8SaIa8VNNa80Mh80a8SaIaRNNa8YMh8Ya8Sa8VaRNNa81Mh81a8Sa8Pa8PNNa8WMh8Wa8SaIa8PNNa8UMh8Ua8Sa8Va8PNNa8XMh8Xa8SaRa8PNNa8ZMh8Za8SaIaINNaBMhBa8Sa8Va8VNNanMhna8SaRaRNNacMhcaHclfhHaCclfhCaOclfhOaAczfhAaQcufgQmbkava8Fc8S2fgeacaeIdbMUdbaeanaeIdlMUdlaeaBaeIdwMUdwaea81aeIdxMUdxaea8YaeIdzMUdzaea80aeIdCMUdCaea8ZaeIdKMUdKaea8XaeId3MUd3aea8UaeIdaMUdaaea8WaeId8KMUd8Kaea8SaeIdyMUdyavaYc8S2fgeacaeIdbMUdbaeanaeIdlMUdlaeaBaeIdwMUdwaea81aeIdxMUdxaea8YaeIdzMUdzaea80aeIdCMUdCaea8ZaeIdKMUdKaea8XaeId3MUd3aea8UaeIdaMUdaaea8WaeId8KMUd8Kaea8SaeIdyMUdyava3c8S2fgeacaeIdbMUdbaeanaeIdlMUdlaeaBaeIdwMUdwaea81aeIdxMUdxaea8YaeIdzMUdzaea80aeIdCMUdCaea8ZaeIdKMUdKaea8XaeId3MUd3aea8UaeIdaMUdaaea8WaeId8KMUd8Kaea8SaeIdyMUdyarawcltfhQcbhHa8JhCinaQaHfgeasc;WbfaHfgOIdbaeIdbMUdbaeclfgAaOclfIdbaAIdbMUdbaecwfgAaOcwfIdbaAIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaCcufgCmbkaraicltfhQcbhHa8JhCinaQaHfgeasc;WbfaHfgOIdbaeIdbMUdbaeclfgAaOclfIdbaAIdbMUdbaecwfgAaOcwfIdbaAIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaCcufgCmbkara8LcltfhQcbhHa8JhCinaQaHfgeasc;WbfaHfgOIdbaeIdbMUdbaeclfgAaOclfIdbaAIdbMUdbaecwfgAaOcwfIdbaAIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaCcufgCmbkaXcifgXad6mbkkcbhOxekcehOcbhrkcbh3dndnamcwGg9cmbJbbbbh8UcbhJcbhocbhCxekcbhea5cbyd:m:jjjbHjjjjbbhCascxfasyd2gHcdtfaCBdbasaHcefBd2dnalTmbaChHinaHaeBdbaHclfhHalaecefge9hmbkkdnaOmbcbh8Finaba8FcdtfhYcbhXinaLaYaXcdtgec;a1jjbfydbcdtfydbcdtfydbhHdnaCaLaYaefydbcdtfydbgOcdtfgAydbgeaOSmbinaAaCaegOcdtfgQydbgeBdbaQhAaOae9hmbkkdnaCaHcdtfgAydbgeaHSmbinaAaCaegHcdtfgQydbgeBdbaQhAaHae9hmbkkdnaOaHSmbaCaOaHaOaH0EcdtfaOaHaOaH6EBdbkaXcefgXci9hmbka8Fcifg8Fad6mbkkcbhJdnalTmbcbhQindnaLaQcdtgefydbaQ9hmbaQhHdnaCaefgXydbgeaQSmbaXhOinaOaCaegHcdtfgAydbgeBdbaAhOaHae9hmbkkaXaHBdbkaQcefgQal9hmbkcbheaLhOaChHcbhJindndnaeaOydbgA9hmbdnaeaHydbgA9hmbaHaJBdbaJcefhJxdkaHaCaAcdtfydbBdbxekaHaCaAcdtfydbBdbkaOclfhOaHclfhHalaecefge9hmbkkcuaJcltgeaJcjjjjiGEcbyd:m:jjjbHjjjjbbhoascxfasyd2gHcdtfaoBdbasaHcefBd2aocbaez:ljjjbhAdnalTmbaChOaahealhQinaecwfIdbh8SaeclfIdbhIaAaOydbcltfgHaeIdbaHIdbMUdbaHclfgXaIaXIdbMUdbaHcwfgXa8SaXIdbMUdbaHcxfgHaHIdbJbbjZMUdbaOclfhOaecxfheaQcufgQmbkkdnaJTmbaAheaJhHinaecxfgOIdbh8SaOcbBdbaeaeIdbJbbbbJbbjZa8S:va8SJbbbb9BEg8SNUdbaeclfgOa8SaOIdbNUdbaecwfgOa8SaOIdbNUdbaeczfheaHcufgHmbkkdnalTmbaChOaahealhQinaAaOydbcltfgHcxfgXaecwfIdbaHcwfIdb:tg8Sa8SNaeIdbaHIdb:tg8Sa8SNaeclfIdbaHclfIdb:tg8Sa8SNMMg8SaXIdbgIaIa8S9DEUdbaOclfhOaecxfheaQcufgQmbkkdnaJmbcbhJJFFuuh8UxekaAcxfheaAhHaJhOinaHaeIdbUdbaeczfheaHclfhHaOcufgOmbkJFFuuh8UaAheaJhHinaeIdbg8Sa8Ua8Ua8S9EEh8UaeclfheaHcufgHmbkkasydlh9ednalTmba9eclfhea9eydbhAaKhHalhQcbhOincbaeydbgXaA9RaHRbbcpeGEaOfhOaHcefhHaeclfheaXhAaQcufgQmbkaOce4h3kcuada39RcifgTcx2aTc;v:Q;v:Qe0Ecbyd:m:jjjbHjjjjbbhDascxfasyd2gecdtfaDBdbasaecefBd2cuaTcdtaTcFFFFi0Ecbyd:m:jjjbHjjjjbbhSascxfasyd2gecdtfaSBdbasaecefBd2a5cbyd:m:jjjbHjjjjbbh8Mascxfasyd2gecdtfa8MBdbasaecefBd2alcbyd:m:jjjbHjjjjbbh9hascxfasyd2gecdtfa9hBdbasaecefBd2axaxNa8NJbbjZamclGEg83a83N:vhcJbbbbhndnadak9nmbdnaTci6mba8Jclth9iaDcwfh6JbbbbhBJbbbbhninasclfabadalaLz:cjjjbabh3cbhEcbh5inaba5cdtfhwcbheindnaLa3aefydbgOcdtg8FfydbgQaLawaec;q1jjbfydbcdtfydbgHcdtg8LfydbgXSmbaKaHfRbbgYcv2aKaOfRbbgAfc;G1jjbfRbbg8AaAcv2aYfgic;G1jjbfRbbg8KVcFeGTmbdnaXaQ9nmbaic:G1jjbfRbbcFeGmekaAcufhQdnaAaY9hmbaQcFeGce0mbaha8FfydbaH9hmekdndnaAclSmbaYcl9hmekdnaQcFeGce0mbaha8FfydbaH9hmdkaYcufcFeGce0mbaga8LfydbaO9hmekaDaEcx2fgAaHaOa8KcFeGgQEBdlaAaOaHaQEBdbaAaQa8AGcb9hBdwaEcefhEkaeclfgecx9hmbkdna5cifg5ad9pmba3cxfh3aEcifaT9nmekkaETmdcbhYinaqaLaDaYcx2fgAydbgQcdtg3fydbc8S2fgeIdwaaaAydlgXcx2fgHIdwg8VNaeIdzaHIdbgRNaeIdaMg8Sa8SMMa8VNaeIdlaHIdlg8PNaeIdCa8VNaeId3Mg8Sa8SMMa8PNaeIdbaRNaeIdxa8PNaeIdKMg8Sa8SMMaRNaeId8KMMM:lh8SJbbbbJbbjZaeIdygI:vaIJbbbb9BEhIdndnaAydwg8FmbJFFuuh8XxekJbbbbJbbjZaqaLaXcdtfydbc8S2fgeIdyg8R:va8RJbbbb9BEaeIdwaaaQcx2fgHIdwg8RNaeIdzaHIdbg8WNaeIdaMg8Xa8XMMa8RNaeIdlaHIdlg8XNaeIdCa8RNaeId3Mg8Ra8RMMa8XNaeIdba8WNaeIdxa8XNaeIdKMg8Ra8RMMa8WNaeId8KMMM:lNh8XkaIa8SNh8Zdna8JTmbavaQc8S2fgOIdwa8VNaOIdzaRNaOIdaMg8Sa8SMMa8VNaOIdla8PNaOIdCa8VNaOId3Mg8Sa8SMMa8PNaOIdbaRNaOIdxa8PNaOIdKMg8Sa8SMMaRNaOId8KMMMh8SayaXa8J2gwcdtfhHaraQa8J2g8LcltfheaOIdyh8Ra8JhOinaHIdbgIaIa8RNaecxfIdba8VaecwfIdbNaRaeIdbNa8PaeclfIdbNMMMgIaIM:tNa8SMh8SaHclfhHaeczfheaOcufgOmbkdndna8FmbJbbbbhIxekavaXc8S2fgOIdwaaaQcx2fgeIdwgRNaOIdzaeIdbg8PNaOIdaMgIaIMMaRNaOIdlaeIdlg8RNaOIdCaRNaOId3MgIaIMMa8RNaOIdba8PNaOIdxa8RNaOIdKMgIaIMMa8PNaOId8KMMMhIaya8LcdtfhHarawcltfheaOIdyh8Wa8JhOinaHIdbg8Va8Va8WNaecxfIdbaRaecwfIdbNa8PaeIdbNa8RaeclfIdbNMMMg8Va8VM:tNaIMhIaHclfhHaeczfheaOcufgOmbkaI:lhIka8Za8S:lMh8Za8XaIMh8XaKaQfRbbcd9hmbdnagahaha3fydbaXSEa8Ea3fydbgwcdtfydbg3cu9hmba8EaXcdtfydbh3kavawc8S2fgOIdwaaa3cx2fgeIdwg8VNaOIdzaeIdbgRNaOIdaMg8Sa8SMMa8VNaOIdlaeIdlg8PNaOIdCa8VNaOId3Mg8Sa8SMMa8PNaOIdbaRNaOIdxa8PNaOIdKMg8Sa8SMMaRNaOId8KMMMh8Saya3a8J2g8LcdtfhHarawa8J2gicltfheaOIdyh8Ra8JhOinaHIdbgIaIa8RNaecxfIdba8VaecwfIdbNaRaeIdbNa8PaeclfIdbNMMMgIaIM:tNa8SMh8SaHclfhHaeczfheaOcufgOmbkdndna8FmbJbbbbhIxekava3c8S2fgOIdwaaawcx2fgeIdwgRNaOIdzaeIdbg8PNaOIdaMgIaIMMaRNaOIdlaeIdlg8RNaOIdCaRNaOId3MgIaIMMa8RNaOIdba8PNaOIdxa8RNaOIdKMgIaIMMa8PNaOId8KMMMhIayaicdtfhHara8LcltfheaOIdyh8Wa8JhOinaHIdbg8Va8Va8WNaecxfIdbaRaecwfIdbNa8PaeIdbNa8RaeclfIdbNMMMg8Va8VM:tNaIMhIaHclfhHaeczfheaOcufgOmbkaI:lhIka8Za8S:lMh8Za8XaIMh8XkaAa8Za8Xa8Za8X9FgeEUdwaAaXaQaea8FTVgeEBdlaAaQaXaeEBdbaYcefgYaE9hmbkasc;Wbfcbcj;qbz:ljjjb8Aa6heaEhHinasc;WbfaeydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbcefBdbaecxfheaHcufgHmbkcbhecbhHinasc;WbfaefgOydbhAaOaHBdbaAaHfhHaeclfgecj;qb9hmbkcbhea6hHinasc;WbfaHydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbgOcefBdbaSaOcdtfaeBdbaHcxfhHaEaecefge9hmbkadak9RgOci9Uh9kdnalTmbcbhea8MhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh0a9hcbalz:ljjjbh5aOcO9Uh9ma9kce4h9nasydwh9ocbh8Kcbh8AdninaDaSa8Acdtfydbcx2fgiIdwg8Sac9Emea8Ka9k9pmeJFFuuhIdna9naE9pmbaDaSa9ncdtfydbcx2fIdwJbb;aZNhIkdna8SaI9ETmba8San9ETmba8Ka9m0mdkdna5aLaiydlgwcdtg9pfydbgAfg9qRbba5aLaiydbg3cdtg9rfydbgefg9sRbbVmbaKa3fRbbh9tdna9eaecdtfgHclfydbgOaHydbgHSmbaOaH9RhQaaaAcx2fhYaaaecx2fh8Fa9oaHcitfhecbhHceh8Ldnindna8MaeydbcdtfydbgOaASmba8MaeclfydbcdtfydbgXaASmbaOaXSmbaaaXcx2fgXIdbaaaOcx2fgOIdbg8V:tg8Sa8FIdlaOIdlgR:tg8WNa8FIdba8V:tg8XaXIdlaR:tgIN:tg8Pa8SaYIdlaR:tg8ZNaYIdba8V:tg80aIN:tgRNaIa8FIdwaOIdwg8R:tg8YNa8WaXIdwa8R:tg8VN:tg8WaIaYIdwa8R:tg81Na8Za8VN:tgINa8Va8XNa8Ya8SN:tg8Ra8Va80Na81a8SN:tg8SNMMa8Pa8PNa8Wa8WNa8Ra8RNMMaRaRNaIaINa8Sa8SNMMN:rJbbj8:N9FmdkaecwfheaHcefgHaQ6h8LaQaH9hmbkka8LceGTmba9ncefh9nxekdndndndna9tc9:fPdebdka3heina8MaecdtgefawBdba8Eaefydbgea39hmbxikkdnagahaha9rfydbawSEa8Ea9rfydbg3cdtfydbgecu9hmba8Ea9pfydbheka8Ma9rfawBdbaehwka8Ma3cdtfawBdbka9sce86bba9qce86bbaiIdwg8Sanana8S9DEhna0cefh0cecda9tceSEa8Kfh8Kka8Acefg8AaE9hmbkka0TmddnalTmbcbhXcbh8Findna8Ma8FcdtgefydbgOa8FSmbaLaOcdtfydbh3dna8FaLaefydb9hgwmbaqa3c8S2fgeaqa8Fc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdyka8JTmbavaOc8S2fgeava8Fc8S2g8LfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9iaO2hYarhHa8JhAinaHaYfgeaHaXfgOIdbaeIdbMUdbaeclfgQaOclfIdbaQIdbMUdbaecwfgQaOcwfIdbaQIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaAcufgAmbkawmbJbbbbJbbjZaqa8LfgeIdyg8S:va8SJbbbb9BEaeIdwaaa3cx2fgHIdwg8SNaeIdzaHIdbgINaeIdaMg8Va8VMMa8SNaeIdlaHIdlg8VNaeIdCa8SNaeId3Mg8Sa8SMMa8VNaeIdbaINaeIdxa8VNaeIdKMg8Sa8SMMaINaeId8KMMM:lNg8SaBaBa8S9DEhBkaXa9ifhXa8Fcefg8Fal9hmbkcbhHahheindnaeydbgOcuSmbdnaHa8MaOcdtgAfydbgO9hmbcuhOahaAfydbgAcuSmba8MaAcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkcbhHagheindnaeydbgOcuSmbdnaHa8MaOcdtgAfydbgO9hmbcuhOagaAfydbgAcuSmba8MaAcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkkaBana8JEhBcbhAabhecbhQindna8MaeydbcdtfydbgHa8MaeclfydbcdtfydbgOSmbaHa8MaecwfydbcdtfydbgXSmbaOaXSmbabaAcdtfgYaHBdbaYcwfaXBdbaYclfaOBdbaAcifhAkaecxfheaQcifgQad6mbkdndna9cTmbaAak9nmba8UaB9FTmbcbhdabhecbhHindnaoaCaeydbgOcdtfydbcdtfIdbaB9ETmbabadcdtfgQaOBdbaQclfaeclfydbBdbaQcwfaecwfydbBdbadcifhdkaecxfheaHcifgHaA6mbkJFFuuh8UaJTmeaoheaJhHJFFuuh8SinaeIdbgIa8Sa8SaI9EEg8Va8SaIaB9EgOEh8Sa8Va8UaOEh8UaeclfheaHcufgHmbxdkkaAhdkadak0mbxdkkasclfabadalaLz:cjjjbkdndnadak0mbadhOxekdna9cmbadhOxekdna8Uac9FmbadhOxekina8UJbb;aZNg8Saca8Sac9DEh8VJbbbbh8SdnaJTmbaoheaJhHinaeIdbgIa8SaIa8V9FEa8SaIa8S9EEh8SaeclfheaHcufgHmbkkcbhOabhecbhHindnaoaCaeydbgAcdtfydbcdtfIdba8V9ETmbabaOcdtfgQaABdbaQclfaeclfydbBdbaQcwfaecwfydbBdbaOcifhOkaecxfheaHcifgHad6mbkJFFuuh8UdnaJTmbaoheaJhHJFFuuhIinaeIdbgRaIaIaR9EEg8PaIaRa8V9EgAEhIa8Pa8UaAEh8UaeclfheaHcufgHmbkkdnaOad9hmbadhOxdka8Sanana8S9DEhnaOak9nmeaOhda8Uac9FmbkkdnamcjjjjlGTmbazmbaOTmbcbhLabheinaKaeydbgAfRbbc3thXaecwfgYydbhHdndnahaAcdtg3fydbaeclfg8FydbgCSmbcbhQagaCcdtfydbaA9hmekcjjjj94hQkaeaXaQVaAVBdbaKaCfRbbc3thXdndnahaCcdtfydbaHSmbcbhQagaHcdtfydbaC9hmekcjjjj94hQka8FaXaQVaCVBdbaKaHfRbbc3thQdndnahaHcdtfydbaASmbcbhCaga3fydbaH9hmekcjjjj94hCkaYaQaCVaHVBdbaecxfheaLcifgLaO6mbkkdnazTmbaOTmbaOheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa83an:rNUdbkasyd2gecdtascxffc98fhHdninaeTmeaHydbcbyd1:jjjbH:bjjjbbaHc98fhHaecufhexbkkasc;W;qbf8KjjjjbaOk;Yieouabydlhvabydbclfcbaicdtz:ljjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk;Qodvuv998Jjjjjbca9Rgvczfcwfcbyd11jjbBdbavcb8Pdj1jjb83izavcwfcbydN1jjbBdbavcb8Pd:m1jjb83ibdnadTmbaicd4hodnabmbdnalTmbcbhrinaealarcdtfydbao2cdtfhwcbhiinavczfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkarcefgrad9hmbxikkaocdthrcbhwincbhiinavczfaifgDaeaifIdbgqaDIdbgkakaq9EEUdbavaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkaearfheawcefgwad9hmbxdkkdnalTmbcbhrinabarcx2fgiaealarcdtfydbao2cdtfgwIdbUdbaiawIdlUdlaiawIdwUdwcbhiinavczfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkarcefgrad9hmbxdkkaocdthlcbhraehwinabarcx2fgiaearao2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinavczfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkawalfhwarcefgrad9hmbkkJbbbbavIdbavIdzgk:tgqaqJbbbb9DEgqavIdlavIdCgx:tgmamaq9DEgqavIdwavIdKgm:tgPaPaq9DEhPdnabTmbadTmbJbbbbJbbjZaP:vaPJbbbb9BEhqinabaqabIdbak:tNUdbabclfgvaqavIdbax:tNUdbabcwfgvaqavIdbam:tNUdbabcxfhbadcufgdmbkkaPk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbk:DCoDud99rue99iul998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:ljjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd:m:jjjbHjjjjbbgqBdxawceBd2aqaeadaicbz:djjjb8AawcuadcdtadcFFFFi0Egkcbyd:m:jjjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd:m:jjjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhmcbhCadhXcbhQinaChLaeamgKcufaeaK9iEaPgDcefaeaD9kEhYdndnadTmbaYcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhCxekcjjjj94hCkaCcCthCdndnaiclfIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhExekcjjjj94hEkaEcqtaCVhCdndnaicwfIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhExekcjjjj94hEkaeaCaEVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:ljjjbh3cbh5cbhPindna3axaPcdtfydbgCcm4aC7c:v;t;h;Ev2gics4ai7aAGgmcdtfgEydbgecuSmbaeaCSmbcehiina3amaifaAGgmcdtfgEydbgecuSmeaicefhiaeaC9hmbkkaEaCBdba5aecuSfh5aPcefgPad9hmbxdkkazcFeasz:ljjjb8Acbh5kaDaYa5ar0giEhPaLa5aiEhCdna5arSmbaYaKaiEgmaP9Rcd9imbdndnaQcl0mbdnaX:ZgOaL:Zg8A:taY:Yg8EaD:Y:tg8Fa8EaK:Y:tgaa5:ZghaH:tNNNaOaH:taaNa8Aah:tNa8AaH:ta8FNahaO:tNM:va8EMJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPamfcd9Theka5aXaiEhXaQcefgQcs9hmekkdndnaCmbcihicbhDxekcbhiawakcbyd:m:jjjbHjjjjbbg5BdKawclBd2aPcuf:Yh8AdndnadTmbaqhiaxheadhmindndnaiIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhCxekcjjjj94hCkaCcCthCdndnaiclfIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcqtaCVhCdndnaicwfIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaeaCaEVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:ljjjbh3cbhDcbhYindndndna3axaYcdtgKfydbgCcm4aC7c:v;t;h;Ev2gics4ai7aAGgmcdtfgEydbgecuSmbcehiinaxaecdtgefydbaCSmdamaifheaicefhia3aeaAGgmcdtfgEydbgecu9hmbkkaEaYBdbaDhiaDcefhDxeka5aefydbhika5aKfaiBdbaYcefgYad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:ljjjb8AcbhDcbhekawaecbyd:m:jjjbHjjjjbbgeBd3awcvBd2aecbaiz:ljjjbhEavcd4hKdnadTmbdnalTmbaKcdth3a5hCaqhealhmadhAinaEaCydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaCclfhCaecxfheama3fhmaAcufgAmbxdkka5hmaqheadhCinaEamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaCcufgCmbkkdnaDTmbaEhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhCawcuaDcdtgYaDcFFFFi0Egicbyd:m:jjjbHjjjjbbgeBdaawcoBd2awaicbyd:m:jjjbHjjjjbbg3Bd8KaecFeaYz:ljjjbhxdnadTmbJbbjZJbbjZa8A:vaPceSEaoNgOaONh8AaKcdthPalheina8Aaec;81jjbalEgmIdwaEa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndnaxaAcdtgifgmydbcuSmba3aifIdbaO9ETmekamaCBdba3aifaOUdbka5clfh5aqcxfhqaeaPfheadaCcefgC9hmbkkabaxaYz:kjjjb8AcrhikaicdthiinaiTmeaic98fgiawcxffydbcbyd1:jjjbH:bjjjbbxbkkawc;Wbf8KjjjjbaDk:Ydidui99ducbhi8Jjjjjbca9Rglczfcwfcbyd11jjbBdbalcb8Pdj1jjb83izalcwfcbydN1jjbBdbalcb8Pd:m1jjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:ljjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk9teiucbcbyd:q:jjjbgeabcifc98GfgbBd:q:jjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:jjjbgeabcrfc94GfgbBd:q:jjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd:q:jjjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd:q:jjjbfgdBd:q:jjjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk:Iedbcjwk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbeeebeebebbeeebebbbbbebebbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbbbbbbbbbbc1Dkxebbbdbbb:GNbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(l),{}).then(function(w){t=w.instance,t.exports.__wasm_call_ctors()});function i(w){for(var y=new Uint8Array(w.length),j=0;j<w.length;++j){var c=w.charCodeAt(j);y[j]=c>96?c-97:c>64?c-39:c+4}for(var p=0,j=0;j<w.length;++j)y[p++]=y[j]<60?e[y[j]]:(y[j]-60)*64+y[++j];return y.buffer.slice(0,p)}function A(w){if(!w)throw new Error("Assertion failed")}function o(w){return new Uint8Array(w.buffer,w.byteOffset,w.byteLength)}function f(w,y,j){var c=t.exports.sbrk,p=c(y.length*4),$=c(j*4),k=new Uint8Array(t.exports.memory.buffer),b=o(y);k.set(b,p);var h=w($,p,y.length,j);k=new Uint8Array(t.exports.memory.buffer);var _=new Uint32Array(j);new Uint8Array(_.buffer).set(k.subarray($,$+j*4)),b.set(k.subarray(p,p+y.length*4)),c(p-c(0));for(var q=0;q<y.length;++q)y[q]=_[y[q]];return[_,h]}function s(w){for(var y=0,j=0;j<w.length;++j){var c=w[j];y=y<c?c:y}return y}function a(w,y,j,c,p,$,k,b,h){var _=t.exports.sbrk,q=_(4),g=_(j*4),d=_(p*$),U=_(j*4),X=new Uint8Array(t.exports.memory.buffer);X.set(o(c),d),X.set(o(y),U);var V=w(g,U,j,d,p,$,k,b,h,q);X=new Uint8Array(t.exports.memory.buffer);var N=new Uint32Array(V);o(N).set(X.subarray(g,g+V*4));var Q=new Float32Array(1);return o(Q).set(X.subarray(q,q+4)),_(q-_(0)),[N,Q[0]]}function r(w,y,j,c,p,$,k,b,h,_,q,g,d){var U=t.exports.sbrk,X=U(4),V=U(j*4),N=U(p*$),Q=U(p*b),H=U(h.length*4),T=U(j*4),S=_?U(p):0,z=new Uint8Array(t.exports.memory.buffer);z.set(o(c),N),z.set(o(k),Q),z.set(o(h),H),z.set(o(y),T),_&&z.set(o(_),S);var ie=w(V,T,j,N,p,$,Q,b,H,h.length,S,q,g,d,X);z=new Uint8Array(t.exports.memory.buffer);var me=new Uint32Array(ie);o(me).set(z.subarray(V,V+ie*4));var re=new Float32Array(1);return o(re).set(z.subarray(X,X+4)),U(X-U(0)),[me,re[0]]}function m(w,y,j,c){var p=t.exports.sbrk,$=p(j*c),k=new Uint8Array(t.exports.memory.buffer);k.set(o(y),$);var b=w($,j,c);return p($-p(0)),b}function u(w,y,j,c,p,$,k,b){var h=t.exports.sbrk,_=h(b*4),q=h(j*c),g=h(j*$),d=new Uint8Array(t.exports.memory.buffer);d.set(o(y),q),p&&d.set(o(p),g);var U=w(_,q,j,c,g,$,k,b);d=new Uint8Array(t.exports.memory.buffer);var X=new Uint32Array(U);return o(X).set(d.subarray(_,_+U*4)),h(_-h(0)),X}var Z={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(w){A(w instanceof Uint32Array||w instanceof Int32Array||w instanceof Uint16Array||w instanceof Int16Array),A(w.length%3==0);var y=w.BYTES_PER_ELEMENT==4?w:new Uint32Array(w);return f(t.exports.meshopt_optimizeVertexFetchRemap,y,s(w)+1)},simplify:function(w,y,j,c,p,$){A(w instanceof Uint32Array||w instanceof Int32Array||w instanceof Uint16Array||w instanceof Int16Array),A(w.length%3==0),A(y instanceof Float32Array),A(y.length%j==0),A(j>=3),A(c>=0&&c<=w.length),A(c%3==0),A(p>=0);for(var k=0,b=0;b<($?$.length:0);++b)A($[b]in Z),k|=Z[$[b]];var h=w.BYTES_PER_ELEMENT==4?w:new Uint32Array(w),_=a(t.exports.meshopt_simplify,h,w.length,y,y.length/j,j*4,c,p,k);return _[0]=w instanceof Uint32Array?_[0]:new w.constructor(_[0]),_},simplifyWithAttributes:function(w,y,j,c,p,$,k,b,h,_){A(w instanceof Uint32Array||w instanceof Int32Array||w instanceof Uint16Array||w instanceof Int16Array),A(w.length%3==0),A(y instanceof Float32Array),A(y.length%j==0),A(j>=3),A(c instanceof Float32Array),A(c.length%p==0),A(p>=0),A(k==null||k instanceof Uint8Array),A(k==null||k.length==y.length/j),A(b>=0&&b<=w.length),A(b%3==0),A(h>=0),A(Array.isArray($)),A(p>=$.length),A($.length<=32);for(var q=0;q<$.length;++q)A($[q]>=0);for(var g=0,q=0;q<(_?_.length:0);++q)A(_[q]in Z),g|=Z[_[q]];var d=w.BYTES_PER_ELEMENT==4?w:new Uint32Array(w),U=r(t.exports.meshopt_simplifyWithAttributes,d,w.length,y,y.length/j,j*4,c,p*4,new Float32Array($),k?new Uint8Array(k):null,b,h,g);return U[0]=w instanceof Uint32Array?U[0]:new w.constructor(U[0]),U},getScale:function(w,y){return A(w instanceof Float32Array),A(w.length%y==0),A(y>=3),m(t.exports.meshopt_simplifyScale,w,w.length/y,y*4)},simplifyPoints:function(w,y,j,c,p,$){return A(w instanceof Float32Array),A(w.length%y==0),A(y>=3),A(j>=0&&j<=w.length/y),c?(A(c instanceof Float32Array),A(c.length%p==0),A(p>=3),A(w.length/y==c.length/p),u(t.exports.meshopt_simplifyPoints,w,w.length/y,y*4,c,p*4,$,j)):u(t.exports.meshopt_simplifyPoints,w,w.length/y,y*4,void 0,0,0,j)}}}();var QZ=function(){var l="b9H79TebbbeVx9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gvuuuuueu9Gwuuuuuuuub9Gxuuuuuuuuuuuueu9Gkuuuuuuuuuu99eu9Gouuuuuub9Gruuuuuuub9GluuuubiOHdilvorwDDqkbiibeilve9Weiiviebeoweuec:q:Odkr:Yewo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeX9TW79O9V9Wt9F9I919P29K9nW79O2Wt7bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7br39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bDL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2Wtbql79IV9RbkDwebcekdsPq;29zHdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:w8KDPue99eux99dui99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:njjjb8Adndnalcb9imbaoal9nmbamcuaocdtaocFFFFi0Egscbyd:e1jjbHjjjjbbgzBd:CwamceBd;8wamascbyd:e1jjbHjjjjbbgHBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd:e1jjbHjjjjbbgOBd:KwamciBd;8waihsalhAinazasydbcdtfcbBdbasclfhsaAcufgAmbkaihsalhAinazasydbcdtfgCaCydbcefBdbasclfhsaAcufgAmbkaihsalhCcbhXindnazasydbcdtgQfgAydbcb9imbaHaQfaXBdbaAaAydbgQcjjjj94VBdbaQaXfhXkasclfhsaCcufgCmbkalci9UhLdnalci6mbcbhsaihAinaAcwfydbhCaAclfydbhXaHaAydbcdtfgQaQydbgQcefBdbaOaQcdtfasBdbaHaXcdtfgXaXydbgXcefBdbaOaXcdtfasBdbaHaCcdtfgCaCydbgCcefBdbaOaCcdtfasBdbaAcxfhAaLascefgs9hmbkkaihsalhAindnazasydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaHaCfgCaCydbaQ9RBdbkasclfhsaAcufgAmbxdkkamcuaocdtgsaocFFFFi0EgAcbyd:e1jjbHjjjjbbgzBd:CwamceBd;8wamaAcbyd:e1jjbHjjjjbbgHBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd:e1jjbHjjjjbbgOBd:KwamciBd;8wazcbasz:njjjbhXalci9UhLaihsalhAinaXasydbcdtfgCaCydbcefBdbasclfhsaAcufgAmbkdnaoTmbcbhsaHhAaXhCaohQinaAasBdbaAclfhAaCydbasfhsaCclfhCaQcufgQmbkkdnalci6mbcbhsaihAinaAcwfydbhCaAclfydbhQaHaAydbcdtfgKaKydbgKcefBdbaOaKcdtfasBdbaHaQcdtfgQaQydbgQcefBdbaOaQcdtfasBdbaHaCcdtfgCaCydbgCcefBdbaOaCcdtfasBdbaAcxfhAaLascefgs9hmbkkaoTmbcbhsaohAinaHasfgCaCydbaXasfydb9RBdbasclfhsaAcufgAmbkkamaLcbyd:e1jjbHjjjjbbgsBd:OwamclBd;8wascbaLz:njjjbhYamcuaLcK2alcjjjjd0Ecbyd:e1jjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihAa8AhsaLhrJbbbbh5inavaAclfydbaK2cdtfgCIdlh8EavaAydbaK2cdtfgXIdlhEavaAcwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgasaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbasclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyascxfa8EaE:tg8Eagah:tggNa8FaE:tg8Faaah:tgaN:tgEJbbbbJbbjZa8Ja8K:tg8Ja8FNa8La8K:tg8Ka8EN:tghahNaEaENaaa8KNaga8JN:tgEaENMM:rg8K:va8KJbbbb9BEg8ENUdbasczfaEa8ENUdbascCfaha8ENUdbascwfa8Maya8NMMJbbnn:vUdba5a8KMh5aAcxfhAascKfhsarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd:e1jjbHjjjjbbgCBd:WwamcoBd;8waEaq:ZNhEdna3mbcbhsaChAinaAasBdbaAclfhAaLascefgs9hmbkkaE:rhhcuh8PamcuaLcltalcFFFFd0Ecbyd:e1jjbHjjjjbbgIBd:0wamcrBd;8wcbaIa8AaCaLz:djjjb8AJFFuuhyJFFuuh8RJFFuuh8Sdnalci6gXmbJFFuuh8Sa8AhsaLhAJFFuuh8RJFFuuhyinascwfIdbgEayayaE9EEhyasclfIdbgEa8Ra8RaE9EEh8RasIdbgEa8Sa8SaE9EEh8SascKfhsaAcufgAmbkkahJbbbZNhgamaocetgscuaocu9kEcbyd:e1jjbHjjjjbbgABd:4waAcFeasz:njjjbhCdnaXmbcbhAJFFuuhEa8Ahscuh8PinascwfIdbay:tghahNasIdba8S:tghahNasclfIdba8R:tghahNMM:rghaEa8PcuSahaE9DVgXEhEaAa8PaXEh8PascKfhsaLaAcefgA9hmbkkamczfcbcjwz:njjjb8Aamcwf9cb83ibam9cb83ibagaxNhRJbbjZak:th8Ncbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YJbbbbh8ZJbbbbh80cbh81cbhPinJbbbbhEdna8UTmbJbbjZa8U:Z:vhEkJbbbbhhdna80a80Na8Ya8YNa8Za8ZNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8XaENh5a8WaENh8Fa8VaENhaa8PhQdndndndndna8UaPVTmbamydwgBTmea80ahNh8Ja8ZahNh8La8YahNh8Maeamydbcdtfh83cbh3JFFuuhEcvhXcuhQindnaza83a3cdtfydbcdtgsfydbgvTmbaOaHasfydbcdtfhAindndnaCaiaAydbgKcx2fgsclfydbgrcetf8Vebcs4aCasydbgLcetf8Vebcs4faCascwfydbglcetf8Vebcs4fgombcbhsxekcehsazaLcdtfydbgLceSmbcehsazarcdtfydbgrceSmbcehsazalcdtfydbglceSmbdnarcdSaLcdSfalcdSfcd6mbaocefhsxekaocdfhskdnasaX9kmba8AaKcK2fgLIdwa5:thhaLIdla8F:th8KaLIdbaa:th8EdndnakJbbbb9DTmba8E:lg8Ea8K:lg8Ka8Ea8K9EEg8Kah:lgha8Kah9EEag:vJbbjZMhhxekahahNa8Ea8ENa8Ka8KNMM:rag:va8NNJbbjZMJ9VO:d86JbbjZaLIdCa8JNaLIdxa8MNa8LaLIdzNMMakN:tghahJ9VO:d869DENhhkaKaQasaX6ahaE9DVgLEhQasaXaLEhXahaEaLEhEkaAclfhAavcufgvmbkka3cefg3aB9hmbkkaQcu9hmekama5Ud:ODama8FUd:KDamaaUd:GDamcuBd:qDamcFFF;7rBdjDaIcba8AaYamc:GDfakJbbbb9Damc:qDfamcjDfz:ejjjbamyd:qDhQdndnaxJbbbb9ETmba8UaD6mbaQcuSmeceh3amIdjDaR9EmixdkaQcu9hmekdna8UTmbdnamydlgza8Uci2fgsciGTmbadasfcba8Uazcu7fciGcefz:njjjb8AkabaPcltfgzam8Pib83dbazcwfamcwf8Pib83dbaPcefhPkc3hzinazc98Smvamc:Cwfazfydbcbydj1jjbH:bjjjbbazc98fhzxbkkcbh3a8Uaq9pmbamydwaCaiaQcx2fgsydbcetf8Vebcs4aCascwfydbcetf8Vebcs4faCasclfydbcetf8Vebcs4ffaw9nmekcbhscbhAdna81TmbcbhAamczfhXinamczfaAcdtfaXydbgLBdbaXclfhXaAaYaLfRbbTfhAa81cufg81mbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDaAc;8eaAclfc:bd6Eh81inamcjDfasfcFFF;7rBdbasclfgscz9hmbka81cdthBdnalTmbaeaXcdtfhocbhrindnazaoarcdtfydbcdtgsfydbgvTmbaOaHasfydbcdtfhAcuhLcuhsinazaiaAydbgKcx2fgXclfydbcdtfydbazaXydbcdtfydbfazaXcwfydbcdtfydbfgXasaXas6gXEhsaKaLaXEhLaAclfhAavcufgvmbkaLcuSmba8AaLcK2fgAIdway:tgEaENaAIdba8S:tgEaENaAIdla8R:tgEaENMM:rhEcbhAindndnasamc:qDfaAfgvydbgX6mbasaX9hmeaEamcjDfaAfIdb9FTmekavasBdbamc:GDfaAfaLBdbamcjDfaAfaEUdbxdkaAclfgAcz9hmbkkarcefgral9hmbkkamczfaBfhLcbhscbhAindnamc:GDfasfydbgXcuSmbaLaAcdtfaXBdbaAcefhAkasclfgscz9hmbkaAa81fg81TmbJFFuuhhcuhKamczfhsa81hvcuhLina8AasydbgXcK2fgAIdway:tgEaENaAIdba8S:tgEaENaAIdla8R:tgEaENMM:rhEdndnazaiaXcx2fgAclfydbcdtfydbazaAydbcdtfydbfazaAcwfydbcdtfydbfgAaL6mbaAaL9hmeaEah9DTmekaEhhaAhLaXhKkasclfhsavcufgvmbkaKcuSmbaKhQkdnamaiaQcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YJbbbbh8ZJbbbbh80kcbhXinaOaHaraXcdtfydbcdtgAfydbcdtfgKhsazaAfgvydbgLhAdnaLTmbdninasydbaQSmeasclfhsaAcufgATmdxbkkasaKaLcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaQcK2fgsIdbhEasIdlhhasIdwh8KasIdxh8EasIdzh5asIdCh8FaYaQfce86bba80a8FMh80a8Za5Mh8Za8Ya8EMh8Ya8Xa8KMh8Xa8WahMh8Wa8VaEMh8Vamydxh8Uxbkkamc:WDf8KjjjjbaPk;Vvivuv99lu8Jjjjjbca9Rgv8Kjjjjbdndnalcw0mbaiydbhoaeabcitfgralcdtcufBdlaraoBdbdnalcd6mbaiclfhoalcufhwarcxfhrinaoydbhDarcuBdbarc98faDBdbarcwfhraoclfhoawcufgwmbkkalabfhrxekcbhDavczfcwfcbBdbav9cb83izavcwfcbBdbav9cb83ibJbbjZhqJbbjZhkinadaiaDcdtfydbcK2fhwcbhrinavczfarfgoawarfIdbgxaoIdbgm:tgPakNamMgmUdbavarfgoaPaxam:tNaoIdbMUdbarclfgrcx9hmbkJbbjZaqJbbjZMgq:vhkaDcefgDal9hmbkcbhoadcbcecdavIdlgxavIdwgm9GEgravIdbgPam9GEaraPax9GEgscdtgrfhzavczfarfIdbhxaihralhwinaiaocdtfgDydbhHaDarydbgOBdbaraHBdbarclfhraoazaOcK2fIdbax9Dfhoawcufgwmbkaeabcitfhrdndnaocv6mbaoalc98f6mekaraiydbBdbaralcdtcufBdlaiclfhoalcufhwarcxfhrinaoydbhDarcuBdbarc98faDBdbarcwfhraoclfhoawcufgwmbkalabfhrxekaraxUdbararydlc98GasVBdlabcefaeadaiaoz:djjjbhwararydlciGawabcu7fcdtVBdlawaeadaiaocdtfalao9Rz:djjjbhrkavcaf8Kjjjjbark:;idiud99dndnabaecitfgwydlgDciGgqciSmbinabcbaDcd4gDalaqcdtfIdbawIdb:tgkJbbbb9FEgwaecefgefadaialavaoarz:ejjjbak:larIdb9FTmdabawaD7aefgecitfgwydlgDciGgqci9hmbkkabaecitfgeclfhbdnavmbcuhwindnaiaeydbgDfRbbmbadaDcK2fgqIdwalIdw:tgkakNaqIdbalIdb:tgkakNaqIdlalIdl:tgkakNMM:rgkarIdb9DTmbarakUdbaoaDBdbkaecwfheawcefgwabydbcd46mbxdkkcuhwindnaiaeydbgDfRbbmbadaDcK2fgqIdbalIdb:t:lgkaqIdlalIdl:t:lgxakax9EEgkaqIdwalIdw:t:lgxakax9EEgkarIdb9DTmbarakUdbaoaDBdbkaecwfheawcefgwabydbcd46mbkkk;llevudnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0abydxaq9pVakVgDce9hmbavawcltfgxab8Pdb83dbaxcwfabcwfgx8Pdb83dbdnaxydbgqTmbaoabydbcdtfhxaqhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkdnabydxglci2gsabydlgxfgkciGTmbarakfcbalaxcu7fciGcefz:njjjb8Aabydxci2hsabydlhxabydwhqkab9cb83dwababydbaqfBdbabascifc98GaxfBdlaP8Vebhscbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk8LbabaeadaialavaoarawaDaDaqJbbbbz:cjjjbk;Jkovud99euv99eul998Jjjjjbc:W;ae9Rgo8KjjjjbdndnadTmbavcd4hrcbhwcbhDindnaiaeclfydbar2cdtfgvIdbaiaeydbar2cdtfgqIdbgk:tgxaiaecwfydbar2cdtfgmIdlaqIdlgP:tgsNamIdbak:tgzavIdlaP:tgPN:tgkakNaPamIdwaqIdwgH:tgONasavIdwaH:tgHN:tgPaPNaHazNaOaxN:tgxaxNMM:rgsJbbbb9Bmbaoc:W:qefawcx2fgAakas:vUdwaAaxas:vUdlaAaPas:vUdbaoc8Wfawc8K2fgAaq8Pdb83dbaAav8Pdb83dxaAam8Pdb83dKaAcwfaqcwfydbBdbaAcCfavcwfydbBdbaAcafamcwfydbBdbawcefhwkaecxfheaDcifgDad6mbkab9cb83dbabcyf9cb83dbabcaf9cb83dbabcKf9cb83dbabczf9cb83dbabcwf9cb83dbawTmeaocbBd8Sao9cb83iKao9cb83izaoczfaoc8Wfawci2cxaoc8Sfcbz1jjjbaoIdKhCaoIdChXaoIdzhQao9cb83iwao9cb83ibaoaoc:W:qefawcxaoc8Sfcbz1jjjbJbbjZhkaoIdwgPJbbbbJbbjZaPaPNaoIdbgPaPNaoIdlgsasNMM:rgx:vaxJbbbb9BEgzNhxasazNhsaPazNhzaoc:W:qefheawhvinaecwfIdbaxNaeIdbazNasaeclfIdbNMMgPakaPak9DEhkaecxfheavcufgvmbkabaCUdwabaXUdlabaQUdbabaoId3UdxdndnakJ;n;m;m899FmbJbbbbhPaoc:W:qefheaoc8WfhvinaCavcwfIdb:taecwfIdbgHNaQavIdb:taeIdbgONaXavclfIdb:taeclfIdbgLNMMaxaHNazaONasaLNMM:vgHaPaHaP9EEhPavc8KfhvaecxfheawcufgwmbkabaxUd8KabasUdaabazUd3abaCaxaPN:tUdKabaXasaPN:tUdCabaQazaPN:tUdzabJbbjZakakN:t:rgkUdydndnaxJbbj:;axJbbj:;9GEgPJbbjZaPJbbjZ9FEJbb;:9cNJbbbZJbbb:;axJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohexekcjjjj94hekabae86b8UdndnasJbbj:;asJbbj:;9GEgPJbbjZaPJbbjZ9FEJbb;:9cNJbbbZJbbb:;asJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkabav86bRdndnazJbbj:;azJbbj:;9GEgPJbbjZaPJbbjZ9FEJbb;:9cNJbbbZJbbb:;azJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohqxekcjjjj94hqkabaq86b8SdndnaecKtcK91:YJbb;:9c:vax:t:lavcKtcK91:YJbb;:9c:vas:t:laqcKtcK91:YJbb;:9c:vaz:t:lakMMMJbb;:9cNJbbjZMgk:lJbbb9p9DTmbak:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dbabcyf9cb83dbabcaf9cb83dbabcKf9cb83dbabczf9cb83dbabcwf9cb83dbkaoc:W;aef8Kjjjjbk;Yodouk99cbho8Jjjjjbca9RgrczfcwfcbBdbar9cb83izarcwfcbBdbar9cb83ibavcd4hwaicd4hDdnadTmbaDcdthqaehkinalaoaw2cdtfIdbhxcbhvinarczfavfgiaoaiydbgiakavfIdbgmax:taeavaqai2ffIdbalaiaw2cdtfIdb:t9DEBdbaravfgiaoaiydbgiaxamMaeavaqai2ffIdbalaiaw2cdtfIdbM9EEBdbavclfgvcx9hmbkakaqfhkaocefgoad9hmbkkJbbbbhxcbhvcbhkcbhiinalaravfydbgoaw2cdtfIdbalarczfavfydbgqaw2cdtfIdbaeaoaD2cdtfgoIdwaeaqaD2cdtfgqIdw:tgmamNaoIdbaqIdb:tgmamNaoIdlaqIdl:tgmamNMM:rMMgmaxamax9EgoEhxaiakaoEhkavclfhvaicefgici9hmbkJbbbbhmdnaearakcdtgifydbgoaD2cdtfgvIdwaearczfaifydbgraD2cdtfgiIdwgP:tgsasNavIdbaiIdbgz:tgHaHNavIdlaiIdlgO:tgAaANMM:rgCJbbbb9ETmbaCalaoaw2cdtfIdbMalaraw2cdtfIdb:taCaCM:vhmkaxJbbbZNhCasamNaPMhPaAamNaOMhOaHamNazMhzdnadTmbaDcdthvawcdthiindnalIdbgXaecwfIdbaP:tgxaxNaeIdbaz:tgmamNaeclfIdbaO:tgsasNMM:rgHMgQaC9ETmbJbbbbhAdnaHJbbbb9ETmbaQaC:taHaHM:vhAkaAaxNaPMhPaAasNaOMhOaAamNazMhzaXaCaHMMJbbbZNhCkaeavfhealaifhladcufgdmbkkabaCUdxabaPUdwabaOUdlabazUdbkjeeiu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwdnaiTmbawceawce0EhDarhiinaiaeadRbbcdtfydbBdbadcefhdaiclfhiaDcufgDmbkkabarawaladaoz:hjjjbarcj8Wf8Kjjjjbk:3lequ8JjjjjbcjP9Rgl8Kjjjjbcbhvalcjxfcbaiz:njjjb8AdndnadTmbcjehoaehrincuhwarhDcuhqavhkdninawakaoalcjxfaDcefRbbfRbb9RcFeGci6aoalcjxfaDRbbfRbb9RcFeGci6faoalcjxfaDcdfRbbfRbb9RcFeGci6fgxaq9mgmEhwdnammbaxce0mdkaxaqaxaq9kEhqaDcifhDadakcefgk9hmbkkaeawci2fgDcdfRbbhqaDcefRbbhxaDRbbhkaeavci2fgDcifaDawav9Rci2z:qjjjb8Aakalcjxffaocefgo86bbaxalcjxffao86bbaDcdfaq86bbaDcefax86bbaDak86bbaqalcjxffao86bbarcifhravcefgvad9hmbkalcFeaicetz:njjjbhoadci2gDceaDce0EhqcbhxindnaoaeRbbgkcetfgw8UebgDcu9kmbawax87ebaocjlfaxcdtfabakcdtfydbBdbaxhDaxcefhxkaeaD86bbaecefheaqcufgqmbkaxcdthDxekcbhDkabalcjlfaDz:mjjjb8AalcjPf8Kjjjjbk9teiucbcbyd11jjbgeabcifc98GfgbBd11jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd11jjbgeabcrfc94GfgbBd11jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd11jjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd11jjbfgdBd11jjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akk:;Deludndndnadch9pmbabaeSmdaeabadfgi9Rcbadcet9R0mekabaead;8qbbxekaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocd4cefciGgiTmbaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglcd4cefcrGgdTmbavadcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaiaeydzBdzaiaeydCBdCaiaeydKBdKaiaeyd3Bd3aecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaiaeRbe86beaiaeRbd86bdaiaeRbi86biaiaeRbl86blaiaeRbv86bvaiaeRbo86boaiaeRbr86braicwfhiaecwfhealc94fglmbkkabkkAebcjwkxebbbdbbbzNbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(l),{}).then(function(w){t=w.instance,t.exports.__wasm_call_ctors()});function i(w){for(var y=new Uint8Array(w.length),j=0;j<w.length;++j){var c=w.charCodeAt(j);y[j]=c>96?c-97:c>64?c-39:c+4}for(var p=0,j=0;j<w.length;++j)y[p++]=y[j]<60?e[y[j]]:(y[j]-60)*64+y[++j];return y.buffer.slice(0,p)}function A(w){if(!w)throw new Error("Assertion failed")}function o(w){return new Uint8Array(w.buffer,w.byteOffset,w.byteLength)}var f=48,s=16;function a(w,y){var j=w.meshlets[y*4+0],c=w.meshlets[y*4+1],p=w.meshlets[y*4+2],$=w.meshlets[y*4+3];return{vertices:w.vertices.subarray(j,j+p),triangles:w.triangles.subarray(c,c+$*3)}}function r(w,y,j,c,p,$,k){var b=t.exports.sbrk,h=t.exports.meshopt_buildMeshletsBound(w.length,p,$),_=b(h*s),q=b(h*p*4),g=b(h*$*3),d=b(w.byteLength),U=b(y.byteLength),X=new Uint8Array(t.exports.memory.buffer);X.set(o(w),d),X.set(o(y),U);var V=t.exports.meshopt_buildMeshlets(_,q,g,d,w.length,U,j,c,p,$,k);X=new Uint8Array(t.exports.memory.buffer);for(var N=X.subarray(_,_+V*s),Q=new Uint32Array(N.buffer,N.byteOffset,N.byteLength/4).slice(),H=0;H<V;++H){var T=Q[H*4+0],S=Q[H*4+1],j=Q[H*4+2],z=Q[H*4+3];t.exports.meshopt_optimizeMeshlet(q+T*4,g+S,z,j)}var ie=Q[(V-1)*4+0],me=Q[(V-1)*4+1],re=Q[(V-1)*4+2],pe=Q[(V-1)*4+3],W=ie+re,O=me+(pe*3+3&-4),ae={meshlets:Q,vertices:new Uint32Array(X.buffer,q,W).slice(),triangles:new Uint8Array(X.buffer,g,O*3).slice(),meshletCount:V};return b(_-b(0)),ae}function m(w){var y=new Float32Array(t.exports.memory.buffer,w,f/4);return{centerX:y[0],centerY:y[1],centerZ:y[2],radius:y[3],coneApexX:y[4],coneApexY:y[5],coneApexZ:y[6],coneAxisX:y[7],coneAxisY:y[8],coneAxisZ:y[9],coneCutoff:y[10]}}function u(w,y,j,c){var p=t.exports.sbrk,$=[],k=p(y.byteLength),b=p(w.vertices.byteLength),h=p(w.triangles.byteLength),_=p(f),q=new Uint8Array(t.exports.memory.buffer);q.set(o(y),k),q.set(o(w.vertices),b),q.set(o(w.triangles),h);for(var g=0;g<w.meshletCount;++g){var d=w.meshlets[g*4+0],U=w.meshlets[g*4+0+1],X=w.meshlets[g*4+0+3];t.exports.meshopt_computeMeshletBounds(_,b+d*4,h+U,X,k,j,c),$.push(m(_))}return p(k-p(0)),$}function Z(w,y,j,c){var p=t.exports.sbrk,$=p(f),k=p(w.byteLength),b=p(y.byteLength),h=new Uint8Array(t.exports.memory.buffer);h.set(o(w),k),h.set(o(y),b),t.exports.meshopt_computeClusterBounds($,k,w.length,b,j,c);var _=m($);return p($-p(0)),_}return{ready:n,supported:!0,buildMeshlets:function(w,y,j,c,p,$){A(w.length%3==0),A(y instanceof Float32Array),A(y.length%j==0),A(j>=3),A(c<=256||c>0),A(p<=512),A(p%4==0),$=$||0;var k=w.BYTES_PER_ELEMENT==4?w:new Uint32Array(w);return r(k,y,y.length/j,j*4,c,p,$)},computeClusterBounds:function(w,y,j){A(w.length%3==0),A(w.length/3<=512),A(y instanceof Float32Array),A(y.length%j==0),A(j>=3);var c=w.BYTES_PER_ELEMENT==4?w:new Uint32Array(w);return Z(c,y,y.length/j,j*4)},computeMeshletBounds:function(w,y,j){return A(w.meshletCount!=0),A(y instanceof Float32Array),A(y.length%j==0),A(j>=3),u(w,y,y.length/j,j*4)},extractMeshlet:function(w,y){return A(y>=0&&y<w.meshletCount),a(w,y)}}}();function bo(l,e=!1){let t=l[0].index!==null,n=new Set(Object.keys(l[0].attributes)),i=new Set(Object.keys(l[0].morphAttributes)),A={},o={},f=l[0].morphTargetsRelative,s=new Kt,a=0;for(let r=0;r<l.length;++r){let m=l[r],u=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let Z in m.attributes){if(!n.has(Z))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+'. All geometries must have compatible attributes; make sure "'+Z+'" attribute exists among all geometries, or in none of them.'),null;A[Z]===void 0&&(A[Z]=[]),A[Z].push(m.attributes[Z]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". Make sure all geometries have the same number of attributes."),null;if(f!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let Z in m.morphAttributes){if(!i.has(Z))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+".  .morphAttributes must be consistent throughout all geometries."),null;o[Z]===void 0&&(o[Z]=[]),o[Z].push(m.morphAttributes[Z])}if(e){let Z;if(t)Z=m.index.count;else if(m.attributes.position!==void 0)Z=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". The geometry must have either an index or a position attribute"),null;s.addGroup(a,Z,r),a+=Z}}if(t){let r=0,m=[];for(let u=0;u<l.length;++u){let Z=l[u].index;for(let w=0;w<Z.count;++w)m.push(Z.getX(w)+r);r+=l[u].attributes.position.count}s.setIndex(m)}for(let r in A){let m=E5(A[r]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+r+" attribute."),null;s.setAttribute(r,m)}for(let r in o){let m=o[r][0].length;if(m===0)break;s.morphAttributes=s.morphAttributes||{},s.morphAttributes[r]=[];for(let u=0;u<m;++u){let Z=[];for(let y=0;y<o[r].length;++y)Z.push(o[r][y][u]);let w=E5(Z);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+r+" morphAttribute."),null;s.morphAttributes[r].push(w)}}return s}function E5(l){let e,t,n,i=-1,A=0;for(let a=0;a<l.length;++a){let r=l[a];if(e===void 0&&(e=r.array.constructor),e!==r.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=r.itemSize),t!==r.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=r.normalized),n!==r.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=r.gpuType),i!==r.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;A+=r.count*t}let o=new e(A),f=new Mt(o,t,n),s=0;for(let a=0;a<l.length;++a){let r=l[a];if(r.isInterleavedBufferAttribute){let m=s/t;for(let u=0,Z=r.count;u<Z;u++)for(let w=0;w<t;w++){let y=r.getComponent(u,w);f.setComponent(u+m,w,y)}}else o.set(r.array,s);s+=r.count*t}return i!==void 0&&(f.gpuType=i),f}function Nr(l,e){if(e===m5)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),l;if(e===$o||e===Of){let t=l.getIndex();if(t===null){let o=[],f=l.getAttribute("position");if(f!==void 0){for(let s=0;s<f.count;s++)o.push(s);l.setIndex(o),t=l.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),l}let n=t.count-2,i=[];if(e===$o)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let A=l.clone();return A.setIndex(i),A.clearGroups(),A}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),l}var SA=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Or(t)}),this.register(function(t){return new Pr(t)}),this.register(function(t){return new sc(t)}),this.register(function(t){return new ac(t)}),this.register(function(t){return new rc(t)}),this.register(function(t){return new tc(t)}),this.register(function(t){return new nc(t)}),this.register(function(t){return new ic(t)}),this.register(function(t){return new lc(t)}),this.register(function(t){return new zr(t)}),this.register(function(t){return new Ac(t)}),this.register(function(t){return new ec(t)}),this.register(function(t){return new fc(t)}),this.register(function(t){return new oc(t)}),this.register(function(t){return new Fr(t)}),this.register(function(t){return new cc(t)}),this.register(function(t){return new mc(t)})}load(e,t,n,i){let A=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let a=cl.extractUrlBase(e);o=cl.resolveURL(a,this.path)}else o=cl.extractUrlBase(e);this.manager.itemStart(e);let f=function(a){i?i(a):console.error(a),A.manager.itemError(e),A.manager.itemEnd(e)},s=new ko(this.manager);s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(a){try{A.parse(a,o,function(r){t(r),A.manager.itemEnd(e)},f)}catch(r){f(r)}},n,f)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let A,o={},f={},s=new TextDecoder;if(typeof e=="string")A=JSON.parse(e);else if(e instanceof ArrayBuffer)if(s.decode(new Uint8Array(e,0,4))===W5){try{o[Zt.KHR_BINARY_GLTF]=new uc(e)}catch(m){i&&i(m);return}A=JSON.parse(o[Zt.KHR_BINARY_GLTF].content)}else A=JSON.parse(s.decode(e));else A=e;if(A.asset===void 0||A.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let a=new $c(A,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});a.fileLoader.setRequestHeader(this.requestHeader);for(let r=0;r<this.pluginCallbacks.length;r++){let m=this.pluginCallbacks[r](a);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),f[m.name]=m,o[m.name]=!0}if(A.extensionsUsed)for(let r=0;r<A.extensionsUsed.length;++r){let m=A.extensionsUsed[r],u=A.extensionsRequired||[];switch(m){case Zt.KHR_MATERIALS_UNLIT:o[m]=new Lr;break;case Zt.KHR_DRACO_MESH_COMPRESSION:o[m]=new wc(A,this.dracoLoader);break;case Zt.KHR_TEXTURE_TRANSFORM:o[m]=new jc;break;case Zt.KHR_MESH_QUANTIZATION:o[m]=new Zc;break;default:u.indexOf(m)>=0&&f[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}a.setExtensions(o),a.setPlugins(f),a.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,A){n.parse(e,t,i,A)})}};function h8(){let l={};return{get:function(e){return l[e]},add:function(e,t){l[e]=t},remove:function(e){delete l[e]},removeAll:function(){l={}}}}var Zt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fr=class{constructor(e){this.parser=e,this.name=Zt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let A=t[n];A.extensions&&A.extensions[this.name]&&A.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,A.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let A=t.json,s=((A.extensions&&A.extensions[this.name]||{}).lights||[])[e],a,r=new Ue(16777215);s.color!==void 0&&r.setRGB(s.color[0],s.color[1],s.color[2],hn);let m=s.range!==void 0?s.range:0;switch(s.type){case"directional":a=new oi(r),a.target.position.set(0,0,-1),a.add(a.target);break;case"point":a=new Hi(r),a.distance=m;break;case"spot":a=new JA(r),a.distance=m,s.spot=s.spot||{},s.spot.innerConeAngle=s.spot.innerConeAngle!==void 0?s.spot.innerConeAngle:0,s.spot.outerConeAngle=s.spot.outerConeAngle!==void 0?s.spot.outerConeAngle:Math.PI/4,a.angle=s.spot.outerConeAngle,a.penumbra=1-s.spot.innerConeAngle/s.spot.outerConeAngle,a.target.position.set(0,0,-1),a.add(a.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+s.type)}return a.position.set(0,0,0),a.decay=2,Ki(a,s),s.intensity!==void 0&&(a.intensity=s.intensity),a.name=t.createUniqueName(s.name||"light_"+e),i=Promise.resolve(a),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,A=n.json.nodes[e],f=(A.extensions&&A.extensions[this.name]||{}).light;return f===void 0?null:this._loadLight(f).then(function(s){return n._getNodeRef(t.cache,f,s)})}},Lr=class{constructor(){this.name=Zt.KHR_MATERIALS_UNLIT}getMaterialType(){return st}extendParams(e,t,n){let i=[];e.color=new Ue(1,1,1),e.opacity=1;let A=t.pbrMetallicRoughness;if(A){if(Array.isArray(A.baseColorFactor)){let o=A.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],hn),e.opacity=o[3]}A.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",A.baseColorTexture,pt))}return Promise.all(i)}},zr=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let A=i.extensions[this.name].emissiveStrength;return A!==void 0&&(t.emissiveIntensity=A),Promise.resolve()}},Or=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let A=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&A.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&A.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(A.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let f=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(f,f)}return Promise.all(A)}},Pr=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let A=i.extensions[this.name];return t.dispersion=A.dispersion!==void 0?A.dispersion:0,Promise.resolve()}},ec=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let A=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&A.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&A.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(A)}},tc=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let A=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let f=o.sheenColorFactor;t.sheenColor.setRGB(f[0],f[1],f[2],hn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&A.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,pt)),o.sheenRoughnessTexture!==void 0&&A.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(A)}},nc=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let A=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&A.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(A)}},ic=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let A=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&A.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let f=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(f[0],f[1],f[2],hn),Promise.all(A)}},lc=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let A=i.extensions[this.name];return t.ior=A.ior!==void 0?A.ior:1.5,Promise.resolve()}},Ac=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let A=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&A.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let f=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(f[0],f[1],f[2],hn),o.specularColorTexture!==void 0&&A.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,pt)),Promise.all(A)}},oc=class{constructor(e){this.parser=e,this.name=Zt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let A=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&A.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(A)}},fc=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let A=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&A.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(A)}},sc=class{constructor(e){this.parser=e,this.name=Zt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let A=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,A.source,o)}},ac=class{constructor(e){this.parser=e,this.name=Zt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,A=i.textures[e];if(!A.extensions||!A.extensions[t])return null;let o=A.extensions[t],f=i.images[o.source],s=n.textureLoader;if(f.uri){let a=n.options.manager.getHandler(f.uri);a!==null&&(s=a)}return this.detectSupport().then(function(a){if(a)return n.loadTextureImage(e,o.source,s);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},rc=class{constructor(e){this.parser=e,this.name=Zt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,A=i.textures[e];if(!A.extensions||!A.extensions[t])return null;let o=A.extensions[t],f=i.images[o.source],s=n.textureLoader;if(f.uri){let a=n.options.manager.getHandler(f.uri);a!==null&&(s=a)}return this.detectSupport().then(function(a){if(a)return n.loadTextureImage(e,o.source,s);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},cc=class{constructor(e){this.name=Zt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],A=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return A.then(function(f){let s=i.byteOffset||0,a=i.byteLength||0,r=i.count,m=i.byteStride,u=new Uint8Array(f,s,a);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(r,m,u,i.mode,i.filter).then(function(Z){return Z.buffer}):o.ready.then(function(){let Z=new ArrayBuffer(r*m);return o.decodeGltfBuffer(new Uint8Array(Z),r,m,u,i.mode,i.filter),Z})})}else return null}},mc=class{constructor(e){this.name=Zt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let a of i.primitives)if(a.mode!==Dn.TRIANGLES&&a.mode!==Dn.TRIANGLE_STRIP&&a.mode!==Dn.TRIANGLE_FAN&&a.mode!==void 0)return null;let o=n.extensions[this.name].attributes,f=[],s={};for(let a in o)f.push(this.parser.getDependency("accessor",o[a]).then(r=>(s[a]=r,s[a])));return f.length<1?null:(f.push(this.parser.createNodeMesh(e)),Promise.all(f).then(a=>{let r=a.pop(),m=r.isGroup?r.children:[r],u=a[0].count,Z=[];for(let w of m){let y=new We,j=new v,c=new vn,p=new v(1,1,1),$=new Mn(w.geometry,w.material,u);for(let k=0;k<u;k++)s.TRANSLATION&&j.fromBufferAttribute(s.TRANSLATION,k),s.ROTATION&&c.fromBufferAttribute(s.ROTATION,k),s.SCALE&&p.fromBufferAttribute(s.SCALE,k),$.setMatrixAt(k,y.compose(j,c,p));for(let k in s)if(k==="_COLOR_0"){let b=s[k];$.instanceColor=new vi(b.array,b.itemSize,b.normalized)}else k!=="TRANSLATION"&&k!=="ROTATION"&&k!=="SCALE"&&w.geometry.setAttribute(k,s[k]);vt.prototype.copy.call($,w),this.parser.assignFinalMaterial($),Z.push($)}return r.isGroup?(r.clear(),r.add(...Z),r):Z[0]}))}},W5="glTF",Ro=12,K5={JSON:1313821514,BIN:5130562},uc=class{constructor(e){this.name=Zt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ro),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==W5)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ro,A=new DataView(e,Ro),o=0;for(;o<i;){let f=A.getUint32(o,!0);o+=4;let s=A.getUint32(o,!0);if(o+=4,s===K5.JSON){let a=new Uint8Array(e,Ro+o,f);this.content=n.decode(a)}else if(s===K5.BIN){let a=Ro+o;this.body=e.slice(a,a+f)}o+=f}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},wc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Zt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,A=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,f={},s={},a={};for(let r in o){let m=kc[r]||r.toLowerCase();f[m]=o[r]}for(let r in e.attributes){let m=kc[r]||r.toLowerCase();if(o[r]!==void 0){let u=n.accessors[e.attributes[r]],Z=HA[u.componentType];a[m]=Z.name,s[m]=u.normalized===!0}}return t.getDependency("bufferView",A).then(function(r){return new Promise(function(m,u){i.decodeDracoFile(r,function(Z){for(let w in Z.attributes){let y=Z.attributes[w],j=s[w];j!==void 0&&(y.normalized=j)}m(Z)},f,a,hn,u)})})}},jc=class{constructor(){this.name=Zt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Zc=class{constructor(){this.name=Zt.KHR_MESH_QUANTIZATION}},fs=class extends fl{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,A=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[A+o];return t}interpolate_(e,t,n,i){let A=this.resultBuffer,o=this.sampleValues,f=this.valueSize,s=f*2,a=f*3,r=i-t,m=(n-t)/r,u=m*m,Z=u*m,w=e*a,y=w-a,j=-2*Z+3*u,c=Z-u,p=1-j,$=c-u+m;for(let k=0;k!==f;k++){let b=o[y+k+f],h=o[y+k+s]*r,_=o[w+k+f],q=o[w+k]*r;A[k]=p*b+$*h+j*_+c*q}return A}},g8=new vn,yc=class extends fs{interpolate_(e,t,n,i){let A=super.interpolate_(e,t,n,i);return g8.fromArray(A).normalize().toArray(A),A}},Dn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},HA={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},G5={9728:kn,9729:Lt,9984:Br,9985:Ao,9986:aA,9987:ui},T5={33071:bi,33648:mo,10497:wi},Wr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ul={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},d8={CUBICSPLINE:void 0,LINEAR:dA,STEP:gA},Yr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _8(l){return l.DefaultMaterial===void 0&&(l.DefaultMaterial=new Nn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Kn})),l.DefaultMaterial}function Vl(l,e,t){for(let n in t.extensions)l[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ki(l,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(l.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function B8(l,e,t){let n=!1,i=!1,A=!1;for(let a=0,r=e.length;a<r;a++){let m=e[a];if(m.POSITION!==void 0&&(n=!0),m.NORMAL!==void 0&&(i=!0),m.COLOR_0!==void 0&&(A=!0),n&&i&&A)break}if(!n&&!i&&!A)return Promise.resolve(l);let o=[],f=[],s=[];for(let a=0,r=e.length;a<r;a++){let m=e[a];if(n){let u=m.POSITION!==void 0?t.getDependency("accessor",m.POSITION):l.attributes.position;o.push(u)}if(i){let u=m.NORMAL!==void 0?t.getDependency("accessor",m.NORMAL):l.attributes.normal;f.push(u)}if(A){let u=m.COLOR_0!==void 0?t.getDependency("accessor",m.COLOR_0):l.attributes.color;s.push(u)}}return Promise.all([Promise.all(o),Promise.all(f),Promise.all(s)]).then(function(a){let r=a[0],m=a[1],u=a[2];return n&&(l.morphAttributes.position=r),i&&(l.morphAttributes.normal=m),A&&(l.morphAttributes.color=u),l.morphTargetsRelative=!0,l})}function b8(l,e){if(l.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)l.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(l.morphTargetInfluences.length===t.length){l.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)l.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function R8(l){let e,t=l.extensions&&l.extensions[Zt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dr(t.attributes):e=l.indices+":"+Dr(l.attributes)+":"+l.mode,l.targets!==void 0)for(let n=0,i=l.targets.length;n<i;n++)e+=":"+Dr(l.targets[n]);return e}function Dr(l){let e="",t=Object.keys(l).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+l[t[n]]+";";return e}function pc(l){switch(l){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function q8(l){return l.search(/\.jpe?g($|\?)/i)>0||l.search(/^data\:image\/jpeg/)===0?"image/jpeg":l.search(/\.webp($|\?)/i)>0||l.search(/^data\:image\/webp/)===0?"image/webp":l.search(/\.ktx2($|\?)/i)>0||l.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var U8=new We,$c=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new h8,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,A=!1,o=-1;if(typeof navigator<"u"){let f=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(f)===!0;let s=f.match(/Version\/(\d+)/);i=n&&s?parseInt(s[1],10):-1,A=f.indexOf("Firefox")>-1,o=A?f.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||A&&o<98?this.textureLoader=new rl(this.options.manager):this.textureLoader=new Yf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ko(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,A=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let f={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Vl(A,f,i),Ki(f,i),Promise.all(n._invokeAll(function(s){return s.afterRoot&&s.afterRoot(f)})).then(function(){for(let s of f.scenes)s.updateMatrixWorld();e(f)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,A=t.length;i<A;i++){let o=t[i].joints;for(let f=0,s=o.length;f<s;f++)e[o[f]].isBone=!0}for(let i=0,A=e.length;i<A;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),A=(o,f)=>{let s=this.associations.get(o);s!=null&&this.associations.set(f,s);for(let[a,r]of o.children.entries())A(r,f.children[a])};return A(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let A=e(t[i]);A&&n.push(A)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(A){return A.loadNode&&A.loadNode(t)});break;case"mesh":i=this._invokeOne(function(A){return A.loadMesh&&A.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(A){return A.loadBufferView&&A.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(A){return A.loadMaterial&&A.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(A){return A.loadTexture&&A.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(A){return A.loadAnimation&&A.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(A){return A!=this&&A.getDependency&&A.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(A,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Zt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(A,o){n.load(cl.resolveURL(t.uri,i.path),A,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,A=t.byteOffset||0;return n.slice(A,A+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Wr[i.type],f=HA[i.componentType],s=i.normalized===!0,a=new f(i.count*o);return Promise.resolve(new Mt(a,o,s))}let A=[];return i.bufferView!==void 0?A.push(this.getDependency("bufferView",i.bufferView)):A.push(null),i.sparse!==void 0&&(A.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),A.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(A).then(function(o){let f=o[0],s=Wr[i.type],a=HA[i.componentType],r=a.BYTES_PER_ELEMENT,m=r*s,u=i.byteOffset||0,Z=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,w=i.normalized===!0,y,j;if(Z&&Z!==m){let c=Math.floor(u/Z),p="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+c+":"+i.count,$=t.cache.get(p);$||(y=new a(f,c*Z,i.count*Z/r),$=new qA(y,Z/r),t.cache.add(p,$)),j=new Ml($,s,u%Z/r,w)}else f===null?y=new a(i.count*s):y=new a(f,u,i.count*s),j=new Mt(y,s,w);if(i.sparse!==void 0){let c=Wr.SCALAR,p=HA[i.sparse.indices.componentType],$=i.sparse.indices.byteOffset||0,k=i.sparse.values.byteOffset||0,b=new p(o[1],$,i.sparse.count*c),h=new a(o[2],k,i.sparse.count*s);f!==null&&(j=new Mt(j.array.slice(),j.itemSize,j.normalized)),j.normalized=!1;for(let _=0,q=b.length;_<q;_++){let g=b[_];if(j.setX(g,h[_*s]),s>=2&&j.setY(g,h[_*s+1]),s>=3&&j.setZ(g,h[_*s+2]),s>=4&&j.setW(g,h[_*s+3]),s>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}j.normalized=w}return j})}loadTexture(e){let t=this.json,n=this.options,A=t.textures[e].source,o=t.images[A],f=this.textureLoader;if(o.uri){let s=n.manager.getHandler(o.uri);s!==null&&(f=s)}return this.loadTextureImage(e,A,f)}loadTextureImage(e,t,n){let i=this,A=this.json,o=A.textures[e],f=A.images[t],s=(f.uri||f.bufferView)+":"+o.sampler;if(this.textureCache[s])return this.textureCache[s];let a=this.loadImageSource(t,n).then(function(r){r.flipY=!1,r.name=o.name||f.name||"",r.name===""&&typeof f.uri=="string"&&f.uri.startsWith("data:image/")===!1&&(r.name=f.uri);let u=(A.samplers||{})[o.sampler]||{};return r.magFilter=G5[u.magFilter]||Lt,r.minFilter=G5[u.minFilter]||ui,r.wrapS=T5[u.wrapS]||wi,r.wrapT=T5[u.wrapT]||wi,r.generateMipmaps=!r.isCompressedTexture&&r.minFilter!==kn&&r.minFilter!==Lt,i.associations.set(r,{textures:e}),r}).catch(function(){return null});return this.textureCache[s]=a,a}loadImageSource(e,t){let n=this,i=this.json,A=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());let o=i.images[e],f=self.URL||self.webkitURL,s=o.uri||"",a=!1;if(o.bufferView!==void 0)s=n.getDependency("bufferView",o.bufferView).then(function(m){a=!0;let u=new Blob([m],{type:o.mimeType});return s=f.createObjectURL(u),s});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let r=Promise.resolve(s).then(function(m){return new Promise(function(u,Z){let w=u;t.isImageBitmapLoader===!0&&(w=function(y){let j=new rn(y);j.needsUpdate=!0,u(j)}),t.load(cl.resolveURL(m,A.path),w,void 0,Z)})}).then(function(m){return a===!0&&f.revokeObjectURL(s),Ki(m,o),m.userData.mimeType=o.mimeType||q8(o.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",s),m});return this.sourceCache[e]=r,r}assignTexture(e,t,n,i){let A=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),A.extensions[Zt.KHR_TEXTURE_TRANSFORM]){let f=n.extensions!==void 0?n.extensions[Zt.KHR_TEXTURE_TRANSFORM]:void 0;if(f){let s=A.associations.get(o);o=A.extensions[Zt.KHR_TEXTURE_TRANSFORM].extendTexture(o,f),A.associations.set(o,s)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,A=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let f="PointsMaterial:"+n.uuid,s=this.cache.get(f);s||(s=new yo,pn.prototype.copy.call(s,n),s.color.copy(n.color),s.map=n.map,s.sizeAttenuation=!1,this.cache.add(f,s)),n=s}else if(e.isLine){let f="LineBasicMaterial:"+n.uuid,s=this.cache.get(f);s||(s=new Zo,pn.prototype.copy.call(s,n),s.color.copy(n.color),s.map=n.map,this.cache.add(f,s)),n=s}if(i||A||o){let f="ClonedMaterial:"+n.uuid+":";i&&(f+="derivative-tangents:"),A&&(f+="vertex-colors:"),o&&(f+="flat-shading:");let s=this.cache.get(f);s||(s=n.clone(),A&&(s.vertexColors=!0),o&&(s.flatShading=!0),i&&(s.normalScale&&(s.normalScale.y*=-1),s.clearcoatNormalScale&&(s.clearcoatNormalScale.y*=-1)),this.cache.add(f,s),this.associations.set(s,this.associations.get(n))),n=s}e.material=n}getMaterialType(){return Nn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,A=n.materials[e],o,f={},s=A.extensions||{},a=[];if(s[Zt.KHR_MATERIALS_UNLIT]){let m=i[Zt.KHR_MATERIALS_UNLIT];o=m.getMaterialType(),a.push(m.extendParams(f,A,t))}else{let m=A.pbrMetallicRoughness||{};if(f.color=new Ue(1,1,1),f.opacity=1,Array.isArray(m.baseColorFactor)){let u=m.baseColorFactor;f.color.setRGB(u[0],u[1],u[2],hn),f.opacity=u[3]}m.baseColorTexture!==void 0&&a.push(t.assignTexture(f,"map",m.baseColorTexture,pt)),f.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,f.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(a.push(t.assignTexture(f,"metalnessMap",m.metallicRoughnessTexture)),a.push(t.assignTexture(f,"roughnessMap",m.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),a.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,f)})))}A.doubleSided===!0&&(f.side=ti);let r=A.alphaMode||Yr.OPAQUE;if(r===Yr.BLEND?(f.transparent=!0,f.depthWrite=!1):(f.transparent=!1,r===Yr.MASK&&(f.alphaTest=A.alphaCutoff!==void 0?A.alphaCutoff:.5)),A.normalTexture!==void 0&&o!==st&&(a.push(t.assignTexture(f,"normalMap",A.normalTexture)),f.normalScale=new Me(1,1),A.normalTexture.scale!==void 0)){let m=A.normalTexture.scale;f.normalScale.set(m,m)}if(A.occlusionTexture!==void 0&&o!==st&&(a.push(t.assignTexture(f,"aoMap",A.occlusionTexture)),A.occlusionTexture.strength!==void 0&&(f.aoMapIntensity=A.occlusionTexture.strength)),A.emissiveFactor!==void 0&&o!==st){let m=A.emissiveFactor;f.emissive=new Ue().setRGB(m[0],m[1],m[2],hn)}return A.emissiveTexture!==void 0&&o!==st&&a.push(t.assignTexture(f,"emissiveMap",A.emissiveTexture,pt)),Promise.all(a).then(function(){let m=new o(f);return A.name&&(m.name=A.name),Ki(m,A),t.associations.set(m,{materials:e}),A.extensions&&Vl(i,m,A),m})}createUniqueName(e){let t=Jt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function A(f){return n[Zt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(f,t).then(function(s){return N5(s,f,t)})}let o=[];for(let f=0,s=e.length;f<s;f++){let a=e[f],r=R8(a),m=i[r];if(m)o.push(m.promise);else{let u;a.extensions&&a.extensions[Zt.KHR_DRACO_MESH_COMPRESSION]?u=A(a):u=N5(new Kt,a,t),i[r]={primitive:a,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,A=n.meshes[e],o=A.primitives,f=[];for(let s=0,a=o.length;s<a;s++){let r=o[s].material===void 0?_8(this.cache):this.getDependency("material",o[s].material);f.push(r)}return f.push(t.loadGeometries(o)),Promise.all(f).then(function(s){let a=s.slice(0,s.length-1),r=s[s.length-1],m=[];for(let Z=0,w=r.length;Z<w;Z++){let y=r[Z],j=o[Z],c,p=a[Z];if(j.mode===Dn.TRIANGLES||j.mode===Dn.TRIANGLE_STRIP||j.mode===Dn.TRIANGLE_FAN||j.mode===void 0)c=A.isSkinnedMesh===!0?new Vf(y,p):new ft(y,p),c.isSkinnedMesh===!0&&c.normalizeSkinWeights(),j.mode===Dn.TRIANGLE_STRIP?c.geometry=Nr(c.geometry,Of):j.mode===Dn.TRIANGLE_FAN&&(c.geometry=Nr(c.geometry,$o));else if(j.mode===Dn.LINES)c=new Cf(y,p);else if(j.mode===Dn.LINE_STRIP)c=new MA(y,p);else if(j.mode===Dn.LINE_LOOP)c=new Ef(y,p);else if(j.mode===Dn.POINTS)c=new Kf(y,p);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+j.mode);Object.keys(c.geometry.morphAttributes).length>0&&b8(c,A),c.name=t.createUniqueName(A.name||"mesh_"+e),Ki(c,A),j.extensions&&Vl(i,c,j),t.assignFinalMaterial(c),m.push(c)}for(let Z=0,w=m.length;Z<w;Z++)t.associations.set(m[Z],{meshes:e,primitives:Z});if(m.length===1)return A.extensions&&Vl(i,m[0],A),m[0];let u=new Yt;A.extensions&&Vl(i,u,A),t.associations.set(u,{meshes:e});for(let Z=0,w=m.length;Z<w;Z++)u.add(m[Z]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xt(Qt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ll(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,A=t.joints.length;i<A;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let A=i.pop(),o=i,f=[],s=[];for(let a=0,r=o.length;a<r;a++){let m=o[a];if(m){f.push(m);let u=new We;A!==null&&u.fromArray(A.array,a*16),s.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[a])}return new xf(f,s)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],A=i.name?i.name:"animation_"+e,o=[],f=[],s=[],a=[],r=[];for(let m=0,u=i.channels.length;m<u;m++){let Z=i.channels[m],w=i.samplers[Z.sampler],y=Z.target,j=y.node,c=i.parameters!==void 0?i.parameters[w.input]:w.input,p=i.parameters!==void 0?i.parameters[w.output]:w.output;y.node!==void 0&&(o.push(this.getDependency("node",j)),f.push(this.getDependency("accessor",c)),s.push(this.getDependency("accessor",p)),a.push(w),r.push(y))}return Promise.all([Promise.all(o),Promise.all(f),Promise.all(s),Promise.all(a),Promise.all(r)]).then(function(m){let u=m[0],Z=m[1],w=m[2],y=m[3],j=m[4],c=[];for(let p=0,$=u.length;p<$;p++){let k=u[p],b=Z[p],h=w[p],_=y[p],q=j[p];if(k===void 0)continue;k.updateMatrix&&k.updateMatrix();let g=n._createAnimationTracks(k,b,h,_,q);if(g)for(let d=0;d<g.length;d++)c.push(g[d])}return new vA(A,void 0,c)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(A){let o=n._getNodeRef(n.meshCache,i.mesh,A);return i.weights!==void 0&&o.traverse(function(f){if(f.isMesh)for(let s=0,a=i.weights.length;s<a;s++)f.morphTargetInfluences[s]=i.weights[s]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],A=n._loadNodeShallow(e),o=[],f=i.children||[];for(let a=0,r=f.length;a<r;a++)o.push(n.getDependency("node",f[a]));let s=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([A,Promise.all(o),s]).then(function(a){let r=a[0],m=a[1],u=a[2];u!==null&&r.traverse(function(Z){Z.isSkinnedMesh&&Z.bind(u,U8)});for(let Z=0,w=m.length;Z<w;Z++)r.add(m[Z]);return r})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let A=t.nodes[e],o=A.name?i.createUniqueName(A.name):"",f=[],s=i._invokeOne(function(a){return a.createNodeMesh&&a.createNodeMesh(e)});return s&&f.push(s),A.camera!==void 0&&f.push(i.getDependency("camera",A.camera).then(function(a){return i._getNodeRef(i.cameraCache,A.camera,a)})),i._invokeAll(function(a){return a.createNodeAttachment&&a.createNodeAttachment(e)}).forEach(function(a){f.push(a)}),this.nodeCache[e]=Promise.all(f).then(function(a){let r;if(A.isBone===!0?r=new jo:a.length>1?r=new Yt:a.length===1?r=a[0]:r=new vt,r!==a[0])for(let m=0,u=a.length;m<u;m++)r.add(a[m]);if(A.name&&(r.userData.name=A.name,r.name=o),Ki(r,A),A.extensions&&Vl(n,r,A),A.matrix!==void 0){let m=new We;m.fromArray(A.matrix),r.applyMatrix4(m)}else A.translation!==void 0&&r.position.fromArray(A.translation),A.rotation!==void 0&&r.quaternion.fromArray(A.rotation),A.scale!==void 0&&r.scale.fromArray(A.scale);return i.associations.has(r)||i.associations.set(r,{}),i.associations.get(r).nodes=e,r}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,A=new Yt;n.name&&(A.name=i.createUniqueName(n.name)),Ki(A,n),n.extensions&&Vl(t,A,n);let o=n.nodes||[],f=[];for(let s=0,a=o.length;s<a;s++)f.push(i.getDependency("node",o[s]));return Promise.all(f).then(function(s){for(let r=0,m=s.length;r<m;r++)A.add(s[r]);let a=r=>{let m=new Map;for(let[u,Z]of i.associations)(u instanceof pn||u instanceof rn)&&m.set(u,Z);return r.traverse(u=>{let Z=i.associations.get(u);Z!=null&&m.set(u,Z)}),m};return i.associations=a(A),A})}_createAnimationTracks(e,t,n,i,A){let o=[],f=e.name?e.name:e.uuid,s=[];ul[A.path]===ul.weights?e.traverse(function(u){u.morphTargetInfluences&&s.push(u.name?u.name:u.uuid)}):s.push(f);let a;switch(ul[A.path]){case ul.weights:a=Ji;break;case ul.rotation:a=Vi;break;case ul.position:case ul.scale:a=Xi;break;default:switch(n.itemSize){case 1:a=Ji;break;case 2:case 3:default:a=Xi;break}break}let r=i.interpolation!==void 0?d8[i.interpolation]:dA,m=this._getArrayFromAccessor(n);for(let u=0,Z=s.length;u<Z;u++){let w=new a(s[u]+"."+ul[A.path],t.array,m,r);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(w),o.push(w)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=pc(t.constructor),i=new Float32Array(t.length);for(let A=0,o=t.length;A<o;A++)i[A]=t[A]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Vi?yc:fs;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function M8(l,e,t){let n=e.attributes,i=new Gn;if(n.POSITION!==void 0){let f=t.json.accessors[n.POSITION],s=f.min,a=f.max;if(s!==void 0&&a!==void 0){if(i.set(new v(s[0],s[1],s[2]),new v(a[0],a[1],a[2])),f.normalized){let r=pc(HA[f.componentType]);i.min.multiplyScalar(r),i.max.multiplyScalar(r)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let A=e.targets;if(A!==void 0){let f=new v,s=new v;for(let a=0,r=A.length;a<r;a++){let m=A[a];if(m.POSITION!==void 0){let u=t.json.accessors[m.POSITION],Z=u.min,w=u.max;if(Z!==void 0&&w!==void 0){if(s.setX(Math.max(Math.abs(Z[0]),Math.abs(w[0]))),s.setY(Math.max(Math.abs(Z[1]),Math.abs(w[1]))),s.setZ(Math.max(Math.abs(Z[2]),Math.abs(w[2]))),u.normalized){let y=pc(HA[u.componentType]);s.multiplyScalar(y)}f.max(s)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(f)}l.boundingBox=i;let o=new Un;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,l.boundingSphere=o}function N5(l,e,t){let n=e.attributes,i=[];function A(o,f){return t.getDependency("accessor",o).then(function(s){l.setAttribute(f,s)})}for(let o in n){let f=kc[o]||o.toLowerCase();f in l.attributes||i.push(A(n[o],f))}if(e.indices!==void 0&&!l.index){let o=t.getDependency("accessor",e.indices).then(function(f){l.setIndex(f)});i.push(o)}return kt.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${kt.workingColorSpace}" not supported.`),Ki(l,e),M8(l,e,t),Promise.all(i).then(function(){return e.targets!==void 0?B8(l,e.targets,t):l})}var qo=new v;function Fn(l,e,t,n,i,A){let o=2*Math.PI*i/4,f=Math.max(A-2*i,0),s=Math.PI/4;qo.copy(e),qo[n]=0,qo.normalize();let a=.5*o/(o+f),r=1-qo.angleTo(l)/s;return Math.sign(qo[t])===1?r*a:f/(o+f)+a+a*(1-r)}var ss=class extends $n{constructor(e=1,t=1,n=1,i=2,A=.1){if(i=i*2+1,A=Math.min(e/2,t/2,n/2,A),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let f=new v,s=new v,a=new v(e,t,n).divideScalar(2).subScalar(A),r=this.attributes.position.array,m=this.attributes.normal.array,u=this.attributes.uv.array,Z=r.length/6,w=new v,y=.5/i;for(let j=0,c=0;j<r.length;j+=3,c+=2)switch(f.fromArray(r,j),s.copy(f),s.x-=Math.sign(s.x)*y,s.y-=Math.sign(s.y)*y,s.z-=Math.sign(s.z)*y,s.normalize(),r[j+0]=a.x*Math.sign(f.x)+s.x*A,r[j+1]=a.y*Math.sign(f.y)+s.y*A,r[j+2]=a.z*Math.sign(f.z)+s.z*A,m[j+0]=s.x,m[j+1]=s.y,m[j+2]=s.z,Math.floor(j/Z)){case 0:w.set(1,0,0),u[c+0]=Fn(w,s,"z","y",A,n),u[c+1]=1-Fn(w,s,"y","z",A,t);break;case 1:w.set(-1,0,0),u[c+0]=1-Fn(w,s,"z","y",A,n),u[c+1]=1-Fn(w,s,"y","z",A,t);break;case 2:w.set(0,1,0),u[c+0]=1-Fn(w,s,"x","z",A,e),u[c+1]=Fn(w,s,"z","x",A,n);break;case 3:w.set(0,-1,0),u[c+0]=1-Fn(w,s,"x","z",A,e),u[c+1]=1-Fn(w,s,"z","x",A,n);break;case 4:w.set(0,0,1),u[c+0]=1-Fn(w,s,"x","y",A,e),u[c+1]=1-Fn(w,s,"y","x",A,t);break;case 5:w.set(0,0,-1),u[c+0]=Fn(w,s,"x","y",A,e),u[c+1]=1-Fn(w,s,"y","x",A,t);break}}};var Y5="./assets/plasma-pistol-74JQN4GJ.glb";var D5="./assets/pulse-smg-CMUPYHCO.glb";var F5="./assets/railgun-YGM57UT7.glb";var L5="./assets/energy-blade-JQYOJPC4.glb";var z5="./assets/quadcopter-drone-DM3VMP4G.glb";var O5="./assets/sport-motorcycle-I7I3EKRC.glb";var P5="./assets/cafe-racer-P2UCPK5H.glb";var Uo="./assets/soldier-5WWVCBQ3.glb";var eu="./assets/glass-office-tower-VJNMEBHD.glb";var tu="./assets/residential-tower-ZHL7Z2NE.glb";var nu="./assets/hotel-tower-V5T5MX6R.glb";var mn=v,wl=Math.PI,iu=Qt.clamp,hc=Qt.lerp,In=(l,e=0,t=0,n=0)=>{let i=new Yt;return l.add(i),i.position.set(e,t,n),i},zt=new ss(1,1,1,2,.22),si=new ol(.5,14,10),Xl=(l,e=24)=>new Qn({color:l,shininess:e,specular:4474714}),Dt=Xl(1382439,9),Zi=Xl(3159619),wn=Xl(4344165,72),ai=new st({color:3862510});function mt(l,e,t,n,i,A,o,f,s){let a=new ft(e,t);return a.scale.set(o,f,s),a.position.set(n,i,A),l.add(a),a}function rs(l){l.updateMatrix();let e=new Map;for(let t of[...l.children]){if(!t.isMesh)continue;t.updateMatrix();let n=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();n.applyMatrix4(t.matrix),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(n),l.remove(t)}for(let[t,n]of e)l.add(new ft(bo(n),t))}function gc(l,e){let t=e;mt(l,si,Dt,.029*t,0,.018,.059,.104,.103),mt(l,zt,Zi,.034*t,-.006,.021,.041,.087,.086);for(let n=0;n<4;n++){let i=.034-n*.022,A=-.025+n*.002;mt(l,si,Dt,t*.026,i,A,.034,.024,.062).rotation.y=t*.28,mt(l,si,Dt,t*.002,i,A-.023,.056,.023,.027).rotation.z=.035,mt(l,si,Zi,-t*.02,i,A-.01,.022,.021,.037),mt(l,zt,wn,.045*t,i,A+.015,.018,.018,.028)}mt(l,si,Dt,-t*.021,.026,.019,.031,.038,.085).rotation.x=.41,mt(l,si,Zi,-t*.022,.041,-.015,.027,.026,.052).rotation.x=.15,mt(l,zt,wn,t*.056,0,.031,.016,.073,.056).rotation.z=.08*t,mt(l,zt,ai,t*.064,.002,.037,.004,.042,.005),mt(l,si,Dt,.021*t,-.016,.061,.088,.092,.089),rs(l)}function dc(l){let e=In(l),t=(n,i,A,o,f)=>mt(e,new Qi(n,i,o-A,16),f,0,(o+A)/2,0,1,1,1);t(.068,.038,0,1,Zi),t(.046,.045,.025,.15,Dt),t(.048,.047,.15,.168,ai),t(.061,.049,.17,.55,wn);for(let n of[-1,1])mt(e,zt,Dt,.052*n,.39,0,.014,.31,.055),mt(e,zt,ai,.061*n,.42,0,.004,.095,.007);mt(e,zt,Zi,0,.35,.052,.057,.27,.019);for(let n=0;n<5;n++)mt(e,zt,Dt,0,.24+n*.048,.064,.048,.017,.006);for(let n=0;n<4;n++)t(.06+n*.003,.059+n*.003,.58+n*.09,.62+n*.09,Dt);return rs(e),e}function _c(l,e,t){let n=t.clone().sub(e);l.position.copy(e),l.scale.y=n.length(),l.quaternion.setFromUnitVectors(new mn(0,1,0),n.normalize())}function K8(l){return l.traverse(e=>{if(!e.isMesh)return;let t=e.material;/Energy|Light_|LED/.test(t.name)?e.material=new st({color:t.name.includes("Orange")?16746301:t.name.includes("Violet")?11434751:t.name.includes("Red")?16717377:6355967}):e.isSkinnedMesh||(e.material=new Qn({color:/Tyre|Tread|Sidewall/.test(t.name)?1381659:/Engine_Black|Cast_Black|Carbon|Seat_Black/.test(t.name)?2500144:t.name==="Seat_Brown"?8340530:t.name==="SciFi_White"?5399418:t.name==="SciFi_Grey"?3160392:t.name==="Paint_White"?7702169:t.color,map:t.map,side:t.side,shininess:48,specular:5264490,transparent:t.transparent,opacity:t.opacity}))}),l}var as=new SA;function G8(l,e){function t(n){let i=[];for(let A of[...n.children]){if(!A.isMesh){t(A);continue}A.updateMatrix();let o=A.geometry.clone().applyMatrix4(A.matrix),f=new Kt;for(let m of["position","normal"]){let u=o.attributes[m],Z=new Float32Array(u.count*3);for(let w=0;w<u.count;w++)Z.set([u.getX(w),u.getY(w),u.getZ(w)],w*3);f.setAttribute(m,new Mt(Z,3))}let s=A.material.color,a=f.attributes.position.count,r=new Float32Array(a*3);for(let m=0;m<a;m++)s.toArray(r,m*3);f.setAttribute("color",new Mt(r,3)),f.setIndex(o.index),i.push(f),n.remove(A)}if(i.length){let A=bo(i),[o]=xA.simplify(new Uint32Array(A.index.array),A.attributes.position.array,3,Math.max(3,3*Math.round(A.index.count*e/3)),.012);A.setIndex(new Mt(o,1)),n.add(new ft(A,new Qn({vertexColors:!0,specular:4343650,shininess:44})))}}t(l)}async function lu(){await xA.ready;let e=(await Promise.all([Y5,D5,F5,L5,z5,O5,P5,Uo,eu,tu,nu].map(t=>typeof t=="string"?as.loadAsync(t):as.parseAsync(t.buffer,"")))).map(t=>K8(t.scene));for(let t of[5,6])G8(e[t],.26);for(let t of[8,9,10])e[t].traverse(n=>{if(!n.isMesh)return;let i=n.material;n.material=new Wn({color:i.color,map:i.map})});return{patrol:await(typeof Uo=="string"?as.loadAsync(Uo):as.parseAsync(Uo.buffer,"")),arms:T8(e.slice(0,4)),quad:e[4],bikes:e.slice(5,7),rider:e[7],towers:e.slice(8)}}function T8(l){let e=new Ul,t=new xt(58,1,.018,4);e.add(new vl(3553144,1511737,.14));for(let[g,d,U,X]of[[8448767,-2,2,-1],[16728694,2,.5,-1],[16771793,-1,3,4]]){let V=new oi(g,2.4);V.position.set(d,U,X),e.add(V)}let n=In(e),i=In(n),A=In(n),o=dc(e),f=dc(e);gc(i,1),gc(A,-1);let s=[],a=[],r=[];for(let[g,d]of l.entries()){let U=In(n);s.push(U),U.add(d);let X=[1.29,1,.82,1][g];U.scale.setScalar(X),d.rotation.y=wl,d.position.set(0,[-.072,-.065,-.056,-.13][g],[-.077,-.074,-.037,0][g]);let V=d.getObjectByName(g===0?"Power_Cell":"Drum_Cell");g===2&&(V=In(d,0,.08,.07),mt(V,zt,wn,0,-.028,0,.055,.115,.06),mt(V,zt,ai,0,-.067,0,.056,.009,.061)),a.push(V?{cell:V,base:V.position.clone()}:null);let N=In(U,0,[.071,.089,.126,0][g],[-.258,-.335,-.725,0][g]);r.push(N)}for(let[g,d]of s.slice(0,3).entries()){let U=[.027,.18,.28][g],X=[.103,.133,.167][g];for(let V of[-1,1])mt(d,zt,Dt,V*.014,X,U,.009,.016,.026),mt(d,zt,ai,V*.014,X+.004,U+.014,.006,.004,.001)}let m=In(s[0]);mt(m,zt,Dt,0,.065,.027,.042,.045,.011),mt(m,zt,wn,0,.067,.034,.034,.033,.006),mt(m,zt,ai,0,.062,.038,.018,.002,.002);for(let g of[-1,1]){for(let d=0;d<7;d++)mt(m,zt,Dt,g*.0205,.067,.016-d*.005,.003,.033,.0023).rotation.x=-.27;mt(m,zt,wn,g*.02,.087,-.09,.004,.007,.14),mt(m,zt,Dt,g*.021,.055,-.153,.004,.031,.051);for(let d=0;d<4;d++)mt(m,zt,Zi,g*.024,.055,-.14-d*.01,.004,.02,.006)}for(let g=0;g<10;g++)mt(m,zt,Dt,0,.095,-.035-g*.01,.03,.005,.006);rs(m);let u=In(n),Z=new st({color:16773045,transparent:!0,blending:Hn,depthWrite:!1});for(let g=0;g<7;g++)mt(u,si,Z,0,0,-.04,.018,.018,.18).rotation.set(Math.sin(g*2)*.42,Math.cos(g*2)*.42,0);let w=new Hi(16741416,0,1.5);n.add(w);let y=2,j=0,c=0,p=0,$=0,k=0,b=[new mn(-.029,-.019,.012),new mn(-.012,.038,-.22),new mn(-.012,.032,-.32),new mn(-.028,-.096,0)];function h(){y=0}function _(g,d,U,X,V,N,Q){U!==c&&(p=1,y=2,c=U);let H=U===3;j=Qt.damp(j,V&&!N&&!H?1:0,16,g),$+=g*(X?10:2);let T=Math.exp(-y*18)*[1,.63,1.4,0][U],S=H?Math.sin(wl*iu(y/.35,0,1)):0,z=N>0?1-N/1.52:0,ie=(Ke,Te)=>Qt.smoothstep(z,Ke,Te),me=ie(0,.22)-ie(.78,1),re=ie(.24,.43)-ie(.53,.73),pe=ie(.04,.23)-ie(.73,.92);if(k>0&&z>0)for(let[Ke,Te]of[[.25,380],[.69,620],[.84,870]])k<Ke&&z>=Ke&&Q(Te,.079,92);k=z;let W=(X?.009:.0015)*(1-j),O=Math.sin($)*W,ae=[-.438,-.52,-.674,-.415][U],se=[-.17,-.202,-.247,-.154][U];n.position.set(hc([.142,.159,.185,.185][U],0,j)+O+.016*me-.39*S,hc(se,[-.116,-.204,-.209,-.13][U],j)+Math.sin($*2)*W*.53+.089*me-.19*Math.sin(p*wl*.5)+T*.015+.052*S,ae+.053*T+.027*me-.015*j),n.rotation.order="YXZ",n.rotation.set((H?-.54:.082)*(1-j)+T*.166+.31*me+.43*S,(H?0:.19)*(1-j)+.69*me,-.045*(1-j)-.63*me+.035*T+1.56*S),s.forEach((Ke,Te)=>Ke.visible=Te===U),m.position.z=T*.018+Math.sin(Math.PI*ie(.79,.94))*.028;let we=a[U];we&&(we.cell.position.copy(we.base),we.cell.position.y-=re*.28,we.cell.position.x+=re*.105,we.cell.visible=z<.45||z>.5);let he=b[U],Je=new mn(-.014,[-.098,-.06,-.039,0][U],[-.006,-.1,-.086,0][U]);A.position.copy(he).lerp(Je,pe),A.position.y-=re*.264,A.position.x-=re*.11,A.rotation.set(hc(U===0?-.35:-.82,.12,pe),-.12,.12),n.updateMatrixWorld(!0),_c(f,i.localToWorld(new mn(.024,-.024,.064)),new mn(.36,-.36,.025)),_c(o,A.localToWorld(new mn(-.03,-.02,.055)),new mn(-.26,-.36,.04));let Pe=r[U].position.clone().multiplyScalar(s[U].scale.x);return u.position.copy(Pe),w.position.copy(Pe),u.visible=y<.052&&!H,u.rotation.z=d*103,u.scale.setScalar(.85+.38*Math.sin(d*194)),Z.color.set([16767620,7208959,11959807,16777215][U]),w.color.copy(Z.color),w.intensity=u.visible?.54:0,y+=g,p=Math.max(0,p-g*5),j}function q(g,d){t.aspect=d,t.fov=58-j*8,t.updateProjectionMatrix(),g.autoClear=!1,g.clearDepth(),g.render(e,t),g.autoClear=!0}return{update:_,render:q,shoot:h}}function Au(l,e){let t=e.clone();l.add(t),t.scale.setScalar(3),t.position.y=-.52;let n=[];t.traverse(A=>{A.name.startsWith("Rotor_")&&n.push(A)});let i=mt(t,si,new st({color:16717372}),0,.111,.15,.064,.052,.034);l.userData.run=(A,o,f)=>{l.rotation.order="YXZ",l.rotation.y=Math.atan2(f.x-l.position.x,f.z-l.position.z),t.rotation.z=.095*Math.sin(o*3+l.id),t.rotation.x=.06*Math.cos(o*4),n.forEach((s,a)=>s.rotation.y+=(a%2?1:-1)*A*76),i.material.color.set(l.delay>3?5636095:l.delay<.35?16777132:16716600)}}function ou(l){l.rotation.y=wl,l.position.set(0,-.093,.32),l.scale.setScalar(.94);let e=t=>l.getObjectByName(t);e("Spine").rotation.x=.46,e("Chest").rotation.x=.34,e("Neck").rotation.x=-.53,e("Head").rotation.x=-.25;for(let t of["L","R"]){let n=t==="L"?1:-1;e("UpperLeg_"+t).rotation.set(-1.31,0,.29*n),e("LowerLeg_"+t).rotation.x=1.72,e("Foot_"+t).rotation.x=-.23,e("UpperArm_"+t).rotation.set(-1.74,.04*n,-.4*n),e("LowerArm_"+t).rotation.set(-.68,.12*n,-.23*n)}}function fu(l,e){let t=In(l);t.add(e),e.rotation.y=wl;let n=["Wheel_Front","Wheel_Rear"].map(f=>e.getObjectByName(f)),i=e.getObjectByName("Side_Stand"),A=e.getObjectByName("Fork"),o=0;l.userData.body=t,l.userData.move=(f,s,a)=>{o=Qt.damp(o,a*iu(s/25,-.4,1)*.45,7,f),t.rotation.z=-o,A.rotation.y=-a*.19,i.visible=!1,n.forEach(r=>r.rotation.x+=s*f/.315)},l.userData.stop=()=>{t.rotation.z=0,A.rotation.y=0,i.visible=!0,o=0}}function su(l){let e=new Ul,t=new xt(68,1,.016,6),n=In(e),i=In(e),A=In(n,0,-.355,-.61),o=In(i,0,-.231,-.64),f=new st({color:16724583}),s=new st({color:15203327}),a=Xl(790812,18),r=Xl(7831435,80),m=Xl(1646126,16),u=Xl(10361397,68),Z=new oi(16760215,2.5);Z.position.set(-1,2,3);let w=new oi(4579327,2.3);w.position.set(1,2,-3);let y=new oi(16725606,1.6);y.position.set(-3,1,-2),e.add(new vl(3553144,1511737,.14),Z,w,y);let j=(Q,H,...T)=>mt(Q,zt,H,...T);function c(Q,H,T,S,z){let ie=new mn(...S),me=new mn(...z).sub(ie),re=ie.addScaledVector(me,.5),pe=mt(Q,new Qi(T,T,me.length(),12),H,...re.toArray(),1,1,1);return pe.quaternion.setFromUnitVectors(new mn(0,1,0),me.normalize()),pe}let p=(Q,H,T,S,z,ie,me,re=2*wl)=>mt(Q,new Tf(ie,me,12,64,re),H,T,S,z,1,1,1);j(n,a,0,-.504,-1.14,3.6,.42,.52),j(n,m,0,-.415,-.96,3.34,.147,.205),j(n,wn,0,-.414,-.854,3.3,.024,.029),j(n,ai,0,-.393,-.856,3.3,.006,.022),j(n,m,0,.746,-.986,3.65,.31,.3),j(n,Dt,0,.598,-.976,3.5,.025,.089),j(n,a,0,-.343,-.994,.598,.245,.21),j(n,wn,0,-.226,-.973,.579,.024,.142),j(n,Dt,0,-.216,-.976,.596,.018,.146);for(let Q of[-1,1]){let H=Q;c(n,a,.075,[H*1.53,.73,-1.21],[H*.94,-.38,-1.02]),c(n,wn,.017,[H*1.45,.72,-1.21],[H*.878,-.38,-1.02]),j(n,Dt,H*.594,-.35,-.87,.415,.1,.099);for(let T=0;T<5;T++)j(n,wn,H*.594,-.382+T*.015,-.816,.385,.005,.017);for(let T of[-1,1])j(n,r,H*.594+T*.148,-.351,-.804,.006,.065,.009);for(let T=0;T<12;T++)j(n,T%4?Zi:wn,H*(.344+T*.043),-.292,-1.13,.016,.006,.13)}for(let Q=-2;Q<=2;Q++)j(n,a,Q*.061,-.439,-.75,.055,.031,.018),j(n,Q===0?f:ai,Q*.061,-.439,-.739,.02,.003,.003);for(let Q=0;Q<58;Q++){let H=Q*2*wl/58;j(A,Zi,Math.cos(H)*.17,Math.sin(H)*.17,.021,.008,.0016,.001).rotation.z=H+1}p(n,r,-.341,-.383,-.802,.032,.004),p(n,f,-.341,-.383,-.801,.025,.002),p(A,Dt,0,0,0,.179,.023),p(A,wn,0,0,.021,.179,.0016),p(A,f,0,0,.001,.179,.024,.116).rotation.z=1.513;for(let Q of[-1,1]){j(A,wn,Q*.102,0,0,.164,.043,.024).rotation.z=Q*.21,j(A,a,Q*.107,.004,.014,.074,.03,.01);for(let H=0;H<3;H++)j(A,H===1?ai:Zi,Q*(.083+H*.018),.006,.02,.014,.008,.004);c(A,r,.009,[Q*.045,-.035,0],[Q*.075,-.158,0]),j(A,r,Q*.129,.02,-.047,.038,.146,.009)}j(A,m,0,0,.014,.162,.115,.052),j(A,wn,0,0,.044,.078,.044,.009);for(let Q=-1;Q<=1;Q++)j(A,ai,Q*.014,0,.05,.008,.02,.003).rotation.z=-.45;mt(i,si,u,0,-.396,-.41,.478,.361,.57),mt(i,si,m,0,-.388,-.414,.146,.365,.552),mt(i,new Qi(.055,.055,.021,32),Dt,0,-.205,-.42,1,1,1),p(i,r,0,-.194,-.42,.049,.006).rotation.x=-wl/2,j(i,wn,0,-.19,-.42,.047,.007,.02);for(let Q of[-1,1]){c(o,r,.018,[0,-.045,0],[Q*.197,.007,0]),c(o,wn,.019,[Q*.19,.007,0],[Q*.431,.027,.058]),c(o,Dt,.025,[Q*.285,.015,.03],[Q*.452,.026,.069]),c(o,r,.014,[Q*.245,.004,0],[Q*.27,-.26,-.075]),c(o,r,.006,[Q*.26,.025,.01],[Q*.42,.061,-.015]),j(o,Dt,Q*.254,.012,.025,.065,.075,.066),j(o,Q===1?f:ai,Q*.254,.031,.06,.033,.016,.008),j(o,Zi,Q*.25,.005,.06,.042,.014,.009);for(let T=0;T<3;T++)c(o,r,.007,[Q*(.135+.019*T),-.013,-.016],[Q*(.135+.019*T),-.013,.025]);let H=new Al(new mn(Q*.28,.013,.011),new mn(Q*.21,.133,-.105),new mn(Q*.068,-.09,-.11));mt(o,new IA(H,14,.006,7,!1),a,0,0,0,1,1,1)}j(o,wn,0,-.052,.011,.294,.064,.043),j(o,a,0,.015,-.067,.277,.14,.046),j(o,r,0,.081,-.063,.245,.009,.049);for(let Q of[o,A,i,n])rs(Q);let $=document.createElement("canvas");$.width=640,$.height=240;let k=$.getContext("2d"),b=new cn($);b.colorSpace=pt,b.minFilter=Lt,b.generateMipmaps=!1;let h=new st({map:b});mt(n,new Ht(.31,.117),h,0,-.298,-.84,1,1,1),mt(o,new Ht(.252,.109),h,0,.016,-.042,1,1,1);let _=[-1,1].map(Q=>{let H=In(e);return gc(H,Q),{s:Q,hand:H,arm:dc(e)}}),q=new cn(l);q.colorSpace=pt,q.minFilter=Lt,q.generateMipmaps=!1;let g=j(n,Dt,.529,-.328,-.787,.297,.269,.052);g.rotation.y=-.28;let d=mt(n,new Ht(.222,.222),new st({map:q}),.519,-.33,-.75,1,1,1);d.rotation.y=-.28;let U=0,X=!1;function V(Q,H,T,S,z,ie,me,re,pe,W){let O=T>=2;i.visible=O,n.visible=!O;let ae=O?o:A;A.rotation.z=-z*1.36,o.rotation.y=-z*.157,o.rotation.z=-z*.064,u.color.setHex(T===2?11083058:1529934),f.color.setHex(T===1?1372154:16725341);let se=.0012*Math.sin(H*38)*Math.min(1,Math.abs(S)/14);e.position.y=se,e.updateMatrixWorld(!0);for(let{s:we,hand:he,arm:Je}of _){he.parent!==ae&&ae.add(he),he.position.set(we*(O?.35:.16),O?.014:.042,O?.05:.001),he.rotation.set(O?-.47:0,O?-.19*we:.15*we,O?we*1.57:-we*.13),he.scale.setScalar(O?1.15:1.14);let Pe=he.localToWorld(new mn(.027*we,-.019,.058));Pe.y-=se,_c(Je,Pe,new mn(we*(O?.485:.35),-.52,.07))}if(U-=Q,X=U<=0,U<=0){U=.075,q.needsUpdate=!0,k.fillStyle="#060d16",k.fillRect(0,0,640,240);let we=pe?"#ff4a57":W?"#ffb43e":"#41fbfa";k.fillStyle="#162d45",k.fillRect(0,0,640,10);for(let he=0;he<38;he++)k.fillStyle=he>re*38?"#1d334b":he>31?"#ff4169":we,k.fillRect(18+he*16,20,12,25);k.textAlign="center",k.font="italic 900 119px Arial",k.fillStyle="white",k.fillText(String(Math.round(Math.abs(S)*3.6)).padStart(3,"0"),318,169),k.fillStyle=we,k.font="bold 29px monospace",k.fillText("KM/H",319,214),k.font="bold 67px monospace",k.fillText(me,106,150),k.font="bold 28px monospace",k.fillText("GEAR",106,184),k.fillText(pe?"BRAKE":W?"BOOST":["AERO","GT-12","R / 9","CAFE"][T],545,99),k.fillText(String(Math.round(re*85)*100),530,146),k.fillText("RPM",530,181),b.needsUpdate=!0}}function N(Q,H){t.aspect=H,t.fov=H<1.45?75:68,t.updateProjectionMatrix(),Q.autoClear=!1,Q.clearDepth(),Q.render(e,t),Q.autoClear=!0}return{render:N,update:V,car:n,get refreshGPS(){return X}}}var au="./assets/ads-IZIGVVYK.png";var ru="./assets/worn_asphaltDiffuse-WYW7TQT5.jpg";var cu="./assets/worn_asphaltnor_gl-5N4ORD5G.jpg";var mu="./assets/concrete_wall_004Diffuse-5WD47AWD.jpg";var uu="./assets/concrete_tile_facadeDiffuse-NDN5DTDN.jpg";var wu="./assets/rectangular_pavingDiffuse-YOA2DSOA.jpg";var ju="./assets/rectangular_facade_tilesDiffuse-7VKUEYBT.jpg";var Zu="./assets/faces-72QSU4BJ.png";var Bc,cs=(l,e,t)=>{let n=document.createElement("canvas");n.width=l,n.height=e,t(n.getContext("2d"));let i=new cn(n);return i.colorSpace=pt,i.anisotropy=4,i.wrapS=i.wrapT=wi,i};function yu(l,e){let t=[0,1,2,3,1][e],n=Bc.width/2,i=cs(1024,512,A=>{A.drawImage(l.image,0,0,1024,512);let o=document.createElement("canvas");o.width=1024,o.height=512;let f=o.getContext("2d");f.drawImage(Bc,t%2*n+4,Math.floor(t/2)*n+4,n-8,n-8,372,198,280,231),f.globalCompositeOperation="destination-in",f.save(),f.translate(512,302),f.scale(1.22,1.07);let s=f.createRadialGradient(0,0,65,0,0,114);s.addColorStop(0,"white"),s.addColorStop(.47,"#fffffff7"),s.addColorStop(1,"#ffffff00"),f.fillStyle=s,f.fillRect(-130,-130,260,260),f.restore(),A.drawImage(o,0,0)});return i.flipY=!1,i.anisotropy=2,i}async function ku(){let[l,e,t,n,i,A,o]=await Promise.all([ru,cu,mu,uu,wu,ju,Zu].map(w=>new rl().loadAsync(w)));Bc=o.image;for(let w of[l,e,t,n,i,A])w.wrapS=w.wrapT=wi,w.anisotropy=4,w!==e&&(w.colorSpace=pt);let f=301;function s(){return f=f*16807%2147483647,f/2147483647}let a=[n,t,A,t].map((w,y)=>{let j=cs(512,1024,c=>{for(let k=0;k<2;k++)c.drawImage(w.image,0,512*k,512,512);c.fillStyle=["#0c1b32c9","#0c1228dc","#171a2cc5","#182137d9"][y],c.fillRect(0,0,512,1024);let p=[128,64,128,85.34][y],$=128;for(let k=0;k<8;k++)for(let b=0;b<512;b+=p){let h=b+(y===1?2:8),_=k*$+8,q=p-(y===1?4:16),g=y===2?68:98;c.fillStyle="#060916",c.fillRect(h-3,_-3,q+6,g+6);let d=s()>.68,U=s()>.5?"#ffd196":"#7ad6ff",X=c.createLinearGradient(h,_,h,_+g);X.addColorStop(0,d?U:"#253656"),X.addColorStop(1,d?"#343449":"#0e172f"),c.fillStyle=X,c.fillRect(h,_,q,g),c.save(),c.beginPath(),c.rect(h,_,q,g),c.clip();let V=_+g*.81,N=h+q*.5;c.fillStyle="#07132aac",c.fillRect(h,V,q,g),c.fillStyle="#0b12295c",c.beginPath(),c.moveTo(h,_),c.lineTo(h+q*.18,_+13),c.lineTo(h+q*.18,V-7),c.lineTo(h,V),c.fill(),d&&(c.fillStyle="#fffbe8da",c.fillRect(h+q*.23,_+11,q*.54,2),c.fillStyle="#ffffff66",c.fillRect(h+q*.31,_+17,q*.38,1));for(let S=0;S<3;S++){let z=h+q*(.06+S*.32),ie=q*.24;c.fillStyle="#091224cf",c.fillRect(z,V-18,ie,3),c.fillRect(z+2,V-16,2,16),c.fillRect(z+2,V-30,ie*.7,9),c.fillRect(z+ie*.35,V-22,2,5),d&&S===1&&(c.fillStyle="#8cf4ff99",c.fillRect(z+3,V-29,ie*.7-2,7))}let Q=Math.floor(s()*14);for(let S=0;S<Q;S++)c.fillStyle="#0a162b88",c.fillRect(h,_+S*4,q,3),c.fillStyle="#bbdfff33",c.fillRect(h,_+S*4,q,1);let H=c.createLinearGradient(h,_,h+q,_+g*.45);H.addColorStop(0,"#779dda05"),H.addColorStop(.46,"#82bdff32"),H.addColorStop(.47,"#537dad18"),H.addColorStop(1,"#11244526"),c.fillStyle=H,c.fillRect(h,_,q,g);let T=c.createLinearGradient(h,_+g*.4,h,_+g);T.addColorStop(0,"#10163300"),T.addColorStop(1,y%2?"#ff27812e":"#16cbff30"),c.fillStyle=T,c.fillRect(h,_,q,g),c.fillStyle="#091324",c.fillRect(N-2,_,4,g),c.fillRect(h,_+g*.73,q,4),c.fillStyle="#9dbce277",c.fillRect(N+2,_,1,g),c.fillRect(h,_+g*.73+4,q,1),c.restore(),c.fillStyle="#9da9bd66",c.fillRect(h-3,_+g+3,q+6,2)}});return new st({map:j})}),r=[t,n,A].map((w,y)=>{let j=cs(2048,256,c=>{for(let $=0;$<8;$++)c.drawImage(w.image,$*256,0,256,256);c.fillStyle="#10203880",c.fillRect(0,0,2048,256);for(let $=0;$<8;$++){let k=$*256+12;if(c.fillStyle="#060e16",c.fillRect(k,11,232,230),(y+$)%4===0){c.globalAlpha=.38,c.drawImage(t.image,k+3,18,226,218),c.globalAlpha=1;for(let _=16;_<240;_+=7)c.fillStyle="#050916",c.fillRect(k+3,_,226,2),c.fillStyle="#7891ae",c.fillRect(k+3,_+2,226,1);continue}let b=["#ffad6c","#80cfff","#ff6688"][y],h=c.createLinearGradient(0,20,0,241);h.addColorStop(0,b),h.addColorStop(.4,"#293144"),h.addColorStop(1,"#080c19"),c.fillStyle=h,c.fillRect(k+4,15,224,219),c.fillStyle="#1c2436",c.beginPath(),c.moveTo(k+4,15),c.lineTo(k+42,78),c.lineTo(k+42,210),c.lineTo(k+4,233),c.fill();for(let _=0;_<3;_++){c.fillStyle="#181826",c.fillRect(k+44,105+_*34,180,6);for(let q=0;q<21;q++){c.fillStyle=["#cf9563","#8ca7be","#302632","#40688a","#ffbbbb"][Math.floor(s()*5)];let g=8+s()*19;c.fillRect(k+46+q*8,105+_*34-g,4+s()*4,g)}}c.fillStyle="#fff6da",c.fillRect(k+35,36,160,5),c.fillRect(k+62,59,106,3),c.fillStyle="#12213a66",c.fillRect(k,15,232,225),c.fillStyle="#111827",c.fillRect(k+72,14,7,224),c.fillRect(k+156,14,7,224),c.fillRect(k,49,232,6),c.fillStyle="#bac7d3",c.fillRect(k+146,136,3,32)}let p=c.createLinearGradient(0,0,0,256);p.addColorStop(0,"#00081ae6"),p.addColorStop(.34,"#06103011"),p.addColorStop(1,"#000712b8"),c.fillStyle=p,c.fillRect(0,0,2048,256)});return new st({map:j})}),m=cs(1536,1536,w=>{w.scale(1.5,1.5);for(let y=0;y<4;y++)for(let j=0;j<4;j++)w.drawImage(i.image,y*256,j*256,256,256);w.fillStyle="#0e192da6",w.fillRect(0,0,1024,1024);for(let y=0;y<4;y++){let j=w.createLinearGradient(0,0,0,78);j.addColorStop(0,"#04071a11"),j.addColorStop(.8,"#010513e8"),j.addColorStop(1,"#03091cff"),w.fillStyle=j,w.fillRect(0,0,1024,78);for(let c of[159,865]){let p=w.createRadialGradient(c,0,0,c,0,120);p.addColorStop(0,"#ffb36a85"),p.addColorStop(1,"#ffc07400"),w.fillStyle=p,w.fillRect(c-120,0,240,120),w.fillStyle="#040918c0",w.beginPath(),w.moveTo(c-4,8),w.lineTo(c+4,8),w.lineTo(c+37,72),w.lineTo(c+22,72),w.fill()}w.translate(1024,0),w.rotate(Math.PI/2)}}),u=new st({map:m});t.repeat.set(5,1);let Z=new Wn({map:t,color:5662598});return{asphalt:l,normal:e,shops:r,facades:a,sidewalk:u,cladding:Z}}function pu(l){let e=new Map,t=new Map,n=l.clone();return $u(l,n,function(i,A){e.set(A,i),t.set(i,A)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let A=i,o=e.get(i),f=o.skeleton.bones;A.skeleton=o.skeleton.clone(),A.bindMatrix.copy(o.bindMatrix),A.skeleton.bones=f.map(function(s){return t.get(s)}),A.bind(A.skeleton,A.bindMatrix)}),n}function $u(l,e,t){t(l,e);for(let n=0;n<l.children.length;n++)$u(l.children[n],e.children[n],t)}var hu="./assets/v12-grand-coupe-CF7IHP4S.glb";var gu="./assets/hypercar-WLS3N7HG.glb";var du="./assets/casual-man-5YNUHCYJ.glb";var _u="./assets/casual-woman-LZL43A6H.glb";var Bu="./assets/business-man-5YBI2UPZ.glb";var bu="./assets/business-woman-XXOHZCZL.glb";var Ru="./assets/doctor-ZBNP72S2.glb";var bc=new Map,Mu=[],Iu=[],vu=[],Qu=[],qu=[],Rc=new Map;function Ju(l,e,t){Qu.push({g:l,color:e,type:t})}function Vu(l,e,t){let n={g:l,n:e===11&&t?4:!t&&e===13?5:e%4,npc:t};t?vu.push(n):l.userData.person=n}function oZ(l,e){let{position:t}=l.attributes,[n]=xA.simplify(new Uint32Array(l.index.array),t.array,3,Math.max(3,Math.floor(l.index.count*e/3)*3),.08);return l.setIndex(new Mt(n,1)),l}function fZ(){let l=document.createElement("canvas");l.width=512,l.height=256;let e=l.getContext("2d"),t=e.createLinearGradient(0,0,0,256);["#101730","#22213a","#7d99af","#18243b","#070816"].forEach((i,A)=>t.addColorStop(A*.25,i)),e.fillStyle=t,e.fillRect(0,0,512,256);for(let i=0;i<50;i++)e.fillStyle=["#e5faff","#ef2178","#18c8ff","#151424"][i%4],e.fillRect(i*73%512,70+i*17%56,2+i%6,i%3?32:7);let n=new cn(l);return n.mapping=co,n.colorSpace=pt,n}function sZ(l,e,t){let n=new Map,i=new Yt;l.scene.updateMatrixWorld(!0),l.scene.traverse(A=>{if(!A.isMesh)return;let o=A.material,f=o.name;if(/^(Seat|Skin|Carpet|Speaker|Belt|Pedal|Damper|Spring|Steering|Headliner|Screens|Trim|Lens$|Lamp_Wall|Bolt|Wiper|Pad|Chassis)/.test(f)||e&&/Steel|Caliper|Under|Seal|Tread|Sidewall|Arch|Frit|Mirror|Gap|Cast|Exhaust/.test(f))return;let s=A.geometry.clone().applyMatrix4(A.matrixWorld);for(let[y,j]of Object.entries(s.attributes))if(j.isInterleavedBufferAttribute){let c=new Float32Array(j.count*j.itemSize);for(let p=0;p<j.count;p++)for(let $=0;$<j.itemSize;$++)c[p*j.itemSize+$]=j.getComponent(p,$);s.setAttribute(y,new Mt(c,j.itemSize))}let r=f.startsWith("Paint_")&&f!=="Paint_Black"?"paint":f==="Glass"?"window":/LED|Lens_Red/.test(f)?f.includes("Red")?"brake":"head":!e&&o.map?f:"base",m=!e&&A.parent.name.startsWith("Wheel_")?A.parent:null;m&&(r=m.name,s.translate(-m.position.x,-m.position.y,-m.position.z));let u=/Tyre|Tread|Sidewall/.test(f)?new Ue(1250332):r==="base"||m?o.color:new Ue(16777215),Z=s.attributes.position.count,w=new Float32Array(Z*3);for(let y=0;y<Z;y++)u.toArray(w,y*3);for(let y of Object.keys(s.attributes))["position","normal","uv"].includes(y)||s.deleteAttribute(y);s.attributes.uv||s.setAttribute("uv",new Mt(new Float32Array(Z*2),2)),s.setAttribute("color",new Mt(w,3)),n.has(r)||n.set(r,{parts:[],mat:o,axle:m}),n.get(r).parts.push(s)});for(let[A,{parts:o,mat:f,axle:s}]of n){let a=oZ(bo(o),e?.055:A==="paint"?.72:.29),r=A==="paint"?ns(t,16777215):A==="window"?new Qn({color:A==="window"?726825:16777215,envMap:t,reflectivity:A==="window"?.48:.24,combine:dr,shininess:84,specular:8947882}):A==="base"||s?new Qn({vertexColors:!0,shininess:22}):["head","brake"].includes(A)?new st({color:A==="head"?15400959:16718137}):new Wn({map:f.map,color:f.color});(A==="head"||A==="brake")&&(r.toneMapped=!1,r.color.multiplyScalar(5)),A==="paint"&&Tr(a);let m=new ft(a,r);m.castShadow=A==="paint",m.name=A,s&&m.position.copy(s.position),i.add(m)}return i.rotation.y=Math.PI,i}function Uu(l,e){return l.scene.traverse(t=>{if(!t.isMesh)return;let n=t.material;if(n.name.startsWith("Face_")){let i=t.geometry=t.geometry.clone(),A=i.attributes.position;i.computeBoundingBox();let o=i.boundingBox.min.y,f=i.boundingBox.max.y-o;for(let s=0;s<A.count;s++){let a=(A.getY(s)-o)/f,r=1+.21*Math.exp(-Math.pow((a-.19)/.155,2));A.setX(s,A.getX(s)*r)}i.computeVertexNormals()}t.material=n.name.startsWith("Face_")?new Qn({map:yu(n.map,e),specular:2299923,shininess:17,emissive:1181959}):new Wn({map:n.map,color:n.color,side:n.side}),t.material.userData.fabric=/Suit_|Knit_|Tee_|Camo/.test(n.name),t.frustumCulled=!1}),l}function aZ(l){let e=Iu[l.n],t=pu(e.scene),n=new Df(t),i=["#4b75a0","#972e4a","#ffb047","#459888","#625c8c","#ee7443"],A=i[(qu.length*7+l.n)%i.length];t.traverse(s=>{s.isMesh&&s.material.userData.fabric&&(s.material=s.material.clone(),s.material.color.set(A))});let o=e.animations.find(s=>s.name===(l.npc?"Idle":"Walk"));n.clipAction(o).play();let f={model:t,mixer:n,period:o.duration,clips:e.animations,state:o.name};return qu.push(f),f}function qc(l,e,t,n="Walk"){let i=l.userData.person;if(!i)return;let A=i.n+(i.npc?10:0);if(!i.unit){let o=Rc.get(A)||[];Rc.set(A,o),i.unit=o.pop()||aZ(i),l.add(i.unit.model)}if(!i.npc&&i.unit.state!==n){let o=i.unit,f=o.clips.find(s=>s.name===n)||o.clips.find(s=>s.name==="Walk");o.mixer.stopAllAction(),o.mixer.clipAction(f).play(),o.state=n,i.last=null}t>18&&(e=Math.floor(e*10)/10),e!==i.last&&i.unit.mixer.setTime(e),i.last=e}function ms(l){let e=l.userData.person;e?.unit&&(l.remove(e.unit.model),Rc.get(e.n).push(e.unit),e.unit=null,e.last=null)}function Xu(l,e){for(let t of vu)t.g.visible=t.g.position.distanceToSquared(l.position)<38**2,t.g.visible&&(t.g.userData.person=t,qc(t.g,e+t.n,0));for(let t of Qu){if(!t.g.visible)continue;let n=t.g.position.distanceToSquared(l.position);if(n>95**2)continue;let i=t.type*2+(n>(t.g.userData.unit?7:11)**2?1:0);if(t.lamp&&t.lamp.material.color.setHex(t.g.userData.braking?16737086:13109800).multiplyScalar(t.g.userData.braking?7:3),t.idx===i)continue;t.model&&t.g.remove(t.model),t.idx=i,t.lods??=[],t.model=t.lods[i]??=Mu[i].clone();let A=t.model.getObjectByName("paint");if(A){if(!bc.has(t.color)){let f=A.material.clone();f.color.set(t.color),bc.set(t.color,f)}A.material=bc.get(t.color)}t.g.add(t.model),t.lamp=t.model.getObjectByName("brake"),t.lamp&&!t.lamp.userData.unique&&(t.lamp.material=t.lamp.material.clone(),t.lamp.userData.unique=!0);let o=t.model.children.filter(f=>f.name.startsWith("Wheel_"));t.g.userData.roll=(f,s,a)=>{for(let r of o)r.rotation.order="YXZ",r.rotation.x+=s*f/.33,r.rotation.y=r.name.startsWith("Wheel_F")?-a*.33:0}}}async function xu(l){await xA.ready;let e=new SA,t=fZ(),n=await Promise.all([gu,hu,du,_u,Bu,bu,Ru].map(i=>typeof i=="string"?e.loadAsync(i):e.parseAsync(i.buffer,"")));for(let i of n.slice(0,2))for(let A of[!1,!0])Mu.push(sZ(i,A,t));Iu.push(...n.slice(2).map(Uu),Uu(l,0))}var gn=l=>document.getElementById(l),Zl=gn("menu"),Mo=gn("hud"),Jn=new Qf({antialias:!1,powerPreference:"high-performance"}),un=new Ul,Oe=new xt(65,1,.04,420),jl=v;async function rZ(){Zl.innerHTML="<small>LOADING CITY LIGHTS</small>",document.body.append(Jn.domElement),un.add(Oe);let l=!1,e=1,t=1;function n(){Oe.aspect=innerWidth/innerHeight,Oe.updateProjectionMatrix(),Jn.setPixelRatio(Math.min(1.5,Math.max(1,devicePixelRatio))*e),Jn.setSize(innerWidth,innerHeight)}window.onresize=()=>{n(),ps=0},n();let i=R5(un,Oe,Jn),A=X5(Jn),o=[],f=97;function s(){return f=f*16807%2147483647,f/2147483647}let a="#24fffa",r="#ff1975",m="#ffba47",u="#848aff",Z="#111526",w=[a,r,m,u],y=new $n,j=[[],[]];function c(M=0,J=0,x=0,L=un){let ee=new Yt;return L.add(ee),ee.position.set(M,J,x),ee}function p(M,J,x,L,ee,ke,Ee,qe=!1,Le=null){if(!Le){j[+qe].push([M,J,x,L,ee,ke,Ee]);return}let it=new ft(y,new(qe?st:Wn)({color:Ee}));return qe&&(it.material.toneMapped=!1,it.material.color.multiplyScalar(4)),Le.add(it),it.position.set(M,J,x),it.scale.set(L,ee,ke),it}function $(M,J,x){let L=document.createElement("canvas");L.width=M,L.height=J,x(L.getContext("2d"));let ee=new cn(L);return ee.colorSpace=pt,ee}let k=$(128,128,M=>{let J=M.createRadialGradient(64,64,0,64,64,64);J.addColorStop(0,"white"),J.addColorStop(.27,"#ffffff60"),J.addColorStop(1,"#ffffff00"),M.fillStyle=J,M.fillRect(0,0,128,128)});function b(M,J,x,L,ee,ke,Ee=se){let qe=new Il(new UA({map:k,color:ke,transparent:!0,opacity:.58,depthWrite:!1,blending:Hn}));qe.scale.set(L,ee,1),qe.position.set(M,J,x),Ee.add(qe)}function h(M,J,x,L,ee,ke,Ee=0,qe=!1){let Le=new ft(new Ht(L,ee),ke);return se.add(Le),Le.position.set(M,J,x),Le.rotation.y=Ee,qe&&(Le.rotation.x=-Math.PI/2),Le}let _=new Map;function q(M){return _.has(M)||_.set(M,new st({map:M,color:new Ue(4,4,4),toneMapped:!1})),_.get(M)}let g={};function d(M,J,x,L,ee,ke=0,Ee=10,qe=2.4){let Le=L+ee,it=g[Le]??=$(768,192,Ge=>{Ge.fillStyle="#090a20",Ge.fillRect(0,0,768,192),Ge.strokeStyle=Ge.fillStyle=ee,Ge.lineWidth=7,Ge.strokeRect(6,6,756,180),Ge.shadowBlur=22,Ge.shadowColor=ee,Ge.font="900 italic 113px Arial",Ge.textAlign="center",Ge.fillText(L,384,136,710)});h(M,J,x,Ee,qe,q(it),ke),b(M+Math.sin(ke),J,x+Math.cos(ke),Ee*1.7,qe*2,ee)}let[{asphalt:U,normal:X,shops:V,facades:N,sidewalk:Q,cladding:H},T]=await Promise.all([ku(),lu()]),S=await new rl().loadAsync(au);S.colorSpace=pt,S.anisotropy=4;let z=M5(S);N=N.map((M,J)=>I5(M.map,[4,8,4,6][J])),Q=new Nn({map:Q.map,roughness:.27,metalness:.19,roughnessMap:U,normalMap:X,normalScale:new Me(.16,.16)});function ie(M,J,x,L,ee,ke){let qe=h(M,J,x,ke,ke*2.66,z,L).geometry.attributes.uv;for(let Le=0;Le<qe.count;Le++)qe.setX(Le,(ee+.007+qe.getX(Le)*.986)*.25)}let{arms:me,rider:re}=T;ou(re);for(let M of T.towers)M.traverse(J=>{if(J.isMesh&&J.material.map){let x=J.material;x.emissiveMap=x.map,x.emissive.setHex(3691400),x.color.multiplyScalar(.66)}});let pe=q5();pe.rotation.x=-Math.PI/2,pe.position.y=.003,un.add(pe);let W=pe.material,O=Array.from({length:3},()=>new $t);W.uniforms.patrolLights={value:O},W.uniforms.asphalt={value:U},W.uniforms.normals={value:X},W.vertexShader=`varying vec2 road;
`+W.vertexShader.replace("vUv =","road=position.xy; vUv ="),W.fragmentShader=`varying vec2 road;
uniform vec4 patrolLights[3];uniform sampler2D asphalt;uniform sampler2D normals;
`+W.fragmentShader.replace(/vec4 base =[^;]+;\s*gl_FragColor =[^;]+;/,`
vec2 pos=road/5.7;
vec3 albedo=texture2D(asphalt,pos).rgb;
vec2 ripple=texture2D(normals,pos).xy-.5;
float rough=texture2D(asphalt,road.yx*.044).r;
vec2 g=abs(mod(road+20.,40.)-20.);
float across=min(g.x,g.y),along=max(g.x,g.y);
float wear=clamp(albedo.r*7.,0.,1.);
float slick=smoothstep(.02,.27,rough+.04-albedo.r*.3);
vec2 uv=vUv.xy/vUv.w+ripple*(.065-.045*slick);
vec3 ref=texture2D(tDiffuse,uv).rgb;
ref=(ref*2.+texture2D(tDiffuse,uv+vec2(0.,.003)).rgb+texture2D(tDiffuse,uv-vec2(0.,.003)).rgb)*.25;
vec3 base=albedo*vec3(.25,.32,.44);
float track=1.-.32*exp(-12.*pow(abs(abs(across-2.55)-.83),2.));
base*=track;
float dash=(1.-smoothstep(.045,.061,abs(across-.16)))*step(6.7,along)*step(mod(along,4.),2.6);
float crossing=step(5.,along)*step(along,6.8)*step(across,5.5)*step(.75,mod(across,2.));
float edge=1.-smoothstep(.042,.06,abs(across-5.13));
base=mix(base,vec3(.87,.38,.067),dash*(.3+.63*wear));
base=mix(base,vec3(.4,.48,.57),max(crossing,edge*step(7.,along))*(.18+.66*wear));
float lamps=exp(-.14*dot(g-vec2(4.,10.),g-vec2(4.,10.)));
float pool=lamps+exp(-.14*dot(g-vec2(10.,4.),g-vec2(10.,4.)));
vec3 streetLight=vec3(1.)+vec3(2.3,1.35,.55)*pool+vec3(.18,.28,.7)*smoothstep(3.,5.,across);
float ao=1.-.69*smoothstep(4.77,5.65,across);
vec3 lit=(base*streetLight+ref*step(.9,color.r)*(.12+.55*slick)*(.88+.12*wear)+vec3(.051,.027,.008)*pool)*ao;
for(int i=0;i<3;i++){
 vec4 lamp=patrolLights[i];
 if(lamp.w>0.){
 vec2 delta=road-lamp.xy;
 float d=dot(delta,delta);
 vec3 tint=mix(vec3(1.,.012,.047),vec3(.016,.22,1.),lamp.z);
 lit+=tint*lamp.w*(.28+slick*.85)*max(0.,1.-d*.007)/(1.+d*.19);
 }}
gl_FragColor=vec4(mix(lit,vec3(.018,.037,.098),smoothstep(38.,106.,vUv.w)),1.);
`),W.uniforms.seconds=Ci,W.fragmentShader=v5(W.fragmentShader);let ae=[],se=un;function we(M,J,x,L,ee){let ke=L?x*Math.PI/2:x===1?0:Math.PI;function Ee(He,wt){return L?[M+x*wt,J+He]:[M+He,J+x*wt]}function qe(He,wt,tn,qt,Se,_t,jt,Ct=!1){let[on,Bn]=Ee(He,tn);p(on,wt,Bn,L?_t:qt,Se,L?qt:_t,jt,Ct)}let[Le,it]=Ee(0,12.72);h(Le,1.85,it,24.8,3.32,V[Math.abs(Math.floor((M+J*2)/40)+(L?1:0)+x)%3],ke);let[Ge,rt]=Ee(0,12.55);if(h(Ge,5.75,rt,25,4.45,H,ke),!L&&x>0){qe(-3,1.32,13.2,1.48,2.28,.81,"#333852"),qe(-3,1.54,13.63,1.28,1.48,.04,"#0b121e");for(let He=0;He<3;He++){qe(-3,1.09+He*.42,13.67,1.2,.036,.07,ee,!0);for(let wt=0;wt<5;wt++)qe(-3.46+.23*wt,1.24+He*.42,13.65,.126,.23,.09,w[(wt+He)%4],!0)}qe(-3,2.34,13.66,1.32,.115,.06,a,!0)}qe(0,3.59,13.03,25,.36,1.28,"#1e2732"),qe(0,3.43,13.65,24,.055,.04,ee,!0),qe(0,.143,14.55,28,.16,.17,"#84909a");for(let He of[-12,-6,0,6,12])qe(He,1.86,12.95,.23,3.45,.38,"#182234"),qe(He,5.77,12.81,.13,4.25,.24,"#586374");for(let He of[-10,10]){qe(He,2.95,14.25,.095,5.9,.095,"#384557"),qe(He,5.9,15.22,.14,.16,2.1,"#5f6678"),qe(He,5.81,16,.32,.09,1.35,"#ffdfab",!0);let[wt,tn]=Ee(He,16);o.push([wt,3,tn]),b(wt,5.73,tn,3.4,2.2,"#ffc790"),qe(He,.53,14.25,.25,1,.25,"#283045"),qe(He,.89,14.25,.26,.1,.26,m,!0)}for(let He=0;He<4;He++)qe(9,4.7+He*.66,12.97,3,.54,.7,"#424b60"),qe(9,4.7+He*.66,13.34,2.78,.32,.03,"#141b2b");for(let He=0;He<3;He++)qe(-10+He*.39,6.3,12.98,.23,6.45,.23,"#626272");if(s()>.48)for(let He=0;He<9;He++)qe(-4,8.2+He*.31,12.9,9,.15,.6,"#303544");if(s()>.38){let[He,wt]=Ee(-6,14.3);qe(-6,9.38,14.3,.27,9,2.2,"#171322");for(let tn of[-1,1])for(let qt=0;qt<3;qt++)d(He+(L?0:tn*.16),12-qt*2.55,wt+(L?tn*.16:0),["\u96FB","\u8133","\u793E","\u5149","\u5922","\u591C"][qt+(x>0?0:3)],ee,L?tn>0?0:Math.PI:tn*Math.PI/2,2,2.42)}}for(let M=-6;M<6;M++)for(let J=-6;J<6;J++){se=c(),ae.push([se,M*40+20,J*40+20]);let x=M*40+20,L=J*40+20,ee=w[(M>=0?1:0)+(J<0?2:0)];if(h(x,.181,L,29,29,Q,0,!0).receiveShadow=!0,p(x,.09,L,29,.18,29,"#343049"),p(x,4,L,25,8,25,Z),(M*13+J*5+73)%5!==0&&Math.abs(M+J)%5!==3){let Ee=Math.abs(M*7+J*13)%3,qe=T.towers[Ee].clone();qe.position.set(x,7.73,L),qe.scale.set([.72,.8,.56][Ee],.33+Math.abs(Math.sin(M*8+J*3))*.47,[.68,.95,.94][Ee]),(M+J)%2&&(qe.rotation.y=Math.PI/2),se.add(qe);for(let Le=0;Le<4;Le++)s(),s()}else for(let Ee of[-1,1])for(let qe of[-1,1]){let Le=20+s()*79,it=x+Ee*6,Ge=L+qe*6;p(it,8+Le/2,Ge,11,Le,11,"#161733");let rt=N[Math.floor(s()*4)],He=Math.max(1,Math.round(Le/22));for(let wt of[h(it,8+Le/2,Ge+qe*5.51,10.95,Le-.1,rt,qe===1?0:Math.PI),h(it+Ee*5.51,8+Le/2,Ge,10.95,Le-.1,rt,Ee*Math.PI/2)]){let tn=wt.geometry.attributes.uv;for(let qt=0;qt<4;qt++)tn.setY(qt,tn.getY(qt)*He)}p(it+Ee*5.55,Le/2+8,Ge+qe*5.55,.16,Le,.16,ee,!0),p(it,Le+12,Ge,.22,9,.22,Z),p(it,Le+16.6,Ge,.3,.3,.3,r,!0)}for(let Ee of[-1,1]){let qe=L+Ee*12.6,Le=x+Ee*12.6,it=w[Math.floor(s()*4)],Ge=(M*7+J*5+(Ee<0?3:0)+128)%4;if((M+J)%2===0||M===0||M===-1){let rt=Le+Ee*1.15;ie(rt,9.95,L+9,0,Ge,3.82),p(rt,9.95,L+8.88,3.98,10.32,.18,"#161927"),ie(rt,9.95,L+8.76,Math.PI,Ge,3.82),p(rt,15.13,L+8.88,4,.08,.27,w[Ge],!0)}(M+J)%2!==0&&ie(x-4,13,L+Ee*12.86,Ee>0?0:Math.PI,(Ge+1)%4,3.6),we(x,L,Ee,!1,it),we(x,L,Ee,!0,ee);for(let rt of[7.8])p(x,rt,qe,25,.12,1,it,!0),p(Le,rt,L,1,.12,25,ee,!0);d(x,5.6,qe+Ee*.2,["NOVA // 9","KAIRO","\u591C \u5E02","SYNTH","HELIOS"][Math.floor(s()*5)],it,Ee>0?0:Math.PI,16,3),d(Le+Ee*.2,5.6,L,["ATLAS","SORA  \u2022  99","\u591C \u884C","ORBIT","K-TECH"][Math.floor(s()*5)],ee,Ee*Math.PI/2,15,3)}}se=un;for(let M=-240;M<=240;M+=40)for(let J of[-1,1])for(let x of[!1,!0]){let ee=function(ke,Ee,qe,Le,it,Ge=!1){p(x?L:M+ke,Ee,x?M+ke:L,x?.44:qe,Le,x?qe:.44,it,Ge)},L=J*247.7;ee(0,.66,14,1.32,"#4d5661"),ee(0,1.37,14,.13,m,!0);for(let ke=-6;ke<=6;ke+=2)p(x?L-J*.24:M+ke,.82,x?M+ke:L-J*.24,x?.045:1,.32,x?1:.045,r,!0)}for(let M=0;M<82;M++){let J=M*2.4,x=30+s()*110;p(368*Math.cos(J),x/2,368*Math.sin(J),16,x,16,Z)}for(let M of[12,52,-28,-68,92])p(0,10,M,16,2,3,Z),p(0,9,M,16,.15,3,a,!0),d(0,10,M+1.55,"KOWLOON  //  \u4E5D\u9F8D",r,0,14,2);d(-5,4,30,"CHROME LOTUS",r,0,7,1.5),p(-7,2,30,.22,4,.22,Z),J5(ae.map(M=>M[0]),_,k);let he=Q5(un,o),Je=ns(null,16777215);Je.envMapIntensity=.78;for(let[M,J]of j.entries()){let x=new Map;for(let L of J){let ee=(!M&&L[4]<7&&L[3]<6&&L[5]<6?"metal":"")+Math.floor(L[0]/40)+","+Math.floor(L[2]/40);x.has(ee)||x.set(ee,[]),x.get(ee).push(L)}for(let[L,ee]of x){let ke=new Mn(y,M?new st({toneMapped:!1,color:new Ue(4,4,4)}):L.startsWith("metal")?Je:new Wn,ee.length);ke.receiveShadow=!M,ke.castShadow=!M&&L.startsWith("metal"),ee.forEach(([Ee,qe,Le,it,Ge,rt,He],wt)=>{ke.setMatrixAt(wt,new We().makeScale(it,Ge,rt).setPosition(Ee,qe,Le)),ke.setColorAt(wt,new Ue(He))}),un.add(ke),ke.computeBoundingSphere(),ke.boundingSphere.radius<100&&ae.push([ke,ke.boundingSphere.center.x,ke.boundingSphere.center.z])}}for(let[M]of ae)M.updateMatrixWorld(!0),M.traverse(J=>{J.matrixAutoUpdate=!1}),M.updateMatrixWorld=()=>{};let Pe=new st({map:k,color:65799,transparent:!0,opacity:.93,depthWrite:!1});function Ke(M,J,x){let L=new ft(new Ht(1,1),Pe);if(L.rotation.x=-Math.PI/2,L.position.y=.026,M.add(L),L.scale.set(J,x,1),J<2){let ee=L.clone();ee.position.z=-.48,ee.position.x=.28,ee.scale.set(.91,2.42,1),ee.rotation.order="YXZ",ee.rotation.y=-.45,M.add(ee),M.userData.shade=ee}}let Te=$(128,256,M=>{for(let J=0;J<256;J++){let x=15+(255-J)*.19,L=Math.sin(Math.PI*J/256)**.65*(J/256),ee=M.createLinearGradient(64-x,0,64+x,0);ee.addColorStop(0,"#00000000"),ee.addColorStop(.5,"#abcdff"),ee.addColorStop(1,"#00000000"),M.globalAlpha=L,M.fillStyle=ee,M.fillRect(0,J,128,1)}}),C=new st({map:Te,transparent:!0,opacity:.47,blending:Hn,depthWrite:!1}),Gt=new Ht(5,8),tt=_5(un,k,Pe,C),at=[];B5(un,at,b5(ae));function Ce(M,J,x,L=0){let ee=c(M,0,J);return Ju(ee,x,L),tt.add(ee,L),ee}function Rt(M,J,x,L=8){let ee=c(M,0,J);return at.push(ee),Vu(ee,L,!!x),Ke(ee,1.66,1.4),ee}let De=Ce(3,54,"#cb324b"),I=[],B=[],Y=["#4d626c","#91403e","#25425c","#313443","#c5c3b2","#df9e44","#326362","#6e556c"];for(let M=-6;M<=6;M++)for(let J=0;J<2;J++)for(let x of[-1,1]){for(let L=0;L<6;L++){let ee=Ce(0,0,Y[Math.floor(s()*8)],s()>.62?1:0);ee.rotation.y=J?-x*Math.PI/2:x>0?Math.PI:0,I.push({g:ee,axis:J,lane:M*40+(J?x:-x)*2.57,u:-240+80*L+s()*45,rate:x*(J?10:12)})}for(let L=0;L<13;L++){let ee=Rt(0,0,null,Math.floor(s()*16)),ke=s()>.5?1:-1;ee.rotation.y=J?ke*Math.PI/2:ke>0?0:Math.PI,B.push({g:ee,axis:J,lane:M*40+x*(5.68+s()*1.22),u:-240+s()*480,rate:ke*(.85+s()*.8)})}}for(let M of[-1,1])for(let J=0;J<7;J++){let x=Rt(0,0,null,J+5),L=J%2?1:-1;x.rotation.y=L===1?0:Math.PI,B.push({g:x,axis:0,lane:M*(J%2?5.77:6.56),u:52-J*6+M*1.7,rate:L*1.18})}let oe=i.points,ce=new jl;function ne(M){let J=Oe.position.x,x=Oe.position.z,L=Math.round(J/40)*40,ee=Math.round(x/40)*40,ke=Math.abs(J-L)<Math.abs(x-ee);oe.forEach((it,Ge)=>{let rt=Ge?1:-1,He=ke?x:J,wt=Math.round(He/20)*20;it.position.set(ke?L+6*rt:wt,3.4,ke?wt:ee+6*rt),it.intensity=(Ge?79:68)*(1-Qt.smoothstep(Math.abs(He-wt),6,10))}),nt.think(te,fe?Ae:null,Ye||0,be||0,At);let Ee=fe&&et&&!Ae.userData.body,qe=!!(fe&&(ze.heat>0||t<.91)),Le=Oe.getWorldDirection(ce);for(let it of Xe)it.visible=it===Ae&&fe?!et:it.position.distanceToSquared(Oe.position)<(qe?25:36)**2;for(let[it,Ge,rt]of ae){let He=Ge-Oe.position.x,wt=rt-Oe.position.z,tn=He*Le.x+wt*Le.z<-26;it.visible=He*He+wt*wt<(tn?Ee?45:0:68)**2}for(let it of[I,B])for(let Ge of it){let{g:rt,lane:He,axis:wt,rate:tn}=Ge;if(Math.abs((wt?x:J)-He)>(it===I?68:32)||Math.abs((wt?J:x)-Ge.u)>(it===I?68:32)){rt.visible&&(rt.visible=!1,ms(rt)),Ge.u+=Ge.rate*M,Ge.v=Ge.rate,Ge.offset=0,Ge.u>242&&(Ge.u-=484),Ge.u<-242&&(Ge.u+=484);continue}nt.step(Ge,M,it===B),He+=Ge.offset;let qt=wt?Ge.u:He,Se=wt?He:Ge.u;rt.visible=(qt-Oe.position.x)**2+(Se-Oe.position.z)**2<(it===I?65:29)**2;let _t=(qt-Oe.position.x)*Le.x+(Se-Oe.position.z)*Le.z;if(rt.visible&&_t<-5&&(!Ee||_t<-32||it===B)&&(rt.visible=!1),rt.visible){let on=qt-Oe.position.x,Bn=Se-Oe.position.z;Math.abs(on*Le.z-Bn*Le.x)>(Ee?Math.abs(on*Le.x+Bn*Le.z):Math.max(0,on*Le.x+Bn*Le.z))*1.45+7&&(rt.visible=!1)}if(!rt.visible){ms(rt);continue}if(it===B&&fe&&(qt-Oe.position.x)**2+(Se-Oe.position.z)**2>(qe?16:22)**2){rt.visible=!1,ms(rt);continue}if(qe&&it===I&&Math.hypot(qt-J,Se-x)>43){rt.visible=!1;continue}let jt=(qt-Oe.position.x)**2+(Se-Oe.position.z)**2>(it===I?33:21)**2,Ct=Math.min(Math.abs(qt-40*Math.round(qt/40)),Math.abs(Se-40*Math.round(Se/40)))>5.5;if(rt.position.set(qt,Ct?.197:0,Se),it===B){if(!jt){let on=rt.userData.shade,Bn=qt-(Math.round((qt-10)/20)*20+10),kl=Se-(Math.round((Se-10)/20)*20+10);wt?kl=Se-(Math.round(Se/40)*40+Math.sign(He-40*Math.round(He/40))*4):Bn=qt-(Math.round(qt/40)*40+Math.sign(He-40*Math.round(He/40))*4);let Wi=Math.atan2(Bn,kl)-rt.rotation.y,Gl=Math.min(2.5,.28*Math.hypot(Bn,kl));on.rotation.y=Wi,on.scale.y=Gl*2.25,on.position.set(Math.sin(Wi)*Gl*.42,.028,Math.cos(Wi)*Gl*.42)}qc(rt,Ge.phase,jt?25:0,Ge.mode)}}}let Ve={visible:!1},Ze=0,Ae=null,et=1,ue=0,Re=null,Fe=null,Xe=[De,Ce(-4,70,"#24aabb",1)],Ie=[[3,54],[-4,70],[-3.95,58.7],[4.55,46]];for(let[M,J]of T.bikes.entries()){let[x,L]=Ie[M+2],ee=c(x,0,L);fu(ee,J),Ke(ee,1.8,4),Xe.push(ee),b(0,.76,1,1,.58,r,ee),b(0,.79,-.92,1,.6,a,ee);let ke=new ft(Gt,C);ke.position.set(0,.023,-4.7),ke.rotation.x=-Math.PI/2,ee.add(ke)}let ze=H5(Ce,p,b),lt=document.createElement("div");lt.id="alerts",Mo.append(lt);let gt=0,E=0,ge=[];for(let M=0;M<8;M++){let J=new Il(new UA({color:9213614,map:k,transparent:!0,depthWrite:!1}));J.visible=!1,un.add(J),ge.push(J)}function P(){for(let[M,J]of ge.entries()){if(J.visible=!!(xe&&fe&&!Ae.userData.body&&Ae.userData.damage>48),!J.visible)continue;let x=(At*.67+M/8)%1;J.position.copy(Ae.position),J.position.x-=1.78*Math.sin(be)+Math.cos(be)*(.59+.24*Math.sin(M*9+x*3)),J.position.z-=1.78*Math.cos(be)-Math.sin(be)*.59,J.position.y=.8+x*1.85,J.scale.setScalar(.46+x*1.68),J.material.opacity=.49*(1-x)*Ae.userData.damage/100}}let le=0,de=0,_e=su(gn("radar")),nt=C5(I,B,Xe),St=S5(un,_e.car,pe,U),Tt=.12,ut=1,Pt=0,dn=0,CA=-1,yl=-1,Ln=["Hypercar","Grand Coupe","Sport Bike","Caf\xE9 Racer"];function xl(M={}){ze.reset(),gt=E=0,yl=-1,re.removeFromParent();for(let[J,x]of Xe.entries()){let[L,ee]=Ie[J];x.position.fromArray(M.rides?.[J]?.pos||J===0&&M.car||[L,0,ee]),x.userData.damage=M.rides?.[J]?.damage||0,x.userData.side=M.rides?.[J]?.side||0,x.rotation.y=M.rides?.[J]?.angle||0,x.userData.stop?.()}Ae=null,Ze=0,et=1}function Hl(){let M=5.2,J=null;for(let x of Xe){let L=Ti(x.position);L<M&&(M=L,J=x)}return J}function EA(){if(fe){if(Math.abs(Ye)>3)return jn("Brake with Space to dismount");Ae.userData.stop?.(),Ae.userData.braking=!1,re.removeFromParent(),fe=!1,Ye=0,en=0;for(let M of[0,Math.PI,Math.PI/2,-Math.PI/2]){let J=te.x+1.7*Math.cos(be+M),x=te.z-1.7*Math.sin(be+M);if(Vo(J,x)){te.x=J,te.z=x;break}}Ae=null,Ze=0,ve.KeyJ=!1;return}if(Ae=Hl(),!Ae)return jn("Cars \u2022 cyan squares   Bikes \u2022 orange squares");fe=!0,le=de=0,ut=1,Pt=0,dn=0,Tt=.12,Ft=0,ve.KeyJ=!1,ve.zoom=!1,Vn=Wt=0,te.copy(Ae.position),be=ue=Ae.rotation.y,en=Wt=Vn=0,Ae.userData.body&&Ae.userData.body.add(re),Re||(Re=bt.createOscillator(),Fe=bt.createGain(),Fe.gain.value=0,Re.type="triangle",Re.connect(Fe).connect(bt.destination),Re.start()),jn(Ln[Xe.indexOf(Ae)]+"   /   C view   H horn   Space brake",2)}let yi=Array.from({length:96},()=>({pos:new jl,v:new jl,t:0,color:new Ue})),_n=new Mn(y,new st,yi.length);_n.instanceMatrix.setUsage(VA),_n.frustumCulled=!1,_n.count=1,_n.setColorAt(0,new Ue(0)),_n.setMatrixAt(0,new We().makeTranslation(0,-1e3,0)),un.add(_n);let Sl=0,Gi=new vt,Io=new jl;function Cl(M,J){for(let x=0;x<12;x++){let L=yi[Sl++%yi.length];L.pos.copy(M),L.color.set(J),L.t=.17+s()*.26,L.v.set(s()-.5,s()-.18,s()-.5).multiplyScalar(9)}}function us(M){let J=0;for(let x of yi)x.t<=0||(x.t-=M)<=0||(x.v.y-=M*12,x.pos.addScaledVector(x.v,M),x.pos.y<.05&&(x.pos.y=.05,x.v.y=Math.abs(x.v.y)*.38,x.v.x*=.76,x.v.z*=.76),Gi.position.copy(x.pos),Gi.lookAt(Io.copy(x.pos).add(x.v)),Gi.scale.set(.026,.026,.045+.031*x.v.length()),Gi.updateMatrix(),_n.setMatrixAt(J,Gi.matrix),_n.setColorAt(J++,x.color));_n.count=J,_n.visible=J>0,J&&(_n.instanceMatrix.needsUpdate=!0,_n.instanceColor.needsUpdate=!0)}let vo=Ql.buildSamples(.29,0,102,.002,.034,.41,1,1,-.18,0,0,0,0,.38),R=Ql.audioContext.createBuffer(1,vo.length,Ql.sampleRate);R.getChannelData(0).set(vo);function G(){if(!bt)return;let M=bt.createBufferSource();M.buffer=R,M.connect(bt.destination),M.start()}let D=Ql.audioContext.sampleRate,F=Ql.audioContext.createBuffer(1,Math.floor(D*.145),D),K=F.getChannelData(0);for(let M=0;M<K.length;M++)K[M]=(Math.random()*2-1)*Math.exp(-M/K.length*6);function je(){if(!bt)return;let M=bt.createBufferSource(),J=bt.createBiquadFilter(),x=bt.createGain();M.buffer=F,J.frequency.value=[2700,3400,1600,550][Et],x.gain.value=.29,M.connect(J).connect(x).connect(bt.destination),M.start()}let ye=[[0,43,"Survive the ambush","ECLIPSE-0  /  Kael, they tracked your implant. Destroy both drones."],[-5,32,"Meet Vex at Chrome Lotus","VEX  /  Helios left you for dead. Sato can stop the seizures. Tell him I sent you."],[35,40,"Find Dr. Sato","SATO  /  Stabilized. Those voices are memories stolen from patients. The Dragons have the list."],[40,5,"Trace the Neon Dragons","DRAGON RELAY  /  Patient transfers routed to the Rust Pit. Break into the archive.",1],[-35,0,"Breach the archive","ECLIPSE-0  /  I remember every name. Their consent forms were forged. Stop the courier.",1],[-40,0,"Intercept the courier","NYX  /  You have the signing key. Meet me under the overpass."],[-40,-35,"Meet Nyx","NYX  /  Give us the key and we\u2019ll disable the Spire guards. Or keep control yourself."],[0,-75,"Enter Aether Spire","HELIOS  /  Those minds keep the grid alive. Delete the network and the city goes dark.",1],[5,-80,"Decide the fate of ECLIPSE-0","ECLIPSE-0  /  The grid is ours. What happens to the people inside it?"]];for(let[M,J,x,L,ee]of ye.slice(1))if(!x.includes("courier")){if(ee){let ke=c(M,0,J);p(0,1,0,1,2,.75,Z,!1,ke),p(0,1.5,0,1.08,.7,.8,a,!0,ke)}else Rt(M,J,m,ye.findIndex(ke=>ke[0]===M&&ke[1]===J)+9);b(M,2.5,J,2,3,m)}let Qe=Ce(-40,0,m),$e=[],ve={},xe=!1,te,Ne,dt,ht,Nt,yt,fe,Ye,be,en,Vn,Wt,Et,Bt,Ft,ri,An,At=0,bt,KA="",El=0,Uc="eclipse.v1",GA=[["SMART PISTOL",12,.29,2],["PLASMA SMG",32,.085,1],["RAILGUN",4,.85,6],["KATANA",1/0,.38,6]];function ki(M,J=.13,x=40){if(!bt)return;let L=bt.createOscillator(),ee=bt.createGain();L.type="triangle",L.frequency.value=M,L.frequency.exponentialRampToValueAtTime(x,bt.currentTime+J),ee.gain.value=.13,ee.gain.exponentialRampToValueAtTime(.001,bt.currentTime+J),L.connect(ee).connect(bt.destination),L.start(),L.stop(bt.currentTime+J)}function ci(M,J,x){xe=!1,ve={},document.exitPointerLock?.(),Mo.style.display="none",Zl.style.display="flex",Zl.innerHTML="<small>\u25C8 &nbsp; NEON ECLIPSE &nbsp; / &nbsp; 2099</small><h1>"+M+"</h1><p>"+J+"</p><div></div>";for(let[L,ee]of x){let ke=document.createElement("button");ke.textContent=L,ke.onclick=ee,Zl.lastChild.append(ke)}}function Kl(){bt??=Ql.audioContext,bt.resume(),xe=!0,Zl.style.display="none",Mo.style.display="block",Jn.domElement.requestPointerLock?.()?.catch(()=>{}),ki(220,.22,880)}function Qo(){try{localStorage.setItem(Uc,JSON.stringify({stage:Ne,xp:ht,perk:Nt,ally:yt,x:te.x,z:te.z,car:De.position.toArray(),rides:Xe.map(M=>({pos:M.position.toArray(),angle:M.rotation.y,damage:M.userData.damage,side:M.userData.side}))}))}catch{}}function Mc(){for(let J of $e)un.remove(J);$e=[];let M=Ne===0||Ne===4?2:Ne===7&&!yt?3:0;for(let J=0;J<M;J++){let[x,L]=ye[Ne],ee=c(x+J*3-1.5,2,L+J*3);Au(ee,T.quad),b(0,-.16,.48,1.48,1.12,r,ee),ee.userData.index=J,ee.life=6,ee.delay=2+J,$e.push(ee)}}function ws(M={}){Ne=M.stage||0,ht=M.xp||0,Nt=M.perk||"",yt=M.ally||!1,te=new jl(M.x??0,0,M.z??60),xl(M),l=!1,dt=100,fe=!1,Ye=be=en=Vn=Wt=Et=Ft=ri=An=0,Bt=GA.map(J=>J[1]),Mc(),Kl(),jn(ye[0][3],Ne?0:5)}function js(){try{return JSON.parse(localStorage.getItem(Uc))}catch{return null}}let Ic="WASD move or drive \xB7 Mouse or arrows aim \xB7 Shift sprint \xB7 Space jump \xB7 F enter / exit nearest car or bike \xB7 Space brake \xB7 Shift boost \xB7 C cockpit/chase \xB7 H horn \xB7 B wipers \xB7 X repair while stopped and clear \xB7 L provoke police \xB7 Right mouse aim \xB7 E interact \xB7 Q disrupt drone \xB7 Click or hold J attack \xB7 1\u20134 weapons \xB7 R reload \xB7 V hide weapon \xB7 P pause";function TA(){xl(),fe=!1,te=null,Ve.visible=!1;let M=[["NEW RUN  \u2197",()=>{ws(),Qo()}],["CREDITS",()=>ci("CREDITS","Sci-Fi Weapons (Plasma Pistol, Pulse SMG, Railgun, Energy Blade), Quadcopter Drone, Sport Motorcycle, Cafe Racer, Soldier, Hotel, Glass Office and Residential Towers, Hypercar, V12 Grand Coupe, Casual Man and Woman, Business Man and Woman, Doctor by <a style=color:cyan href=https://vinish.dev/free-3d-models/ target=_blank>Vinish.Dev</a> \xB7 <a style=color:cyan href=https://creativecommons.org/licenses/by/4.0/ target=_blank>CC BY 4.0</a>. Adapted geometry, materials and animations. Original generated face textures. Street and wall textures from <a style=color:cyan href=https://polyhaven.com/ target=_blank>Poly Haven</a> (CC0).",[["BACK",TA]])],["CONTROLS",()=>ci("INPUT",Ic,[["BACK",TA]])]];js()&&M.unshift(["CONTINUE",()=>ws(js())]),ci("NEON<br><b>ECLIPSE</b>","KOWLOON NEON &nbsp; // &nbsp; 02:17 AM<br>A stolen intelligence is waking up inside your head.",M)}function jn(M,J=3){KA=M,El=At+J}function Zs(){ci("PAUSED",Ic,[["RESUME",Kl],["RENDER "+Math.round(e*100)+"%",()=>{e=e===1?.7:1,n(),Zs()}],["SAVE & QUIT",()=>{Qo(),TA()}]])}function Jo(){El=0,Ne++,ht+=100,dt=100,Mc(),Qo(),Ne===3?ci("UPGRADE","Select an implant for the rest of this run.",[["SOLO +1 DAMAGE","Solo"],["NETRUNNER \u2022 FAST HACK","Net"],["GHOST \u2022 LOW DETECTION","Ghost"]].map(([M,J])=>[M,()=>{Nt=J,Qo(),Kl()}])):Kl()}function vc(){let M=ye[Ne],J=[["CONTINUE",Jo]];Ne===6&&(J=[["SHARE KEY",()=>{yt=!0,Jo()}],["KEEP KEY",Jo]]),Ne===8&&(J=[["FREE THEM","The patients wake in their own bodies. "+(yt?"Nyx keeps the clinics running through the blackout.":"Kowloon goes dark. You guide the first survivors home.")],["TAKE CONTROL","You inherit Helios. The lights stay on. Every night another voice asks to leave."],["ERASE AI","The voices fall silent. The city rebuilds without them. You keep their names."]].map(([x,L])=>[x,()=>ci("DAWN",L+"<br>RUN COMPLETE  /  "+(ht+100)+" XP",[["TITLE",TA]])])),ci(Ne===8?"ECLIPSE":"SIGNAL",M[3],J)}function Qc(M=Array.from({length:Nt==="Net"?2:4},()=>1+Math.floor(s()*4))){ci("BREACH","Repeat the signal in order<br><b>"+M.join("  \u2022  ")+"</b>",[1,2,3,4].map(J=>["0"+J,()=>{J!==M[0]?(jn("Access denied \u2022 retry with E"),Kl()):M.length===1?vc():Qc(M.slice(1))}]))}function Ti(M){return Math.hypot(M.x-te.x,M.z-te.z)}function Jc(){let[M,J]=ye[Ne];return Ne===5?Qe.position:new jl(M,0,J)}function Hu(){if($e.length)return jn("Eliminate the red drones first");if(Ti(Jc())>6)return jn("Move within 6 m of the yellow beacon");ye[Ne][4]?Qc():vc()}function Vc(){!Ft&&Bt[Et]<GA[Et][1]&&(Ft=1.52,ki(420))}let Xc=0;onkeydown=M=>{if(xe&&(ve[M.code]=!0,!M.repeat)){if((M.code==="KeyP"||M.code==="Escape")&&Zs(),M.code==="KeyV"&&(l=!l,jn(l?"Weapon hidden":"Weapon visible",1.3)),M.code==="KeyE"&&Hu(),M.code==="KeyQ"&&At>=Xc){let J=$e.find(x=>Ti(x.position)<20);J&&(J.delay=7,Xc=At+10,jn("Drone jammed \u2022 7 s"),ki(800))}M.code==="KeyR"&&!fe&&Vc(),/^Digit[1-4]$/.test(M.code)&&(Et=+M.key-1,Ft=0),M.code==="Space"&&!Wt&&!fe&&(Vn=6),M.code==="KeyF"&&(EA(),fe&&(El=At+1.2)),M.code==="KeyH"&&fe&&At-CA>.5&&(CA=At,nt.signal("horn",te,At),ki(394,.33,384),ki(492,.32,488)),M.code==="KeyB"&&fe&&!Ae.userData.body&&jn("WIPERS   /   "+St.toggle(),1.2),M.code==="KeyL"&&fe&&(ze.crime(te,be,1,At),jn("Helios patrol alerted \u2022 lose sight for 8 seconds",2)),M.code==="KeyX"&&fe&&(ze.heat||Math.abs(Ye)>.4?jn("Repair only when stopped and clear of patrols"):(Ae.userData.damage=0,gt=0,As(Ae),ki(260,.28,880),jn("Repairs complete",1.7))),M.code==="KeyC"&&fe&&(et=1-et,El=0)}},onkeyup=M=>ve[M.code]=!1,onblur=()=>{xe&&Zs()},Jn.domElement.oncontextmenu=M=>M.preventDefault(),Jn.domElement.onmousedown=M=>{xe&&(M.button===2?ve.zoom=!0:M.button===0&&(ve.KeyJ=!0),document.pointerLockElement||Jn.domElement.requestPointerLock?.()?.catch(()=>{}))},onmouseup=M=>{M.button===2?ve.zoom=!1:ve.KeyJ=!1},onmousemove=M=>{xe&&!fe&&(document.pointerLockElement||M.buttons)&&(be-=M.movementX*.0025,en-=M.movementY*.0025)};function Vo(M,J){return Math.max(Math.abs(M),Math.abs(J))<246&&Math.min(Math.abs(M-Math.round(M/40)*40),Math.abs(J-Math.round(J/40)*40))<(fe?6:7)}function Su(){if(!Bt[Et])return Vc();let[,,M,J]=GA[Et];Bt[Et]--,ri=M,me.shoot(),je(),Et!==3&&(nt.signal("shot",te,At),$e.length||ze.crime(te,be,1,At)),ki([190,130,700,350][Et],M*.65);let x=$e.filter(L=>{let ee=L.position.clone().project(Oe);return ee.z<1&&ee.z>0&&Math.hypot(ee.x,ee.y)<(Et===0?.275:.15)&&(Et!==3||Ti(L.position)<4)}).sort((L,ee)=>Ti(L.position)-Ti(ee.position))[0];x&&(Cl(x.position,Et===2?u:m),x.life-=J+(Nt==="Solo"?1:0),gn("aim").textContent="\u2715",x.life<=0&&(Cl(x.position,r),un.remove(x),$e.splice($e.indexOf(x),1),ht+=25,$e.length||(ve.KeyJ=!1,Ne===0&&Jo())))}function ys(M,J){M._shown!==J&&(M.innerHTML=J,M._shown=J)}function Cu(M){let J=gn("radar").getContext("2d");J.fillStyle="#050a21",J.fillRect(0,0,154,154),J.save(),J.translate(77,77),J.rotate(be),J.translate(-te.x,-te.z),J.fillStyle="#273554";for(let x=-6;x<=6;x++)J.fillRect(x*40-6,-260,12,520),J.fillRect(-260,x*40-6,520,12);if(fe){J.fillStyle="#98afcb";for(let x of I){let L=x.axis?x.u:x.lane+x.offset,ee=x.axis?x.lane+x.offset:x.u;Math.abs(L-te.x)+Math.abs(ee-te.z)<76&&J.fillRect(L-1.4,ee-1.4,2.8,2.8)}}for(let x of ze.patrol)x.active&&(J.fillStyle=At%.4<.2?"#ff2156":"#3c91ff",J.fillRect(x.g.position.x-4,x.g.position.z-4,8,8));for(let[x,L]of[...Xe.map((ee,ke)=>[ee.position,ke<2?a:"#ff8040"]),[M,m],...$e.map(ee=>[ee.position,r])])J.fillStyle=L,J.fillRect(x.x-3,x.z-3,6,6);J.restore(),J.fillStyle="white",J.fillText("\u25B2",72,81)}function NA(M,J,x,L=!0){if(M<2.3||At-yl<.45)return;yl=At;let ee=Math.max(1,Math.round(Math.min(76,M*M*.125+M*.47)));Ae.userData.damage=Math.min(100,Ae.userData.damage+ee),Ae.userData.side=J,x&&(x.userData.damage=Math.min(100,(x.userData.damage||0)+ee),As(x)),gt=Math.min(.095,.005*M),be+=Math.sign(Ye)*J*Math.min(.33,.009*M),Ye*=.76;let ke=te.clone().add(new jl(-Math.sin(be),0,-Math.cos(be)).multiplyScalar((Ae.userData.body?1:1.94)*Math.sign(Ye)));ke.y=.72,Cl(ke,m),M>9&&Cl(ke,a),G(),je(),L&&M>6&&ze.crime(te,be,M>18?2:1,At),jn("IMPACT   /   \u2212"+ee+" integrity"+(Ae.userData.damage>65?"   ENGINE LIMITED":""),1.6)}function Eu(M){gt*=Math.exp(-6.4*M);let J=ze.update(te,be,fe?Ye:0,M,At);if(J==="escaped"&&jn("Pursuit ended \u2022 patrol lost contact"),J==="arrest")return ht=Math.max(0,ht-50),Ye=0,fe&&EA(),te.set(0,0,60),be=0,dt=100,ci("DETAINED","Patrol seized up to 50 XP. You have been released in Kowloon.",[["RETURN",Kl]]);let x=Se=>+!!ve[Se],L=x("KeyW")-x("KeyS"),ee=x("KeyD")-x("KeyA");fe?(ee+=x("ArrowRight")-x("ArrowLeft"),L+=x("ArrowUp")-x("ArrowDown"),L=Math.sign(L),ee=Math.sign(ee)):be+=(x("ArrowLeft")-x("ArrowRight"))*M*2,fe||(en=Qt.clamp(en+(x("ArrowUp")-x("ArrowDown"))*M,-1.2,1.2));let ke=!!Ae?.userData.body;if(fe){let Se=[31,28,36,29][Xe.indexOf(Ae)]*(ve.ShiftLeft?1.25:1);Se*=1-.56*(Ae.userData.damage/100),E=Math.abs(Ye)>26?E+M:0,E>1.7&&ze.heat<1&&(ze.crime(te,be,1,At),jn("Speed camera \u2022 patrol dispatched",2));let _t=Ye,jt=Math.abs(Ye),Ct=ve.Space||Ye*L<0,on=Xe.indexOf(Ae),Bn=jt/[31,28,36,29][on];Pt=Math.max(0,Pt-M),Pt===0&&(ut<6&&Bn>.21*ut?(ut++,Pt=.18):ut>1&&Bn<.21*(ut-1)-.05&&(ut--,Pt=.1)),Tt=Qt.damp(Tt,Math.min(1,.105+.84*Bn/(ut*.22)+.06*Math.abs(L)),16,M);let kl=(1-.57*Ae.userData.damage/100)*[10.8,8.6,13.1,10.4][on]*(1-.59*Math.min(jt/Se,1))*(Pt>.075?.35:1)*(ve.ShiftLeft?1.18:1);Ct||!L||Ye>Se?Ye=Math.sign(Ye)*Math.max(0,jt-M*(Ct?ve.Space?15:11:1.12+.003*jt*jt)):Ye=Qt.clamp(Ye+L*M*(L>0?kl:4.4),-7,Se),dn=Qt.damp(dn,(Ye-_t)/M,8,M),Ze=Qt.damp(Ze,ee,ee?6.8:10,M);let Wi=(ke?.52:.57)/(1+.012*jt*jt),Gl=Ye*Math.tan(Ze*Wi)/(ke?1.48:2.65),So=(ke?11.4:10.7)/Math.max(6,jt);be-=Qt.clamp(Gl,-So,So)*M,le=Qt.damp(le,Qt.clamp(Gl*Ye,-So*jt,So*jt)*.003,6,M),de=Qt.damp(de,dn*.0022,7,M),Ae.userData.braking=!!Ct,_e.update(M,At,on,Ye,Ze,dn,Ye<-.1?"R":jt<.1?"N":ut,Tt,Ct,!!ve.ShiftLeft),ue=Qt.damp(ue,be,9,M),Ae.userData.move?.(M,Ye,Ze),Ae.userData.roll?.(M,Ye,Ze),ee=0,L=Ye*M}else{let Se=M*(ve.ShiftLeft?10:5);L*=Se,ee*=Se}let Ee=te.x+ee*Math.cos(be)-L*Math.sin(be),qe=te.z-ee*Math.sin(be)-L*Math.cos(be);if(fe){for(let _t of Xe){if(_t===Ae)continue;let jt=_t.position.x-Ee,Ct=_t.position.z-qe,on=_t.rotation.y,Bn=Math.abs(jt*Math.cos(on)-Ct*Math.sin(on)),kl=Math.abs(jt*Math.sin(on)+Ct*Math.cos(on)),Wi=(ke?.36:.9)+(_t.userData.body?.35:.92);if(Bn<Wi&&kl<Wi*2.1&&jt*(Ee-te.x)+Ct*(qe-te.z)>0){NA(Math.abs(Ye),Math.sign(jt*Math.cos(be)-Ct*Math.sin(be)),_t),Ee=te.x,qe=te.z,Ye*=-.12;break}}for(let _t of ze.patrol)if(_t.active){let jt=_t.g.position.x-Ee,Ct=_t.g.position.z-qe;jt*jt+Ct*Ct<12&&jt*(Ee-te.x)+Ct*(qe-te.z)>0&&(NA(Math.abs(Ye),0,_t.g),Ye*=-.24,Ee=te.x,qe=te.z,_t.v=0)}let Se=nt.contact(Ee,qe,Ae);if(Se){let _t=Se.axis?Se.u:Se.lane+Se.offset,jt=Se.axis?Se.lane+Se.offset:Se.u;if((Ee-te.x)*(_t-te.x)+(qe-te.z)*(jt-te.z)>0){Ee=te.x,qe=te.z,Se.goal=0;let Ct=Math.abs(Ye+Se.v*(Se.axis?Math.sin(be):Math.cos(be)));Math.abs(Ye)>2.1&&At-yl>.5&&(NA(Math.max(Ct,.43*Math.abs(Ye)),Math.sign(_t-te.x),Se.g),Se.v*=.24,Se.offset+=Math.sign((Se.axis?jt-te.z:_t-te.x)||1)*Math.min(.82,Ct*.034)),Ye*=-.1}}}if(Vo(Ee,te.z)?te.x=Ee:fe&&(NA(Math.abs(Ye*Math.sin(be)),Math.sign(Math.sin(be)),null),Ye*=Math.abs(Math.sin(be))>.54?-.17:.88),Vo(te.x,qe)?te.z=qe:fe&&(NA(Math.abs(Ye*Math.cos(be)),0,null),Ye*=Math.abs(Math.cos(be))>.54?-.17:.88),Wt=Math.max(0,Wt+(Vn-=16*M)*M),Wt||(Vn=0),Oe.position.copy(te),Oe.position.y=1.67+Wt,Oe.rotation.set(en,be,0,"YXZ"),Ve.visible=!fe&&!l,gn("aim").style.display=fe||l?"none":"block",fe){Ae.position.copy(te),Ae.rotation.y=be,Oe.rotation.y=ue;let Se=ke?4.5:6.9;for(let _t=1;_t<Se;_t+=.2){let jt=te.x+Math.sin(be)*_t,Ct=te.z+Math.cos(be)*_t;if(Math.min(Math.abs(jt-40*Math.round(jt/40)),Math.abs(Ct-40*Math.round(Ct/40)))>6.7){Se=_t-.25;break}}et?(Oe.rotation.y=be,Oe.translateZ(ke?-.26:.07),Oe.translateX(ke?0:-.31),Oe.position.y=(ke?1.45:1.14)+.005*Math.sin(At*31)*Math.min(1,Math.abs(Ye)*.07),Oe.rotation.x=-.09+de,Oe.translateX(-le*1.5),Oe.translateZ(de*1.65)):(Oe.translateZ(Se),Oe.position.y=ke?2.14:3.19,Oe.rotation.x=ke?-.167:-.225),Oe.rotation.z=ke?Ze*.115*Math.min(1,Math.abs(Ye)/9):le}let Le=fe?0:me.update(M,At,Et,!!(L||ee),ve.zoom&&!fe,Ft,ki),it=fe?(et?69:72)+Math.abs(Ye)*.25:ve.ShiftLeft?74:68-Le*16;fe&&(Oe.rotation.x+=gt*Math.sin(At*89),Oe.rotation.z+=gt*Math.cos(At*99));let Ge=ze.status();fe&&(Ge+=(Ge?"   /   ":"")+"HULL "+(100-Ae.userData.damage)+"%"+(Ae.userData.damage&&!ze.heat?"   X REPAIR":"")),lt.textContent!==Ge&&(lt.textContent=Ge),lt.className=ze.heat?"hot":"",Oe.fov=Qt.damp(Oe.fov,it,5,M),Oe.updateProjectionMatrix(),Oe.updateMatrixWorld(),us(M),Ft>0&&(Ft-=M)<=0&&(Bt[Et]=GA[Et][1]),ri-=M,ri<=0&&(gn("aim").textContent!=="+"&&(gn("aim").textContent="+"),ve.KeyJ&&!fe&&Ft<=0&&Su()),An=Math.max(0,An-M);for(let Se of $e){Se.userData.run(M,At,te);let _t=Ti(Se.position);if(Se.position.y=2.06+.29*Math.sin(At*2+Se.userData.index*1.7),_t<(Nt==="Ghost"?16:28)){if(_t>6.7){let jt=te.clone().sub(Se.position).setY(0),Ct=Se.userData.index===0?-1.55:Se.userData.index===1?1.55:0;jt.add(new jl(jt.z,0,-jt.x).normalize().multiplyScalar(Ct)),jt.normalize().multiplyScalar(M*2),Vo(Se.position.x+jt.x,Se.position.z+jt.z)&&Se.position.add(jt)}if((Se.delay-=M)<=0&&(dt-=fe?3:7,Se.delay=2,An=.35,ki(75),dt<=0))return ci("OFFLINE","Neural link severed.",[["RETRY",()=>ws(js()||{})]])}}Mo.style.boxShadow="inset 0 0 110px rgba(255,0,55,"+An*2+")";let rt=Jc(),He=Ti(rt),wt=rt.clone().setY(2.9).project(Oe),tn=gn("mark");tn.style.left=50+50*Qt.clamp(wt.x*(wt.z>1?-1:1),-.89,.89)+"%",tn.style.top=(wt.z>1?fe&&et?31:16:50-50*Qt.clamp(wt.y,-.8,.8))+"%",ys(tn,Ne===0?"":(wt.z>1?"\u21B6 TURN":"\u25C7")+"<br>"+Math.round(He)+" m"),ys(gn("task"),"<b>"+["RUST PIT","KOWLOON NEON","OVERPASS","AETHER SPIRE"][(te.x>=0?1:0)+(te.z<0?2:0)]+" &nbsp; / &nbsp; 0"+(Ne+1)+"</b><br>"+ye[Ne][2]+($e.length?" \u2022 "+$e.length+" hostile":"")),ys(gn("stats"),"<b>\u2665 "+dt+" &nbsp; "+ht+" XP &nbsp; "+Nt+"</b><br>"+(fe?Ln[Xe.indexOf(Ae)]+" \u2022 "+Math.round(Math.abs(Ye)*3.6)+" KM/H":GA[Et][0]+" / "+(Ft>0?"RELOADING":Bt[Et]))+" &nbsp; P \u2022 MENU");let qt=At<El?KA:!$e.length&&He<6?"E \u2022 "+ye[Ne][2]:fe?"H \u2022 Horn   Space \u2022 Brake   C \u2022 View   F \u2022 Exit":$e.length?"Click \u2022 Fire   Q \u2022 Jam   R \u2022 Reload":Hl()?"F \u2022 "+Ln[Xe.indexOf(Hl())]:$e.length?"J \u2022 Fire   Q \u2022 Jam   R \u2022 Reload":"WASD \u2022 Move   Shift \u2022 Sprint";gn("tip").textContent!==qt&&(gn("tip").textContent=qt),gn("tip").style.visibility=fe&&et&&At>=El&&He>=6?"hidden":"visible",gn("stats").style.display=fe&&et?"none":"block",gn("radar").style.visibility=fe&&et&&!ke?"hidden":"visible",Mo.classList.toggle("seated",!!(fe&&et)),(!fe||!et||ke||_e.refreshGPS)&&Cu(rt)}let ks=!1,Ku=pe.onBeforeRender,Gu=0;pe.onBeforeRender=function(...M){e===1&&!ks&&(Gu++%(t<.9?7:4)===0||!xe&&te)&&Ku.apply(this,M)},un.matrixWorldAutoUpdate=!1;let ps=0,Xo=performance.now(),Ni=document.createElement("output");Ni.style.cssText="position:fixed;z-index:100;top:6px;left:50%;transform:translateX(-50%);background:#050a1dee;color:#76ffef;font: bold 13px monospace;padding:5px 9px;pointer-events:none",Ni.hidden=!0,document.body.append(Ni);let xo=0,Ho=0;addEventListener("keydown",M=>{M.code==="F3"&&(M.preventDefault(),M.repeat||(Ni.hidden=!Ni.hidden,xo=0,Ho=performance.now(),Ni.textContent="Measuring\u2026"))});function xc(M){Ni.hidden||(xo++,M-Ho>=1e3&&(Ni.textContent=Math.round(xo*1e3/(M-Ho))+" FPS \xB7 "+Jn.domElement.width+" \xD7 "+Jn.domElement.height,xo=0,Ho=M));let J=Math.min(.06,(M-Xo)/1e3);Xo=M,(xe||!te)&&(At+=J,Qe.visible=Ne===5,Qe.visible&&(Qe.position.z+=J*3,Qe.position.z>38&&(Qe.position.z=-38)),xe?Eu(J):(Oe.position.set(-.45+Math.sin(At*.18)*.43,1.29,60.6),Oe.lookAt(1.2,3.07,46)),he(Oe,At),i.update(At),_.size&&_.values().next().value.color.setScalar(3.94+.11*Math.sin(At*31)-1.8*(Math.sin(At*2.37)>.997))),ze.audio(bt,At,xe),Re&&(Fe.gain.setTargetAtTime(xe&&fe?.051:0,bt.currentTime,.08),Re.frequency.setTargetAtTime((Ae?.userData.body?54:34)+Tt*(Ae?.userData.body?184:108),bt.currentTime,.06)),ne(xe||!te?J:0),Xu(Oe,At);for(let x of Xe)x.visible&&As(x);P(),ks=!1;for(let x=0;x<3;x++){let L=ze.patrol[x],ee=L.g.position;O[x].set(ee.x,-ee.z,L.lamps[1].lamp.visible?1:0,L.active?.74:0)}for(let x of un.children)x.visible&&x.updateMatrixWorld();tt.update(),xe&&fe&&et&&!Ae.userData.body&&(ks=St.update(Jn,Oe,te,be,Ye,J,At,Ae.userData.damage,Math.min(t,e,ze.heat?.85:1))),W.uniforms.color.value.setScalar(e),(xe||!te||ps!==e)&&(A(un,Oe),xe&&Ve.visible&&me.render(Jn,Oe.aspect),xe&&fe&&et&&_e.render(Jn,Oe.aspect),ps=xe||!te?0:e),requestAnimationFrame(xc)}Zl.innerHTML="<small>NEON ECLIPSE / LOADING CITY</small>",xu(T.patrol).then(()=>{TA(),Xo=performance.now(),xc(Xo)}).catch(M=>{Zl.textContent=M.message,console.error(M)})}rZ().catch(l=>{console.error(l),Zl.textContent=l.message});})();
