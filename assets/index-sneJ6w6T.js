(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ba="174",Zl=0,qa=1,Kl=2,ol=1,$l=2,mn=3,xn=0,Ie=1,qt=2,Rn=0,xi=1,It=2,Ya=3,ja=4,Jl=5,Gn=100,Ql=101,tc=102,ec=103,nc=104,ic=200,sc=201,rc=202,ac=203,Dr=204,Ur=205,oc=206,lc=207,cc=208,hc=209,uc=210,dc=211,fc=212,pc=213,mc=214,Nr=0,Or=1,Fr=2,Mi=3,Br=4,kr=5,zr=6,Hr=7,ll=0,gc=1,_c=2,Cn=0,vc=1,xc=2,Sc=3,cl=4,yc=5,Mc=6,bc=7,hl=300,bi=301,Ti=302,Gr=303,Vr=304,Xs=306,Wr=1e3,Wn=1001,Xr=1002,Ge=1003,Tc=1004,es=1005,ze=1006,Js=1007,rn=1008,Sn=1009,ul=1010,dl=1011,Yi=1012,Ta=1013,Xn=1014,an=1015,$i=1016,Ea=1017,wa=1018,Ei=1020,fl=35902,pl=1021,ml=1022,en=1023,gl=1024,_l=1025,Si=1026,wi=1027,Aa=1028,Pa=1029,vl=1030,Ra=1031,Ca=1033,Is=33776,Ls=33777,Ds=33778,Us=33779,qr=35840,Yr=35841,jr=35842,Zr=35843,Kr=36196,$r=37492,Jr=37496,Qr=37808,ta=37809,ea=37810,na=37811,ia=37812,sa=37813,ra=37814,aa=37815,oa=37816,la=37817,ca=37818,ha=37819,ua=37820,da=37821,Ns=36492,fa=36494,pa=36495,xl=36283,ma=36284,ga=36285,_a=36286,Ec=3200,wc=3201,Sl=0,Ac=1,Pn="",pe="srgb",Ai="srgb-linear",Fs="linear",ne="srgb",$n=7680,Za=519,Pc=512,Rc=513,Cc=514,yl=515,Ic=516,Lc=517,Dc=518,Uc=519,Bs=35044,Ka="300 es",gn=2e3,ks=2001;class Ci{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $a=1234567;const Xi=Math.PI/180,ji=180/Math.PI;function _n(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[s&255]+Ee[s>>8&255]+Ee[s>>16&255]+Ee[s>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Ft(s,t,e){return Math.max(t,Math.min(e,s))}function Ia(s,t){return(s%t+t)%t}function Nc(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Oc(s,t,e){return s!==t?(e-s)/(t-s):0}function qi(s,t,e){return(1-e)*s+e*t}function Fc(s,t,e,n){return qi(s,t,1-Math.exp(-e*n))}function Bc(s,t=1){return t-Math.abs(Ia(s,t*2)-t)}function kc(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function zc(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Hc(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Gc(s,t){return s+Math.random()*(t-s)}function Vc(s){return s*(.5-Math.random())}function Wc(s){s!==void 0&&($a=s);let t=$a+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xc(s){return s*Xi}function qc(s){return s*ji}function Yc(s){return(s&s-1)===0&&s!==0}function jc(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Kc(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*p,o*l);break;case"YXY":s.set(c*p,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ee(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const mt={DEG2RAD:Xi,RAD2DEG:ji,generateUUID:_n,clamp:Ft,euclideanModulo:Ia,mapLinear:Nc,inverseLerp:Oc,lerp:qi,damp:Fc,pingpong:Bc,smoothstep:kc,smootherstep:zc,randInt:Hc,randFloat:Gc,randFloatSpread:Vc,seededRandom:Wc,degToRad:Xc,radToDeg:qc,isPowerOfTwo:Yc,ceilPowerOfTwo:jc,floorPowerOfTwo:Zc,setQuaternionFromProperEuler:Kc,normalize:ee,denormalize:tn};class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ft(this.x,t.x,e.x),this.y=Ft(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ft(this.x,t,e),this.y=Ft(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ft(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t,e,n,i,r,a,o,c,l){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],b=i[1],T=i[4],v=i[7],R=i[2],w=i[5],P=i[8];return r[0]=a*_+o*b+c*R,r[3]=a*m+o*T+c*w,r[6]=a*f+o*v+c*P,r[1]=l*_+h*b+u*R,r[4]=l*m+h*T+u*w,r[7]=l*f+h*v+u*P,r[2]=d*_+p*b+g*R,r[5]=d*m+p*T+g*w,r[8]=d*f+p*v+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qs.makeScale(t,e)),this}rotate(t){return this.premultiply(Qs.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qs=new Ut;function Ml(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Zi(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $c(){const s=Zi("canvas");return s.style.display="block",s}const Ja={};function zn(s){s in Ja||(Ja[s]=!0,console.warn(s))}function Jc(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qc(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function th(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Qa=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),to=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eh(){const s={enabled:!0,workingColorSpace:Ai,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(i.r=vn(i.r),i.g=vn(i.g),i.b=vn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pn?Fs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ai]:{primaries:t,whitePoint:n,transfer:Fs,toXYZ:Qa,fromXYZ:to,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:Qa,fromXYZ:to,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),s}const Zt=eh();function vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function yi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Jn;class nh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Jn===void 0&&(Jn=Zi("canvas")),Jn.width=t.width,Jn.height=t.height;const n=Jn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Jn}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Zi("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=vn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vn(e[n]/255)*255):e[n]=vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ih=0;class La{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=_n(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(tr(i[a].image)):r.push(tr(i[a]))}else r=tr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function tr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?nh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sh=0;class be extends Ci{constructor(t=be.DEFAULT_IMAGE,e=be.DEFAULT_MAPPING,n=Wn,i=Wn,r=ze,a=rn,o=en,c=Sn,l=be.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=_n(),this.name="",this.source=new La(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wr:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wr:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}be.DEFAULT_IMAGE=null;be.DEFAULT_MAPPING=hl;be.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,i=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(l+1)/2,v=(p+1)/2,R=(f+1)/2,w=(h+d)/4,P=(u+_)/4,C=(g+m)/4;return T>v&&T>R?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=w/n,r=P/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=C/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=P/r,i=C/r),this.set(n,i,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ft(this.x,t.x,e.x),this.y=Ft(this.y,t.y,e.y),this.z=Ft(this.z,t.z,e.z),this.w=Ft(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ft(this.x,t,e),this.y=Ft(this.y,t,e),this.z=Ft(this.z,t,e),this.w=Ft(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rh extends Ci{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new La(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends rh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bl extends be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ah extends be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==p||h!==g){let m=1-o;const f=c*d+l*p+h*g+u*_,b=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){const R=Math.sqrt(T),w=Math.atan2(R,f*b);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}const v=o*b;if(c=c*m+d*v,l=l*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-o*p,t[e+2]=l*g+h*p+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),p=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ft(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ft(this.x,t.x,e.x),this.y=Ft(this.y,t.y,e.y),this.z=Ft(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ft(this.x,t,e),this.y=Ft(this.y,t,e),this.z=Ft(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return er.copy(this).projectOnVector(t),this.sub(er)}reflect(t){return this.sub(er.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ft(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const er=new E,eo=new Yn;class jn{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($e.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($e.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$e.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$e):$e.fromBufferAttribute(r,a),$e.applyMatrix4(t.matrixWorld),this.expandByPoint($e);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ns.copy(n.boundingBox)),ns.applyMatrix4(t.matrixWorld),this.union(ns)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$e),$e.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Di),is.subVectors(this.max,Di),Qn.subVectors(t.a,Di),ti.subVectors(t.b,Di),ei.subVectors(t.c,Di),yn.subVectors(ti,Qn),Mn.subVectors(ei,ti),Un.subVectors(Qn,ei);let e=[0,-yn.z,yn.y,0,-Mn.z,Mn.y,0,-Un.z,Un.y,yn.z,0,-yn.x,Mn.z,0,-Mn.x,Un.z,0,-Un.x,-yn.y,yn.x,0,-Mn.y,Mn.x,0,-Un.y,Un.x,0];return!nr(e,Qn,ti,ei,is)||(e=[1,0,0,0,1,0,0,0,1],!nr(e,Qn,ti,ei,is))?!1:(ss.crossVectors(yn,Mn),e=[ss.x,ss.y,ss.z],nr(e,Qn,ti,ei,is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$e).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($e).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hn=[new E,new E,new E,new E,new E,new E,new E,new E],$e=new E,ns=new jn,Qn=new E,ti=new E,ei=new E,yn=new E,Mn=new E,Un=new E,Di=new E,is=new E,ss=new E,Nn=new E;function nr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Nn.fromArray(s,r);const o=i.x*Math.abs(Nn.x)+i.y*Math.abs(Nn.y)+i.z*Math.abs(Nn.z),c=t.dot(Nn),l=e.dot(Nn),h=n.dot(Nn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const oh=new jn,Ui=new E,ir=new E;class Zn{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):oh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ui.subVectors(t,this.center);const e=Ui.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ui,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ir.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ui.copy(t.center).add(ir)),this.expandByPoint(Ui.copy(t.center).sub(ir))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const un=new E,sr=new E,rs=new E,bn=new E,rr=new E,as=new E,ar=new E;class qs{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){sr.copy(t).add(e).multiplyScalar(.5),rs.copy(e).sub(t).normalize(),bn.copy(this.origin).sub(sr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(rs),o=bn.dot(this.direction),c=-bn.dot(rs),l=bn.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(sr).addScaledVector(rs,d),p}intersectSphere(t,e){un.subVectors(t.center,this.origin);const n=un.dot(this.direction),i=un.dot(un)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,n,i,r){rr.subVectors(e,t),as.subVectors(n,t),ar.crossVectors(rr,as);let a=this.direction.dot(ar),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bn.subVectors(this.origin,t);const c=o*this.direction.dot(as.crossVectors(bn,as));if(c<0)return null;const l=o*this.direction.dot(rr.cross(bn));if(l<0||c+l>a)return null;const h=-o*bn.dot(ar);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,n,i,r,a,o,c,l,h,u,d,p,g,_,m){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,d,p,g,_,m)}set(t,e,n,i,r,a,o,c,l,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ni.setFromMatrixColumn(t,0).length(),r=1/ni.setFromMatrixColumn(t,1).length(),a=1/ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d+_*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lh,t,ch)}lookAt(t,e,n){const i=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),Tn.crossVectors(n,Oe),Tn.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),Tn.crossVectors(n,Oe)),Tn.normalize(),os.crossVectors(Oe,Tn),i[0]=Tn.x,i[4]=os.x,i[8]=Oe.x,i[1]=Tn.y,i[5]=os.y,i[9]=Oe.y,i[2]=Tn.z,i[6]=os.z,i[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],b=n[3],T=n[7],v=n[11],R=n[15],w=i[0],P=i[4],C=i[8],M=i[12],x=i[1],I=i[5],F=i[9],O=i[13],H=i[2],Z=i[6],V=i[10],$=i[14],G=i[3],nt=i[7],ct=i[11],xt=i[15];return r[0]=a*w+o*x+c*H+l*G,r[4]=a*P+o*I+c*Z+l*nt,r[8]=a*C+o*F+c*V+l*ct,r[12]=a*M+o*O+c*$+l*xt,r[1]=h*w+u*x+d*H+p*G,r[5]=h*P+u*I+d*Z+p*nt,r[9]=h*C+u*F+d*V+p*ct,r[13]=h*M+u*O+d*$+p*xt,r[2]=g*w+_*x+m*H+f*G,r[6]=g*P+_*I+m*Z+f*nt,r[10]=g*C+_*F+m*V+f*ct,r[14]=g*M+_*O+m*$+f*xt,r[3]=b*w+T*x+v*H+R*G,r[7]=b*P+T*I+v*Z+R*nt,r[11]=b*C+T*F+v*V+R*ct,r[15]=b*M+T*O+v*$+R*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*p-n*c*p)+_*(+e*c*p-e*l*d+r*a*d-i*a*p+i*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-i*o*h-e*c*u+e*o*d+i*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],b=u*m*l-_*d*l+_*c*p-o*m*p-u*c*f+o*d*f,T=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,v=h*_*l-g*u*l+g*o*p-a*_*p-h*o*f+a*u*f,R=g*u*c-h*_*c-g*o*d+a*_*d+h*o*m-a*u*m,w=e*b+n*T+i*v+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/w;return t[0]=b*P,t[1]=(_*d*r-u*m*r-_*i*p+n*m*p+u*i*f-n*d*f)*P,t[2]=(o*m*r-_*c*r+_*i*l-n*m*l-o*i*f+n*c*f)*P,t[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*p-n*c*p)*P,t[4]=T*P,t[5]=(h*m*r-g*d*r+g*i*p-e*m*p-h*i*f+e*d*f)*P,t[6]=(g*c*r-a*m*r-g*i*l+e*m*l+a*i*f-e*c*f)*P,t[7]=(a*d*r-h*c*r+h*i*l-e*d*l-a*i*p+e*c*p)*P,t[8]=v*P,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*f-e*u*f)*P,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*f+e*o*f)*P,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*P,t[12]=R*P,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*P,t[14]=(g*o*i-a*_*i-g*n*c+e*_*c+a*n*m-e*o*m)*P,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*d+e*o*d)*P,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,b=c*l,T=c*h,v=c*u,R=n.x,w=n.y,P=n.z;return i[0]=(1-(_+f))*R,i[1]=(p+v)*R,i[2]=(g-T)*R,i[3]=0,i[4]=(p-v)*w,i[5]=(1-(d+f))*w,i[6]=(m+b)*w,i[7]=0,i[8]=(g+T)*P,i[9]=(m-b)*P,i[10]=(1-(d+_))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ni.set(i[0],i[1],i[2]).length();const a=ni.set(i[4],i[5],i[6]).length(),o=ni.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Je.copy(this);const l=1/r,h=1/a,u=1/o;return Je.elements[0]*=l,Je.elements[1]*=l,Je.elements[2]*=l,Je.elements[4]*=h,Je.elements[5]*=h,Je.elements[6]*=h,Je.elements[8]*=u,Je.elements[9]*=u,Je.elements[10]*=u,e.setFromRotationMatrix(Je),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=gn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let p,g;if(o===gn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ks)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=gn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*l,p=(n+i)*h;let g,_;if(o===gn)g=(a+r)*u,_=-2*u;else if(o===ks)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ni=new E,Je=new $t,lh=new E(0,0,0),ch=new E(1,1,1),Tn=new E,os=new E,Oe=new E,no=new $t,io=new Yn;class on{constructor(t=0,e=0,n=0,i=on.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return no.makeRotationFromQuaternion(t),this.setFromRotationMatrix(no,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return io.setFromEuler(this),this.setFromQuaternion(io,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class Da{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let hh=0;const so=new E,ii=new Yn,dn=new $t,ls=new E,Ni=new E,uh=new E,dh=new Yn,ro=new E(1,0,0),ao=new E(0,1,0),oo=new E(0,0,1),lo={type:"added"},fh={type:"removed"},si={type:"childadded",child:null},or={type:"childremoved",child:null};class ve extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new E,e=new on,n=new Yn,i=new E(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new Ut}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ii.setFromAxisAngle(t,e),this.quaternion.multiply(ii),this}rotateOnWorldAxis(t,e){return ii.setFromAxisAngle(t,e),this.quaternion.premultiply(ii),this}rotateX(t){return this.rotateOnAxis(ro,t)}rotateY(t){return this.rotateOnAxis(ao,t)}rotateZ(t){return this.rotateOnAxis(oo,t)}translateOnAxis(t,e){return so.copy(t).applyQuaternion(this.quaternion),this.position.add(so.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ro,t)}translateY(t){return this.translateOnAxis(ao,t)}translateZ(t){return this.translateOnAxis(oo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ls.copy(t):ls.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(Ni,ls,this.up):dn.lookAt(ls,Ni,this.up),this.quaternion.setFromRotationMatrix(dn),i&&(dn.extractRotation(i.matrixWorld),ii.setFromRotationMatrix(dn),this.quaternion.premultiply(ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lo),si.child=t,this.dispatchEvent(si),si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fh),or.child=t,this.dispatchEvent(or),or.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lo),si.child=t,this.dispatchEvent(si),si.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,t,uh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,dh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new E(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new E,fn=new E,lr=new E,pn=new E,ri=new E,ai=new E,co=new E,cr=new E,hr=new E,ur=new E,dr=new ie,fr=new ie,pr=new ie;class je{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Qe.subVectors(t,e),i.cross(Qe);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Qe.subVectors(i,e),fn.subVectors(n,e),lr.subVectors(t,e);const a=Qe.dot(Qe),o=Qe.dot(fn),c=Qe.dot(lr),l=fn.dot(fn),h=fn.dot(lr),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pn.x),c.addScaledVector(a,pn.y),c.addScaledVector(o,pn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return dr.setScalar(0),fr.setScalar(0),pr.setScalar(0),dr.fromBufferAttribute(t,e),fr.fromBufferAttribute(t,n),pr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(dr,r.x),a.addScaledVector(fr,r.y),a.addScaledVector(pr,r.z),a}static isFrontFacing(t,e,n,i){return Qe.subVectors(n,e),fn.subVectors(t,e),Qe.cross(fn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Qe.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return je.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ri.subVectors(i,n),ai.subVectors(r,n),cr.subVectors(t,n);const c=ri.dot(cr),l=ai.dot(cr);if(c<=0&&l<=0)return e.copy(n);hr.subVectors(t,i);const h=ri.dot(hr),u=ai.dot(hr);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ri,a);ur.subVectors(t,r);const p=ri.dot(ur),g=ai.dot(ur);if(g>=0&&p<=g)return e.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ai,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return co.subVectors(r,i),o=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(co,o);const f=1/(m+_+d);return a=_*f,o=d*f,e.copy(n).addScaledVector(ri,a).addScaledVector(ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Tl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},cs={h:0,s:0,l:0};function mr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class _t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=Ia(t,1),e=Ft(e,0,1),n=Ft(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=mr(a,r,t+1/3),this.g=mr(a,r,t),this.b=mr(a,r,t-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){const n=Tl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vn(t.r),this.g=vn(t.g),this.b=vn(t.b),this}copyLinearToSRGB(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return Zt.fromWorkingColorSpace(we.copy(this),t),Math.round(Ft(we.r*255,0,255))*65536+Math.round(Ft(we.g*255,0,255))*256+Math.round(Ft(we.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(we.copy(this),e);const n=we.r,i=we.g,r=we.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=pe){Zt.fromWorkingColorSpace(we.copy(this),t);const e=we.r,n=we.g,i=we.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(En),this.setHSL(En.h+t,En.s+e,En.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(En),t.getHSL(cs);const n=qi(En.h,cs.h,e),i=qi(En.s,cs.s,e),r=qi(En.l,cs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const we=new _t;_t.NAMES=Tl;let ph=0;class In extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=_n(),this.name="",this.type="Material",this.blending=xi,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dr,this.blendDst=Ur,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$n,this.stencilZFail=$n,this.stencilZPass=$n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ur&&(n.blendDst=this.blendDst),this.blendEquation!==Gn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Za&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$n&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$n&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$n&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xt extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new E,hs=new At;let mh=0;class fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bs,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hs.fromBufferAttribute(this,e),hs.applyMatrix3(t),this.setXY(e,hs.x,hs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),r=ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bs&&(t.usage=this.usage),t}}class El extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class wl extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let gh=0;const Ye=new $t,gr=new ve,oi=new E,Fe=new jn,Oi=new jn,ye=new E;class Yt extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ml(t)?wl:El)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return gr.lookAt(t),gr.updateMatrix(),this.applyMatrix4(gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Fe.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Fe.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Fe.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Fe.min),this.boundingBox.expandByPoint(Fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(Fe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Oi.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(Fe.min,Oi.min),Fe.expandByPoint(ye),ye.addVectors(Fe.max,Oi.max),Fe.expandByPoint(ye)):(Fe.expandByPoint(Oi.min),Fe.expandByPoint(Oi.max))}Fe.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ye.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ye.fromBufferAttribute(o,l),c&&(oi.fromBufferAttribute(t,l),ye.add(oi)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new E,c[C]=new E;const l=new E,h=new E,u=new E,d=new At,p=new At,g=new At,_=new E,m=new E;function f(C,M,x){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),p.sub(d),g.sub(d);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[C].add(_),o[M].add(_),o[x].add(_),c[C].add(m),c[M].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,M=b.length;C<M;++C){const x=b[C],I=x.start,F=x.count;for(let O=I,H=I+F;O<H;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const T=new E,v=new E,R=new E,w=new E;function P(C){R.fromBufferAttribute(i,C),w.copy(R);const M=o[C];T.copy(M),T.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(w,M);const I=v.dot(c[C])<0?-1:1;a.setXYZW(C,T.x,T.y,T.z,I)}for(let C=0,M=b.length;C<M;++C){const x=b[C],I=x.start,F=x.count;for(let O=I,H=I+F;O<H;O+=3)P(t.getX(O+0)),P(t.getX(O+1)),P(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new E,r=new E,a=new E,o=new E,c=new E,l=new E,h=new E,u=new E;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new fe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Yt,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ho=new $t,On=new qs,us=new Zn,uo=new E,ds=new E,fs=new E,ps=new E,_r=new E,ms=new E,fo=new E,gs=new E;class Et extends ve{constructor(t=new Yt,e=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){ms.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(_r.fromBufferAttribute(u,t),a?ms.addScaledVector(_r,h):ms.addScaledVector(_r.sub(e),h))}e.add(ms)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere),us.applyMatrix4(r),On.copy(t.ray).recast(t.near),!(us.containsPoint(On.origin)===!1&&(On.intersectSphere(us,uo)===null||On.origin.distanceToSquared(uo)>(t.far-t.near)**2))&&(ho.copy(r).invert(),On.copy(t.ray).applyMatrix4(ho),!(n.boundingBox!==null&&On.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,On)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,R=T;v<R;v+=3){const w=o.getX(v),P=o.getX(v+1),C=o.getX(v+2);i=_s(this,f,t,n,l,h,u,w,P,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const b=o.getX(m),T=o.getX(m+1),v=o.getX(m+2);i=_s(this,a,t,n,l,h,u,b,T,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,R=T;v<R;v+=3){const w=v,P=v+1,C=v+2;i=_s(this,f,t,n,l,h,u,w,P,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const b=m,T=m+1,v=m+2;i=_s(this,a,t,n,l,h,u,b,T,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function _h(s,t,e,n,i,r,a,o){let c;if(t.side===Ie?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===xn,o),c===null)return null;gs.copy(o),gs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(gs);return l<e.near||l>e.far?null:{distance:l,point:gs.clone(),object:s}}function _s(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,ds),s.getVertexPosition(c,fs),s.getVertexPosition(l,ps);const h=_h(s,t,e,n,ds,fs,ps,fo);if(h){const u=new E;je.getBarycoord(fo,ds,fs,ps,u),i&&(h.uv=je.getInterpolatedAttribute(i,o,c,l,u,new At)),r&&(h.uv1=je.getInterpolatedAttribute(r,o,c,l,u,new At)),a&&(h.normal=je.getInterpolatedAttribute(a,o,c,l,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new E,materialIndex:0};je.getNormal(ds,fs,ps,d.normal),h.face=d,h.barycoord=u}return h}class Ji extends Yt{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(_,m,f,b,T,v,R,w,P,C,M){const x=v/P,I=R/C,F=v/2,O=R/2,H=w/2,Z=P+1,V=C+1;let $=0,G=0;const nt=new E;for(let ct=0;ct<V;ct++){const xt=ct*I-O;for(let Bt=0;Bt<Z;Bt++){const se=Bt*x-F;nt[_]=se*b,nt[m]=xt*T,nt[f]=H,l.push(nt.x,nt.y,nt.z),nt[_]=0,nt[m]=0,nt[f]=w>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Bt/P),u.push(1-ct/C),$+=1}}for(let ct=0;ct<C;ct++)for(let xt=0;xt<P;xt++){const Bt=d+xt+Z*ct,se=d+xt+Z*(ct+1),q=d+(xt+1)+Z*(ct+1),tt=d+(xt+1)+Z*ct;c.push(Bt,se,tt),c.push(se,q,tt),G+=6}o.addGroup(p,G,M),p+=G,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Re(s){const t={};for(let e=0;e<s.length;e++){const n=Pi(s[e]);for(const i in n)t[i]=n[i]}return t}function vh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Al(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const xh={clone:Pi,merge:Re};var Sh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ve extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sh,this.fragmentShader=yh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pi(t.uniforms),this.uniformsGroups=vh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Pl extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wn=new E,po=new At,mo=new At;class ke extends Pl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ji*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(Xi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wn.x,wn.y).multiplyScalar(-t/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wn.x,wn.y).multiplyScalar(-t/wn.z)}getViewSize(t,e){return this.getViewBounds(t,po,mo),e.subVectors(mo,po)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xi*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const li=-90,ci=1;class Mh extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ke(li,ci,t,e);i.layers=this.layers,this.add(i);const r=new ke(li,ci,t,e);r.layers=this.layers,this.add(r);const a=new ke(li,ci,t,e);a.layers=this.layers,this.add(a);const o=new ke(li,ci,t,e);o.layers=this.layers,this.add(o);const c=new ke(li,ci,t,e);c.layers=this.layers,this.add(c);const l=new ke(li,ci,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rl extends be{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:bi,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bh extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Rl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ji(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:Rn});r.uniforms.tEquirect.value=e;const a=new Et(i,r),o=e.minFilter;return e.minFilter===rn&&(e.minFilter=ze),new Mh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class ce extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Th={type:"move"};class vr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Th)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Eh extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bs,this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Pe=new E;class zs{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),r=ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new zs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hs extends In{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let hi;const Fi=new E,ui=new E,di=new E,fi=new At,Bi=new At,Cl=new $t,vs=new E,ki=new E,xs=new E,go=new At,xr=new At,_o=new At;class va extends ve{constructor(t=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",hi===void 0){hi=new Yt;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wh(e,5);hi.setIndex([0,1,2,0,2,3]),hi.setAttribute("position",new zs(n,3,0,!1)),hi.setAttribute("uv",new zs(n,2,3,!1))}this.geometry=hi,this.material=t,this.center=new At(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ui.setFromMatrixScale(this.matrixWorld),Cl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),di.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ui.multiplyScalar(-di.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Ss(vs.set(-.5,-.5,0),di,a,ui,i,r),Ss(ki.set(.5,-.5,0),di,a,ui,i,r),Ss(xs.set(.5,.5,0),di,a,ui,i,r),go.set(0,0),xr.set(1,0),_o.set(1,1);let o=t.ray.intersectTriangle(vs,ki,xs,!1,Fi);if(o===null&&(Ss(ki.set(-.5,.5,0),di,a,ui,i,r),xr.set(0,1),o=t.ray.intersectTriangle(vs,xs,ki,!1,Fi),o===null))return;const c=t.ray.origin.distanceTo(Fi);c<t.near||c>t.far||e.push({distance:c,point:Fi.clone(),uv:je.getInterpolation(Fi,vs,ki,xs,go,xr,_o,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ss(s,t,e,n,i,r){fi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Bi.x=r*fi.x-i*fi.y,Bi.y=i*fi.x+r*fi.y):Bi.copy(fi),s.copy(t),s.x+=Bi.x,s.y+=Bi.y,s.applyMatrix4(Cl)}class Ah extends be{constructor(t=null,e=1,n=1,i,r,a,o,c,l=Ge,h=Ge,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vo extends fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const pi=new $t,xo=new $t,ys=[],So=new jn,Ph=new $t,zi=new Et,Hi=new Zn;class Il extends Et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ph)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pi),So.copy(t.boundingBox).applyMatrix4(pi),this.boundingBox.union(So)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pi),Hi.copy(t.boundingSphere).applyMatrix4(pi),this.boundingSphere.union(Hi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(zi.geometry=this.geometry,zi.material=this.material,zi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hi.copy(this.boundingSphere),Hi.applyMatrix4(n),t.ray.intersectsSphere(Hi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,pi),xo.multiplyMatrices(n,pi),zi.matrixWorld=xo,zi.raycast(t,ys);for(let a=0,o=ys.length;a<o;a++){const c=ys[a];c.instanceId=r,c.object=this,e.push(c)}ys.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ah(new Float32Array(i*this.count),i,this.count,Aa,an));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sr=new E,Rh=new E,Ch=new Ut;class An{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Sr.subVectors(n,e).cross(Rh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Sr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ch.getNormalMatrix(t),i=this.coplanarPoint(Sr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fn=new Zn,Ms=new E;class Ua{constructor(t=new An,e=new An,n=new An,i=new An,r=new An,a=new An){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],_=i[10],m=i[11],f=i[12],b=i[13],T=i[14],v=i[15];if(n[0].setComponents(c-r,d-l,m-p,v-f).normalize(),n[1].setComponents(c+r,d+l,m+p,v+f).normalize(),n[2].setComponents(c+a,d+h,m+g,v+b).normalize(),n[3].setComponents(c-a,d-h,m-g,v-b).normalize(),n[4].setComponents(c-o,d-u,m-_,v-T).normalize(),e===gn)n[5].setComponents(c+o,d+u,m+_,v+T).normalize();else if(e===ks)n[5].setComponents(o,u,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){return Fn.center.set(0,0,0),Fn.radius=.7071067811865476,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ms.x=i.normal.x>0?t.max.x:t.min.x,Ms.y=i.normal.y>0?t.max.y:t.min.y,Ms.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ms)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ce extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Gs=new E,Vs=new E,yo=new $t,Gi=new qs,bs=new Zn,yr=new E,Mo=new E;class He extends ve{constructor(t=new Yt,e=new Ce){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Gs.fromBufferAttribute(e,i-1),Vs.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Gs.distanceTo(Vs);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bs.copy(n.boundingSphere),bs.applyMatrix4(i),bs.radius+=r,t.ray.intersectsSphere(bs)===!1)return;yo.copy(i).invert(),Gi.copy(t.ray).applyMatrix4(yo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const f=h.getX(_),b=h.getX(_+1),T=Ts(this,t,Gi,c,f,b,_);T&&e.push(T)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=Ts(this,t,Gi,c,_,m,g-1);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const f=Ts(this,t,Gi,c,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){const _=Ts(this,t,Gi,c,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ts(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(Gs.fromBufferAttribute(o,i),Vs.fromBufferAttribute(o,r),e.distanceSqToSegment(Gs,Vs,yr,Mo)>n)return;yr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(yr);if(!(l<t.near||l>t.far))return{distance:l,point:Mo.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const bo=new E,To=new E;class Ll extends He{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)bo.fromBufferAttribute(e,i),To.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bo.distanceTo(To);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mr extends He{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Dl extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Eo=new $t,xa=new qs,Es=new Zn,ws=new E;class Sa extends ve{constructor(t=new Yt,e=new Dl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(i),Es.radius+=r,t.ray.intersectsSphere(Es)===!1)return;Eo.copy(i).invert(),xa.copy(t.ray).applyMatrix4(Eo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,_=p;g<_;g++){const m=l.getX(g);ws.fromBufferAttribute(u,m),wo(ws,m,c,i,t,e,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p;g<_;g++)ws.fromBufferAttribute(u,g),wo(ws,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wo(s,t,e,n,i,r,a){const o=xa.distanceSqToPoint(s);if(o<e){const c=new E;xa.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ri extends be{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ul extends be{constructor(t,e,n,i,r,a,o,c,l,h=Si){if(h!==Si&&h!==wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Si&&(n=Xn),n===void 0&&h===wi&&(n=Ei),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ge,this.minFilter=c!==void 0?c:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new La(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ki extends Yt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new E,h=new At;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*i;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Na extends Yt{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;b(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(p,2));function b(){const v=new E,R=new E;let w=0;const P=(e-t)/n;for(let C=0;C<=r;C++){const M=[],x=C/r,I=x*(e-t)+t;for(let F=0;F<=i;F++){const O=F/i,H=O*c+o,Z=Math.sin(H),V=Math.cos(H);R.x=I*Z,R.y=-x*n+m,R.z=I*V,u.push(R.x,R.y,R.z),v.set(Z,P,V).normalize(),d.push(v.x,v.y,v.z),p.push(O,1-x),M.push(g++)}_.push(M)}for(let C=0;C<i;C++)for(let M=0;M<r;M++){const x=_[M][C],I=_[M+1][C],F=_[M+1][C+1],O=_[M][C+1];(t>0||M!==0)&&(h.push(x,I,O),w+=3),(e>0||M!==r-1)&&(h.push(I,F,O),w+=3)}l.addGroup(f,w,0),f+=w}function T(v){const R=g,w=new At,P=new E;let C=0;const M=v===!0?t:e,x=v===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*x,0),d.push(0,x,0),p.push(.5,.5),g++;const I=g;for(let F=0;F<=i;F++){const H=F/i*c+o,Z=Math.cos(H),V=Math.sin(H);P.x=M*V,P.y=m*x,P.z=M*Z,u.push(P.x,P.y,P.z),d.push(0,x,0),w.x=Z*.5+.5,w.y=V*.5*x+.5,p.push(w.x,w.y),g++}for(let F=0;F<i;F++){const O=R+F,H=I+F;v===!0?h.push(H,H+1,O):h.push(H+1,H,O),C+=3}l.addGroup(f,C,v===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Na(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ys extends Yt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const T=new E,v=new E,R=new E;for(let w=0;w<e.length;w+=3)p(e[w+0],T),p(e[w+1],v),p(e[w+2],R),c(T,v,R,b)}function c(b,T,v,R){const w=R+1,P=[];for(let C=0;C<=w;C++){P[C]=[];const M=b.clone().lerp(v,C/w),x=T.clone().lerp(v,C/w),I=w-C;for(let F=0;F<=I;F++)F===0&&C===w?P[C][F]=M:P[C][F]=M.clone().lerp(x,F/I)}for(let C=0;C<w;C++)for(let M=0;M<2*(w-C)-1;M++){const x=Math.floor(M/2);M%2===0?(d(P[C][x+1]),d(P[C+1][x]),d(P[C][x])):(d(P[C][x+1]),d(P[C+1][x+1]),d(P[C+1][x]))}}function l(b){const T=new E;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(b),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){const b=new E;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];const v=m(b)/2/Math.PI+.5,R=f(b)/Math.PI+.5;a.push(v,1-R)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){const T=a[b+0],v=a[b+2],R=a[b+4],w=Math.max(T,v,R),P=Math.min(T,v,R);w>.9&&P<.1&&(T<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),R<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function p(b,T){const v=b*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function g(){const b=new E,T=new E,v=new E,R=new E,w=new At,P=new At,C=new At;for(let M=0,x=0;M<r.length;M+=9,x+=6){b.set(r[M+0],r[M+1],r[M+2]),T.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),w.set(a[x+0],a[x+1]),P.set(a[x+2],a[x+3]),C.set(a[x+4],a[x+5]),R.copy(b).add(T).add(v).divideScalar(3);const I=m(R);_(w,x+0,b,I),_(P,x+2,T,I),_(C,x+4,v,I)}}function _(b,T,v,R){R<0&&b.x===1&&(a[T]=b.x-1),v.x===0&&v.z===0&&(a[T]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.vertices,t.indices,t.radius,t.details)}}class Oa extends Ys{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oa(t.radius,t.detail)}}class Ws extends Ys{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ws(t.radius,t.detail)}}class ln extends Yt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const b=f*d-a;for(let T=0;T<l;T++){const v=T*u-r;g.push(v,-b,0),_.push(0,0,1),m.push(T/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<o;b++){const T=b+l*f,v=b+l*(f+1),R=b+1+l*(f+1),w=b+1+l*f;p.push(T,v,w),p.push(v,R,w)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ue extends Yt{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/i,p=new E,g=new At;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let f=0;f<n;f++){const b=f+m,T=b,v=b+n+1,R=b+n+2,w=b+1;o.push(T,v,w),o.push(v,R,w)}}this.setIndex(o),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Be extends Yt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new E,d=new E,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const b=[],T=f/n;let v=0;f===0&&a===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const w=R/e;u.x=-t*Math.cos(i+w*r)*Math.sin(a+T*o),u.y=t*Math.cos(a+T*o),u.z=t*Math.sin(i+w*r)*Math.sin(a+T*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+v,1-T),b.push(l++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){const T=h[f][b+1],v=h[f][b],R=h[f+1][b],w=h[f+1][b+1];(f!==0||a>0)&&p.push(T,v,w),(f!==n-1||c<Math.PI)&&p.push(v,R,w)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class js extends Yt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new E,u=new E,d=new E;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,b=(i+1)*p+g;a.push(_,m,b),a.push(m,f,b)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class mi extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ih extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ec,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lh extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ao={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Dh{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const Uh=new Dh;class Fa{constructor(t){this.manager=t!==void 0?t:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";class Nh extends Fa{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ao.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Zi("img");function c(){h(),Ao.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Oh extends Fa{constructor(t){super(t)}load(t,e,n,i){const r=new be,a=new Nh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Nl extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fh extends Nl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const br=new $t,Po=new E,Ro=new E;class Bh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Po.setFromMatrixPosition(t.matrixWorld),e.position.copy(Po),Ro.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ro),e.updateMatrixWorld(),br.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(br),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(br)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Co=new $t,Vi=new E,Tr=new E;class kh extends Bh{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Vi),Tr.copy(n.position),Tr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Tr),n.updateMatrixWorld(),i.makeTranslation(-Vi.x,-Vi.y,-Vi.z),Co.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Co)}}class zh extends Nl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Hh extends Pl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gh extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Vh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Io(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Io();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Io(){return performance.now()}const Lo=new $t;class Ol{constructor(t,e,n=0,i=1/0){this.ray=new qs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lo.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lo),this}intersectObject(t,e=!0,n=[]){return ya(t,this,n,e),n.sort(Do),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)ya(t[i],this,n,e);return n.sort(Do),n}}function Do(s,t){return s.distance-t.distance}function ya(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)ya(r[a],t,e,!0)}}class Wh{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ft(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}function Uo(s,t,e,n){const i=Xh(n);switch(e){case pl:return s*t;case gl:return s*t;case _l:return s*t*2;case Aa:return s*t/i.components*i.byteLength;case Pa:return s*t/i.components*i.byteLength;case vl:return s*t*2/i.components*i.byteLength;case Ra:return s*t*2/i.components*i.byteLength;case ml:return s*t*3/i.components*i.byteLength;case en:return s*t*4/i.components*i.byteLength;case Ca:return s*t*4/i.components*i.byteLength;case Is:case Ls:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ds:case Us:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yr:case Zr:return Math.max(s,16)*Math.max(t,8)/4;case qr:case jr:return Math.max(s,8)*Math.max(t,8)/2;case Kr:case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case na:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ia:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ra:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case aa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case oa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case la:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ca:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ha:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ua:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case da:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ns:case fa:case pa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case xl:case ma:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ga:case _a:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xh(s){switch(s){case Sn:case ul:return{byteLength:1,components:1};case Yi:case dl:case $i:return{byteLength:2,components:1};case Ea:case wa:return{byteLength:2,components:4};case Xn:case Ta:case an:return{byteLength:4,components:1};case fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ba}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ba);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fl(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function qh(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jh=`#ifdef USE_ALPHAHASH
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
#endif`,Zh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$h=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qh=`#ifdef USE_AOMAP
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
#endif`,tu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eu=`#ifdef USE_BATCHING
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
#endif`,nu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,su=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,au=`#ifdef USE_IRIDESCENCE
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
#endif`,ou=`#ifdef USE_BUMPMAP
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
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,du=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gu=`#define PI 3.141592653589793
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
} // validated`,_u=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vu=`vec3 transformedNormal = objectNormal;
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
#endif`,xu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eu=`#ifdef USE_ENVMAP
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
#endif`,wu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Au=`#ifdef USE_ENVMAP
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
#endif`,Pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ru=`#ifdef USE_ENVMAP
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
#endif`,Cu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Du=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uu=`#ifdef USE_GRADIENTMAP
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
}`,Nu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ou=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bu=`uniform bool receiveShadow;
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
#endif`,ku=`#ifdef USE_ENVMAP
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
#endif`,zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wu=`PhysicalMaterial material;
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
#endif`,Xu=`struct PhysicalMaterial {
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
}`,qu=`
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
#endif`,Yu=`#if defined( RE_IndirectDiffuse )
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
#endif`,ju=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ku=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$u=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ju=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,td=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ed=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nd=`#if defined( USE_POINTS_UV )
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
#endif`,id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ad=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ld=`#ifdef USE_MORPHTARGETS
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
#endif`,cd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ud=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,md=`#ifdef USE_NORMALMAP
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
#endif`,gd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Md=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ed=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ad=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Id=`float getShadowMask() {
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
}`,Ld=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dd=`#ifdef USE_SKINNING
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
#endif`,Ud=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,Od=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zd=`#ifdef USE_TRANSMISSION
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
#endif`,Hd=`#ifdef USE_TRANSMISSION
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yd=`uniform sampler2D t2D;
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
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$d=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jd=`#include <common>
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
}`,Qd=`#if DEPTH_PACKING == 3200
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
}`,tf=`#define DISTANCE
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
}`,ef=`#define DISTANCE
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
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`uniform float scale;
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
}`,af=`uniform vec3 diffuse;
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
}`,of=`#include <common>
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
}`,lf=`uniform vec3 diffuse;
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
}`,cf=`#define LAMBERT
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
}`,hf=`#define LAMBERT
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
}`,uf=`#define MATCAP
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
}`,df=`#define MATCAP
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
}`,ff=`#define NORMAL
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
}`,pf=`#define NORMAL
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
}`,mf=`#define PHONG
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
}`,gf=`#define PHONG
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
}`,_f=`#define STANDARD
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
}`,vf=`#define STANDARD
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
}`,xf=`#define TOON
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
}`,Sf=`#define TOON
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
}`,yf=`uniform float size;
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
}`,Mf=`uniform vec3 diffuse;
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
}`,bf=`#include <common>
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
}`,Tf=`uniform vec3 color;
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
}`,Ef=`uniform float rotation;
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
}`,wf=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Yh,alphahash_pars_fragment:jh,alphamap_fragment:Zh,alphamap_pars_fragment:Kh,alphatest_fragment:$h,alphatest_pars_fragment:Jh,aomap_fragment:Qh,aomap_pars_fragment:tu,batching_pars_vertex:eu,batching_vertex:nu,begin_vertex:iu,beginnormal_vertex:su,bsdfs:ru,iridescence_fragment:au,bumpmap_pars_fragment:ou,clipping_planes_fragment:lu,clipping_planes_pars_fragment:cu,clipping_planes_pars_vertex:hu,clipping_planes_vertex:uu,color_fragment:du,color_pars_fragment:fu,color_pars_vertex:pu,color_vertex:mu,common:gu,cube_uv_reflection_fragment:_u,defaultnormal_vertex:vu,displacementmap_pars_vertex:xu,displacementmap_vertex:Su,emissivemap_fragment:yu,emissivemap_pars_fragment:Mu,colorspace_fragment:bu,colorspace_pars_fragment:Tu,envmap_fragment:Eu,envmap_common_pars_fragment:wu,envmap_pars_fragment:Au,envmap_pars_vertex:Pu,envmap_physical_pars_fragment:ku,envmap_vertex:Ru,fog_vertex:Cu,fog_pars_vertex:Iu,fog_fragment:Lu,fog_pars_fragment:Du,gradientmap_pars_fragment:Uu,lightmap_pars_fragment:Nu,lights_lambert_fragment:Ou,lights_lambert_pars_fragment:Fu,lights_pars_begin:Bu,lights_toon_fragment:zu,lights_toon_pars_fragment:Hu,lights_phong_fragment:Gu,lights_phong_pars_fragment:Vu,lights_physical_fragment:Wu,lights_physical_pars_fragment:Xu,lights_fragment_begin:qu,lights_fragment_maps:Yu,lights_fragment_end:ju,logdepthbuf_fragment:Zu,logdepthbuf_pars_fragment:Ku,logdepthbuf_pars_vertex:$u,logdepthbuf_vertex:Ju,map_fragment:Qu,map_pars_fragment:td,map_particle_fragment:ed,map_particle_pars_fragment:nd,metalnessmap_fragment:id,metalnessmap_pars_fragment:sd,morphinstance_vertex:rd,morphcolor_vertex:ad,morphnormal_vertex:od,morphtarget_pars_vertex:ld,morphtarget_vertex:cd,normal_fragment_begin:hd,normal_fragment_maps:ud,normal_pars_fragment:dd,normal_pars_vertex:fd,normal_vertex:pd,normalmap_pars_fragment:md,clearcoat_normal_fragment_begin:gd,clearcoat_normal_fragment_maps:_d,clearcoat_pars_fragment:vd,iridescence_pars_fragment:xd,opaque_fragment:Sd,packing:yd,premultiplied_alpha_fragment:Md,project_vertex:bd,dithering_fragment:Td,dithering_pars_fragment:Ed,roughnessmap_fragment:wd,roughnessmap_pars_fragment:Ad,shadowmap_pars_fragment:Pd,shadowmap_pars_vertex:Rd,shadowmap_vertex:Cd,shadowmask_pars_fragment:Id,skinbase_vertex:Ld,skinning_pars_vertex:Dd,skinning_vertex:Ud,skinnormal_vertex:Nd,specularmap_fragment:Od,specularmap_pars_fragment:Fd,tonemapping_fragment:Bd,tonemapping_pars_fragment:kd,transmission_fragment:zd,transmission_pars_fragment:Hd,uv_pars_fragment:Gd,uv_pars_vertex:Vd,uv_vertex:Wd,worldpos_vertex:Xd,background_vert:qd,background_frag:Yd,backgroundCube_vert:jd,backgroundCube_frag:Zd,cube_vert:Kd,cube_frag:$d,depth_vert:Jd,depth_frag:Qd,distanceRGBA_vert:tf,distanceRGBA_frag:ef,equirect_vert:nf,equirect_frag:sf,linedashed_vert:rf,linedashed_frag:af,meshbasic_vert:of,meshbasic_frag:lf,meshlambert_vert:cf,meshlambert_frag:hf,meshmatcap_vert:uf,meshmatcap_frag:df,meshnormal_vert:ff,meshnormal_frag:pf,meshphong_vert:mf,meshphong_frag:gf,meshphysical_vert:_f,meshphysical_frag:vf,meshtoon_vert:xf,meshtoon_frag:Sf,points_vert:yf,points_frag:Mf,shadow_vert:bf,shadow_frag:Tf,sprite_vert:Ef,sprite_frag:wf},et={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},sn={basic:{uniforms:Re([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Re([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new _t(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Re([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Re([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Re([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new _t(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Re([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Re([et.points,et.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Re([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Re([et.common,et.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Re([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Re([et.sprite,et.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Re([et.common,et.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Re([et.lights,et.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};sn.physical={uniforms:Re([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const As={r:0,b:0,g:0},Bn=new on,Af=new $t;function Pf(s,t,e,n,i,r,a){const o=new _t(0);let c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(T){let v=T.isScene===!0?T.background:null;return v&&v.isTexture&&(v=(T.backgroundBlurriness>0?e:t).get(v)),v}function _(T){let v=!1;const R=g(T);R===null?f(o,c):R&&R.isColor&&(f(R,1),v=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(T,v){const R=g(v);R&&(R.isCubeTexture||R.mapping===Xs)?(h===void 0&&(h=new Et(new Ji(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Pi(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Bn.copy(v.backgroundRotation),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Af.makeRotationFromEuler(Bn)),h.material.toneMapped=Zt.getTransfer(R.colorSpace)!==ne,(u!==R||d!==R.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,p=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Et(new ln(2,2),new Ve({name:"BackgroundMaterial",uniforms:Pi(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(R.colorSpace)!==ne,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=R,d=R.version,p=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function f(T,v){T.getRGB(As,Al(s)),n.buffers.color.setClear(As.r,As.g,As.b,v,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,v=1){o.set(T),c=v,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,f(o,c)},render:_,addToRenderList:m,dispose:b}}function Rf(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(x,I,F,O,H){let Z=!1;const V=u(O,F,I);r!==V&&(r=V,l(r.object)),Z=p(x,O,F,H),Z&&g(x,O,F,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(x,I,F,O),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function u(x,I,F){const O=F.wireframe===!0;let H=n[x.id];H===void 0&&(H={},n[x.id]=H);let Z=H[I.id];Z===void 0&&(Z={},H[I.id]=Z);let V=Z[O];return V===void 0&&(V=d(c()),Z[O]=V),V}function d(x){const I=[],F=[],O=[];for(let H=0;H<e;H++)I[H]=0,F[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:O,object:x,attributes:{},index:null}}function p(x,I,F,O){const H=r.attributes,Z=I.attributes;let V=0;const $=F.getAttributes();for(const G in $)if($[G].location>=0){const ct=H[G];let xt=Z[G];if(xt===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(xt=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(xt=x.instanceColor)),ct===void 0||ct.attribute!==xt||xt&&ct.data!==xt.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(x,I,F,O){const H={},Z=I.attributes;let V=0;const $=F.getAttributes();for(const G in $)if($[G].location>=0){let ct=Z[G];ct===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor));const xt={};xt.attribute=ct,ct&&ct.data&&(xt.data=ct.data),H[G]=xt,V++}r.attributes=H,r.attributesNum=V,r.index=O}function _(){const x=r.newAttributes;for(let I=0,F=x.length;I<F;I++)x[I]=0}function m(x){f(x,0)}function f(x,I){const F=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;F[x]=1,O[x]===0&&(s.enableVertexAttribArray(x),O[x]=1),H[x]!==I&&(s.vertexAttribDivisor(x,I),H[x]=I)}function b(){const x=r.newAttributes,I=r.enabledAttributes;for(let F=0,O=I.length;F<O;F++)I[F]!==x[F]&&(s.disableVertexAttribArray(F),I[F]=0)}function T(x,I,F,O,H,Z,V){V===!0?s.vertexAttribIPointer(x,I,F,H,Z):s.vertexAttribPointer(x,I,F,O,H,Z)}function v(x,I,F,O){_();const H=O.attributes,Z=F.getAttributes(),V=I.defaultAttributeValues;for(const $ in Z){const G=Z[$];if(G.location>=0){let nt=H[$];if(nt===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor)),nt!==void 0){const ct=nt.normalized,xt=nt.itemSize,Bt=t.get(nt);if(Bt===void 0)continue;const se=Bt.buffer,q=Bt.type,tt=Bt.bytesPerElement,gt=q===s.INT||q===s.UNSIGNED_INT||nt.gpuType===Ta;if(nt.isInterleavedBufferAttribute){const rt=nt.data,Tt=rt.stride,Kt=nt.offset;if(rt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<G.locationSize;Pt++)f(G.location+Pt,rt.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Pt=0;Pt<G.locationSize;Pt++)m(G.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,se);for(let Pt=0;Pt<G.locationSize;Pt++)T(G.location+Pt,xt/G.locationSize,q,ct,Tt*tt,(Kt+xt/G.locationSize*Pt)*tt,gt)}else{if(nt.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)f(G.location+rt,nt.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let rt=0;rt<G.locationSize;rt++)m(G.location+rt);s.bindBuffer(s.ARRAY_BUFFER,se);for(let rt=0;rt<G.locationSize;rt++)T(G.location+rt,xt/G.locationSize,q,ct,xt*tt,xt/G.locationSize*rt*tt,gt)}}else if(V!==void 0){const ct=V[$];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(G.location,ct);break;case 3:s.vertexAttrib3fv(G.location,ct);break;case 4:s.vertexAttrib4fv(G.location,ct);break;default:s.vertexAttrib1fv(G.location,ct)}}}}b()}function R(){C();for(const x in n){const I=n[x];for(const F in I){const O=I[F];for(const H in O)h(O[H].object),delete O[H];delete I[F]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const I=n[x.id];for(const F in I){const O=I[F];for(const H in O)h(O[H].object),delete O[H];delete I[F]}delete n[x.id]}function P(x){for(const I in n){const F=n[I];if(F[x.id]===void 0)continue;const O=F[x.id];for(const H in O)h(O[H].object),delete O[H];delete F[x.id]}}function C(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Cf(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function If(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(P){return!(P!==en&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const C=P===$i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Sn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==an&&!C)}function c(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:R,maxSamples:w}}function Lf(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new An,o=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const b=r?0:n,T=b*4;let v=f.clippingState||null;c.value=v,v=h(g,d,T,p);for(let R=0;R!==T;++R)v[R]=e[R];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,v=p;T!==_;++T,v+=4)a.copy(u[T]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Df(s){let t=new WeakMap;function e(a,o){return o===Gr?a.mapping=bi:o===Vr&&(a.mapping=Ti),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Gr||o===Vr)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new bh(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const vi=4,No=[.125,.215,.35,.446,.526,.582],Vn=20,Er=new Hh,Oo=new _t;let wr=null,Ar=0,Pr=0,Rr=!1;const Hn=(1+Math.sqrt(5))/2,gi=1/Hn,Fo=[new E(-Hn,gi,0),new E(Hn,gi,0),new E(-gi,0,Hn),new E(gi,0,Hn),new E(0,Hn,-gi),new E(0,Hn,gi),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],Uf=new E;class Bo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=Uf}=r;wr=this._renderer.getRenderTarget(),Ar=this._renderer.getActiveCubeFace(),Pr=this._renderer.getActiveMipmapLevel(),Rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ho(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wr,Ar,Pr),this._renderer.xr.enabled=Rr,t.scissorTest=!1,Ps(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bi||t.mapping===Ti?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wr=this._renderer.getRenderTarget(),Ar=this._renderer.getActiveCubeFace(),Pr=this._renderer.getActiveMipmapLevel(),Rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ze,minFilter:ze,generateMipmaps:!1,type:$i,format:en,colorSpace:Ai,depthBuffer:!1},i=ko(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ko(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nf(r)),this._blurMaterial=Of(r,t,e)}return i}_compileMaterial(t){const e=new Et(this._lodPlanes[0],t);this._renderer.compile(e,Er)}_sceneToCubeUV(t,e,n,i,r){const c=new ke(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Oo),u.toneMapping=Cn,u.autoClear=!1;const g=new Xt({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),_=new Et(new Ji,g);let m=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(Oo),m=!0);for(let b=0;b<6;b++){const T=b%3;T===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):T===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));const v=this._cubeSize;Ps(i,T*v,b>2?v:0,v,v),u.setRenderTarget(i),m&&u.render(_,c),u.render(t,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===bi||t.mapping===Ti;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ho()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zo());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Ps(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Er)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Fo[(i-r-1)%Fo.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Et(this._lodPlanes[i],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Vn-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Vn;m>Vn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vn}`);const f=[];let b=0;for(let P=0;P<Vn;++P){const C=P/_,M=Math.exp(-C*C/2);f.push(M),P===0?b+=M:P<m&&(b+=2*M)}for(let P=0;P<f.length;P++)f[P]=f[P]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;const v=this._sizeLods[i],R=3*v*(i>T-vi?i-T+vi:0),w=4*(this._cubeSize-v);Ps(e,R,w,3*v,2*v),c.setRenderTarget(e),c.render(u,Er)}}function Nf(s){const t=[],e=[],n=[];let i=s;const r=s-vi+1+No.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-vi?c=No[a-s+vi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,b=new Float32Array(_*g*p),T=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let w=0;w<p;w++){const P=w%3*2/3-1,C=w>2?0:-1,M=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];b.set(M,_*g*w),T.set(d,m*g*w);const x=[w,w,w,w,w,w];v.set(x,f*g*w)}const R=new Yt;R.setAttribute("position",new fe(b,_)),R.setAttribute("uv",new fe(T,m)),R.setAttribute("faceIndex",new fe(v,f)),t.push(R),i>vi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ko(s,t,e){const n=new qn(s,t,e);return n.texture.mapping=Xs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ps(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Of(s,t,e){const n=new Float32Array(Vn),i=new E(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:Vn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function zo(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Ho(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Ba(){return`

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
	`}function Ff(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Gr||c===Vr,h=c===bi||c===Ti;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Bo(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return l&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Bo(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Bf(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&zn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function kf(s,t,e,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)t.update(d[p],s.ARRAY_BUFFER)}function l(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const b=p.array;_=p.version;for(let T=0,v=b.length;T<v;T+=3){const R=b[T+0],w=b[T+1],P=b[T+2];d.push(R,w,w,P,P,R)}}else if(g!==void 0){const b=g.array;_=g.version;for(let T=0,v=b.length/3-1;T<v;T+=3){const R=T+0,w=T+1,P=T+2;d.push(R,w,w,P,P,R)}}else return;const m=new(Ml(d)?wl:El)(d,1);m.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function zf(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){s.drawElements(n,p,r,d*a),e.update(p,n,1)}function l(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*_[b];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hf(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Gf(s,t,e){const n=new WeakMap,i=new ie;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let T=0;p===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let v=o.attributes.position.count*T,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const w=new Float32Array(v*R*4*u),P=new bl(w,v,R,u);P.type=an,P.needsUpdate=!0;const C=T*4;for(let x=0;x<u;x++){const I=m[x],F=f[x],O=b[x],H=v*R*4*x;for(let Z=0;Z<I.count;Z++){const V=Z*C;p===!0&&(i.fromBufferAttribute(I,Z),w[H+V+0]=i.x,w[H+V+1]=i.y,w[H+V+2]=i.z,w[H+V+3]=0),g===!0&&(i.fromBufferAttribute(F,Z),w[H+V+4]=i.x,w[H+V+5]=i.y,w[H+V+6]=i.z,w[H+V+7]=0),_===!0&&(i.fromBufferAttribute(O,Z),w[H+V+8]=i.x,w[H+V+9]=i.y,w[H+V+10]=i.z,w[H+V+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new At(v,R)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Vf(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Bl=new be,Go=new Ul(1,1),kl=new bl,zl=new ah,Hl=new Rl,Vo=[],Wo=[],Xo=new Float32Array(16),qo=new Float32Array(9),Yo=new Float32Array(4);function Ii(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Vo[i];if(r===void 0&&(r=new Float32Array(i),Vo[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Se(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Zs(s,t){let e=Wo[t];e===void 0&&(e=new Int32Array(t),Wo[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Wf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Xf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2fv(this.addr,t),Se(e,t)}}function qf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;s.uniform3fv(this.addr,t),Se(e,t)}}function Yf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4fv(this.addr,t),Se(e,t)}}function jf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(xe(e,n))return;Yo.set(n),s.uniformMatrix2fv(this.addr,!1,Yo),Se(e,n)}}function Zf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(xe(e,n))return;qo.set(n),s.uniformMatrix3fv(this.addr,!1,qo),Se(e,n)}}function Kf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(xe(e,n))return;Xo.set(n),s.uniformMatrix4fv(this.addr,!1,Xo),Se(e,n)}}function $f(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Jf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2iv(this.addr,t),Se(e,t)}}function Qf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;s.uniform3iv(this.addr,t),Se(e,t)}}function tp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4iv(this.addr,t),Se(e,t)}}function ep(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function np(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2uiv(this.addr,t),Se(e,t)}}function ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;s.uniform3uiv(this.addr,t),Se(e,t)}}function sp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4uiv(this.addr,t),Se(e,t)}}function rp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Go.compareFunction=yl,r=Go):r=Bl,e.setTexture2D(t||r,i)}function ap(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zl,i)}function op(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Hl,i)}function lp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||kl,i)}function cp(s){switch(s){case 5126:return Wf;case 35664:return Xf;case 35665:return qf;case 35666:return Yf;case 35674:return jf;case 35675:return Zf;case 35676:return Kf;case 5124:case 35670:return $f;case 35667:case 35671:return Jf;case 35668:case 35672:return Qf;case 35669:case 35673:return tp;case 5125:return ep;case 36294:return np;case 36295:return ip;case 36296:return sp;case 35678:case 36198:case 36298:case 36306:case 35682:return rp;case 35679:case 36299:case 36307:return ap;case 35680:case 36300:case 36308:case 36293:return op;case 36289:case 36303:case 36311:case 36292:return lp}}function hp(s,t){s.uniform1fv(this.addr,t)}function up(s,t){const e=Ii(t,this.size,2);s.uniform2fv(this.addr,e)}function dp(s,t){const e=Ii(t,this.size,3);s.uniform3fv(this.addr,e)}function fp(s,t){const e=Ii(t,this.size,4);s.uniform4fv(this.addr,e)}function pp(s,t){const e=Ii(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function mp(s,t){const e=Ii(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function gp(s,t){const e=Ii(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function _p(s,t){s.uniform1iv(this.addr,t)}function vp(s,t){s.uniform2iv(this.addr,t)}function xp(s,t){s.uniform3iv(this.addr,t)}function Sp(s,t){s.uniform4iv(this.addr,t)}function yp(s,t){s.uniform1uiv(this.addr,t)}function Mp(s,t){s.uniform2uiv(this.addr,t)}function bp(s,t){s.uniform3uiv(this.addr,t)}function Tp(s,t){s.uniform4uiv(this.addr,t)}function Ep(s,t,e){const n=this.cache,i=t.length,r=Zs(e,i);xe(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Bl,r[a])}function wp(s,t,e){const n=this.cache,i=t.length,r=Zs(e,i);xe(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||zl,r[a])}function Ap(s,t,e){const n=this.cache,i=t.length,r=Zs(e,i);xe(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Hl,r[a])}function Pp(s,t,e){const n=this.cache,i=t.length,r=Zs(e,i);xe(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||kl,r[a])}function Rp(s){switch(s){case 5126:return hp;case 35664:return up;case 35665:return dp;case 35666:return fp;case 35674:return pp;case 35675:return mp;case 35676:return gp;case 5124:case 35670:return _p;case 35667:case 35671:return vp;case 35668:case 35672:return xp;case 35669:case 35673:return Sp;case 5125:return yp;case 36294:return Mp;case 36295:return bp;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ep;case 35679:case 36299:case 36307:return wp;case 35680:case 36300:case 36308:case 36293:return Ap;case 36289:case 36303:case 36311:case 36292:return Pp}}class Cp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cp(e.type)}}class Ip{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rp(e.type)}}class Lp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Cr=/(\w+)(\])?(\[|\.)?/g;function jo(s,t){s.seq.push(t),s.map[t.id]=t}function Dp(s,t,e){const n=s.name,i=n.length;for(Cr.lastIndex=0;;){const r=Cr.exec(n),a=Cr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){jo(e,l===void 0?new Cp(o,s,t):new Ip(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Lp(o),jo(e,u)),e=u}}}class Os{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Dp(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Zo(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Up=37297;let Np=0;function Op(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ko=new Ut;function Fp(s){Zt._getMatrix(Ko,Zt.workingColorSpace,s);const t=`mat3( ${Ko.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case Fs:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function $o(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Op(s.getShaderSource(t),a)}else return i}function Bp(s,t){const e=Fp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kp(s,t){let e;switch(t){case vc:e="Linear";break;case xc:e="Reinhard";break;case Sc:e="Cineon";break;case cl:e="ACESFilmic";break;case Mc:e="AgX";break;case bc:e="Neutral";break;case yc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Rs=new E;function zp(){Zt.getLuminanceCoefficients(Rs);const s=Rs.x.toFixed(4),t=Rs.y.toFixed(4),e=Rs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wi).join(`
`)}function Gp(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vp(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Wi(s){return s!==""}function Jo(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qo(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ma(s){return s.replace(Wp,qp)}const Xp=new Map;function qp(s,t){let e=Ot[t];if(e===void 0){const n=Xp.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ma(e)}const Yp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tl(s){return s.replace(Yp,jp)}function jp(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function el(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Zp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ol?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===$l?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===mn&&(t="SHADOWMAP_TYPE_VSM"),t}function Kp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case bi:case Ti:t="ENVMAP_TYPE_CUBE";break;case Xs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $p(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ti:t="ENVMAP_MODE_REFRACTION";break}return t}function Jp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ll:t="ENVMAP_BLENDING_MULTIPLY";break;case gc:t="ENVMAP_BLENDING_MIX";break;case _c:t="ENVMAP_BLENDING_ADD";break}return t}function Qp(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function tm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Zp(e),l=Kp(e),h=$p(e),u=Jp(e),d=Qp(e),p=Hp(e),g=Gp(r),_=i.createProgram();let m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wi).join(`
`),f.length>0&&(f+=`
`)):(m=[el(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wi).join(`
`),f=[el(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Cn?kp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Bp("linearToOutputTexel",e.outputColorSpace),zp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wi).join(`
`)),a=Ma(a),a=Jo(a,e),a=Qo(a,e),o=Ma(o),o=Jo(o,e),o=Qo(o,e),a=tl(a),o=tl(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const T=b+m+a,v=b+f+o,R=Zo(i,i.VERTEX_SHADER,T),w=Zo(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function P(I){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(R).trim(),H=i.getShaderInfoLog(w).trim();let Z=!0,V=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,w);else{const $=$o(i,R,"vertex"),G=$o(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+$+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||H==="")&&(V=!1);V&&(I.diagnostics={runnable:Z,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:f}})}i.deleteShader(R),i.deleteShader(w),C=new Os(i,_),M=Vp(i,_)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,Up)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Np++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}let em=0;class nm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new im(t),e.set(t,n)),n}}class im{constructor(t){this.id=em++,this.code=t,this.usedTimes=0}}function sm(s,t,e,n,i,r,a){const o=new Da,c=new nm,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,I,F,O){const H=F.fog,Z=O.geometry,V=M.isMeshStandardMaterial?F.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||V),G=$&&$.mapping===Xs?$.image.height:null,nt=g[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const ct=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=ct!==void 0?ct.length:0;let Bt=0;Z.morphAttributes.position!==void 0&&(Bt=1),Z.morphAttributes.normal!==void 0&&(Bt=2),Z.morphAttributes.color!==void 0&&(Bt=3);let se,q,tt,gt;if(nt){const te=sn[nt];se=te.vertexShader,q=te.fragmentShader}else se=M.vertexShader,q=M.fragmentShader,c.update(M),tt=c.getVertexShaderID(M),gt=c.getFragmentShaderID(M);const rt=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),Kt=O.isInstancedMesh===!0,Pt=O.isBatchedMesh===!0,me=!!M.map,he=!!M.matcap,kt=!!$,L=!!M.aoMap,We=!!M.lightMap,zt=!!M.bumpMap,Ht=!!M.normalMap,yt=!!M.displacementMap,oe=!!M.emissiveMap,St=!!M.metalnessMap,A=!!M.roughnessMap,S=M.anisotropy>0,B=M.clearcoat>0,Y=M.dispersion>0,K=M.iridescence>0,X=M.sheen>0,vt=M.transmission>0,at=S&&!!M.anisotropyMap,ut=B&&!!M.clearcoatMap,Vt=B&&!!M.clearcoatNormalMap,Q=B&&!!M.clearcoatRoughnessMap,dt=K&&!!M.iridescenceMap,wt=K&&!!M.iridescenceThicknessMap,Rt=X&&!!M.sheenColorMap,ft=X&&!!M.sheenRoughnessMap,Gt=!!M.specularMap,Nt=!!M.specularColorMap,ae=!!M.specularIntensityMap,D=vt&&!!M.transmissionMap,it=vt&&!!M.thicknessMap,W=!!M.gradientMap,j=!!M.alphaMap,lt=M.alphaTest>0,ot=!!M.alphaHash,Dt=!!M.extensions;let ue=Cn;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ue=s.toneMapping);const Te={shaderID:nt,shaderType:M.type,shaderName:M.name,vertexShader:se,fragmentShader:q,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:gt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Pt,batchingColor:Pt&&O._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&O.instanceColor!==null,instancingMorph:Kt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ai,alphaToCoverage:!!M.alphaToCoverage,map:me,matcap:he,envMap:kt,envMapMode:kt&&$.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:We,bumpMap:zt,normalMap:Ht,displacementMap:d&&yt,emissiveMap:oe,normalMapObjectSpace:Ht&&M.normalMapType===Ac,normalMapTangentSpace:Ht&&M.normalMapType===Sl,metalnessMap:St,roughnessMap:A,anisotropy:S,anisotropyMap:at,clearcoat:B,clearcoatMap:ut,clearcoatNormalMap:Vt,clearcoatRoughnessMap:Q,dispersion:Y,iridescence:K,iridescenceMap:dt,iridescenceThicknessMap:wt,sheen:X,sheenColorMap:Rt,sheenRoughnessMap:ft,specularMap:Gt,specularColorMap:Nt,specularIntensityMap:ae,transmission:vt,transmissionMap:D,thicknessMap:it,gradientMap:W,opaque:M.transparent===!1&&M.blending===xi&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:lt,alphaHash:ot,combine:M.combine,mapUv:me&&_(M.map.channel),aoMapUv:L&&_(M.aoMap.channel),lightMapUv:We&&_(M.lightMap.channel),bumpMapUv:zt&&_(M.bumpMap.channel),normalMapUv:Ht&&_(M.normalMap.channel),displacementMapUv:yt&&_(M.displacementMap.channel),emissiveMapUv:oe&&_(M.emissiveMap.channel),metalnessMapUv:St&&_(M.metalnessMap.channel),roughnessMapUv:A&&_(M.roughnessMap.channel),anisotropyMapUv:at&&_(M.anisotropyMap.channel),clearcoatMapUv:ut&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ft&&_(M.sheenRoughnessMap.channel),specularMapUv:Gt&&_(M.specularMap.channel),specularColorMapUv:Nt&&_(M.specularColorMap.channel),specularIntensityMapUv:ae&&_(M.specularIntensityMap.channel),transmissionMapUv:D&&_(M.transmissionMap.channel),thicknessMapUv:it&&_(M.thicknessMap.channel),alphaMapUv:j&&_(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ht||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(me||j),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Tt,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Bt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:me&&M.map.isVideoTexture===!0&&Zt.getTransfer(M.map.colorSpace)===ne,decodeVideoTextureEmissive:oe&&M.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(M.emissiveMap.colorSpace)===ne,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qt,flipSided:M.side===Ie,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Dt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&M.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function f(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)x.push(I),x.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(b(x,M),T(x,M),x.push(s.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function b(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function T(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const x=g[M.type];let I;if(x){const F=sn[x];I=xh.clone(F.uniforms)}else I=M.uniforms;return I}function R(M,x){let I;for(let F=0,O=h.length;F<O;F++){const H=h[F];if(H.cacheKey===x){I=H,++I.usedTimes;break}}return I===void 0&&(I=new tm(s,x,M,r),h.push(I)),I}function w(M){if(--M.usedTimes===0){const x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function P(M){c.remove(M)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:P,programs:h,dispose:C}}function rm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function am(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function nl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function il(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,p,g,_,m){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function o(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function c(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||am),n.length>1&&n.sort(d||nl),i.length>1&&i.sort(d||nl)}function h(){for(let u=t,d=s.length;u<d;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function om(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new il,s.set(n,[a])):i>=r.length?(a=new il,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function lm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new _t};break;case"SpotLight":e={position:new E,direction:new E,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new E,halfWidth:new E,halfHeight:new E};break}return s[t.id]=e,e}}}function cm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let hm=0;function um(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function dm(s){const t=new lm,e=cm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new E);const i=new E,r=new $t,a=new $t;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,b=0,T=0,v=0,R=0,w=0,P=0;l.sort(um);for(let M=0,x=l.length;M<x;M++){const I=l[M],F=I.color,O=I.intensity,H=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*O,u+=F.g*O,d+=F.b*O;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],O);P++}else if(I.isDirectionalLight){const V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const $=I.shadow,G=e.get(I);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=V,p++}else if(I.isSpotLight){const V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(F).multiplyScalar(O),V.distance=H,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[_]=V;const $=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,$.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=$.matrix,I.castShadow){const G=e.get(I);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=Z,v++}_++}else if(I.isRectAreaLight){const V=t.get(I);V.color.copy(F).multiplyScalar(O),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=V,m++}else if(I.isPointLight){const V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){const $=I.shadow,G=e.get(I);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=V,g++}else if(I.isHemisphereLight){const V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(O),V.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[f]=V,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==b||C.numPointShadows!==T||C.numSpotShadows!==v||C.numSpotMaps!==R||C.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=v+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=P,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=b,C.numPointShadows=T,C.numSpotShadows=v,C.numSpotMaps=R,C.numLightProbes=P,n.version=hm++)}function c(l,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,b=l.length;f<b;f++){const T=l[f];if(T.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(T.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(T.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function sl(s){const t=new dm(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function fm(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new sl(s),t.set(i,[o])):r>=a.length?(o=new sl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const pm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mm=`uniform sampler2D shadow_pass;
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
}`;function gm(s,t,e){let n=new Ua;const i=new At,r=new At,a=new ie,o=new Ih({depthPacking:wc}),c=new Lh,l={},h=e.maxTextureSize,u={[xn]:Ie,[Ie]:xn,[qt]:qt},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:pm,fragmentShader:mm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Yt;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Et(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ol;let f=this.type;this.render=function(w,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=s.getRenderTarget(),x=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Rn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=f!==mn&&this.type===mn,H=f===mn&&this.type!==mn;for(let Z=0,V=w.length;Z<V;Z++){const $=w[Z],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const nt=G.getFrameExtents();if(i.multiply(nt),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/nt.x),i.x=r.x*nt.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/nt.y),i.y=r.y*nt.y,G.mapSize.y=r.y)),G.map===null||O===!0||H===!0){const xt=this.type!==mn?{minFilter:Ge,magFilter:Ge}:{};G.map!==null&&G.map.dispose(),G.map=new qn(i.x,i.y,xt),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const ct=G.getViewportCount();for(let xt=0;xt<ct;xt++){const Bt=G.getViewport(xt);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),F.viewport(a),G.updateMatrices($,xt),n=G.getFrustum(),v(P,C,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===mn&&b(G,C),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(M,x,I)};function b(w,P){const C=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new qn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(P,null,C,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(P,null,C,p,_,null)}function T(w,P,C,M){let x=null;const I=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)x=I;else if(x=C.isPointLight===!0?c:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const F=x.uuid,O=P.uuid;let H=l[F];H===void 0&&(H={},l[F]=H);let Z=H[O];Z===void 0&&(Z=x.clone(),H[O]=Z,P.addEventListener("dispose",R)),x=Z}if(x.visible=P.visible,x.wireframe=P.wireframe,M===mn?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:u[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=s.properties.get(x);F.light=C}return x}function v(w,P,C,M,x){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===mn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const O=t.update(w),H=w.material;if(Array.isArray(H)){const Z=O.groups;for(let V=0,$=Z.length;V<$;V++){const G=Z[V],nt=H[G.materialIndex];if(nt&&nt.visible){const ct=T(w,nt,M,x);w.onBeforeShadow(s,w,P,C,O,ct,G),s.renderBufferDirect(C,null,O,ct,w,G),w.onAfterShadow(s,w,P,C,O,ct,G)}}}else if(H.visible){const Z=T(w,H,M,x);w.onBeforeShadow(s,w,P,C,O,Z,null),s.renderBufferDirect(C,null,O,Z,w,null),w.onAfterShadow(s,w,P,C,O,Z,null)}}const F=w.children;for(let O=0,H=F.length;O<H;O++)v(F[O],P,C,M,x)}function R(w){w.target.removeEventListener("dispose",R);for(const C in l){const M=l[C],x=w.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const _m={[Nr]:Or,[Fr]:zr,[Br]:Hr,[Mi]:kr,[Or]:Nr,[zr]:Fr,[Hr]:Br,[kr]:Mi};function vm(s,t){function e(){let D=!1;const it=new ie;let W=null;const j=new ie(0,0,0,0);return{setMask:function(lt){W!==lt&&!D&&(s.colorMask(lt,lt,lt,lt),W=lt)},setLocked:function(lt){D=lt},setClear:function(lt,ot,Dt,ue,Te){Te===!0&&(lt*=ue,ot*=ue,Dt*=ue),it.set(lt,ot,Dt,ue),j.equals(it)===!1&&(s.clearColor(lt,ot,Dt,ue),j.copy(it))},reset:function(){D=!1,W=null,j.set(-1,0,0,0)}}}function n(){let D=!1,it=!1,W=null,j=null,lt=null;return{setReversed:function(ot){if(it!==ot){const Dt=t.get("EXT_clip_control");it?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);const ue=lt;lt=null,this.setClear(ue)}it=ot},getReversed:function(){return it},setTest:function(ot){ot?rt(s.DEPTH_TEST):Tt(s.DEPTH_TEST)},setMask:function(ot){W!==ot&&!D&&(s.depthMask(ot),W=ot)},setFunc:function(ot){if(it&&(ot=_m[ot]),j!==ot){switch(ot){case Nr:s.depthFunc(s.NEVER);break;case Or:s.depthFunc(s.ALWAYS);break;case Fr:s.depthFunc(s.LESS);break;case Mi:s.depthFunc(s.LEQUAL);break;case Br:s.depthFunc(s.EQUAL);break;case kr:s.depthFunc(s.GEQUAL);break;case zr:s.depthFunc(s.GREATER);break;case Hr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=ot}},setLocked:function(ot){D=ot},setClear:function(ot){lt!==ot&&(it&&(ot=1-ot),s.clearDepth(ot),lt=ot)},reset:function(){D=!1,W=null,j=null,lt=null,it=!1}}}function i(){let D=!1,it=null,W=null,j=null,lt=null,ot=null,Dt=null,ue=null,Te=null;return{setTest:function(te){D||(te?rt(s.STENCIL_TEST):Tt(s.STENCIL_TEST))},setMask:function(te){it!==te&&!D&&(s.stencilMask(te),it=te)},setFunc:function(te,Ze,cn){(W!==te||j!==Ze||lt!==cn)&&(s.stencilFunc(te,Ze,cn),W=te,j=Ze,lt=cn)},setOp:function(te,Ze,cn){(ot!==te||Dt!==Ze||ue!==cn)&&(s.stencilOp(te,Ze,cn),ot=te,Dt=Ze,ue=cn)},setLocked:function(te){D=te},setClear:function(te){Te!==te&&(s.clearStencil(te),Te=te)},reset:function(){D=!1,it=null,W=null,j=null,lt=null,ot=null,Dt=null,ue=null,Te=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,b=null,T=null,v=null,R=null,w=null,P=new _t(0,0,0),C=0,M=!1,x=null,I=null,F=null,O=null,H=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,$=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=$>=2);let nt=null,ct={};const xt=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),se=new ie().fromArray(xt),q=new ie().fromArray(Bt);function tt(D,it,W,j){const lt=new Uint8Array(4),ot=s.createTexture();s.bindTexture(D,ot),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<W;Dt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(it+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return ot}const gt={};gt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),gt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),gt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(Mi),zt(!1),Ht(qa),rt(s.CULL_FACE),L(Rn);function rt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Tt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Kt(D,it){return u[D]!==it?(s.bindFramebuffer(D,it),u[D]=it,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=it),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=it),!0):!1}function Pt(D,it){let W=p,j=!1;if(D){W=d.get(it),W===void 0&&(W=[],d.set(it,W));const lt=D.textures;if(W.length!==lt.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Dt=lt.length;ot<Dt;ot++)W[ot]=s.COLOR_ATTACHMENT0+ot;W.length=lt.length,j=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,j=!0);j&&s.drawBuffers(W)}function me(D){return g!==D?(s.useProgram(D),g=D,!0):!1}const he={[Gn]:s.FUNC_ADD,[Ql]:s.FUNC_SUBTRACT,[tc]:s.FUNC_REVERSE_SUBTRACT};he[ec]=s.MIN,he[nc]=s.MAX;const kt={[ic]:s.ZERO,[sc]:s.ONE,[rc]:s.SRC_COLOR,[Dr]:s.SRC_ALPHA,[uc]:s.SRC_ALPHA_SATURATE,[cc]:s.DST_COLOR,[oc]:s.DST_ALPHA,[ac]:s.ONE_MINUS_SRC_COLOR,[Ur]:s.ONE_MINUS_SRC_ALPHA,[hc]:s.ONE_MINUS_DST_COLOR,[lc]:s.ONE_MINUS_DST_ALPHA,[dc]:s.CONSTANT_COLOR,[fc]:s.ONE_MINUS_CONSTANT_COLOR,[pc]:s.CONSTANT_ALPHA,[mc]:s.ONE_MINUS_CONSTANT_ALPHA};function L(D,it,W,j,lt,ot,Dt,ue,Te,te){if(D===Rn){_===!0&&(Tt(s.BLEND),_=!1);return}if(_===!1&&(rt(s.BLEND),_=!0),D!==Jl){if(D!==m||te!==M){if((f!==Gn||v!==Gn)&&(s.blendEquation(s.FUNC_ADD),f=Gn,v=Gn),te)switch(D){case xi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case It:s.blendFunc(s.ONE,s.ONE);break;case Ya:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ja:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case xi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case It:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ya:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ja:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,T=null,R=null,w=null,P.set(0,0,0),C=0,m=D,M=te}return}lt=lt||it,ot=ot||W,Dt=Dt||j,(it!==f||lt!==v)&&(s.blendEquationSeparate(he[it],he[lt]),f=it,v=lt),(W!==b||j!==T||ot!==R||Dt!==w)&&(s.blendFuncSeparate(kt[W],kt[j],kt[ot],kt[Dt]),b=W,T=j,R=ot,w=Dt),(ue.equals(P)===!1||Te!==C)&&(s.blendColor(ue.r,ue.g,ue.b,Te),P.copy(ue),C=Te),m=D,M=!1}function We(D,it){D.side===qt?Tt(s.CULL_FACE):rt(s.CULL_FACE);let W=D.side===Ie;it&&(W=!W),zt(W),D.blending===xi&&D.transparent===!1?L(Rn):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const j=D.stencilWrite;o.setTest(j),j&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):Tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(D){x!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),x=D)}function Ht(D){D!==Zl?(rt(s.CULL_FACE),D!==I&&(D===qa?s.cullFace(s.BACK):D===Kl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Tt(s.CULL_FACE),I=D}function yt(D){D!==F&&(V&&s.lineWidth(D),F=D)}function oe(D,it,W){D?(rt(s.POLYGON_OFFSET_FILL),(O!==it||H!==W)&&(s.polygonOffset(it,W),O=it,H=W)):Tt(s.POLYGON_OFFSET_FILL)}function St(D){D?rt(s.SCISSOR_TEST):Tt(s.SCISSOR_TEST)}function A(D){D===void 0&&(D=s.TEXTURE0+Z-1),nt!==D&&(s.activeTexture(D),nt=D)}function S(D,it,W){W===void 0&&(nt===null?W=s.TEXTURE0+Z-1:W=nt);let j=ct[W];j===void 0&&(j={type:void 0,texture:void 0},ct[W]=j),(j.type!==D||j.texture!==it)&&(nt!==W&&(s.activeTexture(W),nt=W),s.bindTexture(D,it||gt[D]),j.type=D,j.texture=it)}function B(){const D=ct[nt];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Y(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Vt(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(D){se.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),se.copy(D))}function ft(D){q.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function Gt(D,it){let W=l.get(it);W===void 0&&(W=new WeakMap,l.set(it,W));let j=W.get(D);j===void 0&&(j=s.getUniformBlockIndex(it,D.name),W.set(D,j))}function Nt(D,it){const j=l.get(it).get(D);c.get(it)!==j&&(s.uniformBlockBinding(it,j,D.__bindingPointIndex),c.set(it,j))}function ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,ct={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,b=null,T=null,v=null,R=null,w=null,P=new _t(0,0,0),C=0,M=!1,x=null,I=null,F=null,O=null,H=null,se.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Tt,bindFramebuffer:Kt,drawBuffers:Pt,useProgram:me,setBlending:L,setMaterial:We,setFlipSided:zt,setCullFace:Ht,setLineWidth:yt,setPolygonOffset:oe,setScissorTest:St,activeTexture:A,bindTexture:S,unbindTexture:B,compressedTexImage2D:Y,compressedTexImage3D:K,texImage2D:dt,texImage3D:wt,updateUBOMapping:Gt,uniformBlockBinding:Nt,texStorage2D:Vt,texStorage3D:Q,texSubImage2D:X,texSubImage3D:vt,compressedTexSubImage2D:at,compressedTexSubImage3D:ut,scissor:Rt,viewport:ft,reset:ae}}function xm(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return p?new OffscreenCanvas(A,S):Zi("canvas")}function _(A,S,B){let Y=1;const K=St(A);if((K.width>B||K.height>B)&&(Y=B/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const X=Math.floor(Y*K.width),vt=Math.floor(Y*K.height);u===void 0&&(u=g(X,vt));const at=S?g(X,vt):u;return at.width=X,at.height=vt,at.getContext("2d").drawImage(A,0,0,X,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+vt+")."),at}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){s.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(A,S,B,Y,K=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=S;if(S===s.RED&&(B===s.FLOAT&&(X=s.R32F),B===s.HALF_FLOAT&&(X=s.R16F),B===s.UNSIGNED_BYTE&&(X=s.R8)),S===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(X=s.R8UI),B===s.UNSIGNED_SHORT&&(X=s.R16UI),B===s.UNSIGNED_INT&&(X=s.R32UI),B===s.BYTE&&(X=s.R8I),B===s.SHORT&&(X=s.R16I),B===s.INT&&(X=s.R32I)),S===s.RG&&(B===s.FLOAT&&(X=s.RG32F),B===s.HALF_FLOAT&&(X=s.RG16F),B===s.UNSIGNED_BYTE&&(X=s.RG8)),S===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(X=s.RG8UI),B===s.UNSIGNED_SHORT&&(X=s.RG16UI),B===s.UNSIGNED_INT&&(X=s.RG32UI),B===s.BYTE&&(X=s.RG8I),B===s.SHORT&&(X=s.RG16I),B===s.INT&&(X=s.RG32I)),S===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(X=s.RGB8UI),B===s.UNSIGNED_SHORT&&(X=s.RGB16UI),B===s.UNSIGNED_INT&&(X=s.RGB32UI),B===s.BYTE&&(X=s.RGB8I),B===s.SHORT&&(X=s.RGB16I),B===s.INT&&(X=s.RGB32I)),S===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),B===s.UNSIGNED_INT&&(X=s.RGBA32UI),B===s.BYTE&&(X=s.RGBA8I),B===s.SHORT&&(X=s.RGBA16I),B===s.INT&&(X=s.RGBA32I)),S===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),S===s.RGBA){const vt=K?Fs:Zt.getTransfer(Y);B===s.FLOAT&&(X=s.RGBA32F),B===s.HALF_FLOAT&&(X=s.RGBA16F),B===s.UNSIGNED_BYTE&&(X=vt===ne?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(A,S){let B;return A?S===null||S===Xn||S===Ei?B=s.DEPTH24_STENCIL8:S===an?B=s.DEPTH32F_STENCIL8:S===Yi&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xn||S===Ei?B=s.DEPTH_COMPONENT24:S===an?B=s.DEPTH_COMPONENT32F:S===Yi&&(B=s.DEPTH_COMPONENT16),B}function R(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ge&&A.minFilter!==ze?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function w(A){const S=A.target;S.removeEventListener("dispose",w),C(S),S.isVideoTexture&&h.delete(S)}function P(A){const S=A.target;S.removeEventListener("dispose",P),x(S)}function C(A){const S=n.get(A);if(S.__webglInit===void 0)return;const B=A.source,Y=d.get(B);if(Y){const K=Y[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(A),Object.keys(Y).length===0&&d.delete(B)}n.remove(A)}function M(A){const S=n.get(A);s.deleteTexture(S.__webglTexture);const B=A.source,Y=d.get(B);delete Y[S.__cacheKey],a.memory.textures--}function x(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let K=0;K<S.__webglFramebuffer[Y].length;K++)s.deleteFramebuffer(S.__webglFramebuffer[Y][K]);else s.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)s.deleteFramebuffer(S.__webglFramebuffer[Y]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=A.textures;for(let Y=0,K=B.length;Y<K;Y++){const X=n.get(B[Y]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(B[Y])}n.remove(A)}let I=0;function F(){I=0}function O(){const A=I;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),I+=1,A}function H(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Z(A,S){const B=n.get(A);if(A.isVideoTexture&&yt(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){const Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,A,S);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+S)}function V(A,S){const B=n.get(A);if(A.version>0&&B.__version!==A.version){q(B,A,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+S)}function $(A,S){const B=n.get(A);if(A.version>0&&B.__version!==A.version){q(B,A,S);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+S)}function G(A,S){const B=n.get(A);if(A.version>0&&B.__version!==A.version){tt(B,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+S)}const nt={[Wr]:s.REPEAT,[Wn]:s.CLAMP_TO_EDGE,[Xr]:s.MIRRORED_REPEAT},ct={[Ge]:s.NEAREST,[Tc]:s.NEAREST_MIPMAP_NEAREST,[es]:s.NEAREST_MIPMAP_LINEAR,[ze]:s.LINEAR,[Js]:s.LINEAR_MIPMAP_NEAREST,[rn]:s.LINEAR_MIPMAP_LINEAR},xt={[Pc]:s.NEVER,[Uc]:s.ALWAYS,[Rc]:s.LESS,[yl]:s.LEQUAL,[Cc]:s.EQUAL,[Dc]:s.GEQUAL,[Ic]:s.GREATER,[Lc]:s.NOTEQUAL};function Bt(A,S){if(S.type===an&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ze||S.magFilter===Js||S.magFilter===es||S.magFilter===rn||S.minFilter===ze||S.minFilter===Js||S.minFilter===es||S.minFilter===rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,nt[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,nt[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,nt[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ct[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ct[S.minFilter]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ge||S.minFilter!==es&&S.minFilter!==rn||S.type===an&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function se(A,S){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",w));const Y=S.source;let K=d.get(Y);K===void 0&&(K={},d.set(Y,K));const X=H(S);if(X!==A.__cacheKey){K[X]===void 0&&(K[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[X].usedTimes++;const vt=K[A.__cacheKey];vt!==void 0&&(K[A.__cacheKey].usedTimes--,vt.usedTimes===0&&M(S)),A.__cacheKey=X,A.__webglTexture=K[X].texture}return B}function q(A,S,B){let Y=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=s.TEXTURE_3D);const K=se(A,S),X=S.source;e.bindTexture(Y,A.__webglTexture,s.TEXTURE0+B);const vt=n.get(X);if(X.version!==vt.__version||K===!0){e.activeTexture(s.TEXTURE0+B);const at=Zt.getPrimaries(Zt.workingColorSpace),ut=S.colorSpace===Pn?null:Zt.getPrimaries(S.colorSpace),Vt=S.colorSpace===Pn||at===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Q=_(S.image,!1,i.maxTextureSize);Q=oe(S,Q);const dt=r.convert(S.format,S.colorSpace),wt=r.convert(S.type);let Rt=T(S.internalFormat,dt,wt,S.colorSpace,S.isVideoTexture);Bt(Y,S);let ft;const Gt=S.mipmaps,Nt=S.isVideoTexture!==!0,ae=vt.__version===void 0||K===!0,D=X.dataReady,it=R(S,Q);if(S.isDepthTexture)Rt=v(S.format===wi,S.type),ae&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,Rt,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,Rt,Q.width,Q.height,0,dt,wt,null));else if(S.isDataTexture)if(Gt.length>0){Nt&&ae&&e.texStorage2D(s.TEXTURE_2D,it,Rt,Gt[0].width,Gt[0].height);for(let W=0,j=Gt.length;W<j;W++)ft=Gt[W],Nt?D&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,ft.width,ft.height,dt,wt,ft.data):e.texImage2D(s.TEXTURE_2D,W,Rt,ft.width,ft.height,0,dt,wt,ft.data);S.generateMipmaps=!1}else Nt?(ae&&e.texStorage2D(s.TEXTURE_2D,it,Rt,Q.width,Q.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,dt,wt,Q.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,Q.width,Q.height,0,dt,wt,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Nt&&ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,it,Rt,Gt[0].width,Gt[0].height,Q.depth);for(let W=0,j=Gt.length;W<j;W++)if(ft=Gt[W],S.format!==en)if(dt!==null)if(Nt){if(D)if(S.layerUpdates.size>0){const lt=Uo(ft.width,ft.height,S.format,S.type);for(const ot of S.layerUpdates){const Dt=ft.data.subarray(ot*lt/ft.data.BYTES_PER_ELEMENT,(ot+1)*lt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ot,ft.width,ft.height,1,dt,Dt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ft.width,ft.height,Q.depth,dt,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Rt,ft.width,ft.height,Q.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ft.width,ft.height,Q.depth,dt,wt,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Rt,ft.width,ft.height,Q.depth,0,dt,wt,ft.data)}else{Nt&&ae&&e.texStorage2D(s.TEXTURE_2D,it,Rt,Gt[0].width,Gt[0].height);for(let W=0,j=Gt.length;W<j;W++)ft=Gt[W],S.format!==en?dt!==null?Nt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Rt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?D&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,ft.width,ft.height,dt,wt,ft.data):e.texImage2D(s.TEXTURE_2D,W,Rt,ft.width,ft.height,0,dt,wt,ft.data)}else if(S.isDataArrayTexture)if(Nt){if(ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,it,Rt,Q.width,Q.height,Q.depth),D)if(S.layerUpdates.size>0){const W=Uo(Q.width,Q.height,S.format,S.type);for(const j of S.layerUpdates){const lt=Q.data.subarray(j*W/Q.data.BYTES_PER_ELEMENT,(j+1)*W/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,Q.width,Q.height,1,dt,wt,lt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,wt,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,Q.width,Q.height,Q.depth,0,dt,wt,Q.data);else if(S.isData3DTexture)Nt?(ae&&e.texStorage3D(s.TEXTURE_3D,it,Rt,Q.width,Q.height,Q.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,wt,Q.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,Q.width,Q.height,Q.depth,0,dt,wt,Q.data);else if(S.isFramebufferTexture){if(ae)if(Nt)e.texStorage2D(s.TEXTURE_2D,it,Rt,Q.width,Q.height);else{let W=Q.width,j=Q.height;for(let lt=0;lt<it;lt++)e.texImage2D(s.TEXTURE_2D,lt,Rt,W,j,0,dt,wt,null),W>>=1,j>>=1}}else if(Gt.length>0){if(Nt&&ae){const W=St(Gt[0]);e.texStorage2D(s.TEXTURE_2D,it,Rt,W.width,W.height)}for(let W=0,j=Gt.length;W<j;W++)ft=Gt[W],Nt?D&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,dt,wt,ft):e.texImage2D(s.TEXTURE_2D,W,Rt,dt,wt,ft);S.generateMipmaps=!1}else if(Nt){if(ae){const W=St(Q);e.texStorage2D(s.TEXTURE_2D,it,Rt,W.width,W.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,wt,Q)}else e.texImage2D(s.TEXTURE_2D,0,Rt,dt,wt,Q);m(S)&&f(Y),vt.__version=X.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function tt(A,S,B){if(S.image.length!==6)return;const Y=se(A,S),K=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);const X=n.get(K);if(K.version!==X.__version||Y===!0){e.activeTexture(s.TEXTURE0+B);const vt=Zt.getPrimaries(Zt.workingColorSpace),at=S.colorSpace===Pn?null:Zt.getPrimaries(S.colorSpace),ut=S.colorSpace===Pn||vt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const Vt=S.isCompressedTexture||S.image[0].isCompressedTexture,Q=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!Vt&&!Q?dt[j]=_(S.image[j],!0,i.maxCubemapSize):dt[j]=Q?S.image[j].image:S.image[j],dt[j]=oe(S,dt[j]);const wt=dt[0],Rt=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),Gt=T(S.internalFormat,Rt,ft,S.colorSpace),Nt=S.isVideoTexture!==!0,ae=X.__version===void 0||Y===!0,D=K.dataReady;let it=R(S,wt);Bt(s.TEXTURE_CUBE_MAP,S);let W;if(Vt){Nt&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,it,Gt,wt.width,wt.height);for(let j=0;j<6;j++){W=dt[j].mipmaps;for(let lt=0;lt<W.length;lt++){const ot=W[lt];S.format!==en?Rt!==null?Nt?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt,0,0,ot.width,ot.height,Rt,ot.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt,Gt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt,0,0,ot.width,ot.height,Rt,ft,ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt,Gt,ot.width,ot.height,0,Rt,ft,ot.data)}}}else{if(W=S.mipmaps,Nt&&ae){W.length>0&&it++;const j=St(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,it,Gt,j.width,j.height)}for(let j=0;j<6;j++)if(Q){Nt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,Rt,ft,dt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,dt[j].width,dt[j].height,0,Rt,ft,dt[j].data);for(let lt=0;lt<W.length;lt++){const Dt=W[lt].image[j].image;Nt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt+1,0,0,Dt.width,Dt.height,Rt,ft,Dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt+1,Gt,Dt.width,Dt.height,0,Rt,ft,Dt.data)}}else{Nt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Rt,ft,dt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,Rt,ft,dt[j]);for(let lt=0;lt<W.length;lt++){const ot=W[lt];Nt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt+1,0,0,Rt,ft,ot.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt+1,Gt,Rt,ft,ot.image[j])}}}m(S)&&f(s.TEXTURE_CUBE_MAP),X.__version=K.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function gt(A,S,B,Y,K,X){const vt=r.convert(B.format,B.colorSpace),at=r.convert(B.type),ut=T(B.internalFormat,vt,at,B.colorSpace),Vt=n.get(S),Q=n.get(B);if(Q.__renderTarget=S,!Vt.__hasExternalTextures){const dt=Math.max(1,S.width>>X),wt=Math.max(1,S.height>>X);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,X,ut,dt,wt,S.depth,0,vt,at,null):e.texImage2D(K,X,ut,dt,wt,0,vt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),Ht(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,K,Q.__webglTexture,0,zt(S)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,K,Q.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(A,S,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){const Y=S.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,X=v(S.stencilBuffer,K),vt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=zt(S);Ht(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,X,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,X,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,X,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,A)}else{const Y=S.textures;for(let K=0;K<Y.length;K++){const X=Y[K],vt=r.convert(X.format,X.colorSpace),at=r.convert(X.type),ut=T(X.internalFormat,vt,at,X.colorSpace),Vt=zt(S);B&&Ht(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,ut,S.width,S.height):Ht(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Vt,ut,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ut,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Tt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);const K=Y.__webglTexture,X=zt(S);if(S.depthTexture.format===Si)Ht(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(S.depthTexture.format===wi)Ht(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Kt(A){const S=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){const K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=Y}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Tt(S.__webglFramebuffer,A)}else if(B){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=s.createRenderbuffer(),rt(S.__webglDepthbuffer[Y],A,!1);else{const K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,X)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),rt(S.__webglDepthbuffer,A,!1);else{const Y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,K)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(A,S,B){const Y=n.get(A);S!==void 0&&gt(Y.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Kt(A)}function me(A){const S=A.texture,B=n.get(A),Y=n.get(S);A.addEventListener("dispose",P);const K=A.textures,X=A.isWebGLCubeRenderTarget===!0,vt=K.length>1;if(vt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=S.version,a.memory.textures++),X){B.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[at]=[];for(let ut=0;ut<S.mipmaps.length;ut++)B.__webglFramebuffer[at][ut]=s.createFramebuffer()}else B.__webglFramebuffer[at]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)B.__webglFramebuffer[at]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(vt)for(let at=0,ut=K.length;at<ut;at++){const Vt=n.get(K[at]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&Ht(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let at=0;at<K.length;at++){const ut=K[at];B.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[at]);const Vt=r.convert(ut.format,ut.colorSpace),Q=r.convert(ut.type),dt=T(ut.internalFormat,Vt,Q,ut.colorSpace,A.isXRRenderTarget===!0),wt=zt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,dt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,B.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Bt(s.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)gt(B.__webglFramebuffer[at][ut],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,ut);else gt(B.__webglFramebuffer[at],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(S)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let at=0,ut=K.length;at<ut;at++){const Vt=K[at],Q=n.get(Vt);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture),Bt(s.TEXTURE_2D,Vt),gt(B.__webglFramebuffer,A,Vt,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,0),m(Vt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(at=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,Y.__webglTexture),Bt(at,S),S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)gt(B.__webglFramebuffer[ut],A,S,s.COLOR_ATTACHMENT0,at,ut);else gt(B.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,at,0);m(S)&&f(at),e.unbindTexture()}A.depthBuffer&&Kt(A)}function he(A){const S=A.textures;for(let B=0,Y=S.length;B<Y;B++){const K=S[B];if(m(K)){const X=b(A),vt=n.get(K).__webglTexture;e.bindTexture(X,vt),f(X),e.unbindTexture()}}}const kt=[],L=[];function We(A){if(A.samples>0){if(Ht(A)===!1){const S=A.textures,B=A.width,Y=A.height;let K=s.COLOR_BUFFER_BIT;const X=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(A),at=S.length>1;if(at)for(let ut=0;ut<S.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let ut=0;ut<S.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[ut]);const Vt=n.get(S[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Vt,0)}s.blitFramebuffer(0,0,B,Y,0,0,B,Y,K,s.NEAREST),c===!0&&(kt.length=0,L.length=0,kt.push(s.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.resolveDepthBuffer===!1&&(kt.push(X),L.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let ut=0;ut<S.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,vt.__webglColorRenderbuffer[ut]);const Vt=n.get(S[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,Vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function zt(A){return Math.min(i.maxSamples,A.samples)}function Ht(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function yt(A){const S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function oe(A,S){const B=A.colorSpace,Y=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Ai&&B!==Pn&&(Zt.getTransfer(B)===ne?(Y!==en||K!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function St(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Pt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Ht}function Sm(s,t){function e(n,i=Pn){let r;const a=Zt.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===Ea)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===fl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ul)return s.BYTE;if(n===dl)return s.SHORT;if(n===Yi)return s.UNSIGNED_SHORT;if(n===Ta)return s.INT;if(n===Xn)return s.UNSIGNED_INT;if(n===an)return s.FLOAT;if(n===$i)return s.HALF_FLOAT;if(n===pl)return s.ALPHA;if(n===ml)return s.RGB;if(n===en)return s.RGBA;if(n===gl)return s.LUMINANCE;if(n===_l)return s.LUMINANCE_ALPHA;if(n===Si)return s.DEPTH_COMPONENT;if(n===wi)return s.DEPTH_STENCIL;if(n===Aa)return s.RED;if(n===Pa)return s.RED_INTEGER;if(n===vl)return s.RG;if(n===Ra)return s.RG_INTEGER;if(n===Ca)return s.RGBA_INTEGER;if(n===Is||n===Ls||n===Ds||n===Us)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Is)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Is)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ds)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qr||n===Yr||n===jr||n===Zr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kr||n===$r||n===Jr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kr||n===$r)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qr||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ea)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===na)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ia)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ra)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===aa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===la)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ca)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ua)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===da)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ns||n===fa||n===pa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ns)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===ma||n===ga||n===_a)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ns)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ei?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const ym=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mm=`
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

}`;class bm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new be,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ve({vertexShader:ym,fragmentShader:Mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tm extends Ci{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null;const _=new bm,m=e.getContextAttributes();let f=null,b=null;const T=[],v=[],R=new At;let w=null;const P=new ke;P.viewport=new ie;const C=new ke;C.viewport=new ie;const M=[P,C],x=new Gh;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=T[q];return tt===void 0&&(tt=new vr,T[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=T[q];return tt===void 0&&(tt=new vr,T[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=T[q];return tt===void 0&&(tt=new vr,T[q]=tt),tt.getHandSpace()};function O(q){const tt=v.indexOf(q.inputSource);if(tt===-1)return;const gt=T[tt];gt!==void 0&&(gt.update(q.inputSource,q.frame,l||a),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Z);for(let q=0;q<T.length;q++){const tt=v[q];tt!==null&&(v[q]=null,T[q].disconnect(tt))}I=null,F=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,i=null,b=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,rt=null,Tt=null;m.depth&&(Tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=m.stencil?wi:Si,rt=m.stencil?Ei:Xn);const Kt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Kt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new qn(d.textureWidth,d.textureHeight,{format:en,type:Sn,depthTexture:new Ul(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const gt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,gt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new qn(p.framebufferWidth,p.framebufferHeight,{format:en,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),se.setContext(i),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(q){for(let tt=0;tt<q.removed.length;tt++){const gt=q.removed[tt],rt=v.indexOf(gt);rt>=0&&(v[rt]=null,T[rt].disconnect(gt))}for(let tt=0;tt<q.added.length;tt++){const gt=q.added[tt];let rt=v.indexOf(gt);if(rt===-1){for(let Kt=0;Kt<T.length;Kt++)if(Kt>=v.length){v.push(gt),rt=Kt;break}else if(v[Kt]===null){v[Kt]=gt,rt=Kt;break}if(rt===-1)break}const Tt=T[rt];Tt&&Tt.connect(gt)}}const V=new E,$=new E;function G(q,tt,gt){V.setFromMatrixPosition(tt.matrixWorld),$.setFromMatrixPosition(gt.matrixWorld);const rt=V.distanceTo($),Tt=tt.projectionMatrix.elements,Kt=gt.projectionMatrix.elements,Pt=Tt[14]/(Tt[10]-1),me=Tt[14]/(Tt[10]+1),he=(Tt[9]+1)/Tt[5],kt=(Tt[9]-1)/Tt[5],L=(Tt[8]-1)/Tt[0],We=(Kt[8]+1)/Kt[0],zt=Pt*L,Ht=Pt*We,yt=rt/(-L+We),oe=yt*-L;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(oe),q.translateZ(yt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Tt[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const St=Pt+yt,A=me+yt,S=zt-oe,B=Ht+(rt-oe),Y=he*me/A*St,K=kt*me/A*St;q.projectionMatrix.makePerspective(S,B,Y,K,St,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function nt(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let tt=q.near,gt=q.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(gt=_.depthFar)),x.near=C.near=P.near=tt,x.far=C.far=P.far=gt,(I!==x.near||F!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),I=x.near,F=x.far),P.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,x.layers.mask=P.layers.mask|C.layers.mask;const rt=q.parent,Tt=x.cameras;nt(x,rt);for(let Kt=0;Kt<Tt.length;Kt++)nt(Tt[Kt],rt);Tt.length===2?G(x,P,C):x.projectionMatrix.copy(P.projectionMatrix),ct(q,x,rt)};function ct(q,tt,gt){gt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ji*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let xt=null;function Bt(q,tt){if(h=tt.getViewerPose(l||a),g=tt,h!==null){const gt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let rt=!1;gt.length!==x.cameras.length&&(x.cameras.length=0,rt=!0);for(let Pt=0;Pt<gt.length;Pt++){const me=gt[Pt];let he=null;if(p!==null)he=p.getViewport(me);else{const L=u.getViewSubImage(d,me);he=L.viewport,Pt===0&&(t.setRenderTargetTextures(b,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(b))}let kt=M[Pt];kt===void 0&&(kt=new ke,kt.layers.enable(Pt),kt.viewport=new ie,M[Pt]=kt),kt.matrix.fromArray(me.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(me.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(he.x,he.y,he.width,he.height),Pt===0&&(x.matrix.copy(kt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),rt===!0&&x.cameras.push(kt)}const Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Pt=u.getDepthInformation(gt[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,i.renderState)}}for(let gt=0;gt<T.length;gt++){const rt=v[gt],Tt=T[gt];rt!==null&&Tt!==void 0&&Tt.update(rt,tt,l||a)}xt&&xt(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const se=new Fl;se.setAnimationLoop(Bt),this.setAnimationLoop=function(q){xt=q},this.dispose=function(){}}}const kn=new on,Em=new $t;function wm(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Al(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,b,T,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,b,T):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ie&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ie&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=t.get(f),T=b.envMap,v=b.envMapRotation;T&&(m.envMap.value=T,kn.copy(v),kn.x*=-1,kn.y*=-1,kn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),m.envMapRotation.value.setFromMatrix4(Em.makeRotationFromEuler(kn)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,b,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=T*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ie&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Am(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,T){const v=T.program;n.uniformBlockBinding(b,v)}function l(b,T){let v=i[b.id];v===void 0&&(g(b),v=h(b),i[b.id]=v,b.addEventListener("dispose",m));const R=T.program;n.updateUBOMapping(b,R);const w=t.render.frame;r[b.id]!==w&&(d(b),r[b.id]=w)}function h(b){const T=u();b.__bindingPointIndex=T;const v=s.createBuffer(),R=b.__size,w=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,v),v}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const T=i[b.id],v=b.uniforms,R=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let w=0,P=v.length;w<P;w++){const C=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,x=C.length;M<x;M++){const I=C[M];if(p(I,w,M,R)===!0){const F=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let H=0;for(let Z=0;Z<O.length;Z++){const V=O[Z],$=_(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,F+H,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(b,T,v,R){const w=b.value,P=T+"_"+v;if(R[P]===void 0)return typeof w=="number"||typeof w=="boolean"?R[P]=w:R[P]=w.clone(),!0;{const C=R[P];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return R[P]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(b){const T=b.uniforms;let v=0;const R=16;for(let P=0,C=T.length;P<C;P++){const M=Array.isArray(T[P])?T[P]:[T[P]];for(let x=0,I=M.length;x<I;x++){const F=M[x],O=Array.isArray(F.value)?F.value:[F.value];for(let H=0,Z=O.length;H<Z;H++){const V=O[H],$=_(V),G=v%R,nt=G%$.boundary,ct=G+nt;v+=nt,ct!==0&&R-ct<$.storage&&(v+=R-ct),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=$.storage}}}const w=v%R;return w>0&&(v+=R-w),b.__size=v,b.__cache={},this}function _(b){const T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){const T=b.target;T.removeEventListener("dispose",m);const v=a.indexOf(T.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function f(){for(const b in i)s.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:c,update:l,dispose:f}}class Pm{constructor(t={}){const{canvas:e=$c(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const b=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pe,this.toneMapping=Cn,this.toneMappingExposure=1;const v=this;let R=!1,w=0,P=0,C=null,M=-1,x=null;const I=new ie,F=new ie;let O=null;const H=new _t(0);let Z=0,V=e.width,$=e.height,G=1,nt=null,ct=null;const xt=new ie(0,0,V,$),Bt=new ie(0,0,V,$);let se=!1;const q=new Ua;let tt=!1,gt=!1;this.transmissionResolutionScale=1;const rt=new $t,Tt=new $t,Kt=new E,Pt=new ie,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function kt(){return C===null?G:1}let L=n;function We(y,U){return e.getContext(y,U)}try{const y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ba}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),L===null){const U="webgl2";if(L=We(U,y),L===null)throw We(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let zt,Ht,yt,oe,St,A,S,B,Y,K,X,vt,at,ut,Vt,Q,dt,wt,Rt,ft,Gt,Nt,ae,D;function it(){zt=new Bf(L),zt.init(),Nt=new Sm(L,zt),Ht=new If(L,zt,t,Nt),yt=new vm(L,zt),Ht.reverseDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),oe=new Hf(L),St=new rm,A=new xm(L,zt,yt,St,Ht,Nt,oe),S=new Df(v),B=new Ff(v),Y=new qh(L),ae=new Rf(L,Y),K=new kf(L,Y,oe,ae),X=new Vf(L,K,Y,oe),Rt=new Gf(L,Ht,A),Q=new Lf(St),vt=new sm(v,S,B,zt,Ht,ae,Q),at=new wm(v,St),ut=new om,Vt=new fm(zt),wt=new Pf(v,S,B,yt,X,p,c),dt=new gm(v,X,Ht),D=new Am(L,oe,Ht,yt),ft=new Cf(L,zt,oe),Gt=new zf(L,zt,oe),oe.programs=vt.programs,v.capabilities=Ht,v.extensions=zt,v.properties=St,v.renderLists=ut,v.shadowMap=dt,v.state=yt,v.info=oe}it();const W=new Tm(v,L);this.xr=W,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const y=zt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=zt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(y){y!==void 0&&(G=y,this.setSize(V,$,!1))},this.getSize=function(y){return y.set(V,$)},this.setSize=function(y,U,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=y,$=U,e.width=Math.floor(y*G),e.height=Math.floor(U*G),k===!0&&(e.style.width=y+"px",e.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(V*G,$*G).floor()},this.setDrawingBufferSize=function(y,U,k){V=y,$=U,G=k,e.width=Math.floor(y*k),e.height=Math.floor(U*k),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(I)},this.getViewport=function(y){return y.copy(xt)},this.setViewport=function(y,U,k,z){y.isVector4?xt.set(y.x,y.y,y.z,y.w):xt.set(y,U,k,z),yt.viewport(I.copy(xt).multiplyScalar(G).round())},this.getScissor=function(y){return y.copy(Bt)},this.setScissor=function(y,U,k,z){y.isVector4?Bt.set(y.x,y.y,y.z,y.w):Bt.set(y,U,k,z),yt.scissor(F.copy(Bt).multiplyScalar(G).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(y){yt.setScissorTest(se=y)},this.setOpaqueSort=function(y){nt=y},this.setTransparentSort=function(y){ct=y},this.getClearColor=function(y){return y.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,k=!0){let z=0;if(y){let N=!1;if(C!==null){const J=C.texture.format;N=J===Ca||J===Ra||J===Pa}if(N){const J=C.texture.type,st=J===Sn||J===Xn||J===Yi||J===Ei||J===Ea||J===wa,ht=wt.getClearColor(),pt=wt.getClearAlpha(),Ct=ht.r,Lt=ht.g,Mt=ht.b;st?(g[0]=Ct,g[1]=Lt,g[2]=Mt,g[3]=pt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Ct,_[1]=Lt,_[2]=Mt,_[3]=pt,L.clearBufferiv(L.COLOR,0,_))}else z|=L.COLOR_BUFFER_BIT}U&&(z|=L.DEPTH_BUFFER_BIT),k&&(z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),wt.dispose(),ut.dispose(),Vt.dispose(),St.dispose(),S.dispose(),B.dispose(),X.dispose(),ae.dispose(),D.dispose(),vt.dispose(),W.dispose(),W.removeEventListener("sessionstart",ka),W.removeEventListener("sessionend",za),Ln.stop()};function j(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const y=oe.autoReset,U=dt.enabled,k=dt.autoUpdate,z=dt.needsUpdate,N=dt.type;it(),oe.autoReset=y,dt.enabled=U,dt.autoUpdate=k,dt.needsUpdate=z,dt.type=N}function ot(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Dt(y){const U=y.target;U.removeEventListener("dispose",Dt),ue(U)}function ue(y){Te(y),St.remove(y)}function Te(y){const U=St.get(y).programs;U!==void 0&&(U.forEach(function(k){vt.releaseProgram(k)}),y.isShaderMaterial&&vt.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,k,z,N,J){U===null&&(U=me);const st=N.isMesh&&N.matrixWorld.determinant()<0,ht=Vl(y,U,k,z,N);yt.setMaterial(z,st);let pt=k.index,Ct=1;if(z.wireframe===!0){if(pt=K.getWireframeAttribute(k),pt===void 0)return;Ct=2}const Lt=k.drawRange,Mt=k.attributes.position;let Wt=Lt.start*Ct,Jt=(Lt.start+Lt.count)*Ct;J!==null&&(Wt=Math.max(Wt,J.start*Ct),Jt=Math.min(Jt,(J.start+J.count)*Ct)),pt!==null?(Wt=Math.max(Wt,0),Jt=Math.min(Jt,pt.count)):Mt!=null&&(Wt=Math.max(Wt,0),Jt=Math.min(Jt,Mt.count));const ge=Jt-Wt;if(ge<0||ge===1/0)return;ae.setup(N,z,ht,k,pt);let de,jt=ft;if(pt!==null&&(de=Y.get(pt),jt=Gt,jt.setIndex(de)),N.isMesh)z.wireframe===!0?(yt.setLineWidth(z.wireframeLinewidth*kt()),jt.setMode(L.LINES)):jt.setMode(L.TRIANGLES);else if(N.isLine){let bt=z.linewidth;bt===void 0&&(bt=1),yt.setLineWidth(bt*kt()),N.isLineSegments?jt.setMode(L.LINES):N.isLineLoop?jt.setMode(L.LINE_LOOP):jt.setMode(L.LINE_STRIP)}else N.isPoints?jt.setMode(L.POINTS):N.isSprite&&jt.setMode(L.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)zn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),jt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))jt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const bt=N._multiDrawStarts,Me=N._multiDrawCounts,Qt=N._multiDrawCount,Ke=pt?Y.get(pt).bytesPerElement:1,Kn=St.get(z).currentProgram.getUniforms();for(let Ne=0;Ne<Qt;Ne++)Kn.setValue(L,"_gl_DrawID",Ne),jt.render(bt[Ne]/Ke,Me[Ne])}else if(N.isInstancedMesh)jt.renderInstances(Wt,ge,N.count);else if(k.isInstancedBufferGeometry){const bt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Me=Math.min(k.instanceCount,bt);jt.renderInstances(Wt,ge,Me)}else jt.render(Wt,ge)};function te(y,U,k){y.transparent===!0&&y.side===qt&&y.forceSinglePass===!1?(y.side=Ie,y.needsUpdate=!0,ts(y,U,k),y.side=xn,y.needsUpdate=!0,ts(y,U,k),y.side=qt):ts(y,U,k)}this.compile=function(y,U,k=null){k===null&&(k=y),f=Vt.get(k),f.init(U),T.push(f),k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),y!==k&&y.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();const z=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const J=N.material;if(J)if(Array.isArray(J))for(let st=0;st<J.length;st++){const ht=J[st];te(ht,k,N),z.add(ht)}else te(J,k,N),z.add(J)}),f=T.pop(),z},this.compileAsync=function(y,U,k=null){const z=this.compile(y,U,k);return new Promise(N=>{function J(){if(z.forEach(function(st){St.get(st).currentProgram.isReady()&&z.delete(st)}),z.size===0){N(y);return}setTimeout(J,10)}zt.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let Ze=null;function cn(y){Ze&&Ze(y)}function ka(){Ln.stop()}function za(){Ln.start()}const Ln=new Fl;Ln.setAnimationLoop(cn),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(y){Ze=y,W.setAnimationLoop(y),y===null?Ln.stop():Ln.start()},W.addEventListener("sessionstart",ka),W.addEventListener("sessionend",za),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,U,C),f=Vt.get(y,T.length),f.init(U),T.push(f),Tt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Tt),gt=this.localClippingEnabled,tt=Q.init(this.clippingPlanes,gt),m=ut.get(y,b.length),m.init(),b.push(m),W.enabled===!0&&W.isPresenting===!0){const J=v.xr.getDepthSensingMesh();J!==null&&Ks(J,U,-1/0,v.sortObjects)}Ks(y,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(nt,ct),he=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,he&&wt.addToRenderList(m,y),this.info.render.frame++,tt===!0&&Q.beginShadows();const k=f.state.shadowsArray;dt.render(k,y,U),tt===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,N=m.transmissive;if(f.setupLights(),U.isArrayCamera){const J=U.cameras;if(N.length>0)for(let st=0,ht=J.length;st<ht;st++){const pt=J[st];Ga(z,N,y,pt)}he&&wt.render(y);for(let st=0,ht=J.length;st<ht;st++){const pt=J[st];Ha(m,y,pt,pt.viewport)}}else N.length>0&&Ga(z,N,y,U),he&&wt.render(y),Ha(m,y,U);C!==null&&P===0&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),y.isScene===!0&&y.onAfterRender(v,y,U),ae.resetDefaultState(),M=-1,x=null,T.pop(),T.length>0?(f=T[T.length-1],tt===!0&&Q.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ks(y,U,k,z){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)k=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||q.intersectsSprite(y)){z&&Pt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Tt);const st=X.update(y),ht=y.material;ht.visible&&m.push(y,st,ht,k,Pt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||q.intersectsObject(y))){const st=X.update(y),ht=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pt.copy(y.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),Pt.copy(st.boundingSphere.center)),Pt.applyMatrix4(y.matrixWorld).applyMatrix4(Tt)),Array.isArray(ht)){const pt=st.groups;for(let Ct=0,Lt=pt.length;Ct<Lt;Ct++){const Mt=pt[Ct],Wt=ht[Mt.materialIndex];Wt&&Wt.visible&&m.push(y,st,Wt,k,Pt.z,Mt)}}else ht.visible&&m.push(y,st,ht,k,Pt.z,null)}}const J=y.children;for(let st=0,ht=J.length;st<ht;st++)Ks(J[st],U,k,z)}function Ha(y,U,k,z){const N=y.opaque,J=y.transmissive,st=y.transparent;f.setupLightsView(k),tt===!0&&Q.setGlobalState(v.clippingPlanes,k),z&&yt.viewport(I.copy(z)),N.length>0&&Qi(N,U,k),J.length>0&&Qi(J,U,k),st.length>0&&Qi(st,U,k),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ga(y,U,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new qn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?$i:Sn,minFilter:rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const J=f.state.transmissionRenderTarget[z.id],st=z.viewport||I;J.setSize(st.z*v.transmissionResolutionScale,st.w*v.transmissionResolutionScale);const ht=v.getRenderTarget();v.setRenderTarget(J),v.getClearColor(H),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),he&&wt.render(k);const pt=v.toneMapping;v.toneMapping=Cn;const Ct=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),tt===!0&&Q.setGlobalState(v.clippingPlanes,z),Qi(y,k,z),A.updateMultisampleRenderTarget(J),A.updateRenderTargetMipmap(J),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Mt=0,Wt=U.length;Mt<Wt;Mt++){const Jt=U[Mt],ge=Jt.object,de=Jt.geometry,jt=Jt.material,bt=Jt.group;if(jt.side===qt&&ge.layers.test(z.layers)){const Me=jt.side;jt.side=Ie,jt.needsUpdate=!0,Va(ge,k,z,de,jt,bt),jt.side=Me,jt.needsUpdate=!0,Lt=!0}}Lt===!0&&(A.updateMultisampleRenderTarget(J),A.updateRenderTargetMipmap(J))}v.setRenderTarget(ht),v.setClearColor(H,Z),Ct!==void 0&&(z.viewport=Ct),v.toneMapping=pt}function Qi(y,U,k){const z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,J=y.length;N<J;N++){const st=y[N],ht=st.object,pt=st.geometry,Ct=z===null?st.material:z,Lt=st.group;ht.layers.test(k.layers)&&Va(ht,U,k,pt,Ct,Lt)}}function Va(y,U,k,z,N,J){y.onBeforeRender(v,U,k,z,N,J),y.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(v,U,k,z,y,J),N.transparent===!0&&N.side===qt&&N.forceSinglePass===!1?(N.side=Ie,N.needsUpdate=!0,v.renderBufferDirect(k,U,z,N,y,J),N.side=xn,N.needsUpdate=!0,v.renderBufferDirect(k,U,z,N,y,J),N.side=qt):v.renderBufferDirect(k,U,z,N,y,J),y.onAfterRender(v,U,k,z,N,J)}function ts(y,U,k){U.isScene!==!0&&(U=me);const z=St.get(y),N=f.state.lights,J=f.state.shadowsArray,st=N.state.version,ht=vt.getParameters(y,N.state,J,U,k),pt=vt.getProgramCacheKey(ht);let Ct=z.programs;z.environment=y.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(y.isMeshStandardMaterial?B:S).get(y.envMap||z.environment),z.envMapRotation=z.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Ct===void 0&&(y.addEventListener("dispose",Dt),Ct=new Map,z.programs=Ct);let Lt=Ct.get(pt);if(Lt!==void 0){if(z.currentProgram===Lt&&z.lightsStateVersion===st)return Xa(y,ht),Lt}else ht.uniforms=vt.getUniforms(y),y.onBeforeCompile(ht,v),Lt=vt.acquireProgram(ht,pt),Ct.set(pt,Lt),z.uniforms=ht.uniforms;const Mt=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Mt.clippingPlanes=Q.uniform),Xa(y,ht),z.needsLights=Xl(y),z.lightsStateVersion=st,z.needsLights&&(Mt.ambientLightColor.value=N.state.ambient,Mt.lightProbe.value=N.state.probe,Mt.directionalLights.value=N.state.directional,Mt.directionalLightShadows.value=N.state.directionalShadow,Mt.spotLights.value=N.state.spot,Mt.spotLightShadows.value=N.state.spotShadow,Mt.rectAreaLights.value=N.state.rectArea,Mt.ltc_1.value=N.state.rectAreaLTC1,Mt.ltc_2.value=N.state.rectAreaLTC2,Mt.pointLights.value=N.state.point,Mt.pointLightShadows.value=N.state.pointShadow,Mt.hemisphereLights.value=N.state.hemi,Mt.directionalShadowMap.value=N.state.directionalShadowMap,Mt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Mt.spotShadowMap.value=N.state.spotShadowMap,Mt.spotLightMatrix.value=N.state.spotLightMatrix,Mt.spotLightMap.value=N.state.spotLightMap,Mt.pointShadowMap.value=N.state.pointShadowMap,Mt.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Lt,z.uniformsList=null,Lt}function Wa(y){if(y.uniformsList===null){const U=y.currentProgram.getUniforms();y.uniformsList=Os.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Xa(y,U){const k=St.get(y);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function Vl(y,U,k,z,N){U.isScene!==!0&&(U=me),A.resetTextureUnits();const J=U.fog,st=z.isMeshStandardMaterial?U.environment:null,ht=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ai,pt=(z.isMeshStandardMaterial?B:S).get(z.envMap||st),Ct=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Lt=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Mt=!!k.morphAttributes.position,Wt=!!k.morphAttributes.normal,Jt=!!k.morphAttributes.color;let ge=Cn;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ge=v.toneMapping);const de=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,jt=de!==void 0?de.length:0,bt=St.get(z),Me=f.state.lights;if(tt===!0&&(gt===!0||y!==x)){const Ae=y===x&&z.id===M;Q.setState(z,y,Ae)}let Qt=!1;z.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Me.state.version||bt.outputColorSpace!==ht||N.isBatchedMesh&&bt.batching===!1||!N.isBatchedMesh&&bt.batching===!0||N.isBatchedMesh&&bt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&bt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&bt.instancing===!1||!N.isInstancedMesh&&bt.instancing===!0||N.isSkinnedMesh&&bt.skinning===!1||!N.isSkinnedMesh&&bt.skinning===!0||N.isInstancedMesh&&bt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&bt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&bt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&bt.instancingMorph===!1&&N.morphTexture!==null||bt.envMap!==pt||z.fog===!0&&bt.fog!==J||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Q.numPlanes||bt.numIntersection!==Q.numIntersection)||bt.vertexAlphas!==Ct||bt.vertexTangents!==Lt||bt.morphTargets!==Mt||bt.morphNormals!==Wt||bt.morphColors!==Jt||bt.toneMapping!==ge||bt.morphTargetsCount!==jt)&&(Qt=!0):(Qt=!0,bt.__version=z.version);let Ke=bt.currentProgram;Qt===!0&&(Ke=ts(z,U,N));let Kn=!1,Ne=!1,Li=!1;const le=Ke.getUniforms(),Xe=bt.uniforms;if(yt.useProgram(Ke.program)&&(Kn=!0,Ne=!0,Li=!0),z.id!==M&&(M=z.id,Ne=!0),Kn||x!==y){yt.buffers.depth.getReversed()?(rt.copy(y.projectionMatrix),Qc(rt),th(rt),le.setValue(L,"projectionMatrix",rt)):le.setValue(L,"projectionMatrix",y.projectionMatrix),le.setValue(L,"viewMatrix",y.matrixWorldInverse);const Le=le.map.cameraPosition;Le!==void 0&&Le.setValue(L,Kt.setFromMatrixPosition(y.matrixWorld)),Ht.logarithmicDepthBuffer&&le.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&le.setValue(L,"isOrthographic",y.isOrthographicCamera===!0),x!==y&&(x=y,Ne=!0,Li=!0)}if(N.isSkinnedMesh){le.setOptional(L,N,"bindMatrix"),le.setOptional(L,N,"bindMatrixInverse");const Ae=N.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),le.setValue(L,"boneTexture",Ae.boneTexture,A))}N.isBatchedMesh&&(le.setOptional(L,N,"batchingTexture"),le.setValue(L,"batchingTexture",N._matricesTexture,A),le.setOptional(L,N,"batchingIdTexture"),le.setValue(L,"batchingIdTexture",N._indirectTexture,A),le.setOptional(L,N,"batchingColorTexture"),N._colorsTexture!==null&&le.setValue(L,"batchingColorTexture",N._colorsTexture,A));const qe=k.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&Rt.update(N,k,Ke),(Ne||bt.receiveShadow!==N.receiveShadow)&&(bt.receiveShadow=N.receiveShadow,le.setValue(L,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Xe.envMap.value=pt,Xe.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(Xe.envMapIntensity.value=U.environmentIntensity),Ne&&(le.setValue(L,"toneMappingExposure",v.toneMappingExposure),bt.needsLights&&Wl(Xe,Li),J&&z.fog===!0&&at.refreshFogUniforms(Xe,J),at.refreshMaterialUniforms(Xe,z,G,$,f.state.transmissionRenderTarget[y.id]),Os.upload(L,Wa(bt),Xe,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Os.upload(L,Wa(bt),Xe,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&le.setValue(L,"center",N.center),le.setValue(L,"modelViewMatrix",N.modelViewMatrix),le.setValue(L,"normalMatrix",N.normalMatrix),le.setValue(L,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Ae=z.uniformsGroups;for(let Le=0,$s=Ae.length;Le<$s;Le++){const Dn=Ae[Le];D.update(Dn,Ke),D.bind(Dn,Ke)}}return Ke}function Wl(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function Xl(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(y,U,k){St.get(y.texture).__webglTexture=U,St.get(y.depthTexture).__webglTexture=k;const z=St.get(y);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=k===void 0,z.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,U){const k=St.get(y);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0};const ql=L.createFramebuffer();this.setRenderTarget=function(y,U=0,k=0){C=y,w=U,P=k;let z=!0,N=null,J=!1,st=!1;if(y){const pt=St.get(y);if(pt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),z=!1;else if(pt.__webglFramebuffer===void 0)A.setupRenderTarget(y);else if(pt.__hasExternalTextures)A.rebindTextures(y,St.get(y.texture).__webglTexture,St.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Mt=y.depthTexture;if(pt.__boundDepthTexture!==Mt){if(Mt!==null&&St.has(Mt)&&(y.width!==Mt.image.width||y.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(y)}}const Ct=y.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(st=!0);const Lt=St.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?N=Lt[U][k]:N=Lt[U],J=!0):y.samples>0&&A.useMultisampledRTT(y)===!1?N=St.get(y).__webglMultisampledFramebuffer:Array.isArray(Lt)?N=Lt[k]:N=Lt,I.copy(y.viewport),F.copy(y.scissor),O=y.scissorTest}else I.copy(xt).multiplyScalar(G).floor(),F.copy(Bt).multiplyScalar(G).floor(),O=se;if(k!==0&&(N=ql),yt.bindFramebuffer(L.FRAMEBUFFER,N)&&z&&yt.drawBuffers(y,N),yt.viewport(I),yt.scissor(F),yt.setScissorTest(O),J){const pt=St.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,pt.__webglTexture,k)}else if(st){const pt=St.get(y.texture),Ct=U;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.__webglTexture,k,Ct)}else if(y!==null&&k!==0){const pt=St.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pt.__webglTexture,k)}M=-1},this.readRenderTargetPixels=function(y,U,k,z,N,J,st){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=St.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&st!==void 0&&(ht=ht[st]),ht){yt.bindFramebuffer(L.FRAMEBUFFER,ht);try{const pt=y.texture,Ct=pt.format,Lt=pt.type;if(!Ht.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-z&&k>=0&&k<=y.height-N&&L.readPixels(U,k,z,N,Nt.convert(Ct),Nt.convert(Lt),J)}finally{const pt=C!==null?St.get(C).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(y,U,k,z,N,J,st){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=St.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&st!==void 0&&(ht=ht[st]),ht){const pt=y.texture,Ct=pt.format,Lt=pt.type;if(!Ht.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=y.width-z&&k>=0&&k<=y.height-N){yt.bindFramebuffer(L.FRAMEBUFFER,ht);const Mt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Mt),L.bufferData(L.PIXEL_PACK_BUFFER,J.byteLength,L.STREAM_READ),L.readPixels(U,k,z,N,Nt.convert(Ct),Nt.convert(Lt),0);const Wt=C!==null?St.get(C).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Wt);const Jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Jc(L,Jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Mt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,J),L.deleteBuffer(Mt),L.deleteSync(Jt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,U=null,k=0){y.isTexture!==!0&&(zn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,y=arguments[1]);const z=Math.pow(2,-k),N=Math.floor(y.image.width*z),J=Math.floor(y.image.height*z),st=U!==null?U.x:0,ht=U!==null?U.y:0;A.setTexture2D(y,0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,st,ht,N,J),yt.unbindTexture()};const Yl=L.createFramebuffer(),jl=L.createFramebuffer();this.copyTextureToTexture=function(y,U,k=null,z=null,N=0,J=null){y.isTexture!==!0&&(zn("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,y=arguments[1],U=arguments[2],J=arguments[3]||0,k=null),J===null&&(N!==0?(zn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=N,N=0):J=0);let st,ht,pt,Ct,Lt,Mt,Wt,Jt,ge;const de=y.isCompressedTexture?y.mipmaps[J]:y.image;if(k!==null)st=k.max.x-k.min.x,ht=k.max.y-k.min.y,pt=k.isBox3?k.max.z-k.min.z:1,Ct=k.min.x,Lt=k.min.y,Mt=k.isBox3?k.min.z:0;else{const qe=Math.pow(2,-N);st=Math.floor(de.width*qe),ht=Math.floor(de.height*qe),y.isDataArrayTexture?pt=de.depth:y.isData3DTexture?pt=Math.floor(de.depth*qe):pt=1,Ct=0,Lt=0,Mt=0}z!==null?(Wt=z.x,Jt=z.y,ge=z.z):(Wt=0,Jt=0,ge=0);const jt=Nt.convert(U.format),bt=Nt.convert(U.type);let Me;U.isData3DTexture?(A.setTexture3D(U,0),Me=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Me=L.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Me=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const Qt=L.getParameter(L.UNPACK_ROW_LENGTH),Ke=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Kn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ne=L.getParameter(L.UNPACK_SKIP_ROWS),Li=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,de.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),L.pixelStorei(L.UNPACK_SKIP_ROWS,Lt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Mt);const le=y.isDataArrayTexture||y.isData3DTexture,Xe=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){const qe=St.get(y),Ae=St.get(U),Le=St.get(qe.__renderTarget),$s=St.get(Ae.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Le.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,$s.__webglFramebuffer);for(let Dn=0;Dn<pt;Dn++)le&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(y).__webglTexture,N,Mt+Dn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(U).__webglTexture,J,ge+Dn)),L.blitFramebuffer(Ct,Lt,st,ht,Wt,Jt,st,ht,L.DEPTH_BUFFER_BIT,L.NEAREST);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||St.has(y)){const qe=St.get(y),Ae=St.get(U);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Yl),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,jl);for(let Le=0;Le<pt;Le++)le?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qe.__webglTexture,N,Mt+Le):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qe.__webglTexture,N),Xe?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.__webglTexture,J,ge+Le):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ae.__webglTexture,J),N!==0?L.blitFramebuffer(Ct,Lt,st,ht,Wt,Jt,st,ht,L.COLOR_BUFFER_BIT,L.NEAREST):Xe?L.copyTexSubImage3D(Me,J,Wt,Jt,ge+Le,Ct,Lt,st,ht):L.copyTexSubImage2D(Me,J,Wt,Jt,Ct,Lt,st,ht);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Xe?y.isDataTexture||y.isData3DTexture?L.texSubImage3D(Me,J,Wt,Jt,ge,st,ht,pt,jt,bt,de.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Me,J,Wt,Jt,ge,st,ht,pt,jt,de.data):L.texSubImage3D(Me,J,Wt,Jt,ge,st,ht,pt,jt,bt,de):y.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,J,Wt,Jt,st,ht,jt,bt,de.data):y.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,J,Wt,Jt,de.width,de.height,jt,de.data):L.texSubImage2D(L.TEXTURE_2D,J,Wt,Jt,st,ht,jt,bt,de);L.pixelStorei(L.UNPACK_ROW_LENGTH,Qt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ke),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Kn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ne),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Li),J===0&&U.generateMipmaps&&L.generateMipmap(Me),yt.unbindTexture()},this.copyTextureToTexture3D=function(y,U,k=null,z=null,N=0){return y.isTexture!==!0&&(zn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,z=arguments[1]||null,y=arguments[2],U=arguments[3],N=arguments[4]||0),zn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,U,k,z,N)},this.initRenderTarget=function(y){St.get(y).__webglFramebuffer===void 0&&A.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?A.setTextureCube(y,0):y.isData3DTexture?A.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?A.setTexture2DArray(y,0):A.setTexture2D(y,0),yt.unbindTexture()},this.resetState=function(){w=0,P=0,C=null,yt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}const Rm=""+new URL("tut_zoom-BKcy4mAM.jpg",import.meta.url).href,Cm=""+new URL("tut_throw-DLqrIMbp.jpg",import.meta.url).href,Im=""+new URL("tut_raycast-BUz26UIj.jpg",import.meta.url).href,Lm=""+new URL("tut_wrist_menu-DxgB052c.jpg",import.meta.url).href,Gl="newmix_mr_tutorial_completed_v1",De=[{id:"zoom",number:1,title:"Zoom In & Out",image:Rm,instruction:"Hands: pinch thumb + middle finger on BOTH hands and spread apart to zoom. Controllers: hold BOTH side grip buttons and spread apart (or use thumbstick).",accentHex:"#f4b860"},{id:"throw",number:2,title:"Grab & Throw a Planet",image:Cm,instruction:"Hands: pinch any planet (or its axis) and throw it away. Controllers: hold the side grip button and throw. It sticks on the left and opens the NASA panel on the right.",accentHex:"#7cc6ff"},{id:"raycast",number:3,title:"Point & Click From Far Away",image:Im,instruction:"Aim your hand or controller at any floating panel or dock button from across the room, then pinch or pull the trigger to click or close.",accentHex:"#8ce3c4"},{id:"lock_pause",number:4,title:"Quick Menu: Left Wrist & Controller",image:Lm,instruction:"Hands: tap the glowing MENU button on your left wrist to open the Quick Controls card right above your hand (it hides automatically when your hand leaves view). Controllers: press A, B, X, or Y.",accentHex:"#f4b860"}];function Dm(){try{return window.localStorage.getItem(Gl)==="1"}catch{return!1}}function Ir(){try{window.localStorage.setItem(Gl,"1")}catch{}}class Um{constructor(){this.ctx=null,this.masterGain=null,this.ambientGain=null,this.ambientNodes=[],this.enabled=!0,this.initialized=!1,this.fadeLevel=1,this.lastZoomSoundAt=0}unlock(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?.55:0,this.masterGain.connect(this.ctx.destination),this._startCalmCosmicPad(),this.initialized=!0}catch{}}_startCalmCosmicPad(){if(!this.ctx||!this.masterGain)return;this.ambientGain=this.ctx.createGain(),this.ambientGain.gain.value=1e-4;const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=260,t.Q.value=.65;const e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.value=.042,n.gain.value=75,e.connect(n),n.connect(t.frequency),e.start(),t.connect(this.ambientGain),this.ambientGain.connect(this.masterGain),[{freq:65.41,gain:.095,pan:-.18},{freq:98,gain:.055,pan:.18}].forEach(({freq:h,gain:u,pan:d})=>{const p=this.ctx.createOscillator(),g=this.ctx.createGain();if(p.type="sine",p.frequency.value=h,g.gain.value=u,typeof this.ctx.createStereoPanner=="function"){const _=this.ctx.createStereoPanner();_.pan.value=d,p.connect(g),g.connect(_),_.connect(t)}else p.connect(g),g.connect(t);p.start(),this.ambientNodes.push(p)});const r=this.ctx.createOscillator(),a=this.ctx.createGain(),o=this.ctx.createOscillator(),c=this.ctx.createGain();r.type="sine",r.frequency.value=293.66,a.gain.value=.012,o.type="sine",o.frequency.value=.055,c.gain.value=.011,o.connect(c),c.connect(a.gain),r.connect(a),a.connect(this.ambientGain),r.start(),o.start(),this.ambientNodes.push(e,r,o);const l=this.ctx.currentTime;this.ambientGain.gain.setTargetAtTime(.45*this.fadeLevel,l,2.2)}setEnabled(t){if(this.enabled=!!t,this.initialized&&this.masterGain&&this.ctx){const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.enabled?.55:0,e,.2)}}toggle(){return this.setEnabled(!this.enabled),this.enabled&&(this.unlock(),this.playButtonClick()),this.enabled}setFadeLevel(t){if(this.fadeLevel=Math.max(0,Math.min(1,t)),this.initialized&&this.ambientGain&&this.ctx){const e=this.ctx.currentTime;this.ambientGain.gain.setTargetAtTime(.45*this.fadeLevel,e,.45)}}playPoke(t=3){if(this.unlock(),!this.enabled||!this.ctx||!this.masterGain)return;const e=[392,329.63,293.66,261.63,220,196,174.61,164.81,146.83],n=e[Math.min(Math.max(0,t),e.length-1)],i=this.ctx.currentTime,r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(n,i),a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.09,i+.055),a.gain.exponentialRampToValueAtTime(1e-4,i+1.35),r.connect(a),a.connect(this.masterGain),r.start(i),r.stop(i+1.45)}playThrowReveal(t=3){if(this.unlock(),!this.enabled||!this.ctx||!this.masterGain)return;const e=[293.66,261.63,246.94,220,196,174.61,164.81,146.83,130.81],n=e[Math.min(Math.max(0,t),e.length-1)],i=this.ctx.currentTime;[1,1.5].forEach((r,a)=>{const o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(n*r*.985,i),o.frequency.exponentialRampToValueAtTime(n*r,i+.45);const l=a===0?.085:.05;c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(l,i+.16),c.gain.exponentialRampToValueAtTime(1e-4,i+1.85),o.connect(c),c.connect(this.masterGain),o.start(i),o.stop(i+1.95)})}playGrab(t=!0){if(this.unlock(),!this.enabled||!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine";const r=t?196:146.83;n.frequency.setValueAtTime(r*.94,e),n.frequency.exponentialRampToValueAtTime(r,e+.12),i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(.055,e+.04),i.gain.exponentialRampToValueAtTime(1e-4,e+.32),n.connect(i),i.connect(this.masterGain),n.start(e),n.stop(e+.36)}playRelease(){if(!this.enabled||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(175,t),e.frequency.exponentialRampToValueAtTime(138,t+.22),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.04,t+.03),n.gain.exponentialRampToValueAtTime(1e-4,t+.28),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.32)}playZoomPulse(t=.5){if(!this.enabled||!this.ctx||!this.masterGain)return;const e=performance.now();if(e-this.lastZoomSoundAt<220)return;this.lastZoomSoundAt=e;const n=this.ctx.currentTime,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine";const a=165+Math.max(0,Math.min(1,t))*165;i.frequency.setValueAtTime(a,n),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.024,n+.04),r.gain.exponentialRampToValueAtTime(1e-4,n+.22),i.connect(r),r.connect(this.masterGain),i.start(n),i.stop(n+.26)}playFade(t=!0){if(this.unlock(),!this.enabled||!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",t?(n.frequency.setValueAtTime(130.81,e),n.frequency.exponentialRampToValueAtTime(196,e+1.15)):(n.frequency.setValueAtTime(196,e),n.frequency.exponentialRampToValueAtTime(130.81,e+1.15)),i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(.06,e+.32),i.gain.exponentialRampToValueAtTime(1e-4,e+1.35),n.connect(i),i.connect(this.masterGain),n.start(e),n.stop(e+1.45)}playButtonClick(){if(this.unlock(),!this.enabled||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(392,t),e.frequency.exponentialRampToValueAtTime(440,t+.08),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.045,t+.018),n.gain.exponentialRampToValueAtTime(1e-4,t+.2),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.24)}}class Nm{constructor(t,e){this.scene=t,this.textureLoader=e,this.group=new ce,this.group.name="CosmicEnvironment",this.scene.add(this.group),this.targetMasterFade=1,this.masterFade=0,this.fadeSpeed=.78,this.starsMode="mr",this.targetStarIntensity=.72,this.starIntensity=.72,this.isInXR=!1,this._buildStarfield(),this._buildRoomStardust(),this._buildMilkyWayVeil(),this._buildShootingStars()}_buildStarfield(){const e=new Float32Array(11400),n=new Float32Array(3800*3),i=new Float32Array(3800),r=new Float32Array(3800),a=[new _t("#cfe4ff"),new _t("#eaf3ff"),new _t("#fff9ee"),new _t("#ffebc2"),new _t("#ffd39b"),new _t("#9ad4ff")];for(let c=0;c<3800;c++){const l=Math.random(),h=Math.random(),u=2*Math.PI*l,d=Math.acos(2*h-1),p=Math.random();let g;p<.22?g=2.4+Math.random()*2.8:p<.65?g=5.2+Math.random()*6.5:g=11.7+Math.random()*7.5,e[c*3]=g*Math.sin(d)*Math.cos(u),e[c*3+1]=g*Math.cos(d)+1.25,e[c*3+2]=g*Math.sin(d)*Math.sin(u);const _=a[Math.floor(Math.random()*a.length)],m=.55+Math.random()*.45;n[c*3]=_.r*m,n[c*3+1]=_.g*m,n[c*3+2]=_.b*m,i[c]=Math.random()<.06?3+Math.random()*2.6:1+Math.random()*1.9,r[c]=Math.random()*Math.PI*2}const o=new Yt;o.setAttribute("position",new fe(e,3)),o.setAttribute("color",new fe(n,3)),o.setAttribute("aSize",new fe(i,1)),o.setAttribute("aPhase",new fe(r,1)),this.starMaterial=new Ve({transparent:!0,depthWrite:!1,blending:It,vertexColors:!0,uniforms:{uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
        attribute float aSize;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vTwinkle;

        void main() {
          vColor = color;
          vTwinkle = 0.68 + 0.32 * sin(uTime * (1.2 + fract(aPhase) * 2.4) + aPhase * 12.0);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          float dist = max(1.2, -mvPosition.z);
          gl_PointSize = clamp(aSize * uPixelRatio * (18.0 / dist), 1.5, 16.0);
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vTwinkle;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;
          // Crisp star core + soft diffraction aura
          float core = exp(-d * d * 36.0);
          float halo = exp(-d * d * 8.0) * 0.45;
          float alpha = (core + halo) * vTwinkle * uOpacity;
          gl_FragColor = vec4(vColor * (1.1 + core * 0.5), alpha);
        }
      `}),this.starField=new Sa(o,this.starMaterial),this.starField.frustumCulled=!1,this.group.add(this.starField)}_buildRoomStardust(){const e=new Float32Array(1260),n=new Float32Array(420),i=new Float32Array(420*3),r=new _t("#ffdba4"),a=new _t("#9bd8ff");for(let c=0;c<420;c++){const l=Math.random()*Math.PI*2,h=.55+Math.random()*2.3;e[c*3]=Math.cos(l)*h,e[c*3+1]=.35+Math.random()*2.1,e[c*3+2]=Math.sin(l)*h-.85,n[c]=Math.random()*Math.PI*2;const u=Math.random(),d=r.clone().lerp(a,u);i[c*3]=d.r,i[c*3+1]=d.g,i[c*3+2]=d.b}const o=new Yt;o.setAttribute("position",new fe(e,3)),o.setAttribute("color",new fe(i,3)),o.setAttribute("aPhase",new fe(n,1)),this.dustMaterial=new Ve({transparent:!0,depthWrite:!1,blending:It,vertexColors:!0,uniforms:{uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vColor = color;
          vec3 p = position;
          p.x += sin(uTime * 0.18 + aPhase) * 0.06;
          p.y += cos(uTime * 0.15 + aPhase * 1.7) * 0.05;
          p.z += sin(uTime * 0.12 + aPhase * 2.3) * 0.06;

          vAlpha = 0.32 + 0.38 * sin(uTime * 0.9 + aPhase * 5.0);
          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          float dist = max(0.4, -mvPosition.z);
          gl_PointSize = clamp(uPixelRatio * (6.5 / dist), 1.5, 9.0);
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;
          float glow = smoothstep(0.5, 0.0, d);
          glow = glow * glow;
          gl_FragColor = vec4(vColor, glow * vAlpha * uOpacity * 0.65);
        }
      `}),this.roomDust=new Sa(o,this.dustMaterial),this.roomDust.frustumCulled=!1,this.group.add(this.roomDust)}_buildMilkyWayVeil(){const t=this.textureLoader.load("./textures/stars_milky_way.jpg");t.colorSpace=pe;const e=new Be(22,48,32);this.milkyWayMaterial=new Ve({side:Ie,transparent:!0,depthWrite:!1,blending:It,uniforms:{uMap:{value:t},uOpacity:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uOpacity;
        varying vec2 vUv;

        void main() {
          vec3 texCol = texture2D(uMap, vUv).rgb;
          // Extract luminance so pure black areas stay 100% transparent in Quest 3 AR passthrough
          float lum = dot(texCol, vec3(0.299, 0.587, 0.114));
          float mask = smoothstep(0.05, 0.42, lum);
          // Warm ivory + subtle stellar blue tint
          vec3 col = texCol * vec3(1.05, 1.04, 1.12);
          float alpha = mask * uOpacity;
          gl_FragColor = vec4(col * alpha, alpha);
        }
      `}),this.milkyWayMesh=new Et(e,this.milkyWayMaterial),this.milkyWayMesh.rotation.z=mt.degToRad(34),this.milkyWayMesh.position.y=1.25,this.group.add(this.milkyWayMesh)}_buildShootingStars(){this.shootingStars=[];const t=4;for(let e=0;e<t;e++){const n=[new E(0,0,0),new E(0,0,-1)],i=new Yt().setFromPoints(n),r=new Float32Array([1,.96,.88,.45,.78,1]);i.setAttribute("color",new fe(r,3));const a=new Ce({vertexColors:!0,transparent:!0,opacity:0,blending:It,depthWrite:!1}),o=new He(i,a);o.frustumCulled=!1,this.group.add(o),this.shootingStars.push({line:o,mat:a,active:!1,timer:1.5+e*2.8+Math.random()*3,life:0,duration:1.1,start:new E,dir:new E,speed:14,tailLength:1.6})}}_spawnShootingStar(t){const e=Math.random()*Math.PI*2,n=.25+Math.random()*.95,i=8.5+Math.random()*6.5;t.start.set(i*Math.cos(n)*Math.cos(e),1.5+i*Math.sin(n),i*Math.cos(n)*Math.sin(e));const r=new E(-Math.sin(e),-.25-Math.random()*.35,Math.cos(e)).normalize();Math.random()<.5&&(r.x*=-1),t.dir.copy(r),t.speed=9+Math.random()*7,t.tailLength=.9+Math.random()*1.1,t.duration=.85+Math.random()*.65,t.life=0,t.active=!0}setXRMode(t){this.isInXR=!!t}fadeIn(){this.targetMasterFade=1}fadeOut(){this.targetMasterFade=0}toggleFade(){return this.targetMasterFade>.5?(this.fadeOut(),!1):(this.fadeIn(),!0)}isVisibleTarget(){return this.targetMasterFade>.5}setStarsMode(t){return this.starsMode=t,t==="minimal"?this.targetStarIntensity=.22:t==="full"?this.targetStarIntensity=1:(this.starsMode="mr",this.targetStarIntensity=.72),this.starsMode}cycleStarsMode(){const t=["mr","full","minimal"],e=t[(t.indexOf(this.starsMode)+1)%t.length];return this.setStarsMode(e)}setStarIntensityDirect(t){this.targetStarIntensity=mt.clamp(t,0,1)}getChoreographedFades(){const t=this.masterFade,e=(n,i,r)=>{const a=mt.clamp((r-n)/(i-n),0,1);return a*a*(3-2*a)};return{master:t,sun:e(0,.45,t),orbits:e(.14,.65,t),planetsBase:e(.18,.85,t),planetAt:(n,i)=>{const r=.14+n/Math.max(1,i)*.28;return e(r,Math.min(1,r+.45),t)},asteroids:e(.32,.9,t),stars:e(.2,1,t)}}update(t,e){const n=this.targetMasterFade-this.masterFade;Math.abs(n)>5e-4?this.masterFade+=Math.sign(n)*Math.min(Math.abs(n),t*this.fadeSpeed):this.masterFade=this.targetMasterFade,this.starIntensity=mt.lerp(this.starIntensity,this.targetStarIntensity,Math.min(1,t*4));const i=this.getChoreographedFades(),r=i.stars*this.starIntensity,a=this.isInXR?.36:.62;this.starMaterial.uniforms.uTime.value=e,this.starMaterial.uniforms.uOpacity.value=r,this.dustMaterial.uniforms.uTime.value=e,this.dustMaterial.uniforms.uOpacity.value=r,this.milkyWayMaterial.uniforms.uOpacity.value=r*a,this.milkyWayMesh.rotation.y=e*.004,this.starField.rotation.y=e*.0025;for(const o of this.shootingStars){if(!o.active){o.timer-=t,o.timer<=0&&r>.22&&this._spawnShootingStar(o);continue}o.life+=t;const c=o.life/o.duration;if(c>=1){o.active=!1,o.mat.opacity=0,o.timer=2.6+Math.random()*5.2;continue}const l=o.life*o.speed,h=o.start.clone().addScaledVector(o.dir,l),u=o.start.clone().addScaledVector(o.dir,Math.max(0,l-o.tailLength)),d=o.line.geometry.attributes.position;d.setXYZ(0,h.x,h.y,h.z),d.setXYZ(1,u.x,u.y,u.z),d.needsUpdate=!0;const p=Math.sin(c*Math.PI);o.mat.opacity=p*r*.85}return i}}const Om=""+new URL("earth_1-ImrC1eKZ.jpg",import.meta.url).href,Fm=""+new URL("earth_2-c0OlqXKH.jpg",import.meta.url).href,Bm=""+new URL("jupiter_1-DmaLsFBe.jpg",import.meta.url).href,km=""+new URL("jupiter_2-BPsWhcKw.jpg",import.meta.url).href,zm=""+new URL("mars_1-RBC7s_GK.jpg",import.meta.url).href,Hm=""+new URL("mars_2-Cn-6Apxe.jpg",import.meta.url).href,Gm=""+new URL("mercury_1-rCw2P9fs.jpg",import.meta.url).href,Vm=""+new URL("mercury_2-B131eddq.jpg",import.meta.url).href,Wm=""+new URL("moon_1-DRp_I-R_.jpg",import.meta.url).href,Xm=""+new URL("moon_2-CoTeCH8C.jpg",import.meta.url).href,qm=""+new URL("neptune_1-CgNSYBFW.jpg",import.meta.url).href,Ym=""+new URL("neptune_2-5MNsR_Ol.jpg",import.meta.url).href,jm=""+new URL("saturn_1-DU8WfS1T.jpg",import.meta.url).href,Zm=""+new URL("saturn_2-CoqukD4w.jpg",import.meta.url).href,Km=""+new URL("sun_1-Cnezw80C.jpg",import.meta.url).href,$m=""+new URL("sun_2-DFC5ai1W.jpg",import.meta.url).href,Jm=""+new URL("uranus_1-C9WBGoIs.jpg",import.meta.url).href,Qm=""+new URL("uranus_2-K9ZkdpTK.jpg",import.meta.url).href,tg=""+new URL("venus_1-CUT5fIFL.jpg",import.meta.url).href,eg=""+new URL("venus_2-D-8r_pIy.jpg",import.meta.url).href,ng=[{file:"./nasa-photos/sun_1.jpg",nasaId:"GSFC_20171208_Archive_e002057",title:"Great Ball of Fire - Activity from August 1 CME Subsides",center:"GSFC",date:"2017-12-08",credit:"NASA/GSFC"},{file:"./nasa-photos/sun_2.jpg",nasaId:"GSFC_20171208_Archive_e001208",title:"NASA's SDO Shows Images of Significant Solar Flare",center:"GSFC",date:"2017-12-08",credit:"NASA/GSFC"}],ig=[{file:"./nasa-photos/mercury_1.jpg",nasaId:"PIA15162",title:"Mercury Globe: 0°N, 180°E",center:"JPL",date:"2011-12-01",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington"},{file:"./nasa-photos/mercury_2.jpg",nasaId:"PIA11364",title:"Mercury True Color is in the Eye of the Beholder",center:"JPL",date:"2008-10-14",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Arizona State University/Carnegie Institution of    Washington"}],sg=[{file:"./nasa-photos/venus_1.jpg",nasaId:"PIA00104",title:"Venus - Computer Simulated Global View Centered at 180 Degrees East Longitude",center:"JPL",date:"1996-11-12",credit:"NASA/JPL"},{file:"./nasa-photos/venus_2.jpg",nasaId:"PIA00271",title:"Venus - Computer Simulated Global View of the Northern Hemisphere",center:"JPL",date:"1996-07-18",credit:"NASA/JPL"}],rg=[{file:"./nasa-photos/earth_1.jpg",nasaId:"GSFC_20171208_Archive_e001386",title:"Most Amazing High Definition Image of Earth - Blue Marble 2012",center:"GSFC",date:"2017-12-08",credit:"NASA/GSFC"},{file:"./nasa-photos/earth_2.jpg",nasaId:"GSFC_20171208_Archive_e002131",title:"NASA Blue Marble 2007 West",center:"GSFC",date:"2017-12-08",credit:"NASA/GSFC"}],ag=[{file:"./nasa-photos/moon_1.jpg",nasaId:"GSFC_20171208_Archive_e001861",title:"Full Moon",center:"GSFC",date:"2017-12-08",credit:"NASA/GSFC"},{file:"./nasa-photos/moon_2.jpg",nasaId:"GSFC_20171208_Archive_e001857",title:"New Moon",center:"GSFC",date:"2017-12-08",credit:"NASA/GSFC"}],og=[{file:"./nasa-photos/mars_1.jpg",nasaId:"PIA00407",title:"Global Color Views of Mars",center:"JPL",date:"1998-06-08",credit:"NASA/JPL/USGS"},{file:"./nasa-photos/mars_2.jpg",nasaId:"PIA24546",title:"Mastcam-Z Views Santa Cruz on Mars",center:"JPL",date:"2021-05-11",credit:"NASA/JPL-Caltech/ASU/MSSS"}],lg=[{file:"./nasa-photos/jupiter_1.jpg",nasaId:"PIA21775",title:"Jupiter's Great Red Spot in True Color",center:"JPL",date:"2017-07-27",credit:"NASA/JPL"},{file:"./nasa-photos/jupiter_2.jpg",nasaId:"PIA22946",title:"Jupiter Marble",center:"JPL",date:"2019-03-21",credit:"NASA/JPL"}],cg=[{file:"./nasa-photos/saturn_1.jpg",nasaId:"PIA11141",title:"Saturn … Four Years On",center:"JPL",date:"2008-12-30",credit:"NASA/JPL/Space Science Institute"},{file:"./nasa-photos/saturn_2.jpg",nasaId:"PIA08329",title:"In Saturn Shadow",center:"JPL",date:"2006-10-11",credit:"NASA/JPL/Space Science Institute"}],hg=[{file:"./nasa-photos/uranus_1.jpg",nasaId:"PIA18182",title:"Uranus as seen by NASA Voyager 2",center:"JPL",date:"1986-12-18",credit:"NASA/JPL-Caltech"},{file:"./nasa-photos/uranus_2.jpg",nasaId:"PIA00143",title:"Uranus - Final Image",center:"JPL",date:"1996-01-29",credit:"NASA/JPL"}],ug=[{file:"./nasa-photos/neptune_1.jpg",nasaId:"PIA01492",title:"PIA01492",center:"JPL",date:"1998-10-30",credit:"NASA/JPL"},{file:"./nasa-photos/neptune_2.jpg",nasaId:"PIA02245",title:"Neptune Blue-green Atmosphere",center:"JPL",date:"2000-02-16",credit:"NASA/JPL"}],dg={sun:ng,mercury:ig,venus:sg,earth:rg,moon:ag,mars:og,jupiter:lg,saturn:cg,uranus:hg,neptune:ug},fg=Object.assign({"../assets/nasa-photos/earth_1.jpg":Om,"../assets/nasa-photos/earth_2.jpg":Fm,"../assets/nasa-photos/jupiter_1.jpg":Bm,"../assets/nasa-photos/jupiter_2.jpg":km,"../assets/nasa-photos/mars_1.jpg":zm,"../assets/nasa-photos/mars_2.jpg":Hm,"../assets/nasa-photos/mercury_1.jpg":Gm,"../assets/nasa-photos/mercury_2.jpg":Vm,"../assets/nasa-photos/moon_1.jpg":Wm,"../assets/nasa-photos/moon_2.jpg":Xm,"../assets/nasa-photos/neptune_1.jpg":qm,"../assets/nasa-photos/neptune_2.jpg":Ym,"../assets/nasa-photos/saturn_1.jpg":jm,"../assets/nasa-photos/saturn_2.jpg":Zm,"../assets/nasa-photos/sun_1.jpg":Km,"../assets/nasa-photos/sun_2.jpg":$m,"../assets/nasa-photos/uranus_1.jpg":Jm,"../assets/nasa-photos/uranus_2.jpg":Qm,"../assets/nasa-photos/venus_1.jpg":tg,"../assets/nasa-photos/venus_2.jpg":eg});function nn(s){return(dg[s]||[]).map(e=>{const i=`../assets/nasa-photos/${e.file.split("/").pop()}`;return{...e,file:fg[i]||e.file}})}const pg=[{id:"sun",name:"The Sun",subtitle:"G-Type Main-Sequence Star",isStar:!0,accentHex:"#ffae42",radius:.118,orbitRadius:0,orbitSpeed:0,orbitTilt:0,initialAngle:0,axialTiltDeg:7.25,rotationSpeed:.08,texture:"./textures/sun.jpg",atmosphereColor:"#ff7b1a",nasaMission:"NASA Solar Dynamics Observatory (SDO)",nasaSearchQuery:"Solar Dynamics Observatory sun corona",photos:nn("sun"),stats:{diameter:"1,392,700 km",distance:"0 AU (Center)",dayLength:"25.4 Earth days",yearLength:"230M yr (Galactic)",temperature:"5,500 °C surface",moons:"8 Planets",axialTilt:"7.25°",atmosphere:"73% H, 25% He"},fact:"Containing 99.86% of our Solar System’s mass, the Sun fuses ~600 million tons of hydrogen into helium every second, driving space weather across billions of kilometers."},{id:"mercury",name:"Mercury",subtitle:"Terrestrial Planet · Innermost World",accentHex:"#c8bfb5",radius:.02,orbitRadius:.22,orbitSpeed:.42,orbitTilt:.06,initialAngle:.8,axialTiltDeg:.03,rotationSpeed:.09,texture:"./textures/mercury.jpg",atmosphereColor:null,nasaMission:"NASA MESSENGER Spacecraft",nasaSearchQuery:"MESSENGER Mercury planet surface",photos:nn("mercury"),stats:{diameter:"4,879 km",distance:"0.39 AU · 57.9M km",dayLength:"58.6 Earth days",yearLength:"88 Earth days",temperature:"-180° to 430 °C",moons:"0",axialTilt:"0.03°",atmosphere:"Thin Exosphere"},fact:"Despite scorching daytime highs, NASA’s MESSENGER mission discovered water ice locked inside permanently shadowed craters at Mercury’s poles."},{id:"venus",name:"Venus",subtitle:"Terrestrial Planet · Runaway Greenhouse",accentHex:"#e6be7e",radius:.031,orbitRadius:.3,orbitSpeed:.31,orbitTilt:.03,initialAngle:2.4,axialTiltDeg:177.36,rotationSpeed:-.05,texture:"./textures/venus.jpg",atmosphereColor:"#f5c77e",atmosphereIntensity:.55,nasaMission:"NASA Magellan & Mariner 10",nasaSearchQuery:"Venus Magellan planet NASA",photos:nn("venus"),stats:{diameter:"12,104 km",distance:"0.72 AU · 108.2M km",dayLength:"243 Earth days (Retro)",yearLength:"225 Earth days",temperature:"465 °C average",moons:"0",axialTilt:"177.4° (Upside-down)",atmosphere:"96.5% CO₂, H₂SO₄ clouds"},fact:"Venus spins backwards relative to almost every other planet—its axis is flipped nearly 177.4°, so the Sun rises in the west and sets in the east."},{id:"earth",name:"Earth",subtitle:"Terrestrial Ocean World · Pale Blue Dot",accentHex:"#5ab4ff",radius:.036,orbitRadius:.4,orbitSpeed:.24,orbitTilt:0,initialAngle:4.1,axialTiltDeg:23.44,rotationSpeed:.42,texture:"./textures/earth.jpg",cloudsTexture:"./textures/earth_clouds.jpg",nightTexture:"./textures/earth_night.jpg",atmosphereColor:"#4fa8ff",atmosphereIntensity:.72,hasMoon:!0,nasaMission:"NASA Blue Marble & Suomi NPP",nasaSearchQuery:"NASA Blue Marble Earth from space",photos:nn("earth"),stats:{diameter:"12,742 km",distance:"1.00 AU · 149.6M km",dayLength:"23h 56m",yearLength:"365.25 days",temperature:"15 °C mean",moons:"1 (The Moon)",axialTilt:"23.44°",atmosphere:"78% N₂, 21% O₂"},fact:"Earth’s 23.44° axial tilt creates our seasons, while its liquid iron outer core generates a protective magnetosphere shielding life from solar radiation."},{id:"mars",name:"Mars",subtitle:"Terrestrial Planet · The Red Planet",accentHex:"#e0724c",radius:.027,orbitRadius:.5,orbitSpeed:.19,orbitTilt:.025,initialAngle:5.5,axialTiltDeg:25.19,rotationSpeed:.4,texture:"./textures/mars.jpg",atmosphereColor:"#d97a54",atmosphereIntensity:.35,nasaMission:"NASA Perseverance, Curiosity & MRO",nasaSearchQuery:"Mars planet NASA Viking Curiosity",photos:nn("mars"),stats:{diameter:"6,779 km",distance:"1.52 AU · 227.9M km",dayLength:"24h 37m",yearLength:"687 Earth days",temperature:"-65 °C average",moons:"2 (Phobos, Deimos)",axialTilt:"25.19°",atmosphere:"95% CO₂ (Thin)"},fact:"Mars is home to Olympus Mons, a shield volcano nearly three times taller than Mount Everest, and Valles Marineris—a canyon system stretching over 4,000 km."},{id:"jupiter",name:"Jupiter",subtitle:"Gas Giant · King of the Planets",accentHex:"#e0b483",radius:.068,orbitRadius:.72,orbitSpeed:.115,orbitTilt:.018,initialAngle:1.35,axialTiltDeg:3.13,rotationSpeed:.85,texture:"./textures/jupiter.jpg",atmosphereColor:"#deb27f",atmosphereIntensity:.34,hasGalileanMoons:!0,nasaMission:"NASA Juno & Cassini Missions",nasaSearchQuery:"NASA Juno Jupiter Great Red Spot",photos:nn("jupiter"),stats:{diameter:"139,820 km",distance:"5.20 AU · 778.5M km",dayLength:"9h 55m (Fastest)",yearLength:"11.86 Earth years",temperature:"-110 °C cloud tops",moons:"95 known",axialTilt:"3.13°",atmosphere:"90% H₂, 10% He"},fact:"Jupiter spins so rapidly that a full day lasts under 10 hours. Its iconic Great Red Spot is a raging anticyclonic storm larger than Earth, observed for centuries."},{id:"saturn",name:"Saturn",subtitle:"Gas Giant · Jewel of the Solar System",accentHex:"#ebd4a2",radius:.056,orbitRadius:.91,orbitSpeed:.082,orbitTilt:.036,initialAngle:3.45,axialTiltDeg:26.73,rotationSpeed:.74,texture:"./textures/saturn.jpg",ringTexture:"./textures/saturn_ring.png",ringInner:.072,ringOuter:.132,atmosphereColor:"#ecd5a7",atmosphereIntensity:.32,nasaMission:"NASA Cassini-Huygens Mission",nasaSearchQuery:"NASA Cassini Saturn rings",photos:nn("saturn"),stats:{diameter:"116,460 km",distance:"9.58 AU · 1.43B km",dayLength:"10h 33m",yearLength:"29.45 Earth years",temperature:"-140 °C cloud tops",moons:"146 known",axialTilt:"26.73°",atmosphere:"96% H₂, 3% He"},fact:"Saturn’s majestic rings span over 282,000 km across yet average only 10 meters thick—made of billions of dazzling water-ice crystals and rocky debris."},{id:"uranus",name:"Uranus",subtitle:"Ice Giant · The Sideways Planet",accentHex:"#8be0e8",radius:.04,orbitRadius:1.08,orbitSpeed:.058,orbitTilt:.015,initialAngle:5.05,axialTiltDeg:97.77,rotationSpeed:-.52,texture:"./textures/uranus.jpg",ringInner:.052,ringOuter:.068,ringColor:"#9be7ef",atmosphereColor:"#86e2ec",atmosphereIntensity:.5,nasaMission:"NASA Voyager 2 Flyby",nasaSearchQuery:"NASA Voyager 2 Uranus planet",photos:nn("uranus"),stats:{diameter:"50,724 km",distance:"19.2 AU · 2.87B km",dayLength:"17h 14m (Retro)",yearLength:"84 Earth years",temperature:"-195 °C cloud tops",moons:"28 known",axialTilt:"97.77° (Sideways!)",atmosphere:"H₂, He, 2.3% Methane"},fact:"Tilted 97.77° onto its side—grab its horizontal axis pole to inspect!—Uranus essentially rolls around the Sun, causing 42-year polar summers and winters."},{id:"neptune",name:"Neptune",subtitle:"Ice Giant · Supersonic Azure World",accentHex:"#5988ff",radius:.039,orbitRadius:1.23,orbitSpeed:.044,orbitTilt:.028,initialAngle:.25,axialTiltDeg:28.32,rotationSpeed:.56,texture:"./textures/neptune.jpg",atmosphereColor:"#4c7dff",atmosphereIntensity:.56,nasaMission:"NASA Voyager 2 & Hubble",nasaSearchQuery:"NASA Voyager 2 Neptune planet",photos:nn("neptune"),stats:{diameter:"49,244 km",distance:"30.1 AU · 4.50B km",dayLength:"16h 06m",yearLength:"164.8 Earth years",temperature:"-200 °C cloud tops",moons:"16 known",axialTilt:"28.32°",atmosphere:"H₂, He, Methane"},fact:"Neptune generates the fiercest sustained winds in the Solar System—supersonic gusts roaring above 2,100 km/h across deep cobalt methane clouds."}],_i={radius:.0105,orbitRadius:.068,orbitSpeed:1.45,texture:"./textures/moon.jpg",photos:nn("moon")};class mg{constructor(t,e){this.scene=t,this.textureLoader=e,this.root=new ce,this.root.name="SolarSystemRoot",this.defaultPosition=new E(0,1.24,-1.08),this.root.position.copy(this.defaultPosition),this.scene.add(this.root),this.minScale=.28,this.maxScale=3.8,this.targetScale=1,this.currentScale=1,this.orbitsPaused=!1,this.timeScale=1,this.systemHovered=!1,this.systemGrabbed=!1,this.showAllAxes=!1,this.areaLocked=!1,this.lockPulse=0,this.selectedBodyId=null,this.focusedBodyId=null,this.bodies=[],this.bodyMap=new Map,this.moonRecord=null,this.galileanMoons=[],this.ripples=[],this._tmpVecA=new E,this._tmpVecB=new E,this._tmpQuat=new Yn,this._sunWorldPos=new E,this._buildLighting(),this._buildSystemGrabGimbal(),this._buildAllBodies(),this._buildAsteroidBelt()}_buildLighting(){this.sunLight=new zh(16774367,3.6,0,.25),this.sunLight.position.set(0,0,0),this.root.add(this.sunLight),this.ambientLight=new Fh(11061503,2238776,.58),this.scene.add(this.ambientLight)}_buildSystemGrabGimbal(){this.gimbalGroup=new ce,this.gimbalGroup.name="SolarSystemGrabGimbal";const t=1.34,e=[],n=160;for(let l=0;l<=n;l++){const h=l/n*Math.PI*2;e.push(new E(Math.cos(h)*t,0,Math.sin(h)*t))}const i=new Yt().setFromPoints(e);this.gimbalLineMat=new Ce({color:9226751,transparent:!0,opacity:.22,blending:It,depthWrite:!1});const r=new Mr(i,this.gimbalLineMat);this.gimbalGroup.add(r);const a=[];for(let l=0;l<72;l++){const h=l/72*Math.PI*2,u=l%9===0,d=t-(u?.042:.018),p=t+(u?.022:.008);a.push(new E(Math.cos(h)*d,0,Math.sin(h)*d),new E(Math.cos(h)*p,0,Math.sin(h)*p))}const o=new Yt().setFromPoints(a);this.gimbalTickMat=new Ce({color:12771839,transparent:!0,opacity:.28,blending:It,depthWrite:!1}),this.gimbalGroup.add(new Ll(o,this.gimbalTickMat)),this.gimbalDiamonds=[];const c=new Ws(.018,0);this.gimbalDiamondMat=new Xt({color:16765578,transparent:!0,opacity:.55,blending:It,depthWrite:!1});for(let l=0;l<4;l++){const h=l/4*Math.PI*2,u=new Et(c,this.gimbalDiamondMat);u.position.set(Math.cos(h)*t,0,Math.sin(h)*t),u.scale.set(.7,1.35,.7),this.gimbalGroup.add(u),this.gimbalDiamonds.push(u)}this.root.add(this.gimbalGroup)}_loadTexture(t){const e=this.textureLoader.load(t);return e.colorSpace=pe,e.anisotropy=4,e}_buildAllBodies(){pg.forEach((t,e)=>{t.isStar?this._buildSun(t,e):this._buildPlanet(t,e)})}_buildSun(t,e){const n=new ce;n.name="Body_sun",this.root.add(n);const i=this._loadTexture(t.texture),r=new Ve({transparent:!0,uniforms:{uMap:{value:i},uTime:{value:0},uOpacity:{value:0},uPulse:{value:0}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewDir;

        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormalView = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uTime;
        uniform float uOpacity;
        uniform float uPulse;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewDir;

        void main() {
          // Subtle dual-layer convection UV flow
          vec2 uv1 = vec2(fract(vUv.x + uTime * 0.008), vUv.y);
          vec2 uv2 = vec2(fract(vUv.x - uTime * 0.005 + sin(vUv.y * 12.0 + uTime * 0.4) * 0.006), vUv.y);
          vec3 c1 = texture2D(uMap, uv1).rgb;
          vec3 c2 = texture2D(uMap, uv2).rgb;
          vec3 base = mix(c1, c2, 0.35);

          // Hot limb brightening & plasma glow
          float fresnel = pow(1.0 - max(dot(vNormalView, vViewDir), 0.0), 2.4);
          vec3 coronaTint = vec3(1.0, 0.56, 0.14);
          vec3 finalCol = base * (1.28 + uPulse * 0.35) + coronaTint * fresnel * 0.95;

          gl_FragColor = vec4(finalCol, uOpacity);
        }
      `}),a=new Be(t.radius,56,42),o=new Et(a,r);o.userData={bodyId:t.id,kind:"planet"},n.add(o);const c=this._createRadialGlowTexture([[0,"rgba(255, 244, 210, 0.95)"],[.24,"rgba(255, 178, 72, 0.62)"],[.52,"rgba(255, 102, 24, 0.24)"],[.82,"rgba(220, 62, 12, 0.06)"],[1,"rgba(0, 0, 0, 0.0)"]]),l=new Hs({map:c,transparent:!0,opacity:0,blending:It,depthWrite:!1}),h=new va(l);h.scale.setScalar(t.radius*4.5),n.add(h);const u=new Hs({map:c,color:16751164,transparent:!0,opacity:0,blending:It,depthWrite:!1}),d=new va(u);d.scale.setScalar(t.radius*7.2),n.add(d);const p=new Xt({color:16768675,transparent:!0,opacity:0,side:qt,blending:It,depthWrite:!1}),g=new Et(new Ue(t.radius*1.32,t.radius*1.42,48),p);n.add(g);const _={index:e,id:t.id,data:t,isStar:!0,unit:n,tiltGroup:n,spinGroup:o,mesh:o,sunMat:r,coronaSprite:h,coronaMat:l,outerCorona:d,outerCoronaMat:u,selectionRing:g,selRingMat:p,axisAssembly:null,state:"orbiting",hoverLevel:0,axisHoverLevel:0,pokePulse:0,targetPlanetScale:1,currentPlanetScale:1,orbitAngle:0};this.bodies.push(_),this.bodyMap.set(t.id,_)}_buildPlanet(t,e){const n=t.orbitTilt||0,i=[],r=128;for(let $=0;$<r;$++){const G=$/r*Math.PI*2,nt=Math.cos(G)*t.orbitRadius,ct=Math.sin(G)*t.orbitRadius,xt=Math.sin(G)*t.orbitRadius*Math.sin(n);i.push(new E(nt,xt,ct))}const a=new Yt().setFromPoints(i),o=new Ce({color:new _t(t.accentHex).lerp(new _t("#ffffff"),.35),transparent:!0,opacity:0,blending:It,depthWrite:!1}),c=new Mr(a,o);this.root.add(c);const l=new ce;l.name=`Body_${t.id}`,this.root.add(l);const h=new ce;h.rotation.z=mt.degToRad(t.axialTiltDeg),l.add(h);const u=new ce;h.add(u);const d=this._loadTexture(t.texture),p=new mi({map:d,roughness:t.id==="earth"?.62:.82,metalness:.04,transparent:!0,opacity:0});if(t.nightTexture){const $=this._loadTexture(t.nightTexture);p.emissiveMap=$,p.emissive=new _t(16764040),p.emissiveIntensity=.28}const g=new Be(t.radius,48,36),_=new Et(g,p);_.userData={bodyId:t.id,kind:"planet"},u.add(_);let m=null,f=null;if(t.cloudsTexture){const $=this._loadTexture(t.cloudsTexture);f=new mi({map:$,alphaMap:$,transparent:!0,opacity:0,depthWrite:!1,roughness:.9}),m=new Et(new Be(t.radius*1.018,40,28),f),u.add(m)}let b=null,T=null;t.atmosphereColor&&(T=new Ve({transparent:!0,depthWrite:!1,blending:It,side:xn,uniforms:{uColor:{value:new _t(t.atmosphereColor)},uSunWorldPos:{value:new E},uOpacity:{value:0},uIntensity:{value:t.atmosphereIntensity||.45}},vertexShader:`
          varying vec3 vWorldNormal;
          varying vec3 vWorldPos;
          varying vec3 vNormalView;
          varying vec3 vViewDir;

          void main() {
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vWorldPos = worldPos.xyz;
            vWorldNormal = normalize(mat3(modelMatrix) * normal);
            vec4 mvPos = viewMatrix * worldPos;
            vNormalView = normalize(normalMatrix * normal);
            vViewDir = normalize(-mvPos.xyz);
            gl_Position = projectionMatrix * mvPos;
          }
        `,fragmentShader:`
          uniform vec3 uColor;
          uniform vec3 uSunWorldPos;
          uniform float uOpacity;
          uniform float uIntensity;
          varying vec3 vWorldNormal;
          varying vec3 vWorldPos;
          varying vec3 vNormalView;
          varying vec3 vViewDir;

          void main() {
            float rim = pow(1.0 - max(dot(vNormalView, vViewDir), 0.0), 3.0);
            vec3 toSun = normalize(uSunWorldPos - vWorldPos);
            float sunFactor = smoothstep(-0.35, 0.7, dot(vWorldNormal, toSun));
            float alpha = rim * (0.28 + 0.72 * sunFactor) * uIntensity * uOpacity;
            gl_FragColor = vec4(uColor * 1.25, alpha);
          }
        `}),b=new Et(new Be(t.radius*1.068,40,28),T),h.add(b));let v=null,R=null;if(t.ringInner&&t.ringOuter){const $=this._createRadialRingGeometry(t.ringInner,t.ringOuter,96);if(t.ringTexture){const G=this._loadTexture(t.ringTexture);R=new mi({map:G,transparent:!0,opacity:0,side:qt,roughness:.78,metalness:.05,depthWrite:!1})}else R=new Xt({color:t.ringColor||10217455,transparent:!0,opacity:0,side:qt,blending:It,depthWrite:!1});v=new Et($,R),v.rotation.x=Math.PI/2,h.add(v)}const w=this._buildGrabbableAxis(t);h.add(w.group),t.hasMoon&&this._buildEarthMoon(l),t.hasGalileanMoons&&this._buildGalileanMoons(l,t.radius);const P=[];for(let $=0;$<=24;$++)P.push(new E);const C=new Yt().setFromPoints(P),M=new Ce({color:new _t(t.accentHex),transparent:!0,opacity:0,blending:It,depthWrite:!1}),x=new He(C,M);x.frustumCulled=!1,this.root.add(x);const I=new Ue(t.radius*.45,t.radius*.65,28),F=new Xt({color:new _t(t.accentHex),transparent:!0,opacity:0,side:qt,blending:It,depthWrite:!1}),O=new Et(I,F);O.rotation.x=-Math.PI/2,this.root.add(O);const H=new Xt({color:new _t(t.accentHex).lerp(new _t("#ffe5b0"),.45),transparent:!0,opacity:0,side:qt,blending:It,depthWrite:!1}),Z=new Et(new Ue(t.radius*1.38,t.radius*1.5,48),H);l.add(Z);const V={index:e,id:t.id,data:t,isStar:!1,unit:l,tiltGroup:h,spinGroup:u,mesh:_,planetMat:p,cloudsMesh:m,cloudsMat:f,atmoMesh:b,atmoMat:T,ringMesh:v,ringMat:R,orbitLine:c,orbitMat:o,axisAssembly:w,tetherLine:x,tetherMat:M,slotMarker:O,slotMarkerMat:F,selectionRing:Z,selRingMat:H,orbitAngle:t.initialAngle,orbitTiltRad:n,orbitSlotPos:new E,stuckLocalPos:new E,state:"orbiting",hoverLevel:0,axisHoverLevel:0,pokePulse:0,targetPlanetScale:1,currentPlanetScale:1,throwVelocityLocal:new E,throwTimer:0,returnProgress:0,homeQuat:new Yn,baseFade:0};this._computeOrbitSlot(V,V.orbitSlotPos),l.position.copy(V.orbitSlotPos),O.position.copy(V.orbitSlotPos),this.bodies.push(V),this.bodyMap.set(t.id,V)}_buildGrabbableAxis(t){const e=new ce;e.name=`Axis_${t.id}`;const n=Math.max(t.radius*1.72,.056),i=new _t(t.accentHex).lerp(new _t("#d8f0ff"),.45),r=new Na(.0014,.0014,n*2,10),a=new Xt({color:i,transparent:!0,opacity:.28,blending:It,depthWrite:!1}),o=new Et(r,a);e.add(o);const c=new Ws(.0085,0),l=new js(.0145,.0016,10,28),h=new Be(.036,12,10),u=new Xt({color:16769192,transparent:!0,opacity:.42,blending:It,depthWrite:!1}),d=new Xt({color:i,transparent:!0,opacity:.34,blending:It,depthWrite:!1}),p=new Xt({visible:!1}),g=[];for(const _ of[1,-1]){const m=new ce;m.position.set(0,_*n,0);const f=new Et(c,u);f.scale.set(.85,1.35,.85),m.add(f);const b=new Et(l,d);b.rotation.x=Math.PI/2,m.add(b);const T=new Et(h,p);T.userData={bodyId:t.id,kind:"axis",pole:_>0?"north":"south"},m.add(T),e.add(m),g.push({pole:m,tip:f,halo:b,hitMesh:T,sign:_})}return{group:e,halfLen:n,rod:o,rodMat:a,tipMat:u,haloMat:d,handles:g}}_buildEarthMoon(t){const e=new ce;t.add(e);const n=this._loadTexture(_i.texture),i=new mi({map:n,roughness:.92,metalness:.02,transparent:!0,opacity:0}),r=new Et(new Be(_i.radius,28,22),i);r.position.set(_i.orbitRadius,.008,0),r.userData={bodyId:"moon",kind:"moon"},e.add(r);const a=[];for(let l=0;l<=48;l++){const h=l/48*Math.PI*2;a.push(new E(Math.cos(h)*_i.orbitRadius,.008,Math.sin(h)*_i.orbitRadius))}const o=new Ce({color:11188428,transparent:!0,opacity:0,blending:It,depthWrite:!1}),c=new Mr(new Yt().setFromPoints(a),o);t.add(c),this.moonRecord={orbitGroup:e,mesh:r,mat:i,orbitRing:c,lineMat:o,angle:.6}}_buildGalileanMoons(t,e){const n=[{name:"Io",r:.0048,dist:e*1.48,speed:1.9,color:15127427,angle:.3},{name:"Europa",r:.0042,dist:e*1.78,speed:1.35,color:14476526,angle:2.1},{name:"Ganymede",r:.0062,dist:e*2.12,speed:.92,color:12761256,angle:4},{name:"Callisto",r:.0055,dist:e*2.48,speed:.62,color:10063490,angle:5.2}];for(const i of n){const r=new mi({color:i.color,roughness:.85,transparent:!0,opacity:0}),a=new Et(new Be(i.r,16,12),r);t.add(a),this.galileanMoons.push({mesh:a,mat:r,...i})}}_buildAsteroidBelt(){const e=new Oa(.0036,0);this.asteroidMat=new mi({color:12167832,roughness:.92,metalness:.08,transparent:!0,opacity:0}),this.asteroidMesh=new Il(e,this.asteroidMat,820),this.asteroidMesh.instanceMatrix.setUsage(Bs);const n=new ve,i=new _t;for(let r=0;r<820;r++){const a=Math.random()*Math.PI*2,o=.565+Math.random()*.085,c=(Math.random()-.5)*.036;n.position.set(Math.cos(a)*o,c,Math.sin(a)*o),n.rotation.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28);const l=.5+Math.random()*1.4,h=.4+Math.random()*1.1,u=.5+Math.random()*1.3;n.scale.set(l,h,u),n.updateMatrix(),this.asteroidMesh.setMatrixAt(r,n.matrix);const d=.65+Math.random()*.4;i.setRGB(.76*d,.7*d,.63*d),this.asteroidMesh.setColorAt(r,i)}this.asteroidMesh.instanceMatrix.needsUpdate=!0,this.asteroidMesh.instanceColor&&(this.asteroidMesh.instanceColor.needsUpdate=!0),this.asteroidGroup=new ce,this.asteroidGroup.add(this.asteroidMesh),this.root.add(this.asteroidGroup)}_createRadialRingGeometry(t,e,n=96){const i=new Ue(t,e,n,1),r=i.attributes.position,a=i.attributes.uv;for(let o=0;o<r.count;o++){const c=r.getX(o),l=r.getY(o),h=Math.sqrt(c*c+l*l),u=mt.clamp((h-t)/(e-t),0,1);a.setXY(o,u,.5)}return a.needsUpdate=!0,i}_createRadialGlowTexture(t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d"),r=i.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);for(const[o,c]of t)r.addColorStop(o,c);i.fillStyle=r,i.fillRect(0,0,256,256);const a=new Ri(n);return a.colorSpace=pe,a}_computeOrbitSlot(t,e){const n=t.orbitAngle,i=t.data.orbitRadius;return e.set(Math.cos(n)*i,Math.sin(n)*i*Math.sin(t.orbitTiltRad),Math.sin(n)*i),e}getBodyById(t){return this.bodyMap.get(t)||null}triggerPokeEffect(t){const e=this.bodyMap.get(t);if(!e)return;e.pokePulse=1;const n=e.data.radius,i=new Ue(n*1.15,n*1.32,48),r=new Xt({color:new _t(e.data.accentHex),transparent:!0,opacity:.9,side:qt,blending:It,depthWrite:!1}),a=new Et(i,r);e.unit.add(a),this.ripples.push({mesh:a,mat:r,parent:e.unit,age:0,duration:.72})}grabPlanet(t){const e=this.bodyMap.get(t);return!e||e.isStar?null:(e.state="grabbed",e.throwTimer=0,e.throwVelocityLocal.set(0,0,0),e.returnProgress=0,e)}updateGrabbedPlanetWorld(t,e){const n=this.bodyMap.get(t);if(!n||n.state!=="grabbed")return;const i=this._tmpVecA.copy(e);this.root.worldToLocal(i),n.unit.position.lerp(i,.42)}releasePlanet(t){const e=this.bodyMap.get(t);!e||e.state!=="grabbed"||(e.state="returning",e.returnProgress=0)}getPlanetVisualRadiusWorld(t){if(!t)return .08;const e=t.data,n=e.radius*1.28,i=e.ringOuter?e.ringOuter*1.18:0,r=e.hasMoon?.082:0,a=t.axisAssembly?t.axisAssembly.halfLen*.72:0;return Math.max(n,i,r,a)*this.currentScale*(t.effectiveScale||t.currentPlanetScale||1)}throwPlanet(t,e,n=null){const i=this.bodyMap.get(t);if(!i||i.isStar)return null;for(const w of this.bodies)w!==i&&(w.state==="stuck"||w.state==="thrown")&&(w.state="returning");i.state="thrown",i.throwTimer=0,i.throwDuration=.56,i.throwStartLocal=i.unit.position.clone(),i.pokePulse=1,this.selectedBodyId=i.id,this.focusedBodyId=i.id;const r=.068/Math.max(.45,this.currentScale),a=mt.clamp(r/i.data.radius,1,2.5);i.stuckInspectScale=Math.max(i.targetPlanetScale||1,a),i.effectiveScale=i.stuckInspectScale;const o=this._tmpQuat.copy(this.root.quaternion).invert(),c=e.clone().applyQuaternion(o).divideScalar(Math.max(.2,this.currentScale));c.clampLength(.55,2.8),i.throwVelocityLocal.copy(c);const l=new E;i.mesh.getWorldPosition(l);const h=e.length(),u=h>.001?e.clone().divideScalar(h):new E(0,0,-1),d=mt.clamp(h*.72,.78,1.85);let p=l.clone().addScaledVector(u,d),g=new E(1,0,0),_=1.85;if(n){const w=new E,P=new E;n.getWorldPosition(w),n.getWorldDirection(P),p.clone().sub(w).dot(P)<.35&&p.copy(w).addScaledVector(P,1.75);const M=p.clone().sub(w),x=M.length();x>.001&&(_=mt.clamp(x,1.52,2.05),p.copy(w).addScaledVector(M.divideScalar(x),_));const I=this.root.position.y+.38*Math.max(.85,Math.min(1.4,this.currentScale));p.y=mt.clamp(Math.max(p.y,I),I,I+.36);const F=p.clone().sub(w).normalize();g.crossVectors(F,new E(0,1,0)),g.lengthSq()<1e-4?g.set(1,0,0):g.normalize()}const m=this.getPlanetVisualRadiusWorld(i),b=.47*mt.clamp(_*.56,.96,1.56),T=mt.clamp(b*.62+m*.62+.08,.36,.8),v=p.clone().addScaledVector(g,-T),R=v.clone();return this.root.worldToLocal(R),i.stuckLocalPos.copy(R),i.throwArcHeight=mt.clamp(i.throwStartLocal.distanceTo(R)*.14,.05,.22),this.triggerPokeEffect(t),v}returnStuckPlanet(t=null){for(const e of this.bodies)t&&e.id!==t||(e.state==="stuck"||e.state==="thrown")&&(e.state="returning");(!t||this.focusedBodyId===t)&&(this.focusedBodyId=null)}hasStuckPlanet(){return this.bodies.some(t=>t.state==="stuck"||t.state==="thrown")}selectBody(t){const e=t&&this.bodyMap.get(t)||null;return this.selectedBodyId=e?e.id:null,e}getSelectedBody(){return this.selectedBodyId&&this.bodyMap.get(this.selectedBodyId)||null}setFocusedBody(t){this.focusedBodyId=t&&this.bodyMap.has(t)?t:null}setPlanetScale(t,e){const n=this.bodyMap.get(t);return n?(n.targetPlanetScale=mt.clamp(e,.55,3.2),n.targetPlanetScale):null}adjustSelectedPlanetScale(t){if(!this.orbitsPaused)return null;const e=this.getSelectedBody();return e?(e.targetPlanetScale=mt.clamp(e.targetPlanetScale+t,.55,3.2),{record:e,scale:e.targetPlanetScale}):null}resetAllPlanetSizes(){for(const t of this.bodies)t.targetPlanetScale=1}setAreaLocked(t){const e=!!t;return this.areaLocked!==e&&(this.areaLocked=e,this.lockPulse=1),this.areaLocked}toggleAreaLock(){return this.areaLocked=!this.areaLocked,this.lockPulse=1,this.areaLocked}pulseLockedFeedback(){this.lockPulse=1}getAxisHandleWorldPositions(t,e,n){return t.axisAssembly?(t.axisAssembly.handles[0].pole.getWorldPosition(e),t.axisAssembly.handles[1].pole.getWorldPosition(n),!0):!1}findNearestAxisHandle(t,e=.095){let n=null,i=e;const r=new E,a=new E;for(const o of this.bodies){if(o.isStar||!o.axisAssembly)continue;this.getAxisHandleWorldPositions(o,r,a);const c=t.distanceTo(r),l=t.distanceTo(a),h=Math.min(c,l);h<i&&(i=h,n={record:o,pole:c<=l?"north":"south",poleWorldPos:c<=l?r.clone():a.clone(),distance:h})}return n}findNearestBodyTouch(t,e=.032){let n=null,i=1/0;const r=new E;for(const a of this.bodies){a.mesh.getWorldPosition(r);const o=a.data.radius*this.currentScale*(a.currentPlanetScale||1),c=t.distanceTo(r);if(c<=o+e){const l=c-o;l<i&&(i=l,n={record:a,distance:c,worldCenter:r.clone(),worldRadius:o})}}return n}setTargetScale(t){return this.targetScale=mt.clamp(t,this.minScale,this.maxScale),this.targetScale}getNormalizedScale(){return(this.currentScale-this.minScale)/(this.maxScale-this.minScale)}togglePause(){return this.orbitsPaused=!this.orbitsPaused,this.orbitsPaused}resetTransform(t=!1){this.targetScale=1,this.root.position.copy(t?this.defaultPosition:new E(0,1.24,-1.08)),this.root.rotation.set(0,0,0),this.areaLocked=!1,this.focusedBodyId=null,this.resetAllPlanetSizes();for(const e of this.bodies)(e.state==="grabbed"||e.state==="thrown"||e.state==="stuck")&&(e.state="returning")}getInteractiveMeshes(){const t=[];for(const e of this.bodies)if(t.push(e.mesh),e.axisAssembly)for(const n of e.axisAssembly.handles)t.push(n.hitMesh);return t}update(t,e,n,i){this.currentScale=mt.lerp(this.currentScale,this.targetScale,Math.min(1,t*10)),this.root.scale.setScalar(this.currentScale),this.lockPulse=Math.max(0,this.lockPulse-t*1.8),this.bodies[0].mesh.getWorldPosition(this._sunWorldPos);const r=i?i.getWorldPosition(this._tmpVecB):null;this.sunLight.intensity=3.6*n.sun;const a=this.areaLocked?16037984:9226751;this.gimbalLineMat.color.setHex(a),this.gimbalTickMat.color.setHex(this.areaLocked?16769187:12771839),this.gimbalDiamondMat.color.setHex(this.areaLocked?16762478:9226751);const o=this.systemGrabbed?.85:this.areaLocked?.45+this.lockPulse*.52:this.systemHovered?.56:.24+this.lockPulse*.4;this.gimbalLineMat.opacity=o*n.orbits,this.gimbalTickMat.opacity=(o+.08)*n.orbits,this.gimbalDiamondMat.opacity=(this.areaLocked?.86:this.systemGrabbed?.95:.44)*n.orbits;for(const l of this.gimbalDiamonds)l.rotation.y=this.areaLocked?0:e*.9;this.asteroidMat.opacity=.82*n.asteroids,this.orbitsPaused||(this.asteroidGroup.rotation.y+=t*.028*this.timeScale);const c=this.bodies.length-1;for(const l of this.bodies){l.pokePulse=Math.max(0,l.pokePulse-t*1.9);const h=l.state==="stuck"||l.state==="thrown"?Math.max(l.targetPlanetScale||1,l.stuckInspectScale||1):l.targetPlanetScale||1;l.currentPlanetScale=mt.lerp(l.currentPlanetScale,h,Math.min(1,t*8.5)),l.effectiveScale=l.currentPlanetScale,l.unit.scale.setScalar(l.currentPlanetScale);const u=this.selectedBodyId===l.id;if(l.selectionRing&&l.selRingMat){const _=l.state==="stuck"?.88:u&&this.orbitsPaused?.78:u?.42:0;if(l.selRingMat.opacity=mt.lerp(l.selRingMat.opacity,_*n.master,Math.min(1,t*8)),l.selRingMat.opacity>.01&&r){l.selectionRing.lookAt(r);const m=1+.05*Math.sin(e*2.8);l.selectionRing.scale.setScalar(m)}}if(l.isStar){const _=n.sun;l.sunMat.uniforms.uTime.value=e,l.sunMat.uniforms.uOpacity.value=_,l.sunMat.uniforms.uPulse.value=l.pokePulse,l.coronaMat.opacity=.82*_*(.94+.06*Math.sin(e*2.1)),l.outerCoronaMat.opacity=.36*_*(.9+.1*Math.cos(e*1.4)),l.mesh.rotation.y+=t*l.data.rotationSpeed,l.unit.visible=_>.005;continue}const d=n.planetAt(l.index-1,c);if(l.baseFade=d,l.unit.visible=d>.005,!this.orbitsPaused&&l.state!=="grabbed"&&l.state!=="thrown"&&l.state!=="stuck"&&(l.orbitAngle+=t*l.data.orbitSpeed*this.timeScale),this._computeOrbitSlot(l,l.orbitSlotPos),l.slotMarker.position.copy(l.orbitSlotPos),l.state==="orbiting")l.unit.position.copy(l.orbitSlotPos),l.unit.quaternion.slerp(l.homeQuat,Math.min(1,t*6)),l.tetherMat.opacity=mt.lerp(l.tetherMat.opacity,0,Math.min(1,t*8)),l.slotMarkerMat.opacity=mt.lerp(l.slotMarkerMat.opacity,0,Math.min(1,t*8));else if(l.state==="grabbed")this._updateTetherCurve(l),l.tetherMat.opacity=mt.lerp(l.tetherMat.opacity,.72*d,Math.min(1,t*10)),l.slotMarkerMat.opacity=mt.lerp(l.slotMarkerMat.opacity,.75*d,Math.min(1,t*10)),l.slotMarker.rotation.z=e*1.5;else if(l.state==="thrown"){l.throwTimer+=t;const _=l.throwDuration||.56,m=mt.clamp(l.throwTimer/_,0,1),f=1-Math.pow(1-m,3),b=l.throwStartLocal||l.unit.position;l.unit.position.lerpVectors(b,l.stuckLocalPos,f),l.unit.position.y+=Math.sin(m*Math.PI)*(l.throwArcHeight||.12),this._updateTetherCurve(l),l.tetherMat.opacity=mt.lerp(l.tetherMat.opacity,.8*d,Math.min(1,t*12)),l.slotMarkerMat.opacity=mt.lerp(l.slotMarkerMat.opacity,.68*d,Math.min(1,t*12)),m>=1&&(l.unit.position.copy(l.stuckLocalPos),l.state="stuck")}else if(l.state==="stuck")l.unit.position.set(l.stuckLocalPos.x,l.stuckLocalPos.y+Math.sin(e*1.6)*.008,l.stuckLocalPos.z),this._updateTetherCurve(l),l.tetherMat.opacity=mt.lerp(l.tetherMat.opacity,.42*d,Math.min(1,t*6)),l.slotMarkerMat.opacity=mt.lerp(l.slotMarkerMat.opacity,.45*d,Math.min(1,t*6));else if(l.state==="returning"){l.unit.position.lerp(l.orbitSlotPos,Math.min(1,t*4.5)),l.unit.quaternion.slerp(l.homeQuat,Math.min(1,t*4.5)),this._updateTetherCurve(l);const _=l.unit.position.distanceTo(l.orbitSlotPos),m=mt.clamp(_/.18,0,1)*.6*d;l.tetherMat.opacity=m,l.slotMarkerMat.opacity=m,_<.004&&l.unit.quaternion.angleTo(l.homeQuat)<.02&&(l.unit.position.copy(l.orbitSlotPos),l.unit.quaternion.copy(l.homeQuat),l.state="orbiting")}l.spinGroup.rotation.y+=t*l.data.rotationSpeed,l.planetMat.opacity=d,l.cloudsMat&&(l.cloudsMat.opacity=.62*d,l.cloudsMesh.rotation.y+=t*.08),l.atmoMat&&(l.atmoMat.uniforms.uSunWorldPos.value.copy(this._sunWorldPos),l.atmoMat.uniforms.uOpacity.value=d*(1+l.pokePulse*.65)),l.ringMat&&(l.ringMat.opacity=(l.data.ringTexture?.92:.42)*d);const p=Math.max(l.hoverLevel,l.axisHoverLevel,l.state==="grabbed"||l.state==="stuck"?1:0);if(l.orbitMat.opacity=(.18+p*.55)*n.orbits,l.axisAssembly){const _=Math.max(l.axisHoverLevel,l.state==="grabbed"||l.state==="stuck"?1:0,this.showAllAxes?.65:0);l.axisAssembly.rodMat.opacity=(.24+_*.68)*d,l.axisAssembly.tipMat.opacity=(.38+_*.6)*d,l.axisAssembly.haloMat.opacity=(.28+_*.68)*d;const m=1+_*.42+(l.state==="grabbed"?.18*Math.sin(e*8):0);for(const f of l.axisAssembly.handles)f.halo.scale.setScalar(m),f.tip.rotation.y=e*(1.2+_*2.4)}const g=1+l.pokePulse*.14;l.mesh.scale.setScalar(g),l.hoverLevel=mt.lerp(l.hoverLevel,0,Math.min(1,t*8)),l.axisHoverLevel=mt.lerp(l.axisHoverLevel,0,Math.min(1,t*8))}if(this.moonRecord){const l=this.bodyMap.get("earth"),h=l?l.baseFade:1;this.orbitsPaused||(this.moonRecord.angle+=t*_i.orbitSpeed*this.timeScale),this.moonRecord.orbitGroup.rotation.y=this.moonRecord.angle,this.moonRecord.mesh.rotation.y=-this.moonRecord.angle,this.moonRecord.mat.opacity=h,this.moonRecord.lineMat.opacity=.22*h}if(this.galileanMoons.length){const l=this.bodyMap.get("jupiter"),h=l?l.baseFade:1;for(const u of this.galileanMoons)this.orbitsPaused||(u.angle+=t*u.speed*this.timeScale),u.mesh.position.set(Math.cos(u.angle)*u.dist,Math.sin(u.angle*2)*.004,Math.sin(u.angle)*u.dist),u.mat.opacity=h}for(let l=this.ripples.length-1;l>=0;l--){const h=this.ripples[l];h.age+=t;const u=h.age/h.duration;if(u>=1){h.parent.remove(h.mesh),h.mesh.geometry.dispose(),h.mat.dispose(),this.ripples.splice(l,1);continue}const d=1-Math.pow(1-u,3);h.mesh.scale.setScalar(1+d*1.9),h.mat.opacity=(1-u)*.85,r&&h.mesh.lookAt(r)}}_updateTetherCurve(t){const e=t.orbitSlotPos,n=t.unit.position,i=this._tmpVecA.copy(e).lerp(n,.5);i.y+=Math.min(.18,e.distanceTo(n)*.35);const r=t.tetherLine.geometry.attributes.position,a=r.count-1;for(let o=0;o<=a;o++){const c=o/a,l=1-c,h=l*l*e.x+2*l*c*i.x+c*c*n.x,u=l*l*e.y+2*l*c*i.y+c*c*n.y,d=l*l*e.z+2*l*c*i.z+c*c*n.z;r.setXYZ(o,h,u,d)}r.needsUpdate=!0}}const rl={sun:{earthDiameters:109.2,gravity:"274 m/s² (27.9 g)",escapeVel:"617.7 km/s",composition:[{label:"Hydrogen",pct:73,color:"#ffae42"},{label:"Helium",pct:25,color:"#ffd98a"},{label:"Heavy Elements",pct:2,color:"#8cc9ff"}],milestone:"NASA Parker Solar Probe became the first spacecraft to fly through the Sun’s corona in 2021, sampling solar wind directly."},mercury:{earthDiameters:.38,gravity:"3.7 m/s² (0.38 g)",escapeVel:"4.25 km/s",composition:[{label:"Metallic Core",pct:85,color:"#c8bfb5"},{label:"Silicate Mantle",pct:15,color:"#8c8378"}],milestone:"NASA’s MESSENGER orbited Mercury for 4 years (2011–2015), mapping 100% of its cratered surface and confirming polar ice."},venus:{earthDiameters:.95,gravity:"8.87 m/s² (0.90 g)",escapeVel:"10.36 km/s",composition:[{label:"Carbon Dioxide",pct:96.5,color:"#e6be7e"},{label:"Nitrogen & Clouds",pct:3.5,color:"#c79b5c"}],milestone:"NASA’s Magellan radar-mapped 98% of Venus through its thick sulfuric acid clouds, revealing vast volcanic plains."},earth:{earthDiameters:1,gravity:"9.81 m/s² (1.00 g)",escapeVel:"11.19 km/s",composition:[{label:"Nitrogen",pct:78,color:"#5ab4ff"},{label:"Oxygen",pct:21,color:"#86e2ec"},{label:"Argon / CO₂",pct:1,color:"#f4b860"}],milestone:"NASA’s Earth Observing System monitors oceans, climate, clouds, and ice sheets continuously from polar and geostationary orbit."},mars:{earthDiameters:.53,gravity:"3.72 m/s² (0.38 g)",escapeVel:"5.03 km/s",composition:[{label:"Carbon Dioxide",pct:95.3,color:"#e0724c"},{label:"Nitrogen",pct:2.7,color:"#c48d72"},{label:"Argon / O₂",pct:2,color:"#9ab0c9"}],milestone:"NASA’s Perseverance rover & Ingenuity helicopter achieved the first powered, controlled flight on another planet in Jezero Crater."},jupiter:{earthDiameters:10.97,gravity:"24.79 m/s² (2.53 g)",escapeVel:"59.5 km/s",composition:[{label:"Hydrogen",pct:89.8,color:"#e0b483"},{label:"Helium",pct:10.2,color:"#b88c62"}],milestone:"NASA’s Juno spacecraft dives beneath Jupiter’s intense radiation belts, revealing polar cyclone octagons and deep ammonia clouds."},saturn:{earthDiameters:9.14,gravity:"10.44 m/s² (1.07 g)",escapeVel:"35.5 km/s",composition:[{label:"Hydrogen",pct:96.3,color:"#ebd4a2"},{label:"Helium",pct:3.7,color:"#c2ab7a"}],milestone:"NASA’s Cassini orbited Saturn for 13 years, discovering water-ice geysers erupting from Enceladus and methane lakes on Titan."},uranus:{earthDiameters:3.98,gravity:"8.69 m/s² (0.89 g)",escapeVel:"21.3 km/s",composition:[{label:"Hydrogen",pct:82.5,color:"#8be0e8"},{label:"Helium",pct:15.2,color:"#6cb7c9"},{label:"Methane",pct:2.3,color:"#4d87cf"}],milestone:"NASA’s Voyager 2 flew within 81,500 km of Uranus in 1986, uncovering 10 new moons, two faint rings, and an off-center magnetic field."},neptune:{earthDiameters:3.86,gravity:"11.15 m/s² (1.14 g)",escapeVel:"23.5 km/s",composition:[{label:"Hydrogen",pct:80,color:"#5988ff"},{label:"Helium",pct:19,color:"#7fa8ff"},{label:"Methane",pct:1,color:"#8be0e8"}],milestone:"Discovered through mathematics before being seen by telescope, Neptune was explored close-up by NASA’s Voyager 2 in August 1989."}};class gg{constructor(t,e,n={}){this.scene=t,this.textureLoader=e,this.callbacks=n,this.group=new ce,this.group.name="HologramInfoPanel",this.group.visible=!1,this.scene.add(this.group),this.width=.94,this.height=.6,this.curveRadius=2.05,this.canvas=document.createElement("canvas"),this.canvas.width=1880,this.canvas.height=1200,this.ctx=this.canvas.getContext("2d"),this.texture=new Ri(this.canvas),this.texture.colorSpace=pe,this.texture.anisotropy=8,this.texture.minFilter=rn,this.texture.magFilter=ze,this._buildCurvedGlassLayers(),this._buildMiniaturePlanetBadge(),this._buildAmbientParticles(),this._buildButtons(),this._buildTether(),this.activeRecord=null,this.activeTab="overview",this.openedByThrow=!1,this.photoIndex=0,this.loadedImages=new Map,this.miniTextures=new Map,this.isOpen=!1,this.fade=0,this.openBurst=0,this.pinnedWorldAnchor=null,this.targetPos=new E(0,1.42,-.76),this.initializedPos=!1,this._tmpCamPos=new E,this._tmpPlanetPos=new E,this._tmpDir=new E,this._tmpUp=new E(0,1,0)}preloadPhotos(t){if(Array.isArray(t))for(const e of t){const n=e?.data?.photos?.[0];if(!n?.file||this.loadedImages.has(n.file))continue;const i=new Image;i.onload=()=>{this.loadedImages.set(n.file,i),this.isOpen&&this.activeRecord?.data?.photos?.[this.photoIndex]?.file===n.file&&this._redrawCanvas(i,n)},i.src=n.file}}_curveZ(t){const e=this.curveRadius;return e-Math.sqrt(Math.max(.01,e*e-t*t))}_createCurvedPlaneGeometry(t,e,n=28){const i=new ln(t,e,n,1),r=i.attributes.position;for(let a=0;a<r.count;a++){const o=r.getX(a);r.setZ(a,this._curveZ(o))}return r.needsUpdate=!0,i.computeVertexNormals(),i}_buildCurvedGlassLayers(){const t=this._createCurvedPlaneGeometry(this.width+.036,this.height+.036,24);this.backGlowMat=new Xt({color:8177407,transparent:!0,opacity:0,blending:It,side:qt,depthWrite:!1}),this.backGlowMesh=new Et(t,this.backGlowMat),this.backGlowMesh.position.z=-.012,this.backGlowMesh.renderOrder=22,this.group.add(this.backGlowMesh);const e=this._createCurvedPlaneGeometry(this.width,this.height,28);this.panelMat=new Xt({map:this.texture,transparent:!0,opacity:0,side:qt,depthWrite:!1}),this.panelMesh=new Et(e,this.panelMat),this.panelMesh.renderOrder=25,this.panelMesh.userData={kind:"panelBody"},this.group.add(this.panelMesh);const n=(l,h)=>{const u=[];for(let d=0;d<=28;d++){const p=-this.width/2+d/28*this.width;u.push(new E(p,l,this._curveZ(p)+h))}return new Yt().setFromPoints(u)};this.frameMat=new Ce({color:9226751,transparent:!0,opacity:0,blending:It,depthWrite:!1}),this.topRim=new He(n(this.height/2,.004),this.frameMat),this.botRim=new He(n(-this.height/2,.004),this.frameMat),this.topRim.renderOrder=26,this.botRim.renderOrder=26,this.group.add(this.topRim,this.botRim),this.bracketMat=new Ce({color:16769187,transparent:!0,opacity:0,blending:It,depthWrite:!1});const i=.036,r=this.width/2+.008,a=this.height/2+.008,o=[[-1,1],[1,1],[1,-1],[-1,-1]];for(const[l,h]of o){const u=l*r,d=h*a,p=this._curveZ(u)+.012,g=u-l*i,_=this._curveZ(g)+.012,m=[new E(g,d,_),new E(u,d,p),new E(u,d-h*i,p)],f=new He(new Yt().setFromPoints(m),this.bracketMat);f.renderOrder=27,this.group.add(f)}const c=new Ue(.18,.195,64);this.portalMat=new Xt({color:16768675,transparent:!0,opacity:0,side:qt,blending:It,depthWrite:!1}),this.portalRing=new Et(c,this.portalMat),this.portalRing.position.z=.016,this.portalRing.renderOrder=28,this.group.add(this.portalRing)}_buildMiniaturePlanetBadge(){this.miniGroup=new ce;const t=this.width/2-.068,e=this.height/2-.058;this.miniGroup.position.set(t,e,this._curveZ(t)+.036),this.group.add(this.miniGroup),this.miniTiltGroup=new ce,this.miniGroup.add(this.miniTiltGroup),this.miniMat=new Xt({color:16777215,transparent:!0,opacity:0}),this.miniSphere=new Et(new Be(.029,32,24),this.miniMat),this.miniSphere.renderOrder=29,this.miniTiltGroup.add(this.miniSphere),this.miniRingMat=new Xt({color:15455394,transparent:!0,opacity:0,side:qt,depthWrite:!1}),this.miniRing=new Et(new Ue(.036,.054,48),this.miniRingMat),this.miniRing.rotation.x=Math.PI/2,this.miniRing.visible=!1,this.miniRing.renderOrder=29,this.miniTiltGroup.add(this.miniRing),this.cradleMat=new Xt({color:9226751,transparent:!0,opacity:0,side:qt,blending:It,depthWrite:!1}),this.cradleRing=new Et(new js(.044,.0012,8,48),this.cradleMat),this.cradleRing.rotation.x=Math.PI*.38,this.cradleRing.renderOrder=28,this.miniGroup.add(this.cradleRing)}_buildAmbientParticles(){const e=new Float32Array(108);this.moteSeeds=[];for(let i=0;i<36;i++){const r=(Math.random()-.5)*(this.width+.14),a=(Math.random()-.5)*(this.height+.12),o=this._curveZ(r)+(Math.random()-.3)*.05;e[i*3]=r,e[i*3+1]=a,e[i*3+2]=o,this.moteSeeds.push({x:r,y:a,z:o,phase:Math.random()*Math.PI*2,speed:.4+Math.random()*.7})}const n=new Yt;n.setAttribute("position",new fe(e,3)),this.moteMat=new Dl({color:16770227,size:.006,transparent:!0,opacity:0,blending:It,depthWrite:!1}),this.motePoints=new Sa(n,this.moteMat),this.motePoints.renderOrder=27,this.group.add(this.motePoints)}_buildButtons(){const t=[{id:"close_top",label:"✕ CLOSE",px:1554,py:36,pw:274,ph:82},{id:"tab_overview",label:"OVERVIEW",px:52,py:1082,pw:282,ph:84},{id:"tab_science",label:"SCIENCE",px:352,py:1082,pw:282,ph:84},{id:"size_down",label:"SIZE −",px:652,py:1082,pw:256,ph:84},{id:"size_up",label:"SIZE +",px:926,py:1082,pw:256,ph:84},{id:"next_photo",label:"PHOTO",px:1200,py:1082,pw:292,ph:84},{id:"close",label:"RETURN",px:1510,py:1082,pw:318,ph:84}];this.buttons=[];for(const e of t){const n=((e.px+e.pw/2)/this.canvas.width-.5)*this.width,i=(.5-(e.py+e.ph/2)/this.canvas.height)*this.height,r=e.pw/this.canvas.width*this.width,a=e.ph/this.canvas.height*this.height,o=e.id==="close"||e.id==="close_top",c=new Xt({color:o?15895412:e.id==="size_up"||e.id==="size_down"?16765578:9226751,transparent:!0,opacity:0,side:qt,blending:It,depthWrite:!1}),l=new Et(new ln(r+.014,a+.018),c),h=this._curveZ(n)+.014;l.position.set(n,i,h),l.rotation.y=-Math.asin(mt.clamp(n/this.curveRadius,-.5,.5)),l.renderOrder=29,l.userData={kind:"panelButton",buttonId:e.id},this.group.add(l),this.buttons.push({...e,x:n,y:i,w:r,h:a,baseZ:h,mesh:l,mat:c,hover:0,press:0})}}_buildTether(){const t=new Yt().setFromPoints([new E,new E]);this.tetherMat=new Ce({color:9226751,transparent:!0,opacity:0,blending:It,depthWrite:!1}),this.tetherLine=new He(t,this.tetherMat),this.tetherLine.frustumCulled=!1,this.scene.add(this.tetherLine)}getInteractiveMeshes(){return this.isOpen?this.buttons.map(t=>t.mesh):[]}getRaycastTargets(){return this.isOpen?[...this.buttons.map(t=>t.mesh),this.panelMesh]:[]}showForBody(t,e=!1,n=null){if(!t)return!1;if(e&&!n&&this.isOpen&&this.activeRecord===t)return this.hide(),!1;this.activeRecord=t,this.photoIndex=0,this.activeTab="overview",this.openedByThrow=!!n,this.pinnedWorldAnchor=n?n.clone():null,this.isOpen=!0,this.openBurst=1,this.group.visible=!0;const i=new _t(t.data.accentHex||"#8cc9ff");return this.frameMat.color.copy(i),this.tetherMat.color.copy(i),this.backGlowMat.color.copy(i),this.cradleMat.color.copy(i),this.portalMat.color.copy(i).lerp(new _t("#ffe6b8"),.45),this._updateMiniPlanetAppearance(t.data),this._loadCurrentPhotoAndRedraw(),!0}_updateMiniPlanetAppearance(t){if(this.miniTiltGroup.rotation.z=mt.degToRad(t.axialTiltDeg||0),this.miniRing.visible=!!(t.ringInner&&t.ringOuter),t.ringColor?this.miniRingMat.color.set(t.ringColor):this.miniRingMat.color.set("#ebd4a2"),t.texture&&this.textureLoader)if(this.miniTextures.has(t.texture))this.miniMat.map=this.miniTextures.get(t.texture),this.miniMat.needsUpdate=!0;else{const e=this.textureLoader.load(t.texture);e.colorSpace=pe,this.miniTextures.set(t.texture,e),this.miniMat.map=e,this.miniMat.needsUpdate=!0}}cyclePhoto(){if(!this.activeRecord)return;const t=this.activeRecord.data.photos||[];t.length<=1||(this.photoIndex=(this.photoIndex+1)%t.length,this._loadCurrentPhotoAndRedraw())}setTab(t){this.activeTab!==t&&(this.activeTab=t,this._loadCurrentPhotoAndRedraw())}setPausedContext(t){this.isPausedContext!==!!t&&(this.isPausedContext=!!t,this.isOpen&&this.activeRecord&&this._loadCurrentPhotoAndRedraw())}refreshDisplay(){this.isOpen&&this.activeRecord&&this._loadCurrentPhotoAndRedraw()}hide(){this.isOpen=!1,this.pinnedWorldAnchor=null}triggerButton(t){const e=this.buttons.find(n=>n.id===t);if(e&&(e.press=1),t==="tab_overview")this.setTab("overview");else if(t==="tab_science")this.setTab("science");else if(t==="size_up")this.callbacks.onPlanetSizeDelta?.(this.activeRecord?.id,.25),this._loadCurrentPhotoAndRedraw();else if(t==="size_down")this.callbacks.onPlanetSizeDelta?.(this.activeRecord?.id,-.25),this._loadCurrentPhotoAndRedraw();else if(t==="next_photo")this.cyclePhoto(),this.callbacks.onPhotoCycle?.();else if(t==="close"||t==="close_top"){const n=this.activeRecord?.id||null;this.hide(),this.callbacks.onClose?.(n)}}checkFingertipPoke(t){if(!this.isOpen||this.fade<.4)return null;const e=t.clone();this.group.worldToLocal(e);for(const n of this.buttons){const i=Math.abs(e.x-n.x),r=Math.abs(e.y-n.y),a=Math.abs(e.z-n.baseZ);if(i<=n.w*.56&&r<=n.h*.68&&a<=.044)return n.id}return null}setButtonHover(t){for(const e of this.buttons)e.id===t&&(e.hover=1)}_loadCurrentPhotoAndRedraw(){const t=this.activeRecord?.data;if(!t)return;const e=t.photos&&t.photos[this.photoIndex]||null,n=e?.file?this.loadedImages.get(e.file):null;if(this._redrawCanvas(n||null,e),!e||!e.file||n)return;const i=new Image;/^https?:\/\//i.test(e.file)&&(i.crossOrigin="anonymous"),i.onload=()=>{this.loadedImages.set(e.file,i),this.activeRecord?.data===t&&t.photos?.[this.photoIndex]?.file===e.file&&this._redrawCanvas(i,e)},i.onerror=()=>{const r=this.activeRecord?.planetMat?.map?.image||this.activeRecord?.sunMat?.uniforms?.uMap?.value?.image;r&&(this.loadedImages.set(e.file,r),this.activeRecord?.data===t&&this._redrawCanvas(r,e))},i.src=e.file}_redrawCanvas(t,e){const n=this.ctx,i=this.canvas.width,r=this.canvas.height,a=this.activeRecord.data,o=a.accentHex||"#8cd2ff",c=rl[a.id]||rl.earth;n.clearRect(0,0,i,r),this._roundRect(n,14,14,i-28,r-28,36),n.fillStyle="rgba(5, 8, 16, 0.985)",n.fill();const l=n.createRadialGradient(340,110,20,340,110,520);l.addColorStop(0,this._hexAlpha(o,.16)),l.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=l,this._roundRect(n,14,14,i-28,r-28,36),n.fill(),n.lineWidth=3.2,n.strokeStyle="rgba(220, 238, 255, 0.34)",this._roundRect(n,14,14,i-28,r-28,36),n.stroke(),n.fillStyle=o,this._roundRect(n,52,46,54,8,4),n.fill(),n.textAlign="left",n.textBaseline="alphabetic",n.font='700 24px "JetBrains Mono", monospace',n.fillStyle="#ffd98e";const h=this.activeRecord?.targetPlanetScale||1,u=Math.abs(h-1)>.02?`  ·  SIZE ${h.toFixed(2)}×`:"";n.fillText(`NASA ARCHIVE  ·  ${(a.nasaMission||"DEEP SPACE").toUpperCase()}${u}`,124,59),n.font='700 84px "Space Grotesk", system-ui, sans-serif',n.fillStyle="#ffffff",n.fillText(a.name,52,148),n.font='500 32px "Space Grotesk", system-ui, sans-serif',n.fillStyle="#dcebff",n.fillText(a.subtitle,52,196),this._drawAxialTiltDial(n,i-432,108,46,a.axialTiltDeg||0,o),n.strokeStyle="rgba(220, 238, 255, 0.20)",n.lineWidth=2.2,n.beginPath(),n.moveTo(52,224),n.lineTo(i-52,224),n.stroke();const d=52,p=250,g=610,_=796;if(n.save(),this._roundRect(n,d,p,g,_,24),n.clip(),n.fillStyle="#050810",n.fillRect(d,p,g,_),t){const v=t.width/t.height,R=g/_;let w=0,P=0,C=t.width,M=t.height;v>R?(C=t.height*R,w=(t.width-C)/2):(M=t.width/R,P=(t.height-M)/2),n.drawImage(t,w,P,C,M,d,p,g,_)}else n.fillStyle="#d4e6fc",n.font='600 26px "JetBrains Mono", monospace',n.fillText("LOADING NASA PHOTO…",d+120,p+_/2);const m=n.createLinearGradient(0,p+_-210,0,p+_);m.addColorStop(0,"rgba(5, 8, 16, 0.0)"),m.addColorStop(.38,"rgba(5, 8, 16, 0.80)"),m.addColorStop(1,"rgba(5, 8, 16, 0.98)"),n.fillStyle=m,n.fillRect(d,p+_-210,g,210);const f=a.photos?.length||1;for(let v=0;v<f;v++)n.beginPath(),n.arc(d+g-32-(f-1-v)*24,p+32,v===this.photoIndex?7.5:5,0,Math.PI*2),n.fillStyle=v===this.photoIndex?o:"rgba(255, 255, 255, 0.36)",n.fill();if(e){n.font='700 22px "JetBrains Mono", monospace',n.fillStyle="#ffd98e",n.fillText(`NASA  ·  ${e.nasaId}`,d+24,p+_-108),n.font='700 28px "Space Grotesk", system-ui, sans-serif',n.fillStyle="#ffffff";const v=e.title.length>34?e.title.slice(0,32)+"…":e.title;n.fillText(v,d+24,p+_-64),n.font='500 20px "JetBrains Mono", monospace',n.fillStyle="#d6e6fa",n.fillText(`${(e.credit||"NASA / JPL").slice(0,32)}${e.date?"  ·  "+e.date.slice(0,4):""}`,d+24,p+_-26)}n.restore(),this._roundRect(n,d,p,g,_,24),n.strokeStyle=this._hexAlpha(o,.48),n.lineWidth=2.6,n.stroke();const b=698,T=i-b-52;this.activeTab==="overview"?this._drawOverviewTab(n,b,250,T,a,c,o):this._drawScienceTab(n,b,250,T,a,c,o);for(const v of this.buttons){const R=v.id==="tab_overview"&&this.activeTab==="overview"||v.id==="tab_science"&&this.activeTab==="science",w=v.id==="close"||v.id==="close_top",P=v.id==="size_up"||v.id==="size_down";this._roundRect(n,v.px,v.py,v.pw,v.ph,20),w?(n.fillStyle=v.id==="close_top"?"rgba(242, 108, 86, 0.34)":"rgba(242, 120, 96, 0.24)",n.strokeStyle="rgba(255, 165, 146, 0.92)"):R?(n.fillStyle=this._hexAlpha(o,.34),n.strokeStyle="#ffffff"):P?(n.fillStyle=this.isPausedContext?"rgba(244, 184, 96, 0.28)":"rgba(255, 255, 255, 0.05)",n.strokeStyle=this.isPausedContext?"rgba(255, 220, 152, 0.92)":"rgba(195, 215, 240, 0.26)"):(n.fillStyle="rgba(255, 255, 255, 0.10)",n.strokeStyle="rgba(200, 224, 255, 0.52)"),n.fill(),n.lineWidth=2.8,n.stroke(),n.font='700 26px "JetBrains Mono", monospace',n.fillStyle=P&&!this.isPausedContext?"rgba(190, 210, 236, 0.45)":"#ffffff",n.textAlign="center",n.textBaseline="middle",n.fillText(v.label,v.px+v.pw/2,v.py+v.ph/2+1),n.textAlign="left",n.textBaseline="alphabetic"}this.texture.needsUpdate=!0}_drawAxialTiltDial(t,e,n,i,r,a){t.save(),t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.fillStyle="rgba(255, 255, 255, 0.06)",t.fill(),t.strokeStyle="rgba(215, 234, 255, 0.32)",t.lineWidth=2.2,t.stroke(),t.setLineDash([5,5]),t.strokeStyle="rgba(255, 255, 255, 0.30)",t.beginPath(),t.moveTo(e,n-i+7),t.lineTo(e,n+i-7),t.stroke(),t.setLineDash([]);const o=r*Math.PI/180,c=Math.sin(o)*(i-7),l=-Math.cos(o)*(i-7);t.strokeStyle=a,t.lineWidth=4,t.beginPath(),t.moveTo(e-c,n-l),t.lineTo(e+c,n+l),t.stroke(),t.beginPath(),t.arc(e+c,n+l,6,0,Math.PI*2),t.fillStyle="#ffe5b0",t.fill(),t.font='700 20px "JetBrains Mono", monospace',t.fillStyle="#e4f0ff",t.textAlign="center",t.fillText(`TILT ${r.toFixed(1)}°`,e,n+i+26),t.textAlign="left",t.restore()}_drawOverviewTab(t,e,n,i,r,a,o){this._roundRect(t,e,n,i,96,20),t.fillStyle="rgba(255, 255, 255, 0.065)",t.fill(),t.strokeStyle="rgba(255, 255, 255, 0.18)",t.lineWidth=2,t.stroke(),t.font='700 22px "JetBrains Mono", monospace',t.fillStyle="#a6d4ff",t.fillText("SIZE VS EARTH",e+26,n+36);const c=r.id==="earth"?"1.00× EARTH":`${a.earthDiameters}× EARTH DIAMETER`;t.font='700 24px "JetBrains Mono", monospace',t.fillStyle="#ffe4a3",t.textAlign="right",t.fillText(c,e+i-26,n+36),t.textAlign="left";const l=e+26,h=n+58,u=i-52,d=16;this._roundRect(t,l,h,u,d,8),t.fillStyle="rgba(255, 255, 255, 0.12)",t.fill();const p=mt.clamp((Math.log10(Math.max(.25,a.earthDiameters))+.65)/2.75,.08,1);this._roundRect(t,l,h,u*p,d,8);const g=t.createLinearGradient(l,0,l+u,0);g.addColorStop(0,this._hexAlpha(o,.85)),g.addColorStop(1,"#ffe5b0"),t.fillStyle=g,t.fill();const _=[["DIAMETER",r.stats.diameter],["SUN DISTANCE",r.stats.distance],["DAY LENGTH",r.stats.dayLength],["ORBITAL YEAR",r.stats.yearLength],["TEMPERATURE",r.stats.temperature],["MOONS",r.stats.moons]],m=(i-22)/2,f=122,b=n+118;_.forEach(([v,R],w)=>{const P=w%2,C=Math.floor(w/2),M=e+P*(m+22),x=b+C*(f+18);this._roundRect(t,M,x,m,f,20),t.fillStyle="rgba(255, 255, 255, 0.065)",t.fill(),t.strokeStyle="rgba(255, 255, 255, 0.18)",t.lineWidth=2,t.stroke(),t.fillStyle=o,this._roundRect(t,M+16,x+22,6,f-44,3),t.fill(),t.font='700 21px "JetBrains Mono", monospace',t.fillStyle="#a6d4ff",t.fillText(v,M+36,x+44),t.font='700 36px "Space Grotesk", system-ui, sans-serif',t.fillStyle="#ffffff",t.fillText(R,M+36,x+94)});const T=b+3*(f+18)+22;t.font='700 22px "JetBrains Mono", monospace',t.fillStyle="#ffd98e",t.fillText("OBSERVATORY BRIEF",e,T),t.font='500 30px "Space Grotesk", system-ui, sans-serif',t.fillStyle="#ffffff",this._wrapText(t,r.fact,e,T+46,i,43)}_drawScienceTab(t,e,n,i,r,a,o){this._roundRect(t,e,n,i,212,22),t.fillStyle="rgba(255, 255, 255, 0.065)",t.fill(),t.strokeStyle="rgba(255, 255, 255, 0.18)",t.lineWidth=2,t.stroke(),t.font='700 22px "JetBrains Mono", monospace',t.fillStyle="#ffd98e",t.fillText("COMPOSITION & ATMOSPHERE",e+28,n+42),t.font='600 28px "Space Grotesk", system-ui, sans-serif',t.fillStyle="#ffffff",t.fillText(r.stats.atmosphere,e+28,n+86);const c=e+28,l=n+112,h=i-56,u=24;let d=c;for(const b of a.composition){const T=Math.max(16,b.pct/100*h);this._roundRect(t,d,l,Math.min(T-4,c+h-d),u,8),t.fillStyle=b.color,t.fill(),d+=T}let p=c;t.font='700 21px "JetBrains Mono", monospace';for(const b of a.composition){t.beginPath(),t.arc(p+8,l+52,7,0,Math.PI*2),t.fillStyle=b.color,t.fill(),t.fillStyle="#f2f7ff";const T=`${b.label} ${b.pct}%`;t.fillText(T,p+24,l+59),p+=t.measureText(T).width+44}const g=n+238,_=(i-22)/2;[["SURFACE GRAVITY",a.gravity],["ESCAPE VELOCITY",a.escapeVel],["AXIAL OBLIQUITY",r.stats.axialTilt],["MEAN TEMPERATURE",r.stats.temperature]].forEach(([b,T],v)=>{const R=v%2,w=Math.floor(v/2),P=e+R*(_+22),C=g+w*140;this._roundRect(t,P,C,_,122,20),t.fillStyle="rgba(255, 255, 255, 0.065)",t.fill(),t.strokeStyle="rgba(255, 255, 255, 0.18)",t.lineWidth=2,t.stroke(),t.font='700 21px "JetBrains Mono", monospace',t.fillStyle="#a6d4ff",t.fillText(b,P+26,C+44),t.font='700 34px "Space Grotesk", system-ui, sans-serif',t.fillStyle="#ffffff",t.fillText(T,P+26,C+94)});const f=g+306;t.font='700 22px "JetBrains Mono", monospace',t.fillStyle="#ffd98e",t.fillText("NASA EXPLORATION MILESTONE",e,f),t.font='500 30px "Space Grotesk", system-ui, sans-serif',t.fillStyle="#ffffff",this._wrapText(t,a.milestone,e,f+46,i,43)}_hexAlpha(t,e){const n=new _t(t);return`rgba(${Math.round(n.r*255)}, ${Math.round(n.g*255)}, ${Math.round(n.b*255)}, ${e})`}_roundRect(t,e,n,i,r,a){t.beginPath(),t.moveTo(e+a,n),t.arcTo(e+i,n,e+i,n+r,a),t.arcTo(e+i,n+r,e,n+r,a),t.arcTo(e,n+r,e,n,a),t.arcTo(e,n,e+i,n,a),t.closePath()}_wrapText(t,e,n,i,r,a){const o=e.split(" ");let c="",l=i;for(let h=0;h<o.length;h++){const u=c+o[h]+" ";t.measureText(u).width>r&&h>0?(t.fillText(c.trim(),n,l),c=o[h]+" ",l+=a):c=u}c.trim()&&t.fillText(c.trim(),n,l)}update(t,e,n,i,r=1){const a=this.isOpen?r:0,o=this.isOpen?5.2:6.4;this.fade=mt.lerp(this.fade,a,Math.min(1,t*o)),this.openBurst=Math.max(0,this.openBurst-t*1.45),this.miniGroup.visible=!1;const c=this.fade>.01&&this.activeRecord;if(this.group.visible=c,this.tetherLine.visible=c,!c){this.initializedPos=!1;return}n.getWorldPosition(this._tmpCamPos),this.activeRecord.mesh.getWorldPosition(this._tmpPlanetPos);const l=this._tmpPlanetPos;this._tmpDir.subVectors(l,this._tmpCamPos);const h=Math.max(.75,this._tmpDir.length());this._tmpDir.divideScalar(h);const u=new E().crossVectors(this._tmpDir,this._tmpUp);u.lengthSq()<1e-4?u.set(1,0,0):u.normalize();const d=mt.clamp(h*.56,.96,1.56),p=this.width*.5*d,g=i?i.getPlanetVisualRadiusWorld(this.activeRecord):this.activeRecord.data.radius*1.6,_=Math.max(.1,g*.28),m=g+_+p;this.targetPos.copy(l).addScaledVector(u,m),this.targetPos.y=mt.clamp(l.y,1.32,2.25),this.initializedPos?this.group.position.lerp(this.targetPos,Math.min(1,t*6.5)):(this.group.position.copy(this.targetPos),this.initializedPos=!0),this.group.position.y+=Math.sin(e*1.35)*4e-4,this.group.lookAt(this._tmpCamPos);const f=(.8+.2*this.fade)*d,b=(.88+.12*this.fade)*d;this.group.scale.set(f,b,d),this.panelMat.opacity=this.fade,this.backGlowMat.opacity=this.fade*.12,this.frameMat.opacity=this.fade*.76,this.bracketMat.opacity=this.fade*.88,this.tetherMat.opacity=this.fade*.56,this.moteMat.opacity=this.fade*.62,this.portalRing.visible=!1;const T=this.motePoints.geometry.attributes.position;for(let P=0;P<this.moteSeeds.length;P++){const C=this.moteSeeds[P];T.setXYZ(P,C.x+Math.sin(e*C.speed+C.phase)*.012,C.y+Math.cos(e*C.speed*.8+C.phase)*.012,C.z)}T.needsUpdate=!0;const v=new E(-this.width/2,0,this._curveZ(-this.width/2));this.group.localToWorld(v);const R=l.clone().addScaledVector(u,g*.96),w=this.tetherLine.geometry.attributes.position;w.setXYZ(0,v.x,v.y,v.z),w.setXYZ(1,R.x,R.y,R.z),w.needsUpdate=!0;for(const P of this.buttons)P.hover=mt.lerp(P.hover,0,Math.min(1,t*8)),P.press=mt.lerp(P.press,0,Math.min(1,t*10)),P.mat.opacity=(P.hover*.45+P.press*.55)*this.fade,P.mesh.position.z=P.baseZ-P.press*.008}}class _g{constructor(t,e={}){this.scene=t,this.callbacks=e,this.group=new ce,this.group.name="SpatialPortraitMenuCard",this.group.visible=!1,this.scene.add(this.group),this.width=.3,this.height=.45,this.curveRadius=1.65,this.canvas=document.createElement("canvas"),this.canvas.width=780,this.canvas.height=1170,this.ctx=this.canvas.getContext("2d"),this.texture=new Ri(this.canvas),this.texture.colorSpace=pe,this.texture.anisotropy=8,this.texture.minFilter=rn,this.texture.magFilter=ze,this.statusText="PRESS LEFT WRIST BUTTON OR CONTROLLER A/B/X/Y FOR MENU",this.isOpen=!1,this.xrMenuOpen=!1,this.xrMenuAnchorMode="hand",this.desktopPreviewOpen=!1,this.fade=0,this.hasAnchored=!1,this.cardAnchorPos=new E(0,1.38,-.82),this.handMenuWorldPos=new E,this.handMenuLostTime=0,this.wristButtonVisible=!1,this.hasWristAnchored=!1,this.wristButtonWorldPos=new E,this.wristButtonHover=0,this.wristButtonPress=0,this._tmpCamPos=new E,this._tmpCamDir=new E,this._tmpRight=new E,this._tmpUp=new E(0,1,0),this.closeButtonDef={id:"close_menu",px:658,py:34,pw:84,ph:80},this.buttons=[{id:"lock",title:"Area Lock",badge:"UNLOCKED",icon:"lock",active:!1,accent:"gold",px:44,py:204,pw:692,ph:158},{id:"pause",title:"Orbits",badge:"PLAYING",icon:"pause",active:!1,accent:"ice",px:44,py:386,pw:692,ph:158},{id:"fade",title:"Cosmos Fade",badge:"VISIBLE",icon:"fade",active:!1,accent:"ice",px:44,py:568,pw:692,ph:158},{id:"tutorial",title:"Tutorial",badge:"OPEN",icon:"tutorial",active:!1,accent:"gold",px:44,py:750,pw:692,ph:158},{id:"reset",title:"Reset System",badge:"RESET",icon:"reset",active:!1,accent:"coral",px:44,py:932,pw:692,ph:158}],this._buildPortraitCard(),this._buildWristButton(),this._redrawCard(),this._redrawWristButton()}_curveZ(t){const e=this.curveRadius;return e-Math.sqrt(Math.max(.01,e*e-t*t))}_createCurvedPlane(t,e,n=18){const i=new ln(t,e,n,1),r=i.attributes.position;for(let a=0;a<r.count;a++)r.setZ(a,this._curveZ(r.getX(a)));return r.needsUpdate=!0,i.computeVertexNormals(),i}_buildPortraitCard(){const t=this._createCurvedPlane(this.width,this.height,18);this.cardMat=new Xt({map:this.texture,transparent:!0,opacity:0,side:qt,depthWrite:!1}),this.cardMesh=new Et(t,this.cardMat),this.cardMesh.renderOrder=31,this.cardMesh.userData={kind:"dockBody"},this.group.add(this.cardMesh),this.allHitButtons=[];const e=(n,i)=>{const r=((n.px+n.pw/2)/this.canvas.width-.5)*this.width,a=(.5-(n.py+n.ph/2)/this.canvas.height)*this.height,o=n.pw/this.canvas.width*this.width,c=n.ph/this.canvas.height*this.height,l=this._curveZ(r)+.01,h=new Xt({color:i,transparent:!0,opacity:0,side:qt,blending:It,depthWrite:!1}),u=new Et(new ln(o+.008,c+.008),h);u.position.set(r,a,l),u.renderOrder=33,u.userData={kind:"dockButton",buttonId:n.id},this.group.add(u),n.x=r,n.y=a,n.w=o,n.h=c,n.baseZ=l,n.mesh=u,n.mat=h,n.hover=0,n.press=0,this.allHitButtons.push(n)};e(this.closeButtonDef,15895412);for(const n of this.buttons){const i=n.accent==="gold"?16765578:n.accent==="coral"?15895412:9226751;e(n,i)}}_buildWristButton(){this.wristGroup=new ce,this.wristGroup.name="WristMenuButton",this.wristGroup.visible=!1,this.scene.add(this.wristGroup),this.wristRadius=.028,this.wristCanvas=document.createElement("canvas"),this.wristCanvas.width=256,this.wristCanvas.height=256,this.wristCtx=this.wristCanvas.getContext("2d"),this.wristTex=new Ri(this.wristCanvas),this.wristTex.colorSpace=pe,this.wristTex.anisotropy=4,this.wristDiscMat=new Xt({map:this.wristTex,transparent:!0,opacity:.96,side:qt,depthWrite:!1}),this.wristButtonMesh=new Et(new Ki(this.wristRadius,36),this.wristDiscMat),this.wristButtonMesh.renderOrder=35,this.wristButtonMesh.userData={kind:"wristButton"},this.wristGroup.add(this.wristButtonMesh),this.wristRingMat=new Xt({color:16037984,transparent:!0,opacity:.72,side:qt,blending:It,depthWrite:!1}),this.wristOuterRing=new Et(new Ue(this.wristRadius*1.04,this.wristRadius*1.18,36),this.wristRingMat),this.wristOuterRing.position.z=.001,this.wristOuterRing.renderOrder=34,this.wristGroup.add(this.wristOuterRing)}_redrawWristButton(){const t=this.wristCtx,e=256,n=e/2,i=this.xrMenuOpen,r=this.wristButtonHover>.25;if(t.clearRect(0,0,e,e),t.beginPath(),t.arc(n,n,118,0,Math.PI*2),t.fillStyle=i?"rgba(38, 26, 12, 0.96)":r?"rgba(18, 30, 52, 0.96)":"rgba(6, 10, 20, 0.95)",t.fill(),t.lineWidth=10,t.strokeStyle=i?"#ffd793":r?"#ffe5b4":"#7cc6ff",t.stroke(),i)t.strokeStyle="#ffffff",t.lineWidth=14,t.lineCap="round",t.beginPath(),t.moveTo(n-30,n-44),t.lineTo(n+30,n+16),t.moveTo(n+30,n-44),t.lineTo(n-30,n+16),t.stroke(),t.font='700 32px "JetBrains Mono", monospace',t.fillStyle="#ffe5b4",t.textAlign="center",t.textBaseline="middle",t.fillText("CLOSE",n,n+64);else{t.strokeStyle="#ffffff",t.lineWidth=12,t.lineCap="round";for(const a of[-42,-16,10])t.beginPath(),t.moveTo(n-42,n+a),t.lineTo(n+42,n+a),t.stroke();t.font='700 34px "JetBrains Mono", monospace',t.fillStyle="#ffd98e",t.textAlign="center",t.textBaseline="middle",t.fillText("MENU",n,n+62)}this.wristTex.needsUpdate=!0}_roundRect(t,e,n,i,r,a){t.beginPath(),t.moveTo(e+a,n),t.arcTo(e+i,n,e+i,n+r,a),t.arcTo(e+i,n+r,e,n+r,a),t.arcTo(e,n+r,e,n,a),t.arcTo(e,n,e+i,n,a),t.closePath()}_drawRowIcon(t,e,n,i,r){t.save(),t.strokeStyle=r,t.fillStyle=r,t.lineWidth=4.5,t.lineCap="round",t.lineJoin="round",e==="lock"?(this._roundRect(t,n-18,i-4,36,28,7),t.stroke(),t.beginPath(),t.arc(n,i-6,11,Math.PI,0),t.stroke(),t.beginPath(),t.arc(n,i+9,3.5,0,Math.PI*2),t.fill()):e==="pause"?(this._roundRect(t,n-14,i-17,10,34,4),t.fill(),this._roundRect(t,n+4,i-17,10,34,4),t.fill()):e==="fade"?(t.beginPath(),t.arc(n,i,18,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n+5,i,13,-Math.PI*.5,Math.PI*.5),t.fill()):e==="tutorial"?(t.beginPath(),t.arc(n,i,8,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(n,i,22,10,-.45,0,Math.PI*2),t.stroke()):e==="reset"&&(t.beginPath(),t.arc(n,i,16,.45,Math.PI*1.9),t.stroke(),t.beginPath(),t.moveTo(n+12,i-16),t.lineTo(n+18,i-4),t.lineTo(n+5,i-5),t.stroke()),t.restore()}_redrawCard(){const t=this.ctx,e=this.canvas.width,n=this.canvas.height;t.clearRect(0,0,e,n),this._roundRect(t,12,12,e-24,n-24,44),t.fillStyle="rgba(5, 8, 16, 0.985)",t.fill();const i=t.createRadialGradient(e/2,70,20,e/2,70,420);i.addColorStop(0,"rgba(244, 184, 96, 0.16)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.save(),this._roundRect(t,12,12,e-24,n-24,44),t.clip(),t.fillStyle=i,t.fillRect(0,0,e,320),t.restore(),this._roundRect(t,12,12,e-24,n-24,44),t.lineWidth=3.5,t.strokeStyle="rgba(220, 238, 255, 0.34)",t.stroke(),this._roundRect(t,48,42,68,7,4),t.fillStyle="#f4b860",t.fill(),t.textAlign="left",t.textBaseline="alphabetic",t.font='700 22px "JetBrains Mono", monospace',t.fillStyle="#ffd98e",t.fillText("SOLAR SYSTEM MENU",48,86),t.font='700 46px "Space Grotesk", system-ui, sans-serif',t.fillStyle="#ffffff",t.fillText("Quick Controls",48,146);const r=this.closeButtonDef,a=r.hover>.25;this._roundRect(t,r.px,r.py,r.pw,r.ph,22),t.fillStyle=a?"rgba(242, 108, 86, 0.44)":"rgba(242, 108, 86, 0.24)",t.fill(),t.lineWidth=2.8,t.strokeStyle=a?"#ffffff":"rgba(255, 165, 146, 0.88)",t.stroke(),t.textAlign="center",t.textBaseline="middle",t.font='700 34px "JetBrains Mono", monospace',t.fillStyle="#ffffff",t.fillText("✕",r.px+r.pw/2,r.py+r.ph/2+1),t.strokeStyle="rgba(220, 238, 255, 0.18)",t.lineWidth=2,t.beginPath(),t.moveTo(46,174),t.lineTo(e-46,174),t.stroke();for(const o of this.buttons){const c=o.hover>.25,l=o.accent==="gold",h=o.accent==="coral";this._roundRect(t,o.px,o.py,o.pw,o.ph,26),o.active?l?(t.fillStyle=c?"rgba(244, 184, 96, 0.38)":"rgba(244, 184, 96, 0.24)",t.strokeStyle="#ffe0a3"):(t.fillStyle=c?"rgba(124, 198, 255, 0.36)":"rgba(124, 198, 255, 0.22)",t.strokeStyle="#9ed6ff"):h?(t.fillStyle=c?"rgba(239, 125, 100, 0.26)":"rgba(239, 125, 100, 0.12)",t.strokeStyle=c?"#ffb4a1":"rgba(239, 125, 100, 0.45)"):(t.fillStyle=c?"rgba(255, 255, 255, 0.16)":"rgba(255, 255, 255, 0.065)",t.strokeStyle=c?"#ffe0a3":"rgba(210, 230, 255, 0.22)"),t.fill(),t.lineWidth=3,t.stroke();const u=o.px+64,d=o.py+o.ph/2;t.beginPath(),t.arc(u,d,36,0,Math.PI*2),t.fillStyle=o.active?l?"rgba(244, 184, 96, 0.28)":"rgba(124, 198, 255, 0.26)":"rgba(255, 255, 255, 0.08)",t.fill();const p=o.active?l?"#ffe5b0":"#a9dcff":h?"#ffbaa8":"#d8eaff";this._drawRowIcon(t,o.icon,u,d,p),t.textAlign="left",t.textBaseline="middle",t.font='700 34px "Space Grotesk", system-ui, sans-serif',t.fillStyle="#ffffff",t.fillText(o.title,o.px+122,d+1);const g=196,_=56,m=o.px+o.pw-g-24,f=d-_/2;this._roundRect(t,m,f,g,_,16),o.active?(t.fillStyle=l?"rgba(244, 184, 96, 0.34)":"rgba(124, 198, 255, 0.30)",t.strokeStyle=l?"#ffe3ab":"#a9dcff"):h?(t.fillStyle="rgba(239, 125, 100, 0.22)",t.strokeStyle="rgba(255, 174, 152, 0.72)"):(t.fillStyle="rgba(255, 255, 255, 0.08)",t.strokeStyle="rgba(215, 232, 255, 0.28)"),t.lineWidth=2.2,t.fill(),t.stroke(),t.textAlign="center",t.font='700 22px "JetBrains Mono", monospace',t.fillStyle="#ffffff",t.fillText(o.badge,m+g/2,d+1)}t.textAlign="center",t.textBaseline="middle",t.font='600 19px "JetBrains Mono", monospace',t.fillStyle="rgba(196, 218, 246, 0.78)",t.fillText("POKE OR POINT & CLICK ANY OPTION",e/2,n-40),this.texture.needsUpdate=!0}setWristButtonPose({visible:t,worldPos:e,handMenuPos:n}){const i=!!t;this.wristButtonVisible=i,i?(e&&this.wristButtonWorldPos.copy(e),n&&this.handMenuWorldPos.copy(n),this.handMenuLostTime=0):(this.wristGroup.visible=!1,this.hasWristAnchored=!1,this.xrMenuOpen&&this.xrMenuAnchorMode==="hand"&&(this.group.visible=!1,this.fade=0,this.hasAnchored=!1))}setXRMenuOpen(t,e=null,n="hand"){const i=!!t;if(i&&n==="hand"&&!this.wristButtonVisible)return!1;if(this.xrMenuOpen===i&&(!i||this.xrMenuAnchorMode===n))return this.xrMenuOpen;if(this.xrMenuOpen=i,this.handMenuLostTime=0,i){if(this.xrMenuAnchorMode=n,n==="hand")this.cardAnchorPos.copy(this.handMenuWorldPos),this.hasAnchored=!1;else if(e){e.getWorldPosition(this._tmpCamPos),e.getWorldDirection(this._tmpCamDir);const r=this._tmpCamDir.clone();r.y=0,r.lengthSq()<.001?r.set(0,0,-1):r.normalize(),this.cardAnchorPos.copy(this._tmpCamPos).addScaledVector(r,.78),this.cardAnchorPos.y=mt.clamp(this._tmpCamPos.y-.1,1.02,1.56),this.hasAnchored=!1}}return this._redrawWristButton(),this.xrMenuOpen}toggleXRMenu(t=null,e="hand"){return this.wristButtonPress=1,this.setXRMenuOpen(!this.xrMenuOpen,t,e)}setDesktopPreviewOpen(t){this.desktopPreviewOpen=!!t,t&&(this.hasAnchored=!1)}toggleDesktopPreview(){return this.setDesktopPreviewOpen(!this.desktopPreviewOpen),this.desktopPreviewOpen}setStatusText(t){t!==this.statusText&&(this.statusText=t)}setButtonState(t,e,n){const i=this.buttons.find(r=>r.id===t);i&&(e!==void 0&&(i.badge=e),n!==void 0&&(i.active=n),this._redrawCard())}getInteractiveMeshes(){const t=[];return this.group.visible&&this.fade>=.35&&t.push(...this.allHitButtons.map(e=>e.mesh)),this.wristGroup.visible&&t.push(this.wristButtonMesh),t}getRaycastTargets(){const t=[];return this.group.visible&&this.fade>=.35&&t.push(...this.allHitButtons.map(e=>e.mesh),this.cardMesh),this.wristGroup.visible&&t.push(this.wristButtonMesh),t}triggerButton(t){if(t==="close_menu"){this.closeButtonDef.press=1,this.xrMenuOpen=!1,this.desktopPreviewOpen=!1,this._redrawWristButton(),this.callbacks.onMenuClosed?.();return}const e=this.buttons.find(n=>n.id===t);e&&(e.press=1,this.callbacks.onAction?.(t))}checkWristButtonPoke(t){return!this.wristGroup.visible||!this.wristButtonVisible?!1:t.distanceTo(this.wristButtonWorldPos)<=this.wristRadius*1.68}setWristButtonHover(){this.wristButtonHover=1}checkFingertipPoke(t){if(!this.group.visible||this.fade<.4)return null;const e=t.clone();this.group.worldToLocal(e);for(const n of this.allHitButtons){const i=Math.abs(e.x-n.x),r=Math.abs(e.y-n.y),a=Math.abs(e.z-n.baseZ);if(i<=n.w*.56&&r<=n.h*.62&&a<=.044)return n.id}return null}setButtonHover(t){const e=this.allHitButtons.find(n=>n.id===t);e&&(e.hover=1)}update(t,e,n,i=0){e.getWorldPosition(this._tmpCamPos),e.getWorldDirection(this._tmpCamDir);const r=n&&this.wristButtonVisible;if(this.wristGroup.visible=r,r){this.handMenuLostTime=0,this.hasWristAnchored?this.wristGroup.position.lerp(this.wristButtonWorldPos,Math.min(1,t*18)):(this.wristGroup.position.copy(this.wristButtonWorldPos),this.hasWristAnchored=!0),this.wristGroup.lookAt(this._tmpCamPos);const d=this.wristButtonHover>.25;this.wristButtonHover=mt.lerp(this.wristButtonHover,0,Math.min(1,t*8)),this.wristButtonPress=mt.lerp(this.wristButtonPress,0,Math.min(1,t*10)),this.wristButtonHover>.25!==d&&this._redrawWristButton();const p=1-this.wristButtonPress*.14+this.wristButtonHover*.08;this.wristGroup.scale.setScalar(p);const g=1+Math.sin(i*3.2)*.06;this.wristOuterRing.scale.setScalar(g),this.wristRingMat.color.setHex(this.xrMenuOpen?16766867:8177407),this.wristRingMat.opacity=this.xrMenuOpen?.88:.65}else if(this.hasWristAnchored=!1,n&&this.xrMenuOpen&&this.xrMenuAnchorMode==="hand"){this.group.visible=!1,this.isOpen=!1,this.fade=0,this.hasAnchored=!1,this.handMenuLostTime+=t,this.handMenuLostTime>.25&&(this.xrMenuOpen=!1,this.handMenuLostTime=0,this._redrawWristButton());return}const a=n?this.xrMenuOpen&&(this.xrMenuAnchorMode==="controller"||this.wristButtonVisible):this.desktopPreviewOpen;this.isOpen=a;const o=a?1:0;this.fade=mt.lerp(this.fade,o,Math.min(1,t*10));const c=this.fade>.015;if(this.group.visible=c,!c){this.hasAnchored=!1;return}let l=1;if(n)this.xrMenuAnchorMode==="hand"?(l=.78,this.hasAnchored?this.group.position.lerp(this.handMenuWorldPos,Math.min(1,t*15)):(this.group.position.copy(this.handMenuWorldPos),this.hasAnchored=!0)):(this.hasAnchored?this.group.position.lerp(this.cardAnchorPos,Math.min(1,t*8)):(this.group.position.copy(this.cardAnchorPos),this.hasAnchored=!0),this.group.position.y+=Math.sin(i*1.4)*3e-4);else{this._tmpRight.crossVectors(this._tmpCamDir,this._tmpUp).normalize();const d=this._tmpCamPos.clone().addScaledVector(this._tmpCamDir,1.05).addScaledVector(this._tmpRight,.42);this.hasAnchored?this.group.position.lerp(d,Math.min(1,t*8)):(this.group.position.copy(d),this.hasAnchored=!0)}this.group.lookAt(this._tmpCamPos);const h=l*(.86+.14*this.fade);this.group.scale.setScalar(h),this.cardMat.opacity=this.fade;let u=!1;for(const d of this.allHitButtons){const p=d.hover>.25;d.hover=mt.lerp(d.hover,0,Math.min(1,t*8)),d.press=mt.lerp(d.press,0,Math.min(1,t*10)),d.mat.opacity=(d.hover*.42+d.press*.55)*this.fade,d.mesh.position.z=d.baseZ-d.press*.008,d.hover>.25!==p&&(u=!0)}u&&this._redrawCard()}}class vg{constructor(t,e={}){this.scene=t,this.callbacks=e,this.group=new ce,this.group.name="SpatialTutorialPanel",this.group.visible=!1,this.scene.add(this.group),this.width=.94,this.height=.64,this.curveRadius=2.1,this.canvas=document.createElement("canvas"),this.canvas.width=1680,this.canvas.height=1144,this.ctx=this.canvas.getContext("2d"),this.texture=new Ri(this.canvas),this.texture.colorSpace=pe,this.texture.anisotropy=8,this.texture.minFilter=rn,this.texture.magFilter=ze,this.isOpen=!1,this.stepIndex=0,this.completedSteps=new Set,this.alreadyCompletedBefore=!1,this.fade=0,this.loadedImages=new Map,this.anchorPos=new E(0,1.44,-1.16),this.hasAnchored=!1,this._tmpCamPos=new E,this._tmpCamDir=new E,this._tmpTargetPos=new E,this._buildCurvedGlass(),this._buildButtons(),this._preloadImages(),this._redrawCanvas()}_preloadImages(){for(const t of De){if(!t.image||this.loadedImages.has(t.image))continue;const e=new Image;e.onload=()=>{this.loadedImages.set(t.image,e),De[this.stepIndex]?.image===t.image&&this._redrawCanvas()},e.src=t.image}}_curveZ(t){const e=this.curveRadius;return e-Math.sqrt(Math.max(.01,e*e-t*t))}_createCurvedPlane(t,e,n=28){const i=new ln(t,e,n,1),r=i.attributes.position;for(let a=0;a<r.count;a++)r.setZ(a,this._curveZ(r.getX(a)));return r.needsUpdate=!0,i.computeVertexNormals(),i}_buildCurvedGlass(){const t=this._createCurvedPlane(this.width,this.height,28);this.panelMat=new Xt({map:this.texture,transparent:!0,opacity:0,side:qt,depthWrite:!1}),this.panelMesh=new Et(t,this.panelMat),this.panelMesh.renderOrder=31,this.panelMesh.userData={kind:"tutorialBody"},this.group.add(this.panelMesh);const e=(n,i)=>{const r=[];for(let a=0;a<=28;a++){const o=-this.width/2+a/28*this.width;r.push(new E(o,n,this._curveZ(o)+i))}return new Yt().setFromPoints(r)};this.frameMat=new Ce({color:16037984,transparent:!0,opacity:0,blending:It,depthWrite:!1}),this.topRim=new He(e(this.height/2,.004),this.frameMat),this.botRim=new He(e(-this.height/2,.004),this.frameMat),this.topRim.renderOrder=32,this.botRim.renderOrder=32,this.group.add(this.topRim,this.botRim)}_buildButtons(){const t=[{id:"skip_top",px:1320,py:28,pw:316,ph:74,color:15895412},{id:"prev",px:44,py:1018,pw:280,ph:90,color:9226751},{id:"skip",px:590,py:1018,pw:500,ph:90,color:15895412},{id:"next",px:1296,py:1018,pw:340,ph:90,color:16765578}];this.buttons=[];for(const e of t){const n=((e.px+e.pw/2)/this.canvas.width-.5)*this.width,i=(.5-(e.py+e.ph/2)/this.canvas.height)*this.height,r=e.pw/this.canvas.width*this.width,a=e.ph/this.canvas.height*this.height,o=this._curveZ(n)+.014,c=new Xt({color:e.color,transparent:!0,opacity:0,side:qt,blending:It,depthWrite:!1}),l=new Et(new ln(r+.016,a+.018),c);l.position.set(n,i,o),l.rotation.y=-Math.asin(mt.clamp(n/this.curveRadius,-.5,.5)),l.renderOrder=34,l.userData={kind:"tutorialButton",buttonId:e.id},this.group.add(l),this.buttons.push({...e,x:n,y:i,w:r,h:a,baseZ:o,mesh:l,mat:c,hover:0,press:0})}}syncState({isOpen:t,stepIndex:e,completedSteps:n,alreadyCompletedBefore:i}){const r=this.isOpen;this.isOpen=!!t,this.stepIndex=mt.clamp(e||0,0,De.length-1),this.completedSteps=n?new Set(n):new Set,this.alreadyCompletedBefore=!!i,this.isOpen&&!r&&(this.hasAnchored=!1);const a=De[this.stepIndex];this.frameMat.color.set(a.accentHex||"#f4b860"),this._redrawCanvas()}getRaycastTargets(){return!this.isOpen||!this.group.visible?[]:[...this.buttons.map(t=>t.mesh),this.panelMesh]}setButtonHover(t){for(const e of this.buttons)e.id===t&&(e.hover=1)}triggerButton(t){const e=this.buttons.find(n=>n.id===t);e&&(e.press=1),t==="prev"?this.callbacks.onPrev?.():t==="next"?this.callbacks.onNext?.():(t==="skip"||t==="skip_top")&&this.callbacks.onSkip?.()}checkFingertipPoke(t){if(!this.isOpen||!this.group.visible||this.fade<.4)return null;const e=t.clone();this.group.worldToLocal(e);for(const n of this.buttons){const i=Math.abs(e.x-n.x),r=Math.abs(e.y-n.y),a=Math.abs(e.z-n.baseZ);if(i<=n.w*.58&&r<=n.h*.7&&a<=.05)return n.id}return null}_roundRect(t,e,n,i,r,a){t.beginPath(),t.moveTo(e+a,n),t.arcTo(e+i,n,e+i,n+r,a),t.arcTo(e+i,n+r,e,n+r,a),t.arcTo(e,n+r,e,n,a),t.arcTo(e,n,e+i,n,a),t.closePath()}_wrapCenteredText(t,e,n,i,r,a){const o=e.split(" "),c=[];let l="";for(let h=0;h<o.length;h++){const u=l+o[h]+" ";t.measureText(u).width>r&&h>0?(c.push(l.trim()),l=o[h]+" "):l=u}l.trim()&&c.push(l.trim()),t.textAlign="center",t.textBaseline="alphabetic",c.forEach((h,u)=>{t.fillText(h,n,i+u*a)})}_redrawCanvas(){const t=this.ctx,e=this.canvas.width,n=this.canvas.height,i=De[this.stepIndex],r=i.accentHex||"#f4b860",a=this.stepIndex===De.length-1;t.clearRect(0,0,e,n),this._roundRect(t,10,10,e-20,n-20,34),t.fillStyle="rgba(5, 8, 16, 0.985)",t.fill(),t.lineWidth=3,t.strokeStyle="rgba(210, 230, 255, 0.28)",t.stroke(),t.textAlign="left",t.textBaseline="middle",t.font='700 28px "JetBrains Mono", monospace',t.fillStyle=r,t.fillText(`${i.number} / ${De.length}`,48,65),t.font='700 42px "Space Grotesk", system-ui, sans-serif',t.fillStyle="#ffffff",t.fillText(i.title,168,66),this._drawCanvasButton(t,this.buttons[0],{label:this.alreadyCompletedBefore?"SKIP (DONE) ✕":"SKIP ✕",fill:"rgba(239, 125, 100, 0.26)",stroke:"rgba(255, 168, 146, 0.9)",textColor:"#ffffff",fontSize:25});const o=44,c=122,l=e-88,h=696;t.save(),this._roundRect(t,o,c,l,h,24),t.clip(),t.fillStyle="#060b16",t.fillRect(o,c,l,h);const u=this.loadedImages.get(i.image);if(u){const d=u.width/u.height,p=l/h;let g=l,_=h,m=o,f=c;d>p?(_=l/d,f=c+(h-_)/2):(g=h*d,m=o+(l-g)/2),t.drawImage(u,m,f,g,_)}t.restore(),this._roundRect(t,o,c,l,h,24),t.lineWidth=2.4,t.strokeStyle="rgba(208, 228, 255, 0.22)",t.stroke(),t.font='600 34px "Space Grotesk", system-ui, sans-serif',t.fillStyle="#ffffff",this._wrapCenteredText(t,i.instruction,e/2,878,e-130,48),this._drawCanvasButton(t,this.buttons[1],{label:"← BACK",fill:this.stepIndex===0?"rgba(255, 255, 255, 0.04)":"rgba(255, 255, 255, 0.12)",stroke:this.stepIndex===0?"rgba(255, 255, 255, 0.14)":"rgba(220, 236, 255, 0.5)",textColor:this.stepIndex===0?"rgba(200, 215, 238, 0.38)":"#ffffff",fontSize:28}),this._drawCanvasButton(t,this.buttons[2],{label:this.alreadyCompletedBefore?"SKIP (ALREADY DONE)":"SKIP TUTORIAL",fill:"rgba(239, 125, 100, 0.20)",stroke:"rgba(255, 168, 146, 0.78)",textColor:"#fff0eb",fontSize:26}),this._drawCanvasButton(t,this.buttons[3],{label:a?"START ✓":"NEXT →",fill:"rgba(244, 184, 96, 0.34)",stroke:"rgba(255, 224, 158, 0.96)",textColor:"#ffffff",fontSize:30}),this.texture.needsUpdate=!0}_drawCanvasButton(t,e,{label:n,fill:i,stroke:r,textColor:a,fontSize:o=26}){this._roundRect(t,e.px,e.py,e.pw,e.ph,20),t.fillStyle=i,t.fill(),t.lineWidth=2.8,t.strokeStyle=r,t.stroke(),t.font=`700 ${o}px "JetBrains Mono", monospace`,t.fillStyle=a,t.textAlign="center",t.textBaseline="middle",t.fillText(n,e.px+e.pw/2,e.py+e.ph/2+1)}update(t,e,n,i,r=!1){const o=i&&this.isOpen?1:0;this.fade=mt.lerp(this.fade,o,Math.min(1,t*6));const c=this.fade>.01;if(this.group.visible=c,!c)return;if(n.getWorldPosition(this._tmpCamPos),n.getWorldDirection(this._tmpCamDir),!this.hasAnchored){const h=this._tmpCamDir.clone();h.y=0,h.lengthSq()<.001?h.set(0,0,-1):h.normalize(),this.anchorPos.copy(this._tmpCamPos).addScaledVector(h,1.24),this.anchorPos.y=mt.clamp(this._tmpCamPos.y-.04,1.26,1.62),this.group.position.copy(this.anchorPos),this.hasAnchored=!0}this._tmpTargetPos.copy(this.anchorPos),r&&(this._tmpTargetPos.y+=.42),this.group.position.lerp(this._tmpTargetPos,Math.min(1,t*5)),this.group.lookAt(this._tmpCamPos);const l=.9+.1*this.fade;this.group.scale.setScalar(l),this.panelMat.opacity=this.fade,this.frameMat.opacity=this.fade*.72;for(const h of this.buttons)h.hover=mt.lerp(h.hover,0,Math.min(1,t*8)),h.press=mt.lerp(h.press,0,Math.min(1,t*10)),h.mat.opacity=(h.hover*.45+h.press*.55)*this.fade,h.mesh.position.z=h.baseZ-h.press*.008}}const al=[["wrist","thumb-metacarpal"],["thumb-metacarpal","thumb-proximal"],["thumb-proximal","thumb-distal"],["thumb-distal","thumb-tip"],["wrist","index-finger-metacarpal"],["index-finger-metacarpal","index-finger-proximal"],["index-finger-proximal","index-finger-intermediate"],["index-finger-intermediate","index-finger-distal"],["index-finger-distal","index-finger-tip"],["wrist","middle-finger-metacarpal"],["middle-finger-metacarpal","middle-finger-proximal"],["middle-finger-proximal","middle-finger-intermediate"],["middle-finger-intermediate","middle-finger-distal"],["middle-finger-distal","middle-finger-tip"],["wrist","ring-finger-metacarpal"],["ring-finger-metacarpal","ring-finger-proximal"],["ring-finger-proximal","ring-finger-intermediate"],["ring-finger-intermediate","ring-finger-distal"],["ring-finger-distal","ring-finger-tip"],["wrist","pinky-finger-metacarpal"],["pinky-finger-metacarpal","pinky-finger-proximal"],["pinky-finger-proximal","pinky-finger-intermediate"],["pinky-finger-intermediate","pinky-finger-distal"],["pinky-finger-distal","pinky-finger-tip"]],Cs=["wrist","thumb-metacarpal","thumb-proximal","thumb-distal","thumb-tip","index-finger-metacarpal","index-finger-proximal","index-finger-intermediate","index-finger-distal","index-finger-tip","middle-finger-metacarpal","middle-finger-proximal","middle-finger-intermediate","middle-finger-distal","middle-finger-tip","ring-finger-metacarpal","ring-finger-proximal","ring-finger-intermediate","ring-finger-distal","ring-finger-tip","pinky-finger-metacarpal","pinky-finger-proximal","pinky-finger-intermediate","pinky-finger-distal","pinky-finger-tip"],Lr=.36,xg=.36;class Sg{constructor(t,e,n,i,r,a,o,c={}){this.renderer=t,this.scene=e,this.camera=n,this.solarSystem=i,this.hologramPanel=r,this.spatialDock=a,this.spatialTutorial=null,this.audio=o,this.callbacks=c,this.hands=[],this.controllers=[],this.raycaster=new Ol,this.raycaster.far=8,this.tempMatrix=new $t,this.twoHandZoom={active:!1,initialDist:.25,initialScale:1},this.twoControllerZoom={active:!1,initialDist:.25,initialScale:1},this.twoHandSystemGrab={active:!1,prevMid:new E},this.wristAnchorHandIndex=-1,this.prevMenuBtnPressed=[!1,!1],this.lastLockHintAt=0,this._buildZoomVisuals();for(let l=0;l<2;l++)this._initController(l),this._initHand(l);this._vA=new E,this._vB=new E,this._vC=new E,this._vD=new E,this._vE=new E,this._rayOrigin=new E,this._rayDir=new E,this._camPos=new E,this._camFwd=new E}_buildZoomVisuals(){const t=new Yt().setFromPoints([new E,new E]);this.zoomBeamMat=new Ce({color:16765578,transparent:!0,opacity:0,blending:It,depthWrite:!1}),this.zoomBeam=new He(t,this.zoomBeamMat),this.zoomBeam.frustumCulled=!1,this.zoomBeam.visible=!1,this.scene.add(this.zoomBeam),this.scaleCanvas=document.createElement("canvas"),this.scaleCanvas.width=256,this.scaleCanvas.height=96,this.scaleCtx=this.scaleCanvas.getContext("2d"),this.scaleTex=new Ri(this.scaleCanvas),this.scaleTex.colorSpace=pe,this.scaleSpriteMat=new Hs({map:this.scaleTex,transparent:!0,opacity:0,depthWrite:!1}),this.scaleSprite=new va(this.scaleSpriteMat),this.scaleSprite.scale.set(.15,.056,1),this.scaleSprite.visible=!1,this.scene.add(this.scaleSprite),this.lastRenderedScaleText=""}_updateScaleBadge(t,e,n){if(this.scaleSprite.visible=n,!n)return;this.scaleSprite.position.copy(e),this.scaleSprite.position.y+=.06,this.scaleSpriteMat.opacity=.94;const i=`ZOOM ${t.toFixed(2)}×`;if(i!==this.lastRenderedScaleText){this.lastRenderedScaleText=i;const r=this.scaleCtx;r.clearRect(0,0,256,96),r.fillStyle="rgba(8, 14, 26, 0.88)",r.strokeStyle="rgba(255, 212, 138, 0.88)",r.lineWidth=4,r.beginPath(),r.roundRect(8,12,240,72,20),r.fill(),r.stroke(),r.font='700 32px "JetBrains Mono", monospace',r.fillStyle="#ffe5b4",r.textAlign="center",r.textBaseline="middle",r.fillText(i,128,49),this.scaleTex.needsUpdate=!0}}_initHand(t){const e=this.renderer.xr.getHand(t);this.scene.add(e);const n=new ce;n.visible=!1,this.scene.add(n);const i=new Et(new Ue(.006,.0115,24),new Xt({color:9229055,transparent:!0,opacity:.82,side:qt,blending:It,depthWrite:!1}));n.add(i);const r=new Et(new Ue(.01,.0155,28),new Xt({color:16765578,transparent:!0,opacity:0,side:qt,blending:It,depthWrite:!1}));n.add(r);const a=new Float32Array(al.length*2*3),o=new Yt;o.setAttribute("position",new fe(a,3));const c=new Ce({color:10213119,transparent:!0,opacity:.24,blending:It,depthWrite:!1}),l=new Ll(o,c);l.frustumCulled=!1,n.add(l);const h=new Be(.0038,8,6),u=new Xt({color:14216959,transparent:!0,opacity:.36,blending:It,depthWrite:!1}),d=new Il(h,u,Cs.length);d.frustumCulled=!1,n.add(d);const p=new Yt().setFromPoints([new E,new E(0,0,-1)]),g=new Ce({color:8177407,transparent:!0,opacity:.82,blending:It,depthWrite:!1}),_=new He(p,g);_.frustumCulled=!1,_.visible=!1,_.renderOrder=35,this.scene.add(_);const m=new ce;m.visible=!1,m.renderOrder=36;const f=new Xt({color:9229055,transparent:!0,opacity:.92,side:qt,blending:It,depthWrite:!1}),b=new Et(new Ue(.007,.013,28),f);b.renderOrder=36;const T=new Xt({color:16777215,transparent:!0,opacity:.96,side:qt,depthWrite:!1}),v=new Et(new Ki(.0045,20),T);v.renderOrder=37,m.add(b,v),this.scene.add(m);const R={index:t,xrHand:e,connected:!1,handedness:t===0?"left":"right",visGroup:n,indexTipRing:i,middlePinchRing:r,boneLines:l,bonePositions:a,jointInstanced:d,jointMat:u,boneMat:c,handRayLine:_,handRayMat:g,handCursorGroup:m,cursorRingMat:f,smoothedRayDir:new E(0,0,-1),hasSmoothedRay:!1,rayOverUI:!1,rayHitButton:null,consumedPinchForUI:!1,lastRayClickTime:-1e3,inputSource:null,tracked:!1,readyForInteraction:!1,visibleTime:0,lostTime:0,frozenTime:0,hasSmoothedPose:!1,hasLastRawPose:!1,handScale:1,rawThumbTip:new E,rawIndexTip:new E,rawMiddleTip:new E,rawWristPos:new E,prevRawThumbTip:new E,prevRawIndexTip:new E,prevRawWristPos:new E,isMiddlePinching:!1,isIndexPinching:!1,wasIndexPinching:!1,isFistGrabbing:!1,middlePinchStrength:0,indexPinchStrength:0,grabMode:"none",grabbedPlanetId:null,grabOffsetWorld:new E,prevHandPos:new E,throwSamples:[],lastPokeTime:-1e3,lastPokedKey:null,thumbTip:new E,indexTip:new E,middleTip:new E,wristPos:new E,indexPinchPoint:new E,middlePinchPoint:new E,rawIndexPinchPoint:new E};e.addEventListener("connected",w=>{const P=!!(w.data&&w.data.hand);R.inputSource=P?w.data:null,R.connected=P,P&&w.data?.handedness&&(R.handedness=w.data.handedness),P?this.callbacks.onHandStatus?.(!0):this._resetHandHiddenState(R,!1)}),e.addEventListener("disconnected",()=>{if(R.inputSource=null,R.connected=!1,R.frozenTime=0,R.hasLastRawPose=!1,e.joints)for(const w in e.joints)e.joints[w]&&(e.joints[w].visible=!1);this._resetHandHiddenState(R,!1)}),this.hands.push(R)}_initController(t){const e=this.renderer.xr.getController(t);this.scene.add(e);const n=new Yt().setFromPoints([new E(0,0,0),new E(0,0,-2.5)]),i=new Ce({color:9226751,transparent:!0,opacity:.72,blending:It,depthWrite:!1}),r=new He(n,i);r.frustumCulled=!1,r.visible=!1,r.renderOrder=35,e.add(r);const a=new Xt({color:9226751,transparent:!0,opacity:.65,blending:It,depthWrite:!1}),o=new Et(new Be(.011,14,12),a);o.visible=!1,o.renderOrder=35,e.add(o);const c=new ce;c.visible=!1,c.renderOrder=36;const l=new Xt({color:9229055,transparent:!0,opacity:.94,side:qt,blending:It,depthWrite:!1}),h=new Et(new Ue(.008,.0145,28),l);h.renderOrder=36;const u=new Et(new Ki(.0048,20),new Xt({color:16777215,transparent:!0,opacity:.96,side:qt,depthWrite:!1}));u.renderOrder=37,c.add(h,u),this.scene.add(c);const d={index:t,controller:e,rayLine:r,rayMat:i,gripOrb:o,gripOrbMat:a,cursorGroup:c,cursorRingMat:l,inputSource:null,isGamepadController:!1,tracked:!1,squeezing:!1,grabMode:"none",grabByRay:!1,grabRayDist:1,grabOffsetWorld:new E,grabbedPlanetId:null,prevPos:new E,worldPos:new E,throwSamples:[]};e.addEventListener("connected",p=>{d.inputSource=p.data,d.isGamepadController=!!(p.data&&!p.data.hand),d.tracked=!1,r.visible=!1,o.visible=!1,c.visible=!1,d.isGamepadController&&this.callbacks.onHandStatus?.(!0)}),e.addEventListener("disconnected",()=>{d.inputSource=null,d.isGamepadController=!1,d.tracked=!1,d.squeezing=!1,r.visible=!1,o.visible=!1,c.visible=!1,d.grabbedPlanetId&&(this.solarSystem.releasePlanet(d.grabbedPlanetId),d.grabbedPlanetId=null),d.grabMode="none",d.throwSamples=[],this._refreshSystemGrabFlag()}),e.addEventListener("selectstart",()=>{if(d.isGamepadController)d.tracked&&this._onControllerTrigger(d);else{const p=this.hands[t];p&&p.readyForInteraction&&p.rayHitButton&&this._fireRayUIButton(p)}}),e.addEventListener("squeezestart",()=>{!d.isGamepadController||!d.tracked||this._onControllerSqueezeStart(d)}),e.addEventListener("squeezeend",()=>{d.isGamepadController&&this._onControllerSqueezeEnd(d)}),this.controllers.push(d)}setSpatialTutorial(t){this.spatialTutorial=t}_fireRayUIButton(t){const e=performance.now();if(!t.readyForInteraction||!t.rayHitButton||e-t.lastRayClickTime<380)return!1;t.lastRayClickTime=e,t.consumedPinchForUI=!0;const{kind:n,buttonId:i}=t.rayHitButton;return n==="wristButton"?this.wristAnchorHandIndex>=0&&this.hands[this.wristAnchorHandIndex]?.readyForInteraction?(this.spatialDock.toggleXRMenu(this.camera,"hand"),this.audio.playButtonClick(),!0):!1:n==="tutorialButton"&&this.spatialTutorial?(this.spatialTutorial.triggerButton(i),this.audio.playButtonClick(),!0):n==="panelButton"?(this.hologramPanel.triggerButton(i),this.audio.playButtonClick(),this.callbacks.onPanelButtonUsed?.(i),!0):n==="dockButton"?(this.spatialDock.triggerButton(i),this.audio.playButtonClick(),!0):!1}_computeHandPointerRay(t,e,n,i){let r=!1;const a=this._vD,o=this._vE,c=this.controllers[t.index],l=c?.controller;if(l&&l.visible&&!c.isGamepadController&&(l.updateMatrixWorld(!0),a.setFromMatrixPosition(l.matrixWorld),a.lengthSq()>1e-4&&a.distanceTo(t.wristPos)<.36&&(this.tempMatrix.identity().extractRotation(l.matrixWorld),o.set(0,0,-1).applyMatrix4(this.tempMatrix).normalize(),r=!0)),!r){const h=t.xrHand.joints,u=h?.["index-finger-metacarpal"]?.visible?h["index-finger-metacarpal"]:h?.wrist;if(!u||!u.visible||(u.getWorldPosition(this._vA),a.copy(t.indexPinchPoint),o.subVectors(t.indexTip,this._vA),o.lengthSq()<1e-5))return!1;o.normalize()}if(e.copy(a),!t.hasSmoothedRay)t.smoothedRayDir.copy(o),t.hasSmoothedRay=!0;else{const h=t.isIndexPinching||t.indexPinchStrength>=.72?2.2:t.indexPinchStrength>=.45?6:18,u=1-Math.exp(-h*Math.max(i,.004));t.smoothedRayDir.lerp(o,u).normalize()}return n.copy(t.smoothedRayDir),!0}_processHandRaycasting(t){const e=[...this.spatialTutorial?this.spatialTutorial.getRaycastTargets():[],...this.hologramPanel.getRaycastTargets(),...this.spatialDock.getRaycastTargets()];this.camera.getWorldPosition(this._camPos);for(const n of this.hands){if(n.rayOverUI=!1,n.rayHitButton=null,!n.readyForInteraction||!e.length||n.grabMode!=="none"||n.isMiddlePinching||this.twoHandZoom.active){n.handRayLine.visible=!1,n.handCursorGroup.visible=!1,n.tracked||(n.hasSmoothedRay=!1);continue}if(!this._computeHandPointerRay(n,this._rayOrigin,this._rayDir,t)){n.handRayLine.visible=!1,n.handCursorGroup.visible=!1;continue}this.raycaster.ray.origin.copy(this._rayOrigin),this.raycaster.ray.direction.copy(this._rayDir);const i=this.raycaster.intersectObjects(e,!1).filter(l=>!(l.object.userData?.kind==="wristButton"&&n.index===this.wristAnchorHandIndex));if(!i.length){n.handRayLine.visible=!1,n.handCursorGroup.visible=!1;continue}const r=i.find(l=>l.object.userData?.kind==="wristButton"||l.object.userData?.kind==="tutorialButton"||l.object.userData?.kind==="panelButton"||l.object.userData?.kind==="dockButton"),o=(r||i[0]).point;n.rayOverUI=!0;const c=n.handRayLine.geometry.attributes.position;if(c.setXYZ(0,this._rayOrigin.x,this._rayOrigin.y,this._rayOrigin.z),c.setXYZ(1,o.x,o.y,o.z),c.needsUpdate=!0,n.handRayLine.visible=!0,this._vC.subVectors(this._camPos,o).normalize(),n.handCursorGroup.position.copy(o).addScaledVector(this._vC,.005),n.handCursorGroup.lookAt(this._camPos),n.handCursorGroup.visible=!0,r){const{kind:l,buttonId:h}=r.object.userData;n.rayHitButton={kind:l,buttonId:h},l==="wristButton"?this.spatialDock.setWristButtonHover():l==="tutorialButton"&&this.spatialTutorial?this.spatialTutorial.setButtonHover(h):l==="panelButton"?this.hologramPanel.setButtonHover(h):l==="dockButton"&&this.spatialDock.setButtonHover(h),n.handRayMat.color.setHex(16767630),n.cursorRingMat.color.setHex(16767630),n.handCursorGroup.scale.setScalar(1.35),n.isIndexPinching&&!n.wasIndexPinching&&this._fireRayUIButton(n)}else n.handRayMat.color.setHex(8177407),n.cursorRingMat.color.setHex(9229055),n.handCursorGroup.scale.setScalar(1),n.isIndexPinching&&!n.wasIndexPinching&&(n.consumedPinchForUI=!0)}}_recordThrowSample(t,e){const n=performance.now();for(t.push({t:n,pos:e.clone()});t.length>2&&n-t[0].t>180;)t.shift()}_computeThrowVelocity(t){if(!t||t.length<2)return new E;const e=t[t.length-1];let n=new E,i=0;const r=t[0],a=(e.t-r.t)/1e3;if(a>.015){const o=e.pos.clone().sub(r.pos).divideScalar(a);o.length()>i&&(i=o.length(),n.copy(o))}for(let o=1;o<t.length;o++){const c=t[o-1],l=t[o];if(e.t-l.t>150)continue;const h=(l.t-c.t)/1e3;if(h<.008)continue;const u=l.pos.clone().sub(c.pos).divideScalar(h);u.length()>i&&(i=u.length(),n.copy(u))}return n}_triggerPlanetThrowStick(t,e){const n=this.solarSystem.getBodyById(t);if(!n)return;const i=this.solarSystem.throwPlanet(t,e,this.camera);this.audio.playThrowReveal(n.index),this.callbacks.onPlanetThrown?.(n,i),this._setStatus(`${n.data.name.toUpperCase()} PINNED ON LEFT · POINT AT PANEL & CLICK CLOSE`)}_notifyAreaLocked(){const t=performance.now();t-this.lastLockHintAt<900||(this.lastLockHintAt=t,this.solarSystem.pulseLockedFeedback(),this._setStatus("SOLAR SYSTEM AREA LOCKED · CLICK UNLOCK TO MOVE"))}_getControllerHits(t){t.controller.updateMatrixWorld(!0),this.tempMatrix.identity().extractRotation(t.controller.matrixWorld),this.raycaster.ray.origin.setFromMatrixPosition(t.controller.matrixWorld),this.raycaster.ray.direction.set(0,0,-1).applyMatrix4(this.tempMatrix);const e=[...this.spatialTutorial?this.spatialTutorial.getRaycastTargets():[],...this.hologramPanel.getRaycastTargets(),...this.spatialDock.getRaycastTargets(),...this.solarSystem.getInteractiveMeshes()];return this.raycaster.intersectObjects(e,!1)}_onControllerTrigger(t){const e=this._getControllerHits(t);if(!e.length)return;const i=(e.find(c=>c.object.userData?.kind==="wristButton"||c.object.userData?.kind==="tutorialButton"||c.object.userData?.kind==="panelButton"||c.object.userData?.kind==="dockButton")||e[0]).object,{kind:r,buttonId:a,bodyId:o}=i.userData||{};r==="wristButton"?this.wristAnchorHandIndex>=0&&(this.spatialDock.toggleXRMenu(this.camera,"hand"),this.audio.playButtonClick()):r==="tutorialButton"&&this.spatialTutorial?(this.spatialTutorial.triggerButton(a),this.audio.playButtonClick()):r==="panelButton"?(this.hologramPanel.triggerButton(a),this.audio.playButtonClick(),this.callbacks.onPanelButtonUsed?.(a)):r==="dockButton"?(this.spatialDock.triggerButton(a),this.audio.playButtonClick()):(r==="planet"||r==="axis")&&this._triggerPlanetPokeSelectOnly(o)}_onControllerSqueezeStart(t){if(t.squeezing)return;t.squeezing=!0,t.controller.updateMatrixWorld(!0),t.controller.getWorldPosition(t.prevPos),t.worldPos.copy(t.prevPos),t.throwSamples=[];const e=this.controllers.find(l=>l!==t&&l.isGamepadController);if(e&&e.squeezing&&e.grabMode!=="planet"){e.grabMode="zoom",t.grabMode="zoom",this._refreshSystemGrabFlag();return}const n=.16*Math.max(.8,Math.min(1.6,this.solarSystem.currentScale)),i=this.solarSystem.findNearestAxisHandle(t.worldPos,n),r=i?null:this.solarSystem.findNearestBodyTouch(t.worldPos,.085);let a=i?.record||(r&&!r.record.isStar?r.record:null),o=!1,c=.5;if(!a){const h=this._getControllerHits(t).find(u=>(u.object.userData?.kind==="axis"||u.object.userData?.kind==="planet")&&u.object.userData.bodyId!=="sun");h&&(a=this.solarSystem.getBodyById(h.object.userData.bodyId),o=!0,c=mt.clamp(h.distance,.35,3.6))}if(a&&a.state!=="grabbed"){t.grabMode="planet",t.grabbedPlanetId=a.id,t.grabByRay=o,t.grabRayDist=c,a.mesh.getWorldPosition(this._vA),t.grabOffsetWorld.subVectors(this._vA,t.worldPos),o||t.grabOffsetWorld.clampLength(0,a.data.radius*this.solarSystem.currentScale*(a.currentPlanetScale||1)*1.25),this._recordThrowSample(t.throwSamples,this._vA),this.solarSystem.selectBody(a.id),this.solarSystem.grabPlanet(a.id),this.solarSystem.orbitsPaused||this.callbacks.onAutoLockArea?.(),this.audio.playGrab(!0),this._setStatus(`HOLDING ${a.data.name.toUpperCase()} — THROW IT AWAY TO OPEN NASA UI`);return}if(this.solarSystem.areaLocked){t.grabMode="lockedWait";return}t.grabMode="system",this._refreshSystemGrabFlag(),this.audio.playGrab(!1),this._setStatus("MOVING SOLAR SYSTEM — RELEASE WHILE PLAYING TO LOCK AREA")}_onControllerSqueezeEnd(t){if(!(!t.squeezing&&t.grabMode==="none")){if(t.squeezing=!1,t.grabMode==="planet"&&t.grabbedPlanetId){const e=this._computeThrowVelocity(t.throwSamples);e.length()>=xg?this._triggerPlanetThrowStick(t.grabbedPlanetId,e):(this.solarSystem.releasePlanet(t.grabbedPlanetId),this.audio.playRelease(),this._setStatus("PLANET RETURNING TO ORBIT · FLICK & RELEASE SIDE GRIP TO THROW")),t.grabbedPlanetId=null}else if(t.grabMode==="system")t.grabMode="none",this._refreshSystemGrabFlag(),this.audio.playRelease(),this.solarSystem.orbitsPaused||this.callbacks.onAutoLockArea?.();else if(t.grabMode==="lockedWait")this._notifyAreaLocked();else if(t.grabMode==="zoom"){this.twoControllerZoom.active=!1;const e=this.controllers.find(n=>n!==t);e&&e.grabMode==="zoom"&&(e.grabMode="none")}t.grabMode="none",t.grabByRay=!1,t.throwSamples=[],this._refreshSystemGrabFlag()}}_triggerPlanetPokeSelectOnly(t){const e=this.solarSystem.getBodyById(t);e&&(this.solarSystem.selectBody(t),this.solarSystem.triggerPokeEffect(t),this.audio.playPoke(e.index),this.callbacks.onPlanetSelectedOnly?.(e),this._setStatus(this.solarSystem.orbitsPaused?`SELECTED ${e.data.name.toUpperCase()} · USE SIZE + / − OR THROW TO OPEN UI`:`${e.data.name.toUpperCase()} · GRAB & THROW IT TO OPEN NASA INFO UI`))}_setStatus(t){this.spatialDock.setStatusText(t),this.callbacks.onStatusText?.(t)}_releaseHandGrabs(t,e=!0){if(t.grabMode==="planet"&&t.grabbedPlanetId){const n=e?this._computeThrowVelocity(t.throwSamples):new E;e&&n.length()>=Lr?this._triggerPlanetThrowStick(t.grabbedPlanetId,n):(this.solarSystem.releasePlanet(t.grabbedPlanetId),this.audio.playRelease()),t.grabbedPlanetId=null}else t.grabMode==="system"&&!this.solarSystem.orbitsPaused&&this.callbacks.onAutoLockArea?.();t.grabMode="none",t.throwSamples=[],t.isMiddlePinching=!1,t.isIndexPinching=!1,t.wasIndexPinching=!1,t.consumedPinchForUI=!1,t.isFistGrabbing=!1,this._refreshSystemGrabFlag()}_resetHandHiddenState(t,e=!1){t.tracked=!1,t.readyForInteraction=!1,t.visibleTime=0,t.hasSmoothedPose=!1,t.hasSmoothedRay=!1,t.rayOverUI=!1,t.rayHitButton=null,t.lastPokedKey=null,t.visGroup.visible=!1,t.handRayLine.visible=!1,t.handCursorGroup.visible=!1,t.grabMode!=="none"?this._releaseHandGrabs(t,e):(t.isMiddlePinching=!1,t.isIndexPinching=!1,t.wasIndexPinching=!1,t.consumedPinchForUI=!1,t.isFistGrabbing=!1,t.indexPinchStrength=0,t.middlePinchStrength=0,t.throwSamples=[])}_refreshSystemGrabFlag(){const t=this.hands.some(e=>e.grabMode==="system")||this.controllers.some(e=>e.grabMode==="system");this.solarSystem.systemGrabbed=t}_adaptiveSmoothVec(t,e,n,i){if(i){t.copy(e);return}const r=Math.max(n,.004),a=e.distanceTo(t)/r,o=mt.clamp(15+a*42,15,58),c=1-Math.exp(-o*r);t.lerp(e,c)}_sampleHand(t,e,n,i,r){const a=t.connected&&!!t.inputSource?.hand&&t.xrHand.visible&&(!r||r.has(t.inputSource)),o=t.xrHand.joints,c=o?.wrist,l=o?.["thumb-tip"],h=o?.["index-finger-tip"],u=o?.["middle-finger-tip"];let d=a&&!!(c&&c.visible&&l&&l.visible&&h&&h.visible&&u&&u.visible);if(d&&n&&i&&typeof n.getJointPose=="function")try{const x=t.inputSource.hand,I=["wrist","thumb-tip","index-finger-tip","middle-finger-tip"];for(const F of I){const O=x.get(F),H=O?n.getJointPose(O,i):null;if(!H||H.emulatedPosition){d=!1;break}}}catch{}if(d){l.getWorldPosition(t.rawThumbTip),h.getWorldPosition(t.rawIndexTip),u.getWorldPosition(t.rawMiddleTip),c.getWorldPosition(t.rawWristPos);const x=t.rawWristPos.distanceTo(t.rawIndexTip),I=t.rawWristPos.lengthSq()>.001,F=t.rawWristPos.distanceTo(this._camPos);this._vA.subVectors(t.rawWristPos,this._camPos);const O=F>.001?this._vA.dot(this._camFwd)/F:-1;I&&x>=.04&&x<=.36&&F>=.06&&F<=1.25&&O>=.05||(d=!1)}if(d&&(t.hasLastRawPose&&(t.rawWristPos.distanceTo(t.prevRawWristPos)+t.rawIndexTip.distanceTo(t.prevRawIndexTip)+t.rawThumbTip.distanceTo(t.prevRawThumbTip)<15e-6?(t.frozenTime+=e,t.frozenTime>.3&&(d=!1)):t.frozenTime=0),t.hasLastRawPose=!0,t.prevRawWristPos.copy(t.rawWristPos),t.prevRawIndexTip.copy(t.rawIndexTip),t.prevRawThumbTip.copy(t.rawThumbTip)),!d){t.lostTime+=e;const x=t.grabMode==="planet"&&t.lostTime<=.14&&this._computeThrowVelocity(t.throwSamples).length()>=Lr;this._resetHandHiddenState(t,x);return}const p=!t.hasSmoothedPose;t.tracked=!0,t.lostTime=0,t.visibleTime+=e,t.readyForInteraction=t.visibleTime>=.12,t.visGroup.visible=!0,t.wasIndexPinching=t.isIndexPinching,this._adaptiveSmoothVec(t.thumbTip,t.rawThumbTip,e,p),this._adaptiveSmoothVec(t.indexTip,t.rawIndexTip,e,p),this._adaptiveSmoothVec(t.middleTip,t.rawMiddleTip,e,p),this._adaptiveSmoothVec(t.wristPos,t.rawWristPos,e,p),t.hasSmoothedPose=!0,t.indexPinchPoint.copy(t.thumbTip).add(t.indexTip).multiplyScalar(.5),t.middlePinchPoint.copy(t.thumbTip).add(t.middleTip).multiplyScalar(.5),t.rawIndexPinchPoint.copy(t.rawThumbTip).add(t.rawIndexTip).multiplyScalar(.5);const g=o?.["middle-finger-metacarpal"];if(g?.visible){g.getWorldPosition(this._vA);const x=t.rawWristPos.distanceTo(this._vA);if(x>.045&&x<.15){const I=mt.clamp(x/.085,.78,1.25);t.handScale=p?I:mt.lerp(t.handScale,I,Math.min(1,e*6))}}const _=t.handScale,m=t.thumbTip.distanceTo(t.indexTip),f=t.thumbTip.distanceTo(t.middleTip);t.indexPinchStrength=mt.clamp(1-(m-.02*_)/(.055*_),0,1),t.middlePinchStrength=mt.clamp(1-(f-.02*_)/(.055*_),0,1);const b=f<.028*_&&f<=m+.008*_,T=f>.043*_;!t.isMiddlePinching&&b&&t.grabMode==="none"&&t.readyForInteraction?t.isMiddlePinching=!0:t.isMiddlePinching&&T&&(t.isMiddlePinching=!1);const v=m<.026*_&&!t.isMiddlePinching&&m<f+.004*_&&t.readyForInteraction,R=m>.039*_;!t.isIndexPinching&&v?t.isIndexPinching=!0:t.isIndexPinching&&R&&(t.isIndexPinching=!1,t.consumedPinchForUI=!1);const w=o?.["ring-finger-tip"],P=o?.["pinky-finger-tip"],C=g?.visible?g:c;let M=!1;if(t.readyForInteraction&&w?.visible&&P?.visible&&C?.visible){C.getWorldPosition(this._vA);const x=t.indexTip.distanceTo(this._vA),I=t.middleTip.distanceTo(this._vA);w.getWorldPosition(this._vB),P.getWorldPosition(this._vC);const F=this._vB.distanceTo(this._vA),O=this._vC.distanceTo(this._vA),H=(x+I+F+O)*.25,Z=(t.isFistGrabbing?.086:.066)*_;M=H<Z&&!t.isMiddlePinching}t.isFistGrabbing=M,this._updateHandVisuals(t,o)}_updateHandVisuals(t,e){const n=mt.clamp(t.visibleTime/.14,0,1);t.indexTipRing.position.copy(t.indexTip),t.indexTipRing.lookAt(this._camPos);const i=t.isIndexPinching?.65:1+t.indexPinchStrength*.22;t.indexTipRing.scale.setScalar(i),t.indexTipRing.material.opacity=.8*n,t.indexTipRing.material.color.setHex(t.grabMode==="planet"?16769184:t.isIndexPinching?7136255:9229055),t.middlePinchRing.position.copy(t.middlePinchPoint),t.middlePinchRing.lookAt(this._camPos);const r=t.isMiddlePinching||t.middlePinchStrength>.45,a=this.twoHandZoom.active?.96:t.isMiddlePinching?.52:r?(t.middlePinchStrength-.45)*.5:0;t.middlePinchRing.material.opacity=a*n,t.middlePinchRing.scale.setScalar(this.twoHandZoom.active?1.55:t.isMiddlePinching?1.15:.9),t.jointMat.opacity=.32*n,t.boneMat.opacity=.22*n,this._jointDummy||(this._jointDummy=new ve);const o=this._jointDummy;for(let l=0;l<Cs.length;l++){const h=e[Cs[l]];if(h&&h.visible)if(h.getWorldPosition(o.position),o.position.distanceTo(t.rawWristPos)<.36){const u=Cs[l].endsWith("-tip");o.scale.setScalar(u?1.15:.78)}else o.scale.setScalar(1e-4);else o.scale.setScalar(1e-4);o.updateMatrix(),t.jointInstanced.setMatrixAt(l,o.matrix)}t.jointInstanced.instanceMatrix.needsUpdate=!0;let c=0;for(const[l,h]of al){const u=e[l],d=e[h];let p=!1;if(u?.visible&&d?.visible&&(u.getWorldPosition(this._vA),d.getWorldPosition(this._vB),this._vA.distanceTo(t.rawWristPos)<.36&&this._vB.distanceTo(t.rawWristPos)<.36&&(p=!0)),p)t.bonePositions[c++]=this._vA.x,t.bonePositions[c++]=this._vA.y,t.bonePositions[c++]=this._vA.z,t.bonePositions[c++]=this._vB.x,t.bonePositions[c++]=this._vB.y,t.bonePositions[c++]=this._vB.z;else for(let g=0;g<6;g++)t.bonePositions[c++]=0}t.boneLines.geometry.attributes.position.needsUpdate=!0}_syncControllerTracking(t,e,n){for(const i of this.controllers){if(!i.isGamepadController||!i.inputSource){i.tracked=!1,i.rayLine.visible=!1,i.gripOrb.visible=!1,i.cursorGroup.visible=!1;continue}let r=i.controller.visible&&(!n||n.has(i.inputSource));if(r&&t&&e&&i.inputSource.targetRaySpace)try{const a=t.getPose(i.inputSource.targetRaySpace,e);(!a||a.emulatedPosition)&&(r=!1)}catch{}i.tracked=r,r||(i.rayLine.visible=!1,i.gripOrb.visible=!1,i.cursorGroup.visible=!1,(i.squeezing||i.grabMode!=="none")&&this._onControllerSqueezeEnd(i))}}update(t,e,n){if(!n){this.zoomBeam.visible=!1,this.scaleSprite.visible=!1,this.wristAnchorHandIndex=-1,this.spatialDock.setWristButtonPose({visible:!1}),this.spatialDock.setXRMenuOpen(!1);for(const o of this.hands)this._resetHandHiddenState(o,!1);for(const o of this.controllers)o.tracked=!1,o.rayLine.visible=!1,o.gripOrb.visible=!1,o.cursorGroup.visible=!1;return}this.camera.getWorldPosition(this._camPos),this.camera.getWorldDirection(this._camFwd);const i=typeof this.renderer.xr.getFrame=="function"?this.renderer.xr.getFrame():null,r=typeof this.renderer.xr.getReferenceSpace=="function"?this.renderer.xr.getReferenceSpace():null;let a=null;if(i?.session?.inputSources){a=new Set;for(const o of i.session.inputSources)a.add(o)}for(const o of this.hands)this._sampleHand(o,t,i,r,a);this._syncControllerTracking(i,r,a),this._processTwoHandMiddlePinchZoom(),this._processWristButtonAndControllerMenu(),this._processHandRaycasting(t),this._processGrabs(),this._processPokes(),this._processControllers(t)}_processWristButtonAndControllerMenu(){const t=this.hands.find(e=>e.tracked&&e.handedness==="left");t&&!this.twoHandZoom.active?(this.wristAnchorHandIndex=t.index,this._vB.subVectors(this._camPos,t.wristPos),this._vB.lengthSq()>1e-4?this._vB.normalize():this._vB.set(0,0,1),this._vA.copy(t.wristPos),this._vA.y+=.036,this._vA.addScaledVector(this._vB,.022),this._vD.copy(t.wristPos),this._vD.y+=.255,this._vD.addScaledVector(this._vB,-.02),this.spatialDock.setWristButtonPose({visible:!0,worldPos:this._vA,handMenuPos:this._vD})):(this.wristAnchorHandIndex=-1,this.spatialDock.setWristButtonPose({visible:!1}));for(const e of this.controllers){if(!e.isGamepadController||!e.tracked){this.prevMenuBtnPressed[e.index]=!1;continue}const n=e.inputSource?.gamepad,i=!!(n?.buttons?.[4]?.pressed||n?.buttons?.[5]?.pressed),r=this.prevMenuBtnPressed[e.index];this.prevMenuBtnPressed[e.index]=i,i&&!r&&(this.spatialDock.toggleXRMenu(this.camera,"controller"),this.audio.playButtonClick())}}_processTwoHandMiddlePinchZoom(){const[t,e]=this.hands;if(t.readyForInteraction&&e.readyForInteraction&&t.isMiddlePinching&&e.isMiddlePinching){const i=Math.max(.05,t.middlePinchPoint.distanceTo(e.middlePinchPoint));this.twoHandZoom.active||(this.twoHandZoom.active=!0,this.twoHandZoom.initialDist=i,this.twoHandZoom.initialScale=this.solarSystem.targetScale,this.audio.playGrab(!1));const r=i/Math.max(.06,this.twoHandZoom.initialDist),a=this.solarSystem.setTargetScale(this.twoHandZoom.initialScale*r);this.audio.playZoomPulse(this.solarSystem.getNormalizedScale()),this.callbacks.onTwoHandZoom?.(a);const o=this.zoomBeam.geometry.attributes.position;o.setXYZ(0,t.middlePinchPoint.x,t.middlePinchPoint.y,t.middlePinchPoint.z),o.setXYZ(1,e.middlePinchPoint.x,e.middlePinchPoint.y,e.middlePinchPoint.z),o.needsUpdate=!0,this.zoomBeam.visible=!0,this.zoomBeamMat.opacity=.88,this._vA.copy(t.middlePinchPoint).add(e.middlePinchPoint).multiplyScalar(.5),this._updateScaleBadge(a,this._vA,!0),this._setStatus(`TWO-HAND MIDDLE PINCH ZOOM  ·  ${a.toFixed(2)}×`);return}(t.tracked&&t.isMiddlePinching||e.tracked&&e.isMiddlePinching)&&this._setStatus("PINCH MIDDLE FINGER ON BOTH HANDS TO ZOOM IN / OUT"),this.twoHandZoom.active=!1,this.twoControllerZoom.active||(this.zoomBeam.visible=!1,this.scaleSprite.visible=!1)}_processGrabs(){if(this.twoHandZoom.active)return;for(const e of this.hands){if(!e.readyForInteraction||e.isMiddlePinching||e.grabMode==="none"&&(e.consumedPinchForUI||e.rayOverUI))continue;const n=this.solarSystem.findNearestAxisHandle(e.indexPinchPoint,.135*Math.max(.8,Math.min(1.6,this.solarSystem.currentScale)));n&&(n.record.axisHoverLevel=1);const i=e.isIndexPinching&&!e.consumedPinchForUI,r=e.isFistGrabbing;if(e.grabMode==="none"&&(i||r)){if(i){const c=.13*Math.max(.75,Math.min(1.6,this.solarSystem.currentScale)),l=this.solarSystem.findNearestAxisHandle(e.indexPinchPoint,c),h=l?null:this.solarSystem.findNearestBodyTouch(e.indexPinchPoint,.052),u=l?.record||(h&&!h.record.isStar?h.record:null);if(u&&u.state!=="grabbed"){e.grabMode="planet",e.grabbedPlanetId=u.id,u.mesh.getWorldPosition(this._vA),e.grabOffsetWorld.subVectors(this._vA,e.indexPinchPoint),e.grabOffsetWorld.clampLength(0,u.data.radius*this.solarSystem.currentScale*(u.currentPlanetScale||1)*1.15),e.prevHandPos.copy(e.indexPinchPoint),e.throwSamples=[],this._recordThrowSample(e.throwSamples,e.rawIndexPinchPoint),this.solarSystem.selectBody(u.id),this.solarSystem.grabPlanet(u.id),this.solarSystem.orbitsPaused||this.callbacks.onAutoLockArea?.(),this.audio.playGrab(!0),this._setStatus(`HOLDING ${u.data.name.toUpperCase()} — THROW IT AWAY TO OPEN NASA UI`);continue}}const a=e.wristPos.distanceTo(this.solarSystem.root.position),o=Math.max(1.85,1.55*this.solarSystem.currentScale);if(a<o){if(this.solarSystem.areaLocked){this._notifyAreaLocked();continue}e.grabMode="system";const c=r?e.wristPos:e.indexPinchPoint;e.prevHandPos.copy(c),this._refreshSystemGrabFlag(),this.audio.playGrab(!1),this._setStatus("MOVING SOLAR SYSTEM — RELEASE WHILE PLAYING TO LOCK AREA")}}if(e.grabMode==="planet"&&!i){const a=this._computeThrowVelocity(e.throwSamples),o=a.length(),c=e.grabbedPlanetId;e.grabbedPlanetId=null,e.grabMode="none",e.throwSamples=[],o>=Lr?this._triggerPlanetThrowStick(c,a):(this.solarSystem.releasePlanet(c),this.audio.playRelease(),this._setStatus("PLANET RETURNING TO ORBIT · THROW A PLANET TO OPEN NASA UI"))}else e.grabMode==="system"&&!i&&!r&&(e.grabMode="none",this._refreshSystemGrabFlag(),this.audio.playRelease(),this.solarSystem.orbitsPaused||this.callbacks.onAutoLockArea?.())}for(const e of this.hands){if(!e.tracked||e.grabMode!=="planet"||!e.grabbedPlanetId)continue;const n=this._vA.copy(e.indexPinchPoint).add(e.grabOffsetWorld);this.solarSystem.updateGrabbedPlanetWorld(e.grabbedPlanetId,n),this._recordThrowSample(e.throwSamples,e.rawIndexPinchPoint),e.prevHandPos.copy(e.indexPinchPoint)}if(this.solarSystem.areaLocked){this.twoHandSystemGrab.active=!1;return}const t=this.hands.filter(e=>e.tracked&&e.grabMode==="system");if(t.length===2){const e=t[0].isFistGrabbing?t[0].wristPos:t[0].indexPinchPoint,n=t[1].isFistGrabbing?t[1].wristPos:t[1].indexPinchPoint,i=this._vA.copy(e).add(n).multiplyScalar(.5);this.twoHandSystemGrab.active?(this._vC.subVectors(i,this.twoHandSystemGrab.prevMid),this.solarSystem.root.position.add(this._vC),this.twoHandSystemGrab.prevMid.copy(i)):(this.twoHandSystemGrab.active=!0,this.twoHandSystemGrab.prevMid.copy(i)),t[0].prevHandPos.copy(e),t[1].prevHandPos.copy(n)}else if(this.twoHandSystemGrab.active=!1,t.length===1){const e=t[0],n=e.isFistGrabbing?e.wristPos:e.indexPinchPoint;this._vA.subVectors(n,e.prevHandPos),this.solarSystem.root.position.add(this._vA),e.prevHandPos.copy(n)}}_processPokes(){const t=performance.now();for(const e of this.hands){if(!e.readyForInteraction||e.isMiddlePinching||e.isIndexPinching||e.isFistGrabbing||e.grabMode!=="none")continue;const n=e.indexTip;if(this.wristAnchorHandIndex>=0&&e.index!==this.wristAnchorHandIndex&&this.hands[this.wristAnchorHandIndex]?.readyForInteraction&&(this.spatialDock.checkWristButtonPoke(n)||this.spatialDock.checkWristButtonPoke(e.rawIndexTip))){this.spatialDock.setWristButtonHover();const c="wrist:menu";t-e.lastPokeTime>520&&e.lastPokedKey!==c&&(e.lastPokeTime=t,e.lastPokedKey=c,this.spatialDock.toggleXRMenu(this.camera,"hand"),this.audio.playButtonClick());continue}const i=this.spatialTutorial?.checkFingertipPoke(n);if(i){this.spatialTutorial.setButtonHover(i);const c=`tut:${i}`;(t-e.lastPokeTime>520||e.lastPokedKey!==c)&&(e.lastPokeTime=t,e.lastPokedKey=c,this.spatialTutorial.triggerButton(i),this.audio.playButtonClick());continue}const r=this.hologramPanel.checkFingertipPoke(n);if(r){this.hologramPanel.setButtonHover(r);const c=`panel:${r}`;(t-e.lastPokeTime>520||e.lastPokedKey!==c)&&(e.lastPokeTime=t,e.lastPokedKey=c,this.hologramPanel.triggerButton(r),this.audio.playButtonClick(),this.callbacks.onPanelButtonUsed?.(r));continue}const a=this.spatialDock.checkFingertipPoke(n);if(a){this.spatialDock.setButtonHover(a);const c=`dock:${a}`;(t-e.lastPokeTime>520||e.lastPokedKey!==c)&&(e.lastPokeTime=t,e.lastPokedKey=c,this.spatialDock.triggerButton(a),this.audio.playButtonClick());continue}const o=this.solarSystem.findNearestBodyTouch(n,.036);if(o){o.record.hoverLevel=1;const c=`planet:${o.record.id}`;t-e.lastPokeTime>650&&e.lastPokedKey!==c&&(e.lastPokeTime=t,e.lastPokedKey=c,this._triggerPlanetPokeSelectOnly(o.record.id));continue}e.lastPokedKey&&(e.lastPokedKey=null)}}_processControllers(t){this.camera.getWorldPosition(this._camPos);for(const r of this.controllers){if(!r.isGamepadController||!r.tracked){r.rayLine.visible=!1,r.gripOrb.visible=!1,r.cursorGroup.visible=!1;continue}r.controller.updateMatrixWorld(!0),r.controller.getWorldPosition(r.worldPos),r.gripOrb.visible=!0;const o=r.inputSource?.gamepad?.buttons?.[1];if(o){const c=o.pressed||o.value>.65;c&&!r.squeezing?this._onControllerSqueezeStart(r):!c&&r.squeezing&&o.value<.25&&this._onControllerSqueezeEnd(r)}r.gripOrbMat.color.setHex(r.squeezing?16767630:9226751),r.gripOrb.scale.setScalar(r.squeezing?1.45:1)}const[e,n]=this.controllers;if(e?.isGamepadController&&e.tracked&&n?.isGamepadController&&n.tracked&&e.squeezing&&n.squeezing&&e.grabMode!=="planet"&&n.grabMode!=="planet"){e.grabMode="zoom",n.grabMode="zoom",this._refreshSystemGrabFlag();const r=Math.max(.06,e.worldPos.distanceTo(n.worldPos));this.twoControllerZoom.active||(this.twoControllerZoom.active=!0,this.twoControllerZoom.initialDist=r,this.twoControllerZoom.initialScale=this.solarSystem.targetScale,this.audio.playGrab(!1));const a=r/Math.max(.06,this.twoControllerZoom.initialDist),o=this.solarSystem.setTargetScale(this.twoControllerZoom.initialScale*a);this.audio.playZoomPulse(this.solarSystem.getNormalizedScale()),this.callbacks.onTwoHandZoom?.(o);const c=this.zoomBeam.geometry.attributes.position;c.setXYZ(0,e.worldPos.x,e.worldPos.y,e.worldPos.z),c.setXYZ(1,n.worldPos.x,n.worldPos.y,n.worldPos.z),c.needsUpdate=!0,this.zoomBeam.visible=!0,this.zoomBeamMat.opacity=.9,this._vA.copy(e.worldPos).add(n.worldPos).multiplyScalar(.5),this._updateScaleBadge(o,this._vA,!0),this._setStatus(`TWO-GRIP CONTROLLER ZOOM  ·  ${o.toFixed(2)}×`),e.rayLine.visible=!1,n.rayLine.visible=!1,e.cursorGroup.visible=!1,n.cursorGroup.visible=!1,e.prevPos.copy(e.worldPos),n.prevPos.copy(n.worldPos);return}this.twoControllerZoom.active&&(this.twoControllerZoom.active=!1,this.twoHandZoom.active||(this.zoomBeam.visible=!1,this.scaleSprite.visible=!1));for(const r of this.controllers){if(!r.isGamepadController||!r.tracked)continue;const a=r.inputSource?.gamepad,o=a&&a.axes&&a.axes.length>=4?-a.axes[3]:0;if(r.grabMode==="none"||r.grabMode==="lockedWait"){r.rayLine.visible=!0;const c=this._getControllerHits(r),l=r.rayLine.geometry.attributes.position;if(c.length){const u=c.find(_=>_.object.userData?.kind==="tutorialButton"||_.object.userData?.kind==="panelButton"||_.object.userData?.kind==="dockButton"||_.object.userData?.kind==="wristButton")||c[0],d=u.object.userData,p=Math.min(8,Math.max(.05,u.distance));l.setXYZ(1,0,0,-p),l.needsUpdate=!0,this._vC.subVectors(this._camPos,u.point).normalize(),r.cursorGroup.position.copy(u.point).addScaledVector(this._vC,.005),r.cursorGroup.lookAt(this._camPos),r.cursorGroup.visible=!0;const g=d?.kind==="tutorialButton"||d?.kind==="panelButton"||d?.kind==="dockButton"||d?.kind==="wristButton"||d?.kind==="axis"||d?.kind==="planet";if(d?.kind==="tutorialButton"&&this.spatialTutorial)this.spatialTutorial.setButtonHover(d.buttonId);else if(d?.kind==="panelButton")this.hologramPanel.setButtonHover(d.buttonId);else if(d?.kind==="dockButton")this.spatialDock.setButtonHover(d.buttonId);else if(d?.kind==="wristButton")this.spatialDock.setWristButtonHover();else if(d?.kind==="axis"){const _=this.solarSystem.getBodyById(d.bodyId);_&&(_.axisHoverLevel=1)}else if(d?.kind==="planet"){const _=this.solarSystem.getBodyById(d.bodyId);_&&(_.hoverLevel=1,_.axisHoverLevel=.65)}r.rayMat.color.setHex(g?16767630:8177407),r.cursorRingMat.color.setHex(g?16767630:9229055),r.cursorGroup.scale.setScalar(g?1.35:1)}else l.setXYZ(1,0,0,-2.2),l.needsUpdate=!0,r.rayMat.color.setHex(9226751),r.cursorGroup.visible=!1}else if(r.cursorGroup.visible=!1,r.rayLine.visible=r.grabMode==="planet"&&r.grabByRay,r.rayLine.visible){const c=r.rayLine.geometry.attributes.position;c.setXYZ(1,0,0,-r.grabRayDist),c.needsUpdate=!0,r.rayMat.color.setHex(16767630)}if(r.squeezing&&r.grabMode==="system"&&!this.solarSystem.areaLocked){const c=this._vB.subVectors(r.worldPos,r.prevPos);this.solarSystem.root.position.add(c)}else if(r.squeezing&&r.grabMode==="planet"&&r.grabbedPlanetId)this.solarSystem.getBodyById(r.grabbedPlanetId)&&(r.grabByRay?(Math.abs(o)>.18&&(r.grabRayDist=mt.clamp(r.grabRayDist+o*t*1.6,.35,3.6)),this.tempMatrix.identity().extractRotation(r.controller.matrixWorld),this._rayDir.set(0,0,-1).applyMatrix4(this.tempMatrix).normalize(),this._vC.copy(r.worldPos).addScaledVector(this._rayDir,r.grabRayDist),this.solarSystem.updateGrabbedPlanetWorld(r.grabbedPlanetId,this._vC),this._recordThrowSample(r.throwSamples,this._vC)):(this._vC.copy(r.worldPos).add(r.grabOffsetWorld),this.solarSystem.updateGrabbedPlanetWorld(r.grabbedPlanetId,this._vC),this._recordThrowSample(r.throwSamples,this._vC)));else if(Math.abs(o)>.18){const c=this.solarSystem.targetScale*(1+o*t*1.4);this.solarSystem.setTargetScale(c),this.audio.playZoomPulse(this.solarSystem.getNormalizedScale()),this.callbacks.onTwoHandZoom?.(c)}r.prevPos.copy(r.worldPos)}}}const yg=.36;class Mg{constructor(t,e,n,i,r,a={}){this.domElement=t,this.camera=e,this.solarSystem=n,this.hologramPanel=i,this.spatialDock=null,this.audio=r,this.callbacks=a,this.enabled=!0,this.raycaster=new Ol,this.ndc=new At,this.targetCenter=n.defaultPosition.clone(),this.spherical=new Wh(2.25,Math.PI*.36,.42),this.targetSpherical=this.spherical.clone(),this.mode="idle",this.pointerDownPos=new At,this.prevPointer=new At,this.didDrag=!1,this.grabbedPlanetId=null,this.pendingPlanetClickId=null,this.dragPlane=new An,this.dragIntersect=new E,this.dragOffset=new E,this.prevWorldHit=new E,this.throwSamples=[],this._bindEvents(),this._applyCamera(1)}setSpatialDock(t){this.spatialDock=t}_bindEvents(){this._onPointerDown=this._handlePointerDown.bind(this),this._onPointerMove=this._handlePointerMove.bind(this),this._onPointerUp=this._handlePointerUp.bind(this),this._onWheel=this._handleWheel.bind(this),this._onContextMenu=t=>t.preventDefault(),this.domElement.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp),this.domElement.addEventListener("wheel",this._onWheel,{passive:!1}),this.domElement.addEventListener("contextmenu",this._onContextMenu)}_updateNdc(t){const e=this.domElement.getBoundingClientRect();this.ndc.x=(t.clientX-e.left)/e.width*2-1,this.ndc.y=-((t.clientY-e.top)/e.height)*2+1}_raycastInteractive(){this.raycaster.setFromCamera(this.ndc,this.camera);const t=[...this.spatialDock?this.spatialDock.getRaycastTargets():[],...this.hologramPanel.getRaycastTargets()];if(t.length){const i=this.raycaster.intersectObjects(t,!1);if(i.length)return i.find(a=>a.object.userData?.kind==="dockButton"||a.object.userData?.kind==="panelButton")||i[0]}const e=this.solarSystem.getInteractiveMeshes(),n=this.raycaster.intersectObjects(e,!1);return n.length?n[0]:null}_recordSample(t){const e=performance.now();for(this.throwSamples.push({t:e,pos:t.clone()});this.throwSamples.length>2&&e-this.throwSamples[0].t>130;)this.throwSamples.shift()}_computeThrowVelocity(){const t=this.throwSamples;if(t.length<2)return new E;const e=t[t.length-1];let n=new E,i=0;const r=t[0],a=(e.t-r.t)/1e3;if(a>.015){const o=e.pos.clone().sub(r.pos).divideScalar(a);o.length()>i&&(i=o.length(),n.copy(o))}for(let o=1;o<t.length;o++){const c=t[o-1],l=t[o];if(e.t-l.t>100)continue;const h=(l.t-c.t)/1e3;if(h<.008)continue;const u=l.pos.clone().sub(c.pos).divideScalar(h);u.length()>i&&(i=u.length(),n.copy(u))}return n}_handlePointerDown(t){if(!this.enabled)return;this.audio.unlock(),this._updateNdc(t),this.pointerDownPos.set(t.clientX,t.clientY),this.prevPointer.set(t.clientX,t.clientY),this.didDrag=!1,this.pendingPlanetClickId=null,this.throwSamples=[];const e=this._raycastInteractive();if(e&&e.object.userData?.kind==="dockButton"&&this.spatialDock){this.spatialDock.triggerButton(e.object.userData.buttonId),this.audio.playButtonClick();return}if(e&&e.object.userData?.kind==="panelButton"){this.hologramPanel.triggerButton(e.object.userData.buttonId),this.audio.playButtonClick(),this.callbacks.onPanelButtonUsed?.(e.object.userData.buttonId);return}if(e&&(e.object.userData?.kind==="panelBody"||e.object.userData?.kind==="dockBody")){t.button===0&&(this.mode="orbit");return}if(t.button===0&&!t.shiftKey&&e&&(e.object.userData?.kind==="axis"||e.object.userData?.kind==="planet")){const n=e.object.userData.bodyId;if(this.pendingPlanetClickId=n,n!=="sun"){const i=this.solarSystem.getBodyById(n);if(i){this.mode="grabPlanet",this.grabbedPlanetId=n;const r=new E;i.mesh.getWorldPosition(r);const a=new E;this.camera.getWorldDirection(a),this.dragPlane.setFromNormalAndCoplanarPoint(a.negate(),r),this.raycaster.ray.intersectPlane(this.dragPlane,this.dragIntersect)?(this.dragOffset.subVectors(r,this.dragIntersect),this._recordSample(r)):this.dragOffset.set(0,0,0);return}}}if(t.button===2||t.button===0&&t.shiftKey){if(this.solarSystem.areaLocked){this.solarSystem.pulseLockedFeedback(),this.callbacks.onStatus?.("SOLAR SYSTEM AREA LOCKED · CLICK UNLOCK TO MOVE");return}this.mode="grabSystem",this.solarSystem.systemGrabbed=!0;const n=new E;this.camera.getWorldDirection(n),this.dragPlane.setFromNormalAndCoplanarPoint(n.negate(),this.solarSystem.root.position),this.raycaster.ray.intersectPlane(this.dragPlane,this.dragIntersect)&&this.prevWorldHit.copy(this.dragIntersect),this.domElement.style.cursor="grabbing",this.audio.playGrab(!1),this.callbacks.onStatus?.("MOVING SOLAR SYSTEM — RELEASE WHILE PLAYING TO LOCK AREA");return}t.button===0&&(this.mode="orbit")}_handlePointerMove(t){if(!this.enabled)return;this._updateNdc(t);const e=t.clientX-this.prevPointer.x,n=t.clientY-this.prevPointer.y;if(Math.hypot(t.clientX-this.pointerDownPos.x,t.clientY-this.pointerDownPos.y)>6&&!this.didDrag&&(this.didDrag=!0,this.mode==="grabPlanet"&&this.grabbedPlanetId)){this.solarSystem.selectBody(this.grabbedPlanetId);const a=this.solarSystem.grabPlanet(this.grabbedPlanetId);a&&(this.solarSystem.orbitsPaused||this.callbacks.onAutoLockArea?.(),this.domElement.style.cursor="grabbing",this.audio.playGrab(!0),this.callbacks.onStatus?.(`HOLDING ${a.data.name.toUpperCase()} — THROW IT AWAY TO STICK & OPEN NASA INFO`))}if(this.mode==="orbit"){this.targetSpherical.theta-=e*.0062,this.targetSpherical.phi=mt.clamp(this.targetSpherical.phi-n*.0055,.22,Math.PI-.28),this.prevPointer.set(t.clientX,t.clientY);return}if(this.mode==="grabSystem"){if(this.solarSystem.areaLocked)return;if(this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.dragPlane,this.dragIntersect)){const a=this.dragIntersect.clone().sub(this.prevWorldHit);this.solarSystem.root.position.add(a),this.prevWorldHit.copy(this.dragIntersect)}this.prevPointer.set(t.clientX,t.clientY);return}if(this.mode==="grabPlanet"&&this.grabbedPlanetId&&this.didDrag){if(this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.dragPlane,this.dragIntersect)){const a=this.dragIntersect.clone().add(this.dragOffset);this.solarSystem.updateGrabbedPlanetWorld(this.grabbedPlanetId,a),this._recordSample(a)}this.prevPointer.set(t.clientX,t.clientY);return}const r=this._raycastInteractive();if(r){const a=r.object.userData;if(a?.kind==="dockButton"&&this.spatialDock)this.spatialDock.setButtonHover(a.buttonId),this.domElement.style.cursor="pointer";else if(a?.kind==="panelButton")this.hologramPanel.setButtonHover(a.buttonId),this.domElement.style.cursor="pointer";else if(a?.kind==="axis"){const o=this.solarSystem.getBodyById(a.bodyId);o&&(o.axisHoverLevel=1),this.domElement.style.cursor="grab"}else if(a?.kind==="planet"){const o=this.solarSystem.getBodyById(a.bodyId);o&&(o.hoverLevel=1,o.axisHoverLevel=.65),this.domElement.style.cursor="grab"}}else this.domElement.style.cursor="default"}_handlePointerUp(t){if(this.enabled){if(this.mode==="grabPlanet"&&this.grabbedPlanetId){if(!this.didDrag)this.callbacks.onPokePlanet?.(this.grabbedPlanetId);else{const e=this._computeThrowVelocity();e.length()>=yg?this.callbacks.onThrowPlanet?.(this.grabbedPlanetId,e):(this.solarSystem.releasePlanet(this.grabbedPlanetId),this.audio.playRelease(),this.callbacks.onStatus?.("PLANET GLIDING BACK TO ORBIT — FLICK TO THROW & STICK"))}this.grabbedPlanetId=null}else if(this.mode==="grabSystem")this.solarSystem.systemGrabbed=!1,this.audio.playRelease(),this.solarSystem.orbitsPaused||this.callbacks.onAutoLockArea?.();else if(!this.didDrag&&this.pendingPlanetClickId)this.callbacks.onPokePlanet?.(this.pendingPlanetClickId);else if(this.mode==="orbit"&&!this.didDrag){this._updateNdc(t);const e=this._raycastInteractive();e&&(e.object.userData?.kind==="planet"||e.object.userData?.kind==="axis")?this.callbacks.onPokePlanet?.(e.object.userData.bodyId):e||this.callbacks.onBackgroundClick?.()}this.mode="idle",this.pendingPlanetClickId=null,this.throwSamples=[],this.domElement.style.cursor="default"}}_handleWheel(t){if(!this.enabled)return;t.preventDefault(),this.audio.unlock();const e=Math.exp(-t.deltaY*.0011),n=this.solarSystem.setTargetScale(this.solarSystem.targetScale*e);this.audio.playZoomPulse(this.solarSystem.getNormalizedScale()),this.callbacks.onScaleChange?.(n)}resetView(){this.targetSpherical.set(2.25,Math.PI*.36,.42)}_applyCamera(t){this.spherical.radius=mt.lerp(this.spherical.radius,this.targetSpherical.radius,t),this.spherical.phi=mt.lerp(this.spherical.phi,this.targetSpherical.phi,t),this.spherical.theta=mt.lerp(this.spherical.theta,this.targetSpherical.theta,t),this.targetCenter.lerp(this.solarSystem.root.position,t);const e=new E().setFromSpherical(this.spherical);this.camera.position.copy(this.targetCenter).add(e),this.camera.lookAt(this.targetCenter)}update(t){this.enabled&&this._applyCamera(Math.min(1,t*8))}}class bg{constructor(){this.container=document.getElementById("xr-canvas-container"),this.isInXR=!1,this.xrSession=null,this.arSupported=!1,this.vrSupported=!1,this.roomPreviewEnabled=!1,this.toastTimer=null,this.splashVisible=!0,this.alreadyCompletedTutorial=Dm(),this.tutorialActive=!1,this.tutorialStepIndex=0,this.tutorialCompletedSteps=new Set,this.launchXRTutorialPreference=!this.alreadyCompletedTutorial,this._initRenderer(),this._initScene(),this._initModules(),this._initUI(),this._checkXRSupport(),this._startLoop()}_initRenderer(){this.renderer=new Pm({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=pe,this.renderer.toneMapping=cl,this.renderer.toneMappingExposure=1.08,this.renderer.xr.enabled=!0,this.renderer.xr.setReferenceSpaceType("local-floor"),this.renderer.setClearColor(0,0),this.container.appendChild(this.renderer.domElement),window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)})}_initScene(){this.scene=new Eh,this.camera=new ke(52,window.innerWidth/window.innerHeight,.02,80),this.textureLoader=new Oh}_initModules(){this.audio=new Um,this.cosmos=new Nm(this.scene,this.textureLoader),this.solarSystem=new mg(this.scene,this.textureLoader),this.hologramPanel=new gg(this.scene,this.textureLoader,{onPhotoCycle:()=>{this.showToast("NEXT NASA MISSION IMAGE")},onPlanetSizeDelta:(t,e)=>{this._adjustPlanetSizeById(t,e)},onClose:t=>{this.solarSystem.returnStuckPlanet(t),this.solarSystem.setFocusedBody(null),this.showToast("PANEL CLOSED · PLANET RETURNED TO ORBIT")}}),this.hologramPanel.preloadPhotos(this.solarSystem.bodies),this.spatialDock=new _g(this.scene,{onAction:t=>this._handleControlAction(t),onMenuClosed:()=>{this.ui.btnPalmCard.classList.remove("is-tutorial-open"),this.showToast("QUICK MENU CLOSED")}}),this.spatialTutorial=new vg(this.scene,{onPrev:()=>this.prevTutorialStep(),onNext:()=>this.nextTutorialStep(),onSkip:()=>this.skipTutorial()}),this.handTracking=new Sg(this.renderer,this.scene,this.camera,this.solarSystem,this.hologramPanel,this.spatialDock,this.audio,{onHandStatus:t=>{t&&this.spatialDock.setStatusText("HANDS OR CONTROLLERS ACTIVE · SIDE GRIP / PINCH: GRAB & THROW · TRIGGER / PINCH: CLICK UI")},onPlanetSelectedOnly:t=>{this._onPlanetSelectedOnly(t)},onPlanetThrown:(t,e)=>{this._onPlanetStuckReveal(t,e)},onTwoHandZoom:()=>{this._markTutorialGestureCompleted("zoom")},onPanelButtonUsed:()=>{this._markTutorialGestureCompleted("raycast")},onAutoLockArea:()=>{this._autoLockArea()},onStatusText:t=>{this.isInXR||this.showToast(t)}}),this.handTracking.setSpatialTutorial(this.spatialTutorial),this.desktopControls=new Mg(this.renderer.domElement,this.camera,this.solarSystem,this.hologramPanel,this.audio,{onPokePlanet:t=>this.selectPlanetOnlyById(t),onThrowPlanet:(t,e)=>this.throwPlanetById(t,e),onPanelButtonUsed:()=>this._markTutorialGestureCompleted("raycast"),onAutoLockArea:()=>this._autoLockArea(),onScaleChange:t=>{this._updateScaleHUD(t),this._markTutorialGestureCompleted("zoom")},onStatus:t=>this.showToast(t)}),this.desktopControls.setSpatialDock(this.spatialDock),this.desktopControls.enabled=!1}_initUI(){this.ui={splashScreen:document.getElementById("splash-screen"),btnSplashPrimary:document.getElementById("btn-splash-primary"),btnSplashSkip:document.getElementById("btn-splash-skip"),btnSplashMR:document.getElementById("btn-splash-mr"),splashXrStatus:document.getElementById("splash-xr-status"),splashXrDot:document.getElementById("splash-xr-dot"),splashDoneTag:document.getElementById("splash-done-tag"),btnEnterMR:document.getElementById("btn-enter-mr"),btnLock:document.getElementById("btn-lock"),btnPause:document.getElementById("btn-pause"),btnFade:document.getElementById("btn-fade"),btnStars:document.getElementById("btn-stars"),btnRoom:document.getElementById("btn-room"),btnAudio:document.getElementById("btn-audio"),btnReset:document.getElementById("btn-reset"),btnTutorial:document.getElementById("btn-tutorial"),btnPalmCard:document.getElementById("btn-palm-card"),tutorialCoach:document.getElementById("tutorial-coach"),tutStepLabel:document.getElementById("tut-step-label"),tutProgressBars:document.getElementById("tut-progress-bars"),btnTutSkipTop:document.getElementById("btn-tut-skip-top"),tutImage:document.getElementById("tut-image"),tutTitle:document.getElementById("tut-title"),tutInstruction:document.getElementById("tut-instruction"),btnTutPrev:document.getElementById("btn-tut-prev"),btnTutSkip:document.getElementById("btn-tut-skip"),btnTutNext:document.getElementById("btn-tut-next"),capabilityLabel:document.getElementById("xr-capability-label"),scaleReadout:document.getElementById("scale-readout"),toast:document.getElementById("status-toast"),xrModal:document.getElementById("xr-modal"),btnModalClose:document.getElementById("btn-modal-close"),btnModalRoom:document.getElementById("btn-modal-room")},this.tutBars=[];for(let t=0;t<De.length;t++){const e=document.createElement("span");e.className="tut-bar",this.ui.tutProgressBars.appendChild(e),this.tutBars.push(e)}this._refreshSplashButtons(),this.ui.btnSplashPrimary.addEventListener("click",()=>{this.arSupported||this.vrSupported?this._dismissSplash({startTutorial:!this.alreadyCompletedTutorial,enterMR:!0}):this.alreadyCompletedTutorial?this._dismissSplash({startTutorial:!1,enterMR:!1}):this._dismissSplash({startTutorial:!0,enterMR:!1})}),this.ui.btnSplashSkip.addEventListener("click",()=>{this.arSupported||this.vrSupported?this.alreadyCompletedTutorial?this._dismissSplash({startTutorial:!0,enterMR:!0}):(this.alreadyCompletedTutorial=!0,Ir(),this._dismissSplash({startTutorial:!1,enterMR:!0})):this.alreadyCompletedTutorial?this._dismissSplash({startTutorial:!0,enterMR:!1}):(this.alreadyCompletedTutorial=!0,Ir(),this._dismissSplash({startTutorial:!1,enterMR:!1}))}),this.ui.btnSplashMR.addEventListener("click",()=>{this._dismissSplash({startTutorial:!this.alreadyCompletedTutorial,enterMR:!1})}),this.ui.btnTutPrev.addEventListener("click",()=>{this.audio.unlock(),this.audio.playButtonClick(),this.prevTutorialStep()}),this.ui.btnTutNext.addEventListener("click",()=>{this.audio.unlock(),this.audio.playButtonClick(),this.nextTutorialStep()}),this.ui.btnTutSkip.addEventListener("click",()=>{this.audio.unlock(),this.audio.playButtonClick(),this.skipTutorial()}),this.ui.btnTutSkipTop.addEventListener("click",()=>{this.audio.unlock(),this.audio.playButtonClick(),this.skipTutorial()}),this.ui.btnEnterMR.addEventListener("click",()=>{this.audio.unlock(),this.xrSession?this.xrSession.end():this.arSupported||this.vrSupported?this._launchXRSession():this.ui.xrModal.classList.add("open")}),this.ui.btnLock.addEventListener("click",()=>this._handleControlAction("lock")),this.ui.btnPause.addEventListener("click",()=>this._handleControlAction("pause")),this.ui.btnFade.addEventListener("click",()=>this._handleControlAction("fade")),this.ui.btnStars.addEventListener("click",()=>this._handleControlAction("stars")),this.ui.btnAudio.addEventListener("click",()=>this._handleControlAction("audio")),this.ui.btnReset.addEventListener("click",()=>this._handleControlAction("reset")),this.ui.btnTutorial.addEventListener("click",()=>this._handleControlAction("tutorial")),this.ui.btnRoom.addEventListener("click",()=>this._toggleRoomPreview()),this.ui.btnPalmCard.addEventListener("click",()=>{this.audio.unlock(),this.audio.playButtonClick();const t=this.spatialDock.toggleDesktopPreview();this.ui.btnPalmCard.classList.toggle("is-tutorial-open",t),this.showToast(t?"3D PORTRAIT MENU CARD OPEN · IN QUEST 3, PRESS YOUR WRIST BUTTON OR A/B/X/Y":"MENU CARD HIDDEN")}),this.ui.btnModalClose.addEventListener("click",()=>{this.ui.xrModal.classList.remove("open")}),this.ui.btnModalRoom.addEventListener("click",()=>{this.ui.xrModal.classList.remove("open"),this.roomPreviewEnabled||this._toggleRoomPreview()}),this.ui.xrModal.addEventListener("click",t=>{t.target===this.ui.xrModal&&this.ui.xrModal.classList.remove("open")}),window.addEventListener("keydown",t=>{if(this.splashVisible){t.key==="Enter"?this.ui.btnSplashPrimary.click():t.key==="Escape"&&this._dismissSplash({startTutorial:!1,enterMR:!1});return}if(t.key==="f"||t.key==="F")this._handleControlAction("fade");else if(t.key==="l"||t.key==="L")this._handleControlAction("lock");else if(t.key==="t"||t.key==="T")this._handleControlAction("tutorial");else if(t.key==="m"||t.key==="M")this.ui.btnPalmCard.click();else if(t.key===" ")t.preventDefault(),this._handleControlAction("pause");else if(t.key==="+"||t.key==="=")if(this.solarSystem.orbitsPaused&&this.solarSystem.getSelectedBody())this._handleControlAction("size_up");else{const e=this.solarSystem.setTargetScale(this.solarSystem.targetScale*1.16);this._updateScaleHUD(e),this._markTutorialGestureCompleted("zoom")}else if(t.key==="-"||t.key==="_")if(this.solarSystem.orbitsPaused&&this.solarSystem.getSelectedBody())this._handleControlAction("size_down");else{const e=this.solarSystem.setTargetScale(this.solarSystem.targetScale*.86);this._updateScaleHUD(e),this._markTutorialGestureCompleted("zoom")}else if(t.key==="Escape")if(this.hologramPanel.isOpen){const e=this.hologramPanel.activeRecord?.id||null;this.hologramPanel.hide(),this.solarSystem.returnStuckPlanet(e),this.solarSystem.setFocusedBody(null)}else this.spatialDock.desktopPreviewOpen?(this.spatialDock.setDesktopPreviewOpen(!1),this.ui.btnPalmCard.classList.remove("is-tutorial-open")):this.tutorialActive&&this.skipTutorial()})}_refreshSplashButtons(){const t=this.arSupported||this.vrSupported;this.ui.splashDoneTag.classList.toggle("hidden",!this.alreadyCompletedTutorial),t?(this.ui.btnSplashPrimary.textContent=this.alreadyCompletedTutorial?"Enter Mixed Reality (Skip)":"Enter MR With Tutorial",this.ui.btnSplashSkip.textContent=this.alreadyCompletedTutorial?"Replay MR Tutorial":"Skip Tutorial & Enter MR",this.ui.btnSplashMR.textContent="Desktop Preview",this.ui.btnSplashMR.classList.remove("hidden")):this.alreadyCompletedTutorial?(this.ui.btnSplashPrimary.textContent="Enter Solar System (Skip)",this.ui.btnSplashSkip.textContent="Replay Tutorial",this.ui.btnSplashMR.classList.add("hidden")):(this.ui.btnSplashPrimary.textContent="Start With Tutorial",this.ui.btnSplashSkip.textContent="Skip Tutorial",this.ui.btnSplashMR.classList.add("hidden"))}_dismissSplash({startTutorial:t=!0,enterMR:e=!1}={}){if(this.splashVisible){if(this.splashVisible=!1,this.audio.unlock(),this.audio.playFade(!0),this.ui.splashScreen.classList.add("is-dismissed"),document.body.classList.remove("splash-active"),setTimeout(()=>{this.ui.splashScreen.classList.add("hidden")},620),this.launchXRTutorialPreference=!!t,e&&(this.arSupported||this.vrSupported)){this._launchXRSession();return}this.desktopControls.enabled=!0,t?this.startTutorial(!0):this.showToast("SOLAR SYSTEM READY · THROW ANY PLANET TO INSPECT NASA DATA")}}startTutorial(t=!0){this.tutorialActive=!0,t&&(this.tutorialStepIndex=0),this._syncTutorialUI(),this.showToast("TUTORIAL STARTED · PRACTICE EACH GESTURE OR TAP SKIP ANYTIME")}prevTutorialStep(){!this.tutorialActive||this.tutorialStepIndex<=0||(this.tutorialStepIndex-=1,this._syncTutorialUI())}nextTutorialStep(){if(this.tutorialActive){if(this.tutorialStepIndex>=De.length-1){this._finishTutorial(!1);return}this.tutorialStepIndex+=1,this._syncTutorialUI()}}skipTutorial(){this._finishTutorial(!0)}_finishTutorial(t=!1){this.tutorialActive=!1,this.alreadyCompletedTutorial=!0,Ir(),this._syncTutorialUI(),this.showToast(t?"TUTORIAL SKIPPED · REOPEN ANYTIME VIA TUTORIAL BUTTON":"TUTORIAL COMPLETE · ENJOY THE MIXED REALITY SOLAR SYSTEM")}_markTutorialGestureCompleted(t){if(!this.tutorialActive)return;const e=!this.tutorialCompletedSteps.has(t);this.tutorialCompletedSteps.add(t);const n=De[this.tutorialStepIndex];e&&n?.id===t&&(this.audio.playPoke(3),this.showToast(`STEP 0${n.number} COMPLETE ✓ · TAP NEXT TO CONTINUE`)),this._syncTutorialUI()}_syncTutorialUI(){const t=De[this.tutorialStepIndex],e=this.tutorialStepIndex===De.length-1;this.ui.btnTutorial.classList.toggle("is-tutorial-open",this.tutorialActive),this.spatialDock.setButtonState("tutorial",this.tutorialActive?"CLOSE":"OPEN",this.tutorialActive),this.spatialTutorial.syncState({isOpen:this.tutorialActive,stepIndex:this.tutorialStepIndex,completedSteps:this.tutorialCompletedSteps,alreadyCompletedBefore:this.alreadyCompletedTutorial}),this.ui.tutorialCoach.classList.toggle("hidden",!this.tutorialActive||this.isInXR),this.tutorialActive&&(this.ui.tutStepLabel.textContent=`${t.number} / ${De.length}`,this.ui.tutTitle.textContent=t.title,this.ui.tutInstruction.textContent=t.instruction,this.ui.tutImage.src!==t.image&&(this.ui.tutImage.src=t.image,this.ui.tutImage.alt=t.title),this.tutBars.forEach((n,i)=>{const r=De[i];n.classList.toggle("is-current",i===this.tutorialStepIndex),n.classList.toggle("is-done",this.tutorialCompletedSteps.has(r.id))}),this.ui.btnTutPrev.disabled=this.tutorialStepIndex===0,this.ui.btnTutNext.textContent=e?"Start ✓":"Next →",this.ui.btnTutSkipTop.textContent=this.alreadyCompletedTutorial?"Skip (Done)":"Skip",this.ui.btnTutSkip.textContent=this.alreadyCompletedTutorial?"Skip (Already Done)":"Skip")}_syncLockUI(){const t=this.solarSystem.areaLocked;this.ui.btnLock.textContent=t?"Locked":"Unlocked",this.ui.btnLock.classList.toggle("is-locked",t),this.spatialDock.setButtonState("lock",t?"LOCKED":"UNLOCKED",t)}_autoLockArea(){this.solarSystem.areaLocked||(this.solarSystem.setAreaLocked(!0),this._syncLockUI(),this.showToast("SOLAR SYSTEM AREA LOCKED WHILE PLAYING · TAP UNLOCK TO MOVE"))}_syncPlanetSizeBar(){const t=this.solarSystem.orbitsPaused;this.hologramPanel.setPausedContext(t)}_adjustPlanetSizeById(t,e){if(!this.solarSystem.orbitsPaused){this.showToast("PAUSE ORBITS FIRST TO INCREASE EACH PLANET’S SIZE");return}const n=t||this.solarSystem.selectedBodyId;if(!n){this.showToast("SELECT A PLANET FIRST TO RESIZE IT");return}this.solarSystem.selectBody(n);const i=this.solarSystem.adjustSelectedPlanetScale(e);i&&(this.audio.playButtonClick(),this._syncPlanetSizeBar(),this.hologramPanel.refreshDisplay(),this._markTutorialGestureCompleted("lock_pause"),this.showToast(`${i.record.data.name.toUpperCase()} SIZE  ·  ${i.scale.toFixed(2)}×`))}_toggleRoomPreview(){this.roomPreviewEnabled=!this.roomPreviewEnabled,document.body.classList.toggle("room-preview",this.roomPreviewEnabled),this.ui.btnRoom.classList.toggle("is-active",this.roomPreviewEnabled),this.cosmos.setXRMode(this.roomPreviewEnabled),this.showToast(this.roomPreviewEnabled?"ROOM PASSTHROUGH PREVIEW — FLOATING COSMOS IN ROOM":"DEEP SPACE BACKDROP")}_handleControlAction(t){if(this.audio.unlock(),t==="tutorial"){this.audio.playButtonClick(),this.tutorialActive?this.skipTutorial():this.startTutorial(!0);return}if(t==="lock"){const e=this.solarSystem.toggleAreaLock();this.audio.playButtonClick(),this._syncLockUI(),this._markTutorialGestureCompleted("lock_pause"),this.showToast(e?"SOLAR SYSTEM AREA LOCKED IN PLACE":"SOLAR SYSTEM AREA UNLOCKED — GRAB TO REPOSITION");return}if(t==="fade"){const e=this.cosmos.toggleFade();this.audio.playFade(e);const n=e?"Fade":"Reveal";this.ui.btnFade.textContent=n,this.ui.btnFade.classList.toggle("is-active",!e),this.spatialDock.setButtonState("fade",e?"VISIBLE":"FADED",!e),this.showToast(e?"COSMIC FADE-IN":"COSMIC FADE-OUT");return}if(t==="pause"){const e=this.solarSystem.togglePause();if(this.audio.playButtonClick(),this.ui.btnPause.textContent=e?"Play":"Pause",this.ui.btnPause.classList.toggle("is-active",e),this.spatialDock.setButtonState("pause",e?"PAUSED":"PLAYING",e),e&&!this.solarSystem.getSelectedBody()){const n=this.hologramPanel.activeRecord?.id||"earth";this.solarSystem.selectBody(n)}this._syncPlanetSizeBar(),this._markTutorialGestureCompleted("lock_pause"),this.showToast(e?"ORBITS PAUSED · THROW ANY PLANET OR TAP PLAY TO RESUME":"ORBITS PLAYING");return}if(t==="size_up"){this._adjustPlanetSizeById(this.solarSystem.selectedBodyId,.25);return}if(t==="size_down"){this._adjustPlanetSizeById(this.solarSystem.selectedBodyId,-.25);return}if(t==="stars"){const e=this.cosmos.cycleStarsMode();this.audio.playButtonClick();const n={mr:"Stars: MR",full:"Stars: Full",minimal:"Stars: Min"};this.ui.btnStars.textContent=n[e],this.ui.btnStars.classList.toggle("is-active",e!=="minimal"),this.showToast(`COSMIC STARFIELD: ${e.toUpperCase()}`);return}if(t==="audio"){const e=this.audio.toggle();this.ui.btnAudio.textContent=e?"Audio":"Muted",this.ui.btnAudio.classList.toggle("is-active",e),this.showToast(e?"CALM COSMIC AUDIO ENABLED":"AUDIO MUTED");return}t==="reset"&&(this.audio.playButtonClick(),this.hologramPanel.hide(),this.solarSystem.resetTransform(this.isInXR),this.isInXR||this.desktopControls.resetView(),this.cosmos.isVisibleTarget()||(this.cosmos.fadeIn(),this.ui.btnFade.textContent="Fade",this.ui.btnFade.classList.remove("is-active"),this.spatialDock.setButtonState("fade","VISIBLE",!1)),this._syncLockUI(),this._syncPlanetSizeBar(),this._updateScaleHUD(1),this.showToast("SOLAR SYSTEM RESET · AREA UNLOCKED · SCALE 1.00×"))}_onPlanetSelectedOnly(t){t&&(this.solarSystem.selectBody(t.id),this._syncPlanetSizeBar(),this.showToast(`${t.data.name.toUpperCase()} SELECTED · THROW PLANET TO OPEN NASA INFO UI`))}selectPlanetOnlyById(t){const e=this.solarSystem.getBodyById(t);e&&(this.solarSystem.triggerPokeEffect(t),this.audio.playPoke(e.index),this._onPlanetSelectedOnly(e))}_onPlanetStuckReveal(t,e){this.solarSystem.selectBody(t.id),this.solarSystem.setFocusedBody(t.id),this.hologramPanel.showForBody(t,!1,e),this._syncPlanetSizeBar(),this._markTutorialGestureCompleted("throw"),this.showToast(`${t.data.name.toUpperCase()} ON LEFT · POINT AT PANEL & CLICK CLOSE ANYTIME`)}throwPlanetById(t,e){const n=this.solarSystem.getBodyById(t);if(!n||n.isStar)return;const i=this.solarSystem.throwPlanet(t,e,this.camera);this.audio.playThrowReveal(n.index),this._onPlanetStuckReveal(n,i)}_updateScaleHUD(t){this.ui.scaleReadout.textContent=`${t.toFixed(2)}×`}showToast(t){this.ui?.toast&&(this.ui.toast.textContent=t,this.ui.toast.classList.add("visible"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.ui.toast.classList.remove("visible")},2600))}async _checkXRSupport(){if(!("xr"in navigator)){this.ui.capabilityLabel.textContent="Desktop Preview · Open on Quest 3 for MR",this.ui.splashXrStatus.textContent="Desktop 3D Preview Ready · Open in Meta Quest Browser for MR",this.ui.btnEnterMR.classList.add("xr-unavailable"),this._refreshSplashButtons();return}try{this.arSupported=await navigator.xr.isSessionSupported("immersive-ar")}catch{this.arSupported=!1}try{this.vrSupported=await navigator.xr.isSessionSupported("immersive-vr")}catch{this.vrSupported=!1}this.arSupported?(this.ui.capabilityLabel.textContent="Quest 3 Mixed Reality + Hand Tracking Ready",this.ui.splashXrStatus.textContent="Meta Quest 3 Passthrough + Hand Tracking Detected",this.ui.splashXrDot.classList.add("is-ready"),this.ui.btnEnterMR.textContent="Enter Mixed Reality",this.ui.btnEnterMR.classList.remove("xr-unavailable")):this.vrSupported?(this.ui.capabilityLabel.textContent="WebXR Headset Detected (VR + Hands)",this.ui.splashXrStatus.textContent="WebXR Headset + Hand Tracking Ready",this.ui.splashXrDot.classList.add("is-ready"),this.ui.btnEnterMR.textContent="Enter WebXR",this.ui.btnEnterMR.classList.remove("xr-unavailable")):(this.ui.capabilityLabel.textContent="Desktop Preview · Open on Quest 3 for MR",this.ui.splashXrStatus.textContent="Desktop 3D Preview Ready · Open in Meta Quest Browser for MR",this.ui.btnEnterMR.classList.add("xr-unavailable")),this._refreshSplashButtons()}async _launchXRSession(){const t=this.arSupported?"immersive-ar":"immersive-vr",e={requiredFeatures:["local-floor"],optionalFeatures:["hand-tracking","bounded-floor","hit-test","layers"]};try{const n=await navigator.xr.requestSession(t,e);this.xrSession=n,this.isInXR=!0,document.body.classList.add("in-xr"),this.desktopControls.enabled=!1,this.spatialDock.setDesktopPreviewOpen(!1),this.ui.btnPalmCard.classList.remove("is-tutorial-open"),this.scene.background=null,this.renderer.setClearColor(0,0),this.cosmos.setXRMode(!0),this.solarSystem.resetTransform(!0),this._syncLockUI(),this.cosmos.masterFade=0,this.cosmos.fadeIn(),this.audio.playFade(!0),this.launchXRTutorialPreference||this.tutorialActive?(this.tutorialActive=!0,this._syncTutorialUI()):this._syncTutorialUI(),n.addEventListener("end",()=>{this.xrSession=null,this.isInXR=!1,document.body.classList.remove("in-xr"),this.desktopControls.enabled=!this.splashVisible,this.spatialDock.setXRMenuOpen(!1),this.spatialDock.setWristButtonPose({visible:!1}),this.cosmos.setXRMode(this.roomPreviewEnabled),this.ui.btnEnterMR.textContent=this.arSupported?"Enter Mixed Reality":"Enter WebXR",this._syncTutorialUI(),this.showToast("EXITED MIXED REALITY SESSION")}),await this.renderer.xr.setSession(n),this.ui.btnEnterMR.textContent="Exit Mixed Reality"}catch(n){console.error("WebXR session failed:",n),this.desktopControls.enabled=!this.splashVisible,this.showToast("COULD NOT START WEBXR — CHECK QUEST HAND TRACKING PERMISSIONS")}}_startLoop(){const t=new Vh;this.renderer.setAnimationLoop(()=>{const e=Math.min(t.getDelta(),.05),n=t.elapsedTime,i=this.cosmos.update(e,n);this.audio.setFadeLevel(i.master),this.handTracking.update(e,n,this.isInXR),this.isInXR||(this.splashVisible?(this.desktopControls.targetSpherical.theta+=e*.08,this.desktopControls._applyCamera(Math.min(1,e*4))):this.desktopControls.update(e)),this.solarSystem.update(e,n,i,this.camera),this._updateScaleHUD(this.solarSystem.currentScale),this.hologramPanel.update(e,n,this.camera,this.solarSystem,i.master),this.spatialTutorial.update(e,n,this.camera,this.isInXR,this.hologramPanel.isOpen),this.spatialDock.update(e,this.camera,this.isInXR,n),this.renderer.render(this.scene,this.camera)})}}window.addEventListener("DOMContentLoaded",()=>{window.__solarApp=new bg});
