(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1014,d=1015,f=1016,p=1020,m=1023,h=1026,g=1027,_=2300,v=2301,y=2302,b=2400,x=2401,S=2402,C=3e3,w=3001,T=3200,ee=3201,E=`srgb`,te=`srgb-linear`,ne=`display-p3`,D=`display-p3-linear`,re=`linear`,ie=`srgb`,ae=`rec709`,oe=7680,se=35044,ce=1035,le=2e3,ue=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},de=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fe=1234567,pe=Math.PI/180,me=180/Math.PI;function he(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(de[e&255]+de[e>>8&255]+de[e>>16&255]+de[e>>24&255]+`-`+de[t&255]+de[t>>8&255]+`-`+de[t>>16&15|64]+de[t>>24&255]+`-`+de[n&63|128]+de[n>>8&255]+`-`+de[n>>16&255]+de[n>>24&255]+de[r&255]+de[r>>8&255]+de[r>>16&255]+de[r>>24&255]).toLowerCase()}function ge(e,t,n){return Math.max(t,Math.min(n,e))}function _e(e,t){return(e%t+t)%t}function ve(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ye(e,t,n){return e===t?0:(n-e)/(t-e)}function be(e,t,n){return(1-n)*e+n*t}function xe(e,t,n,r){return be(e,t,1-Math.exp(-n*r))}function Se(e,t=1){return t-Math.abs(_e(e,t*2)-t)}function Ce(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function O(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function we(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Te(e,t){return e+Math.random()*(t-e)}function Ee(e){return e*(.5-Math.random())}function k(e){e!==void 0&&(fe=e);let t=fe+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function De(e){return e*pe}function Oe(e){return e*me}function ke(e){return!(e&e-1)&&e!==0}function Ae(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function je(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Me(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ne(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Pe(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var Fe={DEG2RAD:pe,RAD2DEG:me,generateUUID:he,clamp:ge,euclideanModulo:_e,mapLinear:ve,inverseLerp:ye,lerp:be,damp:xe,pingpong:Se,smoothstep:Ce,smootherstep:O,randInt:we,randFloat:Te,randFloatSpread:Ee,seededRandom:k,degToRad:De,radToDeg:Oe,isPowerOfTwo:ke,ceilPowerOfTwo:Ae,floorPowerOfTwo:je,setQuaternionFromProperEuler:Me,normalize:Pe,denormalize:Ne},A=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},j=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ie.makeScale(e,t)),this}rotate(e){return this.premultiply(Ie.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ie.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ie=new j;function Le(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Re(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ze(){let e=Re(`canvas`);return e.style.display=`block`,e}var Be={};function Ve(e){e in Be||(Be[e]=!0,console.warn(e))}var He=new j().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ue=new j().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),We={[te]:{transfer:re,primaries:ae,toReference:e=>e,fromReference:e=>e},[E]:{transfer:ie,primaries:ae,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[D]:{transfer:re,primaries:`p3`,toReference:e=>e.applyMatrix3(Ue),fromReference:e=>e.applyMatrix3(He)},[ne]:{transfer:ie,primaries:`p3`,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Ue),fromReference:e=>e.applyMatrix3(He).convertLinearToSRGB()}},Ge=new Set([te,D]),M={enabled:!0,_workingColorSpace:te,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!Ge.has(e))throw Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let r=We[t].toReference,i=We[n].fromReference;return i(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return We[e].primaries},getTransfer:function(e){return e===``?re:We[e].transfer}};function Ke(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function qe(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Je,Ye=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Je===void 0&&(Je=Re(`canvas`)),Je.width=e.width,Je.height=e.height;let n=Je.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Je}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Re(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ke(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ke(t[e]/255)*255):t[e]=Ke(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Xe=0,Ze=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xe++}),this.uuid=he(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Qe(r[t].image)):e.push(Qe(r[t]))}else e=Qe(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Qe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ye.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var $e=0,et=class r extends ue{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=m,f=l,p=r.DEFAULT_ANISOTROPY,h=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$e++}),this.uuid=he(),this.name=``,this.source=new Ze(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new A(0,0),this.repeat=new A(1,1),this.center=new A(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new j,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h==`string`?this.colorSpace=h:(Ve(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=h===3001?E:``),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ve(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace===`srgb`?w:C}set encoding(e){Ve(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=e===3001?E:``}};et.DEFAULT_IMAGE=null,et.DEFAULT_MAPPING=300,et.DEFAULT_ANISOTROPY=1;var tt=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nt=class extends ue{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Ve(`THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace.`),n.colorSpace=n.encoding===3001?E:``),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new et(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ze(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},rt=class extends nt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},it=class extends et{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},at=class extends et{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ot=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),i=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(i),n*Math.cos(i),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ct.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ct.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return st.copy(this).projectOnVector(e),this.sub(st)}reflect(e){return this.sub(st.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},st=new N,ct=new ot,lt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,dt):dt.fromBufferAttribute(r,t),dt.applyMatrix4(e.matrixWorld),this.expandByPoint(dt);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ft.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ft.copy(e.boundingBox)),ft.applyMatrix4(e.matrixWorld),this.union(ft)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,dt),dt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yt),bt.subVectors(this.max,yt),pt.subVectors(e.a,yt),mt.subVectors(e.b,yt),ht.subVectors(e.c,yt),gt.subVectors(mt,pt),_t.subVectors(ht,mt),vt.subVectors(pt,ht);let t=[0,-gt.z,gt.y,0,-_t.z,_t.y,0,-vt.z,vt.y,gt.z,0,-gt.x,_t.z,0,-_t.x,vt.z,0,-vt.x,-gt.y,gt.x,0,-_t.y,_t.x,0,-vt.y,vt.x,0];return!Ct(t,pt,mt,ht,bt)||(t=[1,0,0,0,1,0,0,0,1],!Ct(t,pt,mt,ht,bt))?!1:(xt.crossVectors(gt,_t),t=[xt.x,xt.y,xt.z],Ct(t,pt,mt,ht,bt))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ut[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ut[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ut[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ut[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ut[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ut[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ut[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ut[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ut)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ut=[new N,new N,new N,new N,new N,new N,new N,new N],dt=new N,ft=new lt,pt=new N,mt=new N,ht=new N,gt=new N,_t=new N,vt=new N,yt=new N,bt=new N,xt=new N,St=new N;function Ct(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){St.fromArray(e,a);let o=i.x*Math.abs(St.x)+i.y*Math.abs(St.y)+i.z*Math.abs(St.z),s=t.dot(St),c=n.dot(St),l=r.dot(St);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wt=new lt,Tt=new N,Et=new N,Dt=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wt.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tt.subVectors(e,this.center);let t=Tt.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Tt,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Et.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tt.copy(e.center).add(Et)),this.expandByPoint(Tt.copy(e.center).sub(Et))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ot=new N,kt=new N,At=new N,jt=new N,Mt=new N,Nt=new N,Pt=new N,Ft=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ot)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ot.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ot.copy(this.origin).addScaledVector(this.direction,t),Ot.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){kt.copy(e).add(t).multiplyScalar(.5),At.copy(t).sub(e).normalize(),jt.copy(this.origin).sub(kt);let i=e.distanceTo(t)*.5,a=-this.direction.dot(At),o=jt.dot(this.direction),s=-jt.dot(At),c=jt.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(kt).addScaledVector(At,d),f}intersectSphere(e,t){Ot.subVectors(e.center,this.origin);let n=Ot.dot(this.direction),r=Ot.dot(Ot)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ot)!==null}intersectTriangle(e,t,n,r,i){Mt.subVectors(t,e),Nt.subVectors(n,e),Pt.crossVectors(Mt,Nt);let a=this.direction.dot(Pt),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jt.subVectors(this.origin,e);let s=o*this.direction.dot(Nt.crossVectors(jt,Nt));if(s<0)return null;let c=o*this.direction.dot(Mt.cross(jt));if(c<0||s+c>a)return null;let l=-o*jt.dot(Pt);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Lt.setFromMatrixColumn(e,0).length(),i=1/Lt.setFromMatrixColumn(e,1).length(),a=1/Lt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zt,e,Bt)}lookAt(e,t,n){let r=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Vt.crossVectors(n,Ut),Vt.lengthSq()===0&&(Math.abs(n.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Vt.crossVectors(n,Ut)),Vt.normalize(),Ht.crossVectors(Ut,Vt),r[0]=Vt.x,r[4]=Ht.x,r[8]=Ut.x,r[1]=Vt.y,r[5]=Ht.y,r[9]=Ut.y,r[2]=Vt.z,r[6]=Ht.z,r[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],ee=r[5],E=r[9],te=r[13],ne=r[2],D=r[6],re=r[10],ie=r[14],ae=r[3],oe=r[7],se=r[11],ce=r[15];return i[0]=a*x+o*T+s*ne+c*ae,i[4]=a*S+o*ee+s*D+c*oe,i[8]=a*C+o*E+s*re+c*se,i[12]=a*w+o*te+s*ie+c*ce,i[1]=l*x+u*T+d*ne+f*ae,i[5]=l*S+u*ee+d*D+f*oe,i[9]=l*C+u*E+d*re+f*se,i[13]=l*w+u*te+d*ie+f*ce,i[2]=p*x+m*T+h*ne+g*ae,i[6]=p*S+m*ee+h*D+g*oe,i[10]=p*C+m*E+h*re+g*se,i[14]=p*w+m*te+h*ie+g*ce,i[3]=_*x+v*T+y*ne+b*ae,i[7]=_*S+v*ee+y*D+b*oe,i[11]=_*C+v*E+y*re+b*se,i[15]=_*w+v*te+y*ie+b*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=Lt.set(r[0],r[1],r[2]).length(),a=Lt.set(r[4],r[5],r[6]).length(),o=Lt.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],Rt.copy(this);let s=1/i,c=1/a,l=1/o;return Rt.elements[0]*=s,Rt.elements[1]*=s,Rt.elements[2]*=s,Rt.elements[4]*=c,Rt.elements[5]*=c,Rt.elements[6]*=c,Rt.elements[8]*=l,Rt.elements[9]*=l,Rt.elements[10]*=l,t.setFromRotationMatrix(Rt),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=le){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=le){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Lt=new N,Rt=new It,zt=new N(0,0,0),Bt=new N(1,1,1),Vt=new N,Ht=new N,Ut=new N,Wt=new It,Gt=new ot,Kt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ge(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ge(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gt.setFromEuler(this),this.setFromQuaternion(Gt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER=`XYZ`;var qt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Jt=0,Yt=new N,Xt=new ot,Zt=new It,Qt=new N,$t=new N,en=new N,tn=new ot,nn=new N(1,0,0),rn=new N(0,1,0),an=new N(0,0,1),on={type:`added`},sn={type:`removed`},cn=class e extends ue{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jt++}),this.uuid=he(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new N,n=new Kt,r=new ot,i=new N(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new j}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xt.setFromAxisAngle(e,t),this.quaternion.multiply(Xt),this}rotateOnWorldAxis(e,t){return Xt.setFromAxisAngle(e,t),this.quaternion.premultiply(Xt),this}rotateX(e){return this.rotateOnAxis(nn,e)}rotateY(e){return this.rotateOnAxis(rn,e)}rotateZ(e){return this.rotateOnAxis(an,e)}translateOnAxis(e,t){return Yt.copy(e).applyQuaternion(this.quaternion),this.position.add(Yt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nn,e)}translateY(e){return this.translateOnAxis(rn,e)}translateZ(e){return this.translateOnAxis(an,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qt.copy(e):Qt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),$t.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zt.lookAt($t,Qt,this.up):Zt.lookAt(Qt,$t,this.up),this.quaternion.setFromRotationMatrix(Zt),r&&(Zt.extractRotation(r.matrixWorld),Xt.setFromRotationMatrix(Zt),this.quaternion.premultiply(Xt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(on)):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sn)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zt),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($t,e,en),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($t,tn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++){let n=e[t];n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};cn.DEFAULT_UP=new N(0,1,0),cn.DEFAULT_MATRIX_AUTO_UPDATE=!0,cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new N,un=new N,dn=new N,fn=new N,pn=new N,mn=new N,hn=new N,gn=new N,_n=new N,vn=new N,yn=!1,bn=class e{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ln.subVectors(e,t),r.cross(ln);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ln.subVectors(r,t),un.subVectors(n,t),dn.subVectors(e,t);let a=ln.dot(ln),o=ln.dot(un),s=ln.dot(dn),c=un.dot(un),l=un.dot(dn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fn)!==null&&fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getUV(e,t,n,r,i,a,o,s){return yn===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),yn=!0),this.getInterpolation(e,t,n,r,i,a,o,s)}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,fn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,fn.x),s.addScaledVector(a,fn.y),s.addScaledVector(o,fn.z),s)}static isFrontFacing(e,t,n,r){return ln.subVectors(n,t),un.subVectors(e,t),ln.cross(un).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),un.subVectors(this.a,this.b),ln.cross(un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,r,i,a){return yn===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),yn=!0),e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;pn.subVectors(r,n),mn.subVectors(i,n),gn.subVectors(e,n);let s=pn.dot(gn),c=mn.dot(gn);if(s<=0&&c<=0)return t.copy(n);_n.subVectors(e,r);let l=pn.dot(_n),u=mn.dot(_n);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(pn,a);vn.subVectors(e,i);let f=pn.dot(vn),p=mn.dot(vn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(mn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return hn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(hn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(pn,a).addScaledVector(mn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Cn={h:0,s:0,l:0};function wn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var P=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=E){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,M.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=M.workingColorSpace){return this.r=e,this.g=t,this.b=n,M.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=M.workingColorSpace){if(e=_e(e,1),t=ge(t,0,1),n=ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wn(i,r,e+1/3),this.g=wn(i,r,e),this.b=wn(i,r,e-1/3)}return M.toWorkingColorSpace(this,r),this}setStyle(e,t=E){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=E){let n=xn[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ke(e.r),this.g=Ke(e.g),this.b=Ke(e.b),this}copyLinearToSRGB(e){return this.r=qe(e.r),this.g=qe(e.g),this.b=qe(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=E){return M.fromWorkingColorSpace(Tn.copy(this),e),Math.round(ge(Tn.r*255,0,255))*65536+Math.round(ge(Tn.g*255,0,255))*256+Math.round(ge(Tn.b*255,0,255))}getHexString(e=E){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=M.workingColorSpace){M.fromWorkingColorSpace(Tn.copy(this),t);let n=Tn.r,r=Tn.g,i=Tn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=M.workingColorSpace){return M.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=E){M.fromWorkingColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,r=Tn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(Cn);let n=be(Sn.h,Cn.h,t),r=be(Sn.s,Cn.s,t),i=be(Sn.l,Cn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new P;P.NAMES=xn;var En=0,Dn=class extends ue{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=he(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new P(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oe,this.stencilZFail=oe,this.stencilZPass=oe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},On=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new P(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kn=new N,An=new A,jn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=se,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=d,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn(`THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead.`),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXY(t,An.x,An.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix3(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ne(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ne(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ne(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ne(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ne(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pe(t,this.array),n=Pe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Pe(t,this.array),n=Pe(n,this.array),r=Pe(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Pe(t,this.array),n=Pe(n,this.array),r=Pe(r,this.array),i=Pe(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},Mn=class extends jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Nn=class extends jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Pn=class extends jn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fn=0,In=new It,Ln=new cn,Rn=new N,zn=new lt,Bn=new lt,Vn=new N,Hn=class e extends ue{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fn++}),this.uuid=he(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Le(e)?Nn:Mn)(e,1):e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new j().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Ln.lookAt(e),Ln.updateMatrix(),this.applyMatrix4(Ln.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rn).negate(),this.translate(Rn.x,Rn.y,Rn.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute(`position`,new Pn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];zn.setFromBufferAttribute(n),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingSphere.set(new N,1/0);else if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Bn.setFromBufferAttribute(n),this.morphTargetsRelative?(Vn.addVectors(zn.min,Bn.min),zn.expandByPoint(Vn),Vn.addVectors(zn.max,Bn.max),zn.expandByPoint(Vn)):(zn.expandByPoint(Bn.min),zn.expandByPoint(Bn.max))}zn.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Vn.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Vn));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Vn.fromBufferAttribute(a,t),o&&(Rn.fromBufferAttribute(e,t),Vn.add(Rn)),r=Math.max(r,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=e.array,r=t.position.array,i=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new jn(new Float32Array(4*o),4));let s=this.getAttribute(`tangent`).array,c=[],l=[];for(let e=0;e<o;e++)c[e]=new N,l[e]=new N;let u=new N,d=new N,f=new N,p=new A,m=new A,h=new A,g=new N,_=new N;function v(e,t,n){u.fromArray(r,e*3),d.fromArray(r,t*3),f.fromArray(r,n*3),p.fromArray(a,e*2),m.fromArray(a,t*2),h.fromArray(a,n*2),d.sub(u),f.sub(u),m.sub(p),h.sub(p);let i=1/(m.x*h.y-h.x*m.y);isFinite(i)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(i),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(i),c[e].add(g),c[t].add(g),c[n].add(g),l[e].add(_),l[t].add(_),l[n].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)v(n[e+0],n[e+1],n[e+2])}let b=new N,x=new N,S=new N,C=new N;function w(e){S.fromArray(i,e*3),C.copy(S);let t=c[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),x.crossVectors(C,t);let n=x.dot(l[e])<0?-1:1;s[e*4]=b.x,s[e*4+1]=b.y,s[e*4+2]=b.z,s[e*4+3]=n}for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)w(n[e+0]),w(n[e+1]),w(n[e+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new jn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new N,i=new N,a=new N,o=new N,s=new N,c=new N,l=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vn.fromBufferAttribute(e,t),Vn.normalize(),e.setXYZ(t,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new jn(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Un=new It,Wn=new Ft,Gn=new Dt,Kn=new N,qn=new N,Jn=new N,Yn=new N,Xn=new N,Zn=new N,Qn=new A,$n=new A,er=new A,tr=new N,nr=new N,rr=new N,ir=new N,ar=new N,or=class extends cn{constructor(e=new Hn,t=new On){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Zn.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Xn.fromBufferAttribute(s,e),a?Zn.addScaledVector(Xn,r):Zn.addScaledVector(Xn.sub(t),r))}t.add(Zn)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gn.copy(n.boundingSphere),Gn.applyMatrix4(i),Wn.copy(e.ray).recast(e.near),Gn.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(Gn,Kn)===null||Wn.origin.distanceToSquared(Kn)>(e.far-e.near)**2)||(Un.copy(i).invert(),Wn.copy(e.ray).applyMatrix4(Un),(n.boundingBox===null||Wn.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Wn)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=cr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=cr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=cr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=cr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function sr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ar.copy(s),ar.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ar);return l<n.near||l>n.far?null:{distance:l,point:ar.clone(),object:e}}function cr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,qn),e.getVertexPosition(c,Jn),e.getVertexPosition(l,Yn);let u=sr(e,t,n,r,qn,Jn,Yn,ir);if(u){i&&(Qn.fromBufferAttribute(i,s),$n.fromBufferAttribute(i,c),er.fromBufferAttribute(i,l),u.uv=bn.getInterpolation(ir,qn,Jn,Yn,Qn,$n,er,new A)),a&&(Qn.fromBufferAttribute(a,s),$n.fromBufferAttribute(a,c),er.fromBufferAttribute(a,l),u.uv1=bn.getInterpolation(ir,qn,Jn,Yn,Qn,$n,er,new A),u.uv2=u.uv1),o&&(tr.fromBufferAttribute(o,s),nr.fromBufferAttribute(o,c),rr.fromBufferAttribute(o,l),u.normal=bn.getInterpolation(ir,qn,Jn,Yn,tr,nr,rr,new N),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let e={a:s,b:c,c:l,normal:new N,materialIndex:0};bn.getNormal(qn,Jn,Yn,e.normal),u.face=e}return u}var lr=class e extends Hn{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Pn(c,3)),this.setAttribute(`normal`,new Pn(l,3)),this.setAttribute(`uv`,new Pn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,ee=0,E=new N;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)E[e]=(s*v-b)*r,E[t]=o*i,E[n]=S,c.push(E.x,E.y,E.z),E[e]=0,E[t]=0,E[n]=m>0?1:-1,l.push(E.x,E.y,E.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),ee+=6}o.addGroup(f,ee,_),f+=ee,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ur(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function dr(e){let t={};for(let n=0;n<e.length;n++){let r=ur(e[n]);for(let e in r)t[e]=r[e]}return t}function fr(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function pr(e){return e.getRenderTarget()===null?e.outputColorSpace:M.workingColorSpace}var mr={clone:ur,merge:dr},hr=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_r=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hr,this.fragmentShader=gr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=fr(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vr=class extends cn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=le}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yr=class extends vr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=me*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pe*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return me*2*Math.atan(Math.tan(pe*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pe*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},br=-90,xr=1,Sr=class extends cn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yr(br,xr,e,t);r.layers=this.layers,this.add(r);let i=new yr(br,xr,e,t);i.layers=this.layers,this.add(i);let a=new yr(br,xr,e,t);a.layers=this.layers,this.add(a);let o=new yr(br,xr,e,t);o.layers=this.layers,this.add(o);let s=new yr(br,xr,e,t);s.layers=this.layers,this.add(s);let c=new yr(br,xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cr=class extends et{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wr=class extends rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Ve(`THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace.`),t.colorSpace=t.encoding===3001?E:``),this.texture=new Cr(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?o:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new lr(5,5,5),i=new _r({name:`CubemapFromEquirect`,uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new or(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Sr(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Tr=new N,Er=new N,Dr=new j,Or=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Tr.subVectors(n,t).cross(Er.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Tr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dr.getNormalMatrix(e),r=this.coplanarPoint(Tr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},kr=new Dt,Ar=new N,jr=class{constructor(e=new Or,t=new Or,n=new Or,r=new Or,i=new Or,a=new Or){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=le){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){return kr.center.set(0,0,0),kr.radius=.7071067811865476,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ar.x=r.normal.x>0?e.max.x:e.min.x,Ar.y=r.normal.y>0?e.max.y:e.min.y,Ar.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mr(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Nr(e,t){let n=t.isWebGL2,r=new WeakMap;function i(t,r){let i=t.array,a=t.usage,o=i.byteLength,s=e.createBuffer();e.bindBuffer(r,s),e.bufferData(r,i,a),t.onUploadCallback();let c;if(i instanceof Float32Array)c=e.FLOAT;else if(i instanceof Uint16Array){if(t.isFloat16BufferAttribute){if(n)c=e.HALF_FLOAT;else throw Error(`THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.`)}else c=e.UNSIGNED_SHORT}else if(i instanceof Int16Array)c=e.SHORT;else if(i instanceof Uint32Array)c=e.UNSIGNED_INT;else if(i instanceof Int32Array)c=e.INT;else if(i instanceof Int8Array)c=e.BYTE;else if(i instanceof Uint8Array)c=e.UNSIGNED_BYTE;else if(i instanceof Uint8ClampedArray)c=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+i);return{buffer:s,type:c,bytesPerElement:i.BYTES_PER_ELEMENT,version:t.version,size:o}}function a(t,r,i){let a=r.array,o=r._updateRange,s=r.updateRanges;if(e.bindBuffer(i,t),o.count===-1&&s.length===0&&e.bufferSubData(i,0,a),s.length!==0){for(let t=0,r=s.length;t<r;t++){let r=s[t];n?e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a,r.start,r.count):e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a.subarray(r.start,r.start+r.count))}r.clearUpdateRanges()}o.count!==-1&&(n?e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a,o.offset,o.count):e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a.subarray(o.offset,o.offset+o.count)),o.count=-1),r.onUploadCallback()}function o(e){return e.isInterleavedBufferAttribute&&(e=e.data),r.get(e)}function s(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=r.get(t);n&&(e.deleteBuffer(n.buffer),r.delete(t))}function c(e,t){if(e.isGLBufferAttribute){let t=r.get(e);(!t||t.version<e.version)&&r.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}e.isInterleavedBufferAttribute&&(e=e.data);let n=r.get(e);if(n===void 0)r.set(e,i(e,t));else if(n.version<e.version){if(n.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);a(n.buffer,e,t),n.version=e.version}}return{get:o,remove:s,update:c}}var Pr=class e extends Hn{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Pn(p,3)),this.setAttribute(`normal`,new Pn(m,3)),this.setAttribute(`uv`,new Pn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},F={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,lights_fragment_begin:`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},I={common:{diffuse:{value:new P(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new j},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new j}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new j}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new j}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new j},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new j},normalScale:{value:new A(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new j},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new j}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new j}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new j}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new P(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new P(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0},uvTransform:{value:new j}},sprite:{diffuse:{value:new P(16777215)},opacity:{value:1},center:{value:new A(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new j},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0}}},Fr={basic:{uniforms:dr([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.fog]),vertexShader:F.meshbasic_vert,fragmentShader:F.meshbasic_frag},lambert:{uniforms:dr([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new P(0)}}]),vertexShader:F.meshlambert_vert,fragmentShader:F.meshlambert_frag},phong:{uniforms:dr([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new P(0)},specular:{value:new P(1118481)},shininess:{value:30}}]),vertexShader:F.meshphong_vert,fragmentShader:F.meshphong_frag},standard:{uniforms:dr([I.common,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.roughnessmap,I.metalnessmap,I.fog,I.lights,{emissive:{value:new P(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:F.meshphysical_vert,fragmentShader:F.meshphysical_frag},toon:{uniforms:dr([I.common,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.gradientmap,I.fog,I.lights,{emissive:{value:new P(0)}}]),vertexShader:F.meshtoon_vert,fragmentShader:F.meshtoon_frag},matcap:{uniforms:dr([I.common,I.bumpmap,I.normalmap,I.displacementmap,I.fog,{matcap:{value:null}}]),vertexShader:F.meshmatcap_vert,fragmentShader:F.meshmatcap_frag},points:{uniforms:dr([I.points,I.fog]),vertexShader:F.points_vert,fragmentShader:F.points_frag},dashed:{uniforms:dr([I.common,I.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:F.linedashed_vert,fragmentShader:F.linedashed_frag},depth:{uniforms:dr([I.common,I.displacementmap]),vertexShader:F.depth_vert,fragmentShader:F.depth_frag},normal:{uniforms:dr([I.common,I.bumpmap,I.normalmap,I.displacementmap,{opacity:{value:1}}]),vertexShader:F.meshnormal_vert,fragmentShader:F.meshnormal_frag},sprite:{uniforms:dr([I.sprite,I.fog]),vertexShader:F.sprite_vert,fragmentShader:F.sprite_frag},background:{uniforms:{uvTransform:{value:new j},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:F.background_vert,fragmentShader:F.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:F.backgroundCube_vert,fragmentShader:F.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:F.cube_vert,fragmentShader:F.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:F.equirect_vert,fragmentShader:F.equirect_frag},distanceRGBA:{uniforms:dr([I.common,I.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:F.distanceRGBA_vert,fragmentShader:F.distanceRGBA_frag},shadow:{uniforms:dr([I.lights,I.fog,{color:{value:new P(0)},opacity:{value:1}}]),vertexShader:F.shadow_vert,fragmentShader:F.shadow_frag}};Fr.physical={uniforms:dr([Fr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new j},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new j},clearcoatNormalScale:{value:new A(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new j},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new j},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new j},sheen:{value:0},sheenColor:{value:new P(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new j},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new j},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new j},transmissionSamplerSize:{value:new A},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new j},attenuationDistance:{value:0},attenuationColor:{value:new P(0)},specularColor:{value:new P(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new j},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new j},anisotropyVector:{value:new A},anisotropyMap:{value:null},anisotropyMapTransform:{value:new j}}]),vertexShader:F.meshphysical_vert,fragmentShader:F.meshphysical_frag};var Ir={r:0,b:0,g:0};function Lr(e,t,n,r,i,a,o){let s=new P(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(a,m){let g=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?n:t).get(_)),_===null?h(s,c):_&&_.isColor&&(h(_,1),g=!0);let v=e.xr.getEnvironmentBlendMode();v===`additive`?r.buffers.color.setClear(0,0,0,1,o):v===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||g)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),_&&(_.isCubeTexture||_.mapping===306)?(u===void 0&&(u=new or(new lr(1,1,1),new _r({name:`BackgroundCubeMaterial`,uniforms:ur(Fr.backgroundCube.uniforms),vertexShader:Fr.backgroundCube.vertexShader,fragmentShader:Fr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=M.getTransfer(_.colorSpace)!==ie,(d!==_||f!==_.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),u.layers.enableAll(),a.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new or(new Pr(2,2),new _r({name:`BackgroundMaterial`,uniforms:ur(Fr.background.uniforms),vertexShader:Fr.background.vertexShader,fragmentShader:Fr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=M.getTransfer(_.colorSpace)!==ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),l.layers.enableAll(),a.unshift(l,l.geometry,l.material,0,0,null))}function h(t,n){t.getRGB(Ir,pr(e)),r.buffers.color.setClear(Ir.r,Ir.g,Ir.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:m}}function Rr(e,t,n,r){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a=r.isWebGL2?null:t.get(`OES_vertex_array_object`),o=r.isWebGL2||a!==null,s={},c=g(null),l=c,u=!1;function d(t,r,i,a,s){let c=!1;if(o){let e=h(a,i,r);l!==e&&(l=e,p(l.object)),c=_(t,a,i,s),c&&v(t,a,i,s)}else{let e=r.wireframe===!0;(l.geometry!==a.id||l.program!==i.id||l.wireframe!==e)&&(l.geometry=a.id,l.program=i.id,l.wireframe=e,c=!0)}s!==null&&n.update(s,e.ELEMENT_ARRAY_BUFFER),(c||u)&&(u=!1,w(t,r,i,a),s!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(s).buffer))}function f(){return r.isWebGL2?e.createVertexArray():a.createVertexArrayOES()}function p(t){return r.isWebGL2?e.bindVertexArray(t):a.bindVertexArrayOES(t)}function m(t){return r.isWebGL2?e.deleteVertexArray(t):a.deleteVertexArrayOES(t)}function h(e,t,n){let r=n.wireframe===!0,i=s[e.id];i===void 0&&(i={},s[e.id]=i);let a=i[t.id];a===void 0&&(a={},i[t.id]=a);let o=a[r];return o===void 0&&(o=g(f()),a[r]=o),o}function g(e){let t=[],n=[],r=[];for(let e=0;e<i;e++)t[e]=0,n[e]=0,r[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:n,attributeDivisors:r,object:e,attributes:{},index:null}}function _(e,t,n,r){let i=l.attributes,a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=i[t],r=a[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;o++}return l.attributesNum!==o||l.index!==r}function v(e,t,n,r){let i={},a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=a[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,o++}l.attributes=i,l.attributesNum=o,l.index=r}function y(){let e=l.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function b(e){x(e,0)}function x(n,i){let a=l.newAttributes,o=l.enabledAttributes,s=l.attributeDivisors;a[n]=1,o[n]===0&&(e.enableVertexAttribArray(n),o[n]=1),s[n]!==i&&((r.isWebGL2?e:t.get(`ANGLE_instanced_arrays`))[r.isWebGL2?`vertexAttribDivisor`:`vertexAttribDivisorANGLE`](n,i),s[n]=i)}function S(){let t=l.newAttributes,n=l.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function C(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function w(i,a,o,s){if(r.isWebGL2===!1&&(i.isInstancedMesh||s.isInstancedBufferGeometry)&&t.get(`ANGLE_instanced_arrays`)===null)return;y();let c=s.attributes,l=o.getAttributes(),u=a.defaultAttributeValues;for(let t in l){let a=l[t];if(a.location>=0){let o=c[t];if(o===void 0&&(t===`instanceMatrix`&&i.instanceMatrix&&(o=i.instanceMatrix),t===`instanceColor`&&i.instanceColor&&(o=i.instanceColor)),o!==void 0){let t=o.normalized,c=o.itemSize,l=n.get(o);if(l===void 0)continue;let u=l.buffer,d=l.type,f=l.bytesPerElement,p=r.isWebGL2===!0&&(d===e.INT||d===e.UNSIGNED_INT||o.gpuType===1013);if(o.isInterleavedBufferAttribute){let n=o.data,r=n.stride,l=o.offset;if(n.isInstancedInterleavedBuffer){for(let e=0;e<a.locationSize;e++)x(a.location+e,n.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let e=0;e<a.locationSize;e++)b(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)C(a.location+e,c/a.locationSize,d,t,r*f,(l+c/a.locationSize*e)*f,p)}else{if(o.isInstancedBufferAttribute){for(let e=0;e<a.locationSize;e++)x(a.location+e,o.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=o.meshPerAttribute*o.count)}else for(let e=0;e<a.locationSize;e++)b(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)C(a.location+e,c/a.locationSize,d,t,c*f,c/a.locationSize*e*f,p)}}else if(u!==void 0){let n=u[t];if(n!==void 0)switch(n.length){case 2:e.vertexAttrib2fv(a.location,n);break;case 3:e.vertexAttrib3fv(a.location,n);break;case 4:e.vertexAttrib4fv(a.location,n);break;default:e.vertexAttrib1fv(a.location,n)}}}}S()}function T(){te();for(let e in s){let t=s[e];for(let e in t){let n=t[e];for(let e in n)m(n[e].object),delete n[e];delete t[e]}delete s[e]}}function ee(e){if(s[e.id]===void 0)return;let t=s[e.id];for(let e in t){let n=t[e];for(let e in n)m(n[e].object),delete n[e];delete t[e]}delete s[e.id]}function E(e){for(let t in s){let n=s[t];if(n[e.id]===void 0)continue;let r=n[e.id];for(let e in r)m(r[e].object),delete r[e];delete n[e.id]}}function te(){ne(),u=!0,l!==c&&(l=c,p(l.object))}function ne(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:te,resetDefaultState:ne,dispose:T,releaseStatesOfGeometry:ee,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:b,disableUnusedAttributes:S}}function zr(e,t,n,r){let i=r.isWebGL2,a;function o(e){a=e}function s(t,r){e.drawArrays(a,t,r),n.update(r,a,1)}function c(r,o,s){if(s===0)return;let c,l;if(i)c=e,l=`drawArraysInstanced`;else if(c=t.get(`ANGLE_instanced_arrays`),l=`drawArraysInstancedANGLE`,c===null){console.error(`THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}c[l](a,r,o,s),n.update(o,a,s)}function l(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t],r[t]);else{o.multiDrawArraysWEBGL(a,e,0,r,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}this.setMode=o,this.render=s,this.renderInstances=c,this.renderMultiDraw=l}function Br(e,t,n){let r;function i(){if(r!==void 0)return r;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);r=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=typeof WebGL2RenderingContext<`u`&&e.constructor.name===`WebGL2RenderingContext`,s=n.precision===void 0?`highp`:n.precision,c=a(s);c!==s&&(console.warn(`THREE.WebGLRenderer:`,s,`not supported, using`,c,`instead.`),s=c);let l=o||t.has(`WEBGL_draw_buffers`),u=n.logarithmicDepthBuffer===!0,d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,b=o||t.has(`OES_texture_float`),x=y&&b,S=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:a,precision:s,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:x,maxSamples:S}}function Vr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Or,s=new j,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Hr(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}{let a=r.image;if(a&&a.height>0){let o=new wr(a.height/2);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Ur=class extends vr{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wr=4,Gr=[.125,.215,.35,.446,.526,.582],Kr=20,qr=new Ur,Jr=new P,Yr=null,Xr=0,Zr=0,Qr=(1+Math.sqrt(5))/2,$r=1/Qr,ei=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,Qr,$r),new N(0,Qr,-$r),new N($r,0,Qr),new N(-$r,0,Qr),new N(Qr,$r,0),new N(-Qr,$r,0)],ti=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Yr=this._renderer.getRenderTarget(),Xr=this._renderer.getActiveCubeFace(),Zr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=si(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oi(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yr,Xr,Zr),e.scissorTest=!1,ii(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yr=this._renderer.getRenderTarget(),Xr=this._renderer.getActiveCubeFace(),Zr=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:f,format:m,colorSpace:te,depthBuffer:!1},r=ri(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ri(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ni(r)),this._blurMaterial=ai(r,e,t)}return r}_compileMaterial(e){let t=new or(this._lodPlanes[0],e);this._renderer.compile(t,qr)}_sceneToCubeUV(e,t,n,r){let i=new yr(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(Jr),s.toneMapping=0,s.autoClear=!1;let u=new On({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new or(new lr,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(Jr),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;ii(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=si()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oi());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new or(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;ii(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,qr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let t=1;t<this._lodPlanes.length;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),r=ei[(t-1)%ei.length];this._blur(e,t-1,t,n,r)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new or(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Kr;m>Kr&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kr}`);let h=[],g=0;for(let e=0;e<Kr;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];ii(t,3*v*(r>_-Wr?r-_+Wr:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,qr)}};function ni(e){let t=[],n=[],r=[],i=e,a=e-Wr+1+Gr.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Wr?s=Gr[o-e+Wr-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Hn;h.setAttribute(`position`,new jn(f,3)),h.setAttribute(`uv`,new jn(p,2)),h.setAttribute(`faceIndex`,new jn(m,1)),t.push(h),i>Wr&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function ri(e,t,n){let r=new rt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function ii(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function ai(e,t,n){let r=new Float32Array(Kr),i=new N(0,1,0);return new _r({name:`SphericalGaussianBlur`,defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ci(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function oi(){return new _r({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:ci(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function si(){return new _r({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ci(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ci(){return`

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
	`}function li(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let i=t.get(r);return n===null&&(n=new ti(e)),i=s?n.fromEquirectangular(r,i):n.fromCubemap(r,i),t.set(r,i),i.texture}if(t.has(r))return t.get(r).texture;{let o=r.image;if(s&&o&&o.height>0||c&&o&&i(o)){n===null&&(n=new ti(e));let i=s?n.fromEquirectangular(r):n.fromCubemap(r);return t.set(r,i),r.addEventListener(`dispose`,a),i.texture}return null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function ui(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(e){e.isWebGL2?(n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`)):(n(`WEBGL_depth_texture`),n(`OES_texture_float`),n(`OES_texture_half_float`),n(`OES_texture_half_float_linear`),n(`OES_standard_derivatives`),n(`OES_element_index_uint`),n(`OES_vertex_array_object`),n(`ANGLE_instanced_arrays`)),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`)},get:function(e){let t=n(e);return t===null&&console.warn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function di(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(Le(n)?Nn:Mn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function fi(e,t,n,r){let i=r.isWebGL2,a;function o(e){a=e}let s,c;function l(e){s=e.type,c=e.bytesPerElement}function u(t,r){e.drawElements(a,r,s,t*c),n.update(r,a,1)}function d(r,o,l){if(l===0)return;let u,d;if(i)u=e,d=`drawElementsInstanced`;else if(u=t.get(`ANGLE_instanced_arrays`),d=`drawElementsInstancedANGLE`,u===null){console.error(`THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}u[d](a,o,s,r*c,l),n.update(o,a,l)}function f(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t]/c,r[t]);else{o.multiDrawElementsWEBGL(a,r,0,s,e,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function pi(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function mi(e,t){return e[0]-t[0]}function hi(e,t){return Math.abs(t[1])-Math.abs(e[1])}function gi(e,t,n){let r={},i=new Float32Array(8),a=new WeakMap,o=new tt,s=[];for(let e=0;e<8;e++)s[e]=[e,0];function c(c,l,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let r=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,i=r===void 0?0:r.length,s=a.get(l);if(s===void 0||s.count!==i){s!==void 0&&s.texture.dispose();let e=l.morphAttributes.position!==void 0,n=l.morphAttributes.normal!==void 0,r=l.morphAttributes.color!==void 0,c=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],f=l.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),r===!0&&(p=3);let m=l.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*i),_=new it(g,m,h,i);_.type=d,_.needsUpdate=!0;let v=p*4;for(let t=0;t<i;t++){let i=c[t],a=u[t],s=f[t],l=m*h*4*t;for(let t=0;t<i.count;t++){let c=t*v;e===!0&&(o.fromBufferAttribute(i,t),g[l+c+0]=o.x,g[l+c+1]=o.y,g[l+c+2]=o.z,g[l+c+3]=0),n===!0&&(o.fromBufferAttribute(a,t),g[l+c+4]=o.x,g[l+c+5]=o.y,g[l+c+6]=o.z,g[l+c+7]=0),r===!0&&(o.fromBufferAttribute(s,t),g[l+c+8]=o.x,g[l+c+9]=o.y,g[l+c+10]=o.z,g[l+c+11]=s.itemSize===4?o.w:1)}}s={count:i,texture:_,size:new A(m,h)},a.set(l,s);function y(){_.dispose(),a.delete(l),l.removeEventListener(`dispose`,y)}l.addEventListener(`dispose`,y)}let c=0;for(let e=0;e<f.length;e++)c+=f[e];let p=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,p),u.getUniforms().setValue(e,`morphTargetInfluences`,f),u.getUniforms().setValue(e,`morphTargetsTexture`,s.texture,n),u.getUniforms().setValue(e,`morphTargetsTextureSize`,s.size)}else{let t=f===void 0?0:f.length,n=r[l.id];if(n===void 0||n.length!==t){n=[];for(let e=0;e<t;e++)n[e]=[e,0];r[l.id]=n}for(let e=0;e<t;e++){let t=n[e];t[0]=e,t[1]=f[e]}n.sort(hi);for(let e=0;e<8;e++)e<t&&n[e][1]?(s[e][0]=n[e][0],s[e][1]=n[e][1]):(s[e][0]=2**53-1,s[e][1]=0);s.sort(mi);let a=l.morphAttributes.position,o=l.morphAttributes.normal,c=0;for(let e=0;e<8;e++){let t=s[e],n=t[0],r=t[1];n!==2**53-1&&r?(a&&l.getAttribute(`morphTarget`+e)!==a[n]&&l.setAttribute(`morphTarget`+e,a[n]),o&&l.getAttribute(`morphNormal`+e)!==o[n]&&l.setAttribute(`morphNormal`+e,o[n]),i[e]=r,c+=r):(a&&l.hasAttribute(`morphTarget`+e)===!0&&l.deleteAttribute(`morphTarget`+e),o&&l.hasAttribute(`morphNormal`+e)===!0&&l.deleteAttribute(`morphNormal`+e),i[e]=0)}let d=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,d),u.getUniforms().setValue(e,`morphTargetInfluences`,i)}}return{update:c}}function _i(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var vi=class extends et{constructor(e,t,n,i,a,o,s,c,l,d){if(d=d===void 0?h:d,d!==1026&&d!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&d===1026&&(n=u),n===void 0&&d===1027&&(n=p),super(null,i,a,o,s,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s===void 0?r:s,this.minFilter=c===void 0?r:c,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yi=new et,bi=new vi(1,1);bi.compareFunction=515;var xi=new it,Si=new at,Ci=new Cr,wi=[],Ti=[],Ei=new Float32Array(16),Di=new Float32Array(9),Oi=new Float32Array(4);function ki(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wi[i];if(a===void 0&&(a=new Float32Array(i),wi[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ai(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ji(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Mi(e,t){let n=Ti[t];n===void 0&&(n=new Int32Array(t),Ti[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ni(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Pi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ai(n,t))return;e.uniform2fv(this.addr,t),ji(n,t)}}function Fi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ai(n,t))return;e.uniform3fv(this.addr,t),ji(n,t)}}function Ii(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ai(n,t))return;e.uniform4fv(this.addr,t),ji(n,t)}}function Li(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ai(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ji(n,t)}else{if(Ai(n,r))return;Oi.set(r),e.uniformMatrix2fv(this.addr,!1,Oi),ji(n,r)}}function Ri(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ai(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ji(n,t)}else{if(Ai(n,r))return;Di.set(r),e.uniformMatrix3fv(this.addr,!1,Di),ji(n,r)}}function zi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ai(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ji(n,t)}else{if(Ai(n,r))return;Ei.set(r),e.uniformMatrix4fv(this.addr,!1,Ei),ji(n,r)}}function Bi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Vi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ai(n,t))return;e.uniform2iv(this.addr,t),ji(n,t)}}function Hi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ai(n,t))return;e.uniform3iv(this.addr,t),ji(n,t)}}function Ui(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ai(n,t))return;e.uniform4iv(this.addr,t),ji(n,t)}}function Wi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Gi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ai(n,t))return;e.uniform2uiv(this.addr,t),ji(n,t)}}function Ki(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ai(n,t))return;e.uniform3uiv(this.addr,t),ji(n,t)}}function qi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ai(n,t))return;e.uniform4uiv(this.addr,t),ji(n,t)}}function Ji(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a=this.type===e.SAMPLER_2D_SHADOW?bi:yi;n.setTexture2D(t||a,i)}function Yi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Si,i)}function Xi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ci,i)}function Zi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xi,i)}function Qi(e){switch(e){case 5126:return Ni;case 35664:return Pi;case 35665:return Fi;case 35666:return Ii;case 35674:return Li;case 35675:return Ri;case 35676:return zi;case 5124:case 35670:return Bi;case 35667:case 35671:return Vi;case 35668:case 35672:return Hi;case 35669:case 35673:return Ui;case 5125:return Wi;case 36294:return Gi;case 36295:return Ki;case 36296:return qi;case 35678:case 36198:case 36298:case 36306:case 35682:return Ji;case 35679:case 36299:case 36307:return Yi;case 35680:case 36300:case 36308:case 36293:return Xi;case 36289:case 36303:case 36311:case 36292:return Zi}}function $i(e,t){e.uniform1fv(this.addr,t)}function ea(e,t){let n=ki(t,this.size,2);e.uniform2fv(this.addr,n)}function ta(e,t){let n=ki(t,this.size,3);e.uniform3fv(this.addr,n)}function na(e,t){let n=ki(t,this.size,4);e.uniform4fv(this.addr,n)}function ra(e,t){let n=ki(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ia(e,t){let n=ki(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function aa(e,t){let n=ki(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function oa(e,t){e.uniform1iv(this.addr,t)}function sa(e,t){e.uniform2iv(this.addr,t)}function ca(e,t){e.uniform3iv(this.addr,t)}function la(e,t){e.uniform4iv(this.addr,t)}function ua(e,t){e.uniform1uiv(this.addr,t)}function da(e,t){e.uniform2uiv(this.addr,t)}function fa(e,t){e.uniform3uiv(this.addr,t)}function pa(e,t){e.uniform4uiv(this.addr,t)}function ma(e,t,n){let r=this.cache,i=t.length,a=Mi(n,i);Ai(r,a)||(e.uniform1iv(this.addr,a),ji(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||yi,a[e])}function ha(e,t,n){let r=this.cache,i=t.length,a=Mi(n,i);Ai(r,a)||(e.uniform1iv(this.addr,a),ji(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Si,a[e])}function ga(e,t,n){let r=this.cache,i=t.length,a=Mi(n,i);Ai(r,a)||(e.uniform1iv(this.addr,a),ji(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ci,a[e])}function _a(e,t,n){let r=this.cache,i=t.length,a=Mi(n,i);Ai(r,a)||(e.uniform1iv(this.addr,a),ji(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xi,a[e])}function va(e){switch(e){case 5126:return $i;case 35664:return ea;case 35665:return ta;case 35666:return na;case 35674:return ra;case 35675:return ia;case 35676:return aa;case 5124:case 35670:return oa;case 35667:case 35671:return sa;case 35668:case 35672:return ca;case 35669:case 35673:return la;case 5125:return ua;case 36294:return da;case 36295:return fa;case 36296:return pa;case 35678:case 36198:case 36298:case 36306:case 35682:return ma;case 35679:case 36299:case 36307:return ha;case 35680:case 36300:case 36308:case 36293:return ga;case 36289:case 36303:case 36311:case 36292:return _a}}var ya=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qi(t.type)}},ba=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=va(t.type)}},xa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Sa=/(\w+)(\])?(\[|\.)?/g;function Ca(e,t){e.seq.push(t),e.map[t.id]=t}function wa(e,t,n){let r=e.name,i=r.length;for(Sa.lastIndex=0;;){let a=Sa.exec(r),o=Sa.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ca(n,l===void 0?new ya(s,e,t):new ba(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new xa(s),Ca(n,e)),n=e}}}var Ta=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);wa(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ea(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Da=37297,Oa=0;function ka(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}function Aa(e){let t=M.getPrimaries(M.workingColorSpace),n=M.getPrimaries(e),r;switch(t===n?r=``:t===`p3`&&n===`rec709`?r=`LinearDisplayP3ToLinearSRGB`:t===`rec709`&&n===`p3`&&(r=`LinearSRGBToLinearDisplayP3`),e){case te:case D:return[r,`LinearTransferOETF`];case E:case ne:return[r,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space:`,e),[r,`LinearTransferOETF`]}}function ja(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ka(e.getShaderSource(t),r)}return i}function Ma(e,t){let n=Aa(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function Na(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`OptimizedCineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}function Pa(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID===`physical`?`#extension GL_OES_standard_derivatives : enable`:``,(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?`#extension GL_EXT_frag_depth : enable`:``,e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?`#extension GL_EXT_draw_buffers : require`:``,(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?`#extension GL_EXT_shader_texture_lod : enable`:``].filter(Ra).join(`
`)}function Fa(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``].filter(Ra).join(`
`)}function Ia(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function La(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ra(e){return e!==``}function za(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ba(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Va=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ha(e){return e.replace(Va,Wa)}var Ua=new Map([[`encodings_fragment`,`colorspace_fragment`],[`encodings_pars_fragment`,`colorspace_pars_fragment`],[`output_fragment`,`opaque_fragment`]]);function Wa(e,t){let n=F[t];if(n===void 0){let e=Ua.get(t);if(e!==void 0)n=F[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Ha(n)}var Ga=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ka(e){return e.replace(Ga,qa)}function qa(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ja(e){let t=`precision `+e.precision+` float;
precision `+e.precision+` int;`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function Ya(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Xa(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function Za(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function Qa(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function $a(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function eo(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ya(n),l=Xa(n),u=Za(n),d=Qa(n),f=$a(n),p=n.isWebGL2?``:Pa(n),m=Fa(n),h=Ia(a),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Ra).join(`
`),_.length>0&&(_+=`
`),v=[p,`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Ra).join(`
`),v.length>0&&(v+=`
`)):(_=[Ja(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors&&n.isWebGL2?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )`,`	attribute vec3 morphTarget0;`,`	attribute vec3 morphTarget1;`,`	attribute vec3 morphTarget2;`,`	attribute vec3 morphTarget3;`,`	#ifdef USE_MORPHNORMALS`,`		attribute vec3 morphNormal0;`,`		attribute vec3 morphNormal1;`,`		attribute vec3 morphNormal2;`,`		attribute vec3 morphNormal3;`,`	#else`,`		attribute vec3 morphTarget4;`,`		attribute vec3 morphTarget5;`,`		attribute vec3 morphTarget6;`,`		attribute vec3 morphTarget7;`,`	#endif`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ra).join(`
`),v=[p,Ja(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:F.tonemapping_pars_fragment,n.toneMapping===0?``:Na(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,F.colorspace_pars_fragment,Ma(`linearToOutputTexel`,n.outputColorSpace),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ra).join(`
`)),o=Ha(o),o=za(o,n),o=Ba(o,n),s=Ha(s),s=za(s,n),s=Ba(s,n),o=Ka(o),s=Ka(s),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`precision mediump sampler2DArray;`,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`precision mediump sampler2DArray;`,`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,x=y+v+s,S=Ea(i,i.VERTEX_SHADER,b),C=Ea(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g).trim(),r=i.getShaderInfoLog(S).trim(),a=i.getShaderInfoLog(C).trim(),o=!0,s=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,C);else{let e=ja(i,S,`vertex`),t=ja(i,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Program Info Log: `+n+`
`+e+`
`+t)}}else n===``?(r===``||a===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:_},fragmentShader:{log:a,prefix:v}})}i.deleteShader(S),i.deleteShader(C),T=new Ta(i,g),ee=La(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let ee;this.getAttributes=function(){return ee===void 0&&w(this),ee};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(g,Da)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Oa++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var to=0,no=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ro(e),t.set(e,n)),n}},ro=class{constructor(e){this.id=to++,this.code=e,this.usedTimes=0}};function io(e,t,n,r,i,a,o){let s=new qt,c=new no,l=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return e===0?`uv`:`uv${e}`}function g(a,s,l,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,ee=0;y.morphAttributes.position!==void 0&&(ee=1),y.morphAttributes.normal!==void 0&&(ee=2),y.morphAttributes.color!==void 0&&(ee=3);let E,ne,D,re;if(C){let e=Fr[C];E=e.vertexShader,ne=e.fragmentShader}else E=a.vertexShader,ne=a.fragmentShader,c.update(a),D=c.getVertexShaderID(a),re=c.getFragmentShaderID(a);let ie=e.getRenderTarget(),ae=_.isInstancedMesh===!0,oe=_.isBatchedMesh===!0,se=!!a.map,ce=!!a.matcap,le=!!x,ue=!!a.aoMap,de=!!a.lightMap,fe=!!a.bumpMap,pe=!!a.normalMap,me=!!a.displacementMap,he=!!a.emissiveMap,ge=!!a.metalnessMap,_e=!!a.roughnessMap,ve=a.anisotropy>0,ye=a.clearcoat>0,be=a.iridescence>0,xe=a.sheen>0,Se=a.transmission>0,Ce=ve&&!!a.anisotropyMap,O=ye&&!!a.clearcoatMap,we=ye&&!!a.clearcoatNormalMap,Te=ye&&!!a.clearcoatRoughnessMap,Ee=be&&!!a.iridescenceMap,k=be&&!!a.iridescenceThicknessMap,De=xe&&!!a.sheenColorMap,Oe=xe&&!!a.sheenRoughnessMap,ke=!!a.specularMap,Ae=!!a.specularColorMap,je=!!a.specularIntensityMap,Me=Se&&!!a.transmissionMap,Ne=Se&&!!a.thicknessMap,Pe=!!a.gradientMap,Fe=!!a.alphaMap,A=a.alphaTest>0,j=!!a.alphaHash,Ie=!!a.extensions,Le=!!y.attributes.uv1,Re=!!y.attributes.uv2,ze=!!y.attributes.uv3,Be=0;return a.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Be=e.toneMapping),{isWebGL2:u,shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:E,fragmentShader:ne,defines:a.defines,customVertexShaderID:D,customFragmentShaderID:re,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:oe,instancing:ae,instancingColor:ae&&_.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ie===null?e.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:te,map:se,matcap:ce,envMap:le,envMapMode:le&&x.mapping,envMapCubeUVHeight:S,aoMap:ue,lightMap:de,bumpMap:fe,normalMap:pe,displacementMap:f&&me,emissiveMap:he,normalMapObjectSpace:pe&&a.normalMapType===1,normalMapTangentSpace:pe&&a.normalMapType===0,metalnessMap:ge,roughnessMap:_e,anisotropy:ve,anisotropyMap:Ce,clearcoat:ye,clearcoatMap:O,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,iridescence:be,iridescenceMap:Ee,iridescenceThicknessMap:k,sheen:xe,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:Se,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:a.transparent===!1&&a.blending===1,alphaMap:Fe,alphaTest:A,alphaHash:j,combine:a.combine,mapUv:se&&h(a.map.channel),aoMapUv:ue&&h(a.aoMap.channel),lightMapUv:de&&h(a.lightMap.channel),bumpMapUv:fe&&h(a.bumpMap.channel),normalMapUv:pe&&h(a.normalMap.channel),displacementMapUv:me&&h(a.displacementMap.channel),emissiveMapUv:he&&h(a.emissiveMap.channel),metalnessMapUv:ge&&h(a.metalnessMap.channel),roughnessMapUv:_e&&h(a.roughnessMap.channel),anisotropyMapUv:Ce&&h(a.anisotropyMap.channel),clearcoatMapUv:O&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:we&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:k&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:De&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&h(a.sheenRoughnessMap.channel),specularMapUv:ke&&h(a.specularMap.channel),specularColorMapUv:Ae&&h(a.specularColorMap.channel),specularIntensityMapUv:je&&h(a.specularIntensityMap.channel),transmissionMapUv:Me&&h(a.transmissionMap.channel),thicknessMapUv:Ne&&h(a.thicknessMap.channel),alphaMapUv:Fe&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(pe||ve),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,vertexUv1s:Le,vertexUv2s:Re,vertexUv3s:ze,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(se||Fe),fog:!!v,useFog:a.fog===!0,fogExp2:v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:ee,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Be,useLegacyLights:e._useLegacyLights,decodeVideoTexture:se&&a.map.isVideoTexture===!0&&M.getTransfer(a.map.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionDerivatives:Ie&&a.extensions.derivatives===!0,extensionFragDepth:Ie&&a.extensions.fragDepth===!0,extensionDrawBuffers:Ie&&a.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ie&&a.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ie&&a.extensions.clipCullDistance&&r.has(`WEBGL_clip_cull_distance`),rendererExtensionFragDepth:u||r.has(`EXT_frag_depth`),rendererExtensionDrawBuffers:u||r.has(`WEBGL_draw_buffers`),rendererExtensionShaderTextureLod:u||r.has(`EXT_shader_texture_lod`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()}}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.isWebGL2&&s.enable(0),t.supportsVertexTextures&&s.enable(1),t.instancing&&s.enable(2),t.instancingColor&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.skinning&&s.enable(4),t.morphTargets&&s.enable(5),t.morphNormals&&s.enable(6),t.morphColors&&s.enable(7),t.premultipliedAlpha&&s.enable(8),t.shadowMapEnabled&&s.enable(9),t.useLegacyLights&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Fr[t];n=mr.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new eo(e,n,t,a),l.push(r)),r}function S(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:l,dispose:w}}function ao(){let e=new WeakMap;function t(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function n(t){e.delete(t)}function r(t,n,r){e.get(t)[n]=r}function i(){e=new WeakMap}return{get:t,remove:n,update:r,dispose:i}}function oo(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function so(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function co(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||oo),r.length>1&&r.sort(t||so),i.length>1&&i.sort(t||so)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function lo(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new co,e.set(t,[i])):n>=r.length?(i=new co,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function uo(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new N,color:new P};break;case`SpotLight`:n={position:new N,direction:new N,color:new P,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new N,color:new P,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new N,skyColor:new P,groundColor:new P};break;case`RectAreaLight`:n={color:new P,position:new N,halfWidth:new N,halfHeight:new N}}return e[t.id]=n,n}}}function fo(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A};break;case`SpotLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A};break;case`PointLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var po=0;function mo(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ho(e,t){let n=new uo,r=fo(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new N);let a=new N,o=new It,s=new It;function c(a,o){let s=0,c=0,l=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;a.sort(mo);let x=o===!0?Math.PI:1;for(let e=0,t=a.length;e<t;e++){let t=a[e],o=t.color,S=t.intensity,C=t.distance,w=t.shadow&&t.shadow.map?t.shadow.map.texture:null;if(t.isAmbientLight)s+=o.r*S*x,c+=o.g*S*x,l+=o.b*S*x;else if(t.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(t.sh.coefficients[e],S);b++}else if(t.isDirectionalLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,i.directionalShadow[u]=n,i.directionalShadowMap[u]=w,i.directionalShadowMatrix[u]=t.shadow.matrix,h++}i.directional[u]=e,u++}else if(t.isSpotLight){let e=n.get(t);e.position.setFromMatrixPosition(t.matrixWorld),e.color.copy(o).multiplyScalar(S*x),e.distance=C,e.coneCos=Math.cos(t.angle),e.penumbraCos=Math.cos(t.angle*(1-t.penumbra)),e.decay=t.decay,i.spot[f]=e;let a=t.shadow;if(t.map&&(i.spotLightMap[v]=t.map,v++,a.updateMatrices(t),t.castShadow&&y++),i.spotLightMatrix[f]=a.matrix,t.castShadow){let e=r.get(t);e.shadowBias=a.bias,e.shadowNormalBias=a.normalBias,e.shadowRadius=a.radius,e.shadowMapSize=a.mapSize,i.spotShadow[f]=e,i.spotShadowMap[f]=w,_++}f++}else if(t.isRectAreaLight){let e=n.get(t);e.color.copy(o).multiplyScalar(S),e.halfWidth.set(t.width*.5,0,0),e.halfHeight.set(0,t.height*.5,0),i.rectArea[p]=e,p++}else if(t.isPointLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),e.distance=t.distance,e.decay=t.decay,t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,n.shadowCameraNear=e.camera.near,n.shadowCameraFar=e.camera.far,i.pointShadow[d]=n,i.pointShadowMap[d]=w,i.pointShadowMatrix[d]=t.shadow.matrix,g++}i.point[d]=e,d++}else if(t.isHemisphereLight){let e=n.get(t);e.skyColor.copy(t.color).multiplyScalar(S*x),e.groundColor.copy(t.groundColor).multiplyScalar(S*x),i.hemi[m]=e,m++}}p>0&&(t.isWebGL2?e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=I.LTC_FLOAT_1,i.rectAreaLTC2=I.LTC_FLOAT_2):(i.rectAreaLTC1=I.LTC_HALF_1,i.rectAreaLTC2=I.LTC_HALF_2):e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=I.LTC_FLOAT_1,i.rectAreaLTC2=I.LTC_FLOAT_2):e.has(`OES_texture_half_float_linear`)===!0?(i.rectAreaLTC1=I.LTC_HALF_1,i.rectAreaLTC2=I.LTC_HALF_2):console.error(`THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.`)),i.ambient[0]=s,i.ambient[1]=c,i.ambient[2]=l;let S=i.hash;(S.directionalLength!==u||S.pointLength!==d||S.spotLength!==f||S.rectAreaLength!==p||S.hemiLength!==m||S.numDirectionalShadows!==h||S.numPointShadows!==g||S.numSpotShadows!==_||S.numSpotMaps!==v||S.numLightProbes!==b)&&(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=m,i.directionalShadow.length=h,i.directionalShadowMap.length=h,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=h,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,S.directionalLength=u,S.pointLength=d,S.spotLength=f,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=h,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=b,i.version=po++)}function l(e,t){let n=0,r=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=i.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=i.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=i.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s.identity(),o.copy(f.matrixWorld),o.premultiply(d),s.extractRotation(o),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),l++}else if(f.isPointLight){let e=i.point[r];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),r++}else if(f.isHemisphereLight){let e=i.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:c,setupView:l,state:i}}function go(e,t){let n=new ho(e,t),r=[],i=[];function a(){r.length=0,i.length=0}function o(e){r.push(e)}function s(e){i.push(e)}function c(e){n.setup(r,e)}function l(e){n.setupView(r,e)}return{init:a,state:{lightsArray:r,shadowsArray:i,lights:n},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function _o(e,t){let n=new WeakMap;function r(r,i=0){let a=n.get(r),o;return a===void 0?(o=new go(e,t),n.set(r,[o])):i>=a.length?(o=new go(e,t),a.push(o)):o=a[i],o}function i(){n=new WeakMap}return{get:r,dispose:i}}var vo=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=T,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},bo=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xo=`uniform sampler2D shadow_pass;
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
}`;function So(e,t,n){let i=new jr,a=new A,o=new A,s=new tt,c=new vo({depthPacking:ee}),l=new yo,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new _r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new A},radius:{value:4}},vertexShader:bo,fragmentShader:xo}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new Hn;h.setAttribute(`position`,new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new or(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:r,magFilter:r};f.map!==null&&f.map.dispose(),f.map=new rt(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),i=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new rt(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],r,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Co(e,t,n){let r=n.isWebGL2;function i(){let t=!1,n=new tt,r=null,i=new tt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function a(){let t=!1,n=null,r=null,i=null;return{setTest:function(t){t?_e(e.DEPTH_TEST):ve(e.DEPTH_TEST)},setMask:function(r){n!==r&&!t&&(e.depthMask(r),n=r)},setFunc:function(t){if(r!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}r=t}},setLocked:function(e){t=e},setClear:function(t){i!==t&&(e.clearDepth(t),i=t)},reset:function(){t=!1,n=null,r=null,i=null}}}function o(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?_e(e.STENCIL_TEST):ve(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let s=new i,c=new a,l=new o,u=new WeakMap,d=new WeakMap,f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new P(0,0,0),ee=0,E=!1,te=null,ne=null,D=null,re=null,ie=null,ae=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,se=0,ce=e.getParameter(e.VERSION);ce.indexOf(`WebGL`)===-1?ce.indexOf(`OpenGL ES`)!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),oe=se>=2):(se=parseFloat(/^WebGL (\d)/.exec(ce)[1]),oe=se>=1);let le=null,ue={},de=e.getParameter(e.SCISSOR_BOX),fe=e.getParameter(e.VIEWPORT),pe=new tt().fromArray(de),me=new tt().fromArray(fe);function he(t,n,i,a){let o=new Uint8Array(4),s=e.createTexture();e.bindTexture(t,s),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let s=0;s<i;s++)r&&(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)?e.texImage3D(n,0,e.RGBA,1,1,a,0,e.RGBA,e.UNSIGNED_BYTE,o):e.texImage2D(n+s,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,o);return s}let ge={};ge[e.TEXTURE_2D]=he(e.TEXTURE_2D,e.TEXTURE_2D,1),ge[e.TEXTURE_CUBE_MAP]=he(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(ge[e.TEXTURE_2D_ARRAY]=he(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ge[e.TEXTURE_3D]=he(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),s.setClear(0,0,0,1),c.setClear(1),l.setClear(0),_e(e.DEPTH_TEST),c.setFunc(3),Te(!1),Ee(1),_e(e.CULL_FACE),O(0);function _e(t){f[t]!==!0&&(e.enable(t),f[t]=!0)}function ve(t){f[t]!==!1&&(e.disable(t),f[t]=!1)}function ye(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,r&&(t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n)),!0)}function be(r,i){let a=h,o=!1;if(r){if(a=m.get(i),a===void 0&&(a=[],m.set(i,a)),r.isWebGLMultipleRenderTargets){let t=r.texture;if(a.length!==t.length||a[0]!==e.COLOR_ATTACHMENT0){for(let n=0,r=t.length;n<r;n++)a[n]=e.COLOR_ATTACHMENT0+n;a.length=t.length,o=!0}}else a[0]!==e.COLOR_ATTACHMENT0&&(a[0]=e.COLOR_ATTACHMENT0,o=!0)}else a[0]!==e.BACK&&(a[0]=e.BACK,o=!0);o&&(n.isWebGL2?e.drawBuffers(a):t.get(`WEBGL_draw_buffers`).drawBuffersWEBGL(a))}function xe(t){return g!==t&&(e.useProgram(t),g=t,!0)}let Se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};if(r)Se[103]=e.MIN,Se[104]=e.MAX;else{let e=t.get(`EXT_blend_minmax`);e!==null&&(Se[103]=e.MIN_EXT,Se[104]=e.MAX_EXT)}let Ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function O(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(ve(e.BLEND),_=!1);else if(_===!1&&(_e(e.BLEND),_=!0),t!==5){if(t!==v||u!==E){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),ee=0,v=t,E=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(Se[n],Se[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(Ce[r],Ce[i],Ce[o],Ce[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==ee)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),ee=l),v=t,E=!1}function we(t,n){t.side===2?ve(e.CULL_FACE):_e(e.CULL_FACE);let r=t.side===1;n&&(r=!r),Te(r),t.blending===1&&t.transparent===!1?O(0):O(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),c.setFunc(t.depthFunc),c.setTest(t.depthTest),c.setMask(t.depthWrite),s.setMask(t.colorWrite);let i=t.stencilWrite;l.setTest(i),i&&(l.setMask(t.stencilWriteMask),l.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),l.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),De(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function Te(t){te!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),te=t)}function Ee(t){t===0?ve(e.CULL_FACE):(_e(e.CULL_FACE),t!==ne&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ne=t}function k(t){t!==D&&(oe&&e.lineWidth(t),D=t)}function De(t,n,r){t?(_e(e.POLYGON_OFFSET_FILL),(re!==n||ie!==r)&&(e.polygonOffset(n,r),re=n,ie=r)):ve(e.POLYGON_OFFSET_FILL)}function Oe(t){t?_e(e.SCISSOR_TEST):ve(e.SCISSOR_TEST)}function ke(t){t===void 0&&(t=e.TEXTURE0+ae-1),le!==t&&(e.activeTexture(t),le=t)}function Ae(t,n,r){r===void 0&&(r=le===null?e.TEXTURE0+ae-1:le);let i=ue[r];i===void 0&&(i={type:void 0,texture:void 0},ue[r]=i),(i.type!==t||i.texture!==n)&&(le!==r&&(e.activeTexture(r),le=r),e.bindTexture(t,n||ge[t]),i.type=t,i.texture=n)}function je(){let t=ue[le];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Me(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ne(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Pe(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Fe(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function A(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function j(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ie(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Le(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Re(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ze(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Be(t){pe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),pe.copy(t))}function Ve(t){me.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),me.copy(t))}function He(t,n){let r=d.get(n);r===void 0&&(r=new WeakMap,d.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ue(t,n){let r=d.get(n).get(t);u.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),u.set(n,r))}function We(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},le=null,ue={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new P(0,0,0),ee=0,E=!1,te=null,ne=null,D=null,re=null,ie=null,pe.set(0,0,e.canvas.width,e.canvas.height),me.set(0,0,e.canvas.width,e.canvas.height),s.reset(),c.reset(),l.reset()}return{buffers:{color:s,depth:c,stencil:l},enable:_e,disable:ve,bindFramebuffer:ye,drawBuffers:be,useProgram:xe,setBlending:O,setMaterial:we,setFlipSided:Te,setCullFace:Ee,setLineWidth:k,setPolygonOffset:De,setScissorTest:Oe,activeTexture:ke,bindTexture:Ae,unbindTexture:je,compressedTexImage2D:Me,compressedTexImage3D:Ne,texImage2D:Re,texImage3D:ze,updateUBOMapping:He,uniformBlockBinding:Ue,texStorage2D:Ie,texStorage3D:Le,texSubImage2D:Pe,texSubImage3D:Fe,compressedTexSubImage2D:A,compressedTexSubImage3D:j,scissor:Be,viewport:Ve,reset:We}}function wo(l,d,f,m,h,g,_){let v=h.isWebGL2,y=d.has(`WEBGL_multisampled_render_to_texture`)?d.get(`WEBGL_multisampled_render_to_texture`):null,b=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),x=new WeakMap,S,C=new WeakMap,w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):Re(`canvas`)}function ee(e,t,n,r){let i=1;if((e.width>r||e.height>r)&&(i=r/Math.max(e.width,e.height)),i<1||t===!0){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let r=t?je:Math.floor,a=r(i*e.width),o=r(i*e.height);S===void 0&&(S=T(a,o));let s=n?T(a,o):S;return s.width=a,s.height=o,s.getContext(`2d`).drawImage(e,0,0,a,o),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+e.width+`x`+e.height+`) to (`+a+`x`+o+`).`),s}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+e.width+`x`+e.height+`).`),e}return e}function E(e){return ke(e.width)&&ke(e.height)}function te(e){return v?!1:e.wrapS!==1001||e.wrapT!==1001||e.minFilter!==1003&&e.minFilter!==1006}function ne(e,t){return e.generateMipmaps&&t&&e.minFilter!==1003&&e.minFilter!==1006}function D(e){l.generateMipmap(e)}function ie(e,t,n,r,i=!1){if(v===!1)return t;if(e!==null){if(l[e]!==void 0)return l[e];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let a=t;if(t===l.RED&&(n===l.FLOAT&&(a=l.R32F),n===l.HALF_FLOAT&&(a=l.R16F),n===l.UNSIGNED_BYTE&&(a=l.R8)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.R8UI),n===l.UNSIGNED_SHORT&&(a=l.R16UI),n===l.UNSIGNED_INT&&(a=l.R32UI),n===l.BYTE&&(a=l.R8I),n===l.SHORT&&(a=l.R16I),n===l.INT&&(a=l.R32I)),t===l.RG&&(n===l.FLOAT&&(a=l.RG32F),n===l.HALF_FLOAT&&(a=l.RG16F),n===l.UNSIGNED_BYTE&&(a=l.RG8)),t===l.RGBA){let e=i?re:M.getTransfer(r);n===l.FLOAT&&(a=l.RGBA32F),n===l.HALF_FLOAT&&(a=l.RGBA16F),n===l.UNSIGNED_BYTE&&(a=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT_4_4_4_4&&(a=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(a=l.RGB5_A1)}return(a===l.R16F||a===l.R32F||a===l.RG16F||a===l.RG32F||a===l.RGBA16F||a===l.RGBA32F)&&d.get(`EXT_color_buffer_float`),a}function ae(e,t,n){return ne(e,n)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function oe(e){return e===1003||e===1004||e===1005?l.NEAREST:l.LINEAR}function se(e){let t=e.target;t.removeEventListener(`dispose`,se),ue(t),t.isVideoTexture&&x.delete(t)}function le(e){let t=e.target;t.removeEventListener(`dispose`,le),fe(t)}function ue(e){let t=m.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=C.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&de(e),Object.keys(r).length===0&&C.delete(n)}m.remove(e)}function de(e){let t=m.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=C.get(n);delete r[t.__cacheKey],_.memory.textures--}function fe(e){let t=e.texture,n=m.get(e),r=m.get(t);if(r.__webglTexture!==void 0&&(l.deleteTexture(r.__webglTexture),_.memory.textures--),e.depthTexture&&e.depthTexture.dispose(),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(n.__webglFramebuffer[e]))for(let t=0;t<n.__webglFramebuffer[e].length;t++)l.deleteFramebuffer(n.__webglFramebuffer[e][t]);else l.deleteFramebuffer(n.__webglFramebuffer[e]);n.__webglDepthbuffer&&l.deleteRenderbuffer(n.__webglDepthbuffer[e])}else{if(Array.isArray(n.__webglFramebuffer))for(let e=0;e<n.__webglFramebuffer.length;e++)l.deleteFramebuffer(n.__webglFramebuffer[e]);else l.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&l.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&l.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let e=0;e<n.__webglColorRenderbuffer.length;e++)n.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(n.__webglColorRenderbuffer[e]);n.__webglDepthRenderbuffer&&l.deleteRenderbuffer(n.__webglDepthRenderbuffer)}if(e.isWebGLMultipleRenderTargets)for(let e=0,n=t.length;e<n;e++){let n=m.get(t[e]);n.__webglTexture&&(l.deleteTexture(n.__webglTexture),_.memory.textures--),m.remove(t[e])}m.remove(t),m.remove(e)}let pe=0;function me(){pe=0}function he(){let e=pe;return e>=h.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+h.maxTextures),pe+=1,e}function ge(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function _e(e,t){let n=m.get(e);if(e.isVideoTexture&&Ie(e),e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{Te(n,e,t);return}}f.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ve(e,t){let n=m.get(e);e.version>0&&n.__version!==e.version?Te(n,e,t):f.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t)}function ye(e,t){let n=m.get(e);e.version>0&&n.__version!==e.version?Te(n,e,t):f.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function be(e,t){let n=m.get(e);e.version>0&&n.__version!==e.version?Ee(n,e,t):f.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let xe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},Se={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},Ce={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function O(e,t,n){if(n?(l.texParameteri(e,l.TEXTURE_WRAP_S,xe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,xe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,xe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,Se[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,Se[t.minFilter])):(l.texParameteri(e,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(e,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,l.CLAMP_TO_EDGE),(t.wrapS!==1001||t.wrapT!==1001)&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.`),l.texParameteri(e,l.TEXTURE_MAG_FILTER,oe(t.magFilter)),l.texParameteri(e,l.TEXTURE_MIN_FILTER,oe(t.minFilter)),t.minFilter!==1003&&t.minFilter!==1006&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.`)),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,Ce[t.compareFunction])),d.has(`EXT_texture_filter_anisotropic`)===!0){let n=d.get(`EXT_texture_filter_anisotropic`);if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&d.has(`OES_texture_float_linear`)===!1||v===!1&&t.type===1016&&d.has(`OES_texture_half_float_linear`)===!1)return;(t.anisotropy>1||m.get(t).__currentAnisotropy)&&(l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,h.getMaxAnisotropy())),m.get(t).__currentAnisotropy=t.anisotropy)}}function we(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,se));let r=t.source,i=C.get(r);i===void 0&&(i={},C.set(r,i));let a=ge(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},_.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&de(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function Te(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=we(e,t),a=t.source;f.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=m.get(a);if(a.version!==o.__version||i===!0){f.activeTexture(l.TEXTURE0+n);let e=M.getPrimaries(M.workingColorSpace),s=t.colorSpace===``?null:M.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===s?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let d=te(t)&&E(t.image)===!1,m=ee(t.image,d,!1,h.maxTextureSize);m=Le(t,m);let _=E(m)||v,y=g.convert(t.format,t.colorSpace),b=g.convert(t.type),x=ie(t.internalFormat,y,b,t.colorSpace,t.isVideoTexture);O(r,t,_);let S,C=t.mipmaps,w=v&&t.isVideoTexture!==!0&&x!==36196,T=o.__version===void 0||i===!0,re=ae(t,m,_);if(t.isDepthTexture)x=l.DEPTH_COMPONENT,v?x=t.type===1015?l.DEPTH_COMPONENT32F:t.type===1014?l.DEPTH_COMPONENT24:t.type===1020?l.DEPTH24_STENCIL8:l.DEPTH_COMPONENT16:t.type===1015&&console.error(`WebGLRenderer: Floating point depth texture requires WebGL2.`),t.format===1026&&x===l.DEPTH_COMPONENT&&t.type!==1012&&t.type!==1014&&(console.warn(`THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture.`),t.type=u,b=g.convert(t.type)),t.format===1027&&x===l.DEPTH_COMPONENT&&(x=l.DEPTH_STENCIL,t.type!==1020&&(console.warn(`THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture.`),t.type=p,b=g.convert(t.type))),T&&(w?f.texStorage2D(l.TEXTURE_2D,1,x,m.width,m.height):f.texImage2D(l.TEXTURE_2D,0,x,m.width,m.height,0,y,b,null));else if(t.isDataTexture){if(C.length>0&&_){w&&T&&f.texStorage2D(l.TEXTURE_2D,re,x,C[0].width,C[0].height);for(let e=0,t=C.length;e<t;e++)S=C[e],w?f.texSubImage2D(l.TEXTURE_2D,e,0,0,S.width,S.height,y,b,S.data):f.texImage2D(l.TEXTURE_2D,e,x,S.width,S.height,0,y,b,S.data);t.generateMipmaps=!1}else w?(T&&f.texStorage2D(l.TEXTURE_2D,re,x,m.width,m.height),f.texSubImage2D(l.TEXTURE_2D,0,0,0,m.width,m.height,y,b,m.data)):f.texImage2D(l.TEXTURE_2D,0,x,m.width,m.height,0,y,b,m.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){w&&T&&f.texStorage3D(l.TEXTURE_2D_ARRAY,re,x,C[0].width,C[0].height,m.depth);for(let e=0,n=C.length;e<n;e++)S=C[e],t.format===1023?w?f.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,S.width,S.height,m.depth,y,b,S.data):f.texImage3D(l.TEXTURE_2D_ARRAY,e,x,S.width,S.height,m.depth,0,y,b,S.data):y===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):w?f.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,S.width,S.height,m.depth,y,S.data,0,0):f.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,x,S.width,S.height,m.depth,0,S.data,0,0)}else{w&&T&&f.texStorage2D(l.TEXTURE_2D,re,x,C[0].width,C[0].height);for(let e=0,n=C.length;e<n;e++)S=C[e],t.format===1023?w?f.texSubImage2D(l.TEXTURE_2D,e,0,0,S.width,S.height,y,b,S.data):f.texImage2D(l.TEXTURE_2D,e,x,S.width,S.height,0,y,b,S.data):y===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):w?f.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,S.width,S.height,y,S.data):f.compressedTexImage2D(l.TEXTURE_2D,e,x,S.width,S.height,0,S.data)}}else if(t.isDataArrayTexture)w?(T&&f.texStorage3D(l.TEXTURE_2D_ARRAY,re,x,m.width,m.height,m.depth),f.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,m.width,m.height,m.depth,y,b,m.data)):f.texImage3D(l.TEXTURE_2D_ARRAY,0,x,m.width,m.height,m.depth,0,y,b,m.data);else if(t.isData3DTexture)w?(T&&f.texStorage3D(l.TEXTURE_3D,re,x,m.width,m.height,m.depth),f.texSubImage3D(l.TEXTURE_3D,0,0,0,0,m.width,m.height,m.depth,y,b,m.data)):f.texImage3D(l.TEXTURE_3D,0,x,m.width,m.height,m.depth,0,y,b,m.data);else if(t.isFramebufferTexture){if(T){if(w)f.texStorage2D(l.TEXTURE_2D,re,x,m.width,m.height);else{let e=m.width,t=m.height;for(let n=0;n<re;n++)f.texImage2D(l.TEXTURE_2D,n,x,e,t,0,y,b,null),e>>=1,t>>=1}}}else if(C.length>0&&_){w&&T&&f.texStorage2D(l.TEXTURE_2D,re,x,C[0].width,C[0].height);for(let e=0,t=C.length;e<t;e++)S=C[e],w?f.texSubImage2D(l.TEXTURE_2D,e,0,0,y,b,S):f.texImage2D(l.TEXTURE_2D,e,x,y,b,S);t.generateMipmaps=!1}else w?(T&&f.texStorage2D(l.TEXTURE_2D,re,x,m.width,m.height),f.texSubImage2D(l.TEXTURE_2D,0,0,0,y,b,m)):f.texImage2D(l.TEXTURE_2D,0,x,y,b,m);ne(t,_)&&D(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ee(e,t,n){if(t.image.length!==6)return;let r=we(e,t),i=t.source;f.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=m.get(i);if(i.version!==a.__version||r===!0){f.activeTexture(l.TEXTURE0+n);let e=M.getPrimaries(M.workingColorSpace),o=t.colorSpace===``?null:M.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,d=[];for(let e=0;e<6;e++)!c&&!u?d[e]=ee(t.image[e],!1,!0,h.maxCubemapSize):d[e]=u?t.image[e].image:t.image[e],d[e]=Le(t,d[e]);let p=d[0],m=E(p)||v,_=g.convert(t.format,t.colorSpace),y=g.convert(t.type),b=ie(t.internalFormat,_,y,t.colorSpace),x=v&&t.isVideoTexture!==!0,S=a.__version===void 0||r===!0,C=ae(t,p,m);O(l.TEXTURE_CUBE_MAP,t,m);let w;if(c){x&&S&&f.texStorage2D(l.TEXTURE_CUBE_MAP,C,b,p.width,p.height);for(let e=0;e<6;e++){w=d[e].mipmaps;for(let n=0;n<w.length;n++){let r=w[n];t.format===1023?x?f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,_,y,r.data):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,b,r.width,r.height,0,_,y,r.data):_===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):x?f.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,_,r.data):f.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,b,r.width,r.height,0,r.data)}}}else{w=t.mipmaps,x&&S&&(w.length>0&&C++,f.texStorage2D(l.TEXTURE_CUBE_MAP,C,b,d[0].width,d[0].height));for(let e=0;e<6;e++)if(u){x?f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,d[e].width,d[e].height,_,y,d[e].data):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,b,d[e].width,d[e].height,0,_,y,d[e].data);for(let t=0;t<w.length;t++){let n=w[t].image[e].image;x?f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,_,y,n.data):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,b,n.width,n.height,0,_,y,n.data)}}else{x?f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_,y,d[e]):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,b,_,y,d[e]);for(let t=0;t<w.length;t++){let n=w[t];x?f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,_,y,n.image[e]):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,b,_,y,n.image[e])}}}ne(t,m)&&D(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function k(e,t,n,r,i,a){let o=g.convert(n.format,n.colorSpace),s=g.convert(n.type),c=ie(n.internalFormat,o,s,n.colorSpace);if(!m.get(t).__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?f.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):f.texImage2D(i,a,c,e,n,0,o,s,null)}f.bindFramebuffer(l.FRAMEBUFFER,e),j(t)?y.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,m.get(n).__webglTexture,0,A(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,m.get(n).__webglTexture,a),f.bindFramebuffer(l.FRAMEBUFFER,null)}function De(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer&&!t.stencilBuffer){let r=v===!0?l.DEPTH_COMPONENT24:l.DEPTH_COMPONENT16;if(n||j(t)){let e=t.depthTexture;e&&e.isDepthTexture&&(e.type===1015?r=l.DEPTH_COMPONENT32F:e.type===1014&&(r=l.DEPTH_COMPONENT24));let n=A(t);j(t)?y.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,n,r,t.width,t.height):l.renderbufferStorageMultisample(l.RENDERBUFFER,n,r,t.width,t.height)}else l.renderbufferStorage(l.RENDERBUFFER,r,t.width,t.height);l.framebufferRenderbuffer(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.RENDERBUFFER,e)}else if(t.depthBuffer&&t.stencilBuffer){let r=A(t);n&&j(t)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,r,l.DEPTH24_STENCIL8,t.width,t.height):j(t)?y.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,r,l.DEPTH24_STENCIL8,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,l.DEPTH_STENCIL,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.RENDERBUFFER,e)}else{let e=t.isWebGLMultipleRenderTargets===!0?t.texture:[t.texture];for(let r=0;r<e.length;r++){let i=e[r],a=g.convert(i.format,i.colorSpace),o=g.convert(i.type),s=ie(i.internalFormat,a,o,i.colorSpace),c=A(t);n&&j(t)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,t.width,t.height):j(t)?y.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,c,s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Oe(e,t){if(t&&t.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(f.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);m.get(t.depthTexture).__webglTexture&&t.depthTexture.image.width===t.width&&t.depthTexture.image.height===t.height||(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),_e(t.depthTexture,0);let n=m.get(t.depthTexture).__webglTexture,r=A(t);if(t.depthTexture.format===1026)j(t)?y.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,n,0,r):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,n,0);else if(t.depthTexture.format===1027)j(t)?y.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,n,0,r):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,n,0);else throw Error(`Unknown depthTexture format`)}function Ae(e){let t=m.get(e),n=e.isWebGLCubeRenderTarget===!0;if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)throw Error(`target.depthTexture not supported in Cube render targets`);Oe(t.__webglFramebuffer,e)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)f.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]=l.createRenderbuffer(),De(t.__webglDepthbuffer[n],e,!1)}else f.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer=l.createRenderbuffer(),De(t.__webglDepthbuffer,e,!1);f.bindFramebuffer(l.FRAMEBUFFER,null)}function Me(e,t,n){let r=m.get(e);t!==void 0&&k(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ae(e)}function Ne(e){let t=e.texture,n=m.get(e),r=m.get(t);e.addEventListener(`dispose`,le),e.isWebGLMultipleRenderTargets!==!0&&(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,_.memory.textures++);let i=e.isWebGLCubeRenderTarget===!0,a=e.isWebGLMultipleRenderTargets===!0,o=E(e)||v;if(i){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(v&&t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(v&&t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(a){if(h.drawBuffers){let t=e.texture;for(let e=0,n=t.length;e<n;e++){let n=m.get(t[e]);n.__webglTexture===void 0&&(n.__webglTexture=l.createTexture(),_.memory.textures++)}}else console.warn(`THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.`)}if(v&&e.samples>0&&j(e)===!1){let r=a?t:[t];n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],f.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<r.length;t++){let i=r[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=g.convert(i.format,i.colorSpace),o=g.convert(i.type),s=ie(i.internalFormat,a,o,i.colorSpace,e.isXRRenderTarget===!0),c=A(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),De(n.__webglDepthRenderbuffer,e,!0)),f.bindFramebuffer(l.FRAMEBUFFER,null)}}if(i){f.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),O(l.TEXTURE_CUBE_MAP,t,o);for(let r=0;r<6;r++)if(v&&t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)k(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else k(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);ne(t,o)&&D(l.TEXTURE_CUBE_MAP),f.unbindTexture()}else if(a){let t=e.texture;for(let r=0,i=t.length;r<i;r++){let i=t[r],a=m.get(i);f.bindTexture(l.TEXTURE_2D,a.__webglTexture),O(l.TEXTURE_2D,i,o),k(n.__webglFramebuffer,e,i,l.COLOR_ATTACHMENT0+r,l.TEXTURE_2D,0),ne(i,o)&&D(l.TEXTURE_2D)}f.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(v?i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY:console.error(`THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.`)),f.bindTexture(i,r.__webglTexture),O(i,t,o),v&&t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)k(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else k(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);ne(t,o)&&D(i),f.unbindTexture()}e.depthBuffer&&Ae(e)}function Pe(e){let t=E(e)||v,n=e.isWebGLMultipleRenderTargets===!0?e.texture:[e.texture];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(ne(i,t)){let t=e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:l.TEXTURE_2D,n=m.get(i).__webglTexture;f.bindTexture(t,n),D(t),f.unbindTexture()}}}function Fe(e){if(v&&e.samples>0&&j(e)===!1){let t=e.isWebGLMultipleRenderTargets?e.texture:[e.texture],n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=[],o=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,s=m.get(e),c=e.isWebGLMultipleRenderTargets===!0;if(c)for(let e=0;e<t.length;e++)f.bindFramebuffer(l.FRAMEBUFFER,s.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),f.bindFramebuffer(l.FRAMEBUFFER,s.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);f.bindFramebuffer(l.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),f.bindFramebuffer(l.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let u=0;u<t.length;u++){a.push(l.COLOR_ATTACHMENT0+u),e.depthBuffer&&a.push(o);let d=s.__ignoreDepthValues!==void 0&&s.__ignoreDepthValues;if(d===!1&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),c&&l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,s.__webglColorRenderbuffer[u]),d===!0&&(l.invalidateFramebuffer(l.READ_FRAMEBUFFER,[o]),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[o])),c){let e=m.get(t[u]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),b&&l.invalidateFramebuffer(l.READ_FRAMEBUFFER,a)}if(f.bindFramebuffer(l.READ_FRAMEBUFFER,null),f.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),c)for(let e=0;e<t.length;e++){f.bindFramebuffer(l.FRAMEBUFFER,s.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,s.__webglColorRenderbuffer[e]);let n=m.get(t[e]).__webglTexture;f.bindFramebuffer(l.FRAMEBUFFER,s.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}f.bindFramebuffer(l.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}}function A(e){return Math.min(h.maxSamples,e.samples)}function j(e){let t=m.get(e);return v&&e.samples>0&&d.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ie(e){let t=_.render.frame;x.get(e)!==t&&(x.set(e,t),e.update())}function Le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||e.format===1035||n!==`srgb-linear`&&n!==``&&(M.getTransfer(n)===`srgb`?v===!1?d.has(`EXT_sRGB`)===!0&&r===1023?(e.format=ce,e.minFilter=o,e.generateMipmaps=!1):t=Ye.sRGBToLinear(t):(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}this.allocateTextureUnit=he,this.resetTextureUnits=me,this.setTexture2D=_e,this.setTexture2DArray=ve,this.setTexture3D=ye,this.setTextureCube=be,this.rebindTextures=Me,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=k,this.useMultisampledRTT=j}function To(e,t,n){let r=n.isWebGL2;function i(n,i=``){let a,o=M.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return r?e.HALF_FLOAT:(a=t.get(`OES_texture_half_float`),a===null?null:a.HALF_FLOAT_OES);if(n===1021)return e.ALPHA;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1035)return a=t.get(`EXT_sRGB`),a===null?null:a.SRGB_ALPHA_EXT;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(o===`srgb`){if(a=t.get(`WEBGL_compressed_texture_s3tc_srgb`),a!==null){if(n===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(a=t.get(`WEBGL_compressed_texture_s3tc`),a!==null){if(n===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(a=t.get(`WEBGL_compressed_texture_pvrtc`),a!==null){if(n===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196)return a=t.get(`WEBGL_compressed_texture_etc1`),a===null?null:a.COMPRESSED_RGB_ETC1_WEBGL;if(n===37492||n===37496){if(a=t.get(`WEBGL_compressed_texture_etc`),a!==null){if(n===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(a=t.get(`WEBGL_compressed_texture_astc`),a!==null){if(n===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(a=t.get(`EXT_texture_compression_bptc`),a!==null){if(n===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(a=t.get(`EXT_texture_compression_rgtc`),a!==null){if(n===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?r?e.UNSIGNED_INT_24_8:(a=t.get(`WEBGL_depth_texture`),a===null?null:a.UNSIGNED_INT_24_8_WEBGL):e[n]===void 0?null:e[n]}return{convert:i}}var Eo=class extends yr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Do=class extends cn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Oo={type:`move`},ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Do,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Do,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Do,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Oo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Do;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ao=class extends ue{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,d=null,f=null,_=null,v=null,y=null,b=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new A,ee=null,E=new yr;E.layers.enable(1),E.viewport=new tt;let te=new yr;te.layers.enable(2),te.viewport=new tt;let ne=[E,te],D=new Eo;D.layers.enable(1),D.layers.enable(2);let re=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ko,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ko,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ko,C[e]=t),t.getHandSpace()};function ae(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,ie=null,e.setRenderTarget(x),v=null,_=null,f=null,r=null,S=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return _===null?v:_},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if(r=d,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(T),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let n={antialias:r.renderState.layers!==void 0||b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),S=new rt(v.framebufferWidth,v.framebufferHeight,{format:m,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil})}else{let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?g:h,a=b.stencil?p:u);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=new XRWebGLBinding(r,t),_=f.createProjectionLayer(s),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),S=new rt(_.textureWidth,_.textureHeight,{format:m,type:l,depthTexture:new vi(_.textureWidth,_.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0});let c=e.properties.get(S);c.__ignoreDepthValues=_.ignoreDepthValues}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ge.setContext(r),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let ce=new N,le=new N;function ue(e,t,n){ce.setFromMatrixPosition(t.matrixWorld),le.setFromMatrixPosition(n.matrixWorld);let r=ce.distanceTo(le),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert();let g=o+m,_=s+m,v=f-h,y=p+(r-h),b=c*s/_*g,x=l*s/_*g;e.projectionMatrix.makePerspective(v,y,b,x,g,_),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function de(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;D.near=te.near=E.near=e.near,D.far=te.far=E.far=e.far,(re!==D.near||ie!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),re=D.near,ie=D.far);let t=e.parent,n=D.cameras;de(D,t);for(let e=0;e<n.length;e++)de(n[e],t);n.length===2?ue(D,E,te):D.projectionMatrix.copy(E.projectionMatrix),fe(e,D,t)};function fe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=me*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(_!==null||v!==null)return s},this.setFoveation=function(e){s=e,_!==null&&(_.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)};let pe=null;function he(t,r){if(d=r.getViewerPose(c||a),y=r,d!==null){let t=d.views;v!==null&&(e.setRenderTargetFramebuffer(S,v.framebuffer),e.setRenderTarget(S));let n=!1;t.length!==D.cameras.length&&(D.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(v!==null)a=v.getViewport(i);else{let t=f.getViewSubImage(_,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(S,t.colorTexture,_.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[r];o===void 0&&(o=new yr,o.layers.enable(r),o.viewport=new tt,ne[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),n===!0&&D.cameras.push(o)}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,r,c||a)}pe&&pe(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),y=null}let ge=new Mr;ge.setAnimationLoop(he),this.setAnimationLoop=function(e){pe=e},this.dispose=function(){}}};function jo(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,pr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(r,i){r.opacity.value=i.opacity,i.color&&r.diffuse.value.copy(i.color),i.emissive&&r.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity),i.map&&(r.map.value=i.map,n(i.map,r.mapTransform)),i.alphaMap&&(r.alphaMap.value=i.alphaMap,n(i.alphaMap,r.alphaMapTransform)),i.bumpMap&&(r.bumpMap.value=i.bumpMap,n(i.bumpMap,r.bumpMapTransform),r.bumpScale.value=i.bumpScale,i.side===1&&(r.bumpScale.value*=-1)),i.normalMap&&(r.normalMap.value=i.normalMap,n(i.normalMap,r.normalMapTransform),r.normalScale.value.copy(i.normalScale),i.side===1&&r.normalScale.value.negate()),i.displacementMap&&(r.displacementMap.value=i.displacementMap,n(i.displacementMap,r.displacementMapTransform),r.displacementScale.value=i.displacementScale,r.displacementBias.value=i.displacementBias),i.emissiveMap&&(r.emissiveMap.value=i.emissiveMap,n(i.emissiveMap,r.emissiveMapTransform)),i.specularMap&&(r.specularMap.value=i.specularMap,n(i.specularMap,r.specularMapTransform)),i.alphaTest>0&&(r.alphaTest.value=i.alphaTest);let a=t.get(i).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=i.reflectivity,r.ior.value=i.ior,r.refractionRatio.value=i.refractionRatio),i.lightMap){r.lightMap.value=i.lightMap;let t=e._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=i.lightMapIntensity*t,n(i.lightMap,r.lightMapTransform)}i.aoMap&&(r.aoMap.value=i.aoMap,r.aoMapIntensity.value=i.aoMapIntensity,n(i.aoMap,r.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,r){e.metalness.value=r.metalness,r.metalnessMap&&(e.metalnessMap.value=r.metalnessMap,n(r.metalnessMap,e.metalnessMapTransform)),e.roughness.value=r.roughness,r.roughnessMap&&(e.roughnessMap.value=r.roughnessMap,n(r.roughnessMap,e.roughnessMapTransform)),t.get(r).envMap&&(e.envMapIntensity.value=r.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Mo(e,t,n,r){let i={},a={},o=[],s=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16;o!==0&&16-o<a.boundary&&(n+=16-o),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var No=class{constructor(e={}){let{canvas:t=ze(),context:n=null,depth:r=!0,stencil:i=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let m;m=n===null?a:n.getContextAttributes().alpha;let h=new Uint32Array(4),g=new Int32Array(4),_=null,v=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=E,this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let x=this,S=!1,C=0,w=0,T=null,ee=-1,ne=null,D=new tt,re=new tt,ie=null,ae=new P(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new tt(0,0,se,ce),pe=new tt(0,0,se,ce),me=!1,he=new jr,ge=!1,_e=!1,ve=null,ye=new It,be=new A,xe=new N,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ce(){return T===null?le:1}let O=n;function we(e,n){for(let r=0;r<e.length;r++){let i=e[r],a=t.getContext(i,n);if(a!==null)return a}return null}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r160`),t.addEventListener(`webglcontextlost`,Xe,!1),t.addEventListener(`webglcontextrestored`,Ze,!1),t.addEventListener(`webglcontextcreationerror`,Qe,!1),O===null){let t=[`webgl2`,`webgl`,`experimental-webgl`];if(x.isWebGL1Renderer===!0&&t.shift(),O=we(t,e),O===null)throw we(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}typeof WebGLRenderingContext<`u`&&O instanceof WebGLRenderingContext&&console.warn(`THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163.`),O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let Te,Ee,k,De,Oe,ke,Ae,Me,Ne,Pe,Fe,j,Ie,Le,Re,Be,Ve,He,Ue,We,Ge,M,Ke,qe;function Je(){Te=new ui(O),Ee=new Br(O,Te,e),Te.init(Ee),M=new To(O,Te,Ee),k=new Co(O,Te,Ee),De=new pi(O),Oe=new ao,ke=new wo(O,Te,k,Oe,Ee,M,De),Ae=new Hr(x),Me=new li(x),Ne=new Nr(O,Ee),Ke=new Rr(O,Te,Ne,Ee),Pe=new di(O,Ne,De,Ke),Fe=new _i(O,Pe,Ne,De),Ue=new gi(O,Ee,ke),Be=new Vr(Oe),j=new io(x,Ae,Me,Te,Ee,Ke,Be),Ie=new jo(x,Oe),Le=new lo,Re=new _o(Te,Ee),He=new Lr(x,Ae,Me,k,Fe,m,s),Ve=new So(x,Fe,Ee),qe=new Mo(O,De,Ee,k),We=new zr(O,Te,De,Ee),Ge=new fi(O,Te,De,Ee),De.programs=j.programs,x.capabilities=Ee,x.extensions=Te,x.properties=Oe,x.renderLists=Le,x.shadowMap=Ve,x.state=k,x.info=De}Je();let Ye=new Ao(x,O);this.xr=Ye,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){Ye.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(D)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),k.viewport(D.copy(fe).multiplyScalar(le).floor())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),k.scissor(re.copy(pe).multiplyScalar(le).floor())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){k.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(T!==null){let t=T.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=T.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=He.getClearColor(),r=He.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,O.clearBufferuiv(O.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,O.clearBufferiv(O.COLOR,0,g))}else r|=O.COLOR_BUFFER_BIT}t&&(r|=O.DEPTH_BUFFER_BIT),n&&(r|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Xe,!1),t.removeEventListener(`webglcontextrestored`,Ze,!1),t.removeEventListener(`webglcontextcreationerror`,Qe,!1),Le.dispose(),Re.dispose(),Oe.dispose(),Ae.dispose(),Me.dispose(),Fe.dispose(),Ke.dispose(),qe.dispose(),j.dispose(),Ye.dispose(),Ye.removeEventListener(`sessionstart`,st),Ye.removeEventListener(`sessionend`,ct),ve&&=(ve.dispose(),null),lt.stop()};function Xe(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),S=!0}function Ze(){console.log(`THREE.WebGLRenderer: Context Restored.`),S=!1;let e=De.autoReset,t=Ve.enabled,n=Ve.autoUpdate,r=Ve.needsUpdate,i=Ve.type;Je(),De.autoReset=e,Ve.enabled=t,Ve.autoUpdate=n,Ve.needsUpdate=r,Ve.type=i}function Qe(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function $e(e){let t=e.target;t.removeEventListener(`dispose`,$e),et(t)}function et(e){nt(e),Oe.remove(e)}function nt(e){let t=Oe.get(e).programs;t!==void 0&&(t.forEach(function(e){j.releaseProgram(e)}),e.isShaderMaterial&&j.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=vt(e,t,n,r,i);k.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Pe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ke.setup(i,r,s,n,c);let h,g=We;if(c!==null&&(h=Ne.get(c),g=Ge,g.setIndex(h)),i.isMesh)r.wireframe===!0?(k.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(O.LINES)):g.setMode(O.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),k.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(O.LINES):i.isLineLoop?g.setMode(O.LINE_LOOP):g.setMode(O.LINE_STRIP)}else i.isPoints?g.setMode(O.POINTS):i.isSprite&&g.setMode(O.TRIANGLES);if(i.isBatchedMesh)g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function it(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ht(e,t,n),e.side=0,e.needsUpdate=!0,ht(e,t,n),e.side=2):ht(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),v=Re.get(n),v.init(),b.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights(x._useLegacyLights);let r=new Set;return e.traverse(function(e){let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];it(a,n,e),r.add(a)}else it(t,n,e),r.add(t)}}),b.pop(),v=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){Oe.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let at=null;function ot(e){at&&at(e)}function st(){lt.stop()}function ct(){lt.start()}let lt=new Mr;lt.setAnimationLoop(ot),typeof self<`u`&&lt.setContext(self),this.setAnimationLoop=function(e){at=e,Ye.setAnimationLoop(e),e===null?lt.stop():lt.start()},Ye.addEventListener(`sessionstart`,st),Ye.addEventListener(`sessionend`,ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(S===!0)return;e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(t),t=Ye.getCamera()),e.isScene===!0&&e.onBeforeRender(x,e,t,T),v=Re.get(e,b.length),v.init(),b.push(v),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),he.setFromProjectionMatrix(ye),_e=this.localClippingEnabled,ge=Be.init(this.clippingPlanes,_e),_=Le.get(e,y.length),_.init(),y.push(_),ut(e,t,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(ue,de),this.info.render.frame++,ge===!0&&Be.beginShadows();let n=v.state.shadowsArray;if(Ve.render(n,e,t),ge===!0&&Be.endShadows(),this.info.autoReset===!0&&this.info.reset(),He.render(_,e),v.setupLights(x._useLegacyLights),t.isArrayCamera){let n=t.cameras;for(let t=0,r=n.length;t<r;t++){let r=n[t];dt(_,e,r,r.viewport)}}else dt(_,e,t);T!==null&&(ke.updateMultisampleRenderTarget(T),ke.updateRenderTargetMipmap(T)),e.isScene===!0&&e.onAfterRender(x,e,t),Ke.resetDefaultState(),ee=-1,ne=null,b.pop(),v=b.length>0?b[b.length-1]:null,y.pop(),_=y.length>0?y[y.length-1]:null};function ut(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||he.intersectsSprite(e)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let t=Fe.update(e),i=e.material;i.visible&&_.push(e,t,i,n,xe.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||he.intersectsObject(e))){let t=Fe.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),xe.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,xe.z,o)}}else i.visible&&_.push(e,t,i,n,xe.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ut(i[e],t,n,r)}function dt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;v.setupLightsView(n),ge===!0&&Be.setGlobalState(x.clippingPlanes,n),a.length>0&&ft(i,a,t,n),r&&k.viewport(D.copy(r)),i.length>0&&pt(i,t,n),a.length>0&&pt(a,t,n),o.length>0&&pt(o,t,n),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function ft(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;let i=Ee.isWebGL2;ve===null&&(ve=new rt(1,1,{generateMipmaps:!0,type:Te.has(`EXT_color_buffer_half_float`)?f:l,minFilter:c,samples:i?4:0})),x.getDrawingBufferSize(be),i?ve.setSize(be.x,be.y):ve.setSize(je(be.x),je(be.y));let a=x.getRenderTarget();x.setRenderTarget(ve),x.getClearColor(ae),oe=x.getClearAlpha(),oe<1&&x.setClearColor(16777215,.5),x.clear();let o=x.toneMapping;x.toneMapping=0,pt(e,n,r),ke.updateMultisampleRenderTarget(ve),ke.updateRenderTargetMipmap(ve);let s=!1;for(let e=0,i=t.length;e<i;e++){let i=t[e],a=i.object,o=i.geometry,c=i.material,l=i.group;if(c.side===2&&a.layers.test(r.layers)){let e=c.side;c.side=1,c.needsUpdate=!0,mt(a,n,r,o,c,l),c.side=e,c.needsUpdate=!0,s=!0}}s===!0&&(ke.updateMultisampleRenderTarget(ve),ke.updateRenderTargetMipmap(ve)),x.setRenderTarget(a),x.setClearColor(ae,oe),x.toneMapping=o}function pt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&mt(o,t,n,s,c,l)}}function mt(e,t,n,r,i,a){e.onBeforeRender(x,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(x,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=2):x.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(x,t,n,r,i,a)}function ht(e,t,n){t.isScene!==!0&&(t=Se);let r=Oe.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=j.getParameters(e,i.state,a,t,n),c=j.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?Me:Ae).get(e.envMap||r.environment),l===void 0&&(e.addEventListener(`dispose`,$e),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return _t(e,s),u}else s.uniforms=j.getUniforms(e),e.onBuild(n,s,x),e.onBeforeCompile(s,x),u=j.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Be.uniform),_t(e,s),r.needsLights=bt(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function gt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ta.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function _t(e,t){let n=Oe.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function vt(e,t,n,r,i){t.isScene!==!0&&(t=Se),ke.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:te,c=(r.isMeshStandardMaterial?Me:Ae).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(m=x.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=Oe.get(r),y=v.state.lights;if(ge===!0&&(_e===!0||e!==ne)){let t=e===ne&&r.id===ee;Be.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==y.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==Be.numPlanes||_.numIntersection!==Be.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?Ee.isWebGL2===!0&&_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let S=_.currentProgram;b===!0&&(S=ht(r,t,i));let C=!1,w=!1,E=!1,D=S.getUniforms(),re=_.uniforms;if(k.useProgram(S.program)&&(C=!0,w=!0,E=!0),r.id!==ee&&(ee=r.id,w=!0),C||ne!==e){D.setValue(O,`projectionMatrix`,e.projectionMatrix),D.setValue(O,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(O,xe.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&D.setValue(O,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(O,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,w=!0,E=!0)}if(i.isSkinnedMesh){D.setOptional(O,i,`bindMatrix`),D.setOptional(O,i,`bindMatrixInverse`);let e=i.skeleton;e&&(Ee.floatVertexTextures?(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(O,`boneTexture`,e.boneTexture,ke)):console.warn(`THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required.`))}i.isBatchedMesh&&(D.setOptional(O,i,`batchingTexture`),D.setValue(O,`batchingTexture`,i._matricesTexture,ke));let ie=n.morphAttributes;if((ie.position!==void 0||ie.normal!==void 0||ie.color!==void 0&&Ee.isWebGL2===!0)&&Ue.update(i,n,S),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,D.setValue(O,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(re.envMap.value=c,re.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),w&&(D.setValue(O,`toneMappingExposure`,x.toneMappingExposure),_.needsLights&&yt(re,E),a&&r.fog===!0&&Ie.refreshFogUniforms(re,a),Ie.refreshMaterialUniforms(re,r,le,ce,ve),Ta.upload(O,gt(_),re,ke)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ta.upload(O,gt(_),re,ke),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(O,`center`,i.center),D.setValue(O,`modelViewMatrix`,i.modelViewMatrix),D.setValue(O,`normalMatrix`,i.normalMatrix),D.setValue(O,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++)if(Ee.isWebGL2){let n=e[t];qe.update(n,S),qe.bind(n,S)}else console.warn(`THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.`)}return S}function yt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function bt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(e,t,n){Oe.get(e.texture).__webglTexture=t,Oe.get(e.depthTexture).__webglTexture=n;let r=Oe.get(e);r.__hasExternalTextures=!0,r.__hasExternalTextures&&(r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||Te.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(e,t){let n=Oe.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){T=e,C=t,w=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=Oe.get(e);s.__useDefaultFramebuffer===void 0?s.__webglFramebuffer===void 0?ke.setupRenderTarget(e):s.__hasExternalTextures&&ke.rebindTextures(e,Oe.get(e.texture).__webglTexture,Oe.get(e.depthTexture).__webglTexture):(k.bindFramebuffer(O.FRAMEBUFFER,null),r=!1);let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=Oe.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=Ee.isWebGL2&&e.samples>0&&ke.useMultisampledRTT(e)===!1?Oe.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,D.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else D.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(k.bindFramebuffer(O.FRAMEBUFFER,i)&&Ee.drawBuffers&&r&&k.drawBuffers(e,i),k.viewport(D),k.scissor(re),k.setScissorTest(ie),a){let r=Oe.get(e.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=Oe.get(e.texture),i=t||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=Oe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){k.bindFramebuffer(O.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(s!==1023&&M.convert(s)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}let l=c===1016&&(Te.has(`EXT_color_buffer_half_float`)||Ee.isWebGL2&&Te.has(`EXT_color_buffer_float`));if(c!==1009&&M.convert(c)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&!(c===1015&&(Ee.isWebGL2||Te.has(`OES_texture_float`)||Te.has(`WEBGL_color_buffer_float`)))&&!l){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&O.readPixels(t,n,r,i,M.convert(s),M.convert(c),a)}finally{let e=T===null?null:Oe.get(T).__webglFramebuffer;k.bindFramebuffer(O.FRAMEBUFFER,e)}}},this.copyFramebufferToTexture=function(e,t,n=0){let r=2**-n,i=Math.floor(t.image.width*r),a=Math.floor(t.image.height*r);ke.setTexture2D(t,0),O.copyTexSubImage2D(O.TEXTURE_2D,n,0,0,e.x,e.y,i,a),k.unbindTexture()},this.copyTextureToTexture=function(e,t,n,r=0){let i=t.image.width,a=t.image.height,o=M.convert(n.format),s=M.convert(n.type);ke.setTexture2D(n,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,n.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,n.unpackAlignment),t.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,r,e.x,e.y,i,a,o,s,t.image.data):t.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,r,e.x,e.y,t.mipmaps[0].width,t.mipmaps[0].height,o,t.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,r,e.x,e.y,o,s,t.image),r===0&&n.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),k.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n,r,i=0){if(x.isWebGL1Renderer){console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.`);return}let a=e.max.x-e.min.x+1,o=e.max.y-e.min.y+1,s=e.max.z-e.min.z+1,c=M.convert(r.format),l=M.convert(r.type),u;if(r.isData3DTexture)ke.setTexture3D(r,0),u=O.TEXTURE_3D;else if(r.isDataArrayTexture||r.isCompressedArrayTexture)ke.setTexture2DArray(r,0),u=O.TEXTURE_2D_ARRAY;else{console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.`);return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,r.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,r.unpackAlignment);let d=O.getParameter(O.UNPACK_ROW_LENGTH),f=O.getParameter(O.UNPACK_IMAGE_HEIGHT),p=O.getParameter(O.UNPACK_SKIP_PIXELS),m=O.getParameter(O.UNPACK_SKIP_ROWS),h=O.getParameter(O.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[i]:n.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,g.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,g.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,e.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,e.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,e.min.z),n.isDataTexture||n.isData3DTexture?O.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g.data):n.isCompressedArrayTexture?(console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture.`),O.compressedTexSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,g.data)):O.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g),O.pixelStorei(O.UNPACK_ROW_LENGTH,d),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,f),O.pixelStorei(O.UNPACK_SKIP_PIXELS,p),O.pixelStorei(O.UNPACK_SKIP_ROWS,m),O.pixelStorei(O.UNPACK_SKIP_IMAGES,h),i===0&&r.generateMipmaps&&O.generateMipmap(u),k.unbindTexture()},this.initTexture=function(e){e.isCubeTexture?ke.setTextureCube(e,0):e.isData3DTexture?ke.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ke.setTexture2DArray(e,0):ke.setTexture2D(e,0),k.unbindTexture()},this.resetState=function(){C=0,w=0,T=null,k.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return le}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===`display-p3`?`display-p3`:`srgb`,t.unpackColorSpace=M.workingColorSpace===`display-p3-linear`?`display-p3`:`srgb`}get outputEncoding(){return console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace===`srgb`?w:C}set outputEncoding(e){console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace=e===3001?E:te}get useLegacyLights(){return console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights}set useLegacyLights(e){console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights=e}},Po=class extends No{};Po.prototype.isWebGL1Renderer=!0;var Fo=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new P(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Io=class extends cn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Lo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=se,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=he()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn(`THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead.`),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=he()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=he()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ro=new N,zo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix4(e),this.setXYZ(t,Ro.x,Ro.y,Ro.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyNormalMatrix(e),this.setXYZ(t,Ro.x,Ro.y,Ro.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.transformDirection(e),this.setXYZ(t,Ro.x,Ro.y,Ro.z);return this}setX(e,t){return this.normalized&&(t=Pe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ne(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ne(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ne(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ne(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pe(t,this.array),n=Pe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pe(t,this.array),n=Pe(n,this.array),r=Pe(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pe(t,this.array),n=Pe(n,this.array),r=Pe(r,this.array),i=Pe(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new jn(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bo=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new P(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vo,Ho=new N,Uo=new N,Wo=new N,Go=new A,Ko=new A,qo=new It,Jo=new N,Yo=new N,Xo=new N,Zo=new A,Qo=new A,$o=new A,es=class extends cn{constructor(e=new Bo){if(super(),this.isSprite=!0,this.type=`Sprite`,Vo===void 0){Vo=new Hn;let e=new Lo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Vo.setIndex([0,1,2,0,2,3]),Vo.setAttribute(`position`,new zo(e,3,0,!1)),Vo.setAttribute(`uv`,new zo(e,2,3,!1))}this.geometry=Vo,this.material=e,this.center=new A(.5,.5)}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Uo.setFromMatrixScale(this.matrixWorld),qo.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Uo.multiplyScalar(-Wo.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ts(Jo.set(-.5,-.5,0),Wo,a,Uo,r,i),ts(Yo.set(.5,-.5,0),Wo,a,Uo,r,i),ts(Xo.set(.5,.5,0),Wo,a,Uo,r,i),Zo.set(0,0),Qo.set(1,0),$o.set(1,1);let o=e.ray.intersectTriangle(Jo,Yo,Xo,!1,Ho);if(o===null&&(ts(Yo.set(-.5,.5,0),Wo,a,Uo,r,i),Qo.set(0,1),o=e.ray.intersectTriangle(Jo,Xo,Yo,!1,Ho),o===null))return;let s=e.ray.origin.distanceTo(Ho);s<e.near||s>e.far||t.push({distance:s,point:Ho.clone(),uv:bn.getInterpolation(Ho,Jo,Yo,Xo,Zo,Qo,$o,new A),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ts(e,t,n,r,i,a){Go.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ko.copy(Go):(Ko.x=a*Go.x-i*Go.y,Ko.y=i*Go.x+a*Go.y),e.copy(t),e.x+=Ko.x,e.y+=Ko.y,e.applyMatrix4(qo)}var ns=class extends jn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rs=new It,is=new It,as=[],os=new lt,ss=new It,cs=new or,ls=new Dt,us=class extends or{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ss)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new lt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),os.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(os)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),ls.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(n),e.ray.intersectsSphere(ls)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,rs),is.multiplyMatrices(n,rs),cs.matrixWorld=is,cs.raycast(e,as);for(let e=0,n=as.length;e<n;e++){let n=as[e];n.instanceId=i,n.object=this,t.push(n)}as.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`})}},ds=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new P(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fs=new N,ps=new N,ms=new It,hs=new Ft,gs=new Dt,_s=class extends cn{constructor(e=new Hn,t=new ds){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)fs.fromBufferAttribute(t,e-1),ps.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=fs.distanceTo(ps);e.setAttribute(`lineDistance`,new Pn(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gs.copy(n.boundingSphere),gs.applyMatrix4(r),gs.radius+=i,e.ray.intersectsSphere(gs)===!1)return;ms.copy(r).invert(),hs.copy(e.ray).applyMatrix4(ms);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=new N,l=new N,u=new N,d=new N,f=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(p!==null){let n=Math.max(0,a.start),r=Math.min(p.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){let n=p.getX(i),r=p.getX(i+1);if(c.fromBufferAttribute(m,n),l.fromBufferAttribute(m,r),hs.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let a=e.ray.origin.distanceTo(d);a<e.near||a>e.far||t.push({distance:a,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}else{let n=Math.max(0,a.start),r=Math.min(m.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){if(c.fromBufferAttribute(m,i),l.fromBufferAttribute(m,i+1),hs.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let n=e.ray.origin.distanceTo(d);n<e.near||n>e.far||t.push({distance:n,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},vs=new N,ys=new N,bs=class extends _s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)vs.fromBufferAttribute(t,e),ys.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+vs.distanceTo(ys);e.setAttribute(`lineDistance`,new Pn(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},xs=class extends et{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class e extends Hn{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Pn(u,3)),this.setAttribute(`normal`,new Pn(d,3)),this.setAttribute(`uv`,new Pn(f,2));function _(){let a=new N,_=new N,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=m[t][e],r=m[t+1][e],i=m[t+1][e+1],a=m[t][e+1];l.push(n,r,a),l.push(r,i,a),v+=6}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new A,m=new N,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cs=class e extends Hn{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Pn(i,3)),this.setAttribute(`normal`,new Pn(i.slice(),3)),this.setAttribute(`uv`,new Pn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new N,r=new N,i=new N;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new N;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new N;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new N,t=new N,n=new N,r=new N,o=new A,s=new A,c=new A;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},ws=new N,Ts=new N,Es=new N,Ds=new bn,Os=class extends Hn{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(pe*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u={},d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Ds;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Ds.getNormal(Es),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Ds[c[e]],o=Ds[c[t]],f=`${n}_${i}`,p=`${i}_${n}`;p in u&&u[p]?(Es.dot(u[p].normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u[p]=null):f in u||(u[f]={index0:s[e],index1:s[t],normal:Es.clone()})}}for(let e in u)if(u[e]){let{index0:t,index1:n}=u[e];ws.fromBufferAttribute(a,t),Ts.fromBufferAttribute(a,n),d.push(ws.x,ws.y,ws.z),d.push(Ts.x,Ts.y,Ts.z)}this.setAttribute(`position`,new Pn(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ks=class e extends Cs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},As=class e extends Hn{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new N,p=new A;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Pn(s,3)),this.setAttribute(`normal`,new Pn(c,3)),this.setAttribute(`uv`,new Pn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},js=class e extends Hn{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new N,d=new N,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Pn(p,3)),this.setAttribute(`normal`,new Pn(m,3)),this.setAttribute(`uv`,new Pn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ms=class e extends Hn{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new N,u=new N,d=new N;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new Pn(o,3)),this.setAttribute(`normal`,new Pn(s,3)),this.setAttribute(`uv`,new Pn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ns=class extends Dn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new P(16777215),this.specular=new P(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new P(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new A(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ps=class extends Dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new P(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new P(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new A(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Fs(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Is(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Ls=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Rs=class extends Ls{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:b,endingEnd:b}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case x:i=e,o=2*t-n;break;case S:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case x:a=e,s=2*n-t;break;case S:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},zs=class extends Ls{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Bs=class extends Ls{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rs(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _:t=this.InterpolantFactoryMethodDiscrete;break;case v:t=this.InterpolantFactoryMethodLinear;break;case y:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _;case this.InterpolantFactoryMethodLinear:return v;case this.InterpolantFactoryMethodSmooth:return y}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Is(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===y,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Vs.prototype.TimeBufferType=Float32Array,Vs.prototype.ValueBufferType=Float32Array,Vs.prototype.DefaultInterpolation=v;var Hs=class extends Vs{};Hs.prototype.ValueTypeName=`bool`,Hs.prototype.ValueBufferType=Array,Hs.prototype.DefaultInterpolation=_,Hs.prototype.InterpolantFactoryMethodLinear=void 0,Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends Vs{};Us.prototype.ValueTypeName=`color`;var Ws=class extends Vs{};Ws.prototype.ValueTypeName=`number`;var Gs=class extends Ls{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ot.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ks=class extends Vs{InterpolantFactoryMethodLinear(e){return new Gs(this.times,this.values,this.getValueSize(),e)}};Ks.prototype.ValueTypeName=`quaternion`,Ks.prototype.DefaultInterpolation=v,Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends Vs{};qs.prototype.ValueTypeName=`string`,qs.prototype.ValueBufferType=Array,qs.prototype.DefaultInterpolation=_,qs.prototype.InterpolantFactoryMethodLinear=void 0,qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Vs{};Js.prototype.ValueTypeName=`vector`;var Ys=class extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new P(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Xs=class extends Ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new P(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zs=new It,Qs=new N,$s=new N,ec=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new A(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new A(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Qs.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qs),$s.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($s),t.updateMatrixWorld(),Zs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tc=new It,nc=new N,rc=new N,ic=class extends ec{constructor(){super(new yr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new A(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),nc.setFromMatrixPosition(e.matrixWorld),n.position.copy(nc),rc.copy(n.position),rc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rc),n.updateMatrixWorld(),r.makeTranslation(-nc.x,-nc.y,-nc.z),tc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc)}},ac=class extends Ys{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ic}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},oc=class extends ec{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sc=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new oc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},cc=`\\[\\]\\.:\\/`,lc=RegExp(`[\\[\\]\\.:\\/]`,`g`),uc=`[^\\[\\]\\.:\\/]`,dc=`[^`+cc.replace(`\\.`,``)+`]`,fc=`((?:WC+[\\/:])*)`.replace(`WC`,uc),pc=`(WCOD+)?`.replace(`WCOD`,dc),mc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,uc),hc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,uc),gc=RegExp(`^`+fc+pc+mc+hc+`$`),_c=[`material`,`materials`,`bones`,`map`],vc=class{constructor(e,t,n){let r=n||yc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lc,``)}static parseTrackName(e){let t=gc.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_c.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yc.Composite=vc,yc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yc.prototype.GetterByBindingType=[yc.prototype._getValue_direct,yc.prototype._getValue_array,yc.prototype._getValue_arrayElement,yc.prototype._getValue_toArray],yc.prototype.SetterByBindingTypeAndVersioning=[[yc.prototype._setValue_direct,yc.prototype._setValue_direct_setNeedsUpdate,yc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yc.prototype._setValue_array,yc.prototype._setValue_array_setNeedsUpdate,yc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yc.prototype._setValue_arrayElement,yc.prototype._setValue_arrayElement_setNeedsUpdate,yc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yc.prototype._setValue_fromArray,yc.prototype._setValue_fromArray_setNeedsUpdate,yc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bc=class{constructor(e,t,n=0,r=1/0){this.ray=new Ft(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new qt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}intersectObject(e,t=!0,n=[]){return Sc(e,this,n,t),n.sort(xc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Sc(e[r],this,n,t);return n.sort(xc),n}};function xc(e,t){return e.distance-t.distance}function Sc(e,t,n,r){if(e.layers.test(t.layers)&&e.raycast(t,n),r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Sc(r[e],t,n,!0)}}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`160`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`160`);function Cc(e,t,n,r){let i=e.index?e.toNonIndexed():e,a=new It().compose(new N(n[0],n[1],n[2]),new ot().setFromEuler(new Kt(r?r[0]:0,r?r[1]:0,r?r[2]:0)),new N(1,1,1));i.applyMatrix4(a);let o=i.attributes.position.count,s=new Float32Array(o*3),c=new P(t);for(let e=0;e<o;e++)s[e*3]=c.r,s[e*3+1]=c.g,s[e*3+2]=c.b;return i.setAttribute(`color`,new jn(s,3)),i}var L=(e,t,n,r,i,a,o,s)=>Cc(new lr(e,t,n),r,[i,-.5+a+t/2,o],s),wc=(e,t,n,r,i,a)=>Cc(new Ss(e,t,n,a||8),r,[0,-.5+i+n/2,0]);function R(e){let t=0;e.forEach(e=>t+=e.attributes.position.count);let n=new Float32Array(t*3),r=new Float32Array(t*3),i=new Float32Array(t*3),a=0;e.forEach(e=>{n.set(e.attributes.position.array,a),r.set(e.attributes.normal.array,a),i.set(e.attributes.color.array,a),a+=e.attributes.position.count*3,e.dispose()});let o=new Hn;return o.setAttribute(`position`,new jn(n,3)),o.setAttribute(`normal`,new jn(r,3)),o.setAttribute(`color`,new jn(i,3)),o.computeBoundingBox(),o.computeBoundingSphere(),o}var Tc=e=>R([L(1,1,1,e,0,0,0)]),Ec=3971653,Dc=5748826,Oc=16184042,kc=9425908,Ac=13129021,jc=11880495,z=2826560,Mc=11565637,B=9067059,Nc=[15022139,16765514,5223258,3827414,10186710],Pc=(e,t,n,r,i,a,o,s=1,c)=>{let l=new ks(1,s);return l.scale(e,t,n),Cc(l,r,[i,-.5+a,o],c)},Fc=(e,t,n,r,i,a,o,s=6)=>Cc(new Ss(e,t,n,s),r,[i,-.5+a+n/2,o]),Ic=(e,t,n,r)=>[Fc((r||.045)*.7,r||.045,n,Ec,e,0,t),Pc(.08,.016,.04,Dc,e+.07,n*.4,t,0,[0,0,.35])],Lc=[[-.22,-.16,.34],[.2,-.04,.46],[-.03,.22,.28]],Rc=e=>(e.translate(0,.5,0),e.scale(1.25,1.35,1.25),e.translate(0,-.5,0),e.computeBoundingBox(),e.computeBoundingSphere(),e),zc=e=>Rc(R(Lc.flatMap(t=>e(t[0],t[1],t[2])))),Bc=(e,t,n,r,i,a,o,s,c)=>Array.from({length:i},(l,u)=>{let d=u/i*Math.PI*2;return Pc(o/2,.02,s/2,c?c[u%c.length]:r,e+Math.cos(d)*a,n,t-Math.sin(d)*a,0,[0,d,.3])}),Vc=(e,t,n)=>[Pc(.5,.46,.5,t,0,1.28,0,2),...[[.32,.14],[-.3,-.1],[.06,.34],[-.08,-.33],[.26,-.24],[-.22,.26]].map(([n,r],i)=>Pc(.33,.31,.33,i%2?e:t,n,1.06+i%3*.05,r,2)),Pc(.32,.3,.32,n,.1,1.62,-.04,2),Pc(.22,.2,.22,n,-.2,1.5,.2,2)],Hc=()=>[Fc(.07,.12,1.05,9067059,0,0,0,8)],V=16777215,Uc=9067059,Wc=11102266;function Gc(e,t,n,r,i,a){let o=-.5,s=e-.5,c=[];return n>o&&c.push(L(n-o,t,1,Oc,(n+o)/2,0,0)),r<s&&c.push(L(s-r,t,1,Oc,(r+s)/2,0,0)),i>0&&c.push(L(r-n,i,1,Oc,(n+r)/2,0,0)),a<t&&c.push(L(r-n,t-a,1,Oc,(n+r)/2,a,0)),c}function Kc(e,t,n,r){let i=[L(.05,r-n,1.04,V,e+.025,n,0),L(.05,r-n,1.04,V,t-.025,n,0),L(t-e,.05,1.04,V,(e+t)/2,r-.05,0)];return n>0&&i.push(L(t-e,.05,1.04,V,(e+t)/2,n,0)),i}function qc(e,t,n,r,i){let a=[];for(let[o,s]of[[.1,.3],[.2,.15]])a.push(L(o,s,1,Oc,e+o/2,r-s,0),L(o,s,1,Oc,t-o/2,r-s,0)),i&&a.push(L(o,s,1,Oc,e+o/2,n,0),L(o,s,1,Oc,t-o/2,n,0));return a}var Jc=(e,t,n,r)=>R([L(t-e,r-n,.04,kc,(e+t)/2,n,0)]),Yc=(e,t,n)=>L(.05,n-t,.07,V,e,t,0),Xc=(e,t,n)=>L(t-e,.05,.07,V,(e+t)/2,n-.025,0),Zc=(e,t,n,r=Uc,i=Wc)=>R([L(t,1.96,.08,r,e,0,0),L(t-.24,.66,.1,i,e,1.1,0),L(t-.24,.66,.1,i,e,.22,0),L(.06,.06,.14,16765514,e+n*(t/2-.11),.98,0)]),Qc=e=>R([L(.89,1.97,.08,11876399,e,0,0),L(.89,.1,.1,V,e,0,0),L(.89,.1,.1,V,e,1.87,0),L(.89,.1,.1,V,e,.94,0),L(.1,1.97,.1,V,e-.395,0,0),L(.1,1.97,.1,V,e+.395,0,0)]);function $c(e,t,n,r){let i=[];for(let e of n)for(let n=1;n<e.length-1;n++){let a=t[e[0]],o=t[e[n]],s=t[e[n+1]],c=o[0]-a[0],l=o[1]-a[1],u=o[2]-a[2],d=s[0]-a[0],f=s[1]-a[1],p=s[2]-a[2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d,_=(a[0]+o[0]+s[0])/3-r[0],v=(a[1]+o[1]+s[1])/3-r[1],y=(a[2]+o[2]+s[2])/3-r[2];if(m*_+h*v+g*y<0){let e=o;o=s,s=e}i.push(a[0],a[1]-.5,a[2],o[0],o[1]-.5,o[2],s[0],s[1]-.5,s[2])}let a=new Hn;a.setAttribute(`position`,new Pn(i,3)),a.computeVertexNormals();let o=new P(e),s=new Float32Array(i.length);for(let e=0;e<s.length;e+=3)s[e]=o.r,s[e+1]=o.g,s[e+2]=o.b;return a.setAttribute(`color`,new jn(s,3)),a}var el=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5]],tl=(e=Ac)=>$c(e,[...el,[-.5,1,-.5],[.5,1,-.5]],[[0,1,2,3],[0,1,5,4],[3,2,5,4],[0,3,4],[1,2,5]],[0,.2,-.2]),nl=(e=Ac)=>$c(e,[...el,[-.5,.5,0],[.5,.5,0]],[[0,1,2,3],[3,2,5,4],[0,1,5,4],[0,3,4],[1,2,5]],[0,.1,0]),rl=[[``,Ac],[`Wood`,10119999],[`Slate`,7041664]],H={grass:{name:`عشب`,cat:`cube`,color:6469711,geo:()=>R([L(1,.78,1,10119999,0,0,0),L(1,.22,1,6469711,0,.78,0)])},stone:{name:`حجر`,cat:`cube`,color:11119030,geo:()=>Tc(11119030)},wood:{name:`خشب`,cat:`cube`,color:11565637,geo:()=>Tc(11565637)},white:{name:`أبيض`,cat:`cube`,color:16184042,geo:()=>Tc(16184042)},pink:{name:`وردي`,cat:`cube`,color:15765430,geo:()=>Tc(15765430)},purple:{name:`بنفسجي`,cat:`cube`,color:10186710,geo:()=>Tc(10186710)},yellow:{name:`أصفر`,cat:`cube`,color:16765514,geo:()=>Tc(16765514)},brick:{name:`طوب`,cat:`cube`,color:12082244,geo:()=>R([L(1,1,1,12082244,0,0,0),L(1.004,.03,1.004,14268579,0,.31,0),L(1.004,.03,1.004,14268579,0,.65,0)])},barn:{name:`خشب أحمر`,cat:`cube`,color:11876399,geo:()=>R([L(1,1,1,11876399,0,0,0),L(.02,1,1.004,9382435,.25,0,0),L(.02,1,1.004,9382435,-.25,0,0),L(1.004,1,.02,9382435,0,0,.25),L(1.004,1,.02,9382435,0,0,-.25)])},water:{name:`ماء`,cat:`cube`,color:5224430,geo:()=>Tc(5224430)},rose:{name:`وردة`,cat:`flower`,geo:()=>zc((e,t,n)=>Ic(e,t,n).concat([Pc(.11,.09,.11,14691651,e,n+.07,t),Pc(.065,.06,.065,12066101,e,n+.14,t)],Bc(e,t,n+.05,14691651,5,.07,.1,.07)))},tulip:{name:`توليب`,cat:`flower`,geo:()=>zc((e,t,n)=>Ic(e,t,n).concat([Pc(.085,.12,.085,16764718,e,n+.1,t),Pc(.04,.04,.04,16751150,e,n+.21,t)]))},daisy:{name:`أقحوان`,cat:`flower`,geo:()=>zc((e,t,n)=>Ic(e,t,n).concat([Pc(.05,.035,.05,16762161,e,n+.02,t)],Bc(e,t,n,16777215,8,.085,.1,.045)))},violet:{name:`بنفسج`,cat:`flower`,geo:()=>zc((e,t,n)=>Ic(e,t,n*.7).concat([Pc(.035,.03,.035,16769126,e,n*.7+.02,t)],Bc(e,t,n*.7,8014040,5,.07,.11,.08)))},carnation:{name:`قرنفل`,cat:`flower`,geo:()=>zc((e,t,n)=>Ic(e,t,n).concat([Pc(.1,.07,.1,16744368,e,n+.05,t),Pc(.05,.04,.05,16766694,e,n+.11,t)],Bc(e,t,n+.03,16732051,7,.09,.09,.06)))},sunflower:{name:`عبّاد الشمس`,cat:`flower`,geo:()=>R(Ic(0,0,.8,.06).concat([Pc(.12,.025,.06,Dc,-.1,.5,0,0,[0,0,-.35]),Pc(.12,.04,.12,7029795,0,.83,0)],Bc(0,0,.82,16762910,12,.19,.16,.08,[16762910,16768341])))},bench:{name:`مقعد`,cat:`decor`,geo:()=>R([L(.92,.07,.36,13208139,0,.26,.02),L(.92,.3,.06,13208139,0,.36,-.17),L(.07,.26,.07,7227946,-.38,0,.14),L(.07,.26,.07,7227946,.38,0,.14),L(.07,.4,.07,7227946,-.38,0,-.17),L(.07,.4,.07,7227946,.38,0,-.17),L(.07,.05,.36,7227946,-.42,.42,.02),L(.07,.05,.36,7227946,.42,.42,.02)])},tree:{name:`شجرة`,cat:`decor`,geo:()=>R([...Hc(),...Vc(4168523,5223258,6735212)])},blossom:{name:`شجرة مزهرة`,cat:`decor`,geo:()=>R([...Hc(),...Vc(16027576,16361929,16565980)])},bush:{name:`شجيرة`,cat:`decor`,geo:()=>R([Pc(.38,.3,.38,4168523,0,.22,0,2),Pc(.26,.22,.26,4168523,.24,.17,.14,2),Pc(.27,.22,.27,4168523,-.24,.17,-.1,2),Pc(.26,.22,.26,5617246,.02,.42,-.02,2),Pc(.06,.05,.06,16744368,.3,.38,.26,1),Pc(.06,.05,.06,16744368,-.33,.34,-.2,1),Pc(.05,.05,.05,16744368,-.05,.62,.12,1)])},fence:{name:`سياج`,cat:`decor`,geo:()=>R([L(1,.07,.05,16777215,0,.16,0),L(1,.07,.05,16777215,0,.4,0)].concat([-.4,-.2,0,.2,.4].map(e=>L(.1,.56,.07,16513007,e,0,0))))},tile:{name:`بلاطة`,cat:`decor`,flat:!0,geo:()=>R([L(.98,.06,.98,14272419,0,0,0),L(.8,.075,.8,15260088,0,0,0)])},fountain:{name:`نافورة`,cat:`decor`,stars:1,geo:()=>R([wc(.48,.5,.24,12171718,0),wc(.4,.4,.03,5619186,.24),wc(.07,.1,.5,13224404,.24),wc(.26,.12,.1,12171718,.7),wc(.21,.21,.03,5619186,.8),L(.08,.14,.08,10148858,0,.83,0)])},lantern:{name:`فانوس`,cat:`decor`,stars:2,glow:!0,geo:()=>R([L(.22,.06,.22,4867160,0,0,0),L(.08,.8,.08,4867160,0,.06,0),L(.24,.24,.24,16769930,0,.86,0),L(.3,.05,.3,4867160,0,1.1,0)])},bunny:{name:`أرنب`,cat:`animal`,stars:3,geo:()=>R([L(.3,.26,.4,16777215,0,.05,-.04),L(.1,.05,.14,15920352,-.1,0,.1),L(.1,.05,.14,15920352,.1,0,.1),L(.26,.24,.24,16777215,0,.28,.14),L(.07,.26,.05,16777215,-.07,.52,.12),L(.07,.26,.05,16777215,.07,.52,.12),L(.03,.18,.02,16230596,-.07,.55,.146),L(.03,.18,.02,16230596,.07,.55,.146),L(.1,.1,.1,16777215,0,.14,-.28),L(.04,.05,.02,2826560,-.07,.4,.26),L(.04,.05,.02,2826560,.07,.4,.26),L(.05,.04,.02,15755931,0,.33,.26)])},window:{name:`نافذة مربعة`,cat:`open`,solid:!0,opening:!0,keep:[V],geo:()=>R([...Gc(1,1,-.38,.38,.1,.9),...Kc(-.38,.38,.1,.9),Yc(0,.1,.9),Xc(-.38,.38,.5)]),glass:()=>Jc(-.38,.38,.1,.9)},winWide:{name:`نافذة عريضة`,cat:`open`,solid:!0,opening:!0,size:[2,1,1],keep:[V],geo:()=>R([...Gc(2,1,-.38,1.38,.1,.9),...Kc(-.38,1.38,.1,.9),Yc(.5,.1,.9)]),glass:()=>Jc(-.38,1.38,.1,.9)},winTall:{name:`نافذة طويلة`,cat:`open`,solid:!0,opening:!0,size:[1,2,1],keep:[V],geo:()=>R([...Gc(1,2,-.38,.38,.5,1.95),...Kc(-.38,.38,.5,1.95),Xc(-.38,.38,1.22)]),glass:()=>Jc(-.38,.38,.5,1.95)},winArch:{name:`نافذة مقوّسة`,cat:`open`,solid:!0,opening:!0,size:[1,2,1],keep:[V],geo:()=>R([...Gc(1,2,-.38,.38,.5,1.98),...qc(-.38,.38,.5,1.98),Yc(0,.5,1.98),Xc(-.38,.38,1.5)]),glass:()=>Jc(-.38,.38,.5,1.98)},winRound:{name:`نافذة دائرية`,cat:`open`,solid:!0,opening:!0,keep:[V],geo:()=>R([...Gc(1,1,-.34,.34,.16,.84),...qc(-.34,.34,.16,.84,!0),Yc(0,.16,.84),Xc(-.34,.34,.5)]),glass:()=>Jc(-.34,.34,.16,.84)},winShutter:{name:`نافذة بمصاريع`,cat:`open`,solid:!0,opening:!0,keep:[V,4168523,3112250],geo:()=>R([...Gc(1,1,-.26,.26,.1,.9),...Kc(-.26,.26,.1,.9),Xc(-.26,.26,.5),L(.2,.82,.05,4168523,.37,.09,.52),L(.2,.82,.05,4168523,-.37,.09,.52),...[.25,.48,.71].flatMap(e=>[L(.15,.03,.06,3112250,.37,e,.525),L(.15,.03,.06,3112250,-.37,e,.525)])]),glass:()=>Jc(-.2,.2,.2,.8)},winBig:{name:`نافذة كبيرة`,cat:`open`,solid:!0,opening:!0,size:[2,2,1],keep:[V],geo:()=>R([...Gc(2,2,-.38,1.38,.7,1.95),...Kc(-.38,1.38,.7,1.95),Yc(.5,.7,1.95),Xc(-.38,1.38,1.3)]),glass:()=>Jc(-.38,1.38,.7,1.95)},door:{name:`باب خشبي`,cat:`open`,solid:!0,opening:!0,door:!0,size:[1,2,1],keep:[V],geo:()=>R([...Gc(1,2,-.38,.38,0,1.98),...Kc(-.38,.38,0,1.98)]),leaves:[{geo:()=>Zc(0,.74,1),hinge:[-.37,0],dir:1}]},doorGlass:{name:`باب زجاجي`,cat:`open`,solid:!0,opening:!0,door:!0,size:[1,2,1],keep:[V],geo:()=>R([...Gc(1,2,-.38,.38,0,1.98),...Kc(-.38,.38,0,1.98)]),leaves:[{geo:()=>R([L(.1,1.96,.08,V,.32,0,0),L(.1,1.96,.08,V,-.32,0,0),L(.54,.14,.08,V,0,0,0),L(.54,.14,.08,V,0,1.82,0),L(.54,.06,.08,V,0,.95,0),L(.04,.2,.14,9211033,.3,.9,0)]),hinge:[-.37,0],dir:1},{geo:()=>R([L(.54,1.68,.03,kc,0,.14,0)]),glass:!0,hinge:[-.37,0],dir:1}]},doorDouble:{name:`باب مزدوج`,cat:`open`,solid:!0,opening:!0,door:!0,size:[2,2,1],keep:[V],geo:()=>R([...Gc(2,2,-.3,1.3,0,1.98),...Kc(-.3,1.3,0,1.98)]),leaves:[{geo:()=>Zc(.1,.78,1),hinge:[-.29,0],dir:1},{geo:()=>Zc(.9,.78,-1),hinge:[1.29,0],dir:-1}]},doorArch:{name:`باب مقوّس`,cat:`open`,solid:!0,opening:!0,door:!0,size:[1,2,1],keep:[V],geo:()=>R([...Gc(1,2,-.38,.38,0,2),...qc(-.38,.38,0,2)]),leaves:[{geo:()=>Zc(0,.74,1,3116931,4172187),hinge:[-.37,0],dir:1}]},barnDoor:{name:`باب حظيرة`,cat:`open`,solid:!0,opening:!0,door:!0,size:[2,2,1],keep:[V],geo:()=>R(Gc(2,2,-.4,1.4,0,2)),leaves:[{geo:()=>Qc(.05),hinge:[-.4,0],dir:1},{geo:()=>Qc(.95),hinge:[1.4,0],dir:-1}]},garageDoor:{name:`باب موقف`,cat:`open`,solid:!0,opening:!0,door:!0,size:[2,2,1],keep:[V],geo:()=>R(Gc(2,2,-.4,1.4,0,1.98)),leaves:[{geo:()=>R([L(1.78,1.96,.08,14672872,.5,0,0),...[.49,.98,1.47].map(e=>L(1.78,.03,.1,11186877,.5,e,0))]),top:1.98}]},gate:{name:`باب حديقة`,cat:`open`,door:!0,geo:()=>R([L(.1,.7,.1,16513007,.45,0,0),L(.1,.7,.1,16513007,-.45,0,0)]),leaves:[{geo:()=>R([...[-.3,-.15,0,.15,.3].map(e=>L(.1,.5,.06,16513007,e,.04,0)),L(.8,.06,.05,16777215,0,.14,0),L(.8,.06,.05,16777215,0,.38,0)]),hinge:[-.4,0],dir:1}]},plank:{name:`أرضية خشب`,cat:`house`,flat:!0,geo:()=>R([L(1,.05,1,13208139,0,0,0),L(1,.055,.02,9067059,0,0,-.25),L(1,.055,.02,9067059,0,0,.25)])},railing:{name:`درابزين`,cat:`house`,geo:()=>R([L(1,.06,.06,V,0,.6,0),L(1,.05,.06,V,0,.04,0),...[-.4,-.2,0,.2,.4].map(e=>L(.05,.6,.05,16052716,e,0,0))])},column:{name:`عمود`,cat:`house`,solid:!0,geo:()=>R([L(.6,.12,.6,15262940,0,0,0),wc(.2,.2,.76,16052716,.12,10),L(.6,.12,.6,15262940,0,.88,0)])},awning:{name:`مظلة مدخل`,cat:`house`,thin:!0,keep:[V],geo:()=>R([L(.06,1.9,.06,V,.44,0,.44),L(.06,1.9,.06,V,-.44,0,.44),L(1,.08,1.1,15022139,0,2,0,[.25,0,0]),L(.2,.085,1.1,V,.3,2,0,[.25,0,0]),L(.2,.085,1.1,V,-.3,2,0,[.25,0,0])])},stoop:{name:`درجات المدخل`,cat:`house`,flat:!0,geo:()=>R([L(1,.14,1,12171718,0,0,0),L(1,.28,.5,13224404,0,0,-.25)])},mailbox:{name:`صندوق بريد`,cat:`house`,keep:[B,16765514],geo:()=>R([L(.08,.7,.08,B,0,0,0),L(.3,.22,.44,15022139,0,.7,0),L(.04,.16,.04,16765514,.17,.78,.1)])},wallLamp:{name:`مصباح حائط`,cat:`light`,thin:!0,glow:!0,keep:[4867160],geo:()=>R([L(.06,.06,.3,4867160,0,1.3,-.34),L(.18,.22,.18,16769930,0,1.14,-.2),L(.22,.04,.22,4867160,0,1.36,-.2)])},flowerBox:{name:`أصيص نافذة`,cat:`house`,thin:!0,keep:[Dc,14691651,16764718,16744368],geo:()=>R([L(.8,.18,.2,B,0,.8,-.38),L(.7,.06,.16,Dc,0,.95,-.38),L(.1,.12,.1,14691651,-.25,.98,-.38),L(.1,.12,.1,16764718,0,.98,-.38),L(.1,.12,.1,16744368,.25,.98,-.38)])},floorTile:{name:`بلاط`,cat:`house`,flat:!0,geo:()=>R([L(1,.05,1,15331058,0,0,0),L(.5,.055,.5,12174028,-.25,0,-.25),L(.5,.055,.5,12174028,.25,0,.25)])},floorMarble:{name:`رخام`,cat:`house`,flat:!0,geo:()=>R([L(1,.05,1,16052716,0,0,0),L(.6,.055,.03,13617341,0,0,-.2,[0,.5,0]),L(.4,.055,.03,13617341,.15,0,.25,[0,-.4,0])])},carpet:{name:`سجاد`,cat:`house`,flat:!0,geo:()=>R([L(1,.06,1,13187694,0,0,0),L(.9,.065,.9,14829439,0,0,0)])},floorSlab:{name:`أرضية طابق`,cat:`house`,solid:!0,geo:()=>R([L(1,.9,1,15261648,0,0,0),L(1,.1,1,13208139,0,.9,0)])},stairs:{name:`درج`,cat:`house`,solid:!0,size:[1,3,3],cells:[[0,0,0],[0,0,1],[0,1,1],[0,0,2],[0,1,2],[0,2,2]],clears:[[0,2,-1],[0,2,0],[0,2,1],[0,2,2]],geo:()=>R([...Array(12).keys()].flatMap(e=>[L(1,(e+1)*.25-.05,.25,11565637,0,0,-.375+e*.25),L(1,.05,.25,13208139,0,(e+1)*.25-.05,-.375+e*.25)]))},roof:{name:`سقف مائل`,cat:`house`,solid:!0,roof:!0,geo:()=>R([tl()])},roofCorner:{name:`زاوية سقف`,cat:`house`,solid:!0,roof:!0,geo:()=>R([$c(Ac,[...el,[-.5,1,-.5]],[[0,1,2,3],[0,3,4],[0,1,4],[4,3,2],[4,2,1]],[-.2,.15,-.2])])},roofValley:{name:`زاوية داخلية`,cat:`house`,solid:!0,roof:!0,geo:()=>R([$c(Ac,[...el,[-.5,1,-.5],[.5,1,-.5],[-.5,1,.5]],[[0,1,2,3],[0,3,6,4],[0,1,5,4],[1,2,5],[3,2,6],[2,5,4],[2,4,6]],[-.2,.2,-.2])])},roofTop:{name:`قمة سقف`,cat:`house`,solid:!0,roof:!0,geo:()=>R([nl()])},roofEnd:{name:`نهاية قمة`,cat:`house`,solid:!0,roof:!0,geo:()=>R([$c(Ac,[...el,[-.5,.5,0],[0,.5,0]],[[0,1,2,3],[1,2,5],[3,2,5,4],[0,1,5,4],[0,3,4]],[-.1,.1,0])])},roofPeak:{name:`قمة برج`,cat:`house`,solid:!0,roof:!0,geo:()=>R([$c(Ac,[...el,[0,.5,0]],[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]],[0,.1,0])])},roofFlat:{name:`سقف مكعب`,cat:`house`,solid:!0,roof:!0,geo:()=>Tc(Ac)},roofSlab:{name:`سقف مسطّح`,cat:`house`,solid:!0,roof:!0,geo:()=>R([L(1,.25,1,Ac,0,0,0)])},roofEdge:{name:`حافة سقف`,cat:`house`,solid:!0,roof:!0,geo:()=>R([L(1,.6,1,Ac,0,0,0),L(1.04,.08,1.04,jc,0,.6,0)])},skylight:{name:`نافذة سقف`,cat:`house`,solid:!0,roof:!0,keep:[V],geo:()=>R([tl(),L(.6,.05,.7,V,0,.49,0,[Math.PI/4,0,0])]),glass:()=>R([L(.48,.05,.58,kc,0,.52,0,[Math.PI/4,0,0])])},gableFill:{name:`جدار السقف`,cat:`house`,solid:!0,roof:!0,hidden:!0,geo:()=>Tc(Oc)},chimney:{name:`مدخنة`,cat:`house`,roof:!0,keep:[z],geo:()=>R([L(.4,1.6,.4,11031098,0,-.9,0),L(.5,.1,.5,9191211,0,.7,0),L(.3,.04,.3,z,0,.8,0)])},bed:{name:`سرير`,cat:`furniture`,size:[1,1,2],keep:[B,16777215],geo:()=>R([L(.94,.28,1.96,B,0,0,.5),L(.94,.95,.08,B,0,0,-.45),L(.94,.45,.06,B,0,0,1.46),L(.86,.16,1.8,16777215,0,.28,.52),L(.88,.18,1.1,15765430,0,.29,.9),L(.6,.1,.3,16777215,0,.44,-.18)])},bedDouble:{name:`سرير مزدوج`,cat:`furniture`,size:[2,1,2],keep:[B,16777215],geo:()=>R([L(1.94,.28,1.96,B,.5,0,.5),L(1.94,1,.08,B,.5,0,-.45),L(1.94,.45,.06,B,.5,0,1.46),L(1.84,.16,1.8,16777215,.5,.28,.52),L(1.86,.18,1.1,10186710,.5,.29,.9),L(.6,.1,.3,16777215,.02,.44,-.18),L(.6,.1,.3,16777215,.98,.44,-.18)])},table:{name:`طاولة`,cat:`furniture`,geo:()=>R([L(.92,.08,.92,13208139,0,.48,0)].concat([[.38,.38],[-.38,.38],[.38,-.38],[-.38,-.38]].map(e=>L(.08,.48,.08,B,e[0],0,e[1]))))},chair:{name:`كرسي`,cat:`furniture`,geo:()=>R([L(.46,.06,.46,13208139,0,.28,.02),L(.46,.42,.06,13208139,0,.34,-.2)].concat([[.19,.21],[-.19,.21],[.19,-.17],[-.19,-.17]].map(e=>L(.06,.28,.06,B,e[0],0,e[1]))))},sofa:{name:`كنبة`,cat:`furniture`,size:[2,1,1],keep:[z],geo:()=>R([L(1.9,.3,.62,5224430,.5,.12,.06),L(1.9,.76,.2,5224430,.5,.12,-.33),L(.16,.52,.62,3840726,1.37,.12,.06),L(.16,.52,.62,3840726,-.37,.12,.06),L(.74,.07,.5,3840726,.1,.42,.1),L(.74,.07,.5,3840726,.9,.42,.1)].concat([[1.38,.28],[-.38,.28],[1.38,-.36],[-.38,-.36]].map(e=>L(.08,.12,.08,z,e[0],0,e[1]))))},armchair:{name:`كنبة مفردة`,cat:`furniture`,keep:[z],geo:()=>R([L(.94,.3,.6,5224430,0,.12,.06),L(.94,.76,.2,5224430,0,.12,-.33),L(.15,.52,.6,3840726,.395,.12,.06),L(.15,.52,.6,3840726,-.395,.12,.06)].concat([[.38,.28],[-.38,.28],[.38,-.36],[-.38,-.36]].map(e=>L(.08,.12,.08,z,e[0],0,e[1]))))},wardrobe:{name:`خزانة`,cat:`furniture`,keep:[16765514],geo:()=>R([L(.9,1.3,.46,Mc,0,0,-.22),L(.4,1.12,.03,13208139,.21,.1,.02),L(.4,1.12,.03,13208139,-.21,.1,.02),L(.05,.08,.04,16765514,.06,.6,.05),L(.05,.08,.04,16765514,-.06,.6,.05)])},bookshelf:{name:`مكتبة`,cat:`furniture`,keep:Nc,geo:()=>R([L(.06,1.2,.36,B,.42,0,-.28),L(.06,1.2,.36,B,-.42,0,-.28),L(.9,1.2,.04,B,0,0,-.44)].concat([0,.38,.76,1.15].map(e=>L(.9,.05,.36,B,0,e,-.28)),...[.05,.43,.81].map((e,t)=>[-.3,-.15,0,.15,.3].map((n,r)=>L(.12,.22+(r+t)%3*.03,.24,Nc[(r+t*2)%5],n,e,-.28)))))},lamp:{name:`مصباح أرضي`,cat:`light`,glow:!0,keep:[4867160],geo:()=>R([L(.24,.05,.24,4867160,0,0,0),L(.05,.9,.05,4867160,0,.05,0),L(.34,.26,.34,16769930,0,.9,0)])},rug:{name:`سجادة`,cat:`furniture`,flat:!0,geo:()=>R([L(.98,.04,.98,14829439,0,0,0),L(.74,.05,.74,16766694,0,0,0)])},curtain:{name:`ستارة`,cat:`furniture`,thin:!0,keep:[4867160],geo:()=>R([L(1,.05,.05,4867160,0,.92,-.43),L(.3,.9,.07,14829439,.34,.03,-.43),L(.3,.9,.07,14829439,-.34,.03,-.43),L(.96,.14,.08,13187694,0,.8,-.43)])},tv:{name:`تلفاز`,cat:`furniture`,keep:[z,5224430],geo:()=>R([L(.84,.3,.36,Mc,0,0,-.1),L(.8,.46,.05,z,0,.32,-.1),L(.7,.36,.02,5224430,0,.37,-.07)])},plant:{name:`نبتة`,cat:`furniture`,keep:[Ec,Dc],geo:()=>R([L(.3,.24,.3,13129021,0,0,0),L(.06,.3,.06,Ec,0,.24,0),L(.4,.16,.4,Dc,0,.44,0),L(.26,.14,.26,Ec,0,.6,0)])},stove:{name:`فرن`,cat:`furniture`,keep:[z,4867160,15022139],geo:()=>R([L(.92,.72,.84,Oc,0,0,-.04),L(.92,.03,.84,4867160,0,.72,-.04),L(.6,.3,.02,z,0,.2,.385)].concat([[.2,.14],[-.2,.14],[.2,-.22],[-.2,-.22]].map(e=>L(.2,.02,.2,z,e[0],.75,e[1])),[-.3,-.1,.1,.3].map(e=>L(.06,.06,.03,15022139,e,.6,.39))))},fridge:{name:`ثلاجة`,cat:`furniture`,keep:[9211033],geo:()=>R([L(.82,1.4,.74,15331058,0,0,-.08),L(.82,.02,.02,9211033,0,.9,.295),L(.04,.3,.04,9211033,.3,.5,.31),L(.04,.2,.04,9211033,.3,1,.31)])},sink:{name:`مغسلة`,cat:`furniture`,keep:[5619186,9211033,12171718],geo:()=>R([L(.92,.7,.84,Oc,0,0,-.04),L(.92,.05,.84,12171718,0,.7,-.04),L(.5,.02,.4,5619186,0,.75,0),L(.05,.2,.05,9211033,0,.75,-.32),L(.05,.05,.18,9211033,0,.92,-.25),L(.02,.5,.02,9211033,0,.1,.385)])},counter:{name:`خزانة مطبخ`,cat:`furniture`,keep:[13208139,9211033],geo:()=>R([L(.92,.7,.84,Oc,0,0,-.04),L(.96,.06,.88,13208139,0,.7,-.04),L(.2,.04,.03,9211033,.22,.5,.39),L(.2,.04,.03,9211033,-.22,.5,.39)])},desk:{name:`مكتب`,cat:`furniture`,keep:[3827414],geo:()=>R([L(.94,.07,.6,13208139,0,.52,-.12),L(.3,.52,.56,Mc,.3,0,-.12),L(.07,.52,.07,B,-.4,0,.1),L(.07,.52,.07,B,-.4,0,-.34),L(.22,.04,.16,3827414,-.2,.59,-.1),L(.04,.06,.03,16765514,.3,.3,.17)])},kidBed:{name:`سرير طفل`,cat:`furniture`,size:[1,1,2],keep:[V,5224430],geo:()=>R([L(.9,.24,1.9,5224430,0,0,.5),L(.9,.8,.08,5224430,0,0,-.43),L(.9,.5,.06,5224430,0,0,1.43),L(.8,.14,1.74,V,0,.24,.5),L(.82,.16,1,16765514,0,.25,.86),L(.5,.09,.26,V,0,.38,-.18)])},toyBox:{name:`صندوق ألعاب`,cat:`furniture`,keep:[16765514,5223258,3827414],geo:()=>R([L(.7,.4,.5,15022139,0,0,0),L(.74,.06,.54,16765514,0,.4,0),L(.16,.16,.16,5223258,-.15,.46,0),L(.14,.14,.14,3827414,.15,.46,.05)])},fireplace:{name:`مدفأة`,cat:`furniture`,keep:[z,16747566,16765514,13208139],geo:()=>R([L(.94,1,.4,12082244,0,0,-.28),L(.5,.5,.06,z,0,0,-.07),L(.3,.25,.06,16747566,0,.02,-.05),L(.16,.16,.07,16765514,0,.04,-.04),L(1,.08,.5,13208139,0,1,-.25),L(.6,.8,.3,12082244,0,1.08,-.33)])},clock:{name:`ساعة حائط`,cat:`furniture`,thin:!0,keep:[V,z],geo:()=>R([L(.46,.46,.03,6963110,0,.87,-.47),L(.4,.4,.05,V,0,.9,-.46),L(.03,.16,.02,z,0,1.1,-.42),L(.12,.03,.02,z,.05,1.085,-.42)])},painting:{name:`لوحة`,cat:`furniture`,thin:!0,keep:[9425908,16765514,5223258],geo:()=>R([L(.7,.5,.05,13208139,0,.8,-.46),L(.6,.4,.03,9425908,0,.85,-.43),L(.12,.12,.02,16765514,.15,1.07,-.41),L(.6,.14,.02,5223258,0,.85,-.41)])},shelf:{name:`رفّ`,cat:`furniture`,thin:!0,keep:Nc,geo:()=>R([L(.9,.05,.24,B,0,.95,-.36),L(.05,.16,.2,B,.35,.79,-.38),L(.05,.16,.2,B,-.35,.79,-.38),...[-.3,-.2,-.1].map((e,t)=>L(.08,.2+t*.02,.16,Nc[t],e,1,-.36)),L(.14,.12,.14,13129021,.25,1,-.36)])},bathtub:{name:`حوض استحمام`,cat:`bath`,size:[1,1,2],keep:[8177902,9211033],geo:()=>R([L(.9,.5,1.8,V,0,.05,.5),L(.74,.03,1.64,8177902,0,.55,.5),L(.1,.05,.1,9211033,.35,0,-.3),L(.1,.05,.1,9211033,-.35,0,-.3),L(.1,.05,.1,9211033,.35,0,1.3),L(.1,.05,.1,9211033,-.35,0,1.3),L(.06,.22,.06,9211033,0,.55,-.32),L(.06,.06,.2,9211033,0,.74,-.25)])},toilet:{name:`مرحاض`,cat:`bath`,keep:[9211033],geo:()=>R([L(.4,.3,.5,V,0,0,.05),L(.46,.06,.52,16052716,0,.3,.08),L(.5,.5,.2,V,0,.25,-.3),L(.1,.03,.08,9211033,0,.75,-.3)])},basin:{name:`مغسلة`,cat:`bath`,keep:[8177902,9211033],geo:()=>R([L(.2,.6,.2,V,0,0,-.15),L(.6,.16,.5,V,0,.6,-.1),L(.44,.02,.34,8177902,0,.76,-.08),L(.05,.16,.05,9211033,0,.76,-.3),L(.05,.05,.14,9211033,0,.9,-.25)])},shower:{name:`دش`,cat:`bath`,keep:[9211033],geo:()=>R([L(.94,.08,.94,V,0,0,0),L(.05,1.7,.05,9211033,-.4,.08,-.4),L(.25,.04,.25,9211033,-.28,1.7,-.28)]),glass:()=>R([L(.04,1.6,.9,kc,.45,.08,0),L(.9,1.6,.04,kc,0,.08,.45)])},mirror:{name:`مرآة`,cat:`bath`,thin:!0,keep:[13626103],geo:()=>R([L(.6,.8,.05,13208139,0,.6,-.46),L(.5,.7,.03,13626103,0,.65,-.43)])},tableLamp:{name:`أباجورة`,cat:`light`,glow:!0,keep:[4867160,Mc],geo:()=>R([L(.4,.4,.4,Mc,0,0,0),L(.12,.04,.12,4867160,0,.4,0),L(.04,.2,.04,4867160,0,.44,0),L(.26,.2,.26,16769930,0,.62,0)])},tripodLamp:{name:`مصباح ثلاثي`,cat:`light`,glow:!0,keep:[B],geo:()=>R([L(.04,1,.04,B,.15,0,.1),L(.04,1,.04,B,-.15,0,.1),L(.04,1,.04,B,0,0,-.15),L(.36,.3,.36,16769930,0,1,0)])},wallBar:{name:`إنارة جدارية`,cat:`light`,thin:!0,glow:!0,keep:[4867160],geo:()=>R([L(.56,.12,.03,4867160,0,1.48,-.48),L(.5,.08,.08,16769930,0,1.5,-.44)])},sconce:{name:`شمعة جدارية`,cat:`light`,thin:!0,glow:!0,keep:[4867160,16761390],geo:()=>R([L(.14,.3,.03,4867160,0,1.1,-.48),L(.04,.04,.2,4867160,0,1.14,-.38),L(.07,.18,.07,16184042,0,1.18,-.3),L(.05,.08,.05,16761390,0,1.36,-.3)])},ceilingLamp:{name:`مصباح سقفي`,cat:`light`,thin:!0,glow:!0,hang:!0,keep:[4867160],geo:()=>R([L(.2,.04,.2,4867160,0,.96,0),L(.03,.4,.03,4867160,0,.58,0),L(.34,.2,.34,16769930,0,.4,0)])},chandelier:{name:`ثريا`,cat:`light`,thin:!0,glow:!0,hang:!0,keep:[13214247],geo:()=>R([L(.04,.42,.04,13214247,0,.58,0),L(.7,.05,.7,13214247,0,.55,0),L(.16,.16,.16,16769930,0,.4,0),...[[.3,.3],[-.3,.3],[.3,-.3],[-.3,-.3]].map(e=>L(.1,.14,.1,16769930,e[0],.6,e[1]))])},ceilingSpot:{name:`سبوت سقفي`,cat:`light`,thin:!0,glow:!0,hang:!0,keep:[16184042],geo:()=>R([L(.3,.06,.3,16184042,0,.94,0),L(.2,.04,.2,16769930,0,.9,0)])},car:{name:`سيارة`,cat:`street`,size:[1,1,2],keep:[z,kc,16769930,12066101,9211033],geo:()=>R([L(.8,.3,1.7,15022139,0,.14,.5),L(.72,.28,.8,kc,0,.44,.4),L(.74,.05,.84,15022139,0,.72,.4),L(.14,.3,.3,z,.37,0,0),L(.14,.3,.3,z,-.37,0,0),L(.14,.3,.3,z,.37,0,1),L(.14,.3,.3,z,-.37,0,1),L(.16,.08,.03,16769930,.26,.28,1.36),L(.16,.08,.03,16769930,-.26,.28,1.36),L(.16,.08,.03,12066101,.26,.28,-.36),L(.16,.08,.03,12066101,-.26,.28,-.36),L(.5,.06,.04,9211033,0,.14,1.36),L(.5,.06,.04,9211033,0,.14,-.36)])},bike:{name:`دراجة`,cat:`street`,keep:[z,9211033],geo:()=>R([L(.06,.4,.4,z,0,0,.3),L(.06,.4,.4,z,0,0,-.3),L(.05,.06,.6,15022139,0,.36,0),L(.04,.2,.04,9211033,0,.4,-.15),L(.12,.04,.18,z,0,.6,-.15),L(.04,.3,.04,9211033,0,.4,.25),L(.36,.04,.04,z,0,.7,.25)])},road:{name:`طريق`,cat:`street`,flat:!0,keep:[V],geo:()=>R([L(1,.04,1,5593439,0,0,0),L(.08,.045,.5,V,0,0,0)])},parking:{name:`موقف`,cat:`street`,flat:!0,keep:[V],geo:()=>R([L(1,.04,1,7041664,0,0,0),L(.06,.045,1,V,.47,0,0),L(.06,.045,1,V,-.47,0,0)])},crossing:{name:`ممر مشاة`,cat:`street`,flat:!0,keep:[V],geo:()=>R([L(1,.04,1,5593439,0,0,0),...[-.36,-.12,.12,.36].map(e=>L(.16,.045,1,V,e,0,0))])},streetLamp:{name:`عمود إنارة`,cat:`street`,glow:!0,keep:[4867160],geo:()=>R([L(.24,.06,.24,4867160,0,0,0),L(.07,1.8,.07,4867160,0,.06,0),L(.07,.07,.4,4867160,0,1.8,.17),L(.2,.14,.2,16769930,0,1.66,.34)])},sign:{name:`إشارة`,cat:`street`,keep:[V,9211033],geo:()=>R([L(.06,1.1,.06,9211033,0,0,0),L(.44,.44,.05,15022139,0,1,0),L(.3,.08,.06,V,0,1.18,0)])},cone:{name:`مخروط`,cat:`street`,keep:[V],geo:()=>R([L(.4,.05,.4,16747566,0,0,0),wc(.04,.16,.5,16747566,.05,8),wc(.105,.13,.1,V,.2,8)])},hay:{name:`كومة قش`,cat:`animal`,solid:!0,geo:()=>R([L(.9,.6,.7,15123292,0,0,0),L(.92,.62,.06,12096058,0,0,.2),L(.92,.62,.06,12096058,0,0,-.2)])},trough:{name:`معلف`,cat:`animal`,keep:[15123292],geo:()=>R([L(.9,.3,.5,Mc,0,.25,0),L(.8,.08,.4,15123292,0,.55,0),...[[.38,.18],[-.38,.18],[.38,-.18],[-.38,-.18]].map(e=>L(.08,.25,.08,B,e[0],0,e[1]))])},waterTrough:{name:`حوض ماء`,cat:`animal`,keep:[8177902],geo:()=>R([L(.9,.4,.5,9211033,0,0,0),L(.78,.03,.38,8177902,0,.4,0)])},coop:{name:`قنّ دجاج`,cat:`animal`,keep:[z,Ac,B],geo:()=>R([L(.8,.5,.7,Mc,0,.2,0),L(.9,.12,.8,Ac,0,.7,0),L(.6,.12,.8,Ac,0,.82,0),L(.2,.26,.03,z,0,.2,.36),L(.2,.04,.4,B,0,.08,.5,[-.5,0,0]),...[[.34,.28],[-.34,.28],[.34,-.28],[-.34,-.28]].map(e=>L(.06,.2,.06,B,e[0],0,e[1]))])},dogHouse:{name:`بيت كلب`,cat:`animal`,keep:[z,B],geo:()=>R([L(.7,.5,.8,11876399,0,0,0),L(.84,.12,.9,B,0,.5,0),L(.5,.12,.9,B,0,.62,0),L(.3,.34,.03,z,0,0,.4)])},wheelbarrow:{name:`عربة يد`,cat:`animal`,keep:[z,B],geo:()=>R([L(.5,.2,.6,5223258,0,.25,-.05),L(.08,.26,.26,z,0,0,.36),L(.05,.05,.5,B,.2,.3,-.5),L(.05,.05,.5,B,-.2,.3,-.5),L(.05,.25,.05,z,.2,0,-.25),L(.05,.25,.05,z,-.2,0,-.25)])},dog:{name:`كلب`,cat:`animal`,geo:()=>R([L(.22,.22,.5,11565637,0,.2,-.05),L(.07,.2,.07,11565637,.08,0,.14),L(.07,.2,.07,11565637,-.08,0,.14),L(.07,.2,.07,11565637,.08,0,-.24),L(.07,.2,.07,11565637,-.08,0,-.24),L(.24,.22,.22,11565637,0,.36,.26),L(.12,.1,.1,14262374,0,.36,.4),L(.05,.04,.02,z,0,.43,.455),L(.06,.14,.05,7227946,.13,.44,.24),L(.06,.14,.05,7227946,-.13,.44,.24),L(.04,.04,.02,z,.06,.5,.375),L(.04,.04,.02,z,-.06,.5,.375),L(.05,.2,.05,11565637,0,.36,-.32)])},pool:{name:`مسبح`,cat:`decor`,size:[2,1,2],keep:[5224430,9211033],geo:()=>R([L(1.9,.3,1.9,V,.5,0,.5),L(1.66,.04,1.66,5224430,.5,.28,.5),L(.04,.5,.04,9211033,-.3,.2,-.2),L(.04,.5,.04,9211033,-.3,.2,0),L(.04,.04,.2,9211033,-.3,.5,-.1),L(.04,.04,.2,9211033,-.3,.36,-.1)])},swing:{name:`أرجوحة`,cat:`decor`,keep:[z,16765514],geo:()=>R([L(.07,1.4,.07,15022139,.44,0,0),L(.07,1.4,.07,15022139,-.44,0,0),L(.95,.07,.07,15022139,0,1.4,0),L(.02,.9,.02,z,.15,.5,0),L(.02,.9,.02,z,-.15,.5,0),L(.4,.05,.2,16765514,0,.45,0)])},slide:{name:`زحليقة`,cat:`decor`,size:[1,1,2],keep:[16765514,16747566],geo:()=>R([L(.06,1.1,.06,3827414,.25,0,-.35),L(.06,1.1,.06,3827414,-.25,0,-.35),...[.3,.6,.9].map(e=>L(.5,.04,.04,3827414,0,e,-.35)),L(.56,.06,.4,3827414,0,1,-.2),L(.5,.06,1.7,16765514,0,.5,.72,[.58,0,0]),L(.05,.14,1.7,16747566,.25,.5,.72,[.58,0,0]),L(.05,.14,1.7,16747566,-.25,.5,.72,[.58,0,0])])},picnic:{name:`طاولة نزهة`,cat:`decor`,geo:()=>R([L(.9,.06,.5,13208139,0,.5,0),L(.9,.05,.18,13208139,0,.28,.42),L(.9,.05,.18,13208139,0,.28,-.42),...[[.38,.18],[-.38,.18],[.38,-.18],[-.38,-.18]].map(e=>L(.06,.5,.06,B,e[0],0,e[1])),...[[.38,.42],[-.38,.42],[.38,-.42],[-.38,-.42]].map(e=>L(.06,.28,.06,B,e[0],0,e[1]))])},well:{name:`بئر`,cat:`decor`,keep:[5224430,z,Ac,B,Mc],geo:()=>R([wc(.42,.44,.5,11119030,0,10),wc(.34,.34,.02,5224430,.49,10),L(.07,.9,.07,B,.38,.4,0),L(.07,.9,.07,B,-.38,.4,0),L(1,.1,.6,Ac,0,1.3,0),L(.7,.1,.6,Ac,0,1.4,0),L(.14,.14,.14,Mc,0,.8,0),L(.02,.4,.02,z,0,.92,0)])},cow:{name:`بقرة`,cat:`animal`,geo:()=>R([L(.5,.38,.8,16777215,0,.28,-.05),L(.02,.18,.25,z,.255,.4,-.1),L(.02,.14,.2,z,-.255,.42,.05),L(.25,.02,.25,z,.05,.66,-.2),L(.12,.28,.12,16777215,.17,0,.25),L(.12,.28,.12,16777215,-.17,0,.25),L(.12,.28,.12,16777215,.17,0,-.33),L(.12,.28,.12,16777215,-.17,0,-.33),L(.34,.3,.28,16777215,0,.5,.4),L(.26,.14,.08,16234180,0,.5,.56),L(.05,.06,.02,z,.1,.68,.545),L(.05,.06,.02,z,-.1,.68,.545),L(.05,.1,.05,15260864,.14,.8,.38),L(.05,.1,.05,15260864,-.14,.8,.38),L(.08,.06,.05,z,.2,.72,.36),L(.08,.06,.05,z,-.2,.72,.36),L(.04,.25,.04,16777215,0,.4,-.47),L(.16,.06,.16,16234180,0,.22,-.2)])},sheep:{name:`خروف`,cat:`animal`,geo:()=>R([L(.5,.42,.66,16052198,0,.2,-.05),L(.4,.1,.5,16052198,0,.62,-.05),L(.09,.2,.09,4867160,.15,0,.18),L(.09,.2,.09,4867160,-.15,0,.18),L(.09,.2,.09,4867160,.15,0,-.28),L(.09,.2,.09,4867160,-.15,0,-.28),L(.24,.24,.2,4867160,0,.4,.36),L(.26,.08,.16,16052198,0,.64,.32),L(.04,.05,.02,16777214,.07,.52,.465),L(.04,.05,.02,16777214,-.07,.52,.465),L(.07,.05,.05,4867160,.155,.54,.36),L(.07,.05,.05,4867160,-.155,.54,.36)])},chicken:{name:`دجاجة`,cat:`animal`,geo:()=>R([L(.26,.24,.34,16777215,0,.12,-.02),L(.14,.2,.08,16777215,0,.26,-.2),L(.18,.18,.18,16777215,0,.34,.14),L(.05,.07,.12,15022139,0,.52,.14),L(.08,.05,.07,16751150,0,.4,.26),L(.05,.06,.03,15022139,0,.33,.245),L(.02,.04,.04,z,.095,.44,.18),L(.02,.04,.04,z,-.095,.44,.18),L(.04,.12,.04,16751150,.07,0,0),L(.04,.12,.04,16751150,-.07,0,0),L(.04,.14,.2,15656664,.14,.18,-.02),L(.04,.14,.2,15656664,-.14,.18,-.02)])},duck:{name:`بطة`,cat:`animal`,geo:()=>R([L(.26,.2,.38,16767306,0,.1,-.02),L(.12,.08,.08,16767306,0,.24,-.22),L(.18,.18,.18,16767306,0,.28,.16),L(.14,.04,.1,16751150,0,.32,.29),L(.02,.04,.04,z,.095,.38,.2),L(.02,.04,.04,z,-.095,.38,.2),L(.05,.1,.05,16751150,.07,0,0),L(.05,.1,.05,16751150,-.07,0,0),L(.04,.1,.22,15910192,.14,.14,-.02),L(.04,.1,.22,15910192,-.14,.14,-.02)])},horse:{name:`حصان`,cat:`animal`,geo:()=>R([L(.36,.36,.78,11102266,0,.42,-.08),L(.1,.42,.1,11102266,.12,0,.22),L(.1,.42,.1,11102266,-.12,0,.22),L(.1,.42,.1,11102266,.12,0,-.38),L(.1,.42,.1,11102266,-.12,0,-.38),L(.2,.4,.2,11102266,0,.62,.3),L(.2,.2,.36,11102266,0,.9,.42),L(.06,.42,.1,4008476,0,.7,.17),L(.08,.36,.08,4008476,0,.38,-.5),L(.02,.05,.05,z,.1,.99,.42),L(.02,.05,.05,z,-.1,.99,.42),L(.05,.08,.05,11102266,.07,1.1,.3),L(.05,.08,.05,11102266,-.07,1.1,.3)])},cat:{name:`قطة`,cat:`animal`,geo:()=>R([L(.2,.2,.42,16751932,0,.14,-.06),L(.21,.02,.06,14252574,0,.34,-.05),L(.21,.02,.06,14252574,0,.34,-.18),L(.06,.14,.06,16751932,.07,0,.1),L(.06,.14,.06,16751932,-.07,0,.1),L(.06,.14,.06,16751932,.07,0,-.22),L(.06,.14,.06,16751932,-.07,0,-.22),L(.24,.2,.2,16751932,0,.28,.2),L(.07,.08,.05,16751932,.08,.48,.2),L(.07,.08,.05,16751932,-.08,.48,.2),L(.04,.05,.02,4168523,.06,.38,.3),L(.04,.05,.02,4168523,-.06,.38,.3),L(.04,.03,.02,15755931,0,.34,.3),L(.06,.3,.06,16751932,0,.2,-.3)])}};for(let[e,t]of rl)H[`gableSlope`+e]={name:`طرف سقف`,cat:`house`,solid:!0,roof:!0,hidden:!0,keep:[t],geo:()=>R([tl(Oc),L(1,.1,1.42,t,0,.485,.035,[Math.PI/4,0,0])])},H[`gableTop`+e]={name:`طرف قمة`,cat:`house`,solid:!0,roof:!0,hidden:!0,keep:[t],geo:()=>R([nl(Oc),L(1,.1,.72,t,0,.235,.285,[Math.PI/4,0,0]),L(1,.1,.72,t,0,.235,-.285,[-Math.PI/4,0,0])])};function il(e){let t=[L(.1,.56,.1,16513007,0,0,0)],n=(e,n)=>{for(let r of[.16,.4])t.push(e?L(.5,.07,.05,16777215,e*.25,r,0):L(.05,.07,.5,16777215,0,r,n*.25));for(let r of[.2,.4])t.push(e?L(.1,.56,.07,16513007,e*r,0,0):L(.07,.56,.1,16513007,0,0,n*r))};return e&1&&n(1,0),e&2&&n(-1,0),e&4&&n(0,1),e&8&&n(0,-1),ol(R(t),1,1.6,1)}for(let e of[`bunny`,`cow`,`sheep`,`chicken`,`duck`,`horse`,`cat`,`dog`])H[e].alive=!0;var al=[[`flower`,`زهور`],[`cube`,`مكعبات`],[`open`,`فتحات`],[`house`,`بيت`],[`furniture`,`أثاث`],[`bath`,`حمّام`],[`light`,`إنارة`],[`decor`,`حديقة`],[`animal`,`مزرعة`],[`street`,`شارع`]];for(let e in H)H[e].cat===`flower`&&(H[e].keep=[Ec,Dc,7029795]);H.tree.keep=H.blossom.keep=[9067059],H.fountain.keep=[5619186,10148858],H.lantern.keep=[4867160];for(let e in H)H[e].cat===`animal`&&(H[e].keep=[z,15755931,16230596,16234180,16751150,15022139,4008476,4867160,4168523,16777214,15260864]);function ol(e,t,n,r,i=0){return e.translate(0,.5,0),e.scale(t,n,r),e.translate(0,-.5+i,0),e.computeBoundingBox(),e.computeBoundingSphere(),e}function sl(e,t,n=t,r=t,i=0){let a=H[e],o=a.geo,s=a.glass;a.geo=()=>ol(o(),t,n,r,i),s&&(a.glass=()=>ol(s(),t,n,r,i)),a.leaves&&=a.leaves.map(e=>{let a=e.geo;return{...e,geo:()=>ol(a(),t,n,r,i)}})}for(let[e,t]of[[`wardrobe`,1.54],[`bookshelf`,1.58],[`fridge`,1.29],[`lamp`,1.38],[`tripodLamp`,1.15],[`lantern`,1.15],[`streetLamp`,2.15],[`sign`,1.5],[`railing`,1.44],[`fence`,1.6],[`gate`,1.35],[`bench`,1.3],[`shower`,1.18],[`table`,1.34],[`desk`,1.27],[`tv`,1.3],[`stove`,1.2],[`sink`,1.2],[`counter`,1.2],[`basin`,1.12],[`picnic`,1.34],[`sunflower`,1.8],[`swing`,1.56],[`slide`,1.35],[`well`,1.2],[`mailbox`,1.2]])sl(e,1,t,1);for(let[e,t]of[[`sheep`,1.15],[`chicken`,.8],[`bunny`,.58],[`bike`,1.6],[`plant`,1.2],[`chair`,1.3],[`toilet`,1.15],[`cat`,.62],[`bush`,1.4]])sl(e,t);for(let[e,t]of[[`wallLamp`,.35],[`wallBar`,.25],[`sconce`,.3],[`clock`,.4],[`painting`,.35],[`shelf`,.3],[`mirror`,.25]])sl(e,1,1,1,t);for(let e of[`tree`,`blossom`])sl(e,2),H[e].size=[1,4,1];for(let[e,t]of[[`cow`,1.7],[`horse`,1.65]]){let n=H[e].geo;H[e].geo=()=>{let e=ol(n(),t,t,t);return e.translate(0,0,.5),e.computeBoundingBox(),e.computeBoundingSphere(),e},H[e].size=[1,2,2]}{let e=H.car.geo;H.car.geo=()=>{let t=e();return t.translate(0,.5,-.5),t.scale(2.25,1.88,2.44),t.translate(.5,-.5,1.5),t.computeBoundingBox(),t.computeBoundingSphere(),t},H.car.size=[2,2,4]}for(let[e,t]of[[`white`,`wallWhite`],[`brick`,`wallBrick`],[`wood`,`wallWood`],[`stone`,`wallStone`],[`barn`,`wallBarn`]])H[t]={name:H[e].name,cat:`wall`,solid:!0,hidden:!0,color:H[e].color,geo:H[e].geo};function cl(e){let t=e?[[-.5,1,-.5],[0,.5,-.5],[0,.5,0],[-.5,.5,0]]:[[-.5,1,-.5],[.5,1,-.5],[.5,.5,0],[-.5,.5,0]],n=e?[[0,1,2],[0,2,3],[4,5,6],[4,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]:[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]],r=(r,i,a)=>$c(a,[...t.map(e=>[e[0],e[1]-r,e[2]]),...t.map(e=>[e[0],e[1]-r-i,e[2]])],n,[e?-.25:0,.75-r-i/2,-.25]);return R([r(0,.1,Ac),r(.1,.04,V)])}H.eave={name:`طرف سقف`,cat:`house`,thin:!0,roof:!0,hidden:!0,keep:[V],geo:()=>cl(!1)},H.eaveCorner={name:`زاوية طرف السقف`,cat:`house`,thin:!0,roof:!0,hidden:!0,keep:[V],geo:()=>cl(!0)};var ll=e=>H[e].cat===`cube`||!!H[e].solid,ul=e=>H[e].cat===`flower`,dl=.4,fl=2.5,pl=e=>{let t=H[e];return t.cat!==`cube`&&t.cat!==`wall`&&!t.opening&&!t.door&&!t.flat&&!t.roof&&e!==`floorSlab`&&e!==`stairs`},ml=e=>{let t=H[e];return t.cat===`wall`||!!t.flat||!!t.roof||e===`floorSlab`},hl=e=>H[e].cat===`cube`||H[e].cat===`wall`,gl=e=>{let t=H[e];return!ll(e)&&!t.flat&&!t.opening&&!t.door&&!t.thin&&e!==`fence`},U=new Map,W=(e,t,n)=>e+32*(n+32*t),_l=e=>{let t=e%32,n=Math.floor(e/32)%32;return[t,Math.floor(e/1024),n]},vl=(e,t,n)=>e>=0&&e<32&&n>=0&&n<32&&t>=0&&t<16,yl=new Set,G={hideRoofs:!1,hidden:new Set,fp:!1,sizing:null,drag:null},bl={afterChange:()=>{},syncUndo:()=>{},placed:e=>{},mayCommit:e=>!0,edited:(e,t)=>{}},xl=[1,1,1],Sl=e=>H[e].size||xl,Cl=e=>{let t=Sl(e);return t[0]===1&&t[2]===1?1:2};function wl(e,t,n,r,i){let a=i>>1&3,o=r[0],s=r[2];return[e+(a===0?o:a===1?s:a===2?-o:-s),t+r[1],n+(a===0?s:a===1?-o:a===2?-s:o)]}function Tl(e,t,n,r,i){let a=H[r].cells;if(a)return a.map(r=>wl(e,t,n,r,i));let[o,s,c]=Sl(r),l=[];for(let r=0;r<s;r++)for(let a=0;a<o;a++)for(let o=0;o<c;o++)l.push(wl(e,t,n,[a,r,o],i));return l}var El=e=>{let t=U.get(e);return t&&t.of!=null?t.of:e};function Dl(e){let t=U.get(e);if(!t)return[];let n=_l(e);return Tl(n[0],n[1],n[2],t.t,t.r).filter(e=>vl(e[0],e[1],e[2])).map(e=>W(e[0],e[1],e[2])).filter(t=>t===e||U.get(t)?.of===e)}function Ol(e,t){let n=new Map;if(e.forEach(e=>{let t=U.get(e);n.set(e,{k:e,a:t,b:t.f?{t:t.f,r:0}:null})}),t){let e=W(t.x,t.y,t.z),r=Tl(t.x,t.y,t.z,t.t,t.r),i=!!H[t.t].flat;for(let a=0;a<r.length;a++){let o=r[a];if(!vl(o[0],o[1],o[2]))return null;let s=W(o[0],o[1],o[2]),c=n.get(s),l=U.get(s);if(!c&&l&&!(H[l.t].flat&&l.of==null))return null;let u=l?l.f||(H[l.t].flat?l.t:void 0):void 0,d={t:t.t,r:t.r,c:t.c};a&&(d.of=e),t.o&&(t.o[0]||t.o[1])&&(d.o=t.o),t.s&&t.s!==1&&(d.s=t.s),u&&!i&&(d.f=u),c?c.b=d:n.set(s,{k:s,a:l||null,b:d})}}return[...n.values()]}function kl(){let e=[],t=(t,n,r,i,a)=>e.push([t+6,n,r+6,i,a||0]);for(let e=0;e<20;e++)t(e,0,0,`fence`,0),(e<8||e>11)&&t(e,0,19,`fence`,0);for(let e=1;e<19;e++)t(0,0,e,`fence`,2),t(19,0,e,`fence`,2);for(let e=0;e<3;e++)t(8,e,19,`white`),t(11,e,19,`white`);for(let e=8;e<=11;e++)t(e,3,19,`pink`);for(let e=12;e<20;e++)t(9,0,e,`tile`),t(10,0,e,`tile`);for(let e=7;e<=12;e++)for(let n=6;n<=11;n++)(e!==9&&e!==10||n!==8&&n!==9)&&t(e,0,n,`tile`);return t(2,0,2,`tree`),t(17,0,2,`blossom`),t(2,0,16,`blossom`),t(17,0,16,`bush`),t(16,0,17,`bush`),e}function Al(e){let t=new Map,n=e=>!!H[e[3]]?.opening;return[...e.filter(e=>!n(e)),...e.filter(n)].forEach(e=>{if(!H[e[3]]||!vl(e[0],e[1],e[2]))return;let r={t:e[3],r:((e[4]||0)%8+8)%8};Cl(r.t)===2&&(r.r&=6),typeof e[5]==`number`&&(r.c=e[5]),typeof e[6]==`number`&&gl(r.t)&&(r.o=[Math.max(-.5,Math.min(.5,e[6])),Math.max(-.5,Math.min(.5,e[7]||0))]),typeof e[8]==`number`&&e[8]>0&&pl(r.t)&&(r.s=Math.max(dl,Math.min(fl,e[8]))),typeof e[9]==`string`&&e[9]&&(r.w=e[9].slice(0,40));let i=Tl(e[0],e[1],e[2],r.t,r.r),a=W(e[0],e[1],e[2]),o=n(e);i.some(e=>{if(!vl(e[0],e[1],e[2]))return!0;let n=t.get(W(e[0],e[1],e[2]));return!!n&&(!o||H[n.t].cat!==`cube`&&H[n.t].cat!==`wall`)})||i.forEach((e,n)=>t.set(W(e[0],e[1],e[2]),n?{...r,of:a}:r))}),t}function jl(e,t){U.clear(),Al(e).forEach((e,t)=>U.set(t,e)),(t||[]).forEach(e=>{let t=vl(e[0],e[1],e[2])?U.get(W(e[0],e[1],e[2])):void 0;t&&H[e[3]]?.flat&&!H[t.t].flat&&(t.f=e[3])}),U.forEach((e,t)=>{if(e.of!=null||!H[e.t].clears)return;let n=_l(t);for(let t of H[e.t].clears){let r=wl(n[0],n[1],n[2],t,e.r),i=W(r[0],r[1],r[2]);vl(r[0],r[1],r[2])&&U.get(i)?.t===`floorSlab`&&U.delete(i)}}),Object.keys(H).forEach(e=>yl.add(e))}var Ml=[],Nl=[];function Pl(e,t){yl.add(`fence`),e.forEach(e=>{let n=t?e.b:e.a,r=U.get(e.k);r&&(yl.add(r.t),r.f&&yl.add(r.f)),n?(U.set(e.k,{...n}),yl.add(n.t),n.f&&yl.add(n.f)):U.delete(e.k)}),bl.edited(e,t),bl.afterChange()}function Fl(e){yl.add(`fence`);let t=[];for(let[n,r]of e){let e=U.get(n);e&&(yl.add(e.t),e.f&&yl.add(e.f)),r?(r.of!=null||e&&e.t===r.t||t.push(n),U.set(n,{...r}),yl.add(r.t),r.f&&yl.add(r.f)):U.delete(n)}bl.placed(t),bl.afterChange()}function Il(e){return bl.mayCommit(e)?(bl.placed(e.filter(e=>e.b&&e.b.of==null&&(!e.a||e.a.t!==e.b.t)).map(e=>e.k)),Pl(e,!0),Ml.push(e),Ml.length>200&&Ml.shift(),Nl.length=0,bl.syncUndo(),!0):!1}function Ll(){let e=Ml.pop();return e?(Pl(e,!1),Nl.push(e),bl.syncUndo(),!0):!1}function Rl(){let e=Nl.pop();return e?(Pl(e,!0),Ml.push(e),bl.syncUndo(),!0):!1}function zl(e){let t=Al(e),n=[];U.forEach((e,r)=>{let i=t.get(r)||null;i&&i.t===e.t&&i.r===e.r&&i.c===e.c&&i.of===e.of&&i.f===e.f&&!!i.o==!!e.o&&i.s===e.s||n.push({k:r,a:e,b:i})}),t.forEach((e,t)=>{U.has(t)||n.push({k:t,a:null,b:e})}),n.length&&Il(n)}function Bl(e,t,n,r,i,a,o){let s=new Map,c=e=>{for(let t of Dl(El(e)))s.has(t)||s.set(t,{k:t,a:U.get(t),b:null})};for(let l=e;l<=n;l++)for(let u=t;u<=r;u++)if(l===e||l===n||u===t||u===r)for(let e=0;e<i&&e<16;e++){let t=W(l,e,u),n=U.get(t);if(n&&ll(n.t))continue;n&&c(t);let r=s.get(t),i={t:a,r:0};r?r.b=i:s.set(t,{k:t,a:null,b:i})}else{let e=W(l,0,u);!U.has(e)&&!s.has(e)&&s.set(e,{k:e,a:null,b:{t:o,r:0}});for(let e=2;e+1<i&&e<16;e+=3){let t=W(l,e,u);!U.has(t)&&!s.has(t)&&s.set(t,{k:t,a:null,b:{t:`floorSlab`,r:0}})}}return[...s.values()]}function Vl(e,t,n,r,i){let a=(e,t,n)=>{let r=U.get(W(e,t,n));return vl(e,t,n)&&!!r&&ll(r.t)&&!H[r.t].roof},o=t;for(;o>0&&!a(e,o,n);)o--;if(!a(e,o,n))return null;for(;a(e,o+1,n);)o++;let s=(e,t)=>e+32*t,c=new Set,l=[[e,n]],u=e,d=e,f=n,p=n;for(;l.length;){let[e,t]=l.pop();c.has(s(e,t))||!a(e,o,t)||a(e,o+1,t)||(c.add(s(e,t)),u=Math.min(u,e),d=Math.max(d,e),f=Math.min(f,t),p=Math.max(p,t),l.push([e+1,t],[e-1,t],[e,t+1],[e,t-1]))}let m=new Set,h=[[u-1,f-1]];for(;h.length;){let[e,t]=h.pop();e<u-1||e>d+1||t<f-1||t>p+1||m.has(s(e,t))||c.has(s(e,t))||(m.add(s(e,t)),h.push([e+1,t],[e-1,t],[e,t+1],[e,t-1]))}let g=[];for(let e=u;e<=d;e++)for(let t=f;t<=p;t++)m.has(s(e,t))||g.push([e,t]);let _=(e,t)=>e>=u&&e<=d&&t>=f&&t<=p&&!m.has(s(e,t)),v=new Map;for(let[e,t]of g)for(let n=o+1;n<16;n++){let r=W(e,n,t),i=U.get(r);if(i&&H[i.t].roof)for(let e of Dl(El(r)))v.has(e)||v.set(e,{k:e,a:U.get(e),b:null})}for(let e=u-1;e<=d+1;e++)for(let t=f-1;t<=p+1;t++){if(_(e,t)||!vl(e,o,t))continue;let n=W(e,o,t),r=U.get(n);r&&(r.t===`eave`||r.t===`eaveCorner`)&&!v.has(n)&&v.set(n,{k:n,a:r,b:null})}let y=(e,t,n,r,i,a)=>{if(!vl(e,t,n))return;let o=W(e,t,n),s=v.get(o),c={t:r,r:i,c:a};s?s.b=c:U.has(o)||v.set(o,{k:o,a:null,b:c})},b=15-o;if(r!==`none`&&b<1)return null;let x=U.get(El(W(e,o,n))),S=H[x.t],C=x.c==null?(S.cat===`cube`||S.cat===`wall`)&&x.t!==`white`&&x.t!==`wallWhite`?S.color:void 0:x.c;if(r===`flat`)for(let[e,t]of g){let n=!_(e+1,t)||!_(e-1,t)||!_(e,t+1)||!_(e,t-1);y(e,o+1,t,n?`roofEdge`:`roofSlab`,0,i)}else if(r!==`none`){let e=new Map,t=(e,t,n,r)=>{let i=0;for(;_(e+n*(i+1),t+r*(i+1));)i++;return i},n=p-f<=d-u?[0,1]:[1,0];if(r===`hip`){let t=g.filter(([e,t])=>{for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)if(!_(e+n,t+r))return!0;return!1});for(let n=1;t.length;n++){t.forEach(([t,r])=>e.set(s(t,r),n));let r=new Map;for(let[n,i]of t)for(let t=-1;t<=1;t++)for(let a=-1;a<=1;a++)_(n+t,i+a)&&!e.has(s(n+t,i+a))&&r.set(s(n+t,i+a),[n+t,i+a]);t=[...r.values()]}}else for(let[i,a]of g){let o=t(i,a,-n[0],-n[1]),c=t(i,a,n[0],n[1]);e.set(s(i,a),1+(r===`shed`?o:Math.min(o,c)))}let a=i===10119999?`Wood`:i===7041664?`Slate`:``,c=(e,t)=>!_(e+1,t)||!_(e-1,t)||!_(e,t+1)||!_(e,t-1),l=(e,t)=>!_(e+n[1],t+n[0])||!_(e-n[1],t-n[0]),m=(t,n,r,i)=>!_(t+r,n+i)||e.get(s(t+r,n+i))<e.get(s(t,n)),h=(e,t)=>t===1?0:e===1?2:t===-1?4:6,v=(e,t)=>e===1?t===1?0:2:t===-1?4:6;for(let[t,u]of g){let d=e.get(s(t,u)),f=o+Math.min(d,b);if(r!==`hip`&&(!_(t+1,u)||!_(t-1,u)||!_(t,u+1)||!_(t,u-1)))for(let e=o+1;e<f;e++)y(t,e,u,`gableFill`,0,C);if(d>b){y(t,f,u,`roofFlat`,0,i);continue}if(r===`shed`){c(t,u)?y(t,f,u,`gableSlope`+a,h(-n[0],-n[1]),C):y(t,f,u,`roof`,h(-n[0],-n[1]),i);continue}if(r===`gable`){let e=m(t,u,n[0],n[1]),r=m(t,u,-n[0],-n[1]),o=l(t,u),s=e&&r?n[1]?0:2:e?h(n[0],n[1]):h(-n[0],-n[1]);o?y(t,f,u,(e&&r?`gableTop`:`gableSlope`)+a,s,C):y(t,f,u,e&&r?`roofTop`:`roof`,s,i);continue}let p=m(t,u,1,0),g=m(t,u,-1,0),x=m(t,u,0,1),S=m(t,u,0,-1),w=+p+ +g+ +x+ +S;if(w===4)y(t,f,u,`roofPeak`,0,i);else if(w===3)y(t,f,u,`roofEnd`,g?x?p?6:4:2:0,i);else if(w===2&&x&&S)y(t,f,u,`roofTop`,0,i);else if(w===2&&p&&g)y(t,f,u,`roofTop`,2,i);else if(w===2)y(t,f,u,`roofCorner`,v(p?1:-1,x?1:-1),i);else if(w===1)y(t,f,u,`roof`,p?2:g?6:x?0:4,i);else{let e=[[1,1],[1,-1],[-1,-1],[-1,1]].find(e=>m(t,u,e[0],e[1]));e?y(t,f,u,`roofValley`,v(e[0],e[1]),i):y(t,f,u,`roofFlat`,0,i)}}let x=(e,t,n,r)=>{vl(e,o,t)&&!_(e,t)&&y(e,o,t,n,r,i)},S=r===`hip`?[[1,0],[-1,0],[0,1],[0,-1]]:r===`gable`?[[n[0],n[1]],[-n[0],-n[1]]]:[[-n[0],-n[1]]];for(let[e,t]of g){for(let[n,r]of S)x(e+n,t+r,`eave`,h(n,r));if(r===`hip`)for(let[n,r]of[[1,1],[1,-1],[-1,1],[-1,-1]])!_(e+n,t)&&!_(e,t+r)&&x(e+n,t+r,`eaveCorner`,v(n,r))}}let w=[...v.values()];return w.length?w:null}function Hl(e){let t=null;for(let n of e){let r=_l(n);for(let[n,i]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=r[0]+n,o=r[2]+i;if(!vl(a,r[1],o))continue;let s=W(a,r[1],o);if(e.includes(s))continue;let c=U.get(s);if(c){if(H[c.t].cat===`wall`)return{t:c.t,r:0,c:c.c};!t&&H[c.t].cat===`cube`&&(t={t:c.t,r:0,c:c.c})}}}return t}function Ul(e){let t=e=>!!e&&(H[e.t].cat===`wall`||!!H[e.t].opening||!!H[e.t].roof||e.t===`floorSlab`),n=e,r=U.get(e);if(r&&H[r.t].flat){let r=_l(e);n=-1;for(let e=1;e<32&&n<0;e++)for(let[i,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let o=r[0]+i*e,s=r[2]+a*e;if(!vl(o,r[1],s))continue;let c=W(o,r[1],s);if(t(U.get(c))){n=c;break}}if(n<0)return null}if(!t(U.get(n)))return null;let i=new Set,a=[],o=e=>{for(let t of Dl(El(e)))i.has(t)||(i.add(t),a.push(t))};for(o(n);a.length&&i.size<8e3;){let e=_l(a.pop());for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){let s=e[0]+n,c=e[1]+r,l=e[2]+a;if(!vl(s,c,l))continue;let u=W(s,c,l);!i.has(u)&&t(U.get(u))&&o(u)}}let s=new Map;i.forEach(e=>s.set(e,{k:e,a:U.get(e),b:null}));let c=32,l=-1,u=32,d=-1,f=16,p=-1;i.forEach(e=>{if(H[U.get(e).t].roof)return;let t=_l(e);c=Math.min(c,t[0]),l=Math.max(l,t[0]),u=Math.min(u,t[2]),d=Math.max(d,t[2]),f=Math.min(f,t[1]),p=Math.max(p,t[1])});for(let e=f;e<=p;e++){let t=(t,n)=>vl(t,e,n)&&i.has(W(t,e,n)),n=new Set,r=[[c-1,u-1]];for(;r.length;){let[e,i]=r.pop(),a=e+2+100*(i+2);e<c-1||e>l+1||i<u-1||i>d+1||n.has(a)||t(e,i)||(n.add(a),r.push([e+1,i],[e-1,i],[e,i+1],[e,i-1]))}for(let r=c;r<=l;r++)for(let i=u;i<=d;i++){if(n.has(r+2+100*(i+2))||t(r,i))continue;let a=W(r,e,i),o=U.get(a);o&&!s.has(a)&&(H[o.t].flat&&o.of==null?s.set(a,{k:a,a:o,b:null}):o.f&&s.set(a,{k:a,a:o,b:{...o,f:void 0}}))}}return s.size?[...s.values()]:null}var Wl=(new URLSearchParams(location.search).get(`p`)||``).replace(/[^\w-]/g,``).slice(0,12),Gl=e=>Wl?e+`-p`+Wl:e,Kl=Gl(`makabi-garden-v1`),ql={saved:e=>{}},Jl={stars:[!1,!1,!1],night:!1,muted:!1,seenIntro:!1,winShown:!1,hero:null},Yl={on:!1};function Xl(){let e=[];U.forEach((t,n)=>{if(t.of!=null)return;let r=_l(n),i=[r[0],r[1],r[2],t.t,t.r||0];if((t.c!=null||t.o||t.s)&&i.push(t.c==null?null:t.c),(t.o||t.s)&&i.push(t.o?t.o[0]:0,t.o?t.o[1]:0),t.s&&i.push(t.s),t.w){for(;i.length<9;)i.push(i.length===5?null:0);i.push(t.w)}e.push(i)});let t=[];return U.forEach((e,n)=>{if(e.f){let r=_l(n);t.push([r[0],r[1],r[2],e.f])}}),{voxels:e,floors:t}}var Zl,Ql=!1;function $l(){if(clearTimeout(Zl),!Yl.on&&Ql)try{let e=Xl();try{localStorage.setItem(Kl,JSON.stringify({v:3,voxels:e.voxels,floors:e.floors,state:Jl}))}catch{}ql.saved(e)}catch{}}function eu(){clearTimeout(Zl),Yl.on||(Zl=window.setTimeout($l,400))}function tu(){Ql=!0;try{let e=JSON.parse(localStorage.getItem(Kl)||`null`);if(e&&(e.v===1||e.v===2||e.v===3)&&Array.isArray(e.voxels)){Object.assign(Jl,e.state||{});let t=e.voxels;return e.v===1&&(t=t.map(e=>[e[0],e[1],e[2],e[3],(e[4]||0)*2])),e.v<3&&(t=t.map(e=>[e[0]+6,e[1],e[2]+6,e[3],e[4]||0,e[5]]),Array.isArray(Jl.hero)&&(Jl.hero=[Jl.hero[0]+6,Jl.hero[1],Jl.hero[2]+6])),jl(t,Array.isArray(e.floors)?e.floors:void 0),!0}}catch{}return!1}document.addEventListener(`visibilitychange`,()=>{document.hidden&&$l()}),window.addEventListener(`pagehide`,$l);var nu=null,ru={duck:!1};function iu(e,t,n,r,i){if(!Jl.muted)try{nu||=new(window.AudioContext||window.webkitAudioContext);let a=nu.createOscillator(),o=nu.createGain(),s=nu.currentTime;a.type=r||`sine`,a.frequency.setValueAtTime(e,s),n&&a.frequency.exponentialRampToValueAtTime(e*n,s+t),o.gain.setValueAtTime((i||.09)*(ru.duck?.3:1),s),o.gain.exponentialRampToValueAtTime(.001,s+t),a.connect(o),o.connect(nu.destination),a.start(s),a.stop(s+t)}catch{}}function au(){[0,.11,.22].forEach((e,t)=>setTimeout(()=>iu(2300+t*260,.07,1.25,`sine`,.022),e*1e3))}function ou(){for(let e=0;e<5;e++)setTimeout(()=>iu(4300,.03,1,`sine`,.012),e*60)}var K={place:e=>{let t=H[e].cat;t===`flower`?(iu(880,.16,1,`sine`,.07),setTimeout(()=>iu(1320,.22,1,`sine`,.06),90)):t===`cube`?iu(190,.1,.7,`triangle`,.16):(iu(320,.07,.8,`square`,.045),setTimeout(()=>iu(420,.08,.8,`triangle`,.09),70))},remove:()=>iu(420,.13,.45,`sine`,.1),turn:()=>iu(700,.06,1.2,`sine`,.07),tick:()=>iu(980,.035,1,`sine`,.04),no:()=>iu(200,.12,.9,`triangle`,.09),horn:(e=1)=>{iu(392,.32,.98,`triangle`,.16*e),setTimeout(()=>iu(523,.45,.98,`triangle`,.14*e),260)},bell:()=>{iu(1175,.55,1,`sine`,.11),setTimeout(()=>iu(880,.8,1,`sine`,.1),300)},splash:()=>{iu(600,.25,2.2,`sine`,.05),setTimeout(()=>iu(900,.2,1.8,`sine`,.04),80)},star:()=>{[660,880,1175,1568].forEach((e,t)=>setTimeout(()=>iu(e,.26,1,`triangle`,.11),t*120))},win:()=>{[523,659,784,1047,784,1047,1319].forEach((e,t)=>setTimeout(()=>iu(e,.3,1,`triangle`,.11),t*150))}},su;function cu(){clearTimeout(su),su=window.setTimeout(()=>{!document.hidden&&nu&&(Jl.night?ou():au()),cu()},3500+Math.random()*5e3)}var lu=!!window.matchMedia&&matchMedia(`(prefers-reduced-motion:reduce)`).matches,uu={sky:14217215,ground:11049582,hemi:1.5,sun:16769976,sunI:3,fog:12575995,exposure:1},du={sky:9412863,ground:3158106,hemi:.6,sun:11122943,sunI:.75,fog:2896240,exposure:1.1},fu=document.getElementById(`c`),pu=new No({canvas:fu,antialias:!0,alpha:!0});pu.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),pu.shadowMap.enabled=!0,pu.shadowMap.type=2,pu.toneMapping=4,pu.toneMappingExposure=uu.exposure;var mu=new Io,hu=new yr(42,1,.2,900),gu=new Fo(uu.fog,80,300);mu.fog=gu;function _u(e){gu.near=e*2.4+50,gu.far=e*6+260}var vu=new Xs(uu.sky,uu.ground,uu.hemi);mu.add(vu);var yu=new sc(uu.sun,uu.sunI);yu.position.set(20,26,7),yu.castShadow=!0;var bu=!!window.matchMedia&&matchMedia(`(pointer:coarse)`).matches;yu.shadow.mapSize.set(bu?1024:2048,bu?1024:2048),Object.assign(yu.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:1,far:90}),yu.shadow.bias=-6e-4,yu.shadow.normalBias=.03,mu.add(yu);var xu=new Do;xu.position.set(-16,0,-16),mu.add(xu);var Su=null;function Cu(){if(!Su){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=7,r=()=>(n=n*16807%2147483647)/2147483647;for(let e=0;e<32;e++)for(let n=0;n<32;n++){let i=44+(e+n)%2*2.5+r()*3;t.fillStyle=`hsl(${98+r()*10},46%,${i}%)`,t.fillRect(e*8,n*8,8,8)}for(let e=0;e<5120;e++)t.fillStyle=r()<.5?`hsla(${86+r()*14},55%,${54+r()*8}%,.55)`:`hsla(${110+r()*12},45%,${34+r()*6}%,.45)`,t.fillRect(Math.floor(r()*32*8),Math.floor(r()*32*8),1,1+Math.floor(r()*2));let i=new xs(e);i.colorSpace=E,i.anisotropy=Math.min(4,pu.capabilities.getMaxAnisotropy()),Su=new Ps({map:i})}let e=new or(new Pr(32,32),Su);e.rotation.x=-Math.PI/2,e.position.set(16,0,16),e.receiveShadow=!0;let t=new or(new lr(32,1.2,32),new Ps({color:10119999}));return t.position.set(16,-.61,16),[e,t]}xu.add(...Cu());var wu=[],Tu=new Ps({vertexColors:!0,emissive:16777215,emissiveIntensity:.55});(function(){let e=-.35,t=new P(16777215),n=new P(13228270),r=[[[0,.6,0,2.2],[2.2,.2,.3,1.6],[-2.2,.1,-.2,1.5],[1,.2,-1.2,1.4],[-.8,.3,1.1,1.4],[3.6,-.2,0,1],[-3.5,-.2,.2,.9]],[[0,.4,0,1.8],[1.8,.7,.2,1.5],[-1.6,.1,0,1.3],[3.1,0,-.2,1],[.4,0,1.1,1.2]],[[0,.8,0,2],[-1.9,.4,.4,1.5],[1.9,.3,-.3,1.4],[-3.3,-.1,0,1],[3.2,-.1,.3,.9],[0,.1,-1.3,1.3],[0,.1,1.3,1.3]]].map(r=>{let i=[],a=[],o=[],s=new P;for(let[c,l,u,d]of r){let r=new ks(d,2),f=r.attributes.position,p=r.attributes.normal;for(let r=0;r<f.count;r++){let d=l+f.getY(r),m=p.getY(r),h=p.getX(r),g=p.getZ(r);d<e&&(d=e,h=g=0,m=-1),i.push(c+f.getX(r),d,u+f.getZ(r)),a.push(h,m,g),s.copy(n).lerp(t,Fe.smoothstep(d,e,1.6)),o.push(s.r,s.g,s.b)}r.dispose()}let c=new Hn;return c.setAttribute(`position`,new Pn(i,3)),c.setAttribute(`normal`,new Pn(a,3)),c.setAttribute(`color`,new Pn(o,3)),c});for(let e=0;e<11;e++){let t=new or(r[e%3],Tu),n=e*2.4,i=46+e*7%5*6,a=1.5+e*5%4*.35;t.position.set(Math.cos(n)*i,21+e*3%5*2.2,Math.sin(n)*i),t.scale.set(a,a*.8,a),t.rotation.y=n*1.7,mu.add(t),wu.push(t)}})();var Eu=new Ps({vertexColors:!0}),Du=new Ps({vertexColors:!0,emissive:16758344,emissiveIntensity:0}),Ou=new Ps({vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1,emissive:16767370,emissiveIntensity:0}),ku=.13,Au=new Ps({vertexColors:!0});Au.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aoBits;
float aoOcc(vec3 d) {
  float layer = d.y < -.5 ? aoBits.x : d.y > .5 ? aoBits.z : aoBits.y;
  return mod(floor(layer / exp2(d.x + 1. + (d.z + 1.) * 3.)), 2.);
}
float aoCorner(vec3 n, vec3 u, vec3 v) {
  float a = aoOcc(n + u), b = aoOcc(n + v), c = aoOcc(n + u + v);
  return 1. - (a * b > .5 ? 3. : a + b + c) * ${ku.toFixed(3)};
}`).replace(`#include <color_vertex>`,`#include <color_vertex>
  {
    mat3 r = mat3(instanceMatrix); float sc = max(length(r[0]), 1e-4);
    vec3 wn = r * normal, an = abs(wn), wp = r * position / sc, n, u, v; float pu, pv;
    if (an.y >= an.x && an.y >= an.z) { n = vec3(0., sign(wn.y), 0.); u = vec3(1., 0., 0.); v = vec3(0., 0., 1.); pu = wp.x; pv = wp.z; }
    else if (an.x >= an.z) { n = vec3(sign(wn.x), 0., 0.); u = vec3(0., 1., 0.); v = vec3(0., 0., 1.); pu = wp.y; pv = wp.z; }
    else { n = vec3(0., 0., sign(wn.z)); u = vec3(1., 0., 0.); v = vec3(0., 1., 0.); pu = wp.x; pv = wp.y; }
    float fu = clamp(pu + .5, 0., 1.), fv = clamp(pv + .5, 0., 1.);
    vColor.xyz *= mix(mix(aoCorner(n, -u, -v), aoCorner(n, u, -v), fu), mix(aoCorner(n, -u, v), aoCorner(n, u, v), fu), fv);
  }`)};var ju=(e,t,n)=>{if(t<0)return!0;let r=vl(e,t,n)?U.get(W(e,t,n)):void 0;return!!r&&ll(r.t)},Mu=new Map;function Nu(e){let t=Mu.get(e);if(t)return t;let[n,r,i]=_l(e);t=[0,0,0];for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)(o||e||a)&&ju(n+o,r+e,i+a)&&(t[e+1]+=1<<o+1+(a+1)*3);return Mu.set(e,t),t}function Pu(e,t,n,r,i,a){let o=i.map(Math.abs),s=o[1]>=o[0]&&o[1]>=o[2]?1:o[0]>=o[2]?0:2,[c,l]=s===1?[0,2]:s===0?[1,2]:[0,1],u=Math.sign(i[s]),d=(i,a)=>{let o=[0,0,0];return o[s]=u,o[c]=i,o[l]=a,e(t+o[0],n+o[1],r+o[2])},f=(e,t)=>{let n=d(e,0),r=d(0,t),i=d(e,t);return 1-(n&&r?3:+n+ +r+ +i)*ku},p=Math.min(1,Math.max(0,a[c]+.5)),m=Math.min(1,Math.max(0,a[l]+.5)),h=(e,t,n)=>e+(t-e)*n;return h(h(f(-1,-1),f(1,-1),p),h(f(-1,1),f(1,1),p),m)}var Fu={},Iu={};Object.keys(H).forEach(e=>Fu[e]=H[e].geo());var Lu=new cn,Ru=new P,zu={};function Bu(e){let t=Fu[e],n=(H[e].keep||[]).map(e=>new P(e)),r=t.attributes.position.array,i=t.attributes.normal.array,a=t.attributes.color.array,o={p:[],n:[],c:[]},s={p:[],n:[],c:[]},c=0;for(let e=0;e<t.attributes.position.count;e++){let t=a[e*3],l=a[e*3+1],u=a[e*3+2],d=n.some(e=>Math.abs(e.r-t)<1e-4&&Math.abs(e.g-l)<1e-4&&Math.abs(e.b-u)<1e-4),f=d?s:o;if(f.p.push(r[e*3],r[e*3+1],r[e*3+2]),f.n.push(i[e*3],i[e*3+1],i[e*3+2]),d)f.c.push(t,l,u);else{let e=.2126*t+.7152*l+.0722*u;c=Math.max(c,e),f.c.push(e,e,e)}}for(let e=0;e<o.c.length;e++)o.c[e]/=c||1;let l=e=>{let t=new Hn;return t.setAttribute(`position`,new Pn(e.p,3)),t.setAttribute(`normal`,new Pn(e.n,3)),t.setAttribute(`color`,new Pn(e.c,3)),t};return{paint:l(o),keep:s.p.length?l(s):null}}var Vu=null;function Hu(e){if(!Vu){let e=Vu=new Map,t=(t,n)=>{let r=e.get(t);r?r.push(n):e.set(t,[n])};U.forEach((e,n)=>{e.of??t(e.t,n),e.f&&t(`f:`+e.f,n)})}return Vu.get(e)||[]}function Uu(e){let t=performance.now(),n=!1;if(e.forEach(e=>{H[e]&&ll(e)&&(n=!0)}),n){Mu.clear();for(let t in H)H[t].cat===`cube`&&e.add(t)}Gu.forEach((n,r)=>{let i=U.get(r);(!i||t-n>Wu)&&Gu.delete(r),i&&e.add(i.t)}),e.size&&(Vu=null,e.forEach(e=>Dd(e)),e.clear())}var Wu=220,Gu=new Map;function Ku(e){if(lu)return;let t=performance.now();e.forEach(e=>Gu.set(e,t))}function qu(e){let t=Gu.get(e);if(t==null)return 1;let n=Math.min(1,(performance.now()-t)/Wu)-1;return .6+.4*(1+2.70158*n*n*n+1.70158*n*n)}var Ju={x:0,y:0,z:0};function Yu(e,t,n){let r=G.drag;return r&&r.k===e?(Ju.x=r.x,Ju.y=r.y,Ju.z=r.z):(Ju.x=t[0]+.5+(n.o?n.o[0]:0),Ju.y=t[1],Ju.z=t[2]+.5+(n.o?n.o[1]:0)),Ju}var Xu={};function Zu(e){if(Xu[e])return Xu[e];let t=H[e],n=[0,-.5,0];if(t.hang)n=[0,.5,0];else if(t.thin){let t=Fu[e];t.boundingBox||t.computeBoundingBox(),n=[0,(t.boundingBox.min.y+t.boundingBox.max.y)/2,-.5]}return Xu[e]=n}function Qu(e,t,n,r){let i=Zu(t),a=1-n;Lu.position.set(e.x+i[2]*Math.sin(r)*a,e.y+.5+i[1]*a,e.z+i[2]*Math.cos(r)*a)}function $u(e,t,n,r,i,a,o,s){let c=Iu[e],l=H[n].cat===`cube`&&!a&&!o&&!H[n].glow;if(!c||c.userData.cap<r.length){c&&(xu.remove(c),c.dispose(),c.userData.ao&&c.geometry.dispose());let i=Math.max(64,2**Math.ceil(Math.log2(r.length+1))),o=l?t.clone():t;l&&o.setAttribute(`aoBits`,new ns(new Float32Array(i*3),3)),c=new us(o,l?Au:a||(H[n].glow?Du:Eu),i),c.userData.cap=i,c.userData.ao=l,c.frustumCulled=!1,c.castShadow=!H[n].flat&&a!==Ou,c.receiveShadow=!0,xu.add(c),Iu[e]=c}r.forEach((e,t)=>{let r=_l(e),a=U.get(e),u=G.sizing&&G.sizing.k===e?G.sizing.s:a.s||1,d=o?1:G.hidden.has(e)?0:qu(e)*u;o?Lu.position.set(r[0]+.5,r[1]+.5,r[2]+.5):Qu(Yu(e,r,a),n,d,s?0:(a.r||0)*Math.PI/4),Lu.rotation.set(0,o||s?0:(a.r||0)*Math.PI/4,0),Lu.scale.setScalar(d),Lu.updateMatrix(),c.setMatrixAt(t,Lu.matrix);let f=ll(n)?.95+(r[0]*7+r[1]*13+r[2]*29)%10/100:1;c.setColorAt(t,i||s&&a.c!=null?Ru.setHex(a.c).multiplyScalar(f):Ru.setRGB(f,f,f)),l&&c.geometry.attributes.aoBits.set(Nu(e),t*3)}),l&&(c.geometry.attributes.aoBits.needsUpdate=!0),c.visible=!(G.hideRoofs&&H[n].roof),c.userData.keys=r,c.count=r.length,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)}function ed(){for(let e in Iu)Iu[e].visible=!(G.hideRoofs&&H[e.split(/[#@]/)[0]].roof)}var td={};function nd(){let e=[];for(let t=0;t<16;t++)e.push([]);let t=(e,t,n)=>{let r=vl(e,t,n)?U.get(W(e,t,n)):void 0;return!!r&&(r.t===`fence`||r.t===`gate`||ll(r.t))};Hu(`fence`).forEach(n=>{let r=U.get(n),i=_l(n),a=+!!t(i[0]+1,i[1],i[2])|(t(i[0]-1,i[1],i[2])?2:0)|(t(i[0],i[1],i[2]+1)?4:0)|(t(i[0],i[1],i[2]-1)?8:0);e[a||(r.r&2?12:3)].push(n)});for(let t=1;t<16;t++)(e[t].length||Iu[`fence@`+t])&&$u(`fence@`+t,td[t]||(td[t]=il(t)),`fence`,e[t],!1,void 0,!1,!0)}function rd(e){if(e===`fence`){nd();return}let t=[],n=[],r=Hu(`f:`+e);if(Hu(e).forEach(e=>(U.get(e).c==null?t:n).push(e)),(r.length||Iu[e+`#u`])&&$u(e+`#u`,Fu[e],e,r,!1,void 0,!0),$u(e,Fu[e],e,t,!1),n.length||Iu[e+`#p`]){let t=zu[e]||(zu[e]=Bu(e));$u(e+`#p`,t.paint,e,n,!0),t.keep&&$u(e+`#k`,t.keep,e,n,!1)}}var id=new Do;{let e=new lr(1,1,1);id.add(new or(e,new On({color:16761390,transparent:!0,opacity:.2,depthWrite:!1})),new bs(new Os(e),new ds({color:16751134}))),id.visible=!1,xu.add(id)}function ad(e){let t=e==null?void 0:U.get(e);if(e==null||!t||t.of!=null)return id.visible=!1,!1;let n=Fu[t.t];n.boundingBox||n.computeBoundingBox();let r=n.boundingBox,i=G.sizing&&G.sizing.k===e?G.sizing.s:t.s||1;Qu(Yu(e,_l(e),t),t.t,i,(t.r||0)*Math.PI/4),id.position.copy(Lu.position),id.rotation.y=(t.r||0)*Math.PI/4,id.scale.setScalar(i);for(let e of id.children)e.position.set((r.min.x+r.max.x)/2,(r.min.y+r.max.y)/2,(r.min.z+r.max.z)/2),e.scale.set(r.max.x-r.min.x+.1,r.max.y-r.min.y+.1,r.max.z-r.min.z+.1);return id.visible=!0,!0}var od=new or(new lr(1.03,1.03,1.03),new On({color:16777215,transparent:!0,opacity:.38,depthWrite:!1}));od.visible=!1,xu.add(od);var sd=[],cd=new Pr(.2,.26);cd.translate(.1,0,0);var ld=[16747069,16765503,16740261,9399295,5227511];function ud(e){let t=new Do,n=new On({color:ld[e%5],side:2}),r=new or(cd,n),i=new or(cd,n);return i.scale.x=-1,t.add(r,i),t.userData={a:r,c:i,target:new N,phase:e*1.7},t.position.set(16+e%3-1,2+e*.2,16),xu.add(t),t}var dd=[];function fd(e){if(dd.length){let t=dd[Math.floor(Math.random()*dd.length)];e.userData.target.set(t[0]+.5,t[1]+.9+Math.random()*.8,t[2]+.5)}else e.userData.target.set(Math.random()*32,2,Math.random()*32)}var pd=[];for(let e=0;e<4;e++){let e=new ac(16762219,0,7,1.6);xu.add(e),pd.push(e)}var md=new N;function hd(e,t){let n=Fu[e];return n.boundingBox||n.computeBoundingBox(),(n.boundingBox.max.y+.5)*t-.15}function gd(){dd=[];let e=[];U.forEach((t,n)=>{if(ul(t.t))dd.push(_l(n));else if(H[t.t].glow&&t.of==null){let r=_l(n);e.push([r[0]+(t.o?t.o[0]:0),r[1],r[2]+(t.o?t.o[1]:0),H[t.t].hang?.3:hd(t.t,t.s||1)])}});let t=md.x+16,n=md.z+16,r=e=>(e[0]-t)**2+(e[2]-n)**2;e.sort((e,t)=>r(e)-r(t));let i=Math.min(9,Math.floor(dd.length/2));for(;sd.length<i;){let e=ud(sd.length);fd(e),sd.push(e)}for(;sd.length>i;)xu.remove(sd.pop());pd.forEach((t,n)=>{let r=e[n];r&&Jl.night?(t.position.set(r[0]+.5,r[1]+r[3],r[2]+.5),t.intensity=14):t.intensity=0})}function _d(){document.body.classList.toggle(`night`,Jl.night);let e=Jl.night?du:uu;vu.intensity=e.hemi,vu.color.set(e.sky),vu.groundColor.set(e.ground),yu.intensity=e.sunI,yu.color.set(e.sun),gu.color.set(e.fog),pu.toneMappingExposure=e.exposure,Du.emissiveIntensity=Jl.night?.9:0,Tu.emissiveIntensity=Jl.night?0:.55,Ou.emissiveIntensity=Jl.night?.85:0,Ou.opacity=Jl.night?.75:.4,gd()}function vd(e){for(let t in Iu){let n=t.split(/[#@]/)[0],r=Iu[t];if(!H[n].alive||!r.count)continue;let i=r.userData.keys;for(let t=0;t<r.count;t++){let n=i[t],a=_l(n),o=U.get(n);if(!o||G.hidden.has(n)||Gu.has(n))continue;let s=n*37%100,c=Math.max(0,Math.sin(e*.0021+s))**14*.14,l=G.sizing&&G.sizing.k===n?G.sizing.s:o.s||1,u=Yu(n,a,o);Lu.position.set(u.x,u.y+.5*l+c*l,u.z),Lu.rotation.set(0,(o.r||0)*Math.PI/4+Math.sin(e*9e-4+s)*.3,0),Lu.scale.setScalar(l),Lu.updateMatrix(),r.setMatrixAt(t,Lu.matrix)}r.instanceMatrix.needsUpdate=!0}}function yd(e,t){vd(t),wu.forEach(t=>{t.position.x+=e*.6,t.position.x>80&&(t.position.x=-80)}),sd.forEach(n=>{let r=n.userData,i=r.target.clone().sub(n.position),a=i.length();a<.25?fd(n):(i.multiplyScalar(Math.min(1,e*1.3/a)),n.position.add(i),n.rotation.y=Math.atan2(-i.z,i.x)),n.position.y+=Math.sin(t*.004+r.phase)*.004;let o=Math.sin(t*.02+r.phase)*.9;r.a.rotation.z=o,r.c.rotation.z=-o})}function bd(){let e=fu.clientWidth,t=fu.clientHeight;pu.setSize(e,t,!1),hu.aspect=e/t,hu.fov=G.fp?74:e<t?52:42,hu.updateProjectionMatrix()}var xd=new or(new lr(1,1,1),new On({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}));xd.visible=!1,xu.add(xd);function Sd(e){if(xd.visible=!!e,!e)return;let t=e.x1-e.x0+1,n=e.z1-e.z0+1;xd.scale.set(t+.04,e.h,n+.04),xd.position.set(e.x0+t/2,e.h/2,e.z0+n/2),xd.material.color.set(t<2||n<2?16731501:16777215)}var Cd={},wd=(e,t)=>Cd[e]||(Cd[e]=t());function Td(e){let t=H[e],n=[];return t.glass&&n.push({geo:wd(e+`#g`,t.glass),mat:Ou}),t.leaves?.forEach((t,r)=>n.push({geo:wd(e+`#l`+r,t.geo),mat:t.glass?Ou:Eu})),n}var Ed=[];function Dd(e){rd(e);let t=H[e];if(!t.glass&&!t.leaves)return;let n=Hu(e);if(t.glass&&$u(e+`#g`,wd(e+`#g`,t.glass),e,n,!1,Ou),!t.leaves)return;t.leaves.forEach((t,r)=>$u(e+`#l`+r,wd(e+`#l`+r,t.geo),e,n,!1,t.glass?Ou:Eu));let r=new Map(Ed.filter(t=>t.t===e).map(e=>[e.k,e.open]));Ed=Ed.filter(t=>t.t!==e).concat(n.map((t,n)=>{let i=_l(t),a=U.get(t),o=Tl(i[0],i[1],i[2],e,a.r),s=0,c=0;return o.forEach(e=>{s+=e[0]+.5,c+=e[2]+.5}),{t:e,k:t,idx:n,open:r.get(t)||0,shown:0,x:i[0],y:i[1],z:i[2],r:a.r,cx:s/o.length,cz:c/o.length}}))}var Od=new It,kd=new It;function Ad(e,t,n,r){for(let i of Ed){let a=Math.abs(n-i.y)<1.6&&Math.hypot(t-i.cx,r-i.cz)<1.7;i.open+=(+!!a-i.open)*Math.min(1,e*7),Math.abs(i.open-i.shown)<.002||(i.shown=i.open,H[i.t].leaves.forEach((e,t)=>{let n=Iu[i.t+`#l`+t];if(n){if(Od.makeRotationY(i.r*Math.PI/4).setPosition(i.x+.5,i.y+.5,i.z+.5),e.top!=null){let t=-.5+e.top;Od.multiply(kd.makeTranslation(0,t,0)).multiply(kd.makeScale(1,1-i.open*.92,1)).multiply(kd.makeTranslation(0,-t,0))}else e.hinge&&Od.multiply(kd.makeTranslation(e.hinge[0],0,e.hinge[1])).multiply(kd.makeRotationY((e.dir||1)*i.open*1.45)).multiply(kd.makeTranslation(-e.hinge[0],0,-e.hinge[1]));n.setMatrixAt(i.idx,Od),n.instanceMatrix.needsUpdate=!0}}))}}var jd=600,Md=new us(new lr(1,1,1),new On({color:16777215,transparent:!0,opacity:.16,depthWrite:!1}),jd);Md.count=0,Md.frustumCulled=!1,xu.add(Md);function Nd(e){let t=Math.min(jd,e.length);for(let n=0;n<t;n++){let t=_l(e[n]);Lu.position.set(t[0]+.5,t[1]+.5,t[2]+.5),Lu.rotation.set(0,0,0),Lu.scale.setScalar(1),Lu.updateMatrix(),Md.setMatrixAt(n,Lu.matrix)}Md.count=t,Md.instanceMatrix.needsUpdate=!0}function Pd(e,t){let n=new Do,r=new Map,i=(e,t,n,i,a,s)=>{let c=t.clone();c.applyMatrix4(n);let l=c.attributes.color,u=c.attributes.position,d=c.attributes.normal;if(l)for(let e=0;e<l.count;e++){let t=s?Pu(o,s[0],s[1],s[2],[d.getX(e),d.getY(e),d.getZ(e)],[u.getX(e)-s[0]-.5,u.getY(e)-s[1]-.5,u.getZ(e)-s[2]-.5])*a:a;l.setXYZ(e,l.getX(e)*(i?i.r:1)*t,l.getY(e)*(i?i.g:1)*t,l.getZ(e)*(i?i.b:1)*t)}let f=r.get(e);f?f.push(c):r.set(e,[c])},a=new Map;e.forEach(e=>{H[e[3]]&&a.set(e[0]+`,`+e[1]+`,`+e[2],e[3])});let o=(e,t,n)=>{if(t<0)return!0;let r=a.get(e+`,`+t+`,`+n);return!!r&&ll(r)},s=(e,t,n)=>{let r=a.get(e+`,`+t+`,`+n);return!!r&&(r===`fence`||r===`gate`||ll(r))},c=new It,l=new P;for(let t of e){let[e,n,r,a,o]=t,u=H[a];if(!u||!Fu[a])continue;let d=t[5]??null,f=t[6]||t[7]?[t[6]||0,t[7]||0]:void 0,p=t[8]||1,m=ll(a)?.95+(e*7+n*13+r*29)%10/100:1,h=Fu[a],g=!1;if(a===`fence`){let t=+!!s(e+1,n,r)|(s(e-1,n,r)?2:0)|(s(e,n,r+1)?4:0)|(s(e,n,r-1)?8:0)||((o||0)&2?12:3);h=td[t]||(td[t]=il(t)),g=!0}let _=g?0:(o||0)*Math.PI/4;Qu({x:e+.5+(f?f[0]:0),y:n,z:r+.5+(f?f[1]:0)},a,p,_),Lu.rotation.set(0,_,0),Lu.scale.setScalar(p),Lu.updateMatrix(),c.copy(Lu.matrix);let v=u.glow?Du:Eu,y=u.cat===`cube`&&!u.glow?[e,n,r]:void 0;if(d!=null&&!g){let e=zu[a]||(zu[a]=Bu(a));i(v,e.paint,c,l.setHex(d),m,y),e.keep&&i(v,e.keep,c,null,1,y)}else i(v,h,c,g&&d!=null?l.setHex(d):null,m,y);u.glass&&i(Ou,wd(a+`#g`,u.glass),c,null,1),u.leaves?.forEach((e,t)=>i(e.glass?Ou:Eu,wd(a+`#l`+t,e.geo),c,null,1))}for(let e of t)H[e[3]]&&(Lu.position.set(e[0]+.5,e[1]+.5,e[2]+.5),Lu.rotation.set(0,0,0),Lu.scale.setScalar(1),Lu.updateMatrix(),i(Eu,Fu[e[3]],Lu.matrix,null,1));return r.forEach((e,t)=>{for(let r=0;r<e.length;r+=1500){let i=new or(R(e.slice(r,r+1500)),t);i.castShadow=t!==Ou,i.receiveShadow=!0,n.add(i)}}),n}var Fd=0;function Id(){if(Fd===0)pu.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),bd();else if(Fd===1)pu.shadowMap.enabled=!1,yu.castShadow=!1,mu.traverse(e=>{let t=e.material;t&&(t.needsUpdate=!0)});else return!1;return Fd++,!0}var Ld=new bc,Rd=new A;function zd(e,t){let n=fu.getBoundingClientRect();Rd.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),Ld.setFromCamera(Rd,hu);let r=[Ld.ray.origin.x+16,Ld.ray.origin.y,Ld.ray.origin.z+16],i=[Ld.ray.direction.x,Ld.ray.direction.y,Ld.ray.direction.z],a=[0,0,0],o=[32,16,32],s=0,c=1e9,l=-1;for(let e=0;e<3;e++)if(Math.abs(i[e])<1e-9){if(r[e]<a[e]||r[e]>o[e])return null}else{let t=(a[e]-r[e])/i[e],n=(o[e]-r[e])/i[e];if(t>n){let e=t;t=n,n=e}t>s&&(s=t,l=e),n<c&&(c=n)}if(s>c)return null;let u=[0,1,2].map(e=>r[e]+i[e]*(s+1e-4)),d=[0,1,2].map(e=>Math.min(o[e]-1,Math.max(0,Math.floor(u[e])))),f=i.map(e=>e>0?1:-1),p=[0,1,2].map(e=>Math.abs(i[e])<1e-9?1e9:((f[e]>0?d[e]+1:d[e])-r[e])/i[e]),m=i.map(e=>Math.abs(e)<1e-9?1e9:Math.abs(1/e));for(let e=0;e<200;e++){let e=W(d[0],d[1],d[2]),t=U.get(e);if(t&&t.t!==`eave`&&t.t!==`eaveCorner`&&!(G.hideRoofs&&H[t.t].roof)&&!G.hidden.has(El(e))){let n=[0,0,0];l>=0&&(n[l]=-f[l]);let r=El(e);return{cell:d.slice(),k:r,v:U.get(r)||t,normal:l>=0?n:null}}l=p[0]<p[1]?p[0]<p[2]?0:2:p[1]<p[2]?1:2;let n=d.slice();if(d[l]+=f[l],p[l]+=m[l],d[1]<0)return{ground:!0,cell:n};if(!vl(d[0],d[1],d[2]))return null}return null}function Bd(e,t){if(!e)return null;if(e.ground)return{cell:e.cell,act:`place`};if(!ll(e.v.t))return{cell:_l(e.k),act:e.v.t===t?`turn`:`replace`};if(!e.normal)return null;let n=[e.cell[0]+e.normal[0],e.cell[1]+e.normal[1],e.cell[2]+e.normal[2]];if(n[1]>=16)return{err:`high`};if(!vl(n[0],n[1],n[2]))return{err:`edge`};if(U.has(W(n[0],n[1],n[2])))return null;if(!ll(t)){for(;n[1]>0&&!U.has(W(n[0],n[1]-1,n[2]));)n[1]--;if(n[1]>0&&!ll(U.get(W(n[0],n[1]-1,n[2])).t))return{err:`support`}}return{cell:n,act:`place`}}function Vd(e,t,n){let r=fu.getBoundingClientRect();Rd.set((e-r.left)/r.width*2-1,-((t-r.top)/r.height)*2+1),Ld.setFromCamera(Rd,hu);let i=Ld.ray.origin,a=Ld.ray.direction;if(a.y>-.001)return null;let o=(n-i.y)/a.y;return[i.x+a.x*o+16,i.z+a.z*o+16]}var Hd=[{text:`ازرعي 4 أنواع مختلفة من الزهور`,max:4,val:e=>e.kinds,hint:`افتحي قائمة الزهور في الأسفل. اختاري زهرة ثم اضغطي على العشب، وبعدها جرّبي نوعًا آخر.`,tab:`flower`},{text:`ضعي مقعدًا للراحة`,max:1,val:e=>e.bench,hint:`المقعد موجود في قائمة الحديقة. اضغطي عليه مرة ثانية لتدويره.`,tab:`decor`},{text:`ازرعي 12 زهرة أو أكثر`,max:12,val:e=>e.flowers,hint:`عدّي زهوركِ! أضيفي زهورًا حتى يصبح العدد 12.`,tab:`flower`}],Ud=`<svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z"/></svg>`;function Wd(){let e=new Set,t=0,n=0;return U.forEach(r=>{ul(r.t)?(e.add(r.t),t++):r.t===`bench`&&n++}),{kinds:e.size,flowers:t,bench:n}}var Gd=()=>Jl.stars.filter(Boolean).length;function Kd(e){let t=Wd(),n=!1;if(q(`goals`).innerHTML=Hd.map((e,r)=>{let i=Math.min(e.max,e.val(t));return!Jl.stars[r]&&i>=e.max&&(Jl.stars[r]=!0,n=!0),`<li class="`+(Jl.stars[r]?`done`:``)+`"><svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z"/></svg><span>`+e.text+`</span><span class="n">`+(e.max>1?i+` / `+e.max:``)+`</span></li>`}).join(``),q(`starCount`).textContent=Gd()+` / 3`,n&&(lf(),!e)){let e=Gd(),t=Object.keys(H).find(t=>H[t].stars===e);K.star(),Zd(`نجمة جديدة! فتحتِ: `+H[t].name),e===3&&!Jl.winShown?(Jl.winShown=!0,setTimeout(()=>{q(`win`).classList.add(`open`),Qd(),K.win()},1200)):J(e===1?`رائع! ظهرت الفراشات في حديقتكِ.`:`أحسنتِ! بقيت نجمة واحدة.`)}}var qd=0;function Jd(){let e=Jl.stars.findIndex(e=>!e);if(e<0){J(`حديقتكِ جميلة جدًا! جرّبي زر القمر لتري الفوانيس في الليل.`);return}let t=Hd[e];if(qd%2==0)J(t.text+`.`);else{J(t.hint,7e3),cf(t.tab);let e=document.querySelector(`.tab[data-cat="`+t.tab+`"]`);e&&(e.classList.remove(`pulse`),e.offsetWidth,e.classList.add(`pulse`))}qd++}var q=e=>document.getElementById(e),Yd;function J(e,t){let n=q(`bubble`);n.textContent=e,n.classList.add(`show`),clearTimeout(Yd),Yd=window.setTimeout(()=>n.classList.remove(`show`),t||5e3)}var Xd;function Zd(e){let t=q(`toast`);t.textContent=e,t.classList.add(`show`),clearTimeout(Xd),Xd=window.setTimeout(()=>t.classList.remove(`show`),3200)}function Qd(){if(lu)return;let e=[`#e2477f`,`#ffc22e`,`#6a3fa6`,`#3f9b4b`,`#4fb7ee`];for(let t=0;t<46;t++){let n=document.createElement(`div`);n.className=`confetti`,n.style.left=Math.random()*100+`%`,n.style.background=e[t%5],n.style.animationDelay=Math.random()*.9+`s`,q(`app`).appendChild(n),setTimeout(()=>n.remove(),4e3)}}var $d={};function ef(){let e=document.createElement(`canvas`);e.width=e.height=112;let t=new No({canvas:e,alpha:!0,antialias:!0}),n=new Io;n.add(new Xs(16777215,10070664,1.9));let r=new sc(16777215,2.2);r.position.set(2,4,3),n.add(r);let i=new Ur(-1,1,1,-1,.1,50);Object.keys(H).forEach(r=>{let a=new or(Fu[r],Eu);n.add(a);let o=Td(r).map(e=>{let t=new or(e.geo,e.mat);return n.add(t),t}),s=Fu[r].boundingBox,c=s.getCenter(new N),l=s.getSize(new N),u=Math.max(l.x,l.y,l.z)*.78+.08;i.left=-u,i.right=u,i.top=u,i.bottom=-u,i.updateProjectionMatrix(),i.position.set(c.x+5,c.y+4.4,c.z+6.5),i.lookAt(c),t.render(n,i),$d[r]=e.toDataURL(`image/png`),n.remove(a,...o)}),t.dispose()}var tf=[[`الأصلي`,null],[`أحمر`,15022139],[`برتقالي`,16747566],[`أصفر`,16765514],[`أخضر`,5223258],[`سماوي`,5224430],[`أزرق`,3827414],[`بنفسجي`,10186710],[`وردي`,15765430],[`أبيض`,16184042],[`بني`,10119999],[`رمادي`,9211033]],nf=e=>`#`+e.toString(16).padStart(6,`0`),rf=[`wallWhite`,`wallBrick`,`wallWood`,`wallStone`,`wallBarn`],af=[[`gable`,`جملون`,`roofTop`],[`hip`,`هرمي`,`roofPeak`],[`shed`,`مائل`,`roof`],[`flat`,`مسطّح`,`roofEdge`],[`none`,`بلا سقف`,null]],of=[[`قرميد`,null,`#c8553d`],[`خشب`,10119999,`#9a6b3f`],[`أردواز`,7041664,`#6b7280`]],sf=`flower`;function cf(e){sf=e,lf()}function lf(){let e=X.mode===`paint`||X.mode===`room`||X.mode===`roof`;if(q(`tabs`).innerHTML=al.map(t=>`<button class="tab`+(t[0]===sf&&!e&&X.mode!==`erase`?` on`:``)+`" data-cat="`+t[0]+`">`+t[1]+`</button>`).join(``),X.mode===`roof`){q(`items`).innerHTML=af.map(e=>`<button class="item`+(e[2]?``:` swatch`)+(e[0]===X.roof.shape?` on`:``)+`" data-shape="`+e[0]+`">`+(e[2]?`<img alt="" src="`+$d[e[2]]+`">`:`<span class="dot none"></span>`)+`<span>`+e[1]+`</span></button>`).join(``)+of.map((e,t)=>`<button class="item swatch`+(e[1]===X.roof.color?` on`:``)+`" data-mat="`+t+`"><span class="dot" style="background:`+e[2]+`"></span><span>`+e[0]+`</span></button>`).join(``);return}if(X.mode===`room`){q(`items`).innerHTML=rf.map(e=>`<button class="item`+(e===X.room.wall&&!X.room.demolish?` on`:``)+`" data-wall="`+e+`"><img alt="" src="`+$d[e]+`"><span>`+H[e].name+`</span></button>`).join(``)+[[1,`طابق`],[2,`طابقان`],[3,`ثلاثة`]].map(e=>`<button class="item swatch`+(e[0]===X.room.storeys&&!X.room.demolish?` on`:``)+`" data-storeys="`+e[0]+`"><span class="dot num">`+e[0]+`</span><span>`+e[1]+`</span></button>`).join(``)+`<button class="item swatch`+(X.room.demolish?` on`:``)+`" data-demolish="1"><span class="dot none"></span><span>هدم</span></button>`;return}if(X.mode===`erase`){q(`items`).innerHTML=[[`pieces`,`القطع`,`chair`],[`floors`,`الأرضيات`,`plank`]].map(e=>`<button class="item`+(e[0]===`floors`===X.eraseFloors?` on`:``)+`" data-erase="`+e[0]+`"><img alt="" src="`+$d[e[2]]+`"><span>`+e[1]+`</span></button>`).join(``);return}if(e){q(`items`).innerHTML=tf.map(e=>`<button class="item swatch`+(e[1]===X.color?` on`:``)+`" data-c="`+(e[1]==null?``:e[1])+`"><span class="dot`+(e[1]==null?` none"`:`" style="background:`+nf(e[1])+`"`)+`></span><span>`+e[0]+`</span></button>`).join(``);return}document.querySelector(`.tab.on`)?.scrollIntoView({block:`nearest`,inline:`nearest`});let t=Gd();q(`items`).innerHTML=Object.keys(H).filter(e=>H[e].cat===sf&&!H[e].hidden).map(e=>{let n=H[e],r=!!n.stars&&t<n.stars;return`<button class="item`+(e===X.selected&&X.mode===`build`?` on`:``)+(r?` locked`:``)+`" data-t="`+e+`"><img alt="" src="`+$d[e]+`"><span>`+n.name+`</span>`+(r?`<span class="lock">`+n.stars+Ud+`</span>`:``)+`</button>`}).join(``)}function uf(e){e!==`walk`&&G.fp&&(Eh(!1),q(`fpBtn`).classList.remove(`on`)),X.mode=e,q(`tBuild`).classList.toggle(`on`,e===`build`),q(`tErase`).classList.toggle(`on`,e===`erase`),q(`tPaint`).classList.toggle(`on`,e===`paint`),q(`tTurn`).classList.toggle(`on`,e===`turn`),q(`tMove`).classList.toggle(`on`,e===`move`),q(`tSize`).classList.toggle(`on`,e===`size`),q(`tWalk`).classList.toggle(`on`,e===`walk`),q(`tRoom`).classList.toggle(`on`,e===`room`),q(`tRoof`).classList.toggle(`on`,e===`roof`),Sd(null),od.visible=!1,od.scale.set(1,1,1),lf()}function df(){q(`tUndo`).disabled=!Ml.length,q(`tRedo`).disabled=!Nl.length}function ff(){Ll()&&K.turn()}function pf(){Rl()&&K.turn()}function mf(){ef();let e=document.querySelector(`.palette`);new ResizeObserver(()=>document.documentElement.style.setProperty(`--pal`,e.offsetHeight+`px`)).observe(e),q(`tabs`).addEventListener(`click`,e=>{let t=e.target.closest(`.tab`);t&&((X.mode===`paint`||X.mode===`walk`||X.mode===`room`||X.mode===`roof`||X.mode===`erase`)&&(X.mode=`build`),cf(t.dataset.cat),uf(X.mode),K.tick())}),q(`items`).addEventListener(`click`,e=>{let t=e.target.closest(`.item`);if(!t)return;if(t.dataset.shape){X.roof.shape=t.dataset.shape,lf(),K.tick();return}if(t.dataset.mat){X.roof.color=of[Number(t.dataset.mat)][1],lf(),K.tick();return}if(t.dataset.wall){X.room.wall=t.dataset.wall,X.room.demolish=!1,lf(),K.tick();return}if(t.dataset.storeys){X.room.storeys=Number(t.dataset.storeys),X.room.demolish=!1,lf(),K.tick();return}if(t.dataset.demolish){X.room.demolish=!0,lf(),K.tick(),J(`اضغطي على جدار الغرفة التي تريدين هدمها. الأثاث يبقى مكانه.`,4500);return}if(t.dataset.erase){X.eraseFloors=t.dataset.erase===`floors`,lf(),K.tick(),J(X.eraseFloors?`اضغطي على أرضية أو ممر لإزالته.`:`اضغطي على أي قطعة لإزالتها.`,3e3);return}if(t.dataset.c!==void 0){X.color=t.dataset.c===``?null:Number(t.dataset.c),lf(),K.tick();return}let n=t.dataset.t,r=H[n];r.stars&&Gd()<r.stars?(K.no(),J(r.stars===1?`هذه القطعة تُفتح بعد أول نجمة.`:`هذه القطعة تُفتح عندما تجمعين `+r.stars+` نجوم.`)):(X.selected=n,uf(`build`),K.tick())}),q(`tBuild`).onclick=()=>uf(`build`),q(`tErase`).onclick=()=>{X.eraseFloors=!1,uf(`erase`),J(`اضغطي على أي قطعة لإزالتها. الجدران والأرضيات لا تُمحى بالخطأ.`,4e3)},q(`tPaint`).onclick=()=>{uf(`paint`),J(`اختاري لونًا ثم اضغطي على أي قطعة.`,3e3)},q(`tTurn`).onclick=()=>{uf(`turn`),J(`اضغطي على أي قطعة لتدويرها.`,3e3)},q(`tMove`).onclick=()=>{uf(`move`),J(`ضعي إصبعكِ على القطعة واسحبيها إلى مكانها الجديد.`,4e3)},q(`tSize`).onclick=()=>{uf(`size`),J(`اضغطي على القطعة لتختاريها، ثم اسحبي إصبعكِ للأعلى لتكبيرها وللأسفل لتصغيرها.`,5e3)},q(`tWalk`).onclick=()=>{uf(`walk`),J(`ضعي إصبعكِ على الشاشة لتمشي صديقتكِ نحوه. قاربكِ ينتظركِ عند الرصيف.`,5e3)},q(`tRoom`).onclick=()=>{X.room.demolish=!1,uf(`room`),J(`اسحبي إصبعكِ على الأرض لترسمي غرفة.`,4e3)},q(`tRoof`).onclick=()=>{uf(`roof`),J(`اختاري شكل السقف ثم اضغطي على البيت.`,4e3)},q(`tUndo`).onclick=ff,q(`tRedo`).onclick=pf,q(`makkoBtn`).onclick=Jd,q(`missionBtn`).onclick=()=>{let e=q(`mission`).classList.toggle(`open`);q(`missionBtn`).setAttribute(`aria-expanded`,String(e))},q(`nightBtn`).onclick=()=>{Jl.night=!Jl.night,_d(),eu(),J(Jl.night?`حلّ الليل. الفوانيس تضيء الحديقة.`:`أشرقت الشمس من جديد.`,3e3)},q(`roofBtn`).onclick=()=>{G.hideRoofs=!G.hideRoofs,ed(),od.visible=!1,q(`roofBtn`).classList.toggle(`off`,G.hideRoofs),J(G.hideRoofs?`أخفيتُ الأسقف. الآن ترين داخل البيوت.`:`عادت الأسقف إلى مكانها.`,3e3)},q(`fpBtn`).onclick=()=>{let e=!G.fp;e&&uf(`walk`),Eh(e),q(`fpBtn`).classList.toggle(`on`,e),J(e?`أنتِ ترين الآن بعينَي صديقتكِ. اسحبي إصبعكِ لتنظري حولكِ، واضغطي على المكان الذي تريدين المشي إليه.`:`عدتِ إلى منظر الحديقة.`,e?7e3:3e3)},q(`soundBtn`).onclick=()=>{Jl.muted=!Jl.muted,q(`soundBtn`).classList.toggle(`off`,Jl.muted),eu()},q(`resetBtn`).onclick=()=>q(`confirm`).classList.add(`open`),q(`confirmNo`).onclick=()=>q(`confirm`).classList.remove(`open`),q(`confirmYes`).onclick=()=>{q(`confirm`).classList.remove(`open`),zl(kl()),J(`حديقة جديدة جاهزة!`)},q(`confirmEmpty`).onclick=()=>{q(`confirm`).classList.remove(`open`),zl([]),J(`أرض فارغة! ابني ما تحبين.`)},q(`winBtn`).onclick=()=>{q(`win`).classList.remove(`open`),eu()},q(`startBtn`).onclick=()=>{K.star(),q(`intro`).classList.remove(`open`),Jl.seenIntro=!0,eu(),J(`مرحبًا! أنا مكّو. هيا نملأ الحديقة بالزهور.`,6e3)}}var hf=-.45,gf=3.1,_f={x0:15,x1:17,z0:32,z1:43},vf={x:18.4,z:40.6,a:0},yf={x:16.45,z:40.6},bf={x:13.6,z:40.6,a:0},xf={x:15.55,z:40.6},Sf=[{x:0,z:0}],Cf=()=>{let e=0;for(let t of Sf)for(let n of Sf)e=Math.max(e,Math.abs(t.x-n.x),Math.abs(t.z-n.z));return e},wf=(e,t)=>Math.hypot(Math.max(-e,0,e-32),Math.max(-t,0,t-32)),Tf=e=>e<=0?0:e<=3?-.06-.1*e:-.36-.25*(e-3),Ef=(e,t)=>e>=_f.x0&&e<=_f.x1&&t>=_f.z0&&t<=_f.z1,Df=(e,t)=>wf(e,t)<=gf||Ef(e,t),Of=(e,t)=>Ef(e,t)?0:Tf(wf(e,t)),kf=0;function Af(e,t){let n=e-16,r=t-16;return .07*Math.sin(.35*n+1.1*kf)+.05*Math.sin(.27*r-.8*kf+1.3)+.03*Math.sin(.6*(n+r)+1.7*kf)}var jf=(e,t,n,r,i,a,o)=>L(e,t,n,r,i,a+.5,o),Mf=240,Nf=100,Pf=Mf/Nf,Ff=[.015,.17,.5],If={value:0},Lf={value:new A},Rf={value:[0,1,2,3].map(()=>new A(9999,9999))},zf={value:1},Bf=new or(new Pr(Mf,Mf,Nf,Nf).rotateX(-Math.PI/2),new Ns({color:16777215,transparent:!0,flatShading:!0,shininess:70,specular:10476799}));Bf.material.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTime:If,uOrigin:Lf,uIsl:Rf,uCount:zf}),e.vertexShader=`uniform float uTime;
uniform vec2 uOrigin;
uniform vec2 uIsl[4];
uniform int uCount;
varying float vD;
varying vec2 vGp;
float swell(vec2 p, float t) { return .07 * sin(.35 * p.x + 1.1 * t) + .05 * sin(.27 * p.y - .8 * t + 1.3) + .03 * sin(.6 * (p.x + p.y) + 1.7 * t); }
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
    vec2 gp = transformed.xz + uOrigin;            // garden cells
    vGp = gp;
    // the swell fades out towards the edge of the patch, where it meets the flat far sea
    transformed.y += swell(gp - vec2(16.0), uTime) * (1.0 - smoothstep(${Mf/2-30}.0, ${Mf/2-6}.0, max(abs(transformed.x), abs(transformed.z))));
    vD = 999.0;
    for (int i = 0; i < 4; i++) {
      if (i >= uCount) break;
      vec2 q = gp - uIsl[i];
      vD = min(vD, length(max(max(-q, vec2(0.0)), q - vec2(32.0))));
    }`),e.fragmentShader=`uniform float uTime;
varying float vD;
varying vec2 vGp;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
    // three bands of colour: bright turquoise over the sand, a clear blue-green, then the deep blue of the open sea
    float shallow = 1.0 - smoothstep(3.0, 9.0, vD), mid = 1.0 - smoothstep(6.0, 18.0, vD);
    diffuseColor.rgb = mix(mix(vec3(${Ff}), vec3(.012, .36, .62), mid), vec3(.04, .78, .72), shallow);
    // light dancing on the sand under shallow water: a net of thin bright lines that drifts slowly
    vec2 cp = vGp * 1.1;
    float c1 = sin(cp.x * 1.3 + uTime * .9 + 1.5 * sin(cp.y * .9 + uTime * .6));
    float c2 = sin(cp.y * 1.2 - uTime * .7 + 1.5 * sin(cp.x * .8 - uTime * .5));
    float caustic = (1.0 - smoothstep(0.0, .3, abs(c1 + c2))) * shallow * .35;
    diffuseColor.rgb += vec3(.55, .95, .9) * caustic;
    // foam along the shore with a ragged edge, and a thin wave line that rolls in towards it and fades
    float edge = 3.45 + .18 * sin(uTime * 1.3) + .14 * sin(vGp.x * 1.7 + uTime) * sin(vGp.y * 1.3 - uTime * .8);
    float foam = (1.0 - smoothstep(0.0, .4, abs(vD - edge))) * .85;
    float roll = fract(uTime * .1);
    foam = max(foam, (1.0 - smoothstep(0.0, .16, abs(vD - (edge + 2.6 - roll * 2.4)))) * roll * (1.0 - roll) * 2.4);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), foam);
    diffuseColor.a = max(mix(.94, .62, shallow), foam);`)},Bf.renderOrder=1,xu.add(Bf);var Vf=new or(new As(Mf/2-8,1e3,64,1),new Ps({color:new P().setRGB(Ff[0],Ff[1],Ff[2])}));Vf.rotation.x=-Math.PI/2,xu.add(Vf);var Hf=new or(new Pr(280,280),new Ps({color:1925014}));Hf.rotation.x=-Math.PI/2,xu.add(Hf);var Uf=12157520,Wf=11039807,Gf=8016434,Kf=null,qf=null;function Jf(){let e=new Pr(50,50,50,50);e.rotateX(-Math.PI/2),e.translate(16,0,16);let t=e.attributes.position,n=new Float32Array(t.count*3),r=new P;for(let e=0;e<t.count;e++){let i=t.getX(e),a=t.getZ(e),o=wf(i,a);t.setY(e,o<=0?-.07:Tf(o));let s=(Math.round(i)*7+Math.round(a)*13)%5*.012;r.set(o<2.2?15983017:o<3.4?14467463:15258781).offsetHSL(0,0,s-.024),n[e*3]=r.r,n[e*3+1]=r.g,n[e*3+2]=r.b}return e.setAttribute(`color`,new jn(n,3)),e.computeVertexNormals(),e.userData.shared=!0,e}function Yf(){let e=[];for(let t=_f.z0+.25,n=0;t<_f.z1;t+=.5,n++)e.push(jf(2.1,.12,.44,n%2?Uf:Wf,16,-.12,t));e.push(jf(.16,.16,_f.z1-_f.z0,Gf,15.15,-.28,(_f.z0+_f.z1)/2),jf(.16,.16,_f.z1-_f.z0,Gf,16.85,-.28,(_f.z0+_f.z1)/2));for(let t=_f.z0+2;t<=_f.z1;t+=2.5)e.push(jf(.24,3.25,.24,Gf,14.98,-3,t),jf(.24,3.25,.24,Gf,17.02,-3,t));e.push(jf(.3,.4,.3,Gf,16.82,0,_f.z1-.35),jf(.3,.4,.3,Gf,15.18,0,_f.z1-.35));let t=Of(14.4,33.2);e.push(jf(.12,4.2,.12,16052714,14.4,t,33.2),jf(.26,.1,.26,16761390,14.4,t+4.2,33.2));let n=R(e);return n.userData.shared=!0,n}var Xf={x:14.4,z:33.2},Zf=Of(Xf.x,Xf.z)+3.25,Qf=Of(Xf.x,Xf.z)+.9,$f=e=>R([jf(1.3,.8,.05,e,.65,0,0),jf(.36,.36,.07,16777215,.65,.22,0)]),ep=null;function tp(){let e=bf.z,t=R([jf(.14,1.25,.14,16052714,14.98,0,e),jf(.08,.55,.9,14829407,14.96,.9,e),jf(.1,.12,.62,16777215,14.950000000000001,1.11,e)]);return t.userData.shared=!0,t}function np(e,t){let n=new or(Kf||=Jf(),new Ps({vertexColors:!0}));n.receiveShadow=!0;let r=new or(qf||=Yf(),Eu);r.castShadow=r.receiveShadow=!0;let i=new or($f(t),Eu);i.castShadow=!0,i.position.set(Xf.x,Zf,Xf.z);let a=wp(new or(xp(t),Eu));a.castShadow=!0,a.position.set(vf.x,-.4,vf.z),a.rotation.y=vf.a;let o=new or(ep||=tp(),Eu);return o.visible=!1,o.castShadow=!0,e.add(n,r,i,a,o),{group:e,flag:i,boat:a,sign:o,color:t}}function rp(e,t){e.color!==t&&(e.color=t,e.flag.geometry.dispose(),e.flag.geometry=$f(t),e.boat.geometry.dispose(),e.boat.geometry=xp(t))}var ip=(e,t)=>{e.flag.userData.up=t},ap=[];function op(e){ap.length=0,ap.push(...e)}var sp=6175520,cp=16777215,lp=11038526,up=9394737,dp=8145961;function fp(e,t,n=!1){let r=e[0].length,i=[],a=[],o=[],s=new P;e.forEach((e,n)=>{s.setHex(t(n)),e.forEach(e=>{i.push(e[0],e[1],e[2]),a.push(s.r,s.g,s.b)})});for(let t=0;t<e.length-1;t++)for(let e=0;e<r-1;e++){let i=t*r+e,a=i+1,s=i+r,c=s+1;n?o.push(i,a,s,a,c,s):o.push(i,s,a,a,s,c)}let c=new Hn;return c.setAttribute(`position`,new Pn(i,3)),c.setAttribute(`color`,new Pn(a,3)),c.setIndex(o),c.computeVertexNormals(),c.toNonIndexed()}function pp(e,t){let n=e.index?e.toNonIndexed():e,r=n.attributes.position,i=new Float32Array(r.count*3),a=new P;for(let e=0;e<r.count;e+=3){a.setHex(typeof t==`number`?t:t((r.getX(e)+r.getX(e+1)+r.getX(e+2))/3,(r.getY(e)+r.getY(e+1)+r.getY(e+2))/3,(r.getZ(e)+r.getZ(e+1)+r.getZ(e+2))/3));for(let t=0;t<3;t++)i.set([a.r,a.g,a.b],(e+t)*3)}return n.setAttribute(`color`,new jn(i,3)),n}var mp=-1.42,hp=e=>mp+3.57*e,gp=e=>e<.35?.6+.12*Math.sin(e/.35*Math.PI/2):.72*(1-((e-.35)/.65)**2),_p=e=>.3+.22*e**3,vp=e=>-.32+.2*e**2.5;function yp(e,t,n,r){let i=Math.cos(t),a=Math.abs(Math.sin(t)),o=_p(e),s=vp(e)+r;return[Math.sign(i)*Math.abs(i)**.6*gp(e)*n,o-(o-s)*a**.8,hp(e)]}function bp(e,t){let n=_p(e),r=vp(e)+.07,i=Math.min(1,Math.max(0,(n-t)/(n-r)));return Math.sqrt(1-i**2.5)**.6*gp(e)*.86}function xp(e){let t=[],n=Array.from({length:19},(e,t)=>t/18),r=Array.from({length:15},(e,t)=>Math.PI*t/14);t.push(fp(n.map(e=>r.map(t=>yp(e,t,1,0))),()=>sp)),t.push(fp(n.map(e=>[.06,.16].map(t=>yp(e,t,1,0))),()=>cp)),t.push(fp(n.map(e=>[Math.PI-.16,Math.PI-.06].map(t=>yp(e,t,1,0))),()=>cp)),t.push(fp(n.map(e=>r.map(t=>yp(e,t,.86,.07))),()=>lp,!0));for(let e of[1,-1])t.push(fp(n.map(t=>{let n=yp(t,0,1,0),r=yp(t,0,.86,.07);return[[n[0]*e,n[1],n[2]],[(n[0]+r[0])/2*e,n[1]+.035,n[2]],[r[0]*e,r[1],r[2]]]}),()=>cp,e>0));let i=r.map(e=>yp(0,e,1,0)),a=[0,_p(0),mp];t.push(fp([i,i.map(()=>a)],()=>sp,!0)),t.push(fp([i.map(e=>[e[0],e[1],e[2]+.02]),i.map(()=>[0,a[1],-1.4])],()=>lp));let o=Array.from({length:13},(e,t)=>.03+.85/12*t);t.push(fp(o.map(e=>{let t=bp(e,-.06)-.01;return[[-t,-.06,hp(e)],[0,-.06,hp(e)],[t,-.06,hp(e)]]}),e=>e%2?up:dp,!0));let s=bp(.3699999999999999/3.57,.06)-.02;t.push(jf(s*2,.08,.4,Uf,0,-.02,-1.05));let c=t.length;t.push(pp(new Ss(.05,.06,3.1,8).translate(0,1.45,.45),Uf)),t.push(pp(new js(.08,8,6).translate(0,3.02,.45),16761390)),t.push(pp(new Ss(.035,.035,1.8,6).rotateX(Math.PI/2).translate(0,.45,-.45),Uf));let l=[0,.14,.14,.22,.22,.36,.5,.64,.78,.9,1],u=Array.from({length:9},(e,t)=>t/8),d=l.map(e=>u.map(t=>{let n=1.62*(1-e)+.02;return[.16*Math.sin(Math.PI*t)*Math.sqrt(1-e),.52+2.38*e,.4-n*t]})),f=t=>t===2||t===3?cp:e;return t.push(fp(d,f),fp(d,f,!0)),t.push(fp([[[0,2.96,.4],[0,2.82,.4]],[[0,2.9,.05],[0,2.9,.05]]],()=>16761390),fp([[[0,2.96,.4],[0,2.82,.4]],[[0,2.9,.05],[0,2.9,.05]]],()=>16761390,!0)),t.slice(c).forEach(e=>e.translate(0,0,-.3)),t.push(pp(new Ms(.15,.045,6,16).translate(0,.06,-1.47),(e,t)=>(Math.atan2(t-.06,e)+Math.PI)/(Math.PI/2)%2<1?15222076:cp)),R(t)}var Sp=fp(Array.from({length:19},(e,t)=>t/18).map(e=>[-1,1].map(t=>[t*gp(e)*.86,_p(e),hp(e)])),()=>0);Sp.userData.shared=!0;var Cp=new On({colorWrite:!1,side:2});function wp(e){let t=new or(Sp,Cp);return t.renderOrder=.5,e.add(t),e}var Tp=new Do;xu.add(Tp);var Ep=np(Tp,16740261);Ep.flag.userData.up=!0;var Y={x:vf.x,z:vf.z,a:vf.a,v:0,y:hf,docking:!1,mesh:Ep.boat,berth:vf},Dp=wp(new or(xp(16740261),Eu));Dp.castShadow=!0,Dp.visible=!1,Dp.position.set(vf.x,-.4,vf.z),Tp.add(Dp);function Op(e){Sf=e.length?e:[{x:0,z:0}],zf.value=Math.min(4,Sf.length),Sf.slice(0,4).forEach((e,t)=>Rf.value[t].set(e.x,e.z))}var kp=5.2,Ap=1.7,jp=e=>((e+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,Mp=40;function Np(e,t){let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let o of Sf){let s=e-o.x,c=t-o.z;if(wf(s,c)<5.3||s>=_f.x0-.9&&s<=_f.x1+.9&&c>=_f.z0&&c<=_f.z1+.9)return!1;n=Math.min(n,o.x),r=Math.max(r,o.x+32),i=Math.min(i,o.z),a=Math.max(a,o.z+32)}return e>=n-Mp&&e<=r+Mp&&t>=i-Mp&&t<=a+Mp}var Pp=(e,t,n)=>Np(e,t)&&Np(e+Math.sin(n)*1.7,t+Math.cos(n)*1.7)&&Np(e-Math.sin(n)*1.4,t-Math.cos(n)*1.4);function Fp(e,t,n,r,i,a,o,s){let c=0,l=1,u=n-e,d=r-t;for(let[n,r]of[[-u,e-i],[u,o-e],[-d,t-a],[d,s-t]]){if(n===0){if(r<0)return!1;continue}let e=r/n;if(n<0){if(e>l)return!1;e>c&&(c=e)}else{if(e<c)return!1;e<l&&(l=e)}}return!0}function Ip(){let e=[];for(let t of Sf)e.push({r:[t.x-5,t.z-5,t.x+32+5,t.z+32+5],cs:[[t.x-10,t.z-10],[t.x+32+10,t.z-10],[t.x-10,t.z+32+16],[t.x+32+10,t.z+32+16]]}),e.push({r:[t.x+_f.x0-.9,t.z+_f.z0,t.x+_f.x1+.9,t.z+_f.z1+.9],cs:[[t.x+_f.x0-3.5,t.z+_f.z1+4],[t.x+_f.x1+3.5,t.z+_f.z1+4]]});return e}function Lp(e,t,n=0){if(n===0)for(let n=0;n<Sf.length;n++){let r=Sf[n],i=e-r.x,a=t-r.z;if(wf(i,a)<6||i>_f.x0-2&&i<_f.x1+2&&a>_f.z0&&a<_f.z1+2){let i=n===0?Y.berth:bf;e=r.x+i.x,t=r.z+i.z;break}}if(n>4)return[e,t,n===0];for(let r of Ip()){let[i,a,o,s]=r.r;if(!Fp(Y.x,Y.z,e,t,i,a,o,s))continue;let c=r.cs.filter(n=>Math.hypot(n[0]-Y.x,n[1]-Y.z)>2.5&&Math.hypot(n[0]-e,n[1]-t)>1),l=c.filter(n=>!Fp(n[0],n[1],e,t,i,a,o,s)),u=c[0],d=1/0;for(let n of l.length?l:c){let r=Math.hypot(n[0]-Y.x,n[1]-Y.z)+Math.hypot(e-n[0],t-n[1]);r<d&&(d=r,u=n)}return u?Lp(u[0],u[1],n+1):[e,t,n===0]}return[e,t,n===0]}function Rp(e,t,n){Y.docking=!1;let r=0;if(t!=null){let i=Lp(t,n);t=i[0],n=i[1];let a=t-Y.x,o=n-Y.z,s=Math.hypot(a,o);if(s>1.2){let t=jp(Math.atan2(a,o)-Y.a),n=Y.a+Math.sign(t)*Math.min(Math.abs(t),Ap*e);Pp(Y.x,Y.z,n)&&(Y.a=n),r=kp*(i[2]?Math.min(1,s/6):1)*Math.max(.25,Math.cos(t))}}if(Y.v+=(r-Y.v)*Math.min(1,e*(r>Y.v?1.2:.8)),Y.v<.01)return!0;let i=Y.x+Math.sin(Y.a)*Y.v*e,a=Y.z+Math.cos(Y.a)*Y.v*e;return Pp(i,a,Y.a)?(Y.x=i,Y.z=a,!0):Pp(i,Y.z,Y.a)?(Y.x=i,Y.v*=.92,!0):Pp(Y.x,a,Y.a)?(Y.z=a,Y.v*=.92,!0):(Y.v=0,!1)}var zp=()=>Math.hypot(Y.x-Y.berth.x,Y.z-Y.berth.z)<5.5;function Bp(e,t,n,r){lu||(kf+=e,If.value=kf),Bf.position.set(Math.round(n/Pf)*Pf,hf,Math.round(r/Pf)*Pf),Lf.value.set(Bf.position.x,Bf.position.z),Vf.position.set(Bf.position.x,-.46,Bf.position.z),Hf.position.set(Bf.position.x,-3,Bf.position.z);for(let n of ap){let r=n.flag.userData.up===!1?Qf:Zf;n.flag.position.y+=(r-n.flag.position.y)*Math.min(1,e*1.5),n.flag.rotation.y=lu?0:Math.sin(t*.002+n.group.position.x)*.25}if(Y.docking){let t=Math.min(1,e*3),n=Y.berth;Y.x+=(n.x-Y.x)*t,Y.z+=(n.z-Y.z)*t,Y.a+=jp(n.a-Y.a)*t,Y.v=0}let i=Math.sin(Y.a),a=Math.cos(Y.a);Y.y=hf+Af(Y.x,Y.z)+.05,Y.mesh.position.set(Y.x,Y.y,Y.z),Y.mesh.rotation.set((Af(Y.x-i,Y.z-a)-Af(Y.x+i,Y.z+a))*.35,Y.a,(Af(Y.x+a*.6,Y.z-i*.6)-Af(Y.x-a*.6,Y.z+i*.6))*.4,`YXZ`)}op([Ep]);var Vp=15911328,Hp=5913122,Up=14829439,Wp=13187694,Gp=6963110,Kp=2826560,qp=3.4,Jp=.27,Yp=1.65,Xp=1.24;function Zp(e,t){let n=R(e);n.translate(0,.5-t,0);let r=new or(n,Eu);return r.position.y=-.5+t,r.castShadow=!0,r}var Qp=new Do,$p=16774894,em=16095898,tm=13195340,nm=16761390;function rm(e,t,n,r,i,a=[1,1,1],o=[0,0,0]){let s=e.toNonIndexed();e.dispose(),s.applyMatrix4(new It().compose(new N(n,-.5+r,i),new ot().setFromEuler(new Kt(o[0],o[1],o[2])),new N(a[0],a[1],a[2])));let c=s.attributes.position.count,l=new Float32Array(c*3),u=new P(t);for(let e=0;e<c;e++)l[e*3]=u.r,l[e*3+1]=u.g,l[e*3+2]=u.b;return s.setAttribute(`color`,new jn(l,3)),s}var im=(e,t,n,r,i,a,o=10)=>rm(new js(e,o+4,o),t,n,r,i,a),am=(e,t,n,r,i,a,o,s,c)=>rm(new Ss(e,t,n,14),r,i,a+n/2,o,s,c),om=(e,t,n,r,i=.85)=>rm(new Ms(e,t,6,22),n,0,r,0,[1,i,1],[Math.PI/2,0,0]),sm=(e,t)=>Math.round((e>>16&255)*t)<<16|Math.round((e>>8&255)*t)<<8|Math.round((e&255)*t),cm=.595,lm=.158,um=[1.05,.97,1],dm=(e,t,n,r,i,a)=>rm(new js(e,18,10,r,i,0,a),Hp,0,t,n,um),fm=e=>[im(.028,Kp,.06*e,.59,.14,[.8,1.15,.45]),im(.01,16777215,.06*e+.01,.601,.152,[1,1,.5],6),im(.026,em,.09*e,.5499999999999999,.118,[1,.6,.35],8)],pm=(e,t)=>R([im(lm,Vp,0,cm,0,um,14),am(.045,.045,.05,Vp,0,.43,0),...fm(1),...fm(-1),rm(new Ms(.022,.006,4,10,Math.PI),tm,0,.5329999999999999,.14,[1,1,.6],[0,0,Math.PI]),dm(.168,.599,-.006,0,Math.PI*2,1.1),dm(.17,.599,-.004,.25,Math.PI-.5,1.3),dm(.17,cm,-.012,Math.PI,Math.PI,2.35),im(.058,Hp,.175,.52,-.04,[.85,1.35,.85]),im(.058,Hp,-.175,.52,-.04,[.85,1.35,.85]),im(.032,nm,.17,.6,-.035),im(.032,nm,-.17,.6,-.035),om(.07,.02,$p,.45),am(.09,.11,.15,e,0,.31,0,[1,1,.8]),im(.056,e,.12,.435,0),im(.056,e,-.12,.435,0),am(.105,.18,.15,t,0,.17,0,[1,1,.85]),om(.178,.012,$p,.175)]),mm=new or(pm(Up,Wp),Eu);mm.castShadow=!0;function hm(e,t){let n=e.children[0],r=n.geometry;n.geometry=t==null?pm(Up,Wp):pm(t,sm(t,.82)),r.dressed&&r.dispose(),n.geometry.dressed=!0}var gm=e=>hm(Qp,e),_m=e=>Zp([am(.04,.036,.2,Vp,e,.04,0),am(.043,.043,.045,$p,e,.04,0),im(.052,Gp,e,.032,.02,[1,.62,1.4])],.24),vm=.19,ym=.44,bm=e=>{let t=.3*e,n=Math.sin(t),r=-Math.cos(t),i=.12*e;return Zp([am(.03,.03,vm,Vp,i+n*vm/2,ym+r*vm/2-vm/2,0,void 0,[0,0,t]),im(.036,Vp,i+n*.2,ym+r*.2,0,void 0,8)],ym)},xm=_m(.065),Sm=_m(-.065),Cm=bm(1),wm=bm(-1);Qp.add(mm,xm,Sm,Cm,wm),Qp.scale.setScalar(Yp);var Tm=15.5,Em=20.5,Dm=0,Om=0,km=0,Am=0,jm=!1,Mm=0,Nm=null,Pm=new N,Fm=e=>!e||!!H[e.t].flat||H[e.t].cat===`flower`||!!H[e.t].door||!!H[e.t].thin,Im=(e,t,n)=>vl(e,t,n)?Fm(U.get(W(e,t,n))):t>=0&&t<2&&Df(e+.5,n+.5),Lm=(e,t,n)=>Im(e,t,n)&&(t+1>=16||Im(e,t+1,n)),Rm=(e,t,n)=>{if(t===0)return!0;let r=U.get(W(e,t-1,n));return!!r&&ll(r.t)},zm=(e,t)=>[[e-Jp,t-Jp],[e+Jp,t-Jp],[e-Jp,t+Jp],[e+Jp,t+Jp]].map(e=>[Math.floor(e[0]),Math.floor(e[1])]),Bm=(e,t,n)=>zm(e,t).every(e=>Lm(e[0],n,e[1])),Vm=(e,t,n)=>zm(e,t).some(e=>Rm(e[0],n,e[1]));function Hm(e,t){if(Math.abs(e)+Math.abs(t)<1e-5)return!1;let n=Tm+e,r=Em+t;if(Bm(n,r,Dm)){let e=Dm;for(;e>0&&!Vm(n,r,e);){if(!Bm(n,r,e-1))return!1;e--}return Tm=n,Em=r,Dm=e,!0}return Bm(n,r,Dm+1)&&Bm(Tm,Em,Dm+1)&&Vm(n,r,Dm+1)?(Tm=n,Em=r,Dm++,!0):!1}function Um(){let e=[Math.floor(Tm),Dm,Math.floor(Em)],t=1/0;for(let n=0;n<16;n++)for(let r=0;r<32;r++)for(let i=0;i<32;i++){if(!Lm(r,n,i)||!Rm(r,n,i))continue;let a=(r+.5-Tm)**2+(i+.5-Em)**2+((n-Dm)*2)**2;a<t&&(t=a,e=[r,n,i])}return e}function Wm(){if(!jm){if(Bm(Tm,Em,Dm))for(;Dm>0&&!Vm(Tm,Em,Dm)&&Bm(Tm,Em,Dm-1);)Dm--;if(!Bm(Tm,Em,Dm)||!Vm(Tm,Em,Dm)){let e=Um();Tm=e[0]+.5,Dm=e[1],Em=e[2]+.5}}}function Gm(e,t){Nm={x:e,y:t}}function Km(){Nm&&(Nm=null,Jl.hero=jm?[yf.x,0,yf.z]:[Tm,Dm,Em],eu())}function qm(){let e=Jl.hero;Array.isArray(e)&&e.length===3&&e.every(e=>typeof e==`number`)&&(Tm=Number.isInteger(e[0])?e[0]+.5:e[0],Dm=Math.round(e[1]),Em=Number.isInteger(e[2])?e[2]+.5:e[2]),xu.add(Qp),Wm(),Om=Dm,Qp.position.set(Tm,Dm+.5*Yp,Em)}function Jm(e,t){let n=!1;if(Nm&&X.mode!==`walk`&&Km(),G.fp||(Zm=null,Qm=-.05),ih.ui(),jm){lh(e,t);return}if(Zm){let t=Zm.x-Tm,r=Zm.z-Em,i=Math.hypot(t,r);if(i<.25||$m>20||--Zm.left<0)Zm=null;else{let a=((Math.atan2(t,r)-km+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;km+=a*Math.min(1,e*4);let o=Math.min(i,qp*.8*e);t*=o/i,r*=o/i,n=Hm(t,r)||Hm(t,0)||Hm(0,r),$m=n?0:$m+1}Z.target.lerp(Pm.set(Tm-16,Dm,Em-16),Math.min(1,e*3))}if(eh.visible=!!Zm,Zm&&eh.position.set(Zm.x,Dm+.03,Zm.z),Nm&&!G.fp){let t=Vd(Nm.x,Nm.y,Dm);if(t){let r=t[0]-Tm,i=t[1]-Em,a=Math.hypot(r,i);if(a>.2){km=Math.atan2(r,i);let t=Math.min(a-.1,qp*e*Math.min(1,.35+a/2));r*=t/a,i*=t/a,n=Hm(r,i)||Hm(r,0)||Hm(0,i)}}Z.target.lerp(Pm.set(Tm-16,Dm,Em-16),Math.min(1,e*3))}Om+=(Dm-Om)*Math.min(1,e*14),Am+=((Dm===0?Of(Tm,Em):0)-Am)*Math.min(1,e*14),Qp.position.set(Tm,Om+Am+.5*Yp,Em),Qp.rotation.x=0,Qp.visible=!G.fp,Ym=n&&!lu?Math.sin(t*.011)*.03:0;let r=((km-Qp.rotation.y+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;Qp.rotation.y+=r*Math.min(1,e*12);let i=n&&!lu?Math.sin(t*.011)*.7:0;xm.rotation.x=i,Sm.rotation.x=-i,Cm.rotation.x=-i*.8,wm.rotation.x=i*.8}var Ym=0,Xm=()=>({x:Tm,y:Om+Am+Xp+Ym,z:Em,f:km,p:Qm}),Zm=null,Qm=-.05,$m=0,eh=new or(new Ss(.22,.22,.03,16),new On({color:16761390,transparent:!0,opacity:.75}));eh.visible=!1,xu.add(eh);function th(e,t){km-=e*.006,Qm=Math.max(-.7,Math.min(.5,Qm-t*.004))}function nh(e,t){let n=Vd(e,t,jm?hf:Dm);if(n&&Math.hypot(n[0]-Tm,n[1]-Em)<(jm?40:12))Zm={x:n[0],z:n[1],left:600};else{let t=fu.getBoundingClientRect(),n=km-((e-t.left)/t.width-.5)*1.1;Zm={x:Tm+Math.sin(n)*6,z:Em+Math.cos(n)*6,left:600}}$m=0}var rh=()=>[Tm,Dm,Em],ih={ui:()=>{},bumped:()=>{J(`أوصلي القارب إلى الرصيف لتنزلي.`,3500)}},ah=(e=yf)=>!jm&&Dm===0&&Ef(Tm,Em)&&Math.hypot(Tm-e.x,Em-e.z)<2.4;function oh(e){jm=!0,Nm=null,Zm=null,Y.v=0,Y.docking=!1,e||(K.tick(),J(`ضعي إصبعكِ على الماء ليبحر القارب نحوه.`,4e3))}function sh(e=yf){jm=!1,Nm=null,Zm=null,Y.docking=!0,K.tick(),Tm=e.x,Em=e.z,Dm=0,Om=0,Am=0,km=Math.PI,Jl.hero=[Tm,Dm,Em],eu()}var ch=()=>({x:Tm,y:Om+Am,z:Em,f:km,walking:!!Nm||!!Zm});function lh(e,t){let n=null,r=0;if(Nm&&!G.fp){let e=Vd(Nm.x,Nm.y,hf);e&&(n=e[0],r=e[1])}else Zm&&(n=Zm.x,r=Zm.z,(Math.hypot(n-Y.x,r-Y.z)<1.5||--Zm.left<0)&&(Zm=null));!Rp(e,n,r)&&n!=null&&!zp()&&t-Mm>12e3&&(Mm=t,ih.bumped()),Tm=Y.x+Math.sin(Y.a)*1.02,Em=Y.z+Math.cos(Y.a)*1.02,Dm=0,Om=0,Am=Y.y-.12,km=Y.a,Qp.position.set(Tm,Am+.5*Yp,Em),Qp.visible=!G.fp,Qp.rotation.y=Y.a,Qp.rotation.x=Y.mesh.rotation.x,Ym=0,xm.rotation.x=Sm.rotation.x=Cm.rotation.x=wm.rotation.x=0,eh.visible=!1,Z.target.lerp(Pm.set(Y.x-16,0,Y.z-16),Math.min(1,e*3))}var uh=()=>jm?400:28+Math.max(0,...Sf.map(e=>Math.max(Math.abs(e.x),Math.abs(e.z)))),dh=()=>jm,fh=()=>{let e=Qp.clone(!0);return e.rotation.set(0,0,0),e.visible=!0,e},ph=.5*Yp,X={sel:null,mode:`build`,selected:`rose`,color:15022139,room:{wall:`wallWhite`,storeys:1,demolish:!1},eraseFloors:!1,roof:{shape:`gable`,color:null}};function mh(e,t){if(e.ground)return null;let n=H[t],r=Sl(t)[1],i=e.normal,[a,o,s]=e.cell,c,l=(e,t)=>{let n=U.get(W(e,o,t));return vl(e,o,t)&&!!n&&ll(n.t)};c=i&&i[1]===0?i[2]===1?0:i[0]===1?2:i[2]===-1?4:6:l(a-1,s)||l(a+1,s)?0:2;let u=o%3,d=e=>{if(e<0)return!1;let t=U.get(W(a,e,s));return!!t&&(hl(t.t)||!!n.opening&&!!H[t.t].opening)};r===2?n.door||d(o-u)&&d(o-u+1)?o-=u:u===2&&--o:t!==`winRound`&&u!==1&&d(o-u+1)&&(o=o-u+1);let f=[];for(let e of Tl(a,o,s,t,c)){if(!vl(e[0],e[1],e[2]))return null;let t=W(e[0],e[1],e[2]);if(!U.has(t))continue;let n=El(t),r=H[U.get(n).t];if(r.cat!==`cube`&&r.cat!==`wall`&&!r.opening)return null;for(let e of Dl(n))f.includes(e)||f.push(e)}let p=e.v,m=H[p.t],h=p.c==null?hl(p.t)&&p.t!==`white`&&p.t!==`wallWhite`?m.color:void 0:p.c;return{keys:f,place:{x:a,y:o,z:s,t,r:c,c:h}}}function hh(e){let t=U.get(e),n=_l(e),r=Ol(Dl(e),{x:n[0],y:n[1],z:n[2],t:t.t,r:((t.r||0)+Cl(t.t))%8,c:t.c,o:t.o,s:t.s});r?Il(r)&&K.turn():(K.no(),J(`لا يوجد مكان كافٍ للتدوير هنا.`))}function gh(e,t,n,r,i,a){let o=Math.floor(e),s=Math.floor(n),c=e-o-.5,l=n-s-.5,u=(e,n)=>{if(!vl(e,t,n))return!0;let r=W(e,t,n),i=U.get(r);return!!i&&!a.includes(r)&&!H[i.t].flat},d=Tl(o,t,s,r,i),f=(e,t)=>d.some(n=>n[0]===e&&n[2]===t);for(let e of d)c>0&&!f(e[0]+1,e[2])&&u(e[0]+1,e[2])&&(c=0),c<0&&!f(e[0]-1,e[2])&&u(e[0]-1,e[2])&&(c=0),l>0&&!f(e[0],e[2]+1)&&u(e[0],e[2]+1)&&(l=0),l<0&&!f(e[0],e[2]-1)&&u(e[0],e[2]-1)&&(l=0);return{x:o,z:s,o:[Math.round(c*100)/100,Math.round(l*100)/100]}}function _h(e){return e.ground?0:ll(e.v.t)?e.normal&&e.normal[1]===1&&e.cell[1]+1<16?e.cell[1]+1:null:_l(e.k)[1]}function vh(e,t,n,r=0,i=0){let a=U.get(n);if(!a)return null;let o=H[a.t],s=_l(n),c=Dl(n),l=G.hidden.has(n);G.hidden.add(n);let u=zd(e,t);if(l||G.hidden.delete(n),!u)return null;if(o.opening&&!u.ground&&ll(u.v.t)){let e=mh(u,a.t);if(!e)return{cells:[u.cell],op:null,same:!1};let t=e.place,n=Tl(t.x,t.y,t.z,t.t,t.r),r=t.x===s[0]&&t.y===s[1]&&t.z===s[2]&&t.r===a.r,i=Ol([...new Set([...c,...e.keys])],t);if(i){let e=Hl(c)||{t:`wallWhite`,r:0,c:a.c};for(let t of i)!t.b&&c.includes(t.k)&&(t.b={...e})}return{cells:n,op:i,same:r}}let d=gl(a.t)&&!o.hang?_h(u):null,f=d==null?null:Vd(e,t,d);if(d!=null&&f){let e=f[0]+r,t=f[1]+i;if(e<0||e>=32||t<0||t>=32)return null;let n=gh(e,d,t,a.t,a.r,c),o=d>0?U.get(W(n.x,d-1,n.z)):void 0,s=Tl(n.x,d,n.z,a.t,a.r).filter(e=>vl(e[0],e[1],e[2])),l=d===0||o&&ll(o.t)?Ol(c,{x:n.x,y:d,z:n.z,t:a.t,r:a.r,c:a.c,o:n.o,s:a.s}):null;return{cells:s,op:l,same:!1,at:l?[n.x+.5+n.o[0],d,n.z+.5+n.o[1]]:[e,d,t]}}let p=Bd(u,a.t);if(!p||`err`in p)return{cells:[u.cell],op:null,same:!1};let[m,h,g]=p.cell,_=!0;if(o.hang){for(_=!1;h<15;h++){let e=U.get(W(m,h+1,g));if(e&&ll(e.t)){_=!0;break}}_||(h=p.cell[1])}let v=Tl(m,h,g,a.t,a.r).filter(e=>vl(e[0],e[1],e[2])),y=m===s[0]&&h===s[1]&&g===s[2];return{cells:v,op:_?Ol(c,{x:m,y:h,z:g,t:a.t,r:a.r,c:a.c,s:a.s}):null,same:y}}function yh(e,t){let n=U.get(t);if(n&&e&&e.at&&(G.drag={k:t,x:e.at[0],y:e.at[1],z:e.at[2]},yl.add(n.t),e.op)||!e||!e.cells.length){od.visible=!1;return}let r=[1e9,1e9,1e9],i=[-1e9,-1e9,-1e9];for(let t of e.cells)for(let e=0;e<3;e++)r[e]=Math.min(r[e],t[e]),i[e]=Math.max(i[e],t[e]+1);od.position.set((r[0]+i[0])/2,(r[1]+i[1])/2,(r[2]+i[2])/2),od.scale.set(i[0]-r[0],i[1]-r[1],i[2]-r[2]),od.material.color.set(e.op?7331978:16731501),od.visible=!0}function bh(e,t,n,r,i=0,a=0){if(od.visible=!1,od.scale.set(1,1,1),G.drag){let e=U.get(G.drag.k);e&&yl.add(e.t),G.drag=null}if(!r)return;let o=vh(t,n,e,i,a),s=U.get(e);o&&s&&!o.same&&(o.op?Il(o.op)&&K.place(s.t):(K.no(),J(`لا يوجد مكان كافٍ هنا. جرّبي مكانًا آخر.`,3e3)))}var xh=e=>Math.round(Math.max(dl,Math.min(fl,e))*100)/100,Sh=(e,t,n)=>xh(e*Math.exp((Math.abs(n)>=Math.abs(t)?-n:t)*.007));function Ch(e,t){G.sizing={k:e,s:t};let n=U.get(e);n&&yl.add(n.t)}function wh(e,t){let n=U.get(e);if(G.sizing=null,n&&yl.add(n.t),!n||t==null||t===(n.s||1))return;let r=_l(e),i=Ol(Dl(e),{x:r[0],y:r[1],z:r[2],t:n.t,r:n.r,c:n.c,o:n.o,s:t});i&&Il(i)&&K.turn()}function Th(e,t){let n=zd(e,t);if(!n)return;if(X.mode===`size`){if(n.ground){X.sel=null;return}if(!pl(n.v.t)){K.no(),J(`المكعبات والنوافذ والأبواب والأرضيات والأسقف لا يتغيّر حجمها.`,3500);return}X.sel=n.k,K.tick(),J(`اخترتِ هذه القطعة. اسحبي إصبعكِ الآن في أي مكان: للأعلى تكبر، وللأسفل تصغر.`,5e3);return}if(X.mode===`room`&&X.room.demolish){let e=n.ground?null:Ul(n.k);if(!e){K.no(),J(`اضغطي على جدار الغرفة التي تريدين هدمها.`,3e3);return}Il(e)&&(K.remove(),J(`هدمتِ الغرفة. زر «تراجع» يعيدها كما كانت.`,4e3));return}if(X.mode===`walk`||X.mode===`room`||X.mode===`move`)return;if(X.mode===`roof`){let e=n.ground?null:Vl(n.cell[0],n.cell[1],n.cell[2],X.roof.shape,X.roof.color==null?void 0:X.roof.color);if(!e){K.no(),J(n.ground?`اضغطي على جدار البيت لأضع له سقفًا.`:X.roof.shape===`none`?`لا يوجد سقف هنا.`:`لا يوجد مكان لسقف فوق هذا الجدار.`);return}Il(e)&&(X.roof.shape===`none`?K.remove():K.place(`roof`));return}if(X.mode===`erase`){if(n.ground)return;let e=H[n.v.t];if(X.eraseFloors){if(!e.flat){K.no(),J(`ممحاة الأرضيات تزيل الأرضيات والممرات فقط.`,3e3);return}Il(Ol([n.k],null))&&K.remove();return}if(ml(n.v.t)){K.no(),J(e.flat?`الأرضيات لا تُمحى هنا. لإزالتها اختاري «الأرضيات» من الشريط السفلي.`:e.roof?`لإزالة السقف اختاري أداة السقف ثم «بلا سقف».`:`الجدران لا تُمحى. لهدم غرفة اختاري أداة الغرفة ثم «هدم».`,4500);return}let t=Dl(n.k),r=t.slice();for(let e of r.slice()){let t=_l(e);if(t[1]+1>=16)continue;let n=W(t[0],t[1]+1,t[2]),i=U.get(n);if(i&&!ll(i.t))for(let e of Dl(El(n)))r.includes(e)||r.push(e)}let i=Ol(r,null);if(e.opening){let e=Hl(t);if(e)for(let n of i)t.includes(n.k)&&(n.b={...e})}Il(i)&&K.remove();return}if(X.mode===`paint`){if(n.ground)return;let e=X.color==null?void 0:X.color;if(n.v.c===e)return;let t=_l(n.k);Il(Ol(Dl(n.k),{x:t[0],y:t[1],z:t[2],t:n.v.t,r:n.v.r,c:e,o:n.v.o,s:n.v.s}))&&K.turn();return}if(X.mode===`turn`){n.ground||hh(n.k);return}let r=X.selected;if(r===`skylight`&&!n.ground&&n.v.t===`roof`){let e=_l(n.k);Il(Ol(Dl(n.k),{x:e[0],y:e[1],z:e[2],t:r,r:n.v.r,c:n.v.c}))&&K.place(r);return}if(H[r].hang){let e=!n.ground&&ll(n.v.t)?n.normal:null,t=n.cell[0]+(e?e[0]:0),i=n.cell[2]+(e?e[2]:0),a=n.cell[1]+(e?e[1]:0),o=!1;for(;a>=0&&a<15&&vl(t,a,i);a++){let e=U.get(W(t,a+1,i));if(e&&ll(e.t)){o=!0;break}}let s=o&&!U.has(W(t,a,i))?Ol([],{x:t,y:a,z:i,t:r,r:0}):null;if(!s){K.no(),J(`المصباح السقفي يحتاج سقفًا فوقه.`);return}Il(s)&&K.place(r);return}if(H[r].opening&&!n.ground&&ll(n.v.t)){let e=mh(n,r),t=e&&Ol(e.keys,e.place);if(!t){K.no(),J(`لا يتسع هذا هنا. جرّبي جدارًا أوسع.`);return}Il(t)&&K.place(r);return}let i=Bd(n,r);if(!i)return;if(`err`in i){K.no(),J(i.err===`high`?`وصلتِ إلى أعلى ارتفاع. ابني بجانبه.`:i.err===`edge`?`هنا نهاية الأرض. جرّبي مكانًا داخلها.`:`الزهور والزينة تحتاج أرضًا أو مكعبًا تحتها.`);return}let a=W(i.cell[0],i.cell[1],i.cell[2]),o=U.get(a)||null;if(i.act===`turn`&&o){hh(a);return}if(o&&ml(o.t)&&!H[o.t].flat){K.no(),J(`هذا جزء من البيت. ضعي القطعة في مكان آخر.`,3e3);return}let s=!n.ground&&n.v.t===r?n.v.r:0;Cl(r)===2&&(s&=6);let c=o?Dl(a):[];for(let e of H[r].clears||[]){let t=wl(i.cell[0],i.cell[1],i.cell[2],e,s),n=W(t[0],t[1],t[2]);vl(t[0],t[1],t[2])&&U.get(n)?.t===`floorSlab`&&!c.includes(n)&&c.push(n)}let l;if(gl(r)&&!o&&_h(n)===i.cell[1]){let n=Vd(e,t,i.cell[1]);n&&Math.floor(n[0])===i.cell[0]&&Math.floor(n[1])===i.cell[2]&&(l=gh(n[0],i.cell[1],n[1],r,s,[]).o)}let u=Ol(c,{x:i.cell[0],y:i.cell[1],z:i.cell[2],t:r,r:s,o:l});u?Il(u)&&(r===`fountain`||r===`water`?K.splash():K.place(r)):(K.no(),J(`لا يوجد مكان كافٍ هنا. جرّبي مكانًا أوسع.`))}var Z={theta:-.5,phi:.9,dist:34,target:new N(-1.5,0,3.5)};function Eh(e){G.fp=e,hu.near=e?.08:.2,document.body.classList.toggle(`fp`,e),bd()}function Dh(){if(X.mode!==`size`&&(X.sel=null),ad(X.sel)||(X.sel=null),G.fp){let e=Xm(),t=e.x-16,n=e.z-16,r=Math.cos(e.p);hu.position.set(t,e.y,n),hu.lookAt(t+Math.sin(e.f)*r,e.y+Math.sin(e.p),n+Math.cos(e.f)*r);return}Z.phi=Math.min(1.42,Math.max(.04,Z.phi)),Z.dist=Math.min(72+1.6*Cf()/Math.min(1,hu.aspect),Math.max(2.6,Z.dist));{let e=uh();Z.target.x=Math.min(e,Math.max(-e,Z.target.x)),Z.target.z=Math.min(e,Math.max(-e,Z.target.z))}let e=Math.sin(Z.phi),t=Z.target.y+Math.max(0,1-Z.dist/14)*1.2;hu.position.set(Z.target.x+Z.dist*e*Math.sin(Z.theta),t+Z.dist*Math.cos(Z.phi),Z.target.z+Z.dist*e*Math.cos(Z.theta)),_u(Z.dist),hu.lookAt(Z.target.x,t,Z.target.z)}function Oh(e,t){let n=Z.dist*.0016,r=Math.cos(Z.theta),i=Math.sin(Z.theta);Z.target.x+=(-e*r-t*i)*n,Z.target.z+=(e*i-t*r)*n}var kh=new Map,Q=null;function Ah(e,t){let n=zd(e,t);if(od.visible=!1,od.scale.set(1,1,1),!n||X.mode===`walk`||X.mode===`room`&&!X.room.demolish)return;let r=null;if(X.mode===`erase`||X.mode===`room`)!n.ground&&(X.mode===`room`||(X.eraseFloors?H[n.v.t].flat:!ml(n.v.t)))&&(r=n.cell),od.material.color.set(16731501);else if(X.mode===`paint`||X.mode===`turn`||X.mode===`move`||X.mode===`size`||X.mode===`roof`)n.ground||(r=n.cell),od.material.color.set(16777215);else if(H[X.selected].opening&&!n.ground&&ll(n.v.t))r=n.cell,od.material.color.set(16777215);else{let e=Bd(n,X.selected);e&&`cell`in e&&(r=e.cell),od.material.color.set(16777215)}r&&(od.position.set(r[0]+.5,r[1]+.5,r[2]+.5),od.visible=!0)}function jh(e,t,n){let r=Vd(e,t,0);if(!r)return null;let i=Math.floor(r[0]),a=Math.floor(r[1]);return n&&(i=Math.min(31,Math.max(0,i)),a=Math.min(31,Math.max(0,a))),i>=0&&i<32&&a>=0&&a<32?[i,a]:null}var Mh=e=>({x0:Math.min(e.x0,e.x1),z0:Math.min(e.z0,e.z1),x1:Math.max(e.x0,e.x1),z1:Math.max(e.z0,e.z1),h:3*X.room.storeys});function Nh(e){let t=Mh(e);if(t.x1-t.x0<1||t.z1-t.z0<1){J(`اسحبي إصبعكِ أبعد قليلًا لترسمي غرفة.`,3e3);return}let n=Bl(t.x0,t.z0,t.x1,t.z1,t.h,X.room.wall,`plank`);n.length&&Il(n)&&(K.place(X.room.wall),J(`غرفة جديدة!`,2500))}function Ph(){fu.addEventListener(`pointerdown`,e=>{try{fu.setPointerCapture(e.pointerId)}catch{}if(kh.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:performance.now()}),kh.size===1){if(X.mode===`walk`&&e.button!==2&&!e.shiftKey)G.fp?Q={type:`look`,moved:!1}:(Q={type:`walk`},Gm(e.clientX,e.clientY));else if(X.mode===`room`&&!X.room.demolish&&e.button!==2&&!e.shiftKey){let t=jh(e.clientX,e.clientY,!1);t?(Q={type:`room`,x0:t[0],z0:t[1],x1:t[0],z1:t[1]},Sd(Mh(Q))):Q={type:`done`}}else if(X.mode===`move`&&e.button!==2&&!e.shiftKey){let t=zd(e.clientX,e.clientY);if(t&&!t.ground&&!ml(t.v.t)){let n=_l(t.k),r=t.v.o,i=gl(t.v.t)?Vd(e.clientX,e.clientY,n[1]):null;Q={type:`move`,k:t.k,moved:!1,gx:i?n[0]+.5+(r?r[0]:0)-i[0]:0,gz:i?n[2]+.5+(r?r[1]:0)-i[1]:0}}else Q={type:`tap`,moved:!1,pan:!1}}else if(X.mode===`size`&&e.button!==2&&!e.shiftKey){let e=X.sel==null?void 0:U.get(X.sel);if(e&&X.sel!=null){let t=e.s||1;Q={type:`size`,k:X.sel,s0:t,s:t,moved:!1}}else Q={type:`tap`,moved:!1,pan:!1}}else Q={type:`tap`,moved:!1,pan:e.button===2||e.shiftKey}}else if(kh.size===2){let e=[...kh.values()];Q&&Q.type===`move`&&bh(Q.k,0,0,!1);let t=null;X.mode===`size`&&X.sel!=null&&U.get(X.sel)&&(t=X.sel);let n=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)||1;if(t!=null){let e=U.get(t).s||1;G.sizing=null,Q={type:`size2`,k:t,s0:e,s:e,d0:n}}else Q={type:`pinch`,d0:n,dist0:Z.dist,mx:(e[0].x+e[1].x)/2,my:(e[0].y+e[1].y)/2,a:Math.atan2(e[1].y-e[0].y,e[1].x-e[0].x)};Km(),Sd(null)}od.visible=!1}),fu.addEventListener(`pointermove`,e=>{let t=kh.get(e.pointerId);if(!t){e.pointerType===`mouse`&&Ah(e.clientX,e.clientY);return}let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,Q){if(Q.type===`walk`)kh.size===1&&Gm(t.x,t.y);else if(Q.type===`look`)kh.size===1&&(!Q.moved&&Math.hypot(t.x-t.sx,t.y-t.sy)>9&&(Q.moved=!0),Q.moved&&th(n,r));else if(Q.type===`size`){if(kh.size!==1)return;!Q.moved&&Math.hypot(t.x-t.sx,t.y-t.sy)>9&&(Q.moved=!0),Q.moved&&(Q.s=Sh(Q.s0,t.x-t.sx,t.y-t.sy),Ch(Q.k,Q.s))}else if(Q.type===`size2`){if(kh.size===2){let e=[...kh.values()];Q.s=xh(Q.s0*(Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)||1)/Q.d0),Ch(Q.k,Q.s)}}else if(Q.type===`move`){if(kh.size!==1)return;!Q.moved&&Math.hypot(t.x-t.sx,t.y-t.sy)>9&&(Q.moved=!0),Q.moved&&yh(vh(t.x,t.y,Q.k,Q.gx,Q.gz),Q.k)}else if(Q.type===`room`){let e=kh.size===1?jh(t.x,t.y,!0):null;e&&(Q.x1=e[0],Q.z1=e[1],Sd(Mh(Q)))}else if(Q.type===`tap`&&kh.size===1)!Q.moved&&Math.hypot(t.x-t.sx,t.y-t.sy)>9&&(Q.moved=!0),Q.moved&&(Q.pan?Oh(n,r):(Z.theta-=n*.0065,Z.phi-=r*.0055));else if(Q.type===`pinch`&&kh.size===2){let e=[...kh.values()],t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)||1,n=(e[0].x+e[1].x)/2,r=(e[0].y+e[1].y)/2;Z.dist=Q.dist0*Q.d0/t,Oh(n-Q.mx,r-Q.my),Q.mx=n,Q.my=r;let i=Math.atan2(e[1].y-e[0].y,e[1].x-e[0].x);Z.theta+=(i-Q.a+Math.PI*3)%(Math.PI*2)-Math.PI,Q.a=i}}});function e(e){let t=kh.get(e.pointerId);if(!t)return;Q&&Q.type===`walk`&&Km(),Q&&Q.type===`look`&&!Q.moved&&e.type===`pointerup`&&kh.size===1&&performance.now()-t.t<700&&nh(e.clientX,e.clientY),Q&&Q.type===`room`&&(e.type===`pointerup`&&Nh(Q),Sd(null)),Q&&Q.type===`size`&&wh(Q.k,Q.moved&&e.type===`pointerup`&&kh.size===1?Q.s:null),Q&&Q.type===`size2`&&wh(Q.k,e.type===`pointerup`?Q.s:null),Q&&Q.type===`move`&&bh(Q.k,e.clientX,e.clientY,Q.moved&&e.type===`pointerup`&&kh.size===1,Q.gx,Q.gz);let n=Q&&(Q.type===`tap`||Q.type===`size`)&&!Q.moved&&kh.size===1&&performance.now()-t.t<700&&e.type===`pointerup`;kh.delete(e.pointerId),kh.size===0?Q=null:Q&&={type:`done`},n&&e.button!==2&&Th(e.clientX,e.clientY)}fu.addEventListener(`pointerup`,e),fu.addEventListener(`pointercancel`,e),fu.addEventListener(`pointerleave`,()=>{od.visible=!1}),fu.addEventListener(`wheel`,e=>{e.preventDefault(),Z.dist*=Math.exp(e.deltaY*.0012)},{passive:!1}),fu.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`z`?(e.preventDefault(),e.shiftKey?pf():ff()):(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`y`&&(e.preventDefault(),pf())})}var Fh=3,Ih=``;function Lh(){Ih=``}function Rh(e,t,n,r,i){let a=Math.floor(e),o=Math.floor(n),s=Math.round(r/(Math.PI/8)),c=a+`,`+t+`,`+o+`,`+s+`,`+i;if(c===Ih)return;Ih=c;let l=new Set,u=[],d=t-t%Fh,f=(e,t)=>!!e&&(t>=d+Fh||t===d+Fh-1&&e.t===`floorSlab`);if(i!==`roof`&&i!==`fp`){let i=-1;for(let e=t+1;e<16&&i<0;e++)f(U.get(W(a,e,o)),e)&&(i=W(a,e,o));if(i>=0){let s=new Set([i]),c=[i];for(;c.length&&s.size<4e3;){let e=c.pop(),t=_l(e);l.add(El(e));for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let i=t[0]+e,a=t[1]+n,o=t[2]+r;if(!vl(i,a,o))continue;let l=W(i,a,o);!s.has(l)&&f(U.get(l),a)&&(s.add(l),c.push(l))}}let p=new Set([W(a,t,o)]),m=[[a,o]],h=(e,n)=>{let r=U.get(W(e,t,n));return vl(e,t,n)&&!(r&&ll(r.t))};for(let e=0;e<m.length&&p.size<=400;e++){let[n,r]=m[e];for(let[e,i]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=W(n+e,t,r+i);!p.has(a)&&h(n+e,r+i)&&(p.add(a),m.push([n+e,r+i]))}}if(p.size<=400){let i=Math.sin(r),a=Math.cos(r),o=new Set;for(let[r,s]of m)for(let c=-1;c<=1;c++)for(let f=-1;f<=1;f++){let p=r+c,m=s+f,h=p+1e3*m;if(o.has(h)||!vl(p,t,m))continue;let g=U.get(W(p,t,m));if(g&&ll(g.t)&&(o.add(h),!((p+.5-e)*i+(m+.5-n)*a<.3)))for(let e=d;e<16;e++){let t=W(p,e,m),n=U.get(t);n&&ll(n.t)&&!H[n.t].roof&&((!l.has(El(t))||e<d+Fh)&&u.push(t),l.add(El(t)))}}}}}let p=e=>{let t=U.get(e);t&&yl.add(t.t)};l.forEach(e=>{G.hidden.has(e)||p(e)}),G.hidden.forEach(e=>{l.has(e)||p(e)}),G.hidden=l,Nd(u)}var zh=[16740261,5220576,16761390,5748826,10185727,16747069,2868404,14829439],Bh={BASE_URL:`./`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,VITE_ARCH_SERVER:`https://tama-archipelago.aljasirafamily-game.workers.dev`},Vh=/^(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+)$/.test(location.hostname),Hh=Bh.VITE_ARCH_SERVER||(Vh?`http://${location.hostname}:8787`:``),Uh=Gl(`makabi-family-v1`),Wh=null;try{Wh=JSON.parse(localStorage.getItem(Uh)||`null`)}catch{Wh=null}var $={status:Wh?`pending`:`none`,connected:!1,admin:!1,code:``,me:Wh?.id||``,name:Wh?.name||``,color:Wh?.color??0,members:[],pending:[],visits:[],muted:[],mutedBy:[]},Gh={state:()=>{},snap:(e,t)=>{},gone:e=>{},live:e=>{},visit:e=>{},voice:e=>{},connected:()=>{},build:e=>{}};async function Kh(e,t){try{return await(await fetch(Hh+e,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(t)})).json()}catch{return{err:`net`}}}function qh(e,t,n,r,i){Wh={code:e,id:t,token:n,name:r,color:i};try{localStorage.setItem(Uh,JSON.stringify(Wh))}catch{}$.me=t,$.name=r,$.color=i}async function Jh(e,t,n){let r=await Kh(`/api/create`,{name:e,color:t,key:n});return r.err?r.err:(qh(r.code,r.id,r.token,e,t),$.status=`member`,rg(),``)}async function Yh(e,t,n){let r=await Kh(`/api/join`,{code:e,name:t,color:n});return r.err?r.err:(qh(e.toUpperCase().replace(/[^A-Z0-9]/g,``),r.id,r.token,t,n),$.status=`pending`,rg(),``)}function Xh(){og({t:$.admin?`dissolve`:`leave`}),$h(`left`)}var Zh=e=>og({t:`approve`,id:e}),Qh=e=>og({t:`remove`,id:e});function $h(e){Wh=null;try{localStorage.removeItem(Uh)}catch{}$.status=`none`,$.admin=!1,$.code=``,$.members=[],$.pending=[],$.me=``,$.visits=[],$.muted=[],$.mutedBy=[];let t=eg;if(eg=null,t){t.onclose=null;try{t.close()}catch{}}$.connected=!1,Gh.gone(e),Gh.state()}var eg=null,tg=2e3,ng=0;function rg(){if(!Hh||!Wh||eg)return;clearTimeout(ng);let e=Wh,t=new WebSocket(Hh.replace(/^http/,`ws`)+`/api/ws?code=`+e.code+`&token=`+e.token);eg=t,t.onopen=()=>{$.connected=!0,tg=2e3,Gh.connected()},t.onmessage=e=>{let t;try{t=JSON.parse(e.data)}catch{return}if(t.t===`state`){let e=$.status;$.status=t.status,$.admin=!!t.admin,$.code=t.code||``,$.members=t.members||[],$.pending=t.pending||[],$.visits=t.visits||[],$.muted=t.muted||[],$.mutedBy=t.mutedBy||[],Gh.state(),$.status!==`member`||e===`member`&&sg||(sg=!0,$l())}else if(t.t===`snap`)try{Gh.snap(t.id,JSON.parse(t.d))}catch{}else t.t===`pos`||t.t===`horn`?Gh.live(t):t.t===`rtc`||t.t===`talk`||t.t===`ice`?Gh.voice(t):t.t===`edit`||t.t===`cells`?Gh.build(t):[`knock`,`unknock`,`knockOk`,`knockNo`,`welcome`,`notNow`,`invited`,`bye`,`visitEnd`].includes(t.t)?Gh.visit(t):t.t===`gone`&&$h(t.why)},t.onclose=()=>{eg===t&&(eg=null,$.connected=!1,sg=!1,$.members=$.members.map(e=>({...e,online:e.id!==$.me&&e.online})),Gh.state(),ng=window.setTimeout(rg,tg),tg=Math.min(3e4,tg*1.6))}}var ig=e=>ag(e);function ag(e){$.status===`member`&&og(e)}function og(e){eg&&eg.readyState===WebSocket.OPEN&&eg.send(JSON.stringify(e))}window.addEventListener(`online`,()=>{tg=2e3,eg||rg()}),document.addEventListener(`visibilitychange`,()=>{!document.hidden&&!eg&&(tg=2e3,rg())});var sg=!1,cg=null,lg=0;function ug(e){$.status===`member`&&(cg=e,lg||=window.setTimeout(()=>{lg=0,cg&&og({t:`snap`,d:JSON.stringify(cg)}),cg=null},2500))}var dg=96,fg=[[0,0],[dg,0],[0,dg],[dg,dg]],pg=new Map,mg=new Map;function hg(){let e=document.createElement(`canvas`);e.width=512,e.height=128;let t=new xs(e);t.colorSpace=E;let n=new es(new Bo({map:t,depthTest:!1,transparent:!0,toneMapped:!1,fog:!1}));return n.scale.set(6.4,1.6,1),n.position.set(14.4,5.8,33.2),n.renderOrder=5,n.userData.cv=e,n}function gg(e,t,n,r){let i=e.userData.cv.getContext(`2d`);i.clearRect(0,0,512,128),i.font=`800 62px "Baloo Bhaijaan 2", system-ui, sans-serif`;let a=Math.min(500,i.measureText(t).width+110);i.fillStyle=r?`rgba(255,255,255,.7)`:`#fff`,i.beginPath(),i.roundRect(256-a/2,14,a,100,50),i.fill(),i.fillStyle=`#`+n.toString(16).padStart(6,`0`),i.beginPath(),i.arc(256+a/2-44,64,20,0,Math.PI*2),i.fill(),i.fillStyle=r?`#8a80a8`:`#2b2140`,i.textAlign=`center`,i.textBaseline=`middle`,i.direction=`rtl`,i.fillText(t,238,68,a-100),e.material.map.needsUpdate=!0}var _g=hg();_g.visible=!1,Ep.group.add(_g);var vg={id:``},yg=()=>vg.id||$.me,bg=e=>$.members.find(t=>t.id===e)?.slot??0,xg={hostChanged:e=>{}};function Sg(e){e?mg.set($.me,e):mg.delete($.me);let t=pg.get($.me);t&&Dg(t)}var Cg=e=>mg.get(e),wg=-1;function Tg(){let e=$.status===`member`,t=bg(yg()),n=e?$.members.filter(e=>e.id!==yg()&&e.slot!=null&&fg[e.slot]):[];for(let[e,t]of pg)n.some(t=>t.id===e)||(Og(t),pg.delete(e),e!==$.me&&e!==vg.id&&mg.delete(e));for(let e of n){let n=pg.get(e.id);if(!n){let t=new Do;t.add(...Cu()),n={id:e.id,group:t,scenery:np(t,zh[e.color]),pieces:null,label:hg(),text:``,timer:0},t.add(n.label),xu.add(t),pg.set(e.id,n),mg.has(e.id)&&Dg(n)}n.group.position.set(fg[e.slot][0]-fg[t][0],0,fg[e.slot][1]-fg[t][1]),rp(n.scenery,zh[e.color]??zh[0]),ip(n.scenery,e.online),n.scenery.sign.visible=!!e.closed,e.id===$.me&&(n.scenery.boat.visible=!1);let r=e.name+`|`+e.color+`|`+e.online;n.text!==r&&(n.text=r,gg(n.label,e.name,zh[e.color]??zh[0],!e.online))}let r=vg.id?$.members.find(e=>e.id===vg.id):void 0,i=r?r.color:$.color,a=r?r.name:$.name;rp(Ep,zh[i]??zh[0]),_g.visible=e,e&&gg(_g,a,zh[i]??zh[0],!1),Ep.sign.visible=!!$.members.find(e=>e.id===yg())?.closed,r&&wg===-1&&(Dp.visible=!0),r&&wg!==r.color&&(wg=r.color,Dp.geometry.dispose(),Dp.geometry=xp(zh[r.color]??zh[0])),r||(wg=-1,Dp.visible=!1),Op([{x:0,z:0},...[...pg.values()].map(e=>({x:e.group.position.x,z:e.group.position.z}))]),op([Ep,...[...pg.values()].map(e=>e.scenery)])}function Eg(e,t){if(!t||!Array.isArray(t.voxels)||e===$.me)return;if(mg.set(e,t),e===vg.id){xg.hostChanged(t);return}let n=pg.get(e);n&&(clearTimeout(n.timer),n.timer=window.setTimeout(()=>Dg(n),300))}function Dg(e){let t=mg.get(e.id);if(t&&pg.has(e.id)){e.pieces&&=(e.group.remove(e.pieces),kg(e.pieces),null);try{e.pieces=Pd(t.voxels,Array.isArray(t.floors)?t.floors:[]),e.group.add(e.pieces)}catch{}}}function Og(e){clearTimeout(e.timer),xu.remove(e.group),kg(e.group)}function kg(e){e.traverse(e=>{let t=e;if(t.isMesh&&!t.geometry.userData.shared&&t.geometry.dispose(),e.isSprite){let t=e;t.material.map?.dispose(),t.material.dispose()}})}function Ag(e){let t=bg(yg()),n=$.members.find(t=>t.id===e);return!n||n.slot==null||!fg[n.slot]?null:[fg[n.slot][0]-fg[t][0],fg[n.slot][1]-fg[t][1]]}var jg=()=>{let e=fg[bg(yg())]||fg[0];return[e[0],e[1]]};function Mg(e,t){if(e===vg.id&&vg.id){Dp.visible=t;return}let n=pg.get(e);n&&(n.scenery.boat.visible=t&&e!==$.me)}var Ng=Gl(`makabi-voice-v1`),Pg={allowed:!0,listen:!0,muted:[]};try{Object.assign(Pg,JSON.parse(localStorage.getItem(Ng)||`{}`))}catch{}var Fg=()=>{try{localStorage.setItem(Ng,JSON.stringify(Pg))}catch{}},Ig=e=>document.getElementById(e),Lg=[{urls:`stun:stun.cloudflare.com:3478`}],Rg=!1,zg=new Map,Bg=(e,t)=>ag({t:`rtc`,to:e,d:t});function Vg(e,t){let n=new RTCPeerConnection({iceServers:Lg}),r=document.createElement(`audio`);r.autoplay=!0,r.playsInline=!0,r.hidden=!0,document.body.appendChild(r);let i={id:e,pc:n,audio:r,sender:null,starter:t,tries:0,timer:0};return n.onicecandidate=t=>{t.candidate&&Bg(e,{candidate:t.candidate.toJSON()})},n.ontrack=e=>{r.srcObject=e.streams[0]||new MediaStream([e.track]),$g(),Qg(r)},n.onconnectionstatechange=()=>{let t=n.connectionState;t===`connected`&&(i.tries=0),(t===`failed`||t===`disconnected`)&&i.starter&&(clearTimeout(i.timer),i.timer=window.setTimeout(()=>{zg.get(e)===i&&i.pc.connectionState!==`connected`&&Ug(e)},t===`failed`?1e3:5e3))},t&&(i.sender=n.addTransceiver(`audio`,{direction:`sendrecv`}).sender,n.onnegotiationneeded=async()=>{try{await n.setLocalDescription(),Bg(e,{description:n.localDescription})}catch{}}),r_&&i.sender&&i.sender.replaceTrack(r_).catch(()=>{}),zg.set(e,i),i}function Hg(e){let t=zg.get(e);t&&(clearTimeout(t.timer),t.pc.onconnectionstatechange=null,t.pc.close(),t.audio.srcObject=null,t.audio.remove(),zg.delete(e))}function Ug(e){let t=zg.get(e),n=t?t.tries+1:0;if(Hg(e),Bg(e,{reset:!0}),n>6)return;let r=Vg(e,!0);r.tries=n}async function Wg(e,t){if(!t||!Kg().includes(e))return;if(t.reset){Gg(e)||Hg(e);return}let n=zg.get(e);try{if(t.description){if(t.description.type===`offer`){(!n||n.starter||n.pc.signalingState===`closed`)&&(n&&Hg(e),n=Vg(e,!1)),await n.pc.setRemoteDescription(t.description);let r=n.pc.getTransceivers()[0];r&&!n.sender&&(r.direction=`sendrecv`,n.sender=r.sender,r_&&await n.sender.replaceTrack(r_)),await n.pc.setLocalDescription(),Bg(e,{description:n.pc.localDescription})}else n&&n.starter&&n.pc.signalingState===`have-local-offer`&&await n.pc.setRemoteDescription(t.description)}else t.candidate&&n&&await n.pc.addIceCandidate(t.candidate)}catch{n&&n.starter&&Ug(e)}}var Gg=e=>$.me<e;function Kg(){return!Pg.allowed||$.status!==`member`||!$.connected?[]:$.members.filter(e=>e.id!==$.me&&e.online&&e.voice).map(e=>e.id)}function qg(){let e=Kg();for(let t of[...zg.keys()])e.includes(t)||Hg(t);if(Rg)for(let t of e)!zg.has(t)&&Gg(t)&&Vg(t,!0);Yg(),h_(),$g()}var Jg=``;function Yg(){if($.status!==`member`||!$.connected){Jg=``;return}let e=Pg.allowed,t=Pg.allowed&&Pg.listen&&!document.hidden,n=e+`,`+t;n!==Jg&&(Jg=n,ag({t:`voice`,on:e,listen:t}))}function Xg(){Jg=``,Rg=!1,ag({t:`ice`}),window.setTimeout(()=>{Rg||(Rg=!0,qg())},2500),Yg()}var Zg=new Set;function Qg(e){e.play().then(()=>Zg.delete(e),()=>Zg.add(e))}document.addEventListener(`pointerdown`,()=>{Zg.size&&[...Zg].forEach(Qg)},!0);function $g(){for(let e of zg.values())e.audio.muted=!Pg.allowed||!Pg.listen||document.hidden||Pg.muted.includes(e.id);let e=Ig(`speakerBtn`);e.classList.toggle(`off`,!Pg.listen),e.setAttribute(`aria-pressed`,String(Pg.listen))}function e_(){Pg.listen=!Pg.listen,Fg(),$g(),Yg(),J(Pg.listen?`تسمعين صديقاتكِ الآن.`:`أطفأتِ السمّاعة. صديقاتكِ يعرفن أنكِ لا تسمعين.`,3500)}var t_=new Set;function n_(){let e=Ig(`talkers`),t=[...t_].filter(e=>$.members.some(t=>t.id===e));e.hidden=!t.length||!Pg.allowed,e.innerHTML=``;for(let n of t){let t=$.members.find(e=>e.id===n),r=Pg.muted.includes(n),i=document.createElement(`div`);i.className=`talker`+(r?` quiet`:``);let a=document.createElement(`span`);a.className=`wave`,a.style.background=`#`+(zh[t.color]??zh[0]).toString(16).padStart(6,`0`);let o=document.createElement(`span`);o.textContent=t.name+(r?` (مكتومة)`:` تتكلم`);let s=document.createElement(`button`);s.className=`mini`,s.textContent=r?`أسمعيها`:`اكتميها`,s.onclick=()=>{Pg.muted=r?Pg.muted.filter(e=>e!==n):[...Pg.muted,n],Fg(),$g(),n_()},i.append(a,o,s),e.appendChild(i)}ru.duck=t.some(e=>!Pg.muted.includes(e))&&Pg.listen}var r_=null,i_=!1,a_=!1,o_=!1,s_=0,c_=0,l_=/(^|[?&])fakemic=1/.test(location.search)&&(Wl!==``||location.hostname===`localhost`);async function u_(){if(l_){let e=new AudioContext,t=e.createOscillator(),n=e.createGain(),r=e.createMediaStreamDestination();return t.frequency.value=440,n.gain.value=.2,t.connect(n),n.connect(r),t.start(),r.stream.getAudioTracks()[0]}return(await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})).getAudioTracks()[0]}async function d_(){if(r_||o_||!Pg.allowed)return;let e=$.members.filter(e=>e.id!==$.me&&e.online&&e.voice);if(!e.length){J(`لا أحد من صديقاتكِ هنا الآن ليسمعكِ.`,3500);return}o_=!0,Ig(`micBtn`).classList.add(`opening`);try{r_=await u_()}catch{o_=!1,Ig(`micBtn`).classList.remove(`opening`),J(`الميكروفون غير مسموح. اطلبي من أهلكِ السماح له في إعدادات المتصفح.`,5e3);return}if(o_=!1,Ig(`micBtn`).classList.remove(`opening`),!i_&&!a_){f_();return}for(let e of zg.values())e.sender?.replaceTrack(r_).catch(()=>{});ag({t:`talk`,on:!0}),Ig(`micBtn`).classList.add(`on`),s_=performance.now(),p_(r_);let t=e.filter(e=>!e.listen).map(e=>e.name);t.length&&J(`لا تسمعكِ الآن: `+t.join(`، `)+`.`,3500)}function f_(){if(a_=!1,i_=!1,Ig(`micBtn`).classList.remove(`on`,`locked`),clearInterval(c_),r_){for(let e of zg.values())e.sender?.replaceTrack(null).catch(()=>{});r_.stop(),r_=null,ag({t:`talk`,on:!1})}}function p_(e){clearInterval(c_);try{let t=new AudioContext,n=t.createAnalyser(),r=new Float32Array(512);t.createMediaStreamSource(new MediaStream([e])).connect(n),c_=window.setInterval(()=>{if(r_!==e){clearInterval(c_),t.close();return}n.getFloatTimeDomainData(r);let i=0;for(let e of r)i+=e*e;Math.sqrt(i/r.length)>.02&&(s_=performance.now()),a_&&performance.now()-s_>6e4&&(f_(),J(`أغلقتُ الميكروفون لأن أحدًا لم يتكلم.`,3500))},500)}catch{}}function m_(){let e=Ig(`micBtn`),t=0;e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,n=>{n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}a_?f_():(i_=!0,t=n.clientY,d_())}),e.addEventListener(`pointermove`,n=>{i_&&!a_&&t-n.clientY>50&&(a_=!0,e.classList.add(`locked`),J(`الميكروفون مفتوح. اضغطي عليه مرة لإغلاقه.`,3500))});let n=()=>{i_&&(i_=!1,a_||f_())};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n)}function h_(){let e=$.members.some(e=>e.id!==$.me&&e.online&&e.voice),t=Pg.allowed&&$.status===`member`&&e;Ig(`micBtn`).hidden=!t,Ig(`speakerBtn`).hidden=!(Pg.allowed&&$.status===`member`),document.body.classList.toggle(`voices`,t),!t&&(r_||a_)&&f_()}function g_(e){e.t===`ice`?(Array.isArray(e.servers)&&e.servers.length&&(Lg=e.servers),Rg=!0,qg()):e.t===`rtc`?Wg(e.from,e.d):e.t===`talk`&&(e.on?t_.add(e.id):t_.delete(e.id),n_())}function __(){for(let e of[...t_])$.members.some(t=>t.id===e&&t.online)||t_.delete(e);qg(),n_()}var v_=()=>Pg.allowed;function y_(e){Pg.allowed=e,Fg(),e||(f_(),t_.clear(),n_()),qg()}function b_(){m_(),Ig(`speakerBtn`).onclick=e_,document.addEventListener(`visibilitychange`,()=>{document.hidden&&f_(),Yg(),$g()}),qg()}async function x_(){let e=[];for(let t of zg.values()){let n=0,r=0;try{(await t.pc.getStats()).forEach(e=>{e.type===`inbound-rtp`&&e.kind===`audio`&&(n=e.totalAudioEnergy||0,r=e.bytesReceived||0)})}catch{}e.push({id:t.id,state:t.pc.connectionState,starter:t.starter,sending:!!t.sender?.track,energy:+n.toFixed(4),bytes:r,muted:t.audio.muted})}return{allowed:Pg.allowed,listen:Pg.listen,talking:[...t_],peers:e,ice:Lg.length}}var S_=e=>document.getElementById(e),C_=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),w_=e=>`#`+(zh[e]??zh[0]).toString(16).padStart(6,`0`),T_={nocode:`هذا الكود غير موجود. تأكدوا من الحروف الثمانية.`,full:`الأرخبيل ممتلئ: فيه أربع جزر.`,slow:`محاولات كثيرة. انتظروا قليلًا ثم حاولوا من جديد.`,name:`اكتبوا اسمًا للطفلة.`,net:`لا يوجد اتصال بالخادم الآن.`,busy:`الخادم مشغول. حاولوا بعد قليل.`,key:`كلمة السر غير صحيحة.`,nokey:`إنشاء أرخبيل جديد غير مفعّل على الخادم بعد.`},E_=`gate`,D_=0,O_=``,k_=0,A_=!1,j_=null,M_=e=>e.replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632)).replace(/[۰-۹]/g,e=>String(e.charCodeAt(0)-1776)).replace(/s/g,``);function N_(){let e=S_(`familyBtn`);Hh?e.onclick=()=>{E_=`gate`,O_=``,j_=null,z_(),S_(`family`).classList.add(`open`)}:e.hidden=!0}var P_=()=>S_(`family`).classList.remove(`open`),F_=``,I_=new Map;function L_(){if(S_(`familyBtn`).classList.toggle(`dot`,$.admin&&$.pending.length>0),F_===`pending`&&$.status===`member`&&J(`صار لجزيرتكِ جيران! أبحري بالقارب لتريهم.`,5e3),$.status===`member`)for(let e of $.members)e.id!==$.me&&e.online&&I_.get(e.id)===!1&&J(e.name+` وصلت إلى جزيرتها.`,3500);I_=new Map($.members.map(e=>[e.id,e.online])),F_=$.status,S_(`family`).classList.contains(`open`)&&E_!==`gate`&&E_!==`create`&&E_!==`join`&&z_()}function R_(){return`<div class="swatches">`+zh.map((e,t)=>`<button class="sw${t===k_?` on`:``}" data-color="${t}" style="background:${w_(t)}" aria-label="لون ${t+1}"></button>`).join(``)+`</div>`}function z_(){let e=S_(`familyCard`),t=``;if(E_===`gate`){j_||=[6+Math.floor(Math.random()*4),6+Math.floor(Math.random()*4)];let[e,n]=j_;D_=e*n,t=`<h1>للأهل</h1><p>هذه الصفحة لربط جزيرة الطفلة بجزر العائلة والأصدقاء.</p>
      <label class="field">كم يساوي ${e} × ${n}؟<input id="fGate" inputmode="numeric" autocomplete="off"></label>
      <p class="note">${C_(O_)}</p>
      <div class="row"><button class="btn" id="fGo">دخول</button><button class="btn ghost" id="fClose">إغلاق</button></div>`}else if(E_===`home`&&$.status===`none`)t=`<h1>أرخبيل العائلة</h1><p>جزر الأطفال تظهر متجاورة في بحر واحد. لا يدخله إلا من يملك كود العائلة.</p>
      <p class="note">${C_(O_)}</p>
      <div class="col"><button class="btn" id="fNew">أرخبيل جديد</button><button class="btn" id="fHave">لدينا كود عائلة</button><button class="btn ghost" id="fClose">إغلاق</button></div>`;else if(E_===`create`||E_===`join`)t=`<h1>${E_===`create`?`أرخبيل جديد`:`الانضمام بكود`}</h1>
      ${E_===`create`?`<label class="field">كلمة سر الإنشاء<input id="fKey" type="password" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" dir="ltr"></label>`:``}
      ${E_===`join`?`<label class="field">كود العائلة<input id="fCode" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX" dir="ltr"></label>`:``}
      <label class="field">اسم الطفلة<input id="fName" maxlength="14" autocomplete="off" value="${C_($.name)}"></label>
      <p class="hint">يكفي الاسم الأول أو لقب.</p>
      <div class="field">لون العلم والشراع${R_()}</div>
      <p class="note">${C_(O_)}</p>
      <div class="row"><button class="btn" id="fSend"${A_?` disabled`:``}>${E_===`create`?`إنشاء`:`إرسال الطلب`}</button><button class="btn ghost" id="fBack">رجوع</button></div>`;else if(E_===`home`&&$.status===`pending`)t=`<h1>ننتظر الموافقة</h1><p>أُرسل الطلب. تظهر الجزر حين يوافق من أنشأ الأرخبيل على جهازه.</p>
      ${$.connected?``:`<p class="note">لا يوجد اتصال بالخادم الآن.</p>`}
      <div class="row"><button class="btn ghost" id="fLeave">إلغاء الطلب</button><button class="btn" id="fClose">إغلاق</button></div>`;else if(E_===`home`){let e=$.code?$.code.slice(0,4)+`-`+$.code.slice(4):``;t=`<h1>أرخبيل العائلة</h1>
      ${e?`<div class="code" dir="ltr">${e}</div><p class="hint">أعطوا هذا الكود لأهل الصديقة فقط، لا للأطفال.</p>`:``}
      ${$.connected?``:`<p class="note">لا يوجد اتصال بالخادم الآن. الجزيرة تعمل وحدها.</p>`}
      ${$.pending.length?`<h2>ينتظرون الموافقة</h2>`+$.pending.map(e=>`<div class="mem"><span class="nm">${C_(e.name)}</span><button class="mini ok" data-ok="${e.id}">موافقة</button><button class="mini" data-no="${e.id}">رفض</button></div>`).join(``):``}
      <h2>الجزر</h2>
      ${$.members.map(e=>`<div class="mem"><span class="dot" style="background:${w_(e.color)}"></span><span class="nm">${C_(e.name)}${e.id===$.me?` (هذا الجهاز)`:``}</span><span class="st">${e.online?`حاضرة`:`نائمة`}</span>${$.admin&&e.id!==$.me?`<button class="mini" data-no="${e.id}">إخراج</button>`:``}</div>`).join(``)}
      <h2>الصوت لهذه الطفلة</h2>
      <div class="row seg"><button class="btn${v_()?``:` ghost`}" id="fVoiceOn">مسموح</button><button class="btn${v_()?` ghost`:``}" id="fVoiceOff">مغلق</button></div>
      <p class="hint">مع «مغلق» لا تتكلم ولا تسمع. يفيد وقت النوم أو الواجبات.</p>
      <div class="row"><button class="btn" id="fClose">إغلاق</button><button class="btn ghost" id="fLeave">${$.admin?`حذف الأرخبيل`:`مغادرة الأرخبيل`}</button></div>`}else E_===`confirmLeave`&&(t=$.admin?`<h1>حذف الأرخبيل؟</h1><p>تختفي جزر الجميع من البحر، ويبطل الكود. حدائق الأطفال تبقى على أجهزتهم.</p>`:`<h1>مغادرة الأرخبيل؟</h1><p>تعود الجزيرة وحدها في البحر. الحديقة تبقى كما هي.</p>`,t+=`<div class="row"><button class="btn danger" id="fLeaveYes">${$.admin?`نعم، احذفه`:`نعم، غادروا`}</button><button class="btn ghost" id="fBack">لا</button></div>`);e.innerHTML=t,B_()}function B_(){let e=(e,t)=>{let n=document.getElementById(e);n&&(n.onclick=t)};e(`fClose`,P_),e(`fGo`,()=>{Number(M_(S_(`fGate`).value))===D_?(E_=`home`,O_=``):O_=`ليست هذه الإجابة. حاولوا مرة أخرى.`,z_()});let t=document.getElementById(`fGate`);t&&(t.focus(),t.onkeydown=e=>{e.key===`Enter`&&S_(`fGo`).click()}),e(`fNew`,()=>{E_=`create`,O_=``,k_=$.color,z_()}),e(`fHave`,()=>{E_=`join`,O_=``,k_=$.color,z_()}),e(`fBack`,()=>{E_=`home`,O_=``,z_()}),e(`fLeave`,()=>{E_=`confirmLeave`,z_()}),e(`fVoiceOn`,()=>{y_(!0),z_()}),e(`fVoiceOff`,()=>{y_(!1),z_()}),e(`fLeaveYes`,()=>{Xh(),E_=`home`,O_=``,z_()}),document.querySelectorAll(`#familyCard .sw`).forEach(e=>e.onclick=()=>{k_=Number(e.dataset.color),document.querySelectorAll(`#familyCard .sw`).forEach(t=>t.classList.toggle(`on`,t===e))}),document.querySelectorAll(`#familyCard [data-ok]`).forEach(e=>e.onclick=()=>Zh(e.dataset.ok)),document.querySelectorAll(`#familyCard [data-no]`).forEach(e=>e.onclick=()=>Qh(e.dataset.no)),e(`fSend`,async()=>{if(A_)return;let e=S_(`fName`).value.trim();if(!e){O_=T_.name,z_();return}A_=!0,S_(`fSend`).disabled=!0;let t=E_===`create`?await Jh(e,k_,S_(`fKey`).value):await Yh(S_(`fCode`).value,e,k_);A_=!1,t?(O_=T_[t]||T_.net,z_()):(E_=`home`,O_=``,z_())})}var V_=new Map,H_=6e3;function U_(e){let t=$.members.find(t=>t.id===e);if(!t)return null;let n=V_.get(e);if(!n){let r=new Do,i=wp(new or(xp(zh[t.color]??zh[0]),Eu));i.castShadow=!0;let a=fh();a.position.set(0,-.12+ph,1.02),r.add(i,a),r.visible=!1;let o=fh();o.visible=!1;let s=hg();s.visible=!1,s.scale.set(4,1,1),xu.add(r,o,s),n={id:e,color:-1,name:``,seen:0,boatG:r,hull:i,rider:a,walker:o,label:s,mode:``,x:0,y:0,z:0,a:0,tx:0,ty:0,tz:0,ta:0,bx:0,bz:0,ba:0,boatShown:!1},V_.set(e,n)}return(n.color!==t.color||n.name!==t.name)&&(n.color!==t.color&&(n.hull.geometry.dispose(),n.hull.geometry=xp(zh[t.color]??zh[0]),hm(n.rider,zh[t.color]??zh[0]),hm(n.walker,zh[t.color]??zh[0])),n.color=t.color,n.name=t.name,gg(n.label,t.name,zh[t.color]??zh[0],!1)),n}function W_(e){if(e.id===$.me)return;let t=U_(e.id);if(!t)return;if(e.t===`horn`){if(t.mode!==`boat`)return;let e=Math.hypot(t.x-K_.x,t.z-K_.z);e<90&&(K.horn(Math.max(.25,1-e/90)),rv(t.x,t.z));return}if(e.docked){G_(t);return}let n=jg(),r=e.m===`walk`?`walk`:`boat`,i=e.x-n[0],a=e.z-n[1],o=Number(e.y)||0;if(t.mode!==r&&(t.mode=r,t.x=i,t.y=o,t.z=a,t.a=e.a),t.tx=i,t.ty=o,t.tz=a,t.ta=e.a,t.seen=performance.now(),r===`walk`&&Number.isFinite(e.bx)){t.bx=e.bx-n[0],t.bz=e.bz-n[1],t.ba=e.ba||0;let r=Ag(t.id);t.boatShown=!r||Math.hypot(t.bx-(r[0]+vf.x),t.bz-(r[1]+vf.z))>1.2}}function G_(e){e.mode=``,e.boatShown=!1}var K_={x:0,z:0},q_=0,J_=``,Y_=!1,X_=!1,Z_=document.getElementById(`hornBtn`);function Q_(){Z_.onclick=av}function $_(e){e<q_&&(q_=0);let t=jg();if(dh()){if(e-q_<(Y.v>.05?250:1500))return;q_=e,ag({t:`pos`,m:`boat`,x:Y.x+t[0],z:Y.z+t[1],a:Y.a});return}let n=ch(),r=n.x.toFixed(1)+`,`+n.y.toFixed(1)+`,`+n.z.toFixed(1)+`,`+n.f.toFixed(1);e-q_<(r===J_?2e3:250)||(q_=e,J_=r,ag({t:`pos`,m:`walk`,x:n.x+t[0],y:n.y,z:n.z+t[1],a:n.f,bx:Y.x+t[0],bz:Y.z+t[1],ba:Y.a}))}function ev(e,t,n,r){K_.x=n,K_.z=r;let i=dh();i!==Y_&&(q_=0),Y_=i,$.status===`member`&&$.connected&&$_(t);let a=i&&X.mode===`walk`;a!==X_&&(X_=a,Z_.hidden=!a);let o=Math.min(1,e*5);for(let e of V_.values()){let n=$.members.find(t=>t.id===e.id);if(!n){xu.remove(e.boatG,e.walker,e.label),e.hull.geometry.dispose(),V_.delete(e.id);continue}e.mode&&(!n.online||t-e.seen>H_)&&G_(e),e.x+=(e.tx-e.x)*o,e.y+=(e.ty-e.y)*o,e.z+=(e.tz-e.z)*o,e.a+=(((e.ta-e.a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI)*o;let r=e.mode===`boat`,i=e.mode===`walk`;if(e.boatG.visible=r||i&&e.boatShown,e.rider.visible=r,e.walker.visible=i,e.label.visible=r||i,Mg(e.id,!e.boatG.visible),e.boatG.visible){let t=r?e.x:e.bx,n=r?e.z:e.bz,i=r?e.a:e.ba,a=Math.sin(i),o=Math.cos(i);e.boatG.position.set(t,hf+Af(t,n)+.05,n),e.boatG.rotation.set(lu?0:(Af(t-a,n-o)-Af(t+a,n+o))*.35,i,0,`YXZ`),r&&e.label.position.set(t,hf+4.6,n)}if(i){e.walker.position.set(e.x,e.y+ph,e.z),e.walker.rotation.y=e.a;let n=Math.hypot(e.tx-e.x,e.tz-e.z)>.03&&!lu?Math.sin(t*.011)*.7:0,r=e.walker.children;r.length>=5&&(r[1].rotation.x=n,r[2].rotation.x=-n,r[3].rotation.x=-n*.8,r[4].rotation.x=n*.8),e.label.position.set(e.x,e.y+2.1,e.z)}}for(let e=nv.length-1;e>=0;e--){let n=nv[e],r=(t-n.userData.t0)/1400;r>=1?(xu.remove(n),n.material.dispose(),nv.splice(e,1)):(n.visible=r>=0,r<0||(n.scale.setScalar(1+r*7),n.material.opacity=.7*(1-r)))}}var tv=new As(.9,1.15,40).rotateX(-Math.PI/2),nv=[];function rv(e,t){if(!lu)for(let n=0;n<2;n++){let r=new or(tv,new On({color:16777215,transparent:!0,opacity:.7,depthWrite:!1}));r.position.set(e,hf+.25,t),r.userData.t0=performance.now()+n*350,r.renderOrder=2,xu.add(r),nv.push(r)}}var iv=0;function av(){let e=performance.now();e-iv<700||(iv=e,K.horn(),rv(Y.x,Y.z),ag({t:`horn`}))}var ov=()=>[...V_.values()].map(e=>({id:e.id,mode:e.mode,x:+e.x.toFixed(1),y:+e.y.toFixed(1),z:+e.z.toFixed(1),boat:e.boatG.visible,rings:nv.length})),sv=1500,cv=e=>$.members.find(t=>t.id===e)?.name||``,lv=e=>!!e&&e.of==null&&!!H[e.t]?.flat;function uv(e,t,n){let r=!e||e.w===n||lv(e)&&!e.w&&!!t&&t.w===n&&t.f===e.t,i=!t||t.w===n||!!e&&e.w===n&&lv(t)&&t.t===e.f&&!t.w;return r&&i}var dv=(e,t)=>!e||!t?!e&&!t:e.t===t.t&&(e.r||0)===(t.r||0)&&e.c===t.c&&e.of===t.of&&e.f===t.f&&e.s===t.s&&e.w===t.w&&(e.o?.[0]||0)===(t.o?.[0]||0)&&(e.o?.[1]||0)===(t.o?.[1]||0);function fv(e){if(e===null)return null;if(!e||typeof e!=`object`||typeof e.t!=`string`||!H[e.t])return;let t={t:e.t,r:((Number(e.r)||0)%8+8)%8};return typeof e.c==`number`&&(t.c=e.c),typeof e.of==`number`&&(t.of=e.of),typeof e.f==`string`&&H[e.f]?.flat&&(t.f=e.f),Array.isArray(e.o)&&(t.o=[Math.max(-.5,Math.min(.5,Number(e.o[0])||0)),Math.max(-.5,Math.min(.5,Number(e.o[1])||0))]),typeof e.s==`number`&&e.s>0&&(t.s=e.s),typeof e.w==`string`&&e.w&&(t.w=e.w.slice(0,40)),t}var pv=e=>Number.isInteger(e)&&e>=0&&e<16384,mv=()=>$.status===`member`&&$.visits.some(e=>e.host===$.me);bl.mayCommit=e=>{if(!vg.id)return!0;let t=$.me;if(e.length>sv)return J(`هذا كبير على جزيرة صديقتكِ. ابني شيئًا أصغر.`,4e3),!1;for(let n of e)n.b&&!(n.a&&n.a.w===t&&lv(n.b)&&n.b.t===n.a.f&&!n.b.w)&&(n.b={...n.b,w:t});let n=e.find(e=>!uv(e.a,e.b,t));if(n){let e=n.a?.w?cv(n.a.w):cv(vg.id);return J(e?`هذا من بناء `+e+`. غيّري ما بنيتِه أنتِ فقط.`:`غيّري ما بنيتِه أنتِ فقط.`,4e3),!1}return!0};var hv=0,gv=()=>performance.now()-hv<4e3;bl.edited=(e,t)=>{vg.id?(hv=performance.now(),ag({t:`edit`,d:e.map(e=>[e.k,t?e.a:e.b,t?e.b:e.a])})):mv()&&ag({t:`cells`,d:e.map(e=>[e.k,t?e.b:e.a])})};var _v=new Set;function vv(e){if(!(!Array.isArray(e.d)||e.d.length>sv)){if(e.t===`edit`&&!vg.id&&$.visits.some(t=>t.guest===e.from&&t.host===$.me)){let t=[],n=!0;for(let r of e.d){if(!Array.isArray(r)||!pv(r[0])){n=!1;break}let i=fv(r[1]),a=fv(r[2]);if(i===void 0||a===void 0){n=!1;break}t.push([r[0],i,a]),dv(U.get(r[0])||null,i)&&uv(i,a,e.from)||(n=!1)}n?(Fl(t.map(e=>[e[0],e[2]])),ag({t:`cells`,skip:e.from,d:t.map(e=>[e[0],e[2]])}),_v.has(e.from)||(_v.add(e.from),J(cv(e.from)+` تبني في جزيرتكِ!`,3500))):ag({t:`cells`,to:e.from,d:e.d.filter(e=>Array.isArray(e)&&pv(e[0])).map(e=>[e[0],U.get(e[0])||null])})}else if(e.t===`cells`&&vg.id&&e.from===vg.id){let t=[];for(let n of e.d){if(!Array.isArray(n)||!pv(n[0]))continue;let e=fv(n[1]);e!==void 0&&t.push([n[0],e])}t.length&&Fl(t)}}}function yv(){for(let e of[..._v])$.visits.some(t=>t.guest===e&&t.host===$.me)||_v.delete(e)}var bv=e=>$.members.find(t=>t.id===e)?.name||``,xv=e=>document.getElementById(e),Sv=``,Cv=null,wv=()=>!!vg.id;function Tv(e){Sv=``;let t=Cg(e),n=Ag(e);!t||!n?(ig({t:`endVisit`}),J(`لم تصل جزيرة صديقتكِ بعد. جرّبي بعد قليل.`,4e3)):($l(),Cv={snap:Xl(),undo:Ml.splice(0),redo:Nl.splice(0),state:JSON.stringify(Jl)},Yl.on=!0,Sg(Cv.snap),vg.id=e,Tg(),Y.x-=n[0],Y.z-=n[1],Y.berth=bf,jl(t.voxels,Array.isArray(t.floors)?t.floors:[]),bl.syncUndo(),sh(xf),bl.afterChange(),document.body.classList.add(`visiting`),X.mode!==`walk`&&xv(`tWalk`).click(),K.star(),J(`أهلًا بكِ في جزيرة `+bv(e)+`! تجوّلي وابني معها. قاربكِ ينتظركِ عند الرصيف.`,5e3))}function Ev(e){if(!vg.id||!Cv)return;let t=vg.id,n=Cv;Pv=t,e===`self`&&ig({t:`endVisit`}),vg.id=``,Tg();let r=Ag(t)||[0,0];Y.x+=r[0],Y.z+=r[1],Y.berth=vf,jl(n.snap.voxels,n.snap.floors),Ml.length=0,Ml.push(...n.undo),Nl.length=0,Nl.push(...n.redo),Object.assign(Jl,JSON.parse(n.state)),Sg(null),Cv=null,bl.syncUndo(),_d(),document.body.classList.remove(`visiting`),dh()||oh(!0),Yl.on=!1,bl.afterChange();let i=bv(t);e===`host`?J(i+` ودّعتكِ. إلى اللقاء!`,4e3):e===`away`?J(i?i+` ذهبت. أنتِ في قاربكِ الآن.`:`أنتِ في قاربكِ الآن.`,4e3):J(`أبحري إلى جزيرتكِ أو إلى صديقة أخرى.`,3500)}var Dv=0;xg.hostChanged=e=>{clearTimeout(Dv);let t=()=>{Dv=window.setTimeout(()=>{gv()?t():vg.id&&e&&Array.isArray(e.voxels)&&(jl(e.voxels,Array.isArray(e.floors)?e.floors:[]),bl.afterChange())},600)};t()};var Ov=xv(`sailBtn`),kv=``,Av=()=>{};Ov.onclick=()=>Av();function jv(e,t,n,r=!1){Av=n,e!==kv&&(kv=e,Ov.hidden=!e,Ov.disabled=r,Ov.classList.toggle(`bell`,e.startsWith(`bell`)||e.startsWith(`wait`)),Ov.querySelector(`span`).textContent=t)}function Mv(){if(vg.id)return``;for(let e of $.members){if(e.id===$.me||!e.online)continue;let t=Ag(e.id);if(t&&Math.hypot(Y.x-(t[0]+bf.x),Y.z-(t[1]+bf.z))<7)return e.id}return``}var Nv=``,Pv=``;ih.ui=()=>{if(X.mode!==`walk`){jv(``,``,()=>{});return}if(!dh()){vg.id&&ah(xf)?jv(`leave`,`أبحري بالقارب`,()=>Ev(`self`)):!vg.id&&ah(yf)?jv(`board`,`أبحري بالقارب`,()=>oh()):jv(``,``,()=>{});return}if(!vg.id&&zp()){jv(`land`,`انزلي إلى الرصيف`,()=>sh());return}let e=$.status===`member`?Mv():``;if(e===Pv?e=``:Pv=``,Sv&&e!==Sv&&(ig({t:`unknock`}),Sv=``),!e){Nv=``,jv(``,``,()=>{});return}let t=$.members.find(t=>t.id===e);Sv===e?jv(`wait`+e,`ننتظر `+t.name+`…`,()=>{},!0):t.closed||$.mutedBy.includes(e)?(Nv!==e&&(Nv=e,J(t.closed?t.name+` لا تستقبل زوارًا الآن.`:t.name+` مشغولة الآن. يمكنكِ زيارتها حين تدعوكِ.`,4e3)),jv(``,``,()=>{})):(Nv=``,jv(`bell`+e,`اطرقي جرس `+t.name,()=>{Sv=e,K.bell(),ig({t:`knock`,host:e})}))},ih.bumped=()=>J(vg.id?`أوصلي القارب إلى الرصيف.`:`أوصلي القارب إلى رصيفكِ لتنزلي، أو إلى رصيف صديقة لتطرقي جرسها.`,4e3);var Fv=[];function Iv(e){let t=bv(e.host||e.from||e.id);switch(e.t){case`knockOk`:J(`رنّ الجرس. ننتظر `+t+`…`,4e3);break;case`knockNo`:Sv===e.host&&(Sv=``),J(e.why===`closed`?t+` لا تستقبل زوارًا الآن.`:e.why===`muted`?t+` مشغولة الآن.`:e.why===`busy`?`أنتِ في زيارة الآن.`:t+` ليست على جزيرتها الآن.`,4e3);break;case`notNow`:Sv===e.host&&(Sv=``),J(t+` مشغولة الآن. يمكنكِ زيارتها حين تدعوكِ.`,4500);break;case`welcome`:vg.id||Tv(e.host);break;case`invited`:K.bell(),J(t+` تدعوكِ لزيارة جزيرتها! أبحري إلى رصيفها.`,5e3);break;case`bye`:vg.id===e.host?Ev(e.why===`host`?`host`:`away`):Sv===e.host&&(Sv=``);break;case`knock`:Fv.includes(e.from)||Fv.push(e.from),K.bell(),zv();break;case`unknock`:{let t=Fv.indexOf(e.from);t>=0&&Fv.splice(t,1),zv();break}case`visitEnd`:J(t+` عادت إلى قاربها.`,3500)}}function Lv(){vg.id&&$.connected&&!$.visits.some(e=>e.guest===$.me&&e.host===vg.id)&&Ev(`away`),$.status!==`member`&&(Fv.length=0,zv(),Sv=``),Uv()}function Rv(){vg.id&&Ev(`away`)}function zv(){let e=xv(`knock`),t=Fv[0];e.hidden=!t,t&&(xv(`knockText`).textContent=bv(t)+` تطرق جرس رصيفكِ`,xv(`knockYes`).onclick=()=>Bv(t,!0),xv(`knockNo`).onclick=()=>Bv(t,!1))}function Bv(e,t){Fv.splice(Fv.indexOf(e),1),zv(),ig({t:`answer`,to:e,yes:t}),K.tick(),t&&J(`أهلًا بـ`+bv(e)+`! ستصل إلى رصيفكِ.`,4e3)}var Vv=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function Hv(){xv(`visitBtn`).onclick=()=>{Uv(!0),xv(`visitors`).classList.add(`open`)},xv(`visitors`).addEventListener(`click`,e=>{e.target===xv(`visitors`)&&xv(`visitors`).classList.remove(`open`)})}function Uv(e){if(xv(`visitBtn`).hidden=$.status!==`member`||!!vg.id,!e&&!xv(`visitors`).classList.contains(`open`))return;let t=!!$.members.find(e=>e.id===$.me)?.closed,n=$.visits.filter(e=>e.host===$.me).map(e=>e.guest),r=`<h1>زوار جزيرتكِ</h1>
    <div class="row seg"><button class="btn${t?` ghost`:``}" id="vOpen">أستقبل الزوار</button><button class="btn${t?``:` ghost`}" id="vClose">لا أستقبل الآن</button></div>`;n.length&&(r+=`<h2>على جزيرتكِ الآن</h2>`+n.map(e=>`<div class="mem"><span class="nm">${Vv(bv(e))}</span><button class="mini" data-bye="${e}">وداعًا</button></div>`).join(``)),$.muted.length&&(r+=`<h2>قلتِ لهن «ليس الآن»</h2>`+$.muted.filter(bv).map(e=>`<div class="mem"><span class="nm">${Vv(bv(e))}</span><button class="mini ok" data-inv="${e}">ادعيها</button></div>`).join(``)),r+=`<div class="row"><button class="btn" id="vDone">تم</button></div>`,xv(`visitorsCard`).innerHTML=r,xv(`vOpen`).onclick=()=>{ig({t:`door`,closed:!1}),K.tick()},xv(`vClose`).onclick=()=>{ig({t:`door`,closed:!0}),K.tick()},xv(`vDone`).onclick=()=>xv(`visitors`).classList.remove(`open`),document.querySelectorAll(`#visitorsCard [data-bye]`).forEach(e=>e.onclick=()=>{ig({t:`bye`,id:e.dataset.bye}),K.tick()}),document.querySelectorAll(`#visitorsCard [data-inv]`).forEach(e=>e.onclick=()=>{ig({t:`invite`,id:e.dataset.inv}),K.tick(),J(`أرسلتِ دعوة إلى `+bv(e.dataset.inv)+`.`,3e3)})}var Wv=`mxmcc3oh`,Gv=3e5,Kv=2e4,qv=9e5,Jv=`makabi-update-tried`,Yv=`makabi-update-arrived`,Xv=``,Zv=Date.now(),Qv=!1;async function $v(){if(!Qv){Qv=!0;try{let e=await fetch(`version.json?t=`+Date.now(),{cache:`no-store`});if(e.ok){let t=String((await e.json()).v||``);t&&t!==Wv&&(Xv=t)}}catch(e){console.warn(`update check failed`,e)}Qv=!1,ey()}}function ey(){if(!Xv||Yl.on||document.hidden||Date.now()-Zv<Kv)return;try{let e=JSON.parse(sessionStorage.getItem(Jv)||`null`);if(e&&e.v===Xv&&Date.now()-e.at<qv)return;sessionStorage.setItem(Jv,JSON.stringify({v:Xv,at:Date.now()})),sessionStorage.setItem(Yv,`1`)}catch(e){console.warn(`session storage unavailable`,e)}$l();let e=new URL(location.href);e.searchParams.set(`v`,Xv),location.replace(e.toString())}function ty(){try{sessionStorage.getItem(Yv)&&(sessionStorage.removeItem(Yv),setTimeout(()=>J(`وصلت أشياء جديدة!`,3500),1500))}catch(e){console.warn(`session storage unavailable`,e)}addEventListener(`pointerdown`,()=>{Zv=Date.now()},{capture:!0,passive:!0}),document.addEventListener(`visibilitychange`,()=>{document.hidden||(Zv=0,$v())}),setInterval(()=>{document.hidden||(Xv?ey():$v())},Gv),setInterval(ey,Kv),$v()}bl.afterChange=()=>{wv()||Kd(!1),gd(),Wm(),Lh(),eu()},bl.syncUndo=df,bl.placed=Ku,cu(),Ph(),mf(),N_(),ql.saved=ug;var ny=()=>gm($.status===`none`?null:zh[$.color]??zh[0]);Gh.state=()=>{ny(),Tg(),L_(),Lv(),__(),yv()},Gh.build=vv,Gh.voice=g_,Gh.connected=Xg,b_(),Gh.visit=Iv,Gh.gone=()=>Rv(),Hv(),Gh.snap=Eg,Gh.live=W_,Q_(),Tg(),ny(),rg(),tu()||jl(kl()),q(`soundBtn`).classList.toggle(`off`,Jl.muted),lf(),Kd(!0),_d(),qm(),ty(),window.innerWidth>=700&&q(`mission`).classList.add(`open`),Jl.seenIntro||q(`intro`).classList.add(`open`),window.addEventListener(`resize`,bd),bd();{let e=document.querySelector(`.top .actions`);new ResizeObserver(()=>document.documentElement.style.setProperty(`--toph`,e.offsetHeight+`px`)).observe(e)}window.innerWidth<window.innerHeight&&(Z.dist=44);var ry=performance.now();function iy(e){let t=Math.min(.05,(e-ry)/1e3);ry=e,Uu(yl),md.copy(Z.target),Bp(t,e,Z.target.x+16,Z.target.z+16),Jm(t,e),ev(t,e,Z.target.x+16,Z.target.z+16);{let e=rh();Ad(t,e[0],e[1],e[2]),Rh(e[0],e[1],e[2],Z.theta,G.fp?`fp`:X.mode)}Dh(),lu||yd(t,e),pu.render(mu,hu)}var ay=0,oy=0,sy=0;function cy(e){let t=e-sy;sy=e,t>0&&t<250&&!document.hidden&&(oy++,t>30&&ay++,oy>=150&&(ay>90&&Id(),ay=oy=0)),iy(e),requestAnimationFrame(cy)}requestAnimationFrame(cy),window.__garden={tap:Th,pick:zd,voxels:U,state:Jl,cam:Z,stats:Wd,heroCell:rh,tick:iy,fam:$,remoteBoats:ov,voiceDebug:x_,copyOf:Cg,here:vg,snapshot:Xl,setFinger:Gm,clearFinger:Km,camera:hu,view:G};