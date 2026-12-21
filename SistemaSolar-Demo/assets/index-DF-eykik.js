(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ul="170",Ts={ROTATE:0,DOLLY:1,PAN:2},Es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ud=0,hc=1,dd=2,Eu=1,fd=2,Pi=3,dn=0,Me=1,Te=2,cn=0,As=1,ve=2,uc=3,dc=4,pd=5,Nn=100,md=101,gd=102,_d=103,xd=104,vd=200,Sd=201,Md=202,yd=203,Wo=204,Xo=205,Ed=206,bd=207,Td=208,Ad=209,wd=210,Rd=211,Cd=212,Pd=213,Id=214,qo=0,Yo=1,Ko=2,Cs=3,jo=4,$o=5,Zo=6,Jo=7,Nl=0,Ld=1,Dd=2,hn=0,Ud=1,Nd=2,Od=3,bu=4,Fd=5,Bd=6,zd=7,Tu=300,Ps=301,Is=302,Qo=303,tl=304,La=306,Ls=1e3,Li=1001,el=1002,hi=1003,Hd=1004,wr=1005,Ye=1006,Ba=1007,Fn=1008,Vi=1009,Au=1010,wu=1011,fr=1012,Ol=1013,zn=1014,Di=1015,_r=1016,Fl=1017,Bl=1018,Ds=1020,Ru=35902,Cu=1021,Pu=1022,ci=1023,Iu=1024,Lu=1025,ws=1026,Us=1027,Du=1028,zl=1029,Uu=1030,Hl=1031,kl=1033,xa=33776,va=33777,Sa=33778,Ma=33779,il=35840,nl=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37808,hl=37809,ul=37810,dl=37811,fl=37812,pl=37813,ml=37814,gl=37815,_l=37816,xl=37817,vl=37818,Sl=37819,Ml=37820,yl=37821,ya=36492,El=36494,bl=36495,Nu=36283,Tl=36284,Al=36285,wl=36286,kd=3200,Vd=3201,Vl=0,Gd=1,on="",jt="srgb",Bs="srgb-linear",Da="linear",te="srgb",Wn=7680,fc=519,Wd=512,Xd=513,qd=514,Ou=515,Yd=516,Kd=517,jd=518,$d=519,Rl=35044,pc=35048,mc="300 es",Ui=2e3,Ta=2001;class kn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gc=1234567;const ur=Math.PI/180,pr=180/Math.PI;function Fi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]).toLowerCase()}function De(n,t,e){return Math.max(t,Math.min(e,n))}function Gl(n,t){return(n%t+t)%t}function Zd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Jd(n,t,e){return n!==t?(e-n)/(t-n):0}function dr(n,t,e){return(1-e)*n+e*t}function Qd(n,t,e,i){return dr(n,t,1-Math.exp(-e*i))}function tf(n,t=1){return t-Math.abs(Gl(n,t*2)-t)}function ef(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function nf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function sf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function rf(n,t){return n+Math.random()*(t-n)}function af(n){return n*(.5-Math.random())}function of(n){n!==void 0&&(gc=n);let t=gc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lf(n){return n*ur}function cf(n){return n*pr}function hf(n){return(n&n-1)===0&&n!==0}function uf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function df(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ff(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zt(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Bn={DEG2RAD:ur,RAD2DEG:pr,generateUUID:Fi,clamp:De,euclideanModulo:Gl,mapLinear:Zd,inverseLerp:Jd,lerp:dr,damp:Qd,pingpong:tf,smoothstep:ef,smootherstep:nf,randInt:sf,randFloat:rf,randFloatSpread:af,seededRandom:of,degToRad:lf,radToDeg:cf,isPowerOfTwo:hf,ceilPowerOfTwo:uf,floorPowerOfTwo:df,setQuaternionFromProperEuler:ff,normalize:Zt,denormalize:li};class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class It{constructor(t,e,i,s,r,a,o,l,c){It.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],v=s[1],M=s[4],x=s[7],P=s[2],A=s[5],R=s[8];return r[0]=a*_+o*v+l*P,r[3]=a*m+o*M+l*A,r[6]=a*f+o*x+l*R,r[1]=c*_+h*v+u*P,r[4]=c*m+h*M+u*A,r[7]=c*f+h*x+u*R,r[2]=d*_+p*v+g*P,r[5]=d*m+p*M+g*A,r[8]=d*f+p*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(za.makeScale(t,e)),this}rotate(t){return this.premultiply(za.makeRotation(-t)),this}translate(t,e){return this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const za=new It;function Fu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pf(){const n=mr("canvas");return n.style.display="block",n}const _c={};function lr(n){n in _c||(_c[n]=!0,console.warn(n))}function mf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function gf(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _f(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Xt={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===te&&(n.r=Bi(n.r),n.g=Bi(n.g),n.b=Bi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===te&&(n.r=Rs(n.r),n.g=Rs(n.g),n.b=Rs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===on?Da:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const xc=[.64,.33,.3,.6,.15,.06],vc=[.2126,.7152,.0722],Sc=[.3127,.329],Mc=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xt.define({[Bs]:{primaries:xc,whitePoint:Sc,transfer:Da,toXYZ:Mc,fromXYZ:yc,luminanceCoefficients:vc,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:xc,whitePoint:Sc,transfer:te,toXYZ:Mc,fromXYZ:yc,luminanceCoefficients:vc,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}});let Xn;class xf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xn===void 0&&(Xn=mr("canvas")),Xn.width=t.width,Xn.height=t.height;const i=Xn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Xn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=mr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bi(e[i]/255)*255):e[i]=Bi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vf=0;class Bu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ha(s[a].image)):r.push(Ha(s[a]))}else r=Ha(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ha(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sf=0;class Ne extends kn{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,i=Li,s=Li,r=Ye,a=Fn,o=ci,l=Vi,c=Ne.DEFAULT_ANISOTROPY,h=on){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Fi(),this.name="",this.source=new Bu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ls:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ls:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=Tu;Ne.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,i=0,s=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(p+1)/2,P=(f+1)/2,A=(h+d)/4,R=(u+_)/4,C=(g+m)/4;return M>x&&M>P?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=R/i):x>P?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=C/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=R/r,s=C/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mf extends kn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ne(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Bu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends Mf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class zu extends Ne{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yf extends Ne{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Be{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*_,v=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const P=Math.sqrt(M),A=Math.atan2(P,f*v);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}const x=o*v;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,i=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ka.copy(this).projectOnVector(t),this.sub(ka)}reflect(t){return this.sub(ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ka=new T,Ec=new Be;class xr{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rr.copy(i.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Cr.subVectors(this.max,Ws),qn.subVectors(t.a,Ws),Yn.subVectors(t.b,Ws),Kn.subVectors(t.c,Ws),Xi.subVectors(Yn,qn),qi.subVectors(Kn,Yn),mn.subVectors(qn,Kn);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-mn.z,mn.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,mn.z,0,-mn.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-mn.y,mn.x,0];return!Va(e,qn,Yn,Kn,Cr)||(e=[1,0,0,0,1,0,0,0,1],!Va(e,qn,Yn,Kn,Cr))?!1:(Pr.crossVectors(Xi,qi),e=[Pr.x,Pr.y,Pr.z],Va(e,qn,Yn,Kn,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ei=[new T,new T,new T,new T,new T,new T,new T,new T],ni=new T,Rr=new xr,qn=new T,Yn=new T,Kn=new T,Xi=new T,qi=new T,mn=new T,Ws=new T,Cr=new T,Pr=new T,gn=new T;function Va(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gn.fromArray(n,r);const o=s.x*Math.abs(gn.x)+s.y*Math.abs(gn.y)+s.z*Math.abs(gn.z),l=t.dot(gn),c=e.dot(gn),h=i.dot(gn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ef=new xr,Xs=new T,Ga=new T;class vr{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ef.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);const e=Xs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Xs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(Ga)),this.expandByPoint(Xs.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bi=new T,Wa=new T,Ir=new T,Yi=new T,Xa=new T,Lr=new T,qa=new T;class Ua{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wa.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(Wa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ir),o=Yi.dot(this.direction),l=-Yi.dot(Ir),c=Yi.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wa).addScaledVector(Ir,d),p}intersectSphere(t,e){bi.subVectors(t.center,this.origin);const i=bi.dot(this.direction),s=bi.dot(bi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,i,s,r){Xa.subVectors(e,t),Lr.subVectors(i,t),qa.crossVectors(Xa,Lr);let a=this.direction.dot(qa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yi.subVectors(this.origin,t);const l=o*this.direction.dot(Lr.crossVectors(Yi,Lr));if(l<0)return null;const c=o*this.direction.dot(Xa.cross(Yi));if(c<0||l+c>a)return null;const h=-o*Yi.dot(qa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,i,s,r,a,o,l,c,h,u,d,p,g,_,m){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,p,g,_,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/jn.setFromMatrixColumn(t,0).length(),r=1/jn.setFromMatrixColumn(t,1).length(),a=1/jn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bf,t,Tf)}lookAt(t,e,i){const s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Ki.crossVectors(i,Ge),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Ki.crossVectors(i,Ge)),Ki.normalize(),Dr.crossVectors(Ge,Ki),s[0]=Ki.x,s[4]=Dr.x,s[8]=Ge.x,s[1]=Ki.y,s[5]=Dr.y,s[9]=Ge.y,s[2]=Ki.z,s[6]=Dr.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],v=i[3],M=i[7],x=i[11],P=i[15],A=s[0],R=s[4],C=s[8],b=s[12],y=s[1],I=s[5],H=s[9],z=s[13],X=s[2],$=s[6],W=s[10],J=s[14],V=s[3],st=s[7],ht=s[11],yt=s[15];return r[0]=a*A+o*y+l*X+c*V,r[4]=a*R+o*I+l*$+c*st,r[8]=a*C+o*H+l*W+c*ht,r[12]=a*b+o*z+l*J+c*yt,r[1]=h*A+u*y+d*X+p*V,r[5]=h*R+u*I+d*$+p*st,r[9]=h*C+u*H+d*W+p*ht,r[13]=h*b+u*z+d*J+p*yt,r[2]=g*A+_*y+m*X+f*V,r[6]=g*R+_*I+m*$+f*st,r[10]=g*C+_*H+m*W+f*ht,r[14]=g*b+_*z+m*J+f*yt,r[3]=v*A+M*y+x*X+P*V,r[7]=v*R+M*I+x*$+P*st,r[11]=v*C+M*H+x*W+P*ht,r[15]=v*b+M*z+x*J+P*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+_*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],v=u*m*c-_*d*c+_*l*p-o*m*p-u*l*f+o*d*f,M=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,x=h*_*c-g*u*c+g*o*p-a*_*p-h*o*f+a*u*f,P=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,A=e*v+i*M+s*x+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=v*R,t[1]=(_*d*r-u*m*r-_*s*p+i*m*p+u*s*f-i*d*f)*R,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*f+i*l*f)*R,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*R,t[4]=M*R,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*R,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*R,t[8]=x*R,t[9]=(g*u*r-h*_*r-g*i*p+e*_*p+h*i*f-e*u*f)*R,t[10]=(a*_*r-g*o*r+g*i*c-e*_*c-a*i*f+e*o*f)*R,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*R,t[12]=P*R,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*m+e*u*m)*R,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,v=l*c,M=l*h,x=l*u,P=i.x,A=i.y,R=i.z;return s[0]=(1-(_+f))*P,s[1]=(p+x)*P,s[2]=(g-M)*P,s[3]=0,s[4]=(p-x)*A,s[5]=(1-(d+f))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+M)*R,s[9]=(m-v)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=jn.set(s[0],s[1],s[2]).length();const a=jn.set(s[4],s[5],s[6]).length(),o=jn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],si.copy(this);const c=1/r,h=1/a,u=1/o;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Ui){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let p,g;if(o===Ui)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ta)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ui){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,p=(i+s)*h;let g,_;if(o===Ui)g=(a+r)*u,_=-2*u;else if(o===Ta)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const jn=new T,si=new ne,bf=new T(0,0,0),Tf=new T(1,1,1),Ki=new T,Dr=new T,Ge=new T,bc=new ne,Tc=new Be;class Ke{constructor(t=0,e=0,i=0,s=Ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ke.DEFAULT_ORDER="XYZ";class Hu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Af=0;const Ac=new T,$n=new Be,Ti=new ne,Ur=new T,qs=new T,wf=new T,Rf=new Be,wc=new T(1,0,0),Rc=new T(0,1,0),Cc=new T(0,0,1),Pc={type:"added"},Cf={type:"removed"},Zn={type:"childadded",child:null},Ya={type:"childremoved",child:null};class Re extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new T,e=new Ke,i=new Be,s=new T(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new It}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $n.setFromAxisAngle(t,e),this.quaternion.multiply($n),this}rotateOnWorldAxis(t,e){return $n.setFromAxisAngle(t,e),this.quaternion.premultiply($n),this}rotateX(t){return this.rotateOnAxis(wc,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wc,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ur.copy(t):Ur.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(qs,Ur,this.up):Ti.lookAt(Ur,qs,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),$n.setFromRotationMatrix(Ti),this.quaternion.premultiply($n.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pc),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cf),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pc),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Re.DEFAULT_UP=new T(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ri=new T,Ai=new T,Ka=new T,wi=new T,Jn=new T,Qn=new T,Ic=new T,ja=new T,$a=new T,Za=new T,Ja=new ie,Qa=new ie,to=new ie;class ti{constructor(t=new T,e=new T,i=new T){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Ai.subVectors(i,e),Ka.subVectors(t,e);const a=ri.dot(ri),o=ri.dot(Ai),l=ri.dot(Ka),c=Ai.dot(Ai),h=Ai.dot(Ka),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ja.setScalar(0),Qa.setScalar(0),to.setScalar(0),Ja.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,i),to.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ja,r.x),a.addScaledVector(Qa,r.y),a.addScaledVector(to,r.z),a}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Ai.subVectors(t,e),ri.cross(Ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ri.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ti.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ti.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Jn.subVectors(s,i),Qn.subVectors(r,i),ja.subVectors(t,i);const l=Jn.dot(ja),c=Qn.dot(ja);if(l<=0&&c<=0)return e.copy(i);$a.subVectors(t,s);const h=Jn.dot($a),u=Qn.dot($a);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Jn,a);Za.subVectors(t,r);const p=Jn.dot(Za),g=Qn.dot(Za);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Qn,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ic.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Ic,o);const f=1/(m+_+d);return a=_*f,o=d*f,e.copy(i).addScaledVector(Jn,a).addScaledVector(Qn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function eo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Mt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Xt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Xt.workingColorSpace){if(t=Gl(t,1),e=De(e,0,1),i=De(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=eo(a,r,t+1/3),this.g=eo(a,r,t),this.b=eo(a,r,t-1/3)}return Xt.toWorkingColorSpace(this,s),this}setStyle(t,e=jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=jt){const i=ku[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jt){return Xt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(De(Ie.r*255,0,255))*65536+Math.round(De(Ie.g*255,0,255))*256+Math.round(De(Ie.b*255,0,255))}getHexString(t=jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.fromWorkingColorSpace(Ie.copy(this),e);const i=Ie.r,s=Ie.g,r=Ie.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=jt){Xt.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,i=Ie.g,s=Ie.b;return t!==jt?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(Nr);const i=dr(ji.h,Nr.h,e),s=dr(ji.s,Nr.s,e),r=dr(ji.l,Nr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new Mt;Mt.NAMES=ku;let Pf=0;class ui extends kn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Fi(),this.name="",this.blending=As,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wn,this.stencilZFail=Wn,this.stencilZPass=Wn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(i.blending=this.blending),this.side!==dn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wo&&(i.blendSrc=this.blendSrc),this.blendDst!==Xo&&(i.blendDst=this.blendDst),this.blendEquation!==Nn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class de extends ui{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new T,Or=new St;class pe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rl,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Zt(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),i=Zt(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),i=Zt(i,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rl&&(t.usage=this.usage),t}}class Vu extends pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Gu extends pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class zt extends pe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let If=0;const Ze=new ne,io=new Re,ts=new T,We=new xr,Ys=new xr,be=new T;class Qt extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fu(t)?Gu:Vu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new It().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,i){return Ze.makeTranslation(t,e,i),this.applyMatrix4(Ze),this}scale(t,e,i){return Ze.makeScale(t,e,i),this.applyMatrix4(Ze),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];We.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const i=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(We.min,Ys.min),We.expandByPoint(be),be.addVectors(We.max,Ys.max),We.expandByPoint(be)):(We.expandByPoint(Ys.min),We.expandByPoint(Ys.max))}We.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)be.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(be));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)be.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(t,c),be.add(ts)),s=Math.max(s,i.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new T,l[C]=new T;const c=new T,h=new T,u=new T,d=new St,p=new St,g=new St,_=new T,m=new T;function f(C,b,y){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[C].add(_),o[b].add(_),o[y].add(_),l[C].add(m),l[b].add(m),l[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,b=v.length;C<b;++C){const y=v[C],I=y.start,H=y.count;for(let z=I,X=I+H;z<X;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new T,x=new T,P=new T,A=new T;function R(C){P.fromBufferAttribute(s,C),A.copy(P);const b=o[C];M.copy(b),M.sub(P.multiplyScalar(P.dot(b))).normalize(),x.crossVectors(A,b);const I=x.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,b=v.length;C<b;++C){const y=v[C],I=y.start,H=y.count;for(let z=I,X=I+H;z<X;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new T,r=new T,a=new T,o=new T,l=new T,c=new T,h=new T,u=new T;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new pe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lc=new ne,_n=new Ua,Fr=new vr,Dc=new T,Br=new T,zr=new T,Hr=new T,no=new T,kr=new T,Uc=new T,Vr=new T;class Bt extends Re{constructor(t=new Qt,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(no.fromBufferAttribute(u,t),a?kr.addScaledVector(no,h):kr.addScaledVector(no.sub(e),h))}e.add(kr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(r),_n.copy(t.ray).recast(t.near),!(Fr.containsPoint(_n.origin)===!1&&(_n.intersectSphere(Fr,Dc)===null||_n.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),_n.copy(t.ray).applyMatrix4(Lc),!(i.boundingBox!==null&&_n.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_n)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,P=M;x<P;x+=3){const A=o.getX(x),R=o.getX(x+1),C=o.getX(x+2);s=Gr(this,f,t,i,c,h,u,A,R,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=Gr(this,a,t,i,c,h,u,v,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,P=M;x<P;x+=3){const A=x,R=x+1,C=x+2;s=Gr(this,f,t,i,c,h,u,A,R,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=m,M=m+1,x=m+2;s=Gr(this,a,t,i,c,h,u,v,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Lf(n,t,e,i,s,r,a,o){let l;if(t.side===Me?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===dn,o),l===null)return null;Vr.copy(o),Vr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Vr);return c<e.near||c>e.far?null:{distance:c,point:Vr.clone(),object:n}}function Gr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Br),n.getVertexPosition(l,zr),n.getVertexPosition(c,Hr);const h=Lf(n,t,e,i,Br,zr,Hr,Uc);if(h){const u=new T;ti.getBarycoord(Uc,Br,zr,Hr,u),s&&(h.uv=ti.getInterpolatedAttribute(s,o,l,c,u,new St)),r&&(h.uv1=ti.getInterpolatedAttribute(r,o,l,c,u,new St)),a&&(h.normal=ti.getInterpolatedAttribute(a,o,l,c,u,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new T,materialIndex:0};ti.getNormal(Br,zr,Hr,d.normal),h.face=d,h.barycoord=u}return h}class Sr extends Qt{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function g(_,m,f,v,M,x,P,A,R,C,b){const y=x/R,I=P/C,H=x/2,z=P/2,X=A/2,$=R+1,W=C+1;let J=0,V=0;const st=new T;for(let ht=0;ht<W;ht++){const yt=ht*I-z;for(let Ot=0;Ot<$;Ot++){const se=Ot*y-H;st[_]=se*v,st[m]=yt*M,st[f]=X,c.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[f]=A>0?1:-1,h.push(st.x,st.y,st.z),u.push(Ot/R),u.push(1-ht/C),J+=1}}for(let ht=0;ht<C;ht++)for(let yt=0;yt<R;yt++){const Ot=d+yt+$*ht,se=d+yt+$*(ht+1),Y=d+(yt+1)+$*(ht+1),et=d+(yt+1)+$*ht;l.push(Ot,se,et),l.push(se,Y,et),V+=6}o.addGroup(p,V,b),p+=V,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ns(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Fe(n){const t={};for(let e=0;e<n.length;e++){const i=Ns(n[e]);for(const s in i)t[s]=i[s]}return t}function Df(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}const Uf={clone:Ns,merge:Fe};var Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends ui{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Xu extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $i=new T,Nc=new St,Oc=new St;class qe extends Xu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Nc,Oc),e.subVectors(Oc,Nc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ur*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const es=-90,is=1;class Ff extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(es,is,t,e);s.layers=this.layers,this.add(s);const r=new qe(es,is,t,e);r.layers=this.layers,this.add(r);const a=new qe(es,is,t,e);a.layers=this.layers,this.add(a);const o=new qe(es,is,t,e);o.layers=this.layers,this.add(o);const l=new qe(es,is,t,e);l.layers=this.layers,this.add(l);const c=new qe(es,is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class qu extends Ne{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ps,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bf extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sr(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Me,blending:cn});r.uniforms.tEquirect.value=e;const a=new Bt(s,r),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Ye),new Ff(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const so=new T,zf=new T,Hf=new It;class an{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=so.subVectors(i,e).cross(zf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(so),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Hf.getNormalMatrix(t),s=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xn=new vr,Wr=new T;class Wl{constructor(t=new an,e=new an,i=new an,s=new an,r=new an,a=new an){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],v=s[13],M=s[14],x=s[15];if(i[0].setComponents(l-r,d-c,m-p,x-f).normalize(),i[1].setComponents(l+r,d+c,m+p,x+f).normalize(),i[2].setComponents(l+a,d+h,m+g,x+v).normalize(),i[3].setComponents(l-a,d-h,m-g,x-v).normalize(),i[4].setComponents(l-o,d-u,m-_,x-M).normalize(),e===Ui)i[5].setComponents(l+o,d+u,m+_,x+M).normalize();else if(e===Ta)i[5].setComponents(o,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xn)}intersectsSprite(t){return xn.center.set(0,0,0),xn.radius=.7071067811865476,xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(xn)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Yu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function kf(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Vn extends Qt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const v=f*d-a;for(let M=0;M<c;M++){const x=M*u-r;g.push(x,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){const M=v+c*f,x=v+c*(f+1),P=v+1+c*(f+1),A=v+1+c*f;p.push(M,x,A),p.push(x,P,A)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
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
#endif`,Wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kf=`#ifdef USE_AOMAP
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
#endif`,jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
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
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,Hp=`struct PhysicalMaterial {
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
}`,kp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define MATCAP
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
}`,a0=`#define MATCAP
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
}`,o0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,c0=`#define PHONG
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
}`,h0=`#define PHONG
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
}`,u0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,p0=`#define TOON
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
}`,m0=`uniform float size;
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
}`,g0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:Vf,alphahash_pars_fragment:Gf,alphamap_fragment:Wf,alphamap_pars_fragment:Xf,alphatest_fragment:qf,alphatest_pars_fragment:Yf,aomap_fragment:Kf,aomap_pars_fragment:jf,batching_pars_vertex:$f,batching_vertex:Zf,begin_vertex:Jf,beginnormal_vertex:Qf,bsdfs:tp,iridescence_fragment:ep,bumpmap_pars_fragment:ip,clipping_planes_fragment:np,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:op,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:up,cube_uv_reflection_fragment:dp,defaultnormal_vertex:fp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:_p,colorspace_fragment:xp,colorspace_pars_fragment:vp,envmap_fragment:Sp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:yp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Up,envmap_vertex:bp,fog_vertex:Tp,fog_pars_vertex:Ap,fog_fragment:wp,fog_pars_fragment:Rp,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Lp,lights_pars_begin:Dp,lights_toon_fragment:Np,lights_toon_pars_fragment:Op,lights_phong_fragment:Fp,lights_phong_pars_fragment:Bp,lights_physical_fragment:zp,lights_physical_pars_fragment:Hp,lights_fragment_begin:kp,lights_fragment_maps:Vp,lights_fragment_end:Gp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:Kp,map_pars_fragment:jp,map_particle_fragment:$p,map_particle_pars_fragment:Zp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:tm,morphcolor_vertex:em,morphnormal_vertex:im,morphtarget_pars_vertex:nm,morphtarget_vertex:sm,normal_fragment_begin:rm,normal_fragment_maps:am,normal_pars_fragment:om,normal_pars_vertex:lm,normal_vertex:cm,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:um,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:fm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:_m,project_vertex:xm,dithering_fragment:vm,dithering_pars_fragment:Sm,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:bm,shadowmap_vertex:Tm,shadowmask_pars_fragment:Am,skinbase_vertex:wm,skinning_pars_vertex:Rm,skinning_vertex:Cm,skinnormal_vertex:Pm,specularmap_fragment:Im,specularmap_pars_fragment:Lm,tonemapping_fragment:Dm,tonemapping_pars_fragment:Um,transmission_fragment:Nm,transmission_pars_fragment:Om,uv_pars_fragment:Fm,uv_pars_vertex:Bm,uv_vertex:zm,worldpos_vertex:Hm,background_vert:km,background_frag:Vm,backgroundCube_vert:Gm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:Ym,depth_frag:Km,distanceRGBA_vert:jm,distanceRGBA_frag:$m,equirect_vert:Zm,equirect_frag:Jm,linedashed_vert:Qm,linedashed_frag:t0,meshbasic_vert:e0,meshbasic_frag:i0,meshlambert_vert:n0,meshlambert_frag:s0,meshmatcap_vert:r0,meshmatcap_frag:a0,meshnormal_vert:o0,meshnormal_frag:l0,meshphong_vert:c0,meshphong_frag:h0,meshphysical_vert:u0,meshphysical_frag:d0,meshtoon_vert:f0,meshtoon_frag:p0,points_vert:m0,points_frag:g0,shadow_vert:_0,shadow_frag:x0,sprite_vert:v0,sprite_frag:S0},it={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},vi={basic:{uniforms:Fe([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Fe([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Fe([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Fe([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Fe([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Fe([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Fe([it.points,it.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Fe([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Fe([it.common,it.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Fe([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Fe([it.sprite,it.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:Fe([it.common,it.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:Fe([it.lights,it.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};vi.physical={uniforms:Fe([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};const Xr={r:0,b:0,g:0},vn=new Ke,M0=new ne;function y0(n,t,e,i,s,r,a){const o=new Mt(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function _(v){let M=!1;const x=g(v);x===null?f(o,l):x&&x.isColor&&(f(x,1),M=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,M){const x=g(M);x&&(x.isCubeTexture||x.mapping===La)?(h===void 0&&(h=new Bt(new Sr(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Ns(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Me,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vn.copy(M.backgroundRotation),vn.x*=-1,vn.y*=-1,vn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vn.y*=-1,vn.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M0.makeRotationFromEuler(vn)),h.material.toneMapped=Xt.getTransfer(x.colorSpace)!==te,(u!==x||d!==x.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Bt(new Vn(2,2),new fn({name:"BackgroundMaterial",uniforms:Ns(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(x.colorSpace)!==te,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,M){v.getRGB(Xr,Wu(n)),i.buffers.color.setClear(Xr.r,Xr.g,Xr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(o,l)},render:_,addToRenderList:m}}function E0(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(y,I,H,z,X){let $=!1;const W=u(z,H,I);r!==W&&(r=W,c(r.object)),$=p(y,z,H,X),$&&g(y,z,H,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,x(y,I,H,z),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,I,H){const z=H.wireframe===!0;let X=i[y.id];X===void 0&&(X={},i[y.id]=X);let $=X[I.id];$===void 0&&($={},X[I.id]=$);let W=$[z];return W===void 0&&(W=d(l()),$[z]=W),W}function d(y){const I=[],H=[],z=[];for(let X=0;X<e;X++)I[X]=0,H[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:z,object:y,attributes:{},index:null}}function p(y,I,H,z){const X=r.attributes,$=I.attributes;let W=0;const J=H.getAttributes();for(const V in J)if(J[V].location>=0){const ht=X[V];let yt=$[V];if(yt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),ht===void 0||ht.attribute!==yt||yt&&ht.data!==yt.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(y,I,H,z){const X={},$=I.attributes;let W=0;const J=H.getAttributes();for(const V in J)if(J[V].location>=0){let ht=$[V];ht===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor));const yt={};yt.attribute=ht,ht&&ht.data&&(yt.data=ht.data),X[V]=yt,W++}r.attributes=X,r.attributesNum=W,r.index=z}function _(){const y=r.newAttributes;for(let I=0,H=y.length;I<H;I++)y[I]=0}function m(y){f(y,0)}function f(y,I){const H=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;H[y]=1,z[y]===0&&(n.enableVertexAttribArray(y),z[y]=1),X[y]!==I&&(n.vertexAttribDivisor(y,I),X[y]=I)}function v(){const y=r.newAttributes,I=r.enabledAttributes;for(let H=0,z=I.length;H<z;H++)I[H]!==y[H]&&(n.disableVertexAttribArray(H),I[H]=0)}function M(y,I,H,z,X,$,W){W===!0?n.vertexAttribIPointer(y,I,H,X,$):n.vertexAttribPointer(y,I,H,z,X,$)}function x(y,I,H,z){_();const X=z.attributes,$=H.getAttributes(),W=I.defaultAttributeValues;for(const J in $){const V=$[J];if(V.location>=0){let st=X[J];if(st===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){const ht=st.normalized,yt=st.itemSize,Ot=t.get(st);if(Ot===void 0)continue;const se=Ot.buffer,Y=Ot.type,et=Ot.bytesPerElement,_t=Y===n.INT||Y===n.UNSIGNED_INT||st.gpuType===Ol;if(st.isInterleavedBufferAttribute){const rt=st.data,At=rt.stride,Pt=st.offset;if(rt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<V.locationSize;Ft++)f(V.location+Ft,rt.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ft=0;Ft<V.locationSize;Ft++)m(V.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Ft=0;Ft<V.locationSize;Ft++)M(V.location+Ft,yt/V.locationSize,Y,ht,At*et,(Pt+yt/V.locationSize*Ft)*et,_t)}else{if(st.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)f(V.location+rt,st.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let rt=0;rt<V.locationSize;rt++)m(V.location+rt);n.bindBuffer(n.ARRAY_BUFFER,se);for(let rt=0;rt<V.locationSize;rt++)M(V.location+rt,yt/V.locationSize,Y,ht,yt*et,yt/V.locationSize*rt*et,_t)}}else if(W!==void 0){const ht=W[J];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(V.location,ht);break;case 3:n.vertexAttrib3fv(V.location,ht);break;case 4:n.vertexAttrib4fv(V.location,ht);break;default:n.vertexAttrib1fv(V.location,ht)}}}}v()}function P(){C();for(const y in i){const I=i[y];for(const H in I){const z=I[H];for(const X in z)h(z[X].object),delete z[X];delete I[H]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;const I=i[y.id];for(const H in I){const z=I[H];for(const X in z)h(z[X].object),delete z[X];delete I[H]}delete i[y.id]}function R(y){for(const I in i){const H=i[I];if(H[y.id]===void 0)continue;const z=H[y.id];for(const X in z)h(z[X].object),delete z[X];delete H[y.id]}}function C(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function b0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function T0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==ci&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const C=R===_r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Vi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Di&&!C)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:P,maxSamples:A}}function A0(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new an,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const v=r?0:i,M=v*4;let x=f.clippingState||null;l.value=x,x=h(g,d,M,p);for(let P=0;P!==M;++P)x[P]=e[P];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,x=p;M!==_;++M,x+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function w0(n){let t=new WeakMap;function e(a,o){return o===Qo?a.mapping=Ps:o===tl&&(a.mapping=Is),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Qo||o===tl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Bf(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class R0 extends Xu{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const bs=4,Fc=[.125,.215,.35,.446,.526,.582],On=20,ro=new R0,Bc=new Mt;let ao=null,oo=0,lo=0,co=!1;const Dn=(1+Math.sqrt(5))/2,ns=1/Dn,zc=[new T(-Dn,ns,0),new T(Dn,ns,0),new T(-ns,0,Dn),new T(ns,0,Dn),new T(0,Dn,-ns),new T(0,Dn,ns),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Hc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ao,oo,lo),this._renderer.xr.enabled=co,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:_r,format:ci,colorSpace:Bs,depthBuffer:!1},s=kc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C0(r)),this._blurMaterial=P0(r,t,e)}return s}_compileMaterial(t){const e=new Bt(this._lodPlanes[0],t);this._renderer.compile(e,ro)}_sceneToCubeUV(t,e,i,s){const o=new qe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Bc),h.toneMapping=hn,h.autoClear=!1;const p=new de({name:"PMREM.Background",side:Me,depthWrite:!1,depthTest:!1}),g=new Bt(new Sr,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Bc),_=!0);for(let f=0;f<6;f++){const v=f%3;v===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):v===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const M=this._cubeSize;qr(s,v*M,f>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ps||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Bt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;qr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ro)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zc[(s-r-1)%zc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Bt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*On-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):On;m>On&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${On}`);const f=[];let v=0;for(let R=0;R<On;++R){const C=R/_,b=Math.exp(-C*C/2);f.push(b),R===0?v+=b:R<m&&(v+=2*b)}for(let R=0;R<f.length;R++)f[R]=f[R]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;const x=this._sizeLods[s],P=3*x*(s>M-bs?s-M+bs:0),A=4*(this._cubeSize-x);qr(e,P,A,3*x,2*x),l.setRenderTarget(e),l.render(u,ro)}}function C0(n){const t=[],e=[],i=[];let s=n;const r=n-bs+1+Fc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-bs?l=Fc[a-n+bs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,v=new Float32Array(_*g*p),M=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let A=0;A<p;A++){const R=A%3*2/3-1,C=A>2?0:-1,b=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];v.set(b,_*g*A),M.set(d,m*g*A);const y=[A,A,A,A,A,A];x.set(y,f*g*A)}const P=new Qt;P.setAttribute("position",new pe(v,_)),P.setAttribute("uv",new pe(M,m)),P.setAttribute("faceIndex",new pe(x,f)),t.push(P),s>bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function kc(n,t,e){const i=new Hn(n,t,e);return i.texture.mapping=La,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function P0(n,t,e){const i=new Float32Array(On),s=new T(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:On,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:cn,depthTest:!1,depthWrite:!1})}function Vc(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:cn,depthTest:!1,depthWrite:!1})}function Gc(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cn,depthTest:!1,depthWrite:!1})}function Xl(){return`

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
	`}function I0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Qo||l===tl,h=l===Ps||l===Is;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Hc(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Hc(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function L0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&lr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function D0(n,t,e,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],n.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let M=0,x=v.length;M<x;M+=3){const P=v[M+0],A=v[M+1],R=v[M+2];d.push(P,A,A,R,R,P)}}else if(g!==void 0){const v=g.array;_=g.version;for(let M=0,x=v.length/3-1;M<x;M+=3){const P=M+0,A=M+1,R=M+2;d.push(P,A,A,R,R,P)}}else return;const m=new(Fu(d)?Gu:Vu)(d,1);m.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function U0(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),e.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),e.update(p,i,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*_[v];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function N0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function O0(n,t,e){const i=new WeakMap,s=new ie;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let y=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var p=y;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let P=o.attributes.position.count*x,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const R=new Float32Array(P*A*4*u),C=new zu(R,P,A,u);C.type=Di,C.needsUpdate=!0;const b=x*4;for(let I=0;I<u;I++){const H=f[I],z=v[I],X=M[I],$=P*A*4*I;for(let W=0;W<H.count;W++){const J=W*b;g===!0&&(s.fromBufferAttribute(H,W),R[$+J+0]=s.x,R[$+J+1]=s.y,R[$+J+2]=s.z,R[$+J+3]=0),_===!0&&(s.fromBufferAttribute(z,W),R[$+J+4]=s.x,R[$+J+5]=s.y,R[$+J+6]=s.z,R[$+J+7]=0),m===!0&&(s.fromBufferAttribute(X,W),R[$+J+8]=s.x,R[$+J+9]=s.y,R[$+J+10]=s.z,R[$+J+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new St(P,A)},i.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function F0(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Ku extends Ne{constructor(t,e,i,s,r,a,o,l,c,h=ws){if(h!==ws&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ws&&(i=zn),i===void 0&&h===Us&&(i=Ds),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hi,this.minFilter=l!==void 0?l:hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ju=new Ne,Wc=new Ku(1,1),$u=new zu,Zu=new yf,Ju=new qu,Xc=[],qc=[],Yc=new Float32Array(16),Kc=new Float32Array(9),jc=new Float32Array(4);function zs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Xc[s];if(r===void 0&&(r=new Float32Array(s),Xc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ee(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Na(n,t){let e=qc[t];e===void 0&&(e=new Int32Array(t),qc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function B0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function z0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2fv(this.addr,t),Ee(e,t)}}function H0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;n.uniform3fv(this.addr,t),Ee(e,t)}}function k0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4fv(this.addr,t),Ee(e,t)}}function V0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(ye(e,i))return;jc.set(i),n.uniformMatrix2fv(this.addr,!1,jc),Ee(e,i)}}function G0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(ye(e,i))return;Kc.set(i),n.uniformMatrix3fv(this.addr,!1,Kc),Ee(e,i)}}function W0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(ye(e,i))return;Yc.set(i),n.uniformMatrix4fv(this.addr,!1,Yc),Ee(e,i)}}function X0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function q0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2iv(this.addr,t),Ee(e,t)}}function Y0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;n.uniform3iv(this.addr,t),Ee(e,t)}}function K0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4iv(this.addr,t),Ee(e,t)}}function j0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2uiv(this.addr,t),Ee(e,t)}}function Z0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;n.uniform3uiv(this.addr,t),Ee(e,t)}}function J0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4uiv(this.addr,t),Ee(e,t)}}function Q0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wc.compareFunction=Ou,r=Wc):r=ju,e.setTexture2D(t||r,s)}function tg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zu,s)}function eg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ju,s)}function ig(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$u,s)}function ng(n){switch(n){case 5126:return B0;case 35664:return z0;case 35665:return H0;case 35666:return k0;case 35674:return V0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return K0;case 5125:return j0;case 36294:return $0;case 36295:return Z0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ig}}function sg(n,t){n.uniform1fv(this.addr,t)}function rg(n,t){const e=zs(t,this.size,2);n.uniform2fv(this.addr,e)}function ag(n,t){const e=zs(t,this.size,3);n.uniform3fv(this.addr,e)}function og(n,t){const e=zs(t,this.size,4);n.uniform4fv(this.addr,e)}function lg(n,t){const e=zs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cg(n,t){const e=zs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function hg(n,t){const e=zs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ug(n,t){n.uniform1iv(this.addr,t)}function dg(n,t){n.uniform2iv(this.addr,t)}function fg(n,t){n.uniform3iv(this.addr,t)}function pg(n,t){n.uniform4iv(this.addr,t)}function mg(n,t){n.uniform1uiv(this.addr,t)}function gg(n,t){n.uniform2uiv(this.addr,t)}function _g(n,t){n.uniform3uiv(this.addr,t)}function xg(n,t){n.uniform4uiv(this.addr,t)}function vg(n,t,e){const i=this.cache,s=t.length,r=Na(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ju,r[a])}function Sg(n,t,e){const i=this.cache,s=t.length,r=Na(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zu,r[a])}function Mg(n,t,e){const i=this.cache,s=t.length,r=Na(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ju,r[a])}function yg(n,t,e){const i=this.cache,s=t.length,r=Na(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$u,r[a])}function Eg(n){switch(n){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return _g;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return yg}}class bg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}}class Tg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}}class Ag{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const ho=/(\w+)(\])?(\[|\.)?/g;function $c(n,t){n.seq.push(t),n.map[t.id]=t}function wg(n,t,e){const i=n.name,s=i.length;for(ho.lastIndex=0;;){const r=ho.exec(i),a=ho.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$c(e,c===void 0?new bg(o,n,t):new Tg(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Ag(o),$c(e,u)),e=u}}}class Ea{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);wg(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Zc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Rg=37297;let Cg=0;function Pg(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Jc=new It;function Ig(n){Xt._getMatrix(Jc,Xt.workingColorSpace,n);const t=`mat3( ${Jc.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(n)){case Da:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Pg(n.getShaderSource(t),a)}else return s}function Lg(n,t){const e=Ig(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dg(n,t){let e;switch(t){case Ud:e="Linear";break;case Nd:e="Reinhard";break;case Od:e="Cineon";break;case bu:e="ACESFilmic";break;case Bd:e="AgX";break;case zd:e="Neutral";break;case Fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Yr=new T;function Ug(){Xt.getLuminanceCoefficients(Yr);const n=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Og(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Fg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function cr(n){return n!==""}function th(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function eh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(n){return n.replace(Bg,Hg)}const zg=new Map;function Hg(n,t){let e=Nt[t];if(e===void 0){const i=zg.get(t);if(i!==void 0)e=Nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Cl(e)}const kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(n){return n.replace(kg,Vg)}function Vg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Gg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===fd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Wg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ps:case Is:t="ENVMAP_TYPE_CUBE";break;case La:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Is:t="ENVMAP_MODE_REFRACTION";break}return t}function qg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nl:t="ENVMAP_BLENDING_MULTIPLY";break;case Ld:t="ENVMAP_BLENDING_MIX";break;case Dd:t="ENVMAP_BLENDING_ADD";break}return t}function Yg(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Kg(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Gg(e),c=Wg(e),h=Xg(e),u=qg(e),d=Yg(e),p=Ng(e),g=Og(r),_=s.createProgram();let m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cr).join(`
`),f.length>0&&(f+=`
`)):(m=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),f=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hn?"#define TONE_MAPPING":"",e.toneMapping!==hn?Nt.tonemapping_pars_fragment:"",e.toneMapping!==hn?Dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,Lg("linearToOutputTexel",e.outputColorSpace),Ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),a=Cl(a),a=th(a,e),a=eh(a,e),o=Cl(o),o=th(o,e),o=eh(o,e),a=ih(a),o=ih(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=v+m+a,x=v+f+o,P=Zc(s,s.VERTEX_SHADER,M),A=Zc(s,s.FRAGMENT_SHADER,x);s.attachShader(_,P),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(n.debug.checkShaderErrors){const H=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(P).trim(),X=s.getShaderInfoLog(A).trim();let $=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,P,A);else{const J=Qc(s,P,"vertex"),V=Qc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+J+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||X==="")&&(W=!1);W&&(I.diagnostics={runnable:$,programLog:H,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:f}})}s.deleteShader(P),s.deleteShader(A),C=new Ea(s,_),b=Fg(s,_)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Rg)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}let jg=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Zg(t),e.set(t,i)),i}}class Zg{constructor(t){this.id=jg++,this.code=t,this.usedTimes=0}}function Jg(n,t,e,i,s,r,a){const o=new Hu,l=new $g,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,I,H,z){const X=H.fog,$=z.geometry,W=b.isMeshStandardMaterial?H.environment:null,J=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),V=J&&J.mapping===La?J.image.height:null,st=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const ht=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,yt=ht!==void 0?ht.length:0;let Ot=0;$.morphAttributes.position!==void 0&&(Ot=1),$.morphAttributes.normal!==void 0&&(Ot=2),$.morphAttributes.color!==void 0&&(Ot=3);let se,Y,et,_t;if(st){const $t=vi[st];se=$t.vertexShader,Y=$t.fragmentShader}else se=b.vertexShader,Y=b.fragmentShader,l.update(b),et=l.getVertexShaderID(b),_t=l.getFragmentShaderID(b);const rt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),Pt=z.isInstancedMesh===!0,Ft=z.isBatchedMesh===!0,fe=!!b.map,Gt=!!b.matcap,ge=!!J,N=!!b.aoMap,je=!!b.lightMap,Ht=!!b.bumpMap,kt=!!b.normalMap,bt=!!b.displacementMap,ce=!!b.emissiveMap,Et=!!b.metalnessMap,w=!!b.roughnessMap,S=b.anisotropy>0,O=b.clearcoat>0,K=b.dispersion>0,Z=b.iridescence>0,q=b.sheen>0,xt=b.transmission>0,at=S&&!!b.anisotropyMap,ut=O&&!!b.clearcoatMap,Wt=O&&!!b.clearcoatNormalMap,Q=O&&!!b.clearcoatRoughnessMap,dt=Z&&!!b.iridescenceMap,Tt=Z&&!!b.iridescenceThicknessMap,wt=q&&!!b.sheenColorMap,ft=q&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,Ut=!!b.specularColorMap,ae=!!b.specularIntensityMap,L=xt&&!!b.transmissionMap,nt=xt&&!!b.thicknessMap,k=!!b.gradientMap,j=!!b.alphaMap,ct=b.alphaTest>0,ot=!!b.alphaHash,Lt=!!b.extensions;let me=hn;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(me=n.toneMapping);const Ce={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:se,fragmentShader:Y,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:_t,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ft,batchingColor:Ft&&z._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&z.instanceColor!==null,instancingMorph:Pt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Bs,alphaToCoverage:!!b.alphaToCoverage,map:fe,matcap:Gt,envMap:ge,envMapMode:ge&&J.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:je,bumpMap:Ht,normalMap:kt,displacementMap:d&&bt,emissiveMap:ce,normalMapObjectSpace:kt&&b.normalMapType===Gd,normalMapTangentSpace:kt&&b.normalMapType===Vl,metalnessMap:Et,roughnessMap:w,anisotropy:S,anisotropyMap:at,clearcoat:O,clearcoatMap:ut,clearcoatNormalMap:Wt,clearcoatRoughnessMap:Q,dispersion:K,iridescence:Z,iridescenceMap:dt,iridescenceThicknessMap:Tt,sheen:q,sheenColorMap:wt,sheenRoughnessMap:ft,specularMap:Vt,specularColorMap:Ut,specularIntensityMap:ae,transmission:xt,transmissionMap:L,thicknessMap:nt,gradientMap:k,opaque:b.transparent===!1&&b.blending===As&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:ct,alphaHash:ot,combine:b.combine,mapUv:fe&&_(b.map.channel),aoMapUv:N&&_(b.aoMap.channel),lightMapUv:je&&_(b.lightMap.channel),bumpMapUv:Ht&&_(b.bumpMap.channel),normalMapUv:kt&&_(b.normalMap.channel),displacementMapUv:bt&&_(b.displacementMap.channel),emissiveMapUv:ce&&_(b.emissiveMap.channel),metalnessMapUv:Et&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:at&&_(b.anisotropyMap.channel),clearcoatMapUv:ut&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ft&&_(b.sheenRoughnessMap.channel),specularMapUv:Vt&&_(b.specularMap.channel),specularColorMapUv:Ut&&_(b.specularColorMap.channel),specularIntensityMapUv:ae&&_(b.specularIntensityMap.channel),transmissionMapUv:L&&_(b.transmissionMap.channel),thicknessMapUv:nt&&_(b.thicknessMap.channel),alphaMapUv:j&&_(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(kt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(fe||j),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ot,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:fe&&b.map.isVideoTexture===!0&&Xt.getTransfer(b.map.colorSpace)===te,decodeVideoTextureEmissive:ce&&b.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(b.emissiveMap.colorSpace)===te,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Te,flipSided:b.side===Me,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Lt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&b.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function f(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)y.push(I),y.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(v(y,b),M(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function v(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const y=g[b.type];let I;if(y){const H=vi[y];I=Uf.clone(H.uniforms)}else I=b.uniforms;return I}function P(b,y){let I;for(let H=0,z=h.length;H<z;H++){const X=h[H];if(X.cacheKey===y){I=X,++I.usedTimes;break}}return I===void 0&&(I=new Kg(n,y,b,r),h.push(I)),I}function A(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:C}}function Qg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function t_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function sh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,p,g,_,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function o(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||t_),i.length>1&&i.sort(d||sh),s.length>1&&s.sort(d||sh)}function h(){for(let u=t,d=n.length;u<d;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function e_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new rh,n.set(i,[a])):s>=r.length?(a=new rh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function i_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Mt};break;case"SpotLight":e={position:new T,direction:new T,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new T,halfWidth:new T,halfHeight:new T};break}return n[t.id]=e,e}}}function n_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let s_=0;function r_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function a_(n){const t=new i_,e=n_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new T);const s=new T,r=new ne,a=new ne;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,v=0,M=0,x=0,P=0,A=0,R=0;c.sort(r_);for(let b=0,y=c.length;b<y;b++){const I=c[b],H=I.color,z=I.intensity,X=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*z,u+=H.g*z,d+=H.b*z;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],z);R++}else if(I.isDirectionalLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const J=I.shadow,V=e.get(I);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=I.shadow.matrix,v++}i.directional[p]=W,p++}else if(I.isSpotLight){const W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(H).multiplyScalar(z),W.distance=X,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[_]=W;const J=I.shadow;if(I.map&&(i.spotLightMap[P]=I.map,P++,J.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[_]=J.matrix,I.castShadow){const V=e.get(I);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=$,x++}_++}else if(I.isRectAreaLight){const W=t.get(I);W.color.copy(H).multiplyScalar(z),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=W,m++}else if(I.isPointLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const J=I.shadow,V=e.get(I);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=W,g++}else if(I.isHemisphereLight){const W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(z),W.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[f]=W,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==v||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==P||C.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=v,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=P,C.numLightProbes=R,i.version=s_++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){const M=c[f];if(M.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function ah(n){const t=new a_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function o_(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new ah(n),t.set(s,[o])):r>=a.length?(o=new ah(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class l_ extends ui{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class c_ extends ui{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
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
}`;function d_(n,t,e){let i=new Wl;const s=new St,r=new St,a=new ie,o=new l_({depthPacking:Vd}),l=new c_,c={},h=e.maxTextureSize,u={[dn]:Me,[Me]:dn,[Te]:Te},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:h_,fragmentShader:u_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Qt;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Bt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eu;let f=this.type;this.render=function(A,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const b=n.getRenderTarget(),y=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),H=n.state;H.setBlending(cn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=f!==Pi&&this.type===Pi,X=f===Pi&&this.type!==Pi;for(let $=0,W=A.length;$<W;$++){const J=A[$],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const st=V.getFrameExtents();if(s.multiply(st),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,V.mapSize.y=r.y)),V.map===null||z===!0||X===!0){const yt=this.type!==Pi?{minFilter:hi,magFilter:hi}:{};V.map!==null&&V.map.dispose(),V.map=new Hn(s.x,s.y,yt),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const ht=V.getViewportCount();for(let yt=0;yt<ht;yt++){const Ot=V.getViewport(yt);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),H.viewport(a),V.updateMatrices(J,yt),i=V.getFrustum(),x(R,C,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===Pi&&v(V,C),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,y,I)};function v(A,R){const C=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Hn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,C,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,C,p,_,null)}function M(A,R,C,b){let y=null;const I=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)y=I;else if(y=C.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const H=y.uuid,z=R.uuid;let X=c[H];X===void 0&&(X={},c[H]=X);let $=X[z];$===void 0&&($=y.clone(),X[z]=$,R.addEventListener("dispose",P)),y=$}if(y.visible=R.visible,y.wireframe=R.wireframe,b===Pi?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const H=n.properties.get(y);H.light=C}return y}function x(A,R,C,b,y){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Pi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const z=t.update(A),X=A.material;if(Array.isArray(X)){const $=z.groups;for(let W=0,J=$.length;W<J;W++){const V=$[W],st=X[V.materialIndex];if(st&&st.visible){const ht=M(A,st,b,y);A.onBeforeShadow(n,A,R,C,z,ht,V),n.renderBufferDirect(C,null,z,ht,A,V),A.onAfterShadow(n,A,R,C,z,ht,V)}}}else if(X.visible){const $=M(A,X,b,y);A.onBeforeShadow(n,A,R,C,z,$,null),n.renderBufferDirect(C,null,z,$,A,null),A.onAfterShadow(n,A,R,C,z,$,null)}}const H=A.children;for(let z=0,X=H.length;z<X;z++)x(H[z],R,C,b,y)}function P(A){A.target.removeEventListener("dispose",P);for(const C in c){const b=c[C],y=A.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const f_={[qo]:Yo,[Ko]:Zo,[jo]:Jo,[Cs]:$o,[Yo]:qo,[Zo]:Ko,[Jo]:jo,[$o]:Cs};function p_(n,t){function e(){let L=!1;const nt=new ie;let k=null;const j=new ie(0,0,0,0);return{setMask:function(ct){k!==ct&&!L&&(n.colorMask(ct,ct,ct,ct),k=ct)},setLocked:function(ct){L=ct},setClear:function(ct,ot,Lt,me,Ce){Ce===!0&&(ct*=me,ot*=me,Lt*=me),nt.set(ct,ot,Lt,me),j.equals(nt)===!1&&(n.clearColor(ct,ot,Lt,me),j.copy(nt))},reset:function(){L=!1,k=null,j.set(-1,0,0,0)}}}function i(){let L=!1,nt=!1,k=null,j=null,ct=null;return{setReversed:function(ot){if(nt!==ot){const Lt=t.get("EXT_clip_control");nt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);const me=ct;ct=null,this.setClear(me)}nt=ot},getReversed:function(){return nt},setTest:function(ot){ot?rt(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(ot){k!==ot&&!L&&(n.depthMask(ot),k=ot)},setFunc:function(ot){if(nt&&(ot=f_[ot]),j!==ot){switch(ot){case qo:n.depthFunc(n.NEVER);break;case Yo:n.depthFunc(n.ALWAYS);break;case Ko:n.depthFunc(n.LESS);break;case Cs:n.depthFunc(n.LEQUAL);break;case jo:n.depthFunc(n.EQUAL);break;case $o:n.depthFunc(n.GEQUAL);break;case Zo:n.depthFunc(n.GREATER);break;case Jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=ot}},setLocked:function(ot){L=ot},setClear:function(ot){ct!==ot&&(nt&&(ot=1-ot),n.clearDepth(ot),ct=ot)},reset:function(){L=!1,k=null,j=null,ct=null,nt=!1}}}function s(){let L=!1,nt=null,k=null,j=null,ct=null,ot=null,Lt=null,me=null,Ce=null;return{setTest:function($t){L||($t?rt(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function($t){nt!==$t&&!L&&(n.stencilMask($t),nt=$t)},setFunc:function($t,ei,Mi){(k!==$t||j!==ei||ct!==Mi)&&(n.stencilFunc($t,ei,Mi),k=$t,j=ei,ct=Mi)},setOp:function($t,ei,Mi){(ot!==$t||Lt!==ei||me!==Mi)&&(n.stencilOp($t,ei,Mi),ot=$t,Lt=ei,me=Mi)},setLocked:function($t){L=$t},setClear:function($t){Ce!==$t&&(n.clearStencil($t),Ce=$t)},reset:function(){L=!1,nt=null,k=null,j=null,ct=null,ot=null,Lt=null,me=null,Ce=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,M=null,x=null,P=null,A=null,R=new Mt(0,0,0),C=0,b=!1,y=null,I=null,H=null,z=null,X=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=J>=2);let st=null,ht={};const yt=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),se=new ie().fromArray(yt),Y=new ie().fromArray(Ot);function et(L,nt,k,j){const ct=new Uint8Array(4),ot=n.createTexture();n.bindTexture(L,ot),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<k;Lt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(nt+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return ot}const _t={};_t[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),_t[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_t[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(Cs),Ht(!1),kt(hc),rt(n.CULL_FACE),N(cn);function rt(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function At(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Pt(L,nt){return u[L]!==nt?(n.bindFramebuffer(L,nt),u[L]=nt,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=nt),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function Ft(L,nt){let k=p,j=!1;if(L){k=d.get(nt),k===void 0&&(k=[],d.set(nt,k));const ct=L.textures;if(k.length!==ct.length||k[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Lt=ct.length;ot<Lt;ot++)k[ot]=n.COLOR_ATTACHMENT0+ot;k.length=ct.length,j=!0}}else k[0]!==n.BACK&&(k[0]=n.BACK,j=!0);j&&n.drawBuffers(k)}function fe(L){return g!==L?(n.useProgram(L),g=L,!0):!1}const Gt={[Nn]:n.FUNC_ADD,[md]:n.FUNC_SUBTRACT,[gd]:n.FUNC_REVERSE_SUBTRACT};Gt[_d]=n.MIN,Gt[xd]=n.MAX;const ge={[vd]:n.ZERO,[Sd]:n.ONE,[Md]:n.SRC_COLOR,[Wo]:n.SRC_ALPHA,[wd]:n.SRC_ALPHA_SATURATE,[Td]:n.DST_COLOR,[Ed]:n.DST_ALPHA,[yd]:n.ONE_MINUS_SRC_COLOR,[Xo]:n.ONE_MINUS_SRC_ALPHA,[Ad]:n.ONE_MINUS_DST_COLOR,[bd]:n.ONE_MINUS_DST_ALPHA,[Rd]:n.CONSTANT_COLOR,[Cd]:n.ONE_MINUS_CONSTANT_COLOR,[Pd]:n.CONSTANT_ALPHA,[Id]:n.ONE_MINUS_CONSTANT_ALPHA};function N(L,nt,k,j,ct,ot,Lt,me,Ce,$t){if(L===cn){_===!0&&(At(n.BLEND),_=!1);return}if(_===!1&&(rt(n.BLEND),_=!0),L!==pd){if(L!==m||$t!==b){if((f!==Nn||x!==Nn)&&(n.blendEquation(n.FUNC_ADD),f=Nn,x=Nn),$t)switch(L){case As:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ve:n.blendFunc(n.ONE,n.ONE);break;case uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ve:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}v=null,M=null,P=null,A=null,R.set(0,0,0),C=0,m=L,b=$t}return}ct=ct||nt,ot=ot||k,Lt=Lt||j,(nt!==f||ct!==x)&&(n.blendEquationSeparate(Gt[nt],Gt[ct]),f=nt,x=ct),(k!==v||j!==M||ot!==P||Lt!==A)&&(n.blendFuncSeparate(ge[k],ge[j],ge[ot],ge[Lt]),v=k,M=j,P=ot,A=Lt),(me.equals(R)===!1||Ce!==C)&&(n.blendColor(me.r,me.g,me.b,Ce),R.copy(me),C=Ce),m=L,b=!1}function je(L,nt){L.side===Te?At(n.CULL_FACE):rt(n.CULL_FACE);let k=L.side===Me;nt&&(k=!k),Ht(k),L.blending===As&&L.transparent===!1?N(cn):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const j=L.stencilWrite;o.setTest(j),j&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ce(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(L){y!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),y=L)}function kt(L){L!==ud?(rt(n.CULL_FACE),L!==I&&(L===hc?n.cullFace(n.BACK):L===dd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),I=L}function bt(L){L!==H&&(W&&n.lineWidth(L),H=L)}function ce(L,nt,k){L?(rt(n.POLYGON_OFFSET_FILL),(z!==nt||X!==k)&&(n.polygonOffset(nt,k),z=nt,X=k)):At(n.POLYGON_OFFSET_FILL)}function Et(L){L?rt(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function w(L){L===void 0&&(L=n.TEXTURE0+$-1),st!==L&&(n.activeTexture(L),st=L)}function S(L,nt,k){k===void 0&&(st===null?k=n.TEXTURE0+$-1:k=st);let j=ht[k];j===void 0&&(j={type:void 0,texture:void 0},ht[k]=j),(j.type!==L||j.texture!==nt)&&(st!==k&&(n.activeTexture(k),st=k),n.bindTexture(L,nt||_t[L]),j.type=L,j.texture=nt)}function O(){const L=ht[st];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Wt(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(L){se.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),se.copy(L))}function ft(L){Y.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function Vt(L,nt){let k=c.get(nt);k===void 0&&(k=new WeakMap,c.set(nt,k));let j=k.get(L);j===void 0&&(j=n.getUniformBlockIndex(nt,L.name),k.set(L,j))}function Ut(L,nt){const j=c.get(nt).get(L);l.get(nt)!==j&&(n.uniformBlockBinding(nt,j,L.__bindingPointIndex),l.set(nt,j))}function ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},st=null,ht={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,M=null,x=null,P=null,A=null,R=new Mt(0,0,0),C=0,b=!1,y=null,I=null,H=null,z=null,X=null,se.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:At,bindFramebuffer:Pt,drawBuffers:Ft,useProgram:fe,setBlending:N,setMaterial:je,setFlipSided:Ht,setCullFace:kt,setLineWidth:bt,setPolygonOffset:ce,setScissorTest:Et,activeTexture:w,bindTexture:S,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:Z,texImage2D:dt,texImage3D:Tt,updateUBOMapping:Vt,uniformBlockBinding:Ut,texStorage2D:Wt,texStorage3D:Q,texSubImage2D:q,texSubImage3D:xt,compressedTexSubImage2D:at,compressedTexSubImage3D:ut,scissor:wt,viewport:ft,reset:ae}}function oh(n,t,e,i){const s=m_(i);switch(e){case Cu:return n*t;case Iu:return n*t;case Lu:return n*t*2;case Du:return n*t/s.components*s.byteLength;case zl:return n*t/s.components*s.byteLength;case Uu:return n*t*2/s.components*s.byteLength;case Hl:return n*t*2/s.components*s.byteLength;case Pu:return n*t*3/s.components*s.byteLength;case ci:return n*t*4/s.components*s.byteLength;case kl:return n*t*4/s.components*s.byteLength;case xa:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sa:case Ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:case rl:return Math.max(n,16)*Math.max(t,8)/4;case il:case sl:return Math.max(n,8)*Math.max(t,8)/2;case al:case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ya:case El:case bl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nu:case Tl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Al:case wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m_(n){switch(n){case Vi:case Au:return{byteLength:1,components:1};case fr:case wu:case _r:return{byteLength:2,components:1};case Fl:case Bl:return{byteLength:2,components:4};case zn:case Ol:case Di:return{byteLength:4,components:1};case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function g_(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,S){return p?new OffscreenCanvas(w,S):mr("canvas")}function _(w,S,O){let K=1;const Z=Et(w);if((Z.width>O||Z.height>O)&&(K=O/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const q=Math.floor(K*Z.width),xt=Math.floor(K*Z.height);u===void 0&&(u=g(q,xt));const at=S?g(q,xt):u;return at.width=q,at.height=xt,at.getContext("2d").drawImage(w,0,0,q,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+xt+")."),at}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){n.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(w,S,O,K,Z=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let q=S;if(S===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8)),S===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),S===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8)),S===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),S===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),S===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),S===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),S===n.RGBA){const xt=Z?Da:Xt.getTransfer(K);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=xt===te?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(w,S){let O;return w?S===null||S===zn||S===Ds?O=n.DEPTH24_STENCIL8:S===Di?O=n.DEPTH32F_STENCIL8:S===fr&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===zn||S===Ds?O=n.DEPTH_COMPONENT24:S===Di?O=n.DEPTH_COMPONENT32F:S===fr&&(O=n.DEPTH_COMPONENT16),O}function P(w,S){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==hi&&w.minFilter!==Ye?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function A(w){const S=w.target;S.removeEventListener("dispose",A),C(S),S.isVideoTexture&&h.delete(S)}function R(w){const S=w.target;S.removeEventListener("dispose",R),y(S)}function C(w){const S=i.get(w);if(S.__webglInit===void 0)return;const O=w.source,K=d.get(O);if(K){const Z=K[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&b(w),Object.keys(K).length===0&&d.delete(O)}i.remove(w)}function b(w){const S=i.get(w);n.deleteTexture(S.__webglTexture);const O=w.source,K=d.get(O);delete K[S.__cacheKey],a.memory.textures--}function y(w){const S=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Z=0;Z<S.__webglFramebuffer[K].length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[K][Z]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const O=w.textures;for(let K=0,Z=O.length;K<Z;K++){const q=i.get(O[K]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(O[K])}i.remove(w)}let I=0;function H(){I=0}function z(){const w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function X(w){const S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function $(w,S){const O=i.get(w);if(w.isVideoTexture&&bt(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){const K=w.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,w,S);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+S)}function W(w,S){const O=i.get(w);if(w.version>0&&O.__version!==w.version){Y(O,w,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+S)}function J(w,S){const O=i.get(w);if(w.version>0&&O.__version!==w.version){Y(O,w,S);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+S)}function V(w,S){const O=i.get(w);if(w.version>0&&O.__version!==w.version){et(O,w,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+S)}const st={[Ls]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},ht={[hi]:n.NEAREST,[Hd]:n.NEAREST_MIPMAP_NEAREST,[wr]:n.NEAREST_MIPMAP_LINEAR,[Ye]:n.LINEAR,[Ba]:n.LINEAR_MIPMAP_NEAREST,[Fn]:n.LINEAR_MIPMAP_LINEAR},yt={[Wd]:n.NEVER,[$d]:n.ALWAYS,[Xd]:n.LESS,[Ou]:n.LEQUAL,[qd]:n.EQUAL,[jd]:n.GEQUAL,[Yd]:n.GREATER,[Kd]:n.NOTEQUAL};function Ot(w,S){if(S.type===Di&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ye||S.magFilter===Ba||S.magFilter===wr||S.magFilter===Fn||S.minFilter===Ye||S.minFilter===Ba||S.minFilter===wr||S.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,st[S.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,st[S.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,st[S.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ht[S.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ht[S.minFilter]),S.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hi||S.minFilter!==wr&&S.minFilter!==Fn||S.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function se(w,S){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",A));const K=S.source;let Z=d.get(K);Z===void 0&&(Z={},d.set(K,Z));const q=X(S);if(q!==w.__cacheKey){Z[q]===void 0&&(Z[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[q].usedTimes++;const xt=Z[w.__cacheKey];xt!==void 0&&(Z[w.__cacheKey].usedTimes--,xt.usedTimes===0&&b(S)),w.__cacheKey=q,w.__webglTexture=Z[q].texture}return O}function Y(w,S,O){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);const Z=se(w,S),q=S.source;e.bindTexture(K,w.__webglTexture,n.TEXTURE0+O);const xt=i.get(q);if(q.version!==xt.__version||Z===!0){e.activeTexture(n.TEXTURE0+O);const at=Xt.getPrimaries(Xt.workingColorSpace),ut=S.colorSpace===on?null:Xt.getPrimaries(S.colorSpace),Wt=S.colorSpace===on||at===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Q=_(S.image,!1,s.maxTextureSize);Q=ce(S,Q);const dt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type);let wt=M(S.internalFormat,dt,Tt,S.colorSpace,S.isVideoTexture);Ot(K,S);let ft;const Vt=S.mipmaps,Ut=S.isVideoTexture!==!0,ae=xt.__version===void 0||Z===!0,L=q.dataReady,nt=P(S,Q);if(S.isDepthTexture)wt=x(S.format===Us,S.type),ae&&(Ut?e.texStorage2D(n.TEXTURE_2D,1,wt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,wt,Q.width,Q.height,0,dt,Tt,null));else if(S.isDataTexture)if(Vt.length>0){Ut&&ae&&e.texStorage2D(n.TEXTURE_2D,nt,wt,Vt[0].width,Vt[0].height);for(let k=0,j=Vt.length;k<j;k++)ft=Vt[k],Ut?L&&e.texSubImage2D(n.TEXTURE_2D,k,0,0,ft.width,ft.height,dt,Tt,ft.data):e.texImage2D(n.TEXTURE_2D,k,wt,ft.width,ft.height,0,dt,Tt,ft.data);S.generateMipmaps=!1}else Ut?(ae&&e.texStorage2D(n.TEXTURE_2D,nt,wt,Q.width,Q.height),L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,dt,Tt,Q.data)):e.texImage2D(n.TEXTURE_2D,0,wt,Q.width,Q.height,0,dt,Tt,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ut&&ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,wt,Vt[0].width,Vt[0].height,Q.depth);for(let k=0,j=Vt.length;k<j;k++)if(ft=Vt[k],S.format!==ci)if(dt!==null)if(Ut){if(L)if(S.layerUpdates.size>0){const ct=oh(ft.width,ft.height,S.format,S.type);for(const ot of S.layerUpdates){const Lt=ft.data.subarray(ot*ct/ft.data.BYTES_PER_ELEMENT,(ot+1)*ct/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,k,0,0,ot,ft.width,ft.height,1,dt,Lt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,k,0,0,0,ft.width,ft.height,Q.depth,dt,ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,k,wt,ft.width,ft.height,Q.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?L&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,k,0,0,0,ft.width,ft.height,Q.depth,dt,Tt,ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,k,wt,ft.width,ft.height,Q.depth,0,dt,Tt,ft.data)}else{Ut&&ae&&e.texStorage2D(n.TEXTURE_2D,nt,wt,Vt[0].width,Vt[0].height);for(let k=0,j=Vt.length;k<j;k++)ft=Vt[k],S.format!==ci?dt!==null?Ut?L&&e.compressedTexSubImage2D(n.TEXTURE_2D,k,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(n.TEXTURE_2D,k,wt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?L&&e.texSubImage2D(n.TEXTURE_2D,k,0,0,ft.width,ft.height,dt,Tt,ft.data):e.texImage2D(n.TEXTURE_2D,k,wt,ft.width,ft.height,0,dt,Tt,ft.data)}else if(S.isDataArrayTexture)if(Ut){if(ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,wt,Q.width,Q.height,Q.depth),L)if(S.layerUpdates.size>0){const k=oh(Q.width,Q.height,S.format,S.type);for(const j of S.layerUpdates){const ct=Q.data.subarray(j*k/Q.data.BYTES_PER_ELEMENT,(j+1)*k/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,Q.width,Q.height,1,dt,Tt,ct)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,Tt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,Q.width,Q.height,Q.depth,0,dt,Tt,Q.data);else if(S.isData3DTexture)Ut?(ae&&e.texStorage3D(n.TEXTURE_3D,nt,wt,Q.width,Q.height,Q.depth),L&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,Tt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,wt,Q.width,Q.height,Q.depth,0,dt,Tt,Q.data);else if(S.isFramebufferTexture){if(ae)if(Ut)e.texStorage2D(n.TEXTURE_2D,nt,wt,Q.width,Q.height);else{let k=Q.width,j=Q.height;for(let ct=0;ct<nt;ct++)e.texImage2D(n.TEXTURE_2D,ct,wt,k,j,0,dt,Tt,null),k>>=1,j>>=1}}else if(Vt.length>0){if(Ut&&ae){const k=Et(Vt[0]);e.texStorage2D(n.TEXTURE_2D,nt,wt,k.width,k.height)}for(let k=0,j=Vt.length;k<j;k++)ft=Vt[k],Ut?L&&e.texSubImage2D(n.TEXTURE_2D,k,0,0,dt,Tt,ft):e.texImage2D(n.TEXTURE_2D,k,wt,dt,Tt,ft);S.generateMipmaps=!1}else if(Ut){if(ae){const k=Et(Q);e.texStorage2D(n.TEXTURE_2D,nt,wt,k.width,k.height)}L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Tt,Q)}else e.texImage2D(n.TEXTURE_2D,0,wt,dt,Tt,Q);m(S)&&f(K),xt.__version=q.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function et(w,S,O){if(S.image.length!==6)return;const K=se(w,S),Z=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+O);const q=i.get(Z);if(Z.version!==q.__version||K===!0){e.activeTexture(n.TEXTURE0+O);const xt=Xt.getPrimaries(Xt.workingColorSpace),at=S.colorSpace===on?null:Xt.getPrimaries(S.colorSpace),ut=S.colorSpace===on||xt===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const Wt=S.isCompressedTexture||S.image[0].isCompressedTexture,Q=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!Wt&&!Q?dt[j]=_(S.image[j],!0,s.maxCubemapSize):dt[j]=Q?S.image[j].image:S.image[j],dt[j]=ce(S,dt[j]);const Tt=dt[0],wt=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),Vt=M(S.internalFormat,wt,ft,S.colorSpace),Ut=S.isVideoTexture!==!0,ae=q.__version===void 0||K===!0,L=Z.dataReady;let nt=P(S,Tt);Ot(n.TEXTURE_CUBE_MAP,S);let k;if(Wt){Ut&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,nt,Vt,Tt.width,Tt.height);for(let j=0;j<6;j++){k=dt[j].mipmaps;for(let ct=0;ct<k.length;ct++){const ot=k[ct];S.format!==ci?wt!==null?Ut?L&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,0,0,ot.width,ot.height,wt,ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,Vt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,0,0,ot.width,ot.height,wt,ft,ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,Vt,ot.width,ot.height,0,wt,ft,ot.data)}}}else{if(k=S.mipmaps,Ut&&ae){k.length>0&&nt++;const j=Et(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,nt,Vt,j.width,j.height)}for(let j=0;j<6;j++)if(Q){Ut?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,wt,ft,dt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Vt,dt[j].width,dt[j].height,0,wt,ft,dt[j].data);for(let ct=0;ct<k.length;ct++){const Lt=k[ct].image[j].image;Ut?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,0,0,Lt.width,Lt.height,wt,ft,Lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,Vt,Lt.width,Lt.height,0,wt,ft,Lt.data)}}else{Ut?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,wt,ft,dt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Vt,wt,ft,dt[j]);for(let ct=0;ct<k.length;ct++){const ot=k[ct];Ut?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,0,0,wt,ft,ot.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,Vt,wt,ft,ot.image[j])}}}m(S)&&f(n.TEXTURE_CUBE_MAP),q.__version=Z.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function _t(w,S,O,K,Z,q){const xt=r.convert(O.format,O.colorSpace),at=r.convert(O.type),ut=M(O.internalFormat,xt,at,O.colorSpace),Wt=i.get(S),Q=i.get(O);if(Q.__renderTarget=S,!Wt.__hasExternalTextures){const dt=Math.max(1,S.width>>q),Tt=Math.max(1,S.height>>q);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,q,ut,dt,Tt,S.depth,0,xt,at,null):e.texImage2D(Z,q,ut,dt,Tt,0,xt,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),kt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Z,Q.__webglTexture,0,Ht(S)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Z,Q.__webglTexture,q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(w,S,O){if(n.bindRenderbuffer(n.RENDERBUFFER,w),S.depthBuffer){const K=S.depthTexture,Z=K&&K.isDepthTexture?K.type:null,q=x(S.stencilBuffer,Z),xt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=Ht(S);kt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,q,S.width,S.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,w)}else{const K=S.textures;for(let Z=0;Z<K.length;Z++){const q=K[Z],xt=r.convert(q.format,q.colorSpace),at=r.convert(q.type),ut=M(q.internalFormat,xt,at,q.colorSpace),Wt=Ht(S);O&&kt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,ut,S.width,S.height):kt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt,ut,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ut,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);const Z=K.__webglTexture,q=Ht(S);if(S.depthTexture.format===ws)kt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(S.depthTexture.format===Us)kt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Pt(w){const S=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){const K=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=K}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");At(S.__webglFramebuffer,w)}else if(O){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),rt(S.__webglDepthbuffer[K],w,!1);else{const Z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),rt(S.__webglDepthbuffer,w,!1);else{const K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Z)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(w,S,O){const K=i.get(w);S!==void 0&&_t(K.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Pt(w)}function fe(w){const S=w.texture,O=i.get(w),K=i.get(S);w.addEventListener("dispose",R);const Z=w.textures,q=w.isWebGLCubeRenderTarget===!0,xt=Z.length>1;if(xt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,a.memory.textures++),q){O.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[at]=[];for(let ut=0;ut<S.mipmaps.length;ut++)O.__webglFramebuffer[at][ut]=n.createFramebuffer()}else O.__webglFramebuffer[at]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)O.__webglFramebuffer[at]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(xt)for(let at=0,ut=Z.length;at<ut;at++){const Wt=i.get(Z[at]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&kt(w)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let at=0;at<Z.length;at++){const ut=Z[at];O.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[at]);const Wt=r.convert(ut.format,ut.colorSpace),Q=r.convert(ut.type),dt=M(ut.internalFormat,Wt,Q,ut.colorSpace,w.isXRRenderTarget===!0),Tt=Ht(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,dt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,O.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(O.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Ot(n.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)_t(O.__webglFramebuffer[at][ut],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ut);else _t(O.__webglFramebuffer[at],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(S)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let at=0,ut=Z.length;at<ut;at++){const Wt=Z[at],Q=i.get(Wt);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture),Ot(n.TEXTURE_2D,Wt),_t(O.__webglFramebuffer,w,Wt,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,0),m(Wt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(at=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,K.__webglTexture),Ot(at,S),S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)_t(O.__webglFramebuffer[ut],w,S,n.COLOR_ATTACHMENT0,at,ut);else _t(O.__webglFramebuffer,w,S,n.COLOR_ATTACHMENT0,at,0);m(S)&&f(at),e.unbindTexture()}w.depthBuffer&&Pt(w)}function Gt(w){const S=w.textures;for(let O=0,K=S.length;O<K;O++){const Z=S[O];if(m(Z)){const q=v(w),xt=i.get(Z).__webglTexture;e.bindTexture(q,xt),f(q),e.unbindTexture()}}}const ge=[],N=[];function je(w){if(w.samples>0){if(kt(w)===!1){const S=w.textures,O=w.width,K=w.height;let Z=n.COLOR_BUFFER_BIT;const q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(w),at=S.length>1;if(at)for(let ut=0;ut<S.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ut=0;ut<S.length;ut++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[ut]);const Wt=i.get(S[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Wt,0)}n.blitFramebuffer(0,0,O,K,0,0,O,K,Z,n.NEAREST),l===!0&&(ge.length=0,N.length=0,ge.push(n.COLOR_ATTACHMENT0+ut),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ge.push(q),N.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let ut=0;ut<S.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,xt.__webglColorRenderbuffer[ut]);const Wt=i.get(S[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,Wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const S=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ht(w){return Math.min(s.maxSamples,w.samples)}function kt(w){const S=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function bt(w){const S=a.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function ce(w,S){const O=w.colorSpace,K=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Bs&&O!==on&&(Xt.getTransfer(O)===te?(K!==ci||Z!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function Et(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Ft,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=kt}function __(n,t){function e(i,s=on){let r;const a=Xt.getTransfer(s);if(i===Vi)return n.UNSIGNED_BYTE;if(i===Fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ru)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Au)return n.BYTE;if(i===wu)return n.SHORT;if(i===fr)return n.UNSIGNED_SHORT;if(i===Ol)return n.INT;if(i===zn)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===_r)return n.HALF_FLOAT;if(i===Cu)return n.ALPHA;if(i===Pu)return n.RGB;if(i===ci)return n.RGBA;if(i===Iu)return n.LUMINANCE;if(i===Lu)return n.LUMINANCE_ALPHA;if(i===ws)return n.DEPTH_COMPONENT;if(i===Us)return n.DEPTH_STENCIL;if(i===Du)return n.RED;if(i===zl)return n.RED_INTEGER;if(i===Uu)return n.RG;if(i===Hl)return n.RG_INTEGER;if(i===kl)return n.RGBA_INTEGER;if(i===xa||i===va||i===Sa||i===Ma)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===nl||i===sl||i===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===ol||i===ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===al||i===ol)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ll)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===_l||i===xl||i===vl||i===Sl||i===Ml||i===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cl)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hl)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pl)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ml)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gl)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vl)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sl)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ml)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yl)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ya||i===El||i===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ya)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nu||i===Tl||i===Al||i===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ya)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class x_ extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Jt extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const v_={type:"move"};class uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`;class y_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Ne,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new fn({vertexShader:S_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class E_ extends kn{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=new y_,m=e.getContextAttributes();let f=null,v=null;const M=[],x=[],P=new St;let A=null;const R=new qe;R.viewport=new ie;const C=new qe;C.viewport=new ie;const b=[R,C],y=new x_;let I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=M[Y];return et===void 0&&(et=new uo,M[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=M[Y];return et===void 0&&(et=new uo,M[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=M[Y];return et===void 0&&(et=new uo,M[Y]=et),et.getHandSpace()};function z(Y){const et=x.indexOf(Y.inputSource);if(et===-1)return;const _t=M[et];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,c||a),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<M.length;Y++){const et=x[Y];et!==null&&(x[Y]=null,M[Y].disconnect(et))}I=null,H=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,v=null,se.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Hn(p.framebufferWidth,p.framebufferHeight,{format:ci,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,_t=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Us:ws,_t=m.stencil?Ds:zn);const At={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Hn(d.textureWidth,d.textureHeight,{format:ci,type:Vi,depthTexture:new Ku(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Y){for(let et=0;et<Y.removed.length;et++){const _t=Y.removed[et],rt=x.indexOf(_t);rt>=0&&(x[rt]=null,M[rt].disconnect(_t))}for(let et=0;et<Y.added.length;et++){const _t=Y.added[et];let rt=x.indexOf(_t);if(rt===-1){for(let Pt=0;Pt<M.length;Pt++)if(Pt>=x.length){x.push(_t),rt=Pt;break}else if(x[Pt]===null){x[Pt]=_t,rt=Pt;break}if(rt===-1)break}const At=M[rt];At&&At.connect(_t)}}const W=new T,J=new T;function V(Y,et,_t){W.setFromMatrixPosition(et.matrixWorld),J.setFromMatrixPosition(_t.matrixWorld);const rt=W.distanceTo(J),At=et.projectionMatrix.elements,Pt=_t.projectionMatrix.elements,Ft=At[14]/(At[10]-1),fe=At[14]/(At[10]+1),Gt=(At[9]+1)/At[5],ge=(At[9]-1)/At[5],N=(At[8]-1)/At[0],je=(Pt[8]+1)/Pt[0],Ht=Ft*N,kt=Ft*je,bt=rt/(-N+je),ce=bt*-N;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ce),Y.translateZ(bt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Et=Ft+bt,w=fe+bt,S=Ht-ce,O=kt+(rt-ce),K=Gt*fe/w*Et,Z=ge*fe/w*Et;Y.projectionMatrix.makePerspective(S,O,K,Z,Et,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function st(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let et=Y.near,_t=Y.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(_t=_.depthFar)),y.near=C.near=R.near=et,y.far=C.far=R.far=_t,(I!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,H=y.far),R.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,y.layers.mask=R.layers.mask|C.layers.mask;const rt=Y.parent,At=y.cameras;st(y,rt);for(let Pt=0;Pt<At.length;Pt++)st(At[Pt],rt);At.length===2?V(y,R,C):y.projectionMatrix.copy(R.projectionMatrix),ht(Y,y,rt)};function ht(Y,et,_t){_t===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=pr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let yt=null;function Ot(Y,et){if(h=et.getViewerPose(c||a),g=et,h!==null){const _t=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let rt=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let Pt=0;Pt<_t.length;Pt++){const Ft=_t[Pt];let fe=null;if(p!==null)fe=p.getViewport(Ft);else{const ge=u.getViewSubImage(d,Ft);fe=ge.viewport,Pt===0&&(t.setRenderTargetTextures(v,ge.colorTexture,d.ignoreDepthValues?void 0:ge.depthStencilTexture),t.setRenderTarget(v))}let Gt=b[Pt];Gt===void 0&&(Gt=new qe,Gt.layers.enable(Pt),Gt.viewport=new ie,b[Pt]=Gt),Gt.matrix.fromArray(Ft.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ft.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(fe.x,fe.y,fe.width,fe.height),Pt===0&&(y.matrix.copy(Gt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(Gt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){const Pt=u.getDepthInformation(_t[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,s.renderState)}}for(let _t=0;_t<M.length;_t++){const rt=x[_t],At=M[_t];rt!==null&&At!==void 0&&At.update(rt,et,c||a)}yt&&yt(Y,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const se=new Yu;se.setAnimationLoop(Ot),this.setAnimationLoop=function(Y){yt=Y},this.dispose=function(){}}}const Sn=new Ke,b_=new ne;function T_(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Wu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,M,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,v,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Me&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Me&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=t.get(f),M=v.envMap,x=v.envMapRotation;M&&(m.envMap.value=M,Sn.copy(x),Sn.x*=-1,Sn.y*=-1,Sn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Sn.y*=-1,Sn.z*=-1),m.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(Sn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Me&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function A_(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){const x=M.program;i.uniformBlockBinding(v,x)}function c(v,M){let x=s[v.id];x===void 0&&(g(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",m));const P=M.program;i.updateUBOMapping(v,P);const A=t.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function h(v){const M=u();v.__bindingPointIndex=M;const x=n.createBuffer(),P=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const M=s[v.id],x=v.uniforms,P=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,R=x.length;A<R;A++){const C=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,y=C.length;b<y;b++){const I=C[b];if(p(I,A,b,P)===!0){const H=I.__offset,z=Array.isArray(I.value)?I.value:[I.value];let X=0;for(let $=0;$<z.length;$++){const W=z[$],J=_(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,H+X,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,M,x,P){const A=v.value,R=M+"_"+x;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{const C=P[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return P[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(v){const M=v.uniforms;let x=0;const P=16;for(let R=0,C=M.length;R<C;R++){const b=Array.isArray(M[R])?M[R]:[M[R]];for(let y=0,I=b.length;y<I;y++){const H=b[y],z=Array.isArray(H.value)?H.value:[H.value];for(let X=0,$=z.length;X<$;X++){const W=z[X],J=_(W),V=x%P,st=V%J.boundary,ht=V+st;x+=st,ht!==0&&P-ht<J.storage&&(x+=P-ht),H.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=J.storage}}}const A=x%P;return A>0&&(x+=P-A),v.__size=x,v.__cache={},this}function _(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(const v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class w_{constructor(t={}){const{canvas:e=pf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jt,this.toneMapping=hn,this.toneMappingExposure=1;const x=this;let P=!1,A=0,R=0,C=null,b=-1,y=null;const I=new ie,H=new ie;let z=null;const X=new Mt(0);let $=0,W=e.width,J=e.height,V=1,st=null,ht=null;const yt=new ie(0,0,W,J),Ot=new ie(0,0,W,J);let se=!1;const Y=new Wl;let et=!1,_t=!1;const rt=new ne,At=new ne,Pt=new T,Ft=new ie,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function ge(){return C===null?V:1}let N=i;function je(E,D){return e.getContext(E,D)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ul}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",ot,!1),N===null){const D="webgl2";if(N=je(D,E),N===null)throw je(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ht,kt,bt,ce,Et,w,S,O,K,Z,q,xt,at,ut,Wt,Q,dt,Tt,wt,ft,Vt,Ut,ae,L;function nt(){Ht=new L0(N),Ht.init(),Ut=new __(N,Ht),kt=new T0(N,Ht,t,Ut),bt=new p_(N,Ht),kt.reverseDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),ce=new N0(N),Et=new Qg,w=new g_(N,Ht,bt,Et,kt,Ut,ce),S=new w0(x),O=new I0(x),K=new kf(N),ae=new E0(N,K),Z=new D0(N,K,ce,ae),q=new F0(N,Z,K,ce),wt=new O0(N,kt,w),Q=new A0(Et),xt=new Jg(x,S,O,Ht,kt,ae,Q),at=new T_(x,Et),ut=new e_,Wt=new o_(Ht),Tt=new y0(x,S,O,bt,q,p,l),dt=new d_(x,q,kt),L=new A_(N,ce,kt,bt),ft=new b0(N,Ht,ce),Vt=new U0(N,Ht,ce),ce.programs=xt.programs,x.capabilities=kt,x.extensions=Ht,x.properties=Et,x.renderLists=ut,x.shadowMap=dt,x.state=bt,x.info=ce}nt();const k=new E_(x,N);this.xr=k,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=Ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(W,J,!1))},this.getSize=function(E){return E.set(W,J)},this.setSize=function(E,D,F=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,J=D,e.width=Math.floor(E*V),e.height=Math.floor(D*V),F===!0&&(e.style.width=E+"px",e.style.height=D+"px"),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(W*V,J*V).floor()},this.setDrawingBufferSize=function(E,D,F){W=E,J=D,V=F,e.width=Math.floor(E*F),e.height=Math.floor(D*F),this.setViewport(0,0,E,D)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(yt)},this.setViewport=function(E,D,F,B){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,D,F,B),bt.viewport(I.copy(yt).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(Ot)},this.setScissor=function(E,D,F,B){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,D,F,B),bt.scissor(H.copy(Ot).multiplyScalar(V).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){bt.setScissorTest(se=E)},this.setOpaqueSort=function(E){st=E},this.setTransparentSort=function(E){ht=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(E=!0,D=!0,F=!0){let B=0;if(E){let U=!1;if(C!==null){const tt=C.texture.format;U=tt===kl||tt===Hl||tt===zl}if(U){const tt=C.texture.type,lt=tt===Vi||tt===zn||tt===fr||tt===Ds||tt===Fl||tt===Bl,pt=Tt.getClearColor(),mt=Tt.getClearAlpha(),Rt=pt.r,Dt=pt.g,gt=pt.b;lt?(g[0]=Rt,g[1]=Dt,g[2]=gt,g[3]=mt,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Rt,_[1]=Dt,_[2]=gt,_[3]=mt,N.clearBufferiv(N.COLOR,0,_))}else B|=N.COLOR_BUFFER_BIT}D&&(B|=N.DEPTH_BUFFER_BIT),F&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),ut.dispose(),Wt.dispose(),Et.dispose(),S.dispose(),O.dispose(),q.dispose(),ae.dispose(),L.dispose(),xt.dispose(),k.dispose(),k.removeEventListener("sessionstart",ic),k.removeEventListener("sessionend",nc),pn.stop()};function j(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const E=ce.autoReset,D=dt.enabled,F=dt.autoUpdate,B=dt.needsUpdate,U=dt.type;nt(),ce.autoReset=E,dt.enabled=D,dt.autoUpdate=F,dt.needsUpdate=B,dt.type=U}function ot(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Lt(E){const D=E.target;D.removeEventListener("dispose",Lt),me(D)}function me(E){Ce(E),Et.remove(E)}function Ce(E){const D=Et.get(E).programs;D!==void 0&&(D.forEach(function(F){xt.releaseProgram(F)}),E.isShaderMaterial&&xt.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,F,B,U,tt){D===null&&(D=fe);const lt=U.isMesh&&U.matrixWorld.determinant()<0,pt=ld(E,D,F,B,U);bt.setMaterial(B,lt);let mt=F.index,Rt=1;if(B.wireframe===!0){if(mt=Z.getWireframeAttribute(F),mt===void 0)return;Rt=2}const Dt=F.drawRange,gt=F.attributes.position;let qt=Dt.start*Rt,oe=(Dt.start+Dt.count)*Rt;tt!==null&&(qt=Math.max(qt,tt.start*Rt),oe=Math.min(oe,(tt.start+tt.count)*Rt)),mt!==null?(qt=Math.max(qt,0),oe=Math.min(oe,mt.count)):gt!=null&&(qt=Math.max(qt,0),oe=Math.min(oe,gt.count));const he=oe-qt;if(he<0||he===1/0)return;ae.setup(U,B,pt,F,mt);let ze,Yt=ft;if(mt!==null&&(ze=K.get(mt),Yt=Vt,Yt.setIndex(ze)),U.isMesh)B.wireframe===!0?(bt.setLineWidth(B.wireframeLinewidth*ge()),Yt.setMode(N.LINES)):Yt.setMode(N.TRIANGLES);else if(U.isLine){let vt=B.linewidth;vt===void 0&&(vt=1),bt.setLineWidth(vt*ge()),U.isLineSegments?Yt.setMode(N.LINES):U.isLineLoop?Yt.setMode(N.LINE_LOOP):Yt.setMode(N.LINE_STRIP)}else U.isPoints?Yt.setMode(N.POINTS):U.isSprite&&Yt.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Yt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Yt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const vt=U._multiDrawStarts,yi=U._multiDrawCounts,Kt=U._multiDrawCount,ii=mt?K.get(mt).bytesPerElement:1,Gn=Et.get(B).currentProgram.getUniforms();for(let Ve=0;Ve<Kt;Ve++)Gn.setValue(N,"_gl_DrawID",Ve),Yt.render(vt[Ve]/ii,yi[Ve])}else if(U.isInstancedMesh)Yt.renderInstances(qt,he,U.count);else if(F.isInstancedBufferGeometry){const vt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,yi=Math.min(F.instanceCount,vt);Yt.renderInstances(qt,he,yi)}else Yt.render(qt,he)};function $t(E,D,F){E.transparent===!0&&E.side===Te&&E.forceSinglePass===!1?(E.side=Me,E.needsUpdate=!0,Ar(E,D,F),E.side=dn,E.needsUpdate=!0,Ar(E,D,F),E.side=Te):Ar(E,D,F)}this.compile=function(E,D,F=null){F===null&&(F=E),f=Wt.get(F),f.init(D),M.push(f),F.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),E!==F&&E.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const B=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const tt=U.material;if(tt)if(Array.isArray(tt))for(let lt=0;lt<tt.length;lt++){const pt=tt[lt];$t(pt,F,U),B.add(pt)}else $t(tt,F,U),B.add(tt)}),M.pop(),f=null,B},this.compileAsync=function(E,D,F=null){const B=this.compile(E,D,F);return new Promise(U=>{function tt(){if(B.forEach(function(lt){Et.get(lt).currentProgram.isReady()&&B.delete(lt)}),B.size===0){U(E);return}setTimeout(tt,10)}Ht.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ei=null;function Mi(E){ei&&ei(E)}function ic(){pn.stop()}function nc(){pn.start()}const pn=new Yu;pn.setAnimationLoop(Mi),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(E){ei=E,k.setAnimationLoop(E),E===null?pn.stop():pn.start()},k.addEventListener("sessionstart",ic),k.addEventListener("sessionend",nc),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(D),D=k.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,D,C),f=Wt.get(E,M.length),f.init(D),M.push(f),At.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(At),_t=this.localClippingEnabled,et=Q.init(this.clippingPlanes,_t),m=ut.get(E,v.length),m.init(),v.push(m),k.enabled===!0&&k.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&Fa(tt,D,-1/0,x.sortObjects)}Fa(E,D,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(st,ht),Gt=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Gt&&Tt.addToRenderList(m,E),this.info.render.frame++,et===!0&&Q.beginShadows();const F=f.state.shadowsArray;dt.render(F,E,D),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=m.opaque,U=m.transmissive;if(f.setupLights(),D.isArrayCamera){const tt=D.cameras;if(U.length>0)for(let lt=0,pt=tt.length;lt<pt;lt++){const mt=tt[lt];rc(B,U,E,mt)}Gt&&Tt.render(E);for(let lt=0,pt=tt.length;lt<pt;lt++){const mt=tt[lt];sc(m,E,mt,mt.viewport)}}else U.length>0&&rc(B,U,E,D),Gt&&Tt.render(E),sc(m,E,D);C!==null&&(w.updateMultisampleRenderTarget(C),w.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,D),ae.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(f=M[M.length-1],et===!0&&Q.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Fa(E,D,F,B){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)F=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){B&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(At);const lt=q.update(E),pt=E.material;pt.visible&&m.push(E,lt,pt,F,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const lt=q.update(E),pt=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ft.copy(lt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(At)),Array.isArray(pt)){const mt=lt.groups;for(let Rt=0,Dt=mt.length;Rt<Dt;Rt++){const gt=mt[Rt],qt=pt[gt.materialIndex];qt&&qt.visible&&m.push(E,lt,qt,F,Ft.z,gt)}}else pt.visible&&m.push(E,lt,pt,F,Ft.z,null)}}const tt=E.children;for(let lt=0,pt=tt.length;lt<pt;lt++)Fa(tt[lt],D,F,B)}function sc(E,D,F,B){const U=E.opaque,tt=E.transmissive,lt=E.transparent;f.setupLightsView(F),et===!0&&Q.setGlobalState(x.clippingPlanes,F),B&&bt.viewport(I.copy(B)),U.length>0&&Tr(U,D,F),tt.length>0&&Tr(tt,D,F),lt.length>0&&Tr(lt,D,F),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function rc(E,D,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[B.id]===void 0&&(f.state.transmissionRenderTarget[B.id]=new Hn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?_r:Vi,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));const tt=f.state.transmissionRenderTarget[B.id],lt=B.viewport||I;tt.setSize(lt.z,lt.w);const pt=x.getRenderTarget();x.setRenderTarget(tt),x.getClearColor(X),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),Gt&&Tt.render(F);const mt=x.toneMapping;x.toneMapping=hn;const Rt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),f.setupLightsView(B),et===!0&&Q.setGlobalState(x.clippingPlanes,B),Tr(E,F,B),w.updateMultisampleRenderTarget(tt),w.updateRenderTargetMipmap(tt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let gt=0,qt=D.length;gt<qt;gt++){const oe=D[gt],he=oe.object,ze=oe.geometry,Yt=oe.material,vt=oe.group;if(Yt.side===Te&&he.layers.test(B.layers)){const yi=Yt.side;Yt.side=Me,Yt.needsUpdate=!0,ac(he,F,B,ze,Yt,vt),Yt.side=yi,Yt.needsUpdate=!0,Dt=!0}}Dt===!0&&(w.updateMultisampleRenderTarget(tt),w.updateRenderTargetMipmap(tt))}x.setRenderTarget(pt),x.setClearColor(X,$),Rt!==void 0&&(B.viewport=Rt),x.toneMapping=mt}function Tr(E,D,F){const B=D.isScene===!0?D.overrideMaterial:null;for(let U=0,tt=E.length;U<tt;U++){const lt=E[U],pt=lt.object,mt=lt.geometry,Rt=B===null?lt.material:B,Dt=lt.group;pt.layers.test(F.layers)&&ac(pt,D,F,mt,Rt,Dt)}}function ac(E,D,F,B,U,tt){E.onBeforeRender(x,D,F,B,U,tt),E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(x,D,F,B,E,tt),U.transparent===!0&&U.side===Te&&U.forceSinglePass===!1?(U.side=Me,U.needsUpdate=!0,x.renderBufferDirect(F,D,B,U,E,tt),U.side=dn,U.needsUpdate=!0,x.renderBufferDirect(F,D,B,U,E,tt),U.side=Te):x.renderBufferDirect(F,D,B,U,E,tt),E.onAfterRender(x,D,F,B,U,tt)}function Ar(E,D,F){D.isScene!==!0&&(D=fe);const B=Et.get(E),U=f.state.lights,tt=f.state.shadowsArray,lt=U.state.version,pt=xt.getParameters(E,U.state,tt,D,F),mt=xt.getProgramCacheKey(pt);let Rt=B.programs;B.environment=E.isMeshStandardMaterial?D.environment:null,B.fog=D.fog,B.envMap=(E.isMeshStandardMaterial?O:S).get(E.envMap||B.environment),B.envMapRotation=B.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Rt===void 0&&(E.addEventListener("dispose",Lt),Rt=new Map,B.programs=Rt);let Dt=Rt.get(mt);if(Dt!==void 0){if(B.currentProgram===Dt&&B.lightsStateVersion===lt)return lc(E,pt),Dt}else pt.uniforms=xt.getUniforms(E),E.onBeforeCompile(pt,x),Dt=xt.acquireProgram(pt,mt),Rt.set(mt,Dt),B.uniforms=pt.uniforms;const gt=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(gt.clippingPlanes=Q.uniform),lc(E,pt),B.needsLights=hd(E),B.lightsStateVersion=lt,B.needsLights&&(gt.ambientLightColor.value=U.state.ambient,gt.lightProbe.value=U.state.probe,gt.directionalLights.value=U.state.directional,gt.directionalLightShadows.value=U.state.directionalShadow,gt.spotLights.value=U.state.spot,gt.spotLightShadows.value=U.state.spotShadow,gt.rectAreaLights.value=U.state.rectArea,gt.ltc_1.value=U.state.rectAreaLTC1,gt.ltc_2.value=U.state.rectAreaLTC2,gt.pointLights.value=U.state.point,gt.pointLightShadows.value=U.state.pointShadow,gt.hemisphereLights.value=U.state.hemi,gt.directionalShadowMap.value=U.state.directionalShadowMap,gt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,gt.spotShadowMap.value=U.state.spotShadowMap,gt.spotLightMatrix.value=U.state.spotLightMatrix,gt.spotLightMap.value=U.state.spotLightMap,gt.pointShadowMap.value=U.state.pointShadowMap,gt.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=Dt,B.uniformsList=null,Dt}function oc(E){if(E.uniformsList===null){const D=E.currentProgram.getUniforms();E.uniformsList=Ea.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function lc(E,D){const F=Et.get(E);F.outputColorSpace=D.outputColorSpace,F.batching=D.batching,F.batchingColor=D.batchingColor,F.instancing=D.instancing,F.instancingColor=D.instancingColor,F.instancingMorph=D.instancingMorph,F.skinning=D.skinning,F.morphTargets=D.morphTargets,F.morphNormals=D.morphNormals,F.morphColors=D.morphColors,F.morphTargetsCount=D.morphTargetsCount,F.numClippingPlanes=D.numClippingPlanes,F.numIntersection=D.numClipIntersection,F.vertexAlphas=D.vertexAlphas,F.vertexTangents=D.vertexTangents,F.toneMapping=D.toneMapping}function ld(E,D,F,B,U){D.isScene!==!0&&(D=fe),w.resetTextureUnits();const tt=D.fog,lt=B.isMeshStandardMaterial?D.environment:null,pt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Bs,mt=(B.isMeshStandardMaterial?O:S).get(B.envMap||lt),Rt=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Dt=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),gt=!!F.morphAttributes.position,qt=!!F.morphAttributes.normal,oe=!!F.morphAttributes.color;let he=hn;B.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(he=x.toneMapping);const ze=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Yt=ze!==void 0?ze.length:0,vt=Et.get(B),yi=f.state.lights;if(et===!0&&(_t===!0||E!==y)){const $e=E===y&&B.id===b;Q.setState(B,E,$e)}let Kt=!1;B.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==yi.state.version||vt.outputColorSpace!==pt||U.isBatchedMesh&&vt.batching===!1||!U.isBatchedMesh&&vt.batching===!0||U.isBatchedMesh&&vt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&vt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&vt.instancing===!1||!U.isInstancedMesh&&vt.instancing===!0||U.isSkinnedMesh&&vt.skinning===!1||!U.isSkinnedMesh&&vt.skinning===!0||U.isInstancedMesh&&vt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&vt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&vt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&vt.instancingMorph===!1&&U.morphTexture!==null||vt.envMap!==mt||B.fog===!0&&vt.fog!==tt||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==Q.numPlanes||vt.numIntersection!==Q.numIntersection)||vt.vertexAlphas!==Rt||vt.vertexTangents!==Dt||vt.morphTargets!==gt||vt.morphNormals!==qt||vt.morphColors!==oe||vt.toneMapping!==he||vt.morphTargetsCount!==Yt)&&(Kt=!0):(Kt=!0,vt.__version=B.version);let ii=vt.currentProgram;Kt===!0&&(ii=Ar(B,D,U));let Gn=!1,Ve=!1,Vs=!1;const ue=ii.getUniforms(),di=vt.uniforms;if(bt.useProgram(ii.program)&&(Gn=!0,Ve=!0,Vs=!0),B.id!==b&&(b=B.id,Ve=!0),Gn||y!==E){bt.buffers.depth.getReversed()?(rt.copy(E.projectionMatrix),gf(rt),_f(rt),ue.setValue(N,"projectionMatrix",rt)):ue.setValue(N,"projectionMatrix",E.projectionMatrix),ue.setValue(N,"viewMatrix",E.matrixWorldInverse);const Gi=ue.map.cameraPosition;Gi!==void 0&&Gi.setValue(N,Pt.setFromMatrixPosition(E.matrixWorld)),kt.logarithmicDepthBuffer&&ue.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ue.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Ve=!0,Vs=!0)}if(U.isSkinnedMesh){ue.setOptional(N,U,"bindMatrix"),ue.setOptional(N,U,"bindMatrixInverse");const $e=U.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),ue.setValue(N,"boneTexture",$e.boneTexture,w))}U.isBatchedMesh&&(ue.setOptional(N,U,"batchingTexture"),ue.setValue(N,"batchingTexture",U._matricesTexture,w),ue.setOptional(N,U,"batchingIdTexture"),ue.setValue(N,"batchingIdTexture",U._indirectTexture,w),ue.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&ue.setValue(N,"batchingColorTexture",U._colorsTexture,w));const Gs=F.morphAttributes;if((Gs.position!==void 0||Gs.normal!==void 0||Gs.color!==void 0)&&wt.update(U,F,ii),(Ve||vt.receiveShadow!==U.receiveShadow)&&(vt.receiveShadow=U.receiveShadow,ue.setValue(N,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(di.envMap.value=mt,di.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&D.environment!==null&&(di.envMapIntensity.value=D.environmentIntensity),Ve&&(ue.setValue(N,"toneMappingExposure",x.toneMappingExposure),vt.needsLights&&cd(di,Vs),tt&&B.fog===!0&&at.refreshFogUniforms(di,tt),at.refreshMaterialUniforms(di,B,V,J,f.state.transmissionRenderTarget[E.id]),Ea.upload(N,oc(vt),di,w)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ea.upload(N,oc(vt),di,w),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ue.setValue(N,"center",U.center),ue.setValue(N,"modelViewMatrix",U.modelViewMatrix),ue.setValue(N,"normalMatrix",U.normalMatrix),ue.setValue(N,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const $e=B.uniformsGroups;for(let Gi=0,Wi=$e.length;Gi<Wi;Gi++){const cc=$e[Gi];L.update(cc,ii),L.bind(cc,ii)}}return ii}function cd(E,D){E.ambientLightColor.needsUpdate=D,E.lightProbe.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function hd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,D,F){Et.get(E.texture).__webglTexture=D,Et.get(E.depthTexture).__webglTexture=F;const B=Et.get(E);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=F===void 0,B.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,D){const F=Et.get(E);F.__webglFramebuffer=D,F.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,F=0){C=E,A=D,R=F;let B=!0,U=null,tt=!1,lt=!1;if(E){const mt=Et.get(E);if(mt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(N.FRAMEBUFFER,null),B=!1;else if(mt.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(mt.__hasExternalTextures)w.rebindTextures(E,Et.get(E.texture).__webglTexture,Et.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const gt=E.depthTexture;if(mt.__boundDepthTexture!==gt){if(gt!==null&&Et.has(gt)&&(E.width!==gt.image.width||E.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const Rt=E.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(lt=!0);const Dt=Et.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Dt[D])?U=Dt[D][F]:U=Dt[D],tt=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?U=Et.get(E).__webglMultisampledFramebuffer:Array.isArray(Dt)?U=Dt[F]:U=Dt,I.copy(E.viewport),H.copy(E.scissor),z=E.scissorTest}else I.copy(yt).multiplyScalar(V).floor(),H.copy(Ot).multiplyScalar(V).floor(),z=se;if(bt.bindFramebuffer(N.FRAMEBUFFER,U)&&B&&bt.drawBuffers(E,U),bt.viewport(I),bt.scissor(H),bt.setScissorTest(z),tt){const mt=Et.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,mt.__webglTexture,F)}else if(lt){const mt=Et.get(E.texture),Rt=D||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,mt.__webglTexture,F||0,Rt)}b=-1},this.readRenderTargetPixels=function(E,D,F,B,U,tt,lt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&lt!==void 0&&(pt=pt[lt]),pt){bt.bindFramebuffer(N.FRAMEBUFFER,pt);try{const mt=E.texture,Rt=mt.format,Dt=mt.type;if(!kt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-B&&F>=0&&F<=E.height-U&&N.readPixels(D,F,B,U,Ut.convert(Rt),Ut.convert(Dt),tt)}finally{const mt=C!==null?Et.get(C).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(E,D,F,B,U,tt,lt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&lt!==void 0&&(pt=pt[lt]),pt){const mt=E.texture,Rt=mt.format,Dt=mt.type;if(!kt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=E.width-B&&F>=0&&F<=E.height-U){bt.bindFramebuffer(N.FRAMEBUFFER,pt);const gt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,gt),N.bufferData(N.PIXEL_PACK_BUFFER,tt.byteLength,N.STREAM_READ),N.readPixels(D,F,B,U,Ut.convert(Rt),Ut.convert(Dt),0);const qt=C!==null?Et.get(C).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,qt);const oe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await mf(N,oe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,gt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,tt),N.deleteBuffer(gt),N.deleteSync(oe),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,D=null,F=0){E.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,E=arguments[1]);const B=Math.pow(2,-F),U=Math.floor(E.image.width*B),tt=Math.floor(E.image.height*B),lt=D!==null?D.x:0,pt=D!==null?D.y:0;w.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,F,0,0,lt,pt,U,tt),bt.unbindTexture()},this.copyTextureToTexture=function(E,D,F=null,B=null,U=0){E.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1],D=arguments[2],U=arguments[3]||0,F=null);let tt,lt,pt,mt,Rt,Dt,gt,qt,oe;const he=E.isCompressedTexture?E.mipmaps[U]:E.image;F!==null?(tt=F.max.x-F.min.x,lt=F.max.y-F.min.y,pt=F.isBox3?F.max.z-F.min.z:1,mt=F.min.x,Rt=F.min.y,Dt=F.isBox3?F.min.z:0):(tt=he.width,lt=he.height,pt=he.depth||1,mt=0,Rt=0,Dt=0),B!==null?(gt=B.x,qt=B.y,oe=B.z):(gt=0,qt=0,oe=0);const ze=Ut.convert(D.format),Yt=Ut.convert(D.type);let vt;D.isData3DTexture?(w.setTexture3D(D,0),vt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(w.setTexture2DArray(D,0),vt=N.TEXTURE_2D_ARRAY):(w.setTexture2D(D,0),vt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);const yi=N.getParameter(N.UNPACK_ROW_LENGTH),Kt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ii=N.getParameter(N.UNPACK_SKIP_PIXELS),Gn=N.getParameter(N.UNPACK_SKIP_ROWS),Ve=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,he.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,he.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,mt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Rt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Dt);const Vs=E.isDataArrayTexture||E.isData3DTexture,ue=D.isDataArrayTexture||D.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const di=Et.get(E),Gs=Et.get(D),$e=Et.get(di.__renderTarget),Gi=Et.get(Gs.__renderTarget);bt.bindFramebuffer(N.READ_FRAMEBUFFER,$e.__webglFramebuffer),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let Wi=0;Wi<pt;Wi++)Vs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.get(E).__webglTexture,U,Dt+Wi),E.isDepthTexture?(ue&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.get(D).__webglTexture,U,oe+Wi),N.blitFramebuffer(mt,Rt,tt,lt,gt,qt,tt,lt,N.DEPTH_BUFFER_BIT,N.NEAREST)):ue?N.copyTexSubImage3D(vt,U,gt,qt,oe+Wi,mt,Rt,tt,lt):N.copyTexSubImage2D(vt,U,gt,qt,oe+Wi,mt,Rt,tt,lt);bt.bindFramebuffer(N.READ_FRAMEBUFFER,null),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ue?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(vt,U,gt,qt,oe,tt,lt,pt,ze,Yt,he.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(vt,U,gt,qt,oe,tt,lt,pt,ze,he.data):N.texSubImage3D(vt,U,gt,qt,oe,tt,lt,pt,ze,Yt,he):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,gt,qt,tt,lt,ze,Yt,he.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,gt,qt,he.width,he.height,ze,he.data):N.texSubImage2D(N.TEXTURE_2D,U,gt,qt,tt,lt,ze,Yt,he);N.pixelStorei(N.UNPACK_ROW_LENGTH,yi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ii),N.pixelStorei(N.UNPACK_SKIP_ROWS,Gn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ve),U===0&&D.generateMipmaps&&N.generateMipmap(vt),bt.unbindTexture()},this.copyTextureToTexture3D=function(E,D,F=null,B=null,U=0){return E.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,B=arguments[1]||null,E=arguments[2],D=arguments[3],U=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,D,F,B,U)},this.initRenderTarget=function(E){Et.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),bt.unbindTexture()},this.resetState=function(){A=0,R=0,C=null,bt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}}class R_ extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class C_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new T;class Aa{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Zt(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),i=Zt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),i=Zt(i,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Aa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Si extends ui{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ss;const Ks=new T,rs=new T,as=new T,os=new St,js=new St,Qu=new ne,Kr=new T,$s=new T,jr=new T,lh=new St,fo=new St,ch=new St;class zi extends Re{constructor(t=new Si){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new Qt;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new C_(e,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new Aa(i,3,0,!1)),ss.setAttribute("uv",new Aa(i,2,3,!1))}this.geometry=ss,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),Qu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-as.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;$r(Kr.set(-.5,-.5,0),as,a,rs,s,r),$r($s.set(.5,-.5,0),as,a,rs,s,r),$r(jr.set(.5,.5,0),as,a,rs,s,r),lh.set(0,0),fo.set(1,0),ch.set(1,1);let o=t.ray.intersectTriangle(Kr,$s,jr,!1,Ks);if(o===null&&($r($s.set(-.5,.5,0),as,a,rs,s,r),fo.set(0,1),o=t.ray.intersectTriangle(Kr,jr,$s,!1,Ks),o===null))return;const l=t.ray.origin.distanceTo(Ks);l<t.near||l>t.far||e.push({distance:l,point:Ks.clone(),uv:ti.getInterpolation(Ks,Kr,$s,jr,lh,fo,ch,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function $r(n,t,e,i,s,r){os.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(js.x=r*os.x-s*os.y,js.y=s*os.x+r*os.y):js.copy(os),n.copy(t),n.x+=js.x,n.y+=js.y,n.applyMatrix4(Qu)}class Hi extends ui{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wa=new T,Ra=new T,hh=new ne,Zs=new Ua,Zr=new vr,po=new T,uh=new T;class ql extends Re{constructor(t=new Qt,e=new Hi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)wa.fromBufferAttribute(e,s-1),Ra.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=wa.distanceTo(Ra);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;hh.copy(s).invert(),Zs.copy(t.ray).applyMatrix4(hh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=h.getX(_),v=h.getX(_+1),M=Jr(this,t,Zs,l,f,v);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=Jr(this,t,Zs,l,_,m);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=Jr(this,t,Zs,l,_,_+1);f&&e.push(f)}if(this.isLineLoop){const _=Jr(this,t,Zs,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Jr(n,t,e,i,s,r){const a=n.geometry.attributes.position;if(wa.fromBufferAttribute(a,s),Ra.fromBufferAttribute(a,r),e.distanceSqToSegment(wa,Ra,po,uh)>i)return;po.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(po);if(!(l<t.near||l>t.far))return{distance:l,point:uh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const dh=new T,fh=new T;class Ca extends ql{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)dh.fromBufferAttribute(e,s),fh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+dh.distanceTo(fh);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ph extends ql{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Ni extends ui{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const mh=new ne,Pl=new Ua,Qr=new vr,ta=new T;class un extends Re{constructor(t=new Qt,e=new Ni){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;mh.copy(s).invert(),Pl.copy(t.ray).applyMatrix4(mh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,_=p;g<_;g++){const m=c.getX(g);ta.fromBufferAttribute(u,m),gh(ta,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p;g<_;g++)ta.fromBufferAttribute(u,g),gh(ta,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function gh(n,t,e,i,s,r,a){const o=Pl.distanceSqToPoint(n);if(o<e){const l=new T;Pl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ke extends Ne{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yl extends Qt{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new T,h=new St;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(o,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Kl extends Qt{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=i/2;let f=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(p,2));function v(){const x=new T,P=new T;let A=0;const R=(e-t)/i;for(let C=0;C<=r;C++){const b=[],y=C/r,I=y*(e-t)+t;for(let H=0;H<=s;H++){const z=H/s,X=z*l+o,$=Math.sin(X),W=Math.cos(X);P.x=I*$,P.y=-y*i+m,P.z=I*W,u.push(P.x,P.y,P.z),x.set($,R,W).normalize(),d.push(x.x,x.y,x.z),p.push(z,1-y),b.push(g++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){const y=_[b][C],I=_[b+1][C],H=_[b+1][C+1],z=_[b][C+1];(t>0||b!==0)&&(h.push(y,I,z),A+=3),(e>0||b!==r-1)&&(h.push(I,H,z),A+=3)}c.addGroup(f,A,0),f+=A}function M(x){const P=g,A=new St,R=new T;let C=0;const b=x===!0?t:e,y=x===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;const I=g;for(let H=0;H<=s;H++){const X=H/s*l+o,$=Math.cos(X),W=Math.sin(X);R.x=b*W,R.y=m*y,R.z=b*$,u.push(R.x,R.y,R.z),d.push(0,y,0),A.x=$*.5+.5,A.y=W*.5*y+.5,p.push(A.x,A.y),g++}for(let H=0;H<s;H++){const z=P+H,X=I+H;x===!0?h.push(X,X+1,z):h.push(X+1,X,z),C+=3}c.addGroup(f,C,x===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jl extends Kl{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new jl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $l extends Qt{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new T,x=new T,P=new T;for(let A=0;A<e.length;A+=3)p(e[A+0],M),p(e[A+1],x),p(e[A+2],P),l(M,x,P,v)}function l(v,M,x,P){const A=P+1,R=[];for(let C=0;C<=A;C++){R[C]=[];const b=v.clone().lerp(x,C/A),y=M.clone().lerp(x,C/A),I=A-C;for(let H=0;H<=I;H++)H===0&&C===A?R[C][H]=b:R[C][H]=b.clone().lerp(y,H/I)}for(let C=0;C<A;C++)for(let b=0;b<2*(A-C)-1;b++){const y=Math.floor(b/2);b%2===0?(d(R[C][y+1]),d(R[C+1][y]),d(R[C][y])):(d(R[C][y+1]),d(R[C+1][y+1]),d(R[C+1][y]))}}function c(v){const M=new T;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(v),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){const v=new T;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const x=m(v)/2/Math.PI+.5,P=f(v)/Math.PI+.5;a.push(x,1-P)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const M=a[v+0],x=a[v+2],P=a[v+4],A=Math.max(M,x,P),R=Math.min(M,x,P);A>.9&&R<.1&&(M<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),P<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,M){const x=v*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const v=new T,M=new T,x=new T,P=new T,A=new St,R=new St,C=new St;for(let b=0,y=0;b<r.length;b+=9,y+=6){v.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),A.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),C.set(a[y+4],a[y+5]),P.copy(v).add(M).add(x).divideScalar(3);const I=m(P);_(A,y+0,v,I),_(R,y+2,M,I),_(C,y+4,x,I)}}function _(v,M,x,P){P<0&&v.x===1&&(a[M]=v.x-1),x.x===0&&x.z===0&&(a[M]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $l(t.vertices,t.indices,t.radius,t.details)}}class Zl extends $l{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zl(t.radius,t.detail)}}class Mr extends Qt{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,p=new T,g=new St;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const f=r+m/i*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const m=_*(i+1);for(let f=0;f<i;f++){const v=f+m,M=v,x=v+i+1,P=v+i+2,A=v+1;o.push(M,x,A),o.push(x,P,A)}}this.setIndex(o),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ue extends Qt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new T,d=new T,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){const v=[],M=f/i;let x=0;f===0&&a===0?x=.5/e:f===i&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const A=P/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+x,1-M),v.push(c++)}h.push(v)}for(let f=0;f<i;f++)for(let v=0;v<e;v++){const M=h[f][v+1],x=h[f][v],P=h[f+1][v],A=h[f+1][v+1];(f!==0||a>0)&&p.push(M,x,A),(f!==i-1||l<Math.PI)&&p.push(x,P,A)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Il extends ui{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class P_ extends ui{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Mt(16777215),this.specular=new Mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Pa={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class I_{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const L_=new I_;class yr{constructor(t){this.manager=t!==void 0?t:L_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}yr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ri={};class D_ extends Error{constructor(t,e){super(t),this.response=e}}class U_ extends yr{constructor(t){super(t)}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Pa.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Ri[t]!==void 0){Ri[t].push({onLoad:e,onProgress:i,onError:s});return}Ri[t]=[],Ri[t].push({onLoad:e,onProgress:i,onError:s});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ri[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0;let _=0;const m=new ReadableStream({start(f){v();function v(){u.read().then(({done:M,value:x})=>{if(M)f.close();else{_+=x.byteLength;const P=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let A=0,R=h.length;A<R;A++){const C=h[A];C.onProgress&&C.onProgress(P)}f.enqueue(x),v()}},M=>{f.error(M)})}}});return new Response(m)}else throw new D_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Pa.add(t,c);const h=Ri[t];delete Ri[t];for(let u=0,d=h.length;u<d;u++){const p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{const h=Ri[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ri[t];for(let u=0,d=h.length;u<d;u++){const p=h[u];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class N_ extends yr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Pa.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=mr("img");function l(){h(),Pa.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Hs extends yr{constructor(t){super(t)}load(t,e,i,s){const r=new Ne,a=new N_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class td extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const mo=new ne,_h=new T,xh=new T;class O_{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wl,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;_h.setFromMatrixPosition(t.matrixWorld),e.position.copy(_h),xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xh),e.updateMatrixWorld(),mo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(mo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const vh=new ne,Js=new T,go=new T;class F_ extends O_{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Js.setFromMatrixPosition(t.matrixWorld),i.position.copy(Js),go.copy(i.position),go.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(go),i.updateMatrixWorld(),s.makeTranslation(-Js.x,-Js.y,-Js.z),vh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vh)}}class B_ extends td{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new F_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class z_ extends td{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class H_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Sh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Sh(){return performance.now()}class Mh{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(De(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class k_ extends kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ul);const yh={type:"change"},Jl={type:"start"},ed={type:"end"},ea=new Ua,Eh=new an,V_=Math.cos(70*Bn.DEG2RAD),Se=new T,He=2*Math.PI,ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_o=1e-6;class G_ extends k_{constructor(t,e=null){super(t,e),this.state=ee.NONE,this.enabled=!0,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ts.ROTATE,MIDDLE:Ts.DOLLY,RIGHT:Ts.PAN},this.touches={ONE:Es.ROTATE,TWO:Es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new Be,this._lastTargetPosition=new T,this._quat=new Be().setFromUnitVectors(t.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mh,this._sphericalDelta=new Mh,this._scale=1,this._panOffset=new T,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new T,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=X_.bind(this),this._onPointerDown=W_.bind(this),this._onPointerUp=q_.bind(this),this._onContextMenu=Q_.bind(this),this._onMouseWheel=j_.bind(this),this._onKeyDown=$_.bind(this),this._onTouchStart=Z_.bind(this),this._onTouchMove=J_.bind(this),this._onMouseDown=Y_.bind(this),this._onMouseMove=K_.bind(this),this._interceptControlDown=tx.bind(this),this._interceptControlUp=ex.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yh),this.update(),this.state=ee.NONE}update(t=null){const e=this.object.position;Se.copy(e).sub(this.target),Se.applyQuaternion(this._quat),this._spherical.setFromVector3(Se),this.autoRotate&&this.state===ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=He:i>Math.PI&&(i-=He),s<-Math.PI?s+=He:s>Math.PI&&(s-=He),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Se.setFromSpherical(this._spherical),Se.applyQuaternion(this._quatInverse),e.copy(this.target).add(Se),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Se.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new T(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new T(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Se.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ea.origin.copy(this.object.position),ea.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ea.direction))<V_?this.object.lookAt(this.target):(Eh.setFromNormalAndCoplanarPoint(this.object.up,this.target),ea.intersectPlane(Eh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_o||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_o||this._lastTargetPosition.distanceToSquared(this.target)>_o?(this.dispatchEvent(yh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?He/60*this.autoRotateSpeed*t:He/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Se.setFromMatrixColumn(e,0),Se.multiplyScalar(-t),this._panOffset.add(Se)}_panUp(t,e){this.screenSpacePanning===!0?Se.setFromMatrixColumn(e,1):(Se.setFromMatrixColumn(e,0),Se.crossVectors(this.object.up,Se)),Se.multiplyScalar(t),this._panOffset.add(Se)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Se.copy(s).sub(this.target);let r=Se.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(He*this._rotateDelta.x/e.clientHeight),this._rotateUp(He*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(He*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-He*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(He*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-He*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(He*this._rotateDelta.x/e.clientHeight),this._rotateUp(He*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function W_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function X_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function q_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ed),this.state=ee.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Y_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ee.DOLLY;break;case Ts.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ee.ROTATE}break;case Ts.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ee.PAN}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(Jl)}function K_(n){switch(this.state){case ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function j_(n){this.enabled===!1||this.enableZoom===!1||this.state!==ee.NONE||(n.preventDefault(),this.dispatchEvent(Jl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ed))}function $_(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Z_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ee.TOUCH_ROTATE;break;case Es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ee.TOUCH_PAN;break;default:this.state=ee.NONE}break;case 2:switch(this.touches.TWO){case Es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ee.TOUCH_DOLLY_PAN;break;case Es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ee.TOUCH_DOLLY_ROTATE;break;default:this.state=ee.NONE}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(Jl)}function J_(n){switch(this._trackPointer(n),this.state){case ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ee.NONE}}function Q_(n){this.enabled!==!1&&n.preventDefault()}function tx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ex(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const G={DISTANCE:{K:.437,EXP:.45},BODY:{K:.023,EXP:.4,MIN_RADIUS:.013,SUN_FACTOR:1},SATELLITE:{BASE:1.55,K:.36,EXP:.4,MIN_RADIUS:.006},SYSTEM_ORIGIN:[0,1.15,-.3],PLACEMENT:{FORWARD:1.3,BELOW_EYES:.3,MIN_HEIGHT:.85},TIME:{BASE_DAYS_PER_SECOND:5,SPEEDS:[.1,.5,1,5,10,100],DEFAULT_SPEED_INDEX:2},VISUAL_SCALE_STEPS:[.5,1,1.5,2.5],DEFAULT_VISUAL_SCALE_INDEX:2,ORBIT_SCALE_STEPS:[1,1.5,2,2.5],DEFAULT_ORBIT_SCALE_INDEX:1,INTERACTION:{TOUCH_MARGIN:0,PINCH_ON:.028,PINCH_OFF:.048,GRAB_TAU:.045,RETURN_TAU:.22,RETURN_MIN_SPEED:.12,RETURN_MAX_TIME:3,RETURN_SNAP:.006,ROTATION_BLEND_TAU:.25,GRAB_SCALE_MIN:.35,GRAB_SCALE_MAX:4,FULL_GRAB_FINGERS:3,FULL_GRAB_MAX_OPENNESS:.8},COLLIDERS:{OFFSET_TAU:.3,MAX_OFFSET:.6,ITERATIONS:3},THROW:{MIN_SPEED:.55,MAX_SPEED:2,VELOCITY_TAU:.035,PEAK_TAU:.1,DRAG_TAU:.75,STOP_SPEED:.07,MAX_TIME:3,MAX_DISTANCE:2.5,KICK_MIN_SPEED:.25},MUSIC:{STEPS:[0,.25,.5,.75,1],DEFAULT_INDEX:3},IMPACT_AUDIO:{VOLUME:.9,MAX_VOICES:8,PAIR_REARM:.15},COMPARE:{BIG_RADIUS:.1,MIN_RADIUS:8e-4,DISTANCE:.6,HEIGHT:-.04,GAP:.05},INFO_PANEL:{WIDTHS:[.26,.34,.44,.56],DEFAULT_WIDTH_INDEX:1,SIDE_GAP:.05,ABOVE_GAP:.02},MENU:{PALM_UP_DOT:.7,OPENNESS_MIN:.55,HOLD_TIME:.3,AUTO_HIDE:8,HEAD_DISTANCE:.58,BELOW_EYES:.16,PALM_BLEND:.4},INTRO:{ENABLED:!0,SKIP_ON_PINCH:!1,SKIP_HOLD:2,PRE:{SEED_IN:4,GLOW:10,COLLAPSE:14.5,HOLD:19.9,TOTAL:21.4,SEED_RADIUS:.085,POINT_RADIUS:.024},COSMOS:{ENABLED:!0,FORM_START:1,FORM_END:25,ZOOM_START:29.5,ZOOM_MID:39.1,ZOOM_END:58.7,HERE_IN:39.1,HERE_OUT:47.9,SPARK_IN:56.3,TOTAL:59.3,ZOOM_MID_SCALE:4.5,ZOOM_END_SCALE:70,MILKY_WAY:{POINTS:24e3,RADIUS:.3,SUN_R:.58,ARMS:4,PITCH:20,BAR:.22,SEED:1977},BACKGROUND:{SPIRALS:10,ELLIPTICALS:4,SPIRAL_POINTS:1800,ELLIPTICAL_POINTS:900,MIN_DIST:.65,MAX_DIST:1.55,SEED:2026},STAR_SIZE:.0034},DOME:{ENABLED:!0,OPACITY:.94,RADIUS:8},TIMES:{FLASH:.6,EXPAND:5.5,LABELS:8,PEAK_IN:8,PEAK_OUT:22.8,FAST:26.6,END:31.5},START_ORBIT_SCALE:.015,START_BODY_SCALE:.004,PEAK_TIME_FACTOR:40,BANG_GLOW:{FLASH:1.58,SPHERE:1.05},FLASH_RADIUS:1.2,SHOCKWAVE_RADIUS:2.6,RAYS:{COUNT:54,LENGTH:3.1,WIDTH:.03,DURATION:1.3,COLORS:[16777215,10181887,16761418]},LIGHTNING:{MAX_BOLTS:18,MIN_BOLTS:2,MIN_LENGTH:.03,MAX_LENGTH:.32,SEED:4242},TENSION_SOUND:{ENABLED:!0,VOLUME:.45},WIND:{COUNT:700,RADIUS:4.6,DURATION:2.4,SIZE:.012},BOOM:!0},RENDER:{STAR_COUNT:1200,STAR_RADIUS:9,SPHERE_SEGMENTS:32,SPHERE_SEGMENTS_LOW:16,SPHERE_SEGMENTS_HI:48,FOVEATION:1}},Ct={NORMAL:"NORMAL",TOUCHED:"TOUCHED",GRABBED:"GRABBED",THROWN:"THROWN",RETURNING:"RETURNING"},ix="3.1.0",_e=n=>Math.abs(n)*24,Er=[{id:"luna",name:"Luna",parentId:"tierra",primary:!0,type:"Satélite natural de la Tierra",radiusKm:1737.4,massKg:7342e19,gravity:1.62,distanceKm:384400,periodDays:27.322,inclination:5.145,rotationHours:655.73,temperature:"De -173 °C (noche) a 127 °C (día)",composition:"Roca silicatada, sin atmósfera apreciable. Mares de basalto oscuro y tierras altas claras cubiertas de cráteres.",moons:"—",facts:"Siempre muestra la misma cara a la Tierra (rotación síncrona) y estabiliza el eje terrestre.",texture:"moon"},{id:"fobos",name:"Fobos",parentId:"marte",type:"Satélite natural de Marte",radiusKm:11.267,massKg:10659e12,gravity:.0057,distanceKm:9376,periodDays:.31891,inclination:1.093,rotationHours:_e(.31891),temperature:"Aprox. -40 °C",composition:"Cuerpo irregular de roca carbonácea muy porosa, dominado por el cráter Stickney.",moons:"—",facts:"Orbita más rápido de lo que Marte rota: sale por el oeste. Se acerca al planeta y acabará fragmentándose.",texture:"rockmoon"},{id:"deimos",name:"Deimos",parentId:"marte",type:"Satélite natural de Marte",radiusKm:6.2,massKg:14762e11,gravity:.003,distanceKm:23463,periodDays:1.26244,inclination:.93,rotationHours:_e(1.26244),temperature:"Aprox. -40 °C",composition:"Cuerpo irregular de roca carbonácea, con una superficie más lisa que la de Fobos por su regolito.",moons:"—",facts:"Es la luna más pequeña del Sistema Solar entre las de los planetas.",texture:"rockmoon"},{id:"io",name:"Ío",parentId:"jupiter",type:"Satélite galileano de Júpiter",radiusKm:1821.6,massKg:8932e19,gravity:1.796,distanceKm:421700,periodDays:1.769,inclination:.05,rotationHours:_e(1.769),temperature:"Aprox. -143 °C (hasta 1.600 °C en los volcanes)",composition:"Roca silicatada y azufre. Sin apenas cráteres: su superficie se renueva constantemente.",moons:"—",facts:"El cuerpo más volcánicamente activo del Sistema Solar, calentado por las mareas de Júpiter.",texture:"iomoon"},{id:"europa",name:"Europa",parentId:"jupiter",type:"Satélite galileano de Júpiter",radiusKm:1560.8,massKg:48e21,gravity:1.314,distanceKm:671034,periodDays:3.551,inclination:.47,rotationHours:_e(3.551),temperature:"Aprox. -160 °C",composition:"Corteza de hielo de agua surcada de grietas, sobre un océano salado global de unos 100 km de profundidad.",moons:"—",facts:"Es uno de los lugares más prometedores del Sistema Solar para buscar vida.",texture:"icymoon"},{id:"ganimedes",name:"Ganímedes",parentId:"jupiter",type:"Satélite galileano de Júpiter",radiusKm:2634.1,massKg:14819e19,gravity:1.428,distanceKm:1070412,periodDays:7.155,inclination:.2,rotationHours:_e(7.155),temperature:"Aprox. -163 °C",composition:"Hielo y roca, con un océano interno. Terreno oscuro antiguo y terreno claro surcado por acanaladuras.",moons:"—",facts:"La luna más grande del Sistema Solar: supera en tamaño a Mercurio y es la única con campo magnético propio.",texture:"moon"},{id:"calisto",name:"Calisto",parentId:"jupiter",type:"Satélite galileano de Júpiter",radiusKm:2410.3,massKg:10759e19,gravity:1.235,distanceKm:1882709,periodDays:16.689,inclination:.19,rotationHours:_e(16.689),temperature:"Aprox. -139 °C",composition:"Mezcla casi homogénea de hielo y roca; la superficie más craterizada del Sistema Solar.",moons:"—",facts:"Está fuera del cinturón de radiación de Júpiter, lo que la convierte en la galileana más apta para una base.",texture:"rockmoon"},{id:"mimas",name:"Mimas",parentId:"saturno",type:"Satélite natural de Saturno",radiusKm:198.2,massKg:3749e16,gravity:.064,distanceKm:185539,periodDays:.942,inclination:1.57,rotationHours:_e(.942),temperature:"Aprox. -200 °C",composition:"Casi enteramente hielo de agua. Domina su aspecto el enorme cráter Herschel, de 130 km.",moons:"—",facts:"Ese cráter gigante le da un parecido notable con la Estrella de la Muerte.",texture:"icymoon"},{id:"encelado",name:"Encélado",parentId:"saturno",type:"Satélite natural de Saturno",radiusKm:252.1,massKg:108e18,gravity:.113,distanceKm:237948,periodDays:1.37,inclination:.009,rotationHours:_e(1.37),temperature:"Aprox. -198 °C",composition:"Hielo de agua purísimo sobre un océano salado global; géiseres activos en el polo sur.",moons:"—",facts:"Sus géiseres alimentan el anillo E de Saturno y contienen moléculas orgánicas.",texture:"icymoon"},{id:"tetis",name:"Tetis",parentId:"saturno",type:"Satélite natural de Saturno",radiusKm:531.1,massKg:6174e17,gravity:.146,distanceKm:294619,periodDays:1.888,inclination:1.12,rotationHours:_e(1.888),temperature:"Aprox. -187 °C",composition:"Hielo de agua casi puro. La recorre Ithaca Chasma, un cañón de 2.000 km.",moons:"—",facts:"Su densidad es tan baja (0,98 g/cm³) que flotaría en el agua.",texture:"icymoon"},{id:"dione",name:"Dione",parentId:"saturno",type:"Satélite natural de Saturno",radiusKm:561.4,massKg:10954e17,gravity:.232,distanceKm:377396,periodDays:2.737,inclination:.019,rotationHours:_e(2.737),temperature:"Aprox. -186 °C",composition:"Hielo de agua con un núcleo rocoso; acantilados de hielo brillantes en el hemisferio posterior.",moons:"—",facts:"Podría albergar un océano interno, como Encélado.",texture:"icymoon"},{id:"rea",name:"Rea",parentId:"saturno",type:"Satélite natural de Saturno",radiusKm:763.8,massKg:2306e18,gravity:.264,distanceKm:527108,periodDays:4.518,inclination:.345,rotationHours:_e(4.518),temperature:"Aprox. -174 °C",composition:"Tres cuartas partes de hielo y una de roca; superficie intensamente craterizada.",moons:"—",facts:"Es la segunda luna más grande de Saturno y tiene una tenue atmósfera de oxígeno y CO₂.",texture:"icymoon"},{id:"titan",name:"Titán",parentId:"saturno",type:"Satélite natural de Saturno",radiusKm:2574.7,massKg:13452e19,gravity:1.352,distanceKm:1221870,periodDays:15.945,inclination:.35,rotationHours:_e(15.945),temperature:"Aprox. -179 °C",composition:"Atmósfera densa de nitrógeno con metano; lagos y ríos de metano y etano líquidos sobre hielo de agua.",moons:"—",facts:"El único satélite con una atmósfera densa y el único mundo, además de la Tierra, con líquido estable en superficie.",texture:"titanmoon"},{id:"japeto",name:"Jápeto",parentId:"saturno",type:"Satélite natural de Saturno",radiusKm:734.5,massKg:1805e18,gravity:.223,distanceKm:3560820,periodDays:79.322,inclination:15.47,rotationHours:_e(79.322),temperature:"Aprox. -143 °C",composition:"Hielo y roca. Un hemisferio es casi tan oscuro como el carbón y el otro tan brillante como la nieve.",moons:"—",facts:"Tiene una cordillera ecuatorial de 13 km de altura que le da forma de nuez.",texture:"rockmoon"},{id:"miranda",name:"Miranda",parentId:"urano",type:"Satélite natural de Urano",radiusKm:235.8,massKg:659e17,gravity:.079,distanceKm:129900,periodDays:1.413,inclination:4.23,rotationHours:_e(1.413),temperature:"Aprox. -187 °C",composition:"Hielo de agua y silicatos, con un relieve caótico de terrazas y fallas.",moons:"—",facts:"Verona Rupes, su acantilado de hasta 20 km, es el más alto conocido del Sistema Solar.",texture:"icymoon"},{id:"ariel",name:"Ariel",parentId:"urano",type:"Satélite natural de Urano",radiusKm:578.9,massKg:1353e18,gravity:.269,distanceKm:190900,periodDays:2.52,inclination:.26,rotationHours:_e(2.52),temperature:"Aprox. -213 °C",composition:"Hielo de agua y roca; la superficie más joven y brillante del sistema de Urano.",moons:"—",facts:"Sus valles sugieren actividad geológica reciente en términos planetarios.",texture:"icymoon"},{id:"umbriel",name:"Umbriel",parentId:"urano",type:"Satélite natural de Urano",radiusKm:584.7,massKg:1172e18,gravity:.2,distanceKm:266e3,periodDays:4.144,inclination:.13,rotationHours:_e(4.144),temperature:"Aprox. -198 °C",composition:"Hielo y roca con una superficie antigua y muy oscura.",moons:"—",facts:'Destaca en ella el "Anillo Fluorescente", un aro brillante de 140 km en el fondo de un cráter.',texture:"rockmoon"},{id:"titania",name:"Titania",parentId:"urano",type:"Satélite natural de Urano",radiusKm:788.4,massKg:3527e18,gravity:.379,distanceKm:436300,periodDays:8.706,inclination:.34,rotationHours:_e(8.706),temperature:"Aprox. -203 °C",composition:"Partes iguales de hielo y roca, con enormes cañones de fallas.",moons:"—",facts:"Es la mayor luna de Urano y la octava del Sistema Solar.",texture:"icymoon"},{id:"oberon",name:"Oberón",parentId:"urano",type:"Satélite natural de Urano",radiusKm:761.4,massKg:3014e18,gravity:.347,distanceKm:583500,periodDays:13.463,inclination:.058,rotationHours:_e(13.463),temperature:"Aprox. -203 °C",composition:"Hielo y roca; superficie antigua saturada de cráteres con fondos oscuros.",moons:"—",facts:"Es la luna más exterior de las grandes de Urano y la segunda en tamaño.",texture:"rockmoon"},{id:"proteo",name:"Proteo",parentId:"neptuno",type:"Satélite natural de Neptuno",radiusKm:210,massKg:44e18,gravity:.07,distanceKm:117647,periodDays:1.122,inclination:.52,rotationHours:_e(1.122),temperature:"Aprox. -220 °C",composition:"Cuerpo irregular y muy oscuro de hielo y roca, casi en el límite de tamaño para ser esférico.",moons:"—",facts:"Es tan oscuro que no se descubrió hasta el paso de la Voyager 2 en 1989.",texture:"rockmoon"},{id:"triton",name:"Tritón",parentId:"neptuno",type:"Satélite natural de Neptuno",radiusKm:1353.4,massKg:2139e19,gravity:.779,distanceKm:354759,periodDays:-5.877,inclination:156.87,rotationHours:_e(5.877),temperature:"Aprox. -235 °C",composition:"Hielos de nitrógeno, metano y CO₂ sobre un manto de agua helada; géiseres de nitrógeno activos.",moons:"—",facts:"Orbita en sentido RETRÓGRADO: es un objeto del cinturón de Kuiper capturado por Neptuno. Su superficie es de las más frías medidas.",texture:"icymoon"},{id:"nereida",name:"Nereida",parentId:"neptuno",type:"Satélite natural de Neptuno",radiusKm:170,massKg:31e18,gravity:.071,distanceKm:5513400,periodDays:360.13,inclination:7.23,rotationHours:11.52,temperature:"Aprox. -223 °C",composition:"Hielo y roca; forma irregular y rotación no sincronizada.",moons:"—",facts:"Tiene la órbita más excéntrica conocida de un satélite (e = 0,75): va de 1,4 a 9,6 millones de km.",texture:"rockmoon"},{id:"caronte",name:"Caronte",parentId:"pluton",type:"Satélite natural de Plutón",radiusKm:606,massKg:1586e18,gravity:.288,distanceKm:19591,periodDays:6.387,inclination:.08,rotationHours:_e(6.387),temperature:"Aprox. -220 °C",composition:"Hielo de agua y amoníaco sobre un núcleo rocoso; casquete polar rojizo de tolinas.",moons:"—",facts:"Es tan grande respecto de Plutón (la mitad de su diámetro) que ambos giran en torno a un centro de masas situado FUERA de Plutón: forman un sistema binario.",texture:"icymoon"},{id:"estigia",name:"Estigia",parentId:"pluton",type:"Satélite natural de Plutón",radiusKm:6,massKg:75e14,gravity:.001,distanceKm:42656,periodDays:20.16,inclination:.81,rotationHours:8,temperature:"Aprox. -230 °C",composition:"Fragmento irregular de hielo de agua.",moons:"—",facts:"La más pequeña y la última descubierta de las lunas de Plutón (2012).",texture:"rockmoon"},{id:"nix",name:"Nix",parentId:"pluton",type:"Satélite natural de Plutón",radiusKm:23,massKg:45e15,gravity:.003,distanceKm:48694,periodDays:24.85,inclination:.13,rotationHours:43.9,temperature:"Aprox. -230 °C",composition:"Hielo de agua, con una zona rojiza posiblemente producida por un impacto.",moons:"—",facts:"Rota de forma caótica: su eje bascula de manera impredecible.",texture:"icymoon"},{id:"cerbero",name:"Cerbero",parentId:"pluton",type:"Satélite natural de Plutón",radiusKm:9,massKg:165e14,gravity:.002,distanceKm:57783,periodDays:32.17,inclination:.39,rotationHours:133,temperature:"Aprox. -230 °C",composition:"Hielo de agua muy reflectante; forma de doble lóbulo, como dos cuerpos fusionados.",moons:"—",facts:"Es mucho más brillante de lo que se esperaba antes del sobrevuelo de New Horizons.",texture:"icymoon"},{id:"hidra",name:"Hidra",parentId:"pluton",type:"Satélite natural de Plutón",radiusKm:26.5,massKg:48e15,gravity:.003,distanceKm:64738,periodDays:38.2,inclination:.24,rotationHours:10.3,temperature:"Aprox. -230 °C",composition:"Hielo de agua prácticamente puro, de ahí su alta reflectividad.",moons:"—",facts:"Es la luna más exterior de Plutón y también rota caóticamente.",texture:"icymoon"}];Er.filter(n=>n.primary);const Ll={id:"sol",name:"Sol",type:"Estrella (enana amarilla, tipo G2V)",radiusKm:695700,massKg:1989e27,rotationHours:609.12,axialTilt:7.25,gravity:274,temperature:"Superficie (fotosfera) 5.500 °C; núcleo ~15.000.000 °C",composition:"Plasma de hidrógeno (~73 %) y helio (~25 %). Genera energía por fusión nuclear de hidrógeno en helio.",moons:"—",distanceText:"Centro del Sistema Solar",facts:"Concentra el 99,86 % de la masa de todo el Sistema Solar.",color:16765567,texture:"sun"},id=[{id:"mercurio",name:"Mercurio",type:"Planeta rocoso (terrestre)",orbit:{a:.38709927,e:.20563593,i:7.00497902,L:252.2503235,varpi:77.45779628,Omega:48.33076593},periodDays:87.969,rotationHours:1407.6,axialTilt:.034,radiusKm:2439.7,massKg:33011e19,gravity:3.7,distanceKm:579e5,temperature:"De -173 °C (noche) a 427 °C (día)",composition:"Núcleo metálico enorme (~85 % del radio) y corteza silicatada cubierta de cráteres. Prácticamente sin atmósfera.",moons:"0",facts:"Su día solar dura 176 días terrestres: rota 3 veces cada 2 órbitas (resonancia 3:2).",color:10259069,texture:"mercury"},{id:"venus",name:"Venus",type:"Planeta rocoso (terrestre)",orbit:{a:.72333566,e:.00677672,i:3.39467605,L:181.9790995,varpi:131.60246718,Omega:76.67984255},periodDays:224.701,rotationHours:-5832.5,axialTilt:177.36,radiusKm:6051.8,massKg:48675e20,gravity:8.87,distanceKm:1082e5,temperature:"464 °C, casi constante de día y de noche",composition:"Atmósfera densísima de CO₂ (96 %) con nubes de ácido sulfúrico; presión 92 veces la terrestre. Superficie volcánica.",moons:"0",facts:"Rota en sentido retrógrado y su día (243 d) es más largo que su año (225 d).",color:15255946,texture:"venus"},{id:"tierra",name:"Tierra",type:"Planeta rocoso (terrestre)",orbit:{a:1.00000261,e:.01671123,i:-1531e-8,L:100.46457166,varpi:102.93768193,Omega:0},periodDays:365.256,rotationHours:23.934,axialTilt:23.44,radiusKm:6371,massKg:59724e20,gravity:9.81,distanceKm:1496e5,temperature:"Media 15 °C (de -89 °C a 57 °C)",composition:"Atmósfera de N₂ (78 %) y O₂ (21 %); 71 % de la superficie cubierta de agua líquida. Único mundo con vida conocida.",moons:"1 (la Luna)",facts:"Su campo magnético y su atmósfera la protegen del viento solar.",color:3831492,texture:"earth"},{id:"marte",name:"Marte",type:"Planeta rocoso (terrestre)",orbit:{a:1.52371034,e:.0933941,i:1.84969142,L:-4.55343205,varpi:-23.94362959,Omega:49.55953891},periodDays:686.98,rotationHours:24.623,axialTilt:25.19,radiusKm:3389.5,massKg:64171e19,gravity:3.71,distanceKm:2279e5,temperature:"Media -63 °C (de -143 °C a 35 °C)",composition:"Atmósfera tenue de CO₂ (95 %); suelo rico en óxido de hierro. Casquetes polares de hielo de agua y CO₂.",moons:"2 (Fobos y Deimos)",facts:"Alberga el Monte Olimpo, el mayor volcán del Sistema Solar (~22 km de altura).",color:12665870,texture:"mars"},{id:"jupiter",name:"Júpiter",type:"Gigante gaseoso",orbit:{a:5.202887,e:.04838624,i:1.30439695,L:34.39644051,varpi:14.72847983,Omega:100.47390909},periodDays:4332.589,rotationHours:9.925,axialTilt:3.13,radiusKm:69911,massKg:18982e23,gravity:24.79,distanceKm:7785e5,temperature:"-108 °C en la cima de las nubes",composition:"Hidrógeno (~90 %) y helio (~10 %); sin superficie sólida. Bandas de nubes de amoníaco y tormentas persistentes.",moons:"95 confirmadas (Ío, Europa, Ganimedes, Calisto...)",facts:"La Gran Mancha Roja es una tormenta anticiclónica observada desde hace más de 190 años.",color:14207645,texture:"jupiter"},{id:"saturno",name:"Saturno",type:"Gigante gaseoso",orbit:{a:9.53667594,e:.05386179,i:2.48599187,L:49.95424423,varpi:92.59887831,Omega:113.66242448},periodDays:10759.22,rotationHours:10.656,axialTilt:26.73,radiusKm:58232,massKg:56834e22,gravity:10.44,distanceKm:1434e6,temperature:"-139 °C en la cima de las nubes",composition:"Hidrógeno y helio. Sistema de anillos formado por partículas de hielo de agua y roca, de micras a metros.",moons:"146 confirmadas (Titán, Encélado, Rea...)",facts:"Su densidad media (0,69 g/cm³) es menor que la del agua.",color:14930336,texture:"saturn",hasRings:!0},{id:"urano",name:"Urano",type:"Gigante helado",orbit:{a:19.18916464,e:.04725744,i:.77263783,L:313.23810451,varpi:170.9542763,Omega:74.01692503},periodDays:30685.4,rotationHours:-17.24,axialTilt:97.77,radiusKm:25362,massKg:8681e22,gravity:8.87,distanceKm:2871e6,temperature:"-195 °C (mínimo medido en el Sistema Solar: -224 °C)",composition:"Hidrógeno, helio y hielos (agua, amoníaco, metano). El metano le da el tono azul verdoso.",moons:"28 confirmadas (Titania, Oberón, Miranda...)",facts:"Rota tumbado: su eje está inclinado 98°, casi en el plano de su órbita.",color:10147040,texture:"uranus"},{id:"neptuno",name:"Neptuno",type:"Gigante helado",orbit:{a:30.06992276,e:.00859048,i:1.77004347,L:-55.12002969,varpi:44.96476227,Omega:131.78422574},periodDays:60189,rotationHours:16.11,axialTilt:28.32,radiusKm:24622,massKg:102413e21,gravity:11.15,distanceKm:4495e6,temperature:"-201 °C en la cima de las nubes",composition:"Hidrógeno, helio y hielos, con metano atmosférico que produce su color azul intenso.",moons:"16 confirmadas (Tritón, Nereida...)",facts:"Tiene los vientos más rápidos del Sistema Solar: hasta 2.100 km/h.",color:4155092,texture:"neptune"},{id:"pluton",name:"Plutón",type:"PLANETA ENANO (objeto transneptuniano)",orbit:{a:39.48211675,e:.2488273,i:17.14001206,L:238.92903833,varpi:224.06891629,Omega:110.30393684},periodDays:90560,rotationHours:-153.29,axialTilt:122.53,radiusKm:1188.3,massKg:1303e19,gravity:.62,distanceKm:5906e6,temperature:"-229 °C",composition:"Roca y hielos de nitrógeno, metano y monóxido de carbono. Atmósfera tenue y estacional.",moons:"5 (Caronte, Nix, Hidra, Cerbero y Estigia)",facts:"Planeta enano: la UAI lo reclasificó en 2006 porque no ha despejado su órbita. Su órbita es tan excéntrica (e = 0,249) que entre 1979 y 1999 estuvo más cerca del Sol que Neptuno.",isDwarf:!0,color:12823447,texture:"pluto"},{id:"ceres",name:"Ceres",type:"PLANETA ENANO (cinturón de asteroides)",minor:!0,model:"models/ceres.obj",orbit:{a:2.7655526,e:.0796923,i:10.588028,L:158.745564,varpi:153.542841,Omega:80.248627},periodDays:1679.853,rotationHours:9.07417,axialTilt:4,radiusKm:469.7,massKg:9384e17,gravity:.28,distanceKm:41372e4,temperature:"A confirmar",composition:"Roca y hielo de agua. Podría tener agua salada debajo de la superficie.",moons:"0",facts:"Es el objeto más grande del cinturón de asteroides. La sonda Dawn encontró manchas brillantes de sal en sus cráteres.",color:10130572,texture:"ceres"},{id:"vesta",name:"Vesta",type:"ASTEROIDE (cinturón de asteroides)",minor:!0,model:"models/vesta.obj",orbit:{a:2.36136597,e:.09020374,i:7.143926,L:233.749009,varpi:255.169941,Omega:103.701293},periodDays:1325.389,rotationHours:5.34213,axialTilt:29,radiusKm:261.4,massKg:259e18,gravity:.25,distanceKm:35325e4,temperature:"A confirmar",composition:"Roca: corteza de basalto, manto rocoso y núcleo de hierro, como un planeta en miniatura.",moons:"0",facts:"Es el segundo objeto más grande del cinturón. Un choque gigante le arrancó tanto material que algunos meteoritos que caen en la Tierra vienen de Vesta.",color:11051674,texture:"vesta"},{id:"bennu",name:"Bennu",type:"ASTEROIDE cercano a la Tierra",minor:!0,model:"models/bennu.obj",orbit:{a:1.12639103,e:.20374508,i:6.034944,L:97.714404,varpi:68.283927,Omega:2.060866},periodDays:436.649,rotationHours:4.29606,axialTilt:178,radiusKm:.2422,massKg:733e8,gravity:8e-5,distanceKm:1685e5,temperature:"A confirmar",composition:"Escombros sueltos ricos en carbono, unidos solo por su propia gravedad.",moons:"0",facts:"En 2023 la sonda OSIRIS-REx trajo a la Tierra 121,6 gramos de rocas y polvo de su superficie.",color:5920338,texture:"bennu"},{id:"halley",name:"Cometa Halley",type:"COMETA (vuelve cada 75 a 76 años)",minor:!0,comet:!0,model:"models/halley.obj",orbit:{a:17.92863505,e:.967936,i:162.19053,L:237.230687,varpi:171.340379,Omega:59.098947},periodDays:27728.046,rotationHours:52.8,axialTilt:0,radiusKm:5.5,massKg:22e13,gravity:5e-4,distanceKm:26821e5,temperature:"A confirmar",composition:"Hielo de agua mezclado con polvo y roca oscura. Cerca del Sol el hielo se evapora y forma la cabellera y la cola.",moons:"0",facts:"Pasó cerca del Sol en 1986 y vuelve en 2061. Su núcleo es tan oscuro como el carbón.",color:7170662,texture:"rockmoon"}];Er.find(n=>n.id==="luna");const nx=(()=>{const n=new Map;n.set(Ll.id,Ll);for(const t of id)n.set(t.id,t);for(const t of Er)n.set(t.id,t);return n})(),bh=6371,sx=1495978707e-1,rx=/^[og]\s*(.+)?/,ax=/^mtllib /,ox=/^usemtl /,lx=/^usemap /,Th=/\s+/,Ah=new T,xo=new T,wh=new T,Rh=new T,Je=new T,ia=new Mt;function cx(){const n={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(t,e){if(this.object&&this.object.fromDeclaration===!1){this.object.name=t,this.object.fromDeclaration=e!==!1;return}const i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:t||"",fromDeclaration:e!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(s,r){const a=this._finalize(!1);a&&(a.inherited||a.groupCount<=0)&&this.materials.splice(a.index,1);const o={index:this.materials.length,name:s||"",mtllib:Array.isArray(r)&&r.length>0?r[r.length-1]:"",smooth:a!==void 0?a.smooth:this.smooth,groupStart:a!==void 0?a.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(l){const c={index:typeof l=="number"?l:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(o),o},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(s){const r=this.currentMaterial();if(r&&r.groupEnd===-1&&(r.groupEnd=this.geometry.vertices.length/3,r.groupCount=r.groupEnd-r.groupStart,r.inherited=!1),s&&this.materials.length>1)for(let a=this.materials.length-1;a>=0;a--)this.materials[a].groupCount<=0&&this.materials.splice(a,1);return s&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),r}},i&&i.name&&typeof i.clone=="function"){const s=i.clone(0);s.inherited=!0,this.object.materials.push(s)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(t,e){const i=parseInt(t,10);return(i>=0?i-1:i+e/3)*3},parseNormalIndex:function(t,e){const i=parseInt(t,10);return(i>=0?i-1:i+e/3)*3},parseUVIndex:function(t,e){const i=parseInt(t,10);return(i>=0?i-1:i+e/2)*2},addVertex:function(t,e,i){const s=this.vertices,r=this.object.geometry.vertices;r.push(s[t+0],s[t+1],s[t+2]),r.push(s[e+0],s[e+1],s[e+2]),r.push(s[i+0],s[i+1],s[i+2])},addVertexPoint:function(t){const e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addVertexLine:function(t){const e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addNormal:function(t,e,i){const s=this.normals,r=this.object.geometry.normals;r.push(s[t+0],s[t+1],s[t+2]),r.push(s[e+0],s[e+1],s[e+2]),r.push(s[i+0],s[i+1],s[i+2])},addFaceNormal:function(t,e,i){const s=this.vertices,r=this.object.geometry.normals;Ah.fromArray(s,t),xo.fromArray(s,e),wh.fromArray(s,i),Je.subVectors(wh,xo),Rh.subVectors(Ah,xo),Je.cross(Rh),Je.normalize(),r.push(Je.x,Je.y,Je.z),r.push(Je.x,Je.y,Je.z),r.push(Je.x,Je.y,Je.z)},addColor:function(t,e,i){const s=this.colors,r=this.object.geometry.colors;s[t]!==void 0&&r.push(s[t+0],s[t+1],s[t+2]),s[e]!==void 0&&r.push(s[e+0],s[e+1],s[e+2]),s[i]!==void 0&&r.push(s[i+0],s[i+1],s[i+2])},addUV:function(t,e,i){const s=this.uvs,r=this.object.geometry.uvs;r.push(s[t+0],s[t+1]),r.push(s[e+0],s[e+1]),r.push(s[i+0],s[i+1])},addDefaultUV:function(){const t=this.object.geometry.uvs;t.push(0,0),t.push(0,0),t.push(0,0)},addUVLine:function(t){const e=this.uvs;this.object.geometry.uvs.push(e[t+0],e[t+1])},addFace:function(t,e,i,s,r,a,o,l,c){const h=this.vertices.length;let u=this.parseVertexIndex(t,h),d=this.parseVertexIndex(e,h),p=this.parseVertexIndex(i,h);if(this.addVertex(u,d,p),this.addColor(u,d,p),o!==void 0&&o!==""){const g=this.normals.length;u=this.parseNormalIndex(o,g),d=this.parseNormalIndex(l,g),p=this.parseNormalIndex(c,g),this.addNormal(u,d,p)}else this.addFaceNormal(u,d,p);if(s!==void 0&&s!==""){const g=this.uvs.length;u=this.parseUVIndex(s,g),d=this.parseUVIndex(r,g),p=this.parseUVIndex(a,g),this.addUV(u,d,p),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(t){this.object.geometry.type="Points";const e=this.vertices.length;for(let i=0,s=t.length;i<s;i++){const r=this.parseVertexIndex(t[i],e);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(t,e){this.object.geometry.type="Line";const i=this.vertices.length,s=this.uvs.length;for(let r=0,a=t.length;r<a;r++)this.addVertexLine(this.parseVertexIndex(t[r],i));for(let r=0,a=e.length;r<a;r++)this.addUVLine(this.parseUVIndex(e[r],s))}};return n.startObject("",!1),n}class hx extends yr{constructor(t){super(t),this.materials=null}load(t,e,i,s){const r=this,a=new U_(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},i,s)}setMaterials(t){return this.materials=t,this}parse(t){const e=new cx;t.indexOf(`\r
`)!==-1&&(t=t.replace(/\r\n/g,`
`)),t.indexOf(`\\
`)!==-1&&(t=t.replace(/\\\n/g,""));const i=t.split(`
`);let s=[];for(let o=0,l=i.length;o<l;o++){const c=i[o].trimStart();if(c.length===0)continue;const h=c.charAt(0);if(h!=="#")if(h==="v"){const u=c.split(Th);switch(u[0]){case"v":e.vertices.push(parseFloat(u[1]),parseFloat(u[2]),parseFloat(u[3])),u.length>=7?(ia.setRGB(parseFloat(u[4]),parseFloat(u[5]),parseFloat(u[6]),jt),e.colors.push(ia.r,ia.g,ia.b)):e.colors.push(void 0,void 0,void 0);break;case"vn":e.normals.push(parseFloat(u[1]),parseFloat(u[2]),parseFloat(u[3]));break;case"vt":e.uvs.push(parseFloat(u[1]),parseFloat(u[2]));break}}else if(h==="f"){const d=c.slice(1).trim().split(Th),p=[];for(let _=0,m=d.length;_<m;_++){const f=d[_];if(f.length>0){const v=f.split("/");p.push(v)}}const g=p[0];for(let _=1,m=p.length-1;_<m;_++){const f=p[_],v=p[_+1];e.addFace(g[0],f[0],v[0],g[1],f[1],v[1],g[2],f[2],v[2])}}else if(h==="l"){const u=c.substring(1).trim().split(" ");let d=[];const p=[];if(c.indexOf("/")===-1)d=u;else for(let g=0,_=u.length;g<_;g++){const m=u[g].split("/");m[0]!==""&&d.push(m[0]),m[1]!==""&&p.push(m[1])}e.addLineGeometry(d,p)}else if(h==="p"){const d=c.slice(1).trim().split(" ");e.addPointGeometry(d)}else if((s=rx.exec(c))!==null){const u=(" "+s[0].slice(1).trim()).slice(1);e.startObject(u)}else if(ox.test(c))e.object.startMaterial(c.substring(7).trim(),e.materialLibraries);else if(ax.test(c))e.materialLibraries.push(c.substring(7).trim());else if(lx.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(h==="s"){if(s=c.split(" "),s.length>1){const d=s[1].trim().toLowerCase();e.object.smooth=d!=="0"&&d!=="off"}else e.object.smooth=!0;const u=e.object.currentMaterial();u&&(u.smooth=e.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}e.finalize();const r=new Jt;if(r.materialLibraries=[].concat(e.materialLibraries),!(e.objects.length===1&&e.objects[0].geometry.vertices.length===0)===!0)for(let o=0,l=e.objects.length;o<l;o++){const c=e.objects[o],h=c.geometry,u=c.materials,d=h.type==="Line",p=h.type==="Points";let g=!1;if(h.vertices.length===0)continue;const _=new Qt;_.setAttribute("position",new zt(h.vertices,3)),h.normals.length>0&&_.setAttribute("normal",new zt(h.normals,3)),h.colors.length>0&&(g=!0,_.setAttribute("color",new zt(h.colors,3))),h.hasUVIndices===!0&&_.setAttribute("uv",new zt(h.uvs,2));const m=[];for(let v=0,M=u.length;v<M;v++){const x=u[v],P=x.name+"_"+x.smooth+"_"+g;let A=e.materials[P];if(this.materials!==null){if(A=this.materials.create(x.name),d&&A&&!(A instanceof Hi)){const R=new Hi;ui.prototype.copy.call(R,A),R.color.copy(A.color),A=R}else if(p&&A&&!(A instanceof Ni)){const R=new Ni({size:10,sizeAttenuation:!1});ui.prototype.copy.call(R,A),R.color.copy(A.color),R.map=A.map,A=R}}A===void 0&&(d?A=new Hi:p?A=new Ni({size:1,sizeAttenuation:!1}):A=new P_,A.name=x.name,A.flatShading=!x.smooth,A.vertexColors=g,e.materials[P]=A),m.push(A)}let f;if(m.length>1){for(let v=0,M=u.length;v<M;v++){const x=u[v];_.addGroup(x.groupStart,x.groupCount,v)}d?f=new Ca(_,m):p?f=new un(_,m):f=new Bt(_,m)}else d?f=new Ca(_,m[0]):p?f=new un(_,m[0]):f=new Bt(_,m[0]);f.name=c.name,r.add(f)}else if(e.vertices.length>0){const o=new Ni({size:1,sizeAttenuation:!1}),l=new Qt;l.setAttribute("position",new zt(e.vertices,3)),e.colors.length>0&&e.colors[0]!==void 0&&(l.setAttribute("color",new zt(e.colors,3)),o.vertexColors=!0);const c=new un(l,o);r.add(c)}return r}}const Ch={sun:"textures/sun.jpg",mercury:"textures/mercury.jpg",venus:"textures/venus.jpg",earth:"textures/earth.jpg",moon:"textures/moon.jpg",mars:"textures/mars.jpg",jupiter:"textures/jupiter.jpg",saturn:"textures/saturn.jpg",uranus:"textures/uranus.jpg",neptune:"textures/neptune.jpg",ceres:"textures/ceres.jpg",vesta:"textures/vesta.jpg",bennu:"textures/bennu.jpg"};function hr(n,t,e){const i=Math.sin(n*127.1+t*311.7+e*74.7)*43758.5453123;return i-Math.floor(i)}function Ia(n){return n*n*(3-2*n)}function ux(n,t,e,i){const s=Math.floor(n),r=Math.floor(t),a=Ia(n-s),o=Ia(t-r),l=_=>(_%e+e)%e,c=l(s),h=l(s+1),u=hr(c,r,i),d=hr(h,r,i),p=hr(c,r+1,i),g=hr(h,r+1,i);return(u*(1-a)+d*a)*(1-o)+(p*(1-a)+g*a)*o}function ki(n,t,e,i,s){let r=1,a=e,o=0,l=0;for(let c=0;c<i;c++)o+=r*ux(n*a,t*a,a,s+c*17),l+=r,r*=.5,a*=2;return o/l}function vo(n){return[n>>16&255,n>>8&255,n&255]}function Os(n,t){t=Math.min(1,Math.max(0,t));for(let e=0;e<n.length-1;e++){const i=n[e],s=n[e+1];if(t>=i.t&&t<=s.t){const r=(t-i.t)/Math.max(1e-6,s.t-i.t),a=vo(i.color),o=vo(s.color);return[a[0]+(o[0]-a[0])*r,a[1]+(o[1]-a[1])*r,a[2]+(o[2]-a[2])*r]}}return vo(n[n.length-1].color)}function ks(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,e}function Dl(n,{srgb:t=!0,anisotropy:e=4}={}){const i=new ke(n);return t&&(i.colorSpace=jt),i.wrapS=Ls,i.wrapT=Li,i.anisotropy=e,i.needsUpdate=!0,i}function Mn(n,t,e){const{stops:i,seed:s,freq:r=6,octaves:a=5,poles:o=0,craters:l=0,contrast:c=1,craterColor:h=null}=e,u=ks(n,t),d=u.getContext("2d",{willReadFrequently:!0}),p=d.createImageData(n,t),g=p.data;for(let _=0;_<t;_++){const m=_/t,f=1-2*m;for(let v=0;v<n;v++){const M=v/n;let x=ki(M,m,r,a,s);x=.5+(x-.5)*c;const P=Os(i,x);let A=P[0],R=P[1],C=P[2];if(o>0){const y=Math.max(0,(Math.abs(f)-(1-o))/o),I=Ia(Math.min(1,y*1.4))*(.55+.45*x);A+=(242-A)*I,R+=(246-R)*I,C+=(255-C)*I}const b=(_*n+v)*4;g[b]=A,g[b+1]=R,g[b+2]=C,g[b+3]=255}}if(d.putImageData(p,0,0),l>0){const _=h||[255,255,255];for(let m=0;m<l;m++){const f=P=>hr(m*3+P,s,s+5),v=f(0)*n,M=t*(.08+f(1)*.84),x=(2+f(2)*f(2)*16)*(n/512);d.save(),d.globalAlpha=.2+f(3)*.22,d.beginPath(),d.arc(v,M,x,0,Math.PI*2),d.fillStyle="rgba(0,0,0,1)",d.fill(),d.globalAlpha=.16+f(4)*.2,d.beginPath(),d.arc(v-x*.15,M-x*.15,x*.82,0,Math.PI*2),d.fillStyle=`rgb(${_[0]},${_[1]},${_[2]})`,d.fill(),d.restore()}}return u}function ls(n,t,e){const{stops:i,seed:s,bands:r=9,turbulence:a=.1,freq:o=4,spot:l=null}=e,c=ks(n,t),h=c.getContext("2d",{willReadFrequently:!0}),u=h.createImageData(n,t),d=u.data;for(let p=0;p<t;p++){const g=p/t;for(let _=0;_<n;_++){const m=_/n,f=(ki(m,g,o,5,s)-.5)*a,v=.5+.5*Math.sin((g+f)*Math.PI*2*r),M=ki(m,g,o*4,3,s+91)*.22,x=Math.min(1,Math.max(0,v*.78+M)),P=Os(i,x),A=(p*n+_)*4;d[A]=P[0],d[A+1]=P[1],d[A+2]=P[2],d[A+3]=255}}if(h.putImageData(u,0,0),l){h.save(),h.translate(l.u*n,l.v*t),h.scale(l.rx*n,l.ry*t);const p=h.createRadialGradient(0,0,.15,0,0,1);p.addColorStop(0,l.inner),p.addColorStop(.65,l.outer),p.addColorStop(1,"rgba(0,0,0,0)"),h.beginPath(),h.arc(0,0,1,0,Math.PI*2),h.fillStyle=p,h.fill(),h.restore()}return c}const dx=[[[-81,2],[-79,-6],[-75,-14],[-70,-18],[-71,-30],[-73,-45],[-75,-52],[-68,-55],[-64,-41],[-58,-35],[-53,-33],[-48,-25],[-40,-21],[-35,-8],[-44,-2],[-50,0],[-60,5],[-70,11],[-77,8]],[[-168,65],[-158,71],[-140,70],[-125,70],[-110,68],[-95,68],[-83,70],[-72,68],[-62,58],[-55,50],[-64,45],[-70,42],[-76,35],[-81,25],[-84,22],[-88,16],[-83,9],[-79,8],[-84,13],[-92,16],[-97,20],[-105,20],[-110,23],[-114,31],[-124,40],[-125,48],[-135,57],[-150,59],[-163,60]],[[-45,60],[-53,66],[-56,72],[-46,80],[-30,82],[-20,76],[-25,68],[-38,62]],[[-17,15],[-17,21],[-10,27],[0,32],[10,34],[20,32],[32,31],[35,23],[43,12],[51,12],[48,3],[41,-2],[40,-11],[35,-20],[32,-26],[26,-34],[18,-34],[14,-23],[12,-16],[9,-1],[9,4],[3,6],[-8,5],[-13,9]],[[-9,37],[-2,43],[3,43],[4,51],[8,57],[15,55],[21,60],[30,60],[28,70],[40,68],[55,70],[70,72],[90,75],[105,77],[125,73],[140,72],[160,69],[170,66],[163,60],[150,59],[142,53],[135,44],[127,38],[122,31],[110,21],[105,10],[100,6],[97,16],[88,21],[80,8],[72,20],[65,25],[57,25],[50,28],[43,38],[36,36],[28,40],[20,40],[15,38],[12,45],[3,42]],[[114,-22],[113,-26],[116,-35],[129,-32],[138,-35],[147,-38],[153,-28],[146,-19],[142,-11],[135,-12],[130,-11],[125,-14],[122,-18]],[[95,5],[105,2],[115,-3],[110,-8],[100,-3]],[[131,-1],[141,-3],[150,-9],[140,-9],[133,-5]],[[43,-12],[50,-15],[50,-25],[45,-25],[43,-20]],[[-6,50],[-3,55],[-5,58],[-8,54],[-6,51]],[[130,32],[141,36],[145,44],[140,40],[132,34]]];function fx(n,t){const e=ks(n,t),i=e.getContext("2d",{willReadFrequently:!0}),s=i.createImageData(n,t),r=s.data;for(let u=0;u<t;u++){const d=u/t;for(let p=0;p<n;p++){const g=p/n,_=ki(g,d,5,4,11),m=Os([{t:0,color:468303},{t:.5,color:868218},{t:1,color:1729451}],_),f=(u*n+p)*4;r[f]=m[0],r[f+1]=m[1],r[f+2]=m[2],r[f+3]=255}}i.putImageData(s,0,0);const a=(u,d)=>[(u+180)/360*n,(90-d)/180*t];i.save(),i.fillStyle="#3f7a35";for(const u of dx)i.beginPath(),u.forEach((d,p)=>{const[g,_]=a(d[0],d[1]);p===0?i.moveTo(g,_):i.lineTo(g,_)}),i.closePath(),i.fill();i.restore();const o=i.getImageData(0,0,n,t),l=o.data;for(let u=0;u<t;u++){const d=u/t,p=1-2*d;for(let g=0;g<n;g++){const _=(u*n+g)*4;if(l[_+1]>l[_+2]){const v=g/n,M=ki(v,d,9,5,23),x=Math.max(0,1-Math.abs(Math.abs(p)-.28)*4.2),P=Math.min(1,M*.7+x*.55),A=Os([{t:0,color:2447658},{t:.35,color:4684340},{t:.6,color:9080650},{t:.8,color:12757098},{t:1,color:14206874}],P);l[_]=A[0],l[_+1]=A[1],l[_+2]=A[2]}const f=Math.max(0,(Math.abs(p)-.74)/.26);if(f>0){const v=Ia(Math.min(1,f*1.25));l[_]+=(245-l[_])*v,l[_+1]+=(250-l[_+1])*v,l[_+2]+=(255-l[_+2])*v}}}i.putImageData(o,0,0);const c=i.getImageData(0,0,n,t),h=c.data;for(let u=0;u<t;u++){const d=u/t;for(let p=0;p<n;p++){const g=p/n,_=ki(g,d*2.2,7,5,71),m=Math.max(0,_-.56)*1.7;if(m>0){const f=(u*n+p)*4,v=Math.min(.75,m);h[f]+=(255-h[f])*v,h[f+1]+=(255-h[f+1])*v,h[f+2]+=(255-h[f+2])*v}}}return i.putImageData(c,0,0),e}function px(n,t){const e=ks(n,t),i=e.getContext("2d",{willReadFrequently:!0}),s=i.createImageData(n,t),r=s.data;for(let a=0;a<t;a++){const o=a/t;for(let l=0;l<n;l++){const c=l/n,h=ki(c,o,14,5,3)*.6+ki(c,o,40,3,9)*.4,u=Os([{t:0,color:14240274},{t:.35,color:16747038},{t:.65,color:16763228},{t:.85,color:16773304},{t:1,color:16777215}],h),d=(a*n+l)*4;r[d]=u[0],r[d+1]=u[1],r[d+2]=u[2],r[d+3]=255}}return i.putImageData(s,0,0),e}function mx(n=512){const e=ks(n,8),i=e.getContext("2d",{willReadFrequently:!0}),s=i.createImageData(n,8),r=s.data;for(let o=0;o<n;o++){const l=o/(n-1);let c=.55+.45*Math.sin(l*46)*.5+.35*ki(l*3,.5,12,4,44);c*=.75+.25*Math.sin(l*13),l<.06&&(c*=l/.06),l>.94&&(c*=(1-l)/.06),l>.6&&l<.66&&(c*=.12),l>.3&&l<.34&&(c*=.55),c=Math.min(1,Math.max(0,c));const h=Os([{t:0,color:7037267},{t:.45,color:12167304},{t:.8,color:14734260},{t:1,color:15985881}],.25+c*.75);for(let u=0;u<8;u++){const d=(u*n+o)*4;r[d]=h[0],r[d+1]=h[1],r[d+2]=h[2],r[d+3]=Math.round(255*Math.min(1,c*1.05))}}i.putImageData(s,0,0);const a=Dl(e);return a.wrapS=Li,a}const gx={sun:()=>px(512,256),mercury:()=>Mn(512,256,{seed:101,freq:7,octaves:5,contrast:1.25,craters:130,craterColor:[190,180,168],stops:[{t:0,color:5984584},{t:.45,color:9273460},{t:.75,color:11049611},{t:1,color:12892070}]}),venus:()=>ls(512,256,{seed:202,bands:4,turbulence:.55,freq:5,stops:[{t:0,color:10252076},{t:.35,color:13081158},{t:.62,color:14728562},{t:.85,color:15784868},{t:1,color:16445647}]}),earth:()=>fx(1024,512),mars:()=>Mn(512,256,{seed:404,freq:6,octaves:5,contrast:1.35,poles:.13,craters:70,craterColor:[210,150,110],stops:[{t:0,color:6168848},{t:.35,color:9386519},{t:.6,color:11884063},{t:.8,color:13204036},{t:1,color:14524530}]}),jupiter:()=>ls(1024,512,{seed:505,bands:11,turbulence:.2,freq:6,stops:[{t:0,color:9067571},{t:.25,color:12160347},{t:.5,color:14469025},{t:.72,color:15786694},{t:1,color:16643556}],spot:{u:.62,v:.63,rx:.085,ry:.052,inner:"rgba(196,72,40,0.95)",outer:"rgba(170,90,60,0.55)"}}),saturn:()=>ls(1024,512,{seed:606,bands:9,turbulence:.14,freq:5,stops:[{t:0,color:11044159},{t:.3,color:13677174},{t:.6,color:15259304},{t:.85,color:16116432},{t:1,color:16512742}]}),uranus:()=>ls(512,256,{seed:707,bands:5,turbulence:.1,freq:4,stops:[{t:0,color:5149606},{t:.45,color:7978187},{t:.8,color:11066854},{t:1,color:13299955}]}),neptune:()=>ls(512,256,{seed:808,bands:6,turbulence:.22,freq:5,stops:[{t:0,color:1850016},{t:.4,color:3103948},{t:.75,color:6065384},{t:1,color:10338549}],spot:{u:.35,v:.62,rx:.07,ry:.045,inner:"rgba(20,32,90,0.85)",outer:"rgba(30,50,130,0.4)"}}),pluto:()=>Mn(512,256,{seed:909,freq:5,octaves:5,contrast:1.5,poles:.16,craters:60,craterColor:[220,205,190],stops:[{t:0,color:6048834},{t:.35,color:9402984},{t:.62,color:12626579},{t:.85,color:14667965},{t:1,color:15787736}]}),moon:()=>Mn(512,256,{seed:1010,freq:5,octaves:5,contrast:1.6,craters:220,craterColor:[235,235,235],stops:[{t:0,color:4144962},{t:.4,color:7829369},{t:.7,color:10395295},{t:1,color:13224394}]}),rockmoon:()=>Mn(256,128,{seed:1111,freq:5,octaves:4,contrast:1.5,craters:90,craterColor:[190,180,170],stops:[{t:0,color:3025447},{t:.45,color:5984842},{t:.75,color:8549995},{t:1,color:10655114}]}),icymoon:()=>Mn(256,128,{seed:1212,freq:6,octaves:4,contrast:1.25,craters:40,craterColor:[255,255,255],stops:[{t:0,color:10466500},{t:.4,color:13490658},{t:.7,color:15265523},{t:1,color:16514559}]}),iomoon:()=>Mn(256,128,{seed:1313,freq:8,octaves:5,contrast:1.7,craters:26,craterColor:[90,40,20],stops:[{t:0,color:9067026},{t:.35,color:13672490},{t:.62,color:15913550},{t:.85,color:16247200},{t:1,color:16643792}]}),titanmoon:()=>ls(256,128,{seed:1414,bands:3,turbulence:.5,freq:4,stops:[{t:0,color:10839322},{t:.4,color:13668140},{t:.75,color:15250524},{t:1,color:16110999}]})},So=new Map;function Ql(n){if(So.has(n))return So.get(n);let t;if(Ch[n])t=new Hs().load(Ch[n]),t.colorSpace=jt,t.wrapS=Ls,t.anisotropy=4;else{const e=gx[n];if(e)t=Dl(e());else{console.warn(`[ProceduralTextures] No hay generador para "${n}"; se usa textura plana.`);const i=ks(4,4),s=i.getContext("2d");s.fillStyle="#888",s.fillRect(0,0,4,4),t=Dl(i)}}return So.set(n,t),t}const ln=Math.PI/180;function _x(n,t){n=n%(Math.PI*2),n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2);let e=t<.8?n:n+.85*t*(Math.sin(n)>=0?1:-1);for(let i=0;i<30;i++){const s=e-t*Math.sin(e)-n,r=1-t*Math.cos(e),a=s/r;if(e-=a,Math.abs(a)<1e-10)break}return e}function nd(n,t,e,i=new T){const{a:s,e:r}=n,a=n.i*ln,o=n.Omega*ln,l=(n.varpi-n.Omega)*ln,c=(n.L-n.varpi)*ln,h=Math.PI*2/t,u=c+h*e,d=_x(u,r),p=s*(Math.cos(d)-r),g=s*Math.sqrt(1-r*r)*Math.sin(d),_=Math.cos(o),m=Math.sin(o),f=Math.cos(l),v=Math.sin(l),M=Math.cos(a),x=Math.sin(a),P=p*(_*f-m*v*M)+g*(-_*v-m*f*M),A=p*(m*f+_*v*M)+g*(-m*v+_*f*M),R=p*(v*x)+g*(f*x);return i.set(P,A,R)}function tc(n,t=new T){const e=n.length();if(e<1e-9)return t.set(0,0,0);const s=G.DISTANCE.K*Math.pow(e,G.DISTANCE.EXP)/e;return t.set(n.x*s,n.z*s,-n.y*s)}function xx(n,t,e,i=new T){const s=nd(n,t,e,vx);return tc(s,i)}const vx=new T;function Sx(n,t,e=!1){const i=n/t;let s=G.BODY.K*Math.pow(i,G.BODY.EXP);return e&&(s*=G.BODY.SUN_FACTOR),Math.max(G.BODY.MIN_RADIUS,s)}function Mx(n,t=160){const e=[],{a:i,e:s}=n,r=n.i*ln,a=n.Omega*ln,o=(n.varpi-n.Omega)*ln,l=Math.cos(a),c=Math.sin(a),h=Math.cos(o),u=Math.sin(o),d=Math.cos(r),p=Math.sin(r),g=new T;for(let _=0;_<=t;_++){const m=_/t*Math.PI*2,f=i*(Math.cos(m)-s),v=i*Math.sqrt(1-s*s)*Math.sin(m);g.set(f*(l*h-c*u*d)+v*(-l*u-c*h*d),f*(c*h+l*u*d)+v*(-c*u+l*h*d),f*(u*p)+v*(h*p));const M=new T;tc(g,M),e.push(M)}return e}function yx(n,t,e,i,s=new T){const r=Math.PI*2/n*e,a=t*ln,o=Math.cos(r)*i,l=Math.sin(r)*i,c=l*Math.cos(a),h=l*Math.sin(a);return s.set(o,h,-c)}function Ex(n){const t=n/24;return t?Math.PI*2/t:0}function Zi(n,t){return n<=0?1:1-Math.exp(-t/n)}function Mo(n,t,e){return n<t?t:n>e?e:n}function re(n,t=0){return n.toLocaleString("es-ES",{minimumFractionDigits:t,maximumFractionDigits:t})}const bx={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","-":"⁻"};function Tx(n,t=3){if(n===0)return"0";const e=Math.floor(Math.log10(Math.abs(n))),i=n/Math.pow(10,e),s=String(e).split("").map(r=>bx[r]||r).join("");return`${i.toFixed(t-1).replace(".",",")} × 10${s}`}function Ax(n){const t=Math.abs(n);if(t<1)return`${(t*24).toFixed(1).replace(".",",")} horas`;if(t<400)return`${re(t,t<10?2:1)} días`;const e=t/365.256;return`${re(t,0)} días (${re(e,e<10?2:1)} años)`}function wx(n){const t=n<0,e=Math.abs(n);let i;return e<48?i=`${re(e,2)} horas`:i=`${re(e,1)} horas (${re(e/24,2)} días)`,t?`${i} — retrógrada`:i}const yo=56,Rx=26,Cx=14;function ec(n,{color:t="#eaf2ff",height:e=.03}={}){const s=document.createElement("canvas").getContext("2d");s.font=`600 ${yo}px system-ui, "Segoe UI", Roboto, sans-serif`;const r=Math.ceil(s.measureText(n).width)+Rx*2,a=yo+Cx*2,o=document.createElement("canvas");o.width=r,o.height=a;const l=o.getContext("2d");l.fillStyle="rgba(8, 12, 24, 0.62)",Oi(l,0,0,r,a,18),l.fill(),l.strokeStyle="rgba(120, 170, 255, 0.35)",l.lineWidth=3,Oi(l,1.5,1.5,r-3,a-3,17),l.stroke(),l.font=`600 ${yo}px system-ui, "Segoe UI", Roboto, sans-serif`,l.fillStyle=t,l.textBaseline="middle",l.textAlign="center",l.fillText(n,r/2,a/2+2);const c=new ke(o);c.colorSpace=jt,c.minFilter=Ye,c.generateMipmaps=!1;const h=new Si({map:c,transparent:!0,depthWrite:!1,depthTest:!1}),u=new zi(h);return u.renderOrder=20,u.scale.set(e*(r/a),e,1),u.userData.isLabel=!0,u}function Oi(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.arcTo(t+i,e,t+i,e+s,r),n.arcTo(t+i,e+s,t,e+s,r),n.arcTo(t,e+s,t,e,r),n.arcTo(t,e,t+i,e,r),n.closePath()}let cs=null;function Px(){return cs||(cs=new Hs().load("textures/saturn-ring.png",void 0,void 0,()=>{cs=mx(512)}),cs.colorSpace=jt,cs)}const Ji=new T,yn=new T,na=new It;class Eo{constructor(t,e={}){if(this.data=t,this.id=t.id,this.kind=e.kind||"planet",this.parentBody=e.parent||null,this.baseRadius=Sx(t.radiusKm,bh,this.kind==="star"),this.kind==="moon"){const i=t.radiusKm/bh;this.baseRadius=Math.max(G.SATELLITE.MIN_RADIUS,G.BODY.K*Math.pow(i,G.BODY.EXP)*.75)}if(this.root=new Jt,this.root.name=`body:${this.id}`,this.tilt=new Jt,this.spin=new Jt,this.root.add(this.tilt),this.tilt.add(this.spin),this.tilt.rotation.z=Bn.degToRad(t.axialTilt||0),this._buildMesh(),t.hasRings&&this._buildRings(),this.kind==="star"&&this._buildGlow(),this.label=ec(t.name,{height:this.kind==="moon"?.016:.03}),this.label.position.set(0,this.baseRadius*1.9+.02,0),this.root.add(this.label),this.orbitLine=null,this.kind==="planet"){const i=Mx(t.orbit,180),s=new Qt().setFromPoints(i),r=new Hi({color:6258623,transparent:!0,opacity:.32,depthWrite:!1});this.orbitLine=new ph(s,r),this.orbitLine.renderOrder=-1}else if(this.kind==="moon"){const i=[],s=Bn.degToRad(t.inclination||0);for(let o=0;o<96;o++){const l=o/96*Math.PI*2,c=Math.cos(l),h=Math.sin(l);i.push(new T(c,h*Math.sin(s),-h*Math.cos(s)))}const r=new Qt().setFromPoints(i),a=new Hi({color:9414360,transparent:!0,opacity:.26,depthWrite:!1});this.orbitLine=new ph(r,a),this.orbitLine.renderOrder=-1}this.state=Ct.NORMAL,this.spinAngle=Math.random()*Math.PI*2,this.spinRate=Ex(t.rotationHours),this.rotationBlend=1,this.orbitPosition=new T,this.displayPosition=new T,this.visualScale=1,this.userScale=1,this.globalScale=1,this.grabOffset=new T,this.grabTarget=new T,this.returnElapsed=0,this.touchTime=0,this.highlight=0,this.orbitScale=1,this.satelliteRadius=0,this.pinned=!1,this.pinnedPosition=new T,this.collisionOffset=new T,this.armed=!1,this.colliding=!1,this.throwVelocity=new T,this.grabVelocity=new T,this.grabPeakVelocity=new T,this.throwElapsed=0,this.prevWorld=new T,this._handWorld=new T,this._prevHandWorld=new T,this._hasPrevHand=!1,this._applyScale(),this.kind==="moon"&&this.parentBody&&this.updateSatelliteRadius()}_buildMesh(){const t=this.kind==="moon"?G.RENDER.SPHERE_SEGMENTS_LOW:this.kind==="star"||this.id==="tierra"||this.id==="jupiter"?G.RENDER.SPHERE_SEGMENTS_HI:G.RENDER.SPHERE_SEGMENTS,e=new Ue(this.baseRadius,t,Math.round(t/2)),i=Ql(this.data.texture);let s;if(this.kind==="star"?s=new de({map:i,toneMapped:!1}):s=new Il({map:i,roughness:.92,metalness:0,emissiveMap:i,emissive:new Mt(16777215),emissiveIntensity:.12}),this.mesh=new Bt(e,s),this.mesh.userData.bodyId=this.id,this.spin.add(this.mesh),this.data.model&&new hx().load(this.data.model,l=>{let c=null;if(l.traverse(g=>{!c&&g.isMesh&&(c=g.geometry)}),!c)return;c.computeBoundingBox();const h=c.boundingBox.getCenter(new T);c.translate(-h.x,-h.y,-h.z);const u=c.attributes.position;let d=0;for(let g=0;g<u.count;g++)d=Math.max(d,Math.hypot(u.getX(g),u.getY(g),u.getZ(g)));c.scale(this.baseRadius/d,this.baseRadius/d,this.baseRadius/d),c.computeBoundingSphere();const p=this.mesh.geometry;this.mesh.geometry=c,p.dispose()},void 0,l=>console.warn("[Modelo] no se pudo cargar",this.data.model,l)),this.data.texture==="earth"){const l=new Hs().load("textures/clouds.jpg"),c=new Il({color:16777215,alphaMap:l,transparent:!0,depthWrite:!1,roughness:1,metalness:0,emissive:new Mt(16777215),emissiveIntensity:.06});this.clouds=new Bt(new Ue(this.baseRadius*1.012,t,Math.round(t/2)),c),this.clouds.renderOrder=1,this.spin.add(this.clouds)}const r=this.kind==="moon"?14:24,a=new Ue(this.baseRadius*1.14,r,Math.round(r/2)),o=new de({color:6742271,transparent:!0,opacity:0,side:Me,depthWrite:!1,blending:ve});this.highlightShell=new Bt(a,o),this.highlightShell.renderOrder=5,this.highlightShell.visible=!1,this.tilt.add(this.highlightShell)}_buildRings(){const t=this.baseRadius*1.25,e=this.baseRadius*2.3,i=new Mr(t,e,96,1),s=i.attributes.position,r=i.attributes.uv;for(let o=0;o<s.count;o++){const l=s.getX(o),c=s.getY(o),h=Math.sqrt(l*l+c*c);r.setXY(o,(h-t)/(e-t),.5)}r.needsUpdate=!0;const a=new de({map:Px(),transparent:!0,side:Te,depthWrite:!1});this.rings=new Bt(i,a),this.rings.rotation.x=-Math.PI/2,this.rings.renderOrder=2,this.tilt.add(this.rings)}_buildGlow(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(64,64,4,64,64,64);i.addColorStop(0,"rgba(255,240,190,0.95)"),i.addColorStop(.25,"rgba(255,200,90,0.45)"),i.addColorStop(.6,"rgba(255,150,40,0.12)"),i.addColorStop(1,"rgba(255,120,20,0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const s=new ke(t);s.colorSpace=jt;const r=new Si({map:s,blending:ve,depthWrite:!1,transparent:!0});this.glow=new zi(r),this.glow.scale.setScalar(this.baseRadius*4),this.tilt.add(this.glow)}_applyScale(){this.visualScale=this.globalScale*this.userScale,this.tilt.scale.setScalar(this.visualScale),this.label.position.y=this.baseRadius*this.visualScale*1.9+.025}setGlobalScale(t){this.globalScale=t,this._applyScale(),this.updateSatelliteRadius()}setOrbitScale(t){this.orbitScale=t,this.orbitLine&&this.orbitLine.scale.setScalar(t)}updateSatelliteRadius(){if(this.kind!=="moon"||!this.parentBody)return;const t=G.SATELLITE,e=this.parentBody.baseRadius*this.parentBody.globalScale,i=this.data.distanceKm/this.parentBody.data.radiusKm;this.satelliteRadius=e*(t.BASE+t.K*Math.pow(i,t.EXP)),this.orbitLine&&this.orbitLine.scale.setScalar(this.satelliteRadius)}setPinned(t){this.pinned=!!t,this.pinned&&(this.pinnedPosition.copy(this.displayPosition).add(this.collisionOffset),this.collisionOffset.set(0,0,0))}applyCollisionCorrection(t){yn.copy(t);const e=this.root.parent;if(e&&(na.setFromMatrix4(e.matrixWorld).invert(),yn.applyMatrix3(na)),this.state===Ct.GRABBED||this.state===Ct.THROWN)this.displayPosition.add(yn);else{this.collisionOffset.add(yn);const i=G.COLLIDERS.MAX_OFFSET;this.collisionOffset.lengthSq()>i*i&&this.collisionOffset.setLength(i)}this.root.position.copy(this.displayPosition).add(this.collisionOffset)}setUserScale(t){this.userScale=Bn.clamp(t,G.INTERACTION.GRAB_SCALE_MIN,G.INTERACTION.GRAB_SCALE_MAX),this._applyScale()}get worldRadius(){return this.baseRadius*this.visualScale}worldPosition(t=new T){return this.root.getWorldPosition(t)}update(t,e,i){switch(this.state===Ct.THROWN&&this.root.getWorldPosition(this.prevWorld),this.pinned?this.orbitPosition.copy(this.pinnedPosition):this.kind==="planet"?(xx(this.data.orbit,this.data.periodDays,i,this.orbitPosition),this.orbitPosition.multiplyScalar(this.orbitScale)):this.kind==="moon"&&this.parentBody?yx(this.data.periodDays,this.data.inclination,i,this.satelliteRadius,this.orbitPosition):this.orbitPosition.set(0,0,0),this.state){case Ct.GRABBED:{const l=Zi(G.INTERACTION.GRAB_TAU,t);this.displayPosition.lerp(this.grabTarget,l),this._measureHandVelocity(t);break}case Ct.THROWN:{const l=G.THROW;this.throwElapsed+=t,this.throwVelocity.multiplyScalar(1-Zi(l.DRAG_TAU,t)),this._worldDirToParent(this.throwVelocity,Ji),this.displayPosition.addScaledVector(Ji,t);const c=this.throwVelocity.lengthSq()<l.STOP_SPEED*l.STOP_SPEED,h=this.displayPosition.distanceToSquared(this.orbitPosition)>l.MAX_DISTANCE*l.MAX_DISTANCE;(c||h||this.throwElapsed>l.MAX_TIME)&&this.recall();break}case Ct.RETURNING:{this.returnElapsed+=t;const l=Zi(G.INTERACTION.RETURN_TAU,t);Ji.copy(this.orbitPosition).sub(this.displayPosition);const c=Ji.length();if(c<G.INTERACTION.RETURN_SNAP||this.returnElapsed>G.INTERACTION.RETURN_MAX_TIME)this.displayPosition.copy(this.orbitPosition),this.state=Ct.NORMAL;else{const h=Math.max(c*l,G.INTERACTION.RETURN_MIN_SPEED*t);Ji.multiplyScalar(Math.min(1,h/c)),this.displayPosition.add(Ji)}break}case Ct.TOUCHED:case Ct.NORMAL:default:this.displayPosition.copy(this.orbitPosition);break}this.state===Ct.GRABBED||this.state===Ct.THROWN?this.collisionOffset.set(0,0,0):this.collisionOffset.lengthSq()>0&&(this.collisionOffset.multiplyScalar(1-Zi(G.COLLIDERS.OFFSET_TAU,t)),this.collisionOffset.lengthSq()<1e-10&&this.collisionOffset.set(0,0,0)),this.root.position.copy(this.displayPosition).add(this.collisionOffset);const r=this.state===Ct.TOUCHED||this.state===Ct.GRABBED?0:1,a=Zi(G.INTERACTION.ROTATION_BLEND_TAU,t);this.rotationBlend+=(r-this.rotationBlend)*a,this.spinAngle+=this.spinRate*e*this.rotationBlend,this.spin.rotation.y=this.spinAngle;const o=this.state===Ct.GRABBED?1:this.armed?.65:this.state===Ct.TOUCHED?.25:0;this.highlight+=(o-this.highlight)*Zi(.12,t),this.highlightShell.material.opacity=this.highlight*.45,this.highlightShell.visible=this.highlight>.01}beginTouch(){this.state===Ct.NORMAL&&(this.state=Ct.TOUCHED)}endTouch(){this.state===Ct.TOUCHED&&(this.state=Ct.NORMAL),this.touchTime=0}beginGrab(t){this.displayPosition.add(this.collisionOffset),this.collisionOffset.set(0,0,0),this.state=Ct.GRABBED,this.grabOffset.copy(this.displayPosition).sub(this._toLocal(t,Ji)),this.grabTarget.copy(this.displayPosition),this.throwVelocity.set(0,0,0),this.grabVelocity.set(0,0,0),this.grabPeakVelocity.set(0,0,0),this._handWorld.copy(t),this._hasPrevHand=!1}updateGrab(t){this._handWorld.copy(t),this.grabTarget.copy(this._toLocal(t,Ji)).add(this.grabOffset)}_measureHandVelocity(t){if(t<=0)return;const e=G.THROW;this._hasPrevHand&&(yn.subVectors(this._handWorld,this._prevHandWorld).divideScalar(t),yn.lengthSq()<64&&this.grabVelocity.lerp(yn,Zi(e.VELOCITY_TAU,t))),this._prevHandWorld.copy(this._handWorld),this._hasPrevHand=!0,this.grabVelocity.lengthSq()>=this.grabPeakVelocity.lengthSq()?this.grabPeakVelocity.copy(this.grabVelocity):this.grabPeakVelocity.lerp(this.grabVelocity,Zi(e.PEAK_TAU,t))}release({allowThrow:t=!0}={}){if(this.state!==Ct.GRABBED)return!1;const e=G.THROW;return t&&this.grabPeakVelocity.lengthSq()>e.MIN_SPEED*e.MIN_SPEED?(this.startThrow(this.grabPeakVelocity),!0):(this.state=Ct.RETURNING,this.returnElapsed=0,!1)}startThrow(t){this.displayPosition.add(this.collisionOffset),this.collisionOffset.set(0,0,0),this.throwVelocity.copy(t);const e=G.THROW.MAX_SPEED;this.throwVelocity.lengthSq()>e*e&&this.throwVelocity.setLength(e),this.state=Ct.THROWN,this.throwElapsed=0,this.root.getWorldPosition(this.prevWorld)}applyImpulse(t){if(this.state===Ct.GRABBED)return;if(this.state===Ct.THROWN){this.throwVelocity.add(t);const i=G.THROW.MAX_SPEED;this.throwVelocity.lengthSq()>i*i&&this.throwVelocity.setLength(i);return}const e=G.THROW.KICK_MIN_SPEED;t.lengthSq()>=e*e&&this.startThrow(t)}worldVelocity(t){return this.state===Ct.THROWN?t.copy(this.throwVelocity):this.state===Ct.GRABBED?t.copy(this.grabVelocity):t.set(0,0,0)}recall(){this.state===Ct.THROWN&&(this.throwVelocity.set(0,0,0),this.state=Ct.RETURNING,this.returnElapsed=0)}_worldDirToParent(t,e){e.copy(t);const i=this.root.parent;return i&&(na.setFromMatrix4(i.matrixWorld).invert(),e.applyMatrix3(na)),e}_toLocal(t,e){return e.copy(t),this.root.parent&&this.root.parent.worldToLocal(e),e}resetTransform({resetScale:t=!0}={}){this.state=Ct.NORMAL,this.returnElapsed=0,this.rotationBlend=1,this.displayPosition.copy(this.orbitPosition),this.collisionOffset.set(0,0,0),this.throwVelocity.set(0,0,0),this.armed=!1,this.root.position.copy(this.orbitPosition),t&&(this.userScale=1,this._applyScale())}fullReset(){this.pinned=!1,this.resetTransform({resetScale:!0}),this.globalScale=1,this.spinAngle=0,this.spin.rotation.y=0,this.highlight=0,this._applyScale(),this.updateSatelliteRadius()}setLabelVisible(t){this.label.visible=t}setOrbitVisible(t){this.orbitLine&&(this.orbitLine.visible=t)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.rings&&(this.rings.geometry.dispose(),this.rings.material.dispose()),this.orbitLine&&(this.orbitLine.geometry.dispose(),this.orbitLine.material.dispose()),this.highlightShell.geometry.dispose(),this.highlightShell.material.dispose()}}const Ph=4906624,Ix=16436245,Lx=16281969,Dx=6809849,Xe=new T,En=new T,sa=new T,ra=new T,Ih=new T,Lh=new T,bo=new T,Dh=new T;function Uh(n){const t=n.worldRadius/.023;return t*t*t}function Ux(n){const t=[],i=(s,r)=>{const a=Math.cos(r),o=Math.sin(r);return s===0?new T(0,a,o):s===1?new T(a,0,o):new T(a,o,0)};for(const s of n)for(let r=0;r<40;r++)t.push(i(s,r/40*Math.PI*2),i(s,(r+1)/40*Math.PI*2));return new Qt().setFromPoints(t)}class Nx{constructor(){this.showGizmos=!1,this.lastContacts=0,this.onImpact=null,this._pairSeen=new Map,this._gizmos=new Map,this._pos=[],this._corr=[],this._geoCuerpo=Ux([0,1,2])}pickByHand(t,e,i=null){const s=t.contactPoints[0],r=t.contactPoints[1],a=Math.min(s.radius,r.radius);let o=null,l=1;for(const c of e){if(c.state===Ct.RETURNING)continue;c.root.getWorldPosition(En);const h=c.worldRadius,u=Math.min(t.pinchPoint.distanceTo(En)/(h+a),s.pos.distanceTo(En)/(h+s.radius),r.pos.distanceTo(En)/(h+r.radius));i&&i.push({id:c.id,puntaje:+u.toFixed(2),radioMm:+(h*1e3).toFixed(1)}),u<l&&(o=c,l=u)}return i&&(i.sort((c,h)=>c.puntaje-h.puntaje),i.length=Math.min(i.length,3)),o}resolve(t,e){const i=t.length;for(;this._pos.length<i;)this._pos.push(new T),this._corr.push(new T);for(const a of t)a.colliding=!1;const s=performance.now()/1e3;e.updateMatrixWorld(!0),this._barrerLanzados(t);let r=0;for(let a=0;a<G.COLLIDERS.ITERATIONS;a++){e.updateMatrixWorld(!0);for(let l=0;l<i;l++)t[l].root.getWorldPosition(this._pos[l]),this._corr[l].set(0,0,0);let o=!1;for(let l=0;l<i;l++){const c=t[l],h=c.worldRadius,u=this._enInteraccion(c);for(let d=l+1;d<i;d++){const p=t[d];if(!u&&!this._enInteraccion(p))continue;const g=p.worldRadius,_=h+g;Xe.subVectors(this._pos[d],this._pos[l]);const m=Xe.lengthSq();if(m>=_*_)continue;const f=Math.sqrt(m),v=_-f;f>1e-7?Xe.divideScalar(f):Xe.set(0,1,0);const M=c.state===Ct.GRABBED,x=p.state===Ct.GRABBED;let P,A;if(M&&x)P=.5,A=.5;else if(M)P=0,A=1;else if(x)P=1,A=0;else{const R=h*h*h,C=g*g*g;P=C/(R+C),A=R/(R+C)}this._corr[l].addScaledVector(Xe,-v*P),this._corr[d].addScaledVector(Xe,v*A),c.colliding=!0,p.colliding=!0,o=!0,a===0&&(r++,this._intercambiarImpulso(c,p,M,x,s,h))}}if(!o)break;for(let l=0;l<i;l++)this._corr[l].lengthSq()>0&&t[l].applyCollisionCorrection(this._corr[l])}if(this.lastContacts=r,this._pairSeen.size>64)for(const[a,o]of this._pairSeen)s-o>2&&this._pairSeen.delete(a)}_intercambiarImpulso(t,e,i,s,r,a){const o=t.id<e.id?`${t.id}|${e.id}`:`${e.id}|${t.id}`,l=this._pairSeen.get(o);this._pairSeen.set(o,r),t.worldVelocity(Ih),e.worldVelocity(Lh);const c=bo.subVectors(Lh,Ih).dot(Xe),h=ra.copy(Xe);if(c<-.04&&!(i&&s)){const d=i?0:1/Uh(t),p=s?0:1/Uh(e),g=-1.55*c/(d+p);d>0&&t.applyImpulse(bo.copy(h).multiplyScalar(-g*d)),p>0&&e.applyImpulse(bo.copy(h).multiplyScalar(g*p))}(l===void 0||r-l>G.IMPACT_AUDIO.PAIR_REARM)&&this.onImpact&&(t.root.getWorldPosition(Dh).addScaledVector(h,a),this.onImpact(t,e,Math.max(0,-c),Dh))}_barrerLanzados(t){for(const e of t){if(e.state!==Ct.THROWN)continue;e.root.getWorldPosition(En),Xe.subVectors(En,e.prevWorld);const i=Xe.length(),s=e.worldRadius;if(i<s*.5)continue;Xe.divideScalar(i);let r=1/0;for(const o of t){if(o===e)continue;o.root.getWorldPosition(sa);const l=s+o.worldRadius;ra.subVectors(e.prevWorld,sa);const c=ra.lengthSq()-l*l;if(c<=0)continue;const h=ra.dot(Xe),u=h*h-c;if(u<0)continue;const d=-h-Math.sqrt(u);d>=0&&d<=i&&d<r&&(r=d)}if(r===1/0)continue;const a=Math.min(i,r+.002);sa.copy(e.prevWorld).addScaledVector(Xe,a).sub(En),e.applyCollisionCorrection(sa)}}_enInteraccion(t){return t.state===Ct.GRABBED||t.state===Ct.THROWN||t.state===Ct.RETURNING||t.collisionOffset.lengthSq()>1e-8}_gizmoFor(t){let e=this._gizmos.get(t.id);if(e)return e;const i=s=>new Hi({color:Ph,transparent:!0,opacity:s,depthWrite:!1});e={cuerpo:new Ca(this._geoCuerpo,i(.75))};for(const s of[e.cuerpo])s.renderOrder=15,s.frustumCulled=!1,s.visible=this.showGizmos,t.root.add(s);return this._gizmos.set(t.id,e),e}setVisible(t,e){this.showGizmos=t;for(const i of e){const s=this._gizmoFor(i);s.cuerpo.visible=t}}updateGizmos(t){if(this.showGizmos)for(const e of t){const i=this._gizmoFor(e);i.cuerpo.scale.setScalar(e.worldRadius);let s=Ph;e.state===Ct.GRABBED?s=Dx:e.colliding?s=Lx:e.armed&&(s=Ix),i.cuerpo.material.color.setHex(s)}}dispose(){for(const t of this._gizmos.values())t.cuerpo.material.dispose();this._geoCuerpo.dispose()}}class Ox{constructor(){this.root=new Jt,this.root.name="solar-system",this.root.position.fromArray(G.SYSTEM_ORIGIN),this.bodies=[],this.byId=new Map,this._buildSun(),this._buildPlanets(),this._buildMoons(),this._buildLights(),this._buildStars(),this.showOrbits=!0,this.showLabels=!0,this.orbitScale=1,this.showAllMoons=!1,this.setAllMoonsVisible(!1),this.collisions=new Nx,this.collisionsEnabled=!0,this.collidersVisible=!1}_buildSun(){this.sun=new Eo(Ll,{kind:"star"}),this.root.add(this.sun.root),this._register(this.sun)}_buildPlanets(){this.planets=[];for(const t of id){const e=new Eo(t,{kind:"planet"});this.root.add(e.root),this.root.add(e.orbitLine),this.planets.push(e),this._register(e)}}_buildMoons(){this.moons=[];for(const t of Er){const e=this.byId.get(t.parentId);if(!e)continue;const i=new Eo(t,{kind:"moon",parent:e});e.root.add(i.root),e.root.add(i.orbitLine),i.updateSatelliteRadius(),this.moons.push(i),this._register(i),t.id==="luna"&&(this.moon=i)}}_register(t){this.bodies.push(t),this.byId.set(t.id,t)}_buildLights(){this.sunLight=new B_(16773848,3.2,0,0),this.sunLight.position.set(0,0,0),this.root.add(this.sunLight),this.ambient=new z_(10466520,.32),this.root.add(this.ambient)}_buildStars(){const t=G.RENDER.STAR_COUNT,e=G.RENDER.STAR_RADIUS,i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Mt;for(let c=0;c<t;c++){const h=Math.random()*2-1,u=Math.random()*Math.PI*2,d=Math.sqrt(1-h*h);i[c*3]=Math.cos(u)*d*e,i[c*3+1]=h*e,i[c*3+2]=Math.sin(u)*d*e;const p=Math.random();r.setHSL(.58-p*.12,.35,.55+Math.random()*.35),s[c*3]=r.r,s[c*3+1]=r.g,s[c*3+2]=r.b}const a=new Qt;a.setAttribute("position",new pe(i,3)),a.setAttribute("color",new pe(s,3));const o=new Ni({size:.045,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.85,depthWrite:!1,blending:ve});this.stars=new un(a,o),this.stars.frustumCulled=!1,this.root.add(this.stars);const l=new Hs().load("textures/milkyway.jpg");l.colorSpace=jt,l.wrapS=Ls,l.repeat.x=-1,this.sky=new Bt(new Ue(e*1.05,48,24),new de({map:l,side:Me,transparent:!0,opacity:.5,depthWrite:!1,blending:ve,toneMapped:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-1,this.stars.add(this.sky)}update(t,e,i){this.sky&&(this.sky.material.opacity=this.stars.material.opacity*.6);for(const r of this.bodies)r.root.visible&&r.update(t,e,i);const s=this.interactiveBodies;if(this.collisionsEnabled)this.collisions.resolve(s,this.root);else for(const r of s)r.colliding=!1;this.collisions.updateGizmos(s)}get interactiveBodies(){return this.bodies.filter(t=>t.root.visible)}setCollisionsEnabled(t){this.collisionsEnabled=t}setCollidersVisible(t){this.collidersVisible=t,this.collisions.setVisible(t,this.bodies)}setOrbitsVisible(t){this.showOrbits=t;for(const e of this.planets)e.setOrbitVisible(t);for(const e of this.moons)e.setOrbitVisible(t&&e.root.visible)}setLabelsVisible(t){this.showLabels=t;for(const e of this.bodies)e.setLabelVisible(t)}setStarsVisible(t){this.stars.visible=t}setAllMoonsVisible(t){this.showAllMoons=t;for(const e of this.moons){const i=t||!!e.data.primary;e.root.visible=i,e.orbitLine.visible=i&&this.showOrbits,i&&e.updateSatelliteRadius()}}setGlobalScale(t){for(const e of this.bodies)e.setGlobalScale(t)}setOrbitScale(t){this.orbitScale=t;for(const e of this.bodies)e.setOrbitScale(t)}resetManipulated(){for(const t of this.bodies)t.resetTransform({resetScale:!0})}fullReset(t=1,e=1){for(const i of this.bodies)i.fullReset(),i.setGlobalScale(t),i.setOrbitScale(e);this.orbitScale=e}unpinAll(){for(const t of this.bodies)t.setPinned(!1)}dispose(){for(const t of this.bodies)t.dispose();this.stars.geometry.dispose(),this.stars.material.dispose()}}const Qe=new T,bn=new T,fi=new T;class Nh{constructor(t){this.handedness=t,this.source="none",this.active=!1,this.pinching=!1,this.pinchStarted=!1,this.pinchEnded=!1,this.pinchDistance=1/0,this.pinchPoint=new T,this.palmPosition=new T,this.palmNormal=new T(0,1,0),this.openness=0,this.contactPoints=[{pos:new T,radius:.011,name:"index-finger-tip"},{pos:new T,radius:.012,name:"thumb-tip"},{pos:new T,radius:.011,name:"middle-finger-tip"},{pos:new T,radius:.01,name:"ring-finger-tip"},{pos:new T,radius:.01,name:"pinky-finger-tip"},{pos:new T,radius:.026,name:"palm"}],this.contactCount=0,this.enclosingFingers=0}get pokePoint(){return this.contactPoints[0].pos}get pokeValid(){return this.active&&this.contactCount>0}}class Fx{constructor(t,e){this.renderer=t,this.scene=e,this.states={left:new Nh("left"),right:new Nh("right")},this.handTrackingActive=!1,this.everHadHands=!1,this._hands=[],this._controllers=[],this._setupHands(),this._setupControllers()}_setupHands(){for(let t=0;t<2;t++){const e=this.renderer.xr.getHand(t);e.userData.handedness=null,e.addEventListener("connected",i=>{const s=i.data;e.userData.handedness=s?.handedness||null,s?.hand&&(this.everHadHands=!0)}),e.addEventListener("disconnected",()=>{e.userData.handedness=null}),this.scene.add(e),this._hands.push(e)}}_setupControllers(){for(let t=0;t<2;t++){const e=this.renderer.xr.getControllerGrip(t);e.userData.handedness=null,e.userData.selecting=!1;const i=this.renderer.xr.getController(t);i.addEventListener("connected",r=>{e.userData.handedness=r.data?.handedness||null,e.userData.isController=r.data?.targetRayMode==="tracked-pointer"&&!r.data?.hand}),i.addEventListener("disconnected",()=>{e.userData.handedness=null,e.userData.selecting=!1}),i.addEventListener("selectstart",()=>{e.userData.selecting=!0}),i.addEventListener("selectend",()=>{e.userData.selecting=!1});const s=new Bt(new Ue(.012,12,8),new de({color:6742271}));e.add(s),this.scene.add(e),this.scene.add(i),this._controllers.push({grip:e,ctrl:i})}}update(){this.states.left.pinchStarted=this.states.left.pinchEnded=!1,this.states.right.pinchStarted=this.states.right.pinchEnded=!1,this.states.left.active=!1,this.states.right.active=!1;let t=!1;for(let e=0;e<this._hands.length;e++){const i=this._hands[e],s=i.userData.handedness,r=s?this.states[s]:null,a=i.joints?.wrist;r&&a&&a.visible!==!1&&i.joints["index-finger-tip"]&&(t=!0,r.source="hand",r.active=!0,this._updateFromJoints(r,i))}this.handTrackingActive=t;for(const{grip:e}of this._controllers){const i=e.userData.handedness;if(!i)continue;const s=this.states[i];if(!s||s.active)continue;s.source="controller",s.active=!0,e.getWorldPosition(Qe),e.getWorldDirection(bn),fi.copy(Qe).addScaledVector(bn,-.04),s.pinchPoint.copy(fi),s.palmPosition.copy(Qe),s.palmNormal.set(0,1,0).applyQuaternion(e.getWorldQuaternion(new Be)),s.openness=1,s.pinchDistance=e.userData.selecting?0:1;for(const a of s.contactPoints)a.pos.copy(fi);s.contactPoints[5].radius=.03,s.contactCount=6;const r=s.pinching;s.pinching=!!e.userData.selecting,s.pinchStarted=s.pinching&&!r,s.pinchEnded=!s.pinching&&r}for(const e of["left","right"]){const i=this.states[e];!i.active&&i.pinching&&(i.pinching=!1,i.pinchEnded=!0)}}_updateFromJoints(t,e){const i=e.joints,s=d=>i[d],r=s("thumb-tip"),a=s("index-finger-tip");if(r&&a){r.getWorldPosition(Qe),a.getWorldPosition(bn),t.pinchDistance=Qe.distanceTo(bn),t.pinchPoint.copy(Qe).add(bn).multiplyScalar(.5);const d=t.pinching;!d&&t.pinchDistance<G.INTERACTION.PINCH_ON?(t.pinching=!0,t.pinchStarted=!0):d&&t.pinchDistance>G.INTERACTION.PINCH_OFF&&(t.pinching=!1,t.pinchEnded=!0)}const o=s("wrist"),l=s("index-finger-metacarpal"),c=s("pinky-finger-metacarpal"),h=s("middle-finger-metacarpal");if(o&&l&&c&&(o.getWorldPosition(fi),l.getWorldPosition(Qe).sub(fi),c.getWorldPosition(bn).sub(fi),t.palmNormal.copy(Qe).cross(bn).normalize(),t.handedness==="left"&&t.palmNormal.negate(),h?(h.getWorldPosition(Qe),t.palmPosition.copy(Qe).add(fi).multiplyScalar(.5)):t.palmPosition.copy(fi)),o){o.getWorldPosition(fi);let d=0,p=0;for(const g of["index-finger-tip","middle-finger-tip","ring-finger-tip","pinky-finger-tip"]){const _=s(g);_&&(_.getWorldPosition(Qe),d+=Qe.distanceTo(fi),p++)}t.openness=p?Math.min(1,d/p/.165):0}let u=0;for(const d of t.contactPoints){if(d.name==="palm"){d.pos.copy(t.palmPosition),u++;continue}const p=s(d.name);p&&(p.getWorldPosition(d.pos),typeof p.jointRadius=="number"&&p.jointRadius>0&&(d.radius=p.jointRadius),u++)}t.contactCount=u}activeHands(){const t=[];return this.states.left.active&&t.push(this.states.left),this.states.right.active&&t.push(this.states.right),t}}const Bx=new T(0,1,0),aa=new T,Qs=new T,Qi=new T;class zx{constructor(){this.holdTime=0,this.palmUpTriggered=!1,this.palmUpActive=!1,this._wasTriggered=!1}update(t,e,i=!1){this.palmUpTriggered=!1;const s=t.states.right,r=!i&&s.active&&s.source==="hand"&&s.openness>=G.MENU.OPENNESS_MIN&&s.palmNormal.dot(Bx)>=G.MENU.PALM_UP_DOT;this.palmUpActive=r,r?(this.holdTime+=e,this.holdTime>=G.MENU.HOLD_TIME&&!this._wasTriggered&&(this.palmUpTriggered=!0,this._wasTriggered=!0)):(this.holdTime=0,this._wasTriggered=!1)}anchorPosition(t,e=new T,i=null){const s=G.MENU,r=t.states.right;return i?(i.getWorldPosition(aa),i.getWorldDirection(Qi),Qi.y=0,Qi.lengthSq()<1e-6&&Qi.set(0,0,-1),Qi.normalize(),Qs.copy(r.palmPosition).sub(aa),Qs.y=0,Qs.lengthSq()>1e-6&&(Qs.normalize(),Qi.multiplyScalar(1-s.PALM_BLEND).addScaledVector(Qs,s.PALM_BLEND).normalize()),e.copy(aa).addScaledVector(Qi,s.HEAD_DISTANCE),e.y=aa.y-s.BELOW_EYES,e):e.copy(r.palmPosition).add(Qi.set(0,.19,0))}}const oa=new T,Oh=new T,Fh=.06,la=["left","right"];class Hx{constructor(t,e){this.system=t,this.hands=e,this.grabbedBy={left:null,right:null},this._twoHandScale=new Map,this._pinchSpent={left:!1,right:!1},this.selected=null,this.selectCooldown=0,this.compareMode=!1,this.onSelect=null,this.onComparePick=null,this.onGrabStart=null,this.onRelease=null,this.blockedHands=new Set,this.hoverTarget={left:null,right:null},this.pinchMiss={left:0,right:0},this.pinchLog=[]}update(t){this.selectCooldown=Math.max(0,this.selectCooldown-t);const e=this.system.interactiveBodies,i=this.hands.activeHands(),s=this.system.collisions;for(const a of e)a.armed=!1;for(const a of la)this.hoverTarget[a]=null,this.pinchMiss[a]=Math.max(0,this.pinchMiss[a]-t);for(const a of la){const o=this.hands.states[a];(!o.active||!o.pinching)&&(this._pinchSpent[a]=!1)}for(const a of la)this.grabbedBy[a]&&!this.hands.states[a].active&&this._endGrab(a);const r=new Set;for(const a of i){if(this.blockedHands.has(a.handedness))continue;const o=this._touchedBody(a,e);o&&r.add(o)}for(const a of i){const o=a.handedness,l=this.grabbedBy[o];if(l){a.active&&(a.pinching||this._fullHandGrab(a,l))?(l.updateGrab(a.pinching?a.pinchPoint:a.palmPosition),this.hoverTarget[o]=l):this._endGrab(o);continue}if(this.blockedHands.has(o))continue;const c=a.pinching&&!this._pinchSpent[o],h=c?[]:null,u=s.pickByHand(a,e,h);if(this.hoverTarget[o]=u,u&&!a.pinching&&(u.armed=!0),c&&(u||(this.pinchMiss[o]=.8),this.pinchLog.push({t:+(performance.now()/1e3).toFixed(2),mano:o,agarrado:u?u.id:null,pinza:a.pinchPoint.toArray().map(p=>+p.toFixed(3)),candidatos:h}),this.pinchLog.length>20&&this.pinchLog.shift()),a.pinching){if(!this._pinchSpent[o]){this._pinchSpent[o]=!0;const p=u&&this.grabbedBy.left===u&&this.grabbedBy.right===u;u&&!p&&this._beginGrab(o,u,a,!0)}continue}const d=this._touchedBody(a,e);d&&this._fullHandGrab(a,d)&&this._beginGrab(o,d,a,!1)}this._updateTwoHandScale();for(const a of e)a.state===Ct.GRABBED||a.state===Ct.RETURNING||a.state===Ct.THROWN||(r.has(a)?a.beginTouch():a.endTouch())}_touchedBody(t,e){let i=null,s=1/0;for(const r of e){if(r.state===Ct.RETURNING)continue;r.worldPosition(oa);const a=r.worldRadius;let o=!1,l=1/0;for(const c of t.contactPoints){const h=c.pos.distanceTo(oa);h<a+c.radius+G.INTERACTION.TOUCH_MARGIN&&(o=!0),h-a<l&&(l=h-a)}o&&l<s&&(i=r,s=l)}return i}_beginGrab(t,e,i,s){this.grabbedBy[t]=e,e.beginGrab(i.pinching?i.pinchPoint:i.palmPosition),s&&(this.compareMode&&this.onComparePick?this.onComparePick(e):this.select(e,!0));const r=t==="left"?"right":"left";if(this.grabbedBy[r]===e){const a=this.hands.states.left,o=this.hands.states.right;this._twoHandScale.set(e.id,{startDistance:Math.max(Fh,a.pinchPoint.distanceTo(o.pinchPoint)),startScale:e.userScale})}this.onGrabStart&&this.onGrabStart(e,t)}_endGrab(t){const e=this.grabbedBy[t];if(!e)return;this.grabbedBy[t]=null;const i=t==="left"?"right":"left";if(this.grabbedBy[i]===e){const r=this.hands.states[i];e.beginGrab(r.pinching?r.pinchPoint:r.palmPosition),this._twoHandScale.delete(e.id);return}this._twoHandScale.delete(e.id);const s=e.release();this.onRelease&&this.onRelease(e,s)}_updateTwoHandScale(){const t=this.grabbedBy.left,e=this.grabbedBy.right;if(!t||t!==e)return;const i=t,s=this._twoHandScale.get(i.id);if(!s)return;const r=this.hands.states.left,a=this.hands.states.right;if(!r.active||!a.active)return;const o=Math.max(Fh,r.pinchPoint.distanceTo(a.pinchPoint));i.setUserScale(s.startScale*(o/s.startDistance)),oa.copy(r.pinchPoint).add(a.pinchPoint).multiplyScalar(.5),i.updateGrab(oa)}_fingersInside(t,e){e.worldPosition(Oh);const i=e.worldRadius;let s=0;for(const r of t.contactPoints)r.name!=="palm"&&r.pos.distanceTo(Oh)<i&&s++;return s}_fullHandGrab(t,e){return t.openness>G.INTERACTION.FULL_GRAB_MAX_OPENNESS?!1:this._fingersInside(t,e)>=G.INTERACTION.FULL_GRAB_FINGERS}select(t,e=!1){this.selected!==t&&(!e&&this.selectCooldown>0||(this.selected=t,this.onSelect&&this.onSelect(t)))}clearSelection(){this.selected=null,this.onSelect&&this.onSelect(null)}clearSelectionSilently(t=1){this.selected=null,this.selectCooldown=t}releaseAll(){for(const t of la){const e=this.grabbedBy[t];e&&(this.grabbedBy[t]=null,e.release({allowThrow:!1})),this._pinchSpent[t]=!1}this._twoHandScale.clear();for(const t of this.system.bodies)t.recall()}}const pi=new T,Tn=new T,tr=new T,Bh=.035;class br{constructor({widthM:t,heightM:e,pxW:i,pxH:s}){this.widthM=t,this.heightM=e,this.pxW=i,this.pxH=s,this.canvas=document.createElement("canvas"),this.canvas.width=i,this.canvas.height=s,this.ctx=this.canvas.getContext("2d"),this.texture=new ke(this.canvas),this.texture.colorSpace=jt,this.texture.minFilter=Ye,this.texture.generateMipmaps=!1;const r=new Vn(t,e),a=new de({map:this.texture,transparent:!0,depthWrite:!1,depthTest:!1,side:Te,toneMapped:!1});this.mesh=new Bt(r,a),this.mesh.renderOrder=30,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.hitRects=[],this.hoverId=null,this.flashId=null,this.flashTime=0,this.opacity=0,this.targetOpacity=0}show(){this.targetOpacity=1,this.mesh.visible=!0}hide(){this.targetOpacity=0}hideNow(){this.targetOpacity=0,this.opacity=0,this.mesh.material.opacity=0,this.mesh.visible=!1}get isVisible(){return this.mesh.visible&&this.opacity>.02}updateFade(t){const e=1-Math.exp(-t/.09);this.opacity+=(this.targetOpacity-this.opacity)*e,this.mesh.material.opacity=this.opacity,this.opacity<.01&&this.targetOpacity===0&&(this.mesh.visible=!1),this.flashTime>0&&(this.flashTime-=t,this.flashTime<=0&&(this.flashId=null,this.redraw()))}faceCamera(t){t.getWorldPosition(Tn),this.mesh.getWorldPosition(tr),!(Tn.distanceToSquared(tr)<1e-8)&&this.mesh.lookAt(Tn)}faceCameraYaw(t){t.getWorldPosition(Tn),this.mesh.getWorldPosition(tr),Tn.y=tr.y,!(Tn.distanceToSquared(tr)<1e-8)&&this.mesh.lookAt(Tn)}hitTest(t){if(!this.isVisible||(pi.copy(t),this.mesh.worldToLocal(pi),Math.abs(pi.z)>Bh))return null;const e=(pi.x+this.widthM/2)/this.widthM*this.pxW,i=(this.heightM/2-pi.y)/this.heightM*this.pxH;for(const s of this.hitRects)if(e>=s.x&&e<=s.x+s.w&&i>=s.y&&i<=s.y+s.h)return s.id;return null}containsPoint(t,e=.02){return this.isVisible?(pi.copy(t),this.mesh.worldToLocal(pi),Math.abs(pi.z)<Bh*1.6&&Math.abs(pi.x)<this.widthM/2+e&&Math.abs(pi.y)<this.heightM/2+e):!1}setHover(t){this.hoverId!==t&&(this.hoverId=t,this.redraw())}flash(t){this.flashId=t,this.flashTime=.16,this.redraw()}redraw(){}_clear(){this.ctx.clearRect(0,0,this.pxW,this.pxH)}_background(t=34){const e=this.ctx;e.save(),e.fillStyle="rgba(9, 13, 26, 0.90)",Oi(e,0,0,this.pxW,this.pxH,t),e.fill(),e.strokeStyle="rgba(120, 175, 255, 0.42)",e.lineWidth=4,Oi(e,2,2,this.pxW-4,this.pxH-4,t-2),e.stroke(),e.restore()}_button(t){const e=this.ctx,i=this.hoverId===t.id,s=this.flashId===t.id;e.save();let r="rgba(30, 42, 72, 0.95)",a="rgba(120, 165, 255, 0.35)",o="#dce8ff";t.active&&(r="rgba(46, 132, 200, 0.95)",a="rgba(150, 220, 255, 0.85)",o="#ffffff"),i&&(r=t.active?"rgba(70, 170, 235, 0.98)":"rgba(52, 74, 120, 0.98)",a="rgba(180, 230, 255, 0.95)"),s&&(r="rgba(120, 230, 255, 0.98)",o="#04121f"),e.fillStyle=r,Oi(e,t.x,t.y,t.w,t.h,16),e.fill(),e.lineWidth=i?4:2.5,e.strokeStyle=a,Oi(e,t.x+1,t.y+1,t.w-2,t.h-2,15),e.stroke(),e.fillStyle=o,e.textAlign="center",e.textBaseline="middle";const l=t.fontSize||28;e.font=`600 ${l}px system-ui, "Segoe UI", Roboto, sans-serif`,t.sub?(e.fillText(t.label,t.x+t.w/2,t.y+t.h/2-l*.42),e.font=`500 ${Math.round(l*.72)}px system-ui, "Segoe UI", Roboto, sans-serif`,e.globalAlpha=.8,e.fillText(t.sub,t.x+t.w/2,t.y+t.h/2+l*.55),e.globalAlpha=1):e.fillText(t.label,t.x+t.w/2,t.y+t.h/2),e.restore(),this.hitRects.push({id:t.id,x:t.x,y:t.y,w:t.w,h:t.h})}_sectionTitle(t,e,i,s=24){const r=this.ctx;r.save(),r.fillStyle="rgba(160, 190, 240, 0.9)",r.font=`600 ${s}px system-ui, "Segoe UI", Roboto, sans-serif`,r.textAlign="left",r.textBaseline="middle",r.fillText(t,e,i),r.restore()}_commit(){this.texture.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose()}}const An=1024,zh=780,Ae=26;class kx extends br{constructor(){super({widthM:.5,heightM:.5*zh/An,pxW:An,pxH:zh}),this.state={playing:!0,phase:"Apertura",nextPhase:"Explorar",progress:"",showOrbits:!0,showLabels:!0,showInfo:!0,allMoons:!1,musicSteps:[0,.25,.5,.75,1],musicIndex:3,scales:[.5,1,1.5,2.5],scaleIndex:1,orbitScales:[1,1.5,2,3],orbitScaleIndex:0},this.onAction=null,this.redraw()}setState(t){Object.assign(this.state,t),this.redraw()}press(t){t&&(this.flash(t),this.onAction&&this.onAction(t))}redraw(){const t=this.ctx,e=this.state;this.hitRects=[],this._clear(),this._background(),t.save(),t.fillStyle="#eaf2ff",t.font='700 34px system-ui, "Segoe UI", Roboto, sans-serif',t.textAlign="left",t.textBaseline="middle",t.fillText("Sistema Solar",Ae+4,42),t.fillStyle="rgba(150,180,230,0.9)",t.font='500 24px system-ui, "Segoe UI", Roboto, sans-serif',t.textAlign="right",t.fillText(`Fase: ${e.phase}${e.progress?" · "+e.progress:""}${e.playing?"":" · en pausa"}`,An-Ae-4,42),t.restore();const i=74,s=(An-Ae*2-20*2)/3;this._button({id:"next-phase",x:Ae,y:i,w:s,h:88,label:"Siguiente fase",sub:e.nextPhase,active:!0,fontSize:30}),this._button({id:"toggle-play",x:Ae+s+20,y:i,w:s,h:88,label:e.playing?"Pausa":"Reproducir",sub:"el tiempo",active:!e.playing,fontSize:30}),this._button({id:"reset-manipulated",x:Ae+(s+20)*2,y:i,w:s,h:88,label:"Soltar planetas",sub:"devolver a su órbita",fontSize:30});const r=(h,u,d,p,g,_)=>{this._sectionTitle(h,Ae+4,u);const m=d.length,f=(An-Ae*2-18*(m-1))/m;d.forEach((v,M)=>this._button({id:`${p}-${M}`,x:Ae+M*(f+18),y:u+18,w:f,h:66,label:_(v),active:M===g,fontSize:30}))};r("Tamaño de los planetas",198,e.scales,"scale",e.scaleIndex,h=>`${this._fmt(h)}x`),r("Separación de las órbitas",310,e.orbitScales,"orbit",e.orbitScaleIndex,h=>`${this._fmt(h)}x`),r("Volumen (voz y música)",422,e.musicSteps,"music",e.musicIndex,h=>h===0?"Silencio":`${Math.round(h*100)} %`),this._sectionTitle("Ver",Ae+4,534);const a=[{id:"toggle-orbits",label:"Órbitas",sub:e.showOrbits?"visibles":"ocultas",on:e.showOrbits},{id:"toggle-labels",label:"Nombres",sub:e.showLabels?"visibles":"ocultos",on:e.showLabels},{id:"toggle-moons",label:"Lunas",sub:e.allMoons?"todas":"sólo la Luna",on:e.allMoons},{id:"toggle-info",label:"Fichas",sub:e.showInfo?"activas":"apagadas",on:e.showInfo}],o=(An-Ae*2-14*3)/4;a.forEach((h,u)=>this._button({id:h.id,x:Ae+u*(o+14),y:552,w:o,h:72,label:h.label,sub:h.sub,active:h.on,fontSize:26}));const l=662,c=(An-Ae*2-16*3)/4;this._button({id:"recenter",x:Ae,y:l,w:c,h:80,label:"Recentrar",sub:"el sistema",fontSize:26}),this._button({id:"restart-experience",x:Ae+(c+16),y:l,w:c,h:80,label:"Reiniciar",sub:"desde el inicio",fontSize:26}),this._button({id:"exit-xr",x:Ae+(c+16)*2,y:l,w:c,h:80,label:"Salir",sub:"al navegador",fontSize:26}),this._button({id:"close",x:Ae+(c+16)*3,y:l,w:c,h:80,label:"Cerrar",sub:"menú",fontSize:26}),this._commit()}_fmt(t){return Number.isInteger(t)?String(t):String(t).replace(".",",")}}const mi=880,Hh=660,To=1100,Le=30,wn=Le+6,Ao=Le+320,ca=25,wo=31,Vx=10,Ro=62,kh=12,ha=new T,Vh=new T,ua=new T,hs=new T,Gh=new T;class Gx extends br{constructor(){const t=G.INFO_PANEL.DEFAULT_WIDTH_INDEX,e=G.INFO_PANEL.WIDTHS[t];super({widthM:e,heightM:e*Hh/mi,pxW:mi,pxH:Hh}),this.body=null,this.widthIndex=t,this.sideOverride=0,this._resolvedSide=1,this.onClose=null,this.onPinToggle=null,this.canvas.height=To,this._applyGeometry()}setBody(t){const e=this.body!==t;if(this.body=t,!t){this.hide();return}e&&(this.sideOverride=0),this.redraw(),this.show()}press(t){switch(this.flash(t),t){case"info-close":this.onClose&&this.onClose();break;case"info-bigger":this.setWidthIndex(this.widthIndex+1);break;case"info-smaller":this.setWidthIndex(this.widthIndex-1);break;case"info-side":this.sideOverride=this.sideOverride===0?1:this.sideOverride===1?-1:0;break;case"info-pin":this.body&&(this.body.setPinned(!this.body.pinned),this.onPinToggle&&this.onPinToggle(this.body,this.body.pinned),this.redraw());break}}setWidthIndex(t){const e=G.INFO_PANEL.WIDTHS,i=Math.max(0,Math.min(e.length-1,t));i!==this.widthIndex&&(this.widthIndex=i,this.widthM=e[i],this._applyGeometry(),this.redraw())}place(t){if(!this.body)return;this.body.worldPosition(ha),t.getWorldPosition(Vh),ua.copy(ha).sub(Vh);const e=ua.length();if(e<1e-4)return;ua.divideScalar(e),hs.setFromMatrixColumn(t.matrixWorld,0),hs.y=0,hs.lengthSq()<1e-6&&hs.set(1,0,0),hs.normalize();const i=this.sideOverride;if(this._resolvedSide=i,i===0){let r=this.body.worldRadius;const a=this.body.label;a&&a.visible&&(r=Math.max(r,a.position.y+a.scale.y/2)),this.mesh.position.copy(ha),this.mesh.position.y+=r+G.INFO_PANEL.ABOVE_GAP+this.heightM/2,this.faceCamera(t);return}const s=this.body.worldRadius+this.widthM*.5+G.INFO_PANEL.SIDE_GAP;Gh.copy(hs).multiplyScalar(i*s),this.mesh.position.copy(ha).add(Gh).addScaledVector(ua,-Math.min(.12,e*.15)),this.faceCamera(t)}redraw(){if(!this.body)return;this._resize(To);const t=this._draw(),e=Math.min(To,Math.ceil(t+34+Ro+Le));e!==this.pxH&&(this._resize(e),this._draw())}_resize(t){this.pxH!==t&&(this.pxH=t,this._applyGeometry())}_applyGeometry(){this.heightM=this.widthM*this.pxH/this.pxW,this.mesh.geometry.dispose(),this.mesh.geometry=new Vn(this.widthM,this.heightM);const t=this.pxH/this.canvas.height;this.texture.repeat.set(1,t),this.texture.offset.set(0,1-t)}_clear(){this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)}_draw(){const t=this.body.data,e=this.ctx,i=this.pxH;this.hitRects=[],this._clear(),this._background(30);let s=Le+14;e.save(),e.textAlign="left",e.textBaseline="top",e.fillStyle="#ffffff",e.font='700 46px system-ui, "Segoe UI", Roboto, sans-serif',e.fillText(t.name,wn,s),this.body.pinned&&(e.font='600 22px system-ui, "Segoe UI", Roboto, sans-serif',e.textAlign="right",e.fillStyle="#ffd98a",e.fillText("FIJADO",mi-Le-6,s+14),e.textAlign="left"),s+=56,e.fillStyle=t.isDwarf?"#ffce6a":"#8fc4ff",e.font='600 26px system-ui, "Segoe UI", Roboto, sans-serif',s=this._wrap(t.type,wn,s,mi-Le*2,31),s+=12,e.strokeStyle="rgba(120,175,255,0.30)",e.lineWidth=2,e.beginPath(),e.moveTo(Le,s),e.lineTo(mi-Le,s),e.stroke(),e.restore(),s+=14;const r=this._buildRows(t),a=mi-Ao-Le-6;e.save(),e.textBaseline="top",r.forEach(([d,p],g)=>{e.font=`500 ${ca}px system-ui, "Segoe UI", Roboto, sans-serif`;const _=this._measureWrap(p,a);e.font=`600 ${ca}px system-ui, "Segoe UI", Roboto, sans-serif`;const m=this._measureWrap(d,Ao-wn-18),v=Math.max(_.length,m.length)*wo+Vx;g%2===0&&(e.fillStyle="rgba(255,255,255,0.045)",e.fillRect(Le,s-3,mi-Le*2,v)),e.fillStyle="rgba(158,188,238,0.95)",e.font=`600 ${ca}px system-ui, "Segoe UI", Roboto, sans-serif`,m.forEach((M,x)=>e.fillText(M,wn,s+3+x*wo)),e.fillStyle="#eaf1ff",e.font=`500 ${ca}px system-ui, "Segoe UI", Roboto, sans-serif`,_.forEach((M,x)=>e.fillText(M,Ao,s+3+x*wo)),s+=v}),e.restore(),s+=14,e.save(),e.textBaseline="top",e.textAlign="left",e.fillStyle="rgba(158,188,238,0.95)",e.font='600 25px system-ui, "Segoe UI", Roboto, sans-serif',e.fillText("Composición y características",wn,s),s+=34,e.fillStyle="#dde7f8",e.font='400 24px system-ui, "Segoe UI", Roboto, sans-serif',s=this._wrap(t.composition,wn,s,mi-Le*2-6,30),t.facts&&(s+=14,e.fillStyle=t.isDwarf?"#ffd98a":"#a8e6c4",e.font='500 23px system-ui, "Segoe UI", Roboto, sans-serif',s=this._wrap(t.facts,wn,s,mi-Le*2-6,29)),e.restore();const o=5,l=(mi-Le*2-kh*(o-1))/o,c=i-Le-Ro,h=G.INFO_PANEL.WIDTHS.length-1;return[{id:"info-smaller",label:"A −",dim:this.widthIndex===0},{id:"info-bigger",label:"A +",dim:this.widthIndex===h},{id:"info-side",label:"Mover"},{id:"info-pin",label:this.body.pinned?"Soltar":"Fijar",active:this.body.pinned},{id:"info-close",label:"Cerrar"}].forEach((d,p)=>{this._button({id:d.id,x:Le+p*(l+kh),y:c,w:l,h:Ro,label:d.label,fontSize:26,active:d.active})}),this._commit(),s}_buildRows(t){const e=[];if(e.push(["Diámetro",`${re(t.radiusKm*2,0)} km`]),e.push(["Masa",`${Tx(t.massKg,3)} kg`]),t.id==="sol")e.push(["Posición",t.distanceText]);else if(t.parentId){const i=nx.get(t.parentId),s=i?i.name:"su planeta";e.push([`Distancia media a ${s}`,`${re(t.distanceKm,0)} km`])}else{const i=t.distanceKm/sx;e.push(["Distancia media al Sol",`${re(t.distanceKm/1e6,1)} millones de km (${re(i,2)} UA)`])}if(t.periodDays){const i=(t.parentId,"Período orbital"),s=t.periodDays<0?" — retrógrada":"";e.push([i,Ax(Math.abs(t.periodDays))+s])}if(e.push(["Período de rotación",wx(t.rotationHours)]),e.push(["Gravedad en superficie",`${re(t.gravity,t.gravity<1?3:2)} m/s²`]),e.push(["Temperatura",t.temperature]),t.parentId||e.push(["Lunas",String(t.moons)]),!t.parentId&&t.id!=="sol"){const i=Er.filter(s=>s.parentId===t.id);if(i.length===1){const s=i[0];e.push([`Su satélite: ${s.name}`,`Diámetro ${re(s.radiusKm*2,0)} km · ${re(s.distanceKm,0)} km de distancia media · órbita de ${re(Math.abs(s.periodDays),2)} días · gravedad ${re(s.gravity,2)} m/s² · rotación síncrona`])}else i.length>1&&e.push(["Satélites representados",i.map(s=>`${s.name} (${re(s.radiusKm*2,0)} km)`).join(" · ")])}return e}_measureWrap(t,e){const i=this.ctx,s=String(t).split(/\s+/),r=[];let a="";for(const o of s){const l=a?`${a} ${o}`:o;i.measureText(l).width>e&&a?(r.push(a),a=o):a=l}return a&&r.push(a),r}_wrap(t,e,i,s,r){const a=this._measureWrap(t,s);for(const o of a)this.ctx.fillText(o,e,i),i+=r;return i}}const da=1024,Wh=440,us=30,Xh='system-ui, "Segoe UI", Roboto, sans-serif',er=new T,ds=new T;function qh(n){return n>=1e9?`${re(n/1e9,1)} mil millones`:n>=1e6?`${re(n/1e6,n<1e7?2:1)} millones`:n>=100?re(n,0):n>=10?re(n,1):re(n,2)}function Co(n){if(n>=.01)return`${re(n*100,1)} cm`;const t=n*1e3;return t>=.01?`${re(t,t<1?2:1)} mm`:`${re(n*1e6,1)} micras`}function Wx(n,t,e){const i=t.split(" "),s=[];let r="";for(const a of i){const o=r?`${r} ${a}`:a;n.measureText(o).width>e&&r?(s.push(r),r=a):r=o}return r&&s.push(r),s}class Xx extends br{constructor(){super({widthM:.44,heightM:.44*Wh/da,pxW:da,pxH:Wh}),this.title="Comparar tamaños reales",this.lines=[],this.onAction=null,this.redraw()}setContent(t,e){this.title=t,this.lines=e,this.redraw()}press(t){t&&(this.flash(t),this.onAction&&this.onAction(t))}redraw(){const t=this.ctx;this.hitRects=[],this._clear(),this._background(),t.save(),t.fillStyle="#eaf2ff",t.font=`700 36px ${Xh}`,t.textAlign="left",t.textBaseline="middle",t.fillText(this.title,us,44);let e=98;for(const s of this.lines){t.font=`${s.strong?600:500} ${s.size||28}px ${Xh}`,t.fillStyle=s.color||(s.strong?"#dfe9ff":"rgba(190, 206, 236, 0.92)");for(const r of Wx(t,s.text,da-us*2)){if(e>322)break;t.fillText(r,us,e),e+=Math.round((s.size||28)*1.32)}e+=4}t.restore();const i=(da-us*2-20)/2;this._button({id:"compare-place",x:us,y:352,w:i,h:64,label:"Traer al frente",fontSize:27}),this._button({id:"compare-close",x:us+i+20,y:352,w:i,h:64,label:"Cerrar comparación",fontSize:27}),this._commit()}}class qx{constructor(){this.group=new Jt,this.group.name="size-comparison",this.group.visible=!1,this.stage=new Jt,this.group.add(this.stage),this.panel=new Xx,this.group.add(this.panel.mesh),this.active=!1,this.slots=[],this._built=[],this._placeRequested=!1,this.onClose=null,this.panel.onAction=t=>{t==="compare-close"?this.onClose&&this.onClose():t==="compare-place"&&(this._placeRequested=!0)}}setActive(t,e){this.active=t,this.slots=[],this._rebuild(),t?(this.group.visible=!0,this.stage.visible=!0,this.placeInFront(e),this.panel.show()):(this.stage.visible=!1,this.panel.hide())}pick(t){!this.active||!t||this.slots.includes(t)||(this.slots.push(t),this.slots.length>2&&this.slots.shift(),this._rebuild())}placeInFront(t){t.getWorldPosition(er),t.getWorldDirection(ds),ds.y=0,ds.lengthSq()<1e-6&&ds.set(0,0,-1),ds.normalize(),this.group.position.copy(er).addScaledVector(ds,G.COMPARE.DISTANCE),this.group.position.y=er.y+G.COMPARE.HEIGHT,this.group.lookAt(er.x,this.group.position.y,er.z)}update(t,e){if(this.group.visible){this._placeRequested&&(this._placeRequested=!1,this.placeInFront(e));for(const i of this._built)i.spin.rotation.y+=t*.3;this.panel.updateFade(t),!this.active&&!this.panel.mesh.visible&&(this.group.visible=!1)}}_rebuild(){for(const c of this._built)this.stage.remove(c.group),c.material.dispose(),c.label.material.map.dispose(),c.label.material.dispose();this._built=[];const t=G.COMPARE,e=this.slots.slice().sort((c,h)=>h.data.radiusKm-c.data.radiusKm),i=e[0],s=e.map(c=>({body:c,real:i?t.BIG_RADIUS*(c.data.radiusKm/i.data.radiusKm):0}));for(const c of s)c.drawn=Math.max(t.MIN_RADIUS,c.real);const r=s.map(c=>c.drawn*(c.body.rings?2.3:1));let o=-(r.reduce((c,h)=>c+2*h,0)+t.GAP*Math.max(0,s.length-1))/2;s.forEach((c,h)=>{const u=this._makeSlot(c.body,c.drawn);u.group.position.x=o+r[h],o+=2*r[h]+t.GAP,this.stage.add(u.group),this._built.push(u)});const l=s.length?s[0].drawn:t.BIG_RADIUS*.5;this.panel.mesh.position.set(0,-l-.03-this.panel.heightM/2,0),this._updateText(s)}_makeSlot(t,e){const i=new Jt,s=new Jt;s.rotation.z=t.tilt.rotation.z,s.scale.setScalar(e/t.baseRadius);const r=new Jt,a=new de({map:t.mesh.material.map,toneMapped:!1});if(r.add(new Bt(t.mesh.geometry,a)),s.add(r),t.rings){const l=new Bt(t.rings.geometry,t.rings.material);l.rotation.x=-Math.PI/2,l.renderOrder=2,s.add(l)}i.add(s);const o=ec(t.data.name,{height:.02});return o.position.y=e+.022,i.add(o),{group:i,spin:r,material:a,label:o}}_updateText(t){if(t.length===0){this.panel.setContent("Comparar tamaños reales",[{text:"Pellizcá un cuerpo del sistema para elegirlo.",strong:!0},{text:"Después pellizcá otro: aparecerán los dos juntos con su proporción verdadera, sin la compresión de escala de la maqueta."}]);return}if(t.length===1){const l=t[0].body.data;this.panel.setContent(`${l.name} elegido`,[{text:`Diámetro real: ${re(l.radiusKm*2,0)} km`,strong:!0},{text:"Ahora pellizcá otro cuerpo para compararlo."}]);return}const[e,i]=t,s=e.body.data,r=i.body.data,a=s.radiusKm/r.radiusKm,o=[{text:`${s.name}: ${re(s.radiusKm*2,0)} km   ·   ${r.name}: ${re(r.radiusKm*2,0)} km`,strong:!0},{text:`Diámetro: ${s.name} = ${qh(a)} × ${r.name}`,strong:!0,color:"#ffe3a8"},{text:`Volumen: ${s.name} = ${qh(a**3)} × ${r.name}`,strong:!0,color:"#ffe3a8"},{text:`A esta escala ${s.name} mide ${Co(e.real*2)} y ${r.name} ${Co(i.real*2)} de diámetro.`}];i.drawn>i.real*1.01&&o.push({text:`${r.name} se dibuja agrandado (${Co(i.drawn*2)}) para que se vea: a proporción real sería invisible.`,size:24,color:"#ffb4a0"}),this.panel.setContent("Tamaños reales",o)}dispose(){this.slots=[],this._rebuild(),this.panel.dispose()}}const Yx=.22;class Kx{constructor(t,e){this.scene=t,this.camera=e,this.menu=new kx,this.info=new Gx,this.compare=new qx,t.add(this.menu.mesh),t.add(this.info.mesh),t.add(this.compare.group),this.menuIdleTime=0,this.infoEnabled=!0,this._lastHit={left:null,right:null},this._cooldown={left:0,right:0},this._openLock=0,this.busyHands=new Set,this.inputLocked=!1}openMenuAt(t){this.menu.mesh.position.copy(t),this.menu.faceCamera(this.camera),this.menu.show(),this.menuIdleTime=0,this._openLock=.45}closeMenu(){this.menu.hide()}toggleMenuAt(t){this.menu.isVisible?this.closeMenu():this.openMenuAt(t)}showInfoFor(t){if(!this.infoEnabled||!t){this.info.setBody(null);return}this.info.setBody(t)}hideInfo(){this.info.setBody(null)}setInfoEnabled(t){this.infoEnabled=t,t||this.info.hide()}update(t,e,i){this.busyHands.clear();const s=this.inputLocked;if(this._openLock=Math.max(0,this._openLock-t),i.palmUpTriggered){const o=i.anchorPosition(e,new T,this.camera);this.openMenuAt(o)}const r=[];s||(this.menu.isVisible&&r.push(this.menu),this.info.isVisible&&r.push(this.info),this.compare.panel.isVisible&&r.push(this.compare.panel));let a=!1;for(const o of e.activeHands()){const l=o.handedness;if(this._cooldown[l]=Math.max(0,this._cooldown[l]-t),!o.pokeValid||r.length===0){this._lastHit[l]=null;continue}let c=null,h=null;for(const u of r){u.containsPoint(o.pokePoint)&&(a=!0,this.busyHands.add(l));const d=u.hitTest(o.pokePoint);if(d){c=d,h=u;break}}if(h)h.setHover(c);else for(const u of r)u.setHover(null);c&&this._lastHit[l]!==c&&this._cooldown[l]<=0&&this._openLock<=0&&(this._cooldown[l]=Yx,this.menuIdleTime=0,h===this.menu?this.menu.press(c):h===this.info?this.info.press(c):h===this.compare.panel&&this.compare.panel.press(c)),this._lastHit[l]=c}this.menu.isVisible&&(i.palmUpActive||a?this.menuIdleTime=0:(this.menuIdleTime+=t,this.menuIdleTime>G.MENU.AUTO_HIDE&&this.closeMenu()),this.menu.faceCamera(this.camera)),this.info.isVisible&&this.info.place(this.camera),this.menu.updateFade(t),this.info.updateFade(t),this.compare.update(t,this.camera)}dispose(){this.menu.dispose(),this.info.dispose(),this.compare.dispose()}}class jx{constructor(){this.speeds=G.TIME.SPEEDS.slice(),this.speedIndex=G.TIME.DEFAULT_SPEED_INDEX,this.playing=!0,this.simDays=0,this.timeFactor=1}get speed(){return this.speeds[this.speedIndex]}step(t){if(!this.playing)return 0;const e=t*this.speed*this.timeFactor*G.TIME.BASE_DAYS_PER_SECOND;return this.simDays+=e,e}togglePlay(){return this.playing=!this.playing,this.playing}play(){this.playing=!0}pause(){this.playing=!1}setSpeedIndex(t){this.speedIndex=Math.max(0,Math.min(this.speeds.length-1,t))}resetTime(){this.simDays=(Date.UTC(new Date().getUTCFullYear(),0,1)-Date.UTC(2e3,0,1,12))/864e5}get effectiveSpeed(){return this.speed*this.timeFactor}}function Fs(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function xi(n){let t=0;for(;t===0;)t=n();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n())}const Ci=new Mt,Ii={bulbo:new Mt(16769704),barra:new Mt(16765066),disco:new Mt(13162239),brazo:new Mt(15660031),violeta:new Mt(10189823),rosa:new Mt(16751320),eliptica:new Mt(16767392)};let ir=null;function $x(){if(ir)return ir;const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.75)"),e.addColorStop(.6,"rgba(255,255,255,0.15)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),ir=new ke(n),ir.colorSpace=jt,ir}function Yh(n){return new Ni({map:$x(),size:n,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:ve})}function sd(n,t){const e=new Qt;return e.setAttribute("position",new pe(n,3)),e.setAttribute("color",new pe(t,3)),e.computeBoundingSphere(),e}function Kh({points:n,arms:t,pitchDeg:e,seed:i,bulge:s=.16,bar:r=0,armSpread:a=.075,thickness:o=.022,halo:l=.22}){const c=Fs(i),h=new Float32Array(n*3),u=new Float32Array(n*3),d=Math.tan(Bn.degToRad(e)),p=c()*Math.PI*2,g=r>0?r:.1,_=r>0?.08:0,m=l;for(let f=0;f<n;f++){const v=c();let M,x,P,A;if(v<s){const R=Math.abs(xi(c))*.11,C=c()*Math.PI*2,b=c()*2-1,y=Math.sqrt(1-b*b);M=Math.cos(C)*y*R,P=Math.sin(C)*y*R,x=b*R*.6,A=.3+c()*.35,Ci.copy(Ii.bulbo)}else if(v<s+_)M=(c()*2-1)*r,P=xi(c)*.035,x=xi(c)*.018,A=.35+c()*.3,Ci.copy(Ii.barra);else if(v<s+_+m){const R=Math.min(1,-Math.log(1-c()*.98)*.32),C=c()*Math.PI*2;M=Math.cos(C)*R,P=Math.sin(C)*R,x=xi(c)*o*1.4,A=.18+c()*.25,Ci.copy(Ii.disco)}else{const R=Math.floor(c()*t),C=g+(1-g)*Math.pow(c(),.85),b=p+R/t*Math.PI*2+Math.log(C/g)/d,y=a*(.35+C);M=Math.cos(b)*C+xi(c)*y,P=Math.sin(b)*C+xi(c)*y,x=xi(c)*o*(1-.5*C),A=.45+c()*.55;const I=c();I<.13?Ci.copy(Ii.violeta):I<.16?(Ci.copy(Ii.rosa),A=Math.min(1,A*1.3)):Ci.copy(Ii.brazo)}h[f*3]=M,h[f*3+1]=x,h[f*3+2]=P,u[f*3]=Ci.r*A,u[f*3+1]=Ci.g*A,u[f*3+2]=Ci.b*A}return sd(h,u)}function Zx({points:n,axes:t,seed:e}){const i=Fs(e),s=new Float32Array(n*3),r=new Float32Array(n*3);for(let a=0;a<n;a++){const o=xi(i),l=xi(i),c=xi(i);s[a*3]=o*t[0]*.38,s[a*3+1]=l*t[1]*.38,s[a*3+2]=c*t[2]*.38;const h=(o*o+l*l+c*c)/3,u=(.25+i()*.35)*Math.exp(-h*.4);r[a*3]=Ii.eliptica.r*u,r[a*3+1]=Ii.eliptica.g*u,r[a*3+2]=Ii.eliptica.b*u}return sd(s,r)}function ai(n,t,e){if(e<=t)return n>=e?1:0;const i=(n-t)/(e-t);return i<0?0:i>1?1:i}const jh=n=>1-Math.pow(1-n,3),$h=n=>n*n*n,Jx=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,fa=new T(0,1,0),Zh=new ne,Qx=new T,tv=new T,ev=new T;class iv{constructor(t){const e=G.INTRO.COSMOS;this.group=new Jt,this.group.name="cosmos",this.group.visible=!1,t.add(this.group),this.cosmos=new Jt,this.group.add(this.cosmos),this._buildMilkyWay(e),this._buildBackground(e),this._buildHereMarker(),this._buildSpark(),this.layout(new T(0,.38,.32))}_buildMilkyWay(t){const e=t.MILKY_WAY;this._mwStarSize=t.STAR_SIZE*1.2,this.mwMat=Yh(this._mwStarSize),this.mwPoints=new un(Kh({points:e.POINTS,arms:e.ARMS,pitchDeg:e.PITCH,bar:e.BAR,seed:e.SEED,bulge:.12,halo:.1,armSpread:.05}),this.mwMat),this.mwPoints.frustumCulled=!1,this.mwPoints.scale.setScalar(e.RADIUS),this.mwPoints.position.set(0,0,-e.SUN_R*e.RADIUS),this.mwOrient=new Jt,this.mwOrient.add(this.mwPoints),this.mwPivot=new Jt,this.mwPivot.add(this.mwOrient),this.cosmos.add(this.mwPivot)}_buildBackground(t){const e=t.BACKGROUND,i=Fs(e.SEED);this.background=[];const s=e.SPIRALS+e.ELLIPTICALS;for(let r=0;r<s;r++){const a=r<e.SPIRALS,o=a?Kh({points:e.SPIRAL_POINTS,arms:2+Math.floor(i()*3),pitchDeg:12+i()*14,bar:i()<.4?.2:0,seed:e.SEED+r*101,armSpread:.09}):Zx({points:e.ELLIPTICAL_POINTS,axes:[1,.55+i()*.4,.7+i()*.3],seed:e.SEED+r*101}),l=Yh(t.STAR_SIZE*1.15),c=new un(o,l);c.frustumCulled=!1;const h=new Jt;h.add(c),this.cosmos.add(h),this.background.push({group:h,points:c,mat:l,size:a?.06+i()*.07:.045+i()*.045,spin:(i()<.5?-1:1)*(.06+i()*.18),delay:i()*1.1,target:new T,quat:new Be().setFromEuler(new Ke(i()*Math.PI*2,i()*Math.PI*2,i()*Math.PI*2))})}this._layoutRng=e.SEED}_buildHereMarker(){const i=document.createElement("canvas");i.width=640,i.height=200;const s=i.getContext("2d");s.fillStyle="rgba(8, 12, 24, 0.66)",Jh(s,4,4,632,192,30),s.fill(),s.strokeStyle="rgba(150, 190, 255, 0.55)",s.lineWidth=4,Jh(s,4,4,632,192,30),s.stroke(),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#ffffff",s.font='700 76px system-ui, "Segoe UI", Roboto, sans-serif',s.fillText("Estás aquí",640/2,78),s.fillStyle="rgba(190, 210, 255, 0.92)",s.font='500 38px system-ui, "Segoe UI", Roboto, sans-serif',s.fillText("Brazo de Orión · Vía Láctea",640/2,148);const r=new ke(i);r.colorSpace=jt,this.here=new zi(new Si({map:r,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}));const a=.05;this.here.scale.set(a*640/200,a,1),this.here.position.set(0,.085,0),this.here.renderOrder=35,this.group.add(this.here);const o=document.createElement("canvas");o.width=o.height=128;const l=o.getContext("2d");l.strokeStyle="rgba(160, 220, 255, 1)",l.lineWidth=7,l.beginPath(),l.arc(64,64,54,0,Math.PI*2),l.stroke();const c=new ke(o);c.colorSpace=jt,this.ring=new zi(new Si({map:c,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,blending:ve})),this.ring.renderOrder=34,this.group.add(this.ring)}_buildSpark(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(64,64,2,64,64,64);i.addColorStop(0,"rgba(255,255,240,1)"),i.addColorStop(.2,"rgba(255,225,150,0.85)"),i.addColorStop(.5,"rgba(255,170,60,0.25)"),i.addColorStop(1,"rgba(255,120,20,0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const s=new ke(t);s.colorSpace=jt,this.spark=new zi(new Si({map:s,transparent:!0,opacity:0,depthWrite:!1,blending:ve,toneMapped:!1})),this.spark.renderOrder=33,this.group.add(this.spark)}layout(t){const e=G.INTRO.COSMOS.MILKY_WAY,i=G.INTRO.COSMOS.BACKGROUND,s=Qx.copy(t);s.lengthSq()<1e-6&&s.set(0,.6,.8),s.normalize();const r=tv.copy(s).multiplyScalar(.8).addScaledVector(fa,.35).normalize(),a=ev.copy(fa).addScaledVector(r,-fa.dot(r));a.lengthSq()<1e-6&&a.set(0,0,-1).addScaledVector(r,-r.z),a.normalize();const o=r.clone(),l=a.clone().negate(),c=new T().crossVectors(o,l).normalize();Zh.makeBasis(c,o,l),this.mwOrient.quaternion.setFromRotationMatrix(Zh);const h=Fs(this._layoutRng),u=s.clone().negate(),d=new T,p=t.clone(),_=a.clone().multiplyScalar(e.SUN_R*e.RADIUS).clone().sub(p),m=Math.atan2(e.RADIUS,_.length())+Bn.degToRad(7);_.normalize();const f=new T,v=Math.cos(Bn.degToRad(100));for(const M of this.background){let x=0,P=!1;for(;!P&&x<60;){d.set(h()*2-1,(h()*2-1)*.75,h()*2-1),d.lengthSq()<1e-4&&d.copy(u),d.normalize();const C=i.MIN_DIST+h()*(i.MAX_DIST-i.MIN_DIST);M.target.copy(d).multiplyScalar(C),f.copy(M.target).sub(p).normalize(),P=d.dot(u)>=v&&M.target.distanceTo(p)>=.5&&f.angleTo(_)>m,x++}const A=new T(0,1,0).applyQuaternion(M.quat),R=p.clone().sub(M.target).normalize();A.dot(R)<0&&A.negate(),A.addScaledVector(R,.7).normalize(),M.group.quaternion.setFromUnitVectors(fa,A)}}zoomAt(t){const e=G.INTRO.COSMOS,i=Math.log(e.ZOOM_MID_SCALE),s=Math.log(e.ZOOM_END_SCALE);return t<=e.ZOOM_START?1:t<=e.ZOOM_MID?Math.exp(i*Jx(ai(t,e.ZOOM_START,e.ZOOM_MID))):Math.exp(i+(s-i)*$h(ai(t,e.ZOOM_MID,e.ZOOM_END)))}apply(t){const e=G.INTRO.COSMOS,i=t>=0&&t<=e.TOTAL+1.2;if(this.group.visible=i,!i)return;const s=this.zoomAt(t);this.cosmos.scale.setScalar(s),this.mwMat.size=this._mwStarSize*Math.sqrt(Math.min(s,12));const r=jh(ai(t,e.FORM_START,e.FORM_END));this.mwPivot.scale.setScalar(Math.max(.001,r)),this.mwMat.opacity=ai(t,e.FORM_START,e.FORM_START+1.2)*(1-ai(t,e.ZOOM_MID+.6,e.ZOOM_END));const a=1-ai(t,e.ZOOM_START,e.ZOOM_START+2.6);for(const l of this.background){const c=jh(ai(t,e.FORM_START+l.delay,e.FORM_END+l.delay*.5));l.group.position.copy(l.target).multiplyScalar(c),l.group.scale.setScalar(Math.max(.001,l.size*c)),l.points.rotation.y=l.spin*t,l.mat.opacity=Math.min(1,c*1.5)*a}const o=ai(t,e.HERE_IN,e.HERE_IN+.6)*(1-ai(t,e.HERE_OUT-.6,e.HERE_OUT));if(this.here.material.opacity=o,this.ring.material.opacity=o*.9,this.ring.scale.setScalar(.045*(1+.22*Math.sin(t*5.5))),t<e.SPARK_IN)this.spark.material.opacity=0;else if(t<=e.TOTAL){const l=ai(t,e.SPARK_IN,e.TOTAL);this.spark.scale.setScalar(.02+.3*$h(l)),this.spark.material.opacity=Math.min(1,l*2.5)}else this.spark.scale.setScalar(.32),this.spark.material.opacity=1-ai(t,e.TOTAL,e.TOTAL+1.2)}hide(){this.group.visible=!1,this.mwMat.opacity=0;for(const t of this.background)t.mat.opacity=0;this.here.material.opacity=0,this.ring.material.opacity=0,this.spark.material.opacity=0}dispose(){this.mwPoints.geometry.dispose(),this.mwMat.dispose();for(const t of this.background)t.points.geometry.dispose(),t.mat.dispose();for(const t of[this.here,this.ring,this.spark])t.material.map.dispose(),t.material.dispose();this.group.parent?.remove(this.group)}}function Jh(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.arcTo(t+i,e,t+i,e+s,r),n.arcTo(t+i,e+s,t,e+s,r),n.arcTo(t,e+s,t,e,r),n.arcTo(t,e,t+i,e,r),n.closePath()}const nv=4,rn=1<<nv,sv=rn*2,fs=new T,ps=new T,oi=new T,Po=new T,Io=new T,ms=new T,Qh=new Mt;class rv{constructor(t){const e=G.INTRO.LIGHTNING;this.max=e.MAX_BOLTS,this.palette=G.INTRO.RAYS.COLORS.map(a=>new Mt(a));const i=this.max*sv;this.pos=new Float32Array(i*3),this.col=new Float32Array(i*3);const s=new Qt;s.setAttribute("position",new pe(this.pos,3).setUsage(pc)),s.setAttribute("color",new pe(this.col,3).setUsage(pc)),s.setDrawRange(0,0),this.lines=new Ca(s,new Hi({vertexColors:!0,transparent:!0,opacity:1,depthWrite:!1,blending:ve,toneMapped:!1})),this.lines.frustumCulled=!1,this.lines.renderOrder=31,this.lines.visible=!1,t.add(this.lines);const r=Fs(e.SEED);this.ritmo=[];for(let a=0;a<this.max;a++)this.ritmo.push({dur:.05+r()*.06,fase:r()*10,color:this.palette[a%this.palette.length]});this.visibles=0}apply(t,e,i,s=null){if(i<=0){this.hide();return}const r=G.INTRO.LIGHTNING,a=Math.max(1,Math.round(r.MIN_BOLTS+(this.max-r.MIN_BOLTS)*i)),o=.25+.6*i,l=r.MIN_LENGTH+(r.MAX_LENGTH-r.MIN_LENGTH)*i;let c=0,h=0;for(let d=0;d<a;d++){const p=this.ritmo[d],g=Math.floor((t+p.fase)/p.dur),_=Fs(r.SEED*31+d*7919+g*104729);if(_()>o)continue;Lo(_,fs),s&&fs.addScaledVector(s,-.85*fs.dot(s)).normalize(),Po.copy(fs).multiplyScalar(e);const m=l*(.45+_()*.55);_()<.35?(Lo(_,oi),oi.lerp(fs,.55).normalize(),Io.copy(oi).multiplyScalar(e)):(Lo(_,oi),oi.multiplyScalar(.5).add(fs),s&&oi.addScaledVector(s,-.7*oi.dot(s)),oi.normalize(),Io.copy(Po).addScaledVector(oi,m));const f=(.55+_()*.45)*(.6+.4*i);Qh.copy(p.color).multiplyScalar(f),c=this._bolt(_,Po,Io,m,c,Qh),h++}this.visibles=h;const u=this.lines.geometry;u.setDrawRange(0,c),u.attributes.position.needsUpdate=!0,u.attributes.color.needsUpdate=!0,this.lines.visible=c>0}_bolt(t,e,i,s,r,a){const o=new Array(rn+1);o[0]=e.clone(),o[rn]=i.clone(),ms.subVectors(i,e);const l=Math.max(1e-4,ms.length());ms.divideScalar(l),ps.set(0,1,0),Math.abs(ms.y)>.9&&ps.set(1,0,0),ps.crossVectors(ms,ps).normalize(),oi.crossVectors(ms,ps).normalize();let c=rn,h=Math.max(l,s*.5)*.32;for(;c>1;){const u=c>>1;for(let d=0;d<rn;d+=c){const p=o[d].clone().add(o[d+c]).multiplyScalar(.5),g=(t()*2-1)*h,_=(t()*2-1)*h;p.addScaledVector(ps,g).addScaledVector(oi,_),o[d+u]=p}c=u,h*=.55}for(let u=0;u<rn;u++){const d=1-u/rn*.65,p=1-(u+1)/rn*.65;this._vert(r++,o[u],a,d),this._vert(r++,o[u+1],a,p)}return r}_vert(t,e,i,s){this.pos[t*3]=e.x,this.pos[t*3+1]=e.y,this.pos[t*3+2]=e.z,this.col[t*3]=i.r*s,this.col[t*3+1]=i.g*s,this.col[t*3+2]=i.b*s}hide(){this.lines.visible=!1,this.lines.geometry.setDrawRange(0,0),this.visibles=0}dispose(){this.lines.geometry.dispose(),this.lines.material.dispose(),this.lines.parent?.remove(this.lines)}}function Lo(n,t){const e=n()*2-1,i=Math.sqrt(Math.max(0,1-e*e)),s=n()*Math.PI*2;return t.set(Math.cos(s)*i,e,Math.sin(s)*i)}const av=24e3;let nr=null;function Oa(){if(nr)return nr;const n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{nr=new n({sampleRate:av,latencyHint:"interactive"})}catch{nr=new n}return nr}function rd(){const n=Oa();return n&&n.state!=="running"?n.resume().catch(()=>{}):Promise.resolve()}class ov{constructor(){this._nodes=null,this._noise=null}start(t,e){this.stop();const i=Oa();if(!i||i.state!=="running"||t<.5)return!1;const s=i.currentTime+.02,r=s+t,a=i.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(e*.06,s+t*.35),a.gain.exponentialRampToValueAtTime(e,r-.04),a.gain.setValueAtTime(e,r-.04),a.gain.linearRampToValueAtTime(1e-4,r+.02),a.connect(i.destination);const o=i.createOscillator();o.type="sine",o.frequency.setValueAtTime(36,s),o.frequency.exponentialRampToValueAtTime(64,r);const l=i.createGain();l.gain.value=.9,o.connect(l).connect(a);const c=i.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(72,s),c.frequency.exponentialRampToValueAtTime(128,r);const h=i.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(130,s),h.frequency.exponentialRampToValueAtTime(520,r);const u=i.createGain();u.gain.value=.32,c.connect(h).connect(u).connect(a);const d=i.createBufferSource();d.buffer=this._noiseBuffer(i),d.loop=!0;const p=i.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(700,s),p.frequency.exponentialRampToValueAtTime(1800,r),p.Q.value=.8;const g=i.createGain();g.gain.value=.16,d.connect(p).connect(g).connect(a);const _=r+.1;for(const m of[o,c,d])m.start(s),m.stop(_);return this._nodes={ctx:i,master:a,fuentes:[o,c,d],fin:_},!0}stop(){const t=this._nodes;if(this._nodes=null,!t)return;const e=t.ctx.currentTime;if(!(e>=t.fin))try{t.master.gain.cancelScheduledValues(e),t.master.gain.setValueAtTime(Math.max(1e-4,t.master.gain.value),e),t.master.gain.linearRampToValueAtTime(1e-4,e+.08);for(const i of t.fuentes)i.stop(e+.1)}catch{}}_noiseBuffer(t){if(this._noise&&this._noise.sampleRate===t.sampleRate)return this._noise;const e=t.sampleRate,i=t.createBuffer(1,e,t.sampleRate),s=i.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return this._noise=i,i}}const tn=new T;function le(n,t,e){if(e<=t)return n>=e?1:0;const i=(n-t)/(e-t);return i<0?0:i>1?1:i}const en=n=>1-Math.pow(1-n,3),sr=n=>n*n*n,gs=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;class lv{constructor(t){this.app=t,this.system=t.system,this.active=!1,this.armed=!1,this.t=0,this._boomed=!1,this._ignited=!1,this._toUser=new T(0,.6,.8),this.lastEnd=null,this.onEnd=null,this._saved=null,this._baseOrbitOpacity=new Map,this._baseLabelOpacity=new Map;for(const e of this.system.bodies)e.orbitLine&&this._baseOrbitOpacity.set(e.id,e.orbitLine.material.opacity),this._baseLabelOpacity.set(e.id,e.label.material.opacity);this._baseStarOpacity=this.system.stars.material.opacity,this._revealOrder=this.system.bodies.slice().sort((e,i)=>this._sortKey(e)-this._sortKey(i)),this._buildEffects()}get bangTime(){return G.INTRO.PRE.TOTAL}get cosmosTime(){const t=G.INTRO.COSMOS;return t.ENABLED?t.TOTAL:0}get sunTime(){return this.bangTime+this.cosmosTime}get totalTime(){return this.sunTime+G.INTRO.TIMES.END}_sortKey(t){if(t.kind==="star")return 0;if(t.kind==="planet")return t.data.orbit.a;const e=t.parentBody;return(e&&e.data.orbit?e.data.orbit.a:0)+.001}_buildEffects(){this.group=new Jt,this.group.name="intro-fx",this.group.visible=!1,this.system.root.add(this.group),this._buildDome(),this._buildSeed(),this._buildFlash(),this._buildWave(),this._buildRays(),this._buildWind(),this.cosmos=new iv(this.group),this.arcs=new rv(this.group),this.tensionAudio=new ov}_buildDome(){const t=G.INTRO.DOME;this.dome=new Bt(new Ue(t.RADIUS,32,16),new de({color:0,transparent:!0,opacity:0,side:Me,depthWrite:!1,toneMapped:!1})),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,this.group.add(this.dome)}_buildSeed(){this.seed=new Bt(new Ue(1,32,16),new de({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})),this.seed.renderOrder=26,this.group.add(this.seed),this.core=new Bt(new Ue(1,32,16),new de({color:0,toneMapped:!1})),this.core.renderOrder=27,this.core.visible=!1,this.group.add(this.core),this.rim=new Bt(new Ue(1,32,16),new de({color:15398143,transparent:!0,opacity:0,side:Me,depthWrite:!1,blending:ve,toneMapped:!1})),this.rim.renderOrder=28,this.group.add(this.rim)}_buildFlash(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(64,64,2,64,64,64);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.18,"rgba(226,240,255,0.85)"),i.addColorStop(.45,"rgba(150,200,255,0.30)"),i.addColorStop(.75,"rgba(90,140,255,0.08)"),i.addColorStop(1,"rgba(60,110,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const s=new ke(t);s.colorSpace=jt,this.flash=new zi(new Si({map:s,blending:ve,transparent:!0,depthWrite:!1,depthTest:!1,opacity:0})),this.flash.renderOrder=30,this.group.add(this.flash)}_buildWave(){this.wave=new Bt(new Ue(1,32,16),new de({color:8373503,transparent:!0,opacity:0,side:Te,depthWrite:!1,blending:ve})),this.wave.renderOrder=29,this.group.add(this.wave)}_buildRays(){const t=G.INTRO.RAYS,e=t.COUNT,i=e*2*3,s=new Float32Array(i*3),r=new Float32Array(i*3),a=t.COLORS.map(g=>new Mt(g)),o=new T,l=new T,c=new T,h=new T;let u=0,d=0;for(let g=0;g<e;g++){const _=1-(g+.5)/e*2,m=Math.sqrt(Math.max(0,1-_*_)),f=g*2.399963229728653;o.set(Math.cos(f)*m,_,Math.sin(f)*m).normalize(),h.set(0,1,0),Math.abs(o.y)>.9&&h.set(1,0,0),l.crossVectors(o,h).normalize(),c.crossVectors(o,l).normalize();const v=.55+Math.random()*.45,M=t.WIDTH*(.6+Math.random()*.8),x=a[g%a.length];for(const P of[l,c])s[u++]=o.x*v,s[u++]=o.y*v,s[u++]=o.z*v,r[d++]=x.r*.2,r[d++]=x.g*.2,r[d++]=x.b*.2,s[u++]=P.x*M,s[u++]=P.y*M,s[u++]=P.z*M,r[d++]=x.r,r[d++]=x.g,r[d++]=x.b,s[u++]=-P.x*M,s[u++]=-P.y*M,s[u++]=-P.z*M,r[d++]=x.r,r[d++]=x.g,r[d++]=x.b}const p=new Qt;p.setAttribute("position",new pe(s,3)),p.setAttribute("color",new pe(r,3)),this.rays=new Bt(p,new de({vertexColors:!0,transparent:!0,opacity:0,side:Te,depthWrite:!1,blending:ve,toneMapped:!1})),this.rays.frustumCulled=!1,this.rays.renderOrder=28,this.group.add(this.rays)}_buildWind(){const t=G.INTRO.WIND,e=t.COUNT;this._windDir=new Float32Array(e*3),this._windSpeed=new Float32Array(e);const i=new Float32Array(e*3),s=new Float32Array(e*3),r=G.INTRO.RAYS.COLORS.map(o=>new Mt(o));for(let o=0;o<e;o++){const l=1-Math.random()*2,c=Math.sqrt(Math.max(0,1-l*l)),h=Math.random()*Math.PI*2;this._windDir[o*3]=Math.cos(h)*c,this._windDir[o*3+1]=l,this._windDir[o*3+2]=Math.sin(h)*c,this._windSpeed[o]=.35+Math.random()*.65;const u=r[o%r.length],d=.6+Math.random()*.4;s[o*3]=u.r*d,s[o*3+1]=u.g*d,s[o*3+2]=u.b*d}const a=new Qt;a.setAttribute("position",new pe(i,3)),a.setAttribute("color",new pe(s,3)),this.wind=new un(a,new Ni({size:t.SIZE,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:ve})),this.wind.frustumCulled=!1,this.wind.renderOrder=28,this.group.add(this.wind)}arm(){G.INTRO.ENABLED&&(this._save(),this.armed=!0,this.active=!1,this.t=0,this._boomed=!1,this._ignited=!1,this._applyFrame(0))}restart(){(this.active||this.armed)&&this.finish("reinicio"),this.arm()}get locksInteraction(){return(this.active||this.armed)&&this.t<this.sunTime+G.INTRO.TIMES.FAST}_save(){this._saved||(this._saved={collisions:this.system.collisionsEnabled,showOrbits:this.system.showOrbits,showLabels:this.system.showLabels,starsVisible:this.system.stars.visible,playing:this.app.sim.playing})}_begin(){this.armed=!1,this.active=!0,this.t=0,this._boomed=!1,this._ignited=!1,this.group.visible=!0,this._frames=0,this._lentos=0,this._inicioReal=performance.now(),(this.app._activeCamera||this.app.camera).getWorldPosition(tn),this.system.root.worldToLocal(tn),this.cosmos.layout(tn),this._toUser.copy(tn).normalize(),this.system.setCollisionsEnabled(!1),this.app.sim.play(),this.app.ui.closeMenu(),this.app.ui.hideInfo(),this._pinchFree={left:!1,right:!1},this._pinchHold={left:0,right:0};const e=G.INTRO.TENSION_SOUND,i=this.app.impacts;e.ENABLED&&i&&i.enabled&&this.tensionAudio.start(this.bangTime,e.VOLUME)}_boom(){if(this._boomed||(this._boomed=!0,this.tensionAudio.stop(),!G.INTRO.BOOM))return;const t=this.app.impacts;!t||!t.enabled||(this.system.root.getWorldPosition(tn),t.play(2,.45,.45,tn))}_ignite(){if(this._ignited||(this._ignited=!0,!G.INTRO.BOOM))return;const t=this.app.impacts;!t||!t.enabled||(this.system.root.getWorldPosition(tn),t.play(.8,.12,.12,tn))}update(t){if(this.armed){if(this.app.pendingRecenter){this._applyFrame(0);return}this._begin()}if(this.active){if(G.INTRO.SKIP_ON_PINCH&&this._skipRequested(t)){this.finish("pellizco sostenido");return}this.t+=t,this._frames++,t>1/30&&this._lentos++,this.t>=this.bangTime&&this._boom(),this.cosmosTime>0&&this.t>=this.sunTime&&this._ignite(),this._applyFrame(this.t),this.t>=this.totalTime&&this.finish("completa")}}_skipRequested(t){const e=this.app.hands.states;for(const i of["left","right"]){const s=e[i];if(!s.active||!s.pinching){s.active&&(this._pinchFree[i]=!0),this._pinchHold[i]=0;continue}if(this._pinchFree[i]&&(this._pinchHold[i]+=t,this._pinchHold[i]>=G.INTRO.SKIP_HOLD))return!0}return!1}finish(t="sin motivo"){if(!this.active&&!this.armed)return;const e=this._saved||{},i=this.active?(performance.now()-this._inicioReal)/1e3:0;this.lastEnd={motivo:t,t:this.active?+this.t.toFixed(1):0,total:+this.totalTime.toFixed(1),fps:i>.5?Math.round(this._frames/i):null,lentos:this._frames?Math.round(100*this._lentos/this._frames):0,real:+i.toFixed(1)},console.info("[Apertura] terminó:",this.lastEnd),this.active=!1,this.armed=!1,this.t=this.totalTime,this.group.visible=!1,this.flash.material.opacity=0,this.wave.material.opacity=0,this.seed.material.opacity=0,this.rim.material.opacity=0,this.rays.material.opacity=0,this.wind.material.opacity=0,this.core.visible=!1,this.dome.material.opacity=0,this.cosmos.hide(),this.arcs.hide(),this.tensionAudio.stop(),this.app.dateLabel.sprite.visible=!0,this.system.setGlobalScale(this._finalBodyScale()),this.system.setOrbitScale(this._finalOrbitScale()),this.app.sim.timeFactor=1;for(const s of this.system.bodies)s.orbitLine&&(s.orbitLine.material.opacity=this._baseOrbitOpacity.get(s.id)),s.label.material.opacity=this._baseLabelOpacity.get(s.id);this.system.stars.material.opacity=this._baseStarOpacity,e.starsVisible!==void 0&&this.system.setStarsVisible(e.starsVisible),e.showOrbits!==void 0&&this.system.setOrbitsVisible(e.showOrbits),e.showLabels!==void 0&&this.system.setLabelsVisible(e.showLabels),e.collisions!==void 0&&this.system.setCollisionsEnabled(e.collisions),e.playing===!1&&this.app.sim.pause(),this._saved=null,this.app._syncMenuState(),this.onEnd&&this.onEnd(this.lastEnd)}_finalBodyScale(){return G.VISUAL_SCALE_STEPS[this.app.scaleIndex]}_finalOrbitScale(){return G.ORBIT_SCALE_STEPS[this.app.orbitScaleIndex]}_applyFrame(t){const e=G.INTRO,i=e.TIMES,s=t-this.bangTime,r=t-this.sunTime;this.app.dateLabel.sprite.visible=r>=i.EXPAND,this._applyDome(t,r),this._applySeed(t,s),this._applyBurst(t,s),this.cosmosTime>0?this.cosmos.apply(s):this.cosmos.hide(),this._applySystem(r,e,i)}_applySeed(t,e){const i=G.INTRO.PRE;if(e>=0?this.arcs.hide():this.arcs.apply(t,this._seedRadiusAt(t),t<(i.SEED_IN||0)?0:this._tensionAt(t),this._toUser),e>=0){this.core.visible=!1,this.rim.material.opacity=0;const a=le(e,0,G.INTRO.BANG_GLOW.SPHERE);this.seed.scale.setScalar(i.SEED_RADIUS+(.62-i.SEED_RADIUS)*en(a)),this.seed.material.opacity=Math.pow(1-a,1.6);return}if(t<=i.GLOW){const a=.72+.28*Math.abs(Math.sin(t*9.1)*Math.sin(t*3.7)),o=le(t,i.SEED_IN||0,(i.SEED_IN||0)+1.5);this.seed.scale.setScalar(i.SEED_RADIUS*(.92+.08*a)),this.seed.material.opacity=o*a,this.core.visible=!1,this.rim.material.opacity=0;return}if(t<=i.COLLAPSE){const a=sr(le(t,i.GLOW,i.COLLAPSE)),o=i.SEED_RADIUS+(i.POINT_RADIUS-i.SEED_RADIUS)*a;this.seed.scale.setScalar(o),this.seed.material.opacity=1-a,this.core.visible=!0,this.core.scale.setScalar(o),this.rim.scale.setScalar(o*1.45),this.rim.material.opacity=.95*a;return}if(t<=i.HOLD){const a=le(t,i.COLLAPSE,i.HOLD),o=1+(.06+.16*a)*Math.sin(t*(40+30*a));this.seed.material.opacity=0,this.core.visible=!0,this.core.scale.setScalar(i.POINT_RADIUS*o),this.rim.scale.setScalar(i.POINT_RADIUS*1.45*o),this.rim.material.opacity=.95;return}const s=sr(le(t,i.HOLD,i.TOTAL)),r=i.POINT_RADIUS+(i.SEED_RADIUS-i.POINT_RADIUS)*s;this.seed.material.opacity=0,this.core.visible=!0,this.core.scale.setScalar(r),this.rim.scale.setScalar(r*(1.45+s*.9)),this.rim.material.opacity=.95+.05*s}_seedRadiusAt(t){const e=G.INTRO.PRE;if(t<=e.GLOW)return e.SEED_RADIUS;if(t<=e.COLLAPSE){const s=sr(le(t,e.GLOW,e.COLLAPSE));return e.SEED_RADIUS+(e.POINT_RADIUS-e.SEED_RADIUS)*s}if(t<=e.HOLD)return e.POINT_RADIUS*1.45;const i=sr(le(t,e.HOLD,e.TOTAL));return e.POINT_RADIUS+(e.SEED_RADIUS-e.POINT_RADIUS)*i}_tensionAt(t){const e=G.INTRO.PRE;return t<=e.GLOW?.18+.2*le(t,e.SEED_IN||.3,e.GLOW):t<=e.COLLAPSE?.38+.22*le(t,e.GLOW,e.COLLAPSE):t<=e.HOLD?.6+.4*sr(le(t,e.COLLAPSE,e.HOLD)):1}_applyBurst(t,e){const i=G.INTRO,s=i.PRE,r=e<0?0:le(e,0,i.BANG_GLOW.FLASH);this.flash.scale.setScalar(i.FLASH_RADIUS*(.05+en(r)*.95)),this.flash.material.opacity=e<0?0:r<.25?r/.25:Math.pow(1-(r-.25)/.75,2);const a=e<0?0:le(e,0,i.TIMES.EXPAND*.85);this.wave.scale.setScalar(Math.max(.001,i.SHOCKWAVE_RADIUS*en(a))),this.wave.material.opacity=e<0?0:.3*Math.pow(1-a,2.2);const o=i.RAYS;if(t<s.HOLD)this.rays.material.opacity=0,this.rays.scale.setScalar(.001);else if(e<0){const c=le(t,s.HOLD,s.TOTAL);this.rays.scale.setScalar(o.LENGTH*.17*c),this.rays.material.opacity=.55*c}else{const c=le(e,0,o.DURATION);this.rays.scale.setScalar(o.LENGTH*(.17+.83*en(c))),this.rays.material.opacity=Math.pow(1-c,2.6)}const l=i.WIND;if(e<0||e>l.DURATION)this.wind.material.opacity=0;else{const c=le(e,0,l.DURATION),h=l.RADIUS*en(c),u=this.wind.geometry.attributes.position,d=u.array;for(let p=0;p<l.COUNT;p++){const g=this._windSpeed[p]*h;d[p*3]=this._windDir[p*3]*g,d[p*3+1]=this._windDir[p*3+1]*g,d[p*3+2]=this._windDir[p*3+2]*g}u.needsUpdate=!0,this.wind.material.opacity=Math.min(1,c*12)*Math.pow(1-c,1.4)}}_applyDome(t,e){const i=G.INTRO.DOME;if(!i.ENABLED){this.dome.material.opacity=0;return}const s=G.INTRO.TIMES,r=le(t,0,.6),a=e<0?0:gs(le(e,s.EXPAND,s.LABELS+1.5));this.dome.material.opacity=i.OPACITY*r*(1-a)}_applySystem(t,e,i){const s=t<0?0:en(le(t,i.FLASH*.5,i.EXPAND*.78)),r=this._finalBodyScale();this.system.setGlobalScale(e.START_BODY_SCALE+(r-e.START_BODY_SCALE)*s);const a=t<0?0:en(le(t,i.FLASH,i.EXPAND)),o=this._finalOrbitScale();this.system.setOrbitScale(e.START_ORBIT_SCALE+(o-e.START_ORBIT_SCALE)*a),this.app.sim.timeFactor=this._timeFactorAt(t),this.system.setStarsVisible(!0),this.system.stars.material.opacity=t<0?0:this._baseStarOpacity*gs(le(t,i.FLASH,i.LABELS));const l=t<0?0:gs(le(t,i.EXPAND*.9,i.LABELS));this.system.setOrbitsVisible(!0);for(const u of this.system.bodies)u.orbitLine&&(u.orbitLine.material.opacity=this._baseOrbitOpacity.get(u.id)*l);const c=this._revealOrder.length,h=t<0?0:le(t,i.EXPAND,i.LABELS);this.system.setLabelsVisible(!0);for(let u=0;u<c;u++){const d=this._revealOrder[u],p=u/c*.75,g=le(h,p,p+.25);d.label.material.opacity=this._baseLabelOpacity.get(d.id)*gs(g)}}_timeFactorAt(t){if(t<0)return 1;const e=G.INTRO.TIMES,i=G.INTRO.PEAK_TIME_FACTOR;return t<=e.EXPAND?1+7*en(le(t,e.FLASH,e.EXPAND)):t<=e.PEAK_IN?8+(i-8)*gs(le(t,e.EXPAND,e.PEAK_IN)):t<=e.PEAK_OUT?i:t<=e.FAST?1+(i-1)*(1-gs(le(t,e.PEAK_OUT,e.FAST))):1}dispose(){this.flash.material.map.dispose(),this.cosmos.dispose(),this.arcs.dispose(),this.tensionAudio.stop();for(const t of[this.dome,this.seed,this.core,this.rim,this.wave,this.rays,this.wind])t.geometry.dispose(),t.material.dispose();this.flash.material.dispose(),this.system.root.remove(this.group)}}const tu={required:["local-floor"],optional:["hand-tracking","dom-overlay","anchors","layers"]};class cv{constructor(){this.caps={secureContext:!1,webxr:!1,ar:!1,vr:!1},this.session=null,this.mode=null,this.enabledFeatures=[],this.blendMode=null,this.handTrackingRequested=!1,this.onSessionStart=null,this.onSessionEnd=null,this.onWarning=null}async detectCapabilities(){if(this.caps.secureContext=!!window.isSecureContext,this.caps.webxr=!!navigator.xr,this.caps.webxr){try{this.caps.ar=await navigator.xr.isSessionSupported("immersive-ar")}catch{this.caps.ar=!1}try{this.caps.vr=await navigator.xr.isSessionSupported("immersive-vr")}catch{this.caps.vr=!1}}return this.caps}explainUnavailability(){return this.caps.secureContext?this.caps.webxr?!this.caps.ar&&!this.caps.vr?"El navegador tiene WebXR pero no soporta ninguna sesión inmersiva. Comprobá que estés dentro del visor y que el navegador esté actualizado.":this.caps.ar?"":'Este dispositivo no soporta "immersive-ar" (passthrough). Podés entrar en modo VR: la experiencia es la misma, pero sobre un fondo espacial en lugar de tu habitación real.':"Este navegador no implementa la API WebXR. Usá el navegador del Meta Quest 3 (Meta Horizon Browser) o Chrome de escritorio con la extensión WebXR API Emulator.":"Esta página no está en un contexto seguro. WebXR exige HTTPS (o localhost). Serví el proyecto por HTTPS y volvé a abrirlo."}async requestSession(t,e){const i=tu.optional.slice(),s={requiredFeatures:tu.required.slice(),optionalFeatures:i};e&&(s.domOverlay={root:e}),this.handTrackingRequested=i.includes("hand-tracking");let r;try{r=await navigator.xr.requestSession(t,s)}catch(a){console.warn("[XR] Falló la petición completa, reintentando mínima:",a);try{r=await navigator.xr.requestSession(t,{requiredFeatures:["local-floor"],optionalFeatures:["hand-tracking"]})}catch(o){throw new Error(`No se pudo iniciar la sesión ${t}: ${o.message||o}`)}}return this.session=r,this.mode=t,this.enabledFeatures=Array.from(r.enabledFeatures||[]),this.blendMode=r.environmentBlendMode||null,r.addEventListener("end",()=>{this.session=null,this.mode=null,this.onSessionEnd&&this.onSessionEnd()}),r.enabledFeatures&&!this.enabledFeatures.includes("hand-tracking")&&this._warn('El hand tracking no está habilitado en esta sesión. Activá "Manos y mandos" en los ajustes del Quest (Movimiento > Manos). Mientras tanto podés interactuar con los mandos.'),t==="immersive-ar"&&this.blendMode==="opaque"&&this._warn('La sesión no está mezclando con el entorno real (blend mode "opaque"): se verá como VR. Comprobá que el passthrough esté permitido para el navegador.'),this.onSessionStart&&this.onSessionStart(r,t),r}async end(){if(this.session)try{await this.session.end()}catch{}}_warn(t){console.warn("[XR]",t),this.onWarning&&this.onWarning(t)}}const hv=[{file:"logos/entre-rios.png",widthM:.9}],eu=.14,uv=.012;class dv{constructor(){this.group=new Jt,this.group.name="floor-logos",this.group.visible=!1,this.items=[],this._loaded=0;const t=new Hs,e="./";hv.forEach((i,s)=>{t.load(e+i.file,r=>this._onLoaded(r,i,s),void 0,()=>console.warn(`[FloorLogos] No se encontró "${i.file}". Colocá el archivo en public/logos/ para que aparezca en el suelo.`))})}_onLoaded(t,e,i){const s=t.image,r=s&&s.height?s.width/s.height:1,a=e.widthM/r,o=this._removeWhiteBackground(s)||t;o.colorSpace=jt,o.anisotropy=4;const l=new de({map:o,transparent:!0,opacity:1,depthWrite:!1,side:Te,toneMapped:!1}),c=new Bt(new Vn(e.widthM,a),l);c.rotation.x=-Math.PI/2,c.renderOrder=-2,c.userData.logoIndex=i,this.group.add(c),this.items.push({mesh:c,widthM:e.widthM,aspect:r}),this.group.visible=!0,this._layout()}_removeWhiteBackground(t){if(!t||!t.width)return null;try{const e=document.createElement("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(t,0,0);const s=i.getImageData(0,0,e.width,e.height),r=s.data;if([0,(e.width-1)*4,(e.height-1)*e.width*4,((e.height-1)*e.width+e.width-1)*4].every(o=>r[o+3]<16))return new ke(e);for(let o=0;o<r.length;o+=4){const l=Math.min(r[o],r[o+1],r[o+2])/255,c=Math.min(1,Math.max(0,(l-.82)/(1-.82-.01))),h=c*c*(3-2*c);r[o+3]=Math.round(r[o+3]*(1-h))}return i.putImageData(s,0,0),new ke(e)}catch(e){return console.warn("[FloorLogos] No se pudo recortar el fondo del logo:",e),null}}_layout(){let e=-(this.items.reduce((i,s)=>i+s.widthM,0)+eu*Math.max(0,this.items.length-1))/2;for(const i of this.items)i.mesh.position.set(e+i.widthM/2,uv,0),e+=i.widthM+eu}placeInFrontOf(t,e,i=1.15){this.group.position.set(t.x+e.x*i,0,t.z+e.z*i),this.group.rotation.y=Math.atan2(e.x,e.z)+Math.PI}setVisible(t){this.group.visible=t&&this.items.length>0}dispose(){for(const t of this.items)t.mesh.geometry.dispose(),t.mesh.material.map&&t.mesh.material.map.dispose(),t.mesh.material.dispose()}}const iu=1.6,fv=.4,pv=.3,mv=1;class gv{constructor(t,e=.35){const i="./";this.url=i+t,this.targetVolume=e,this.enabled=!0,this.status="cargando",this.onStatus=null,this.ctx=null,this.buffer=null,this.source=null,this.gain=null,this._wantPlay=!1,this._retry=0,this._unlock=()=>this._kick(),window.addEventListener("pointerdown",this._unlock),window.addEventListener("keydown",this._unlock),this._load()}get playing(){return!!(this.source&&this.ctx&&this.ctx.state==="running")}async _load(){const t=Oa();if(!t){this._setStatus("sin Web Audio");return}this.ctx=t,this.gain=t.createGain(),this.gain.gain.value=0,this.gain.connect(t.destination),t.addEventListener("statechange",()=>this._refresh());try{const e=await fetch(this.url);if(!e.ok)throw new Error(`HTTP ${e.status}`);const i=await e.arrayBuffer();this._setStatus("decodificando"),this.buffer=await t.decodeAudioData(i)}catch(e){console.warn(`[AmbientAudio] No se pudo cargar "${this.url}":`,e),this._setStatus(`error: ${e&&e.message?e.message:e}`);return}this._refresh(),this._kick()}_setStatus(t){this.status!==t&&(this.status=t,this.onStatus&&this.onStatus(t))}start(){this._wantPlay=!0,this._kick()}_kick(){!this.ctx||!this.enabled||!this._wantPlay||(this.ctx.state!=="running"&&rd().then(()=>this._refresh()),this._refresh())}_refresh(){const t=this.ctx;if(!(!t||!this.buffer)){if(!this.enabled){this._setStatus("silenciada");return}if(t.state!=="running"){this._setStatus("esperando un toque");return}if(this._wantPlay){if(!this.source){const e=t.createBufferSource();e.buffer=this.buffer,e.loop=!0,e.connect(this.gain),e.start(),this.source=e,this._rampTo(this.targetVolume,iu)}this._setStatus("sonando")}}}_rampTo(t,e){if(!this.gain)return;const i=this.gain.gain,s=this.ctx.currentTime;i.cancelScheduledValues(s),i.setValueAtTime(i.value,s),i.linearRampToValueAtTime(t,s+e)}stop(){this._wantPlay=!1,this._rampTo(0,fv),this._setStatus("silenciada")}setEnabled(t){this.enabled=t,t?(this._wantPlay=!0,this.source&&this._rampTo(this.targetVolume,iu),this._kick()):this.stop()}setVolume(t){this.targetVolume=Math.max(0,Math.min(1,t)),this.source&&this.enabled&&this._rampTo(this.targetVolume,pv)}update(t){!this.ctx||!this.buffer||!this.enabled||!this._wantPlay||this.playing||(this._retry-=t,this._retry<=0&&(this._retry=mv,this._kick()))}dispose(){window.removeEventListener("pointerdown",this._unlock),window.removeEventListener("keydown",this._unlock),this.source&&(this.source.stop(),this.source.disconnect()),this.gain&&this.gain.disconnect(),this.buffer=null}}const Rn=new T,Do=new Be,_v=new T,Cn=new T,Pn=new T,xv=.023;class vv{constructor(){this.enabled=!0,this.ctx=null,this.voices=0,this.played=0,this._unlock=()=>this.unlock(),window.addEventListener("pointerdown",this._unlock),window.addEventListener("keydown",this._unlock)}unlock(){if(!this.ctx){if(this.ctx=Oa(),!this.ctx)return;this.comp=this.ctx.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.ratio.value=6,this.master=this.ctx.createGain(),this.master.gain.value=G.IMPACT_AUDIO.VOLUME,this.master.connect(this.comp),this.comp.connect(this.ctx.destination);const t=Math.floor(this.ctx.sampleRate*.5);this.noise=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const e=this.noise.getChannelData(0);for(let i=0;i<t;i++)e[i]=Math.random()*2-1}rd()}setEnabled(t){this.enabled=t}updateListener(t){if(!this.ctx||this.ctx.state!=="running")return;t.matrixWorld.decompose(Rn,Do,_v),Cn.set(0,0,-1).applyQuaternion(Do),Pn.set(0,1,0).applyQuaternion(Do);const e=this.ctx.listener;e.positionX?(e.positionX.value=Rn.x,e.positionY.value=Rn.y,e.positionZ.value=Rn.z,e.forwardX.value=Cn.x,e.forwardY.value=Cn.y,e.forwardZ.value=Cn.z,e.upX.value=Pn.x,e.upY.value=Pn.y,e.upZ.value=Pn.z):(e.setPosition(Rn.x,Rn.y,Rn.z),e.setOrientation(Cn.x,Cn.y,Cn.z,Pn.x,Pn.y,Pn.z))}play(t,e,i,s){const r=this.ctx;if(!this.enabled||!r||r.state!=="running"||this.voices>=G.IMPACT_AUDIO.MAX_VOICES)return;const a=Mo(.1+t/1.4,.1,1),o=Math.sqrt(e*i),l=Mo(150*Math.pow(xv/o,.6),55,1100),c=Mo(.14+o*7,.14,.9),h=r.currentTime+.005,u=r.createPanner();u.panningModel="HRTF",u.distanceModel="inverse",u.refDistance=.4,u.rolloffFactor=1,u.positionX?(u.positionX.value=s.x,u.positionY.value=s.y,u.positionZ.value=s.z):u.setPosition(s.x,s.y,s.z),u.connect(this.master);const d=(P,A,R)=>{P.gain.setValueAtTime(1e-4,h),P.gain.exponentialRampToValueAtTime(Math.max(2e-4,A),h+.004),P.gain.exponentialRampToValueAtTime(1e-4,h+R)},p=r.createOscillator();p.type="sine",p.frequency.setValueAtTime(l*1.9,h),p.frequency.exponentialRampToValueAtTime(l,h+.05);const g=r.createGain();d(g,a,c),p.connect(g).connect(u);const _=r.createOscillator();_.type="triangle",_.frequency.setValueAtTime(l*2.76,h);const m=r.createGain();d(m,a*.22,c*.35),_.connect(m).connect(u);const f=r.createBufferSource();f.buffer=this.noise;const v=r.createBiquadFilter();v.type="bandpass",v.frequency.value=Math.min(6e3,l*3),v.Q.value=.9;const M=r.createGain();d(M,a*.65,.06),f.connect(v).connect(M).connect(u);const x=h+c+.05;p.start(h),_.start(h),f.start(h),p.stop(x),_.stop(x),f.stop(x),this.voices++,this.played++,p.onended=()=>{this.voices--,u.disconnect()}}dispose(){window.removeEventListener("pointerdown",this._unlock),window.removeEventListener("keydown",this._unlock)}}const Sv=Date.UTC(2e3,0,1,12,0,0),Mv=864e5,yv=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],_s=720,xs=104,Ev=50;function bv(n){return new Date(Sv+n*Mv)}function Tv(n){const t=bv(n);return`${t.getUTCDate()} ${yv[t.getUTCMonth()]} ${t.getUTCFullYear()}`}class Av{constructor({height:t=.034}={}){this.canvas=document.createElement("canvas"),this.canvas.width=_s,this.canvas.height=xs,this.ctx=this.canvas.getContext("2d"),this.texture=new ke(this.canvas),this.texture.colorSpace=jt,this.texture.minFilter=Ye,this.texture.generateMipmaps=!1,this.sprite=new zi(new Si({map:this.texture,transparent:!0,depthWrite:!1,depthTest:!1})),this.sprite.renderOrder=21,this.sprite.scale.set(t*_s/xs,t,1),this.sprite.name="sim-date",this.text="",this._wait=0}update(t,e,i,s){if(this._wait-=t,this._wait>0)return;this._wait=.1;const r=Number.isInteger(i)?String(i):String(i).replace(".",","),a=`${Tv(e)}  ·  ${s?`${r}x`:"en pausa"}`;a!==this.text&&(this.text=a,this._draw(s))}_draw(t){const e=this.ctx;e.clearRect(0,0,_s,xs),e.font=`600 ${Ev}px system-ui, "Segoe UI", Roboto, sans-serif`;const i=Math.min(_s-4,e.measureText(this.text).width+56),s=(_s-i)/2;e.fillStyle="rgba(8, 12, 24, 0.70)",Oi(e,s,2,i,xs-4,26),e.fill(),e.strokeStyle=t?"rgba(255, 200, 110, 0.55)":"rgba(255, 140, 110, 0.75)",e.lineWidth=3,Oi(e,s+1.5,3.5,i-3,xs-7,25),e.stroke(),e.fillStyle="#ffe9c2",e.textAlign="center",e.textBaseline="middle",e.fillText(this.text,_s/2,xs/2+2),this.texture.needsUpdate=!0}dispose(){this.texture.dispose(),this.sprite.material.dispose()}}const Uo=16777215,wv=16436245,Rv=6809849,Cv=16739179,Pv=.007,nu=.035,No=["left","right"],su=new T;class Iv{constructor(t){this.visible=!0;const e=new Mr(.8,1,48),i=new Yl(1,16);this._hands={};for(const s of No){const r=new Jt;r.name=`pinch-ring:${s}`,r.visible=!1;const a=new de({color:Uo,transparent:!0,opacity:.6,depthTest:!1,depthWrite:!1,side:Te,toneMapped:!1}),o=new Bt(e,a),l=new Bt(i,a);l.scale.setScalar(.0022),o.renderOrder=l.renderOrder=40,r.add(o,l),t.add(r),this._hands[s]={group:r,ring:o,mat:a,label:null,labelKey:""}}this._labels=new Map,this._geos=[e,i]}_label(t,e,i){const s=`${t}|${e}|${i}`;let r=this._labels.get(s);return r||(r=ec(e,{height:.013,color:i}),r.renderOrder=41,this._labels.set(s,r)),r}update(t,e,i){i.getWorldPosition(su);for(const s of No){const r=this._hands[s],a=t.states[s];if(!this.visible||!a.active){r.group.visible=!1;continue}r.group.visible=!0,r.group.position.copy(a.pinchPoint),r.group.lookAt(su);const o=Number.isFinite(a.pinchDistance)?a.pinchDistance*.5:nu,l=Math.min(nu,Math.max(Pv,o));r.ring.scale.setScalar(l);const c=e.grabbedBy[s],h=e.hoverTarget[s],u=e.pinchMiss[s]>0;let d=Uo,p="",g="#ffffff";c?(d=Rv,p=c.data.name,g="#a5f3fc"):u?(d=Cv,p="sin contacto",g="#ffb4b4"):h&&(d=wv,p=h.data.name,g="#fde68a"),r.mat.color.setHex(d),r.mat.opacity=d===Uo?.6:.95;const _=p?`${p}|${g}`:"";_!==r.labelKey&&(r.label&&r.group.remove(r.label),r.label=p?this._label(s,p,g):null,r.label&&r.group.add(r.label),r.labelKey=_),r.label&&r.label.position.set(0,l+.013,0)}}setVisible(t){this.visible=t}dispose(){for(const t of this._geos)t.dispose();for(const t of No)this._hands[t].mat.dispose();for(const t of this._labels.values())t.material.map.dispose(),t.material.dispose()}}const Oo="audio/narracion/";class Lv{constructor(){this.el=new Audio,this.el.preload="auto",this.volume=1,this.current=null,this._unlocked=!1}unlock(){if(this._unlocked)return;this._unlocked=!0,this.el.src=Oo+"ss_a1.mp3",this.el.volume=0;const t=this.el.play();t&&t.then&&t.then(()=>{this.el.pause(),this.el.currentTime=0,this.el.volume=this.volume}).catch(()=>{})}preload(t){for(const e of t){const i=new Audio;i.preload="auto",i.src=Oo+e+".mp3"}}play(t){this.current=t,this.el.src=Oo+t+".mp3",this.el.volume=this.volume;const e=this.el.play();e&&e.catch&&e.catch(i=>console.warn("[Narración] no se pudo reproducir",t,i))}stop(){this.current=null,this.el.pause()}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.el.volume=this.volume}get speaking(){return!!this.current&&!this.el.paused&&!this.el.ended}}const Dv=10,Uv=[{id:"M14",texto:"Encontrá nuestro planeta",pista:"Es el tercero desde el Sol",ok:["tierra"],exito:n=>`¡Sí! Esta es la Tierra, a ${ru(n)} del Sol.`},{id:"M15",texto:"Encontrá el planeta rojo",pista:"Es el cuarto desde el Sol",ok:["marte"],exito:n=>`¡Sí! ${n.name} es rojo por el óxido de hierro de su suelo.`},{id:"M03",texto:"Encontrá el planeta más grande",pista:"Es un gigante gaseoso con una gran mancha roja",ok:["jupiter"],exito:n=>`¡Sí! ${n.name} es el planeta más grande: su radio es de ${Fo(n.radiusKm)}.`},{id:"M02",texto:"Encontrá el planeta más chico",pista:"Es el más cercano al Sol",ok:["mercurio"],exito:n=>`¡Sí! ${n.name} es el planeta más chico: su radio es de ${Fo(n.radiusKm)}.`},{id:"M18",texto:"Encontrá el planeta con más lunas",pista:"Tiene anillos muy brillantes",ok:["saturno"],exito:n=>`¡Sí! ${n.name} es el planeta con más lunas confirmadas.`},{id:"M04",texto:"Encontrá un planeta que gira al revés",pista:"Hay dos: uno es vecino de la Tierra",ok:["venus","urano"],exito:n=>`¡Sí! ${n.name} gira al revés que la mayoría de los planetas.`},{id:"M05",texto:"Encontrá el planeta enano",pista:"Es el más lejano y el más chico de todos",ok:["pluton"],exito:n=>`¡Sí! ${n.name} es un planeta enano: su radio es de ${Fo(n.radiusKm)}.`},{id:"M10",texto:"Encontrá el planeta más lejano del Sol",pista:"Es un gigante helado azul",ok:["neptuno"],exito:n=>`¡Sí! ${n.name} está a ${ru(n)} del Sol.`},{id:"M21",texto:"Encontrá un gigante gaseoso",pista:"Son los dos más grandes",ok:["jupiter","saturno"],exito:n=>`¡Sí! ${n.name} es un gigante gaseoso: casi todo hidrógeno y helio.`},{id:"M13",texto:"Encontrá el planeta que gira más lento",pista:"Es vecino de la Tierra y gira al revés",ok:["venus"],exito:n=>`¡Sí! En ${n.name} un día dura ${Nv(n)}.`}];function gr(n,t=0){return n.toLocaleString("es-AR",{minimumFractionDigits:t,maximumFractionDigits:t})}function Fo(n){return`${gr(n)} km`}function ru(n){const t=n.distanceKm||(n.orbit?n.orbit.a*1496e5:0);return t>=1e9?`${gr(t/1e9,1)} mil millones de km`:`${gr(t/1e6,1)} millones de km`}function Nv(n){const t=Math.abs(n.rotationHours);return t>48?`${gr(t/24)} días terrestres`:`${gr(t,1)} horas`}class Ov{constructor(t){this.panel=new Fv,t.add(this.panel.mesh),this.active=!1,this.list=[],this.index=0,this.state="pregunta",this.message="",this._wait=0,this._audio=null}setAudioContext(t){this._audio=t}start(){const t=Uv.slice();for(let e=t.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[t[e],t[i]]=[t[i],t[e]]}this.list=t.slice(0,Dv),this.index=0,this.state="pregunta",this.message="",this.active=!0,this._draw(),this.panel.show()}stop(){this.active=!1,this.panel.hide()}showEnd(){this.active=!1,this.state="cierre",this._endFor=25,this.panel.draw({header:"Fin de la experiencia",text:"¡Gracias por viajar con nosotros!",message:"Podés seguir explorando el Sistema Solar.",tone:"ok"}),this.panel.show()}hideEnd(){this.state==="cierre"&&(this.state="",this.panel.hide())}get progressText(){return this.active?this.state==="fin"?"misiones completas":`misión ${this.index+1} de ${this.list.length}`:""}onGrab(t){if(!this.active||!t||this.state==="fin"||this.state==="exito")return;const e=this.list[this.index];e.ok.includes(t.id)?(this.state="exito",this.message=e.exito(t.data),this._wait=4.5,this._chime(!0)):(this.state="pista",this.message=`Ese es ${t.data.name}. Pista: ${e.pista}.`,this._chime(!1)),this._draw()}update(t,e,i){this.panel.updateFade(t),this.panel.mesh.visible&&(i&&(this.panel.mesh.position.copy(i),this.panel.faceCameraYaw(e)),this.state==="cierre"&&(this._endFor-=t,this._endFor<=0&&this.hideEnd()),this.state==="exito"&&(this._wait-=t,this._wait<=0&&(this.index++,this.index>=this.list.length?(this.state="fin",this.message=`¡Completaste las ${this.list.length} misiones! Podés seguir explorando.`,this._chime(!0)):(this.state="pregunta",this.message=""),this._draw())))}_draw(){const t=this.list[Math.min(this.index,this.list.length-1)];this.panel.draw({header:this.state==="fin"?"Misiones":`Misión ${this.index+1} de ${this.list.length}`,text:this.state==="fin"?"¡Lo lograron!":t?t.texto:"",message:this.message,tone:this.state==="exito"||this.state==="fin"?"ok":this.state==="pista"?"hint":""})}_chime(t){const e=this._audio;if(!e)return;const i=e.currentTime;(t?[660,880,1320]:[330,262]).forEach((r,a)=>{const o=e.createOscillator(),l=e.createGain();o.type="sine",o.frequency.value=r;const c=i+a*.11;l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(.18,c+.02),l.gain.exponentialRampToValueAtTime(.001,c+.35),o.connect(l).connect(e.destination),o.start(c),o.stop(c+.4)})}}const rr=1024,au=360;class Fv extends br{constructor(){super({widthM:.48,heightM:.48*au/rr,pxW:rr,pxH:au}),this.hitRects=[]}draw({header:t,text:e,message:i,tone:s}){const r=this.ctx;if(this._clear(),this._background(30),r.save(),r.textAlign="left",r.textBaseline="middle",r.fillStyle="rgba(160, 200, 255, 0.95)",r.font='600 30px system-ui, "Segoe UI", Roboto, sans-serif',r.fillText(t,36,46),r.fillStyle="#ffffff",r.font='700 46px system-ui, "Segoe UI", Roboto, sans-serif',ou(r,e,36,118,rr-72,54,2),i){const a=s==="ok"?"rgba(40, 140, 80, 0.92)":s==="hint"?"rgba(150, 105, 20, 0.92)":"rgba(40, 60, 100, 0.9)";r.fillStyle=a,Oi(r,24,218,rr-48,120,18),r.fill(),r.fillStyle="#ffffff",r.font='600 32px system-ui, "Segoe UI", Roboto, sans-serif',ou(r,i,44,254,rr-88,40,2)}else r.fillStyle="rgba(190, 210, 240, 0.8)",r.font='500 28px system-ui, "Segoe UI", Roboto, sans-serif',r.fillText("Agarrá el cuerpo con la pinza (índice + pulgar)",36,280);r.restore(),this._commit()}}function ou(n,t,e,i,s,r,a){const o=String(t||"").split(" ");let l="",c=0;for(let h=0;h<o.length;h++){const u=l?l+" "+o[h]:o[h];if(n.measureText(u).width>s&&l){if(n.fillText(c===a-1?l+"…":l,e,i+c*r),c++,c>=a)return;l=o[h]}else l=u}l&&n.fillText(l,e,i+c*r)}const ad=17,we=4,lu=11,vs=28,Un=28,ys=11.5,ba=8,pa=6371,In=.5,Bv=1,cu=2.5,zv=3,hu=3,uu=1.5,du=2,Hv=ad+Un+ys+ba,fu=-31.7221496,kv=-60.5244739,Vv=[["argentina",-75,-56,-52,-21],["z01",-68.14382,-38.20323,-52.90513,-25.24107],["z02",-65.56341,-36.00831,-55.48554,-27.43599],["z03",-63.8569,-34.55673,-57.19205,-28.88757],["z04",-62.72832,-33.59676,-58.32063,-29.84754],["z05",-61.98195,-32.96189,-59.067,-30.48241],["z06",-61.48835,-32.54203,-59.56059,-30.90227],["z07",-61.16192,-32.26437,-59.88703,-31.17993],["z08",-60.94604,-32.08074,-60.10291,-31.36356],["z09",-60.80327,-31.9593,-60.24568,-31.485],["z10",-60.70885,-31.87898,-60.3401,-31.56532],["z11",-60.64641,-31.82587,-60.40254,-31.61843],["z12",-60.60511,-31.79074,-60.44383,-31.65356],["z13",-60.5778,-31.76751,-60.47114,-31.67679],["z14",-60.55974,-31.75215,-60.48921,-31.69215]],gi=(n,t,e)=>e<=t?n>=e?1:0:Math.min(1,Math.max(0,(n-t)/(e-t))),Ss=n=>n*n*(3-2*n),Gv=n=>n*n*(2-n),Wv=(n,t)=>(n*n*n-2*n*n+n)*t+(-2*n*n*n+3*n*n);function pu(n,t){const e=n*Math.PI/180,i=t*Math.PI/180;return{up:new T(Math.cos(e)*Math.cos(i),Math.sin(e),-Math.cos(e)*Math.sin(i)),north:new T(-Math.sin(e)*Math.cos(i),Math.cos(e),Math.sin(e)*Math.sin(i)),east:new T(-Math.sin(i),0,-Math.cos(i))}}const Bo=new T,ar=new Be,mu=new Be,gu=new T(0,1,0);class Xv{constructor(t){this.app=t,this.group=new Jt,this.group.name="Viaje a casa",this.group.visible=!1,t.scene.add(this.group),this.active=!1,this.t=0,this._loaded=!1;const e=pu(fu,kv);this._up0=e.up,this._east0=e.east,this._south0=e.north.clone().negate();const i=new ne().makeBasis(this._east0,this._up0,this._south0);this._toLocal=new Be().setFromRotationMatrix(i).invert(),this.earth=new Jt,this.group.add(this.earth),this.globe=new Jt,this.globe.position.set(0,-1,0),this.earth.add(this.globe),this.globeMat=new de({color:16777215}),this.globe.add(new Bt(new Ue(1,96,48),this.globeMat)),this.cloudMat=new de({color:16777215,transparent:!0,depthWrite:!1,opacity:.9}),this.clouds=new Bt(new Ue(1.006,64,32),this.cloudMat),this.globe.add(this.clouds),this.layers=Vv.map(([a,o,l,c,h],u)=>{const d=new de({color:16777215,vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,side:Te,opacity:0}),p=new Bt(this._patch(o,l,c,h,u>0),d);p.renderOrder=10+u,p.frustumCulled=!1,p.visible=!1,this.earth.add(p);const g=.5*Math.min((c-o)*Math.cos(fu*Math.PI/180),h-l)*(Math.PI/180)*pa;return{id:a,mesh:p,mat:d,halfKm:g,fadeStart:0}}),this.here=new Jt,this.group.add(this.here);const s=new Mr(.96,1,64);s.rotateX(-Math.PI/2),this.ringMat=new de({color:10542335,transparent:!0,depthTest:!1,blending:ve,side:Te}),this.ring=new Bt(s,this.ringMat),this.ring.renderOrder=40,this.here.add(this.ring);const r=new Qt().setFromPoints([new T(0,0,0),new T(0,1,0)]);this.lineMat=new Hi({color:10542335,transparent:!0,depthTest:!1}),this.line=new ql(r,this.lineMat),this.line.renderOrder=40,this.here.add(this.line),this.label=this._labelSprite("Estás acá","Paraná, Entre Ríos"),this.label.position.set(0,du,0),this.here.add(this.label)}preload(){if(this._loaded)return;this._loaded=!0;const t=new Hs,e=i=>{const s=t.load(i);return s.colorSpace=jt,s};this.globeMat.map=e("textures/earth.jpg"),this.globeMat.needsUpdate=!0,this.cloudMat.alphaMap=t.load("textures/clouds.jpg"),this.cloudMat.needsUpdate=!0;for(const i of this.layers)i.mat.map=e(`viaje/${i.id}.jpg`),i.mat.needsUpdate=!0}begin(t){this.preload();const e=this.app.system;this.earthBody=e.bodies.find(s=>s.id==="tierra"),this._pos0=e.root.position.clone(),this._scale0=e.root.scale.x,this.group.position.set(this._pos0.x,0,this._pos0.z),this.group.rotation.set(0,Math.atan2(-t.x,-t.z),0),this.group.updateMatrixWorld(!0),this.earthBody.mesh.getWorldScale(Bo),this._r0=Math.max(1e-4,this.earthBody.baseRadius*Bo.x),this._logGrowth=Math.log(pa*Bv/In);const i=Math.log(In/this._r0)/we;this._m0=Math.max(0,Math.min(2.5,i*(vs-we)/this._logGrowth));for(const s of this.layers)s.fadeStart=Math.max(lu,this._timeAt(zv/s.halfKm*pa));this.app.sim.pause(),this._fromTurn=null,this.active=!0,this.t=0,this.done=!1}end(){this.active&&(this.active=!1,this.group.visible=!1,this._restoreSystem(),this.app.sim.play())}update(t){if(!this.active)return;this.t+=t;const e=this.t-ad;if(e>=Un+ys+ba){this.done=!0;return}e<0||this._apply(e)}_radiusAt(t){if(t<we)return 0;const e=Math.min(1,(t-we)/(vs-we));return In*Math.exp(this._logGrowth*Wv(e,this._m0))}_timeAt(t){let e=we,i=vs;if(this._radiusAt(i)<=t)return i;for(let s=0;s<50;s++){const r=.5*(e+i);this._radiusAt(r)<t?e=r:i=r}return i}_apply(t){const e=this.app.system;if(this.group.visible=t>=we,t<we){const u=Gv(gi(t,0,we)),d=Ss(gi(t,0,we*.45)),p=Math.exp(Math.log(In/this._r0)*u),g=this.earthBody.root.position.clone().multiplyScalar(this._scale0*p),_=this.group.localToWorld(Bo.set(0,In,0)).clone();e.root.scale.setScalar(this._scale0*p),e.root.position.copy(this._pos0).add(g).lerp(_,d).sub(g),e.root.visible=!0,e.setOrbitsVisible(!1),e.setLabelsVisible(!1),this.app.dateLabel&&(this.app.dateLabel.sprite.visible=!1),e.stars.visible=d<.5;const m=1-Ss(gi(t,we-1.6,we));for(const f of e.bodies)f!==this.earthBody&&f.root.parent===e.root&&f.root.scale.setScalar(Math.max(.001,m));this.earthBody.mesh.getWorldQuaternion(ar),this.group.getWorldQuaternion(mu),this._fromTurn=mu.invert().multiply(ar).clone();return}e.root.visible&&(this._restoreSystem(),e.root.visible=!1);const i=this._fromTurn||new Be,s=Ss(gi(t,we,lu));ar.setFromAxisAngle(gu,-Math.PI).multiply(i),ar.slerp(this._toLocal,s),this.globe.quaternion.setFromAxisAngle(gu,Math.PI*(1-s)).multiply(ar),this.clouds.rotation.y=-t*.04;const r=this._radiusAt(t),a=2*In-(2*In+uu)*Ss(gi(t,we,we+cu));this.earth.position.set(0,a,0),this.earth.scale.setScalar(Math.max(r,1e-4));let o=0;for(let u=0;u<this.layers.length;u++){const d=this.layers[u];t>=d.fadeStart+hu&&d.halfKm/pa*r>45&&(o=u)}let l=0;const c=1-Ss(gi(t,Un+ys,Un+ys+ba));this.layers.forEach((u,d)=>{const p=Ss(gi(t,u.fadeStart,u.fadeStart+hu))*c;u.mesh.visible=p>0&&d>=o,u.mat.opacity=p,d===0&&(l=o>0?1:p)}),this.globe.visible=l<1&&t<Un,this.cloudMat.opacity=.9*(1-gi(t,we+1,we+cu+2));const h=gi(t,vs,vs+1)*(1-gi(t,Un+ys+2,Un+ys+ba));if(this.here.visible=h>0,h>0){const u=(t-vs)%2/2;this.ring.position.set(0,a+.01,0),this.ring.scale.setScalar((.25+.35*u)*(1+.3*uu)),this.line.position.set(0,a,0),this.line.scale.set(1,du-.15-a,1),this.ringMat.opacity=h*(1-u),this.lineMat.opacity=.6*h,this.label.material.opacity=h}}_restoreSystem(){const t=this.app.system;t.root.scale.setScalar(this._scale0??1),this._pos0&&t.root.position.copy(this._pos0),t.root.visible=!0;for(const e of t.bodies)e.root.parent===t.root&&e.root.scale.setScalar(1);t.stars.visible=!0,t.setOrbitsVisible(!0),t.setLabelsVisible(!0),this.app.dateLabel&&(this.app.dateLabel.sprite.visible=!0)}_patch(t,e,i,s,r){const o=[],l=[],c=[],h=[];for(let d=0;d<=32;d++)for(let p=0;p<=32;p++){const g=p/32,_=d/32,m=pu(e+(s-e)*_,t+(i-t)*g).up;o.push(m.dot(this._east0),m.dot(this._up0)-1,m.dot(this._south0)),l.push(g,_);const f=Math.min(Math.min(g,1-g),Math.min(_,1-_)),v=Math.min(1,f/.14);c.push(1,1,1,r?v*v*(3-2*v):1)}for(let d=0;d<32;d++)for(let p=0;p<32;p++){const g=d*33+p,_=g+1,m=g+32+1,f=m+1;h.push(g,_,m,_,f,m)}const u=new Qt;return u.setAttribute("position",new zt(o,3)),u.setAttribute("uv",new zt(l,2)),u.setAttribute("color",new zt(c,4)),u.setIndex(h),u}_labelSprite(t,e){const i=document.createElement("canvas");i.width=1024,i.height=300;const s=i.getContext("2d");s.fillStyle="rgba(8,12,24,0.66)",s.strokeStyle="rgba(150,190,255,0.55)",s.lineWidth=6,s.beginPath(),s.roundRect?s.roundRect(6,6,1012,288,40):s.rect(6,6,1012,288),s.fill(),s.stroke(),s.textAlign="center",s.fillStyle="#ffffff",s.font='700 120px system-ui, "Segoe UI", Roboto, sans-serif',s.fillText(t,512,140),s.fillStyle="rgba(190,210,255,0.92)",s.font='500 64px system-ui, "Segoe UI", Roboto, sans-serif',s.fillText(e,512,240);const r=new ke(i);r.colorSpace=jt;const a=new zi(new Si({map:r,transparent:!0,depthTest:!1,toneMapped:!1}));return a.scale.set(.8,.8*300/1024,1),a.renderOrder=41,a}}const _u={practica:"Práctica",apertura:"Apertura",explorar:"Explorar",viaje:"Viaje a casa",libre:"Exploración libre"},xu={practica:"apertura",apertura:"explorar",explorar:"viaje",viaje:"libre",libre:null},ma={practica:[],apertura:[[1,"ss_a1"],[9.5,"ss_a2"],[24.2,"ss_a3"],[47.2,"ss_a4"],[60.5,"ss_a5"],[69.5,"ss_a6"],[88,"ss_a7"],[98.6,"ss_a8"]],explorar:[[1,"ss_e1"],[90,"ss_e2"],[180,"ss_e3"],[270,"ss_e4"],[360,"ss_e5"]],viaje:[[.8,"ss_v0"],[17.5,"ss_v1"],[20.4,"ss_v2"],[28.2,"ss_v3"],[32,"ss_v4"],[43.9,"ss_v5"]],libre:[]},or=new T;class qv{constructor(t){this.app=t,this.phase=null,this.t=0,this._next=0}get phaseName(){return this.phase?_u[this.phase]:"—"}get nextName(){const t=this.phase?xu[this.phase]:null;return t?_u[t]:"Reiniciar"}reset(){this._go("practica")}next(){const t=xu[this.phase];if(!t){this.app._restartExperience();return}this.phase==="apertura"&&this.app.intro.finish("siguiente fase"),this._go(t)}_go(t){const e=this.app;e.narration.stop(),this.phase==="explorar"&&e.missions.stop(),this.phase==="viaje"&&(e.homeTrip.end(),e.floorLogos.setVisible(!0)),this.phase==="practica"&&(e.practice.stop(),e.system.root.visible=!0),this.phase==="libre"&&e.missions.hideEnd(),this.phase=t,this.t=0,this._next=0;const i=ma[t]||[];e.narration.preload(i.map(s=>s[1])),t==="practica"?((e.intro.active||e.intro.armed)&&e.intro.finish("práctica"),e.system.root.visible=!1,e.practice.start(),e.narration.preload(ma.apertura.map(s=>s[1]))):t==="apertura"?(e.system.root.visible=!0,e.intro.arm()):t==="libre"?e.missions.showEnd():t==="explorar"?(e.missions.start(),e.homeTrip.preload(),e.narration.preload(ma.viaje.map(s=>s[1]))):t==="viaje"&&(e.ui.closeMenu(),e.interaction.releaseAll(),e.interaction.clearSelectionSilently(),e.ui.hideInfo(),(e._activeCamera||e.camera).getWorldDirection(or),or.y=0,or.lengthSq()<1e-6&&or.set(0,0,-1),e.homeTrip.begin(or.normalize()),e.floorLogos.setVisible(!1)),e._syncMenuState()}update(t){const e=this.app;if(!this.phase)return;if(this.phase==="practica"){e.practice.finished&&this._go("apertura");return}if(this.phase==="apertura"){if(e.intro.armed)return;if(e.intro.active)this.t=e.intro.t;else{this._go("explorar");return}}else this.t+=t;const i=ma[this.phase];for(;this._next<i.length&&this.t>=i[this._next][0];)e.narration.play(i[this._next][1]),this._next++;this.phase==="viaje"&&(e.homeTrip.update(t),(e.homeTrip.done||this.t>Hv+1)&&this._go("libre"))}get locksInteraction(){return this.phase==="viaje"||this.phase==="practica"}}const ga=2.2,vu=3.2,zo=8,Yv=150,Kv=320,Su=4,jv=.8;function $v(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Zv(n){let t=0;for(;t===0;)t=n();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n())}const _a=new T,_i=new T,Ho=new T;class Jv{constructor(t){this.system=t,this.earth=t.byId.get("tierra"),this._buildBelt(),this._buildHalos(),this._buildTail()}_beltPoint(t,e,i){const s=e+(i-e)*t(),r=t()*Math.PI*2,a=tc(Ho.set(s,0,0),_a).length();return new T(Math.cos(r)*a,Zv(t)*.04*a,-Math.sin(r)*a)}_buildBelt(){this.belt=new Jt,this.belt.name="Cinturón de asteroides",this.system.root.add(this.belt),this.bands=[];const t=$v(2202),e=new Il({map:Ql("rockmoon"),roughness:.95,metalness:0,flatShading:!0,emissive:new Mt(16777215),emissiveIntensity:.08});e.emissiveMap=e.map,this.dustMat=new Ni({size:.006,vertexColors:!0,transparent:!0,opacity:.45,depthWrite:!1,blending:ve});const i=new Zl(1,0).toNonIndexed(),s=G.BODY.MIN_RADIUS;for(let r=0;r<zo;r++){const a=ga+(vu-ga)*r/zo,o=ga+(vu-ga)*(r+1)/zo,l=new Jt;this.belt.add(l),this.bands.push({g:l,period:365.25*Math.pow((a+o)/2,1.5)});const c=[],h=i.attributes.position;for(let f=0;f<Yv;f++){const v=this._beltPoint(t,a,o),M=t(),x=s*(.1+.3*M*M*M),P=new Be().setFromEuler(new Ke(t()*6.28,t()*6.28,t()*6.28)),A=new T(1,.65+.35*t(),.75+.25*t()),R=Array.from({length:12},()=>.72+.45*t()),C=[];for(let b=0;b<h.count;b++){_i.set(h.getX(b),h.getY(b),h.getZ(b));const y=Math.round((_i.x*3+_i.y*5+_i.z*7)*1e3)%12;_i.multiplyScalar(R[(y+12)%12]).multiply(A).applyQuaternion(P).multiplyScalar(x).add(v),C.push(_i.x,_i.y,_i.z)}c.push(...C)}const u=new Qt;u.setAttribute("position",new zt(c,3));const d=new Float32Array(c.length/3*2);for(let f=0;f<d.length;f++)d[f]=t();u.setAttribute("uv",new pe(d,2)),u.computeVertexNormals(),l.add(new Bt(u,e));const p=[],g=[];for(let f=0;f<Kv;f++){const v=this._beltPoint(t,a,o);p.push(v.x,v.y,v.z);const M=.45+.35*t();g.push(M,M*.93,M*.84)}const _=new Qt;_.setAttribute("position",new zt(p,3)),_.setAttribute("color",new zt(g,3));const m=new un(_,this.dustMat);m.frustumCulled=!1,l.add(m)}}_buildHalos(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(200,255,115,0)"),i.addColorStop(.55,"rgba(200,255,115,0)"),i.addColorStop(.68,"rgba(215,255,140,0.9)"),i.addColorStop(.8,"rgba(200,255,115,0.25)"),i.addColorStop(1,"rgba(200,255,115,0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const s=new ke(t);this.halos=[];for(const r of this.system.bodies){if(!r.data.minor)continue;const a=new zi(new Si({map:s,transparent:!0,depthWrite:!1,blending:ve}));r.root.add(a),this.halos.push({b:r,s:a})}}_buildTail(){if(this.comet=this.system.bodies.find(s=>s.data.comet)||null,!this.comet)return;const t=new jl(.22,1,20,1,!0);t.translate(0,-.5,0),t.rotateX(-Math.PI/2);const e=t.attributes.position.count,i=new Float32Array(e*4);for(let s=0;s<e;s++){const r=t.attributes.position.getZ(s);i.set([.75,.85,1,1-r],s*4)}t.setAttribute("color",new pe(i,4)),this.tailMat=new de({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ve,side:Te}),this.tail=new Bt(t,this.tailMat),this.comet.root.add(this.tail)}update(t){const e=this.earth?this.earth.orbitScale:1;this.belt.scale.setScalar(e);for(const{g:s,period:r}of this.bands)s.rotation.y=2*Math.PI*t/r%(2*Math.PI);this.dustMat.opacity=.45*this.system.stars.material.opacity/.85;const i=.55+.45*Math.sin(performance.now()/1e3*3.2);for(const{b:s,s:r}of this.halos){s.mesh.getWorldScale(_a);const a=s.baseRadius*_a.x/Math.max(1e-6,s.root.getWorldScale(_i).x);r.scale.setScalar(a*(5.2+.6*i)),r.material.opacity=.35+.5*i,r.visible=s.root.visible}if(this.comet){nd(this.comet.data.orbit,this.comet.data.periodDays,t,Ho);const s=Ho.length(),r=Math.min(1,Math.max(0,(Su-s)/(Su-jv))),a=_a.copy(this.comet.root.position);this.tail.visible=r>.001&&a.lengthSq()>1e-10,this.tail.visible&&(this.tail.lookAt(_i.copy(this.comet.root.position).add(a).applyMatrix4(this.comet.root.parent.matrixWorld)),this.tail.scale.setScalar((.05+.35*r*r)*e),this.tailMat.opacity=.65*r)}}}const ko=.06,Qv=10,Mu=60,tS=.5,eS=.22,Vo=new T,Ms=new T;class iS{constructor(t){this.app=t,this.group=new Jt,this.group.name="Práctica",this.group.visible=!1,t.scene.add(this.group),this.moon=new Bt(new Ue(ko,32,16),new de({map:Ql("moon")})),this.group.add(this.moon),this.halo=new Bt(new Ue(ko*1.18,24,12),new de({color:13172595,transparent:!0,opacity:.3,side:Me,depthWrite:!1,blending:ve})),this.moon.add(this.halo),this.panel=new nS,this.group.add(this.panel.mesh),this.home=new T,this.finished=!1}start(){this.placed=!1,this.grabbed=!1,this.holding=null,this.finished=!1,this.t=0,this.endAt=Mu,this.panel.draw(!1),this.group.visible=!1}stop(){this.group.visible=!1,this.panel.hideNow(),this.holding=null}update(t,e,i){if(!(this.app.flow.phase!=="practica"||this.finished)&&!this.app.pendingRecenter){if(this.placed||this._place(i),this.t+=t,this.panel.updateFade(t),this.panel.faceCameraYaw(i),!this.holding)for(const s of["right","left"]){const r=e.states[s];if(!r.active)continue;const a=o=>o.distanceTo(this.moon.position)<ko*1.9;if(r.pinching&&a(r.pinchPoint)||r.enclosingFingers>=3&&a(r.palmPosition)){this.holding=s,this._offset=this.moon.position.clone().sub(r.pinching?r.pinchPoint:r.palmPosition),this.grabbed||(this.grabbed=!0,this.endAt=Math.min(Mu,this.t+Qv),this.panel.draw(!0),this.app.missions._chime(!0));break}}if(this.holding){const s=e.states[this.holding];s.active&&(s.pinching||s.enclosingFingers>=3)?this.moon.position.copy(s.pinching?s.pinchPoint:s.palmPosition).add(this._offset):this.holding=null}else this.moon.position.lerp(this.home,1-Math.exp(-t/.3));this.moon.rotation.y+=t*.4,this.halo.material.opacity=.18+.18*Math.sin(this.t*3.2),this.t>=this.endAt&&(this.finished=!0)}}_place(t){t.getWorldPosition(Vo),t.getWorldDirection(Ms),Ms.y=0,Ms.lengthSq()<1e-6&&Ms.set(0,0,-1),Ms.normalize(),this.home.copy(Vo).addScaledVector(Ms,tS),this.home.y=Vo.y-eS,this.moon.position.copy(this.home),this.panel.mesh.position.copy(this.home).add(new T(0,.27,0)),this.panel.show(),this.group.visible=!0,this.placed=!0}}const Ln=1024,yu=600;class nS extends br{constructor(){super({widthM:.42,heightM:.42*yu/Ln,pxW:Ln,pxH:yu}),this.hitRects=[]}draw(t){const e=this.ctx;this._clear(),this._background(34),e.save(),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#ffffff",e.font='800 64px system-ui, "Segoe UI", Roboto, sans-serif',e.fillText("TUTORIAL",Ln/2,62),e.fillStyle="rgba(200, 220, 255, 0.92)",e.font='500 32px system-ui, "Segoe UI", Roboto, sans-serif',e.fillText("Este es el gesto que vas a usar para interactuar",Ln/2,122),e.fillText("durante toda la experiencia",Ln/2,162),this._hand(e,Ln/2-40,330,t),e.fillStyle=t?"#b9ff8a":"#ffffff",e.font='700 38px system-ui, "Segoe UI", Roboto, sans-serif',e.fillText(t?"¡Muy bien! En unos segundos empieza el viaje.":"Juntá el índice y el pulgar para agarrar la Luna",Ln/2,540),e.restore(),this._commit()}_hand(t,e,i,s){t.save(),t.translate(e,i),t.lineCap="round",t.lineJoin="round";const r="rgba(235, 240, 255, 0.95)";t.fillStyle="rgba(235, 240, 255, 0.18)",t.strokeStyle=r,t.lineWidth=6,t.beginPath(),t.ellipse(-120,30,95,80,-.2,0,Math.PI*2),t.fill(),t.stroke(),t.lineWidth=34,t.strokeStyle=r,t.beginPath(),t.moveTo(-90,-40),t.quadraticCurveTo(10,-120,70,-10),t.stroke(),t.beginPath(),t.moveTo(-70,90),t.quadraticCurveTo(30,90,70,6),t.stroke();const a=t.createRadialGradient(72,-2,0,72,-2,46);a.addColorStop(0,s?"rgba(185,255,138,1)":"rgba(140,220,255,1)"),a.addColorStop(1,"rgba(140,220,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(72,-2,46,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(140, 220, 255, 0.9)",t.lineWidth=6;for(const o of[-1,1])t.beginPath(),t.moveTo(140,o*70),t.lineTo(112,o*30),t.moveTo(112,o*30),t.lineTo(130,o*34),t.moveTo(112,o*30),t.lineTo(112,o*50),t.stroke();t.restore()}}const nn=new T,sn=new T,sS=new Set(["left","right"]);function Go(n){return .6*Math.pow(n,1.5)}class rS{constructor(){this.dom={loader:document.getElementById("loader"),overlay:document.getElementById("overlay"),btnAR:document.getElementById("btn-ar"),btnVR:document.getElementById("btn-vr"),message:document.getElementById("message"),hud:document.getElementById("xr-hud"),btnHide:document.getElementById("btn-hide"),buildId:document.getElementById("build-id"),audioStatus:document.getElementById("audio-status"),introStatus:document.getElementById("intro-status"),panelRestore:document.getElementById("panel-restore"),caps:{secure:document.getElementById("cap-secure"),webxr:document.getElementById("cap-webxr"),ar:document.getElementById("cap-ar"),vr:document.getElementById("cap-vr"),hands:document.getElementById("cap-hands")}},this.clock=new H_,this.pendingRecenter=!1,this.scaleIndex=G.DEFAULT_VISUAL_SCALE_INDEX,this.orbitScaleIndex=G.DEFAULT_ORBIT_SCALE_INDEX,this.musicIndex=G.MUSIC.DEFAULT_INDEX,this.warnedNoHands=!1,this._activeCamera=null}async init(){if(this._initRenderer(),this._initScene(),this._initSubsystems(),this._initDesktopPreview(),this._wireMenu(),this._wireDOM(),await this._detectAndReport(),this.dom.buildId){const t="2026-12-21 18:38";this.dom.buildId.textContent=`versión ${ix} · ${t}`}this.dom.loader.classList.add("hidden"),this.renderer.setAnimationLoop((t,e)=>this._frame(t,e)),window.addEventListener("resize",()=>this._onResize())}_initRenderer(){this.renderer=new w_({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=jt,this.renderer.toneMapping=bu,this.renderer.toneMappingExposure=1.05,this.renderer.setClearColor(0,0),this.renderer.xr.enabled=!0,this.renderer.xr.setReferenceSpaceType("local-floor"),document.body.appendChild(this.renderer.domElement)}_initScene(){this.scene=new R_,this.scene.background=null,this.camera=new qe(65,window.innerWidth/window.innerHeight,.01,60),this.camera.position.set(0,1.55,1.6),this.system=new Ox,this.scene.add(this.system.root),this.dateLabel=new Av,this.system.root.add(this.dateLabel.sprite),this.floorLogos=new dv,this.scene.add(this.floorLogos.group),this.minor=new Jv(this.system)}_initSubsystems(){this.sim=new jx,this.audio=new gv("audio/ambient-neptune.mp3",Go(G.MUSIC.STEPS[this.musicIndex])),this.audio.onStatus=t=>{this.dom.audioStatus&&(this.dom.audioStatus.textContent=`música: ${t}`),this.ui&&this._syncMenuState()},this.audio.start(),this.impacts=new vv,this.system.collisions.onImpact=(t,e,i,s)=>{this.impacts.play(i,t.worldRadius,e.worldRadius,s)},this.hands=new Fx(this.renderer,this.scene),this.gestures=new zx,this.interaction=new Hx(this.system,this.hands),this.pinchIndicator=new Iv(this.scene),this.ui=new Kx(this.scene,this.camera),this.interaction.onSelect=t=>{t?this.ui.showInfoFor(t):this.ui.hideInfo(),t&&this.missions.onGrab(t)},this.narration=new Lv,this.narration.setVolume(G.MUSIC.STEPS[this.musicIndex]),this.missions=new Ov(this.scene),this.homeTrip=new Xv(this),this.practice=new iS(this),this.flow=new qv(this),this._ducked=!1,this.interaction.onComparePick=t=>this.ui.compare.pick(t),this.ui.compare.onClose=()=>this._setCompare(!1),this.ui.info.onClose=()=>{this.ui.hideInfo(),this.interaction.clearSelectionSilently()},this.intro=new lv(this),this.intro.onEnd=t=>{if(!this.dom.introStatus||!t)return;const e=s=>String(s).replace(".",","),i=t.fps?` · ${t.fps} fps${t.lentos?`, ${t.lentos} % de frames lentos`:""} · ${e(t.real)} s de reloj`:"";this.dom.introStatus.textContent=(t.motivo==="completa"?`apertura: completa (${e(t.total)} s)`:`apertura: cortada a los ${e(t.t)} s de ${e(t.total)} — ${t.motivo}`)+i},this.ui.info.onPinToggle=(t,e)=>{this._setHud(e?`${t.data.name} fijado en su posición`:`${t.data.name} vuelve a su órbita`)}}_initDesktopPreview(){this.controls=new G_(this.camera,this.renderer.domElement),this.controls.target.set(...G.SYSTEM_ORIGIN),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=.3,this.controls.maxDistance=12,this.controls.update(),window.addEventListener("keydown",t=>{if(!this.renderer.xr.isPresenting)switch(t.key.toLowerCase()){case"m":{const e=new T(...G.SYSTEM_ORIGIN);e.y+=.05,e.add(sn.copy(this.camera.position).sub(e).setY(0).normalize().multiplyScalar(.55)),this.ui.toggleMenuAt(e);break}case"h":this._togglePanel();break;case"escape":this._setPanelHidden(!0);break;case" ":this._menuAction("toggle-play"),t.preventDefault();break;case"r":this._menuAction("reset-all");break;case"p":this._menuAction("next-phase");break;case"o":this._menuAction("toggle-orbits");break;case"n":this._menuAction("toggle-labels");break;case"c":this._menuAction("toggle-compare");break;case"b":this._restartExperience();break}})}_wireMenu(){this._syncMenuState(),this.ui.menu.onAction=t=>this._menuAction(t)}_syncMenuState(){this.flow&&this.ui.menu.setState({phase:this.flow.phaseName,nextPhase:this.flow.nextName,progress:this.flow.phase==="explorar"?this.missions.progressText:"",playing:this.sim.playing,speeds:this.sim.speeds,speedIndex:this.sim.speedIndex,showOrbits:this.system.showOrbits,showLabels:this.system.showLabels,showInfo:this.ui.infoEnabled,showStars:this.system.stars.visible,allMoons:this.system.showAllMoons,audioOn:this.audio?this.audio.enabled:!1,collisionsOn:this.system.collisionsEnabled,collidersVisible:this.system.collidersVisible,impactSoundOn:this.impacts?this.impacts.enabled:!1,musicSteps:G.MUSIC.STEPS,musicIndex:this.audio.enabled?this.musicIndex:0,musicStatus:this.audio.status,compareOn:this.ui.compare.active,scales:G.VISUAL_SCALE_STEPS,scaleIndex:this.scaleIndex,orbitScales:G.ORBIT_SCALE_STEPS,orbitScaleIndex:this.orbitScaleIndex})}_menuAction(t){if(t.startsWith("speed-"))this.sim.setSpeedIndex(parseInt(t.slice(6),10));else if(t.startsWith("scale-")){this.scaleIndex=parseInt(t.slice(6),10);const e=G.VISUAL_SCALE_STEPS[this.scaleIndex];this.system.setGlobalScale(e);const i=G.ORBIT_SCALE_STEPS.findIndex(s=>s>=e/1.27);i>this.orbitScaleIndex&&(this.orbitScaleIndex=i,this.system.setOrbitScale(G.ORBIT_SCALE_STEPS[i]))}else if(t.startsWith("music-")){const e=parseInt(t.slice(6),10),i=G.MUSIC.STEPS[e];this.musicIndex=e,this.narration.setVolume(i),i===0?this.audio.setEnabled(!1):(this.audio.setVolume(Go(i)*(this._ducked?.5:1)),this.audio.enabled||this.audio.setEnabled(!0))}else if(t.startsWith("orbit-"))this.orbitScaleIndex=parseInt(t.slice(6),10),this.system.setOrbitScale(G.ORBIT_SCALE_STEPS[this.orbitScaleIndex]);else switch(t){case"toggle-play":this.sim.togglePlay();break;case"next-phase":this.ui.closeMenu(),this.flow.next();break;case"exit-xr":this.ui.closeMenu(),this.xr.end();break;case"reset-all":this._resetAll();break;case"reset-manipulated":this.interaction.releaseAll();break;case"toggle-orbits":this.system.setOrbitsVisible(!this.system.showOrbits);break;case"toggle-labels":this.system.setLabelsVisible(!this.system.showLabels);break;case"toggle-stars":this.system.setStarsVisible(!this.system.stars.visible);break;case"toggle-audio":this.audio.setEnabled(!this.audio.enabled);break;case"toggle-collisions":this.system.setCollisionsEnabled(!this.system.collisionsEnabled);break;case"toggle-colliders":this.system.setCollidersVisible(!this.system.collidersVisible);break;case"toggle-impact-sound":this.impacts.unlock(),this.impacts.setEnabled(!this.impacts.enabled);break;case"toggle-compare":this._setCompare(!this.ui.compare.active);break;case"toggle-logos":this.floorLogos.setVisible(!this.floorLogos.group.visible);break;case"toggle-moons":this.system.setAllMoonsVisible(!this.system.showAllMoons),this.system.setOrbitsVisible(this.system.showOrbits),this.system.setLabelsVisible(this.system.showLabels);break;case"toggle-info":this.ui.setInfoEnabled(!this.ui.infoEnabled),this.ui.infoEnabled&&this.interaction.selected&&this.ui.showInfoFor(this.interaction.selected);break;case"recenter":this.pendingRecenter=!0;break;case"restart-experience":this._restartExperience();break;case"close":this.ui.closeMenu();break}this._syncMenuState()}_setCompare(t){this.ui.compare.active!==t&&(this.ui.compare.setActive(t,this._activeCamera||this.camera),this.interaction.compareMode=t,t&&(this.ui.hideInfo(),this.interaction.clearSelectionSilently(0),this.ui.closeMenu()),this._syncMenuState())}_restartExperience(){this.ui.menu.hideNow(),this._resetAll(),this.renderer.xr.isPresenting&&(this.pendingRecenter=!0),this.flow.reset()}_resetAll(){this.intro&&this.intro.finish("reinicio"),this.interaction.releaseAll(),this.interaction.clearSelectionSilently(),this.scaleIndex=G.DEFAULT_VISUAL_SCALE_INDEX,this.orbitScaleIndex=G.DEFAULT_ORBIT_SCALE_INDEX,this.sim.resetTime(),this.sim.play(),this.system.fullReset(G.VISUAL_SCALE_STEPS[this.scaleIndex],G.ORBIT_SCALE_STEPS[this.orbitScaleIndex]),this.system.setOrbitsVisible(!0),this.system.setLabelsVisible(!0),this.ui.hideInfo(),this._setCompare(!1),this.system.update(0,0,this.sim.simDays)}_wireDOM(){this.xr=new cv,this.xr.onWarning=t=>this._setMessage(t,!1),this.xr.onSessionStart=(t,e)=>{this.dom.overlay.classList.add("in-session"),this.pendingRecenter=!0,this.controls.enabled=!1,this.scene.background=e==="immersive-vr"?new Mt(197900):null,this.renderer.xr.setFoveation(G.RENDER.FOVEATION),this.audio.start(),this._resetAll(),this.flow.reset()},this.xr.onSessionEnd=()=>{(this.intro.active||this.intro.armed)&&this.intro.finish("fin de sesión"),this.narration.stop(),this.missions.stop(),this.homeTrip.end(),this.flow.phase=null,this.dom.overlay.classList.remove("in-session"),this.controls.enabled=!0,this.scene.background=null,this.interaction.releaseAll(),this.ui.closeMenu()},this.dom.btnAR.addEventListener("click",()=>this._enter("immersive-ar")),this.dom.btnVR.addEventListener("click",()=>this._enter("immersive-vr")),this.dom.btnHide.addEventListener("click",()=>this._setPanelHidden(!0)),this.dom.panelRestore.addEventListener("click",()=>this._setPanelHidden(!1))}_setPanelHidden(t){this.dom.overlay.classList.toggle("panel-hidden",t)}_togglePanel(){this._setPanelHidden(!this.dom.overlay.classList.contains("panel-hidden"))}async _enter(t){try{this._setMessage("",!1),this.impacts.unlock(),this.narration.unlock(),this.missions.setAudioContext(this.impacts.ctx);const e=await this.xr.requestSession(t,this.dom.overlay);await this.renderer.xr.setSession(e)}catch(e){this._setMessage(e.message||String(e),!0),console.error(e),this.xr.end()}}async _detectAndReport(){const t=await this.xr.detectCapabilities(),e=(s,r,a)=>{s.className=r,a&&(s.lastElementChild.textContent=a)};e(this.dom.caps.secure,t.secureContext?"ok":"err",t.secureContext?"Contexto seguro (HTTPS) — correcto":"Contexto NO seguro: WebXR requiere HTTPS o localhost"),e(this.dom.caps.webxr,t.webxr?"ok":"err",t.webxr?"API WebXR disponible":"API WebXR no disponible en este navegador"),e(this.dom.caps.ar,t.ar?"ok":"err",t.ar?"immersive-ar (passthrough / MR) soportado":"immersive-ar NO soportado en este dispositivo"),e(this.dom.caps.vr,t.vr?"ok":"warn",t.vr?"immersive-vr disponible como alternativa":"immersive-vr no disponible"),e(this.dom.caps.hands,"warn","Hand tracking: se verifica al entrar en la sesión"),this.dom.btnAR.disabled=!t.ar,this.dom.btnVR.style.display=t.vr?"":"none",!t.ar&&t.vr&&(this.dom.btnVR.className="primary");const i=this.xr.explainUnavailability();i&&this._setMessage(i,!t.ar&&!t.vr)}_setMessage(t,e){this.dom.message.textContent=t||"",this.dom.message.className=e?"error":""}_setHud(t){this.dom.hud.textContent!==t&&(this.dom.hud.textContent=t)}_recenter(t,e=!1){if(t.getWorldPosition(nn),e&&nn.lengthSq()<1e-8)return;t.getWorldDirection(sn),sn.y=0,sn.lengthSq()<1e-6&&sn.set(0,0,-1),sn.normalize();const i=G.PLACEMENT,s=nn.clone().addScaledVector(sn,i.FORWARD);s.y=Math.max(i.MIN_HEIGHT,nn.y-i.BELOW_EYES),this.system.root.position.copy(s),this.floorLogos.placeInFrontOf(nn,sn,1.15),this.pendingRecenter=!1}_frame(t,e){const i=Math.min(.05,this.clock.getDelta()),s=this.renderer.xr.isPresenting,r=s?this.renderer.xr.getCamera():this.camera;this._activeCamera=r;const a=this.intro.locksInteraction||this.flow.locksInteraction;this.hands.update(),this.gestures.update(this.hands,i,this.interaction.grabbedBy.right!==null),this.ui.camera=r,this.ui.inputLocked=!1,this.ui.update(i,this.hands,this.gestures),this.interaction.blockedHands=a?sS:this.ui.busyHands,this.interaction.update(i),this.pinchIndicator.update(this.hands,this.interaction,r),this.intro.update(i),this.flow.update(i),this.practice.update(i,this.hands,r);const o=this.narration.speaking;if(o!==this._ducked){this._ducked=o;const d=G.MUSIC.STEPS[this.musicIndex];d>0&&this.audio.setVolume(Go(d)*(o?.5:1))}const l=this.sim.step(i);this.system.update(i,l,this.sim.simDays),this.minor.update(this.sim.simDays),this.audio&&this.audio.update(i),this.impacts.updateListener(r),this.dateLabel.sprite.position.set(0,this.system.sun.label.position.y+.045,0);const c=Math.round(this.sim.effectiveSpeed*10)/10;this.dateLabel.update(i,this.sim.simDays,c,this.sim.playing),this.dateLabel.sprite.getWorldPosition(nn),nn.y+=.14;const h=this.missions.progressText;this.missions.update(i,r,nn),this.missions.progressText!==h&&this._syncMenuState(),s||this.controls.update(),this._updateHud(s),this.renderer.render(this.scene,this.camera);const u=!!this.xr.session&&!s;this.pendingRecenter&&!u&&this._recenter(r,s)}_updateHud(t){if(!t)return;if(!this.hands.handTrackingActive){this.warnedNoHands||this._setHud("Sin hand tracking: mostrá las manos a las cámaras o usá los mandos");return}if(this.warnedNoHands=!0,this.intro.active||this.intro.armed){this._setHud("Formación del Universo…");return}if(this.flow.phase==="viaje"){this._setHud("Viaje a casa…");return}if(this.flow.phase==="practica"){this._setHud("Práctica: agarrá la Luna con la pinza");return}const e=this.interaction.grabbedBy.left||this.interaction.grabbedBy.right;e?this._setHud(`Sujetando ${e.data.name} — soltá para devolverlo, o lanzalo`):this.ui.compare.active?this._setHud("Comparación: pellizcá dos cuerpos"):this.ui.menu.isVisible?this._setHud("Tocá un botón con la yema del índice"):this._setHud("Palma derecha hacia arriba → menú")}_onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}}function aS(){"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.info("[PWA] Service worker registrado:",e.scope)).catch(e=>console.warn("[PWA] No se pudo registrar el service worker:",e))});const n=document.getElementById("btn-install");if(!n)return;let t=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),t=e,n.style.display=""}),n.addEventListener("click",async()=>{if(t){n.disabled=!0,t.prompt();try{const{outcome:e}=await t.userChoice;console.info("[PWA] Resultado de la instalación:",e)}finally{t=null,n.style.display="none",n.disabled=!1}}}),window.addEventListener("appinstalled",()=>{n.style.display="none",console.info("[PWA] Instalada en el dispositivo.")})}aS();const od=new rS;od.init().catch(n=>{console.error("[SistemaSolarMR] Error de inicialización:",n);const t=document.getElementById("loader");t&&(t.textContent=`Error al iniciar: ${n.message||n}`,t.style.color="#ff6b6b",t.classList.remove("hidden"))});window.__solarApp=od;
