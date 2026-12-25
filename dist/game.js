(()=>{var zd=0,du=1,kd=2;var Ys=1,Hd=2,Wr=3,Ii=0,an=1,gn=2,$s=0,Xr=1,lo=2,pu=3,mu=4,Zs=5;var Js=100,Gd=101,Vd=102,Wd=103,Xd=104,qd=200,xs=201,Yd=202,$d=203,gu=204,qr=205,Zd=206,Jd=207,jd=208,Qd=209,Kd=210,t0=211,e0=212,n0=213,i0=214,_l=0,vl=1,yl=2,Pr=3,Ml=4,bl=5,Sl=6,wl=7,tc=0,s0=1,r0=2,ii=0,xu=1,_u=2,vu=3,co=4,yu=5,Mu=6,bu=7;var Su=300,js=301,Yr=302,ec=303,nc=304,Ir=1e3,Ai=1001,El=1002,pn=1003,a0=1004;var ho=1005;var vn=1006,ic=1007;var xi=1008;var On=1009,wu=1010,Eu=1011,$r=1012,sc=1013,_i=1014,si=1015,Bn=1016,rc=1017,ac=1018,Qs=1020,Tu=35902,Au=35899,Ru=1021,Cu=1022,jn=1023,Wi=1026,Yi=1027,oc=1028,lc=1029,_s=1030,cc=1031;var hc=1033,uo=33776,fo=33777,po=33778,mo=33779,uc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,xc=37496,_c=37488,vc=37489,go=37490,yc=37491,Mc=37808,bc=37809,Sc=37810,wc=37811,Ec=37812,Tc=37813,Ac=37814,Rc=37815,Cc=37816,Pc=37817,Ic=37818,Lc=37819,Dc=37820,Nc=37821,Uc=36492,Fc=36494,Oc=36495,Bc=36283,zc=36284,xo=36285,kc=36286;var Pa=2300,Tl=2301,gl=2302,eu=2303,nu=2400,iu=2401,su=2402;var o0=3200;var _o=0,l0=1,$i="",qn="srgb",Ia="srgb-linear",La="linear",Re="srgb";var xl=7680;var c0=519,h0=512,u0=513,f0=514,Pu=515,d0=516,p0=517,Iu=518,Lu=519,m0=35044,Hc=35048;var Du="300 es",ei=2e3,Lr=2001;function zm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function km(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function g0(){let n=Da("canvas");return n.style.display="block",n}var ad={},Dr=null;function Nu(...n){let t="THREE."+n.shift();Dr?Dr("log",t,...n):console.log(t,...n)}function x0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=x0(n);let t="THREE."+n.shift();if(Dr)Dr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=x0(n);let t="THREE."+n.shift();if(Dr)Dr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Aa(...n){let t=n.join(" ");t in ad||(ad[t]=!0,Gt(...n))}function _0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var v0={[_l]:_l,[yl]:Sl,[Ml]:Ml,[Pr]:bl,[vl]:vl,[Sl]:yl,[wl]:wl,[bl]:Pr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ph=Math.PI/180,Al=180/Math.PI;function Zr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function Hm(n,t){return(n%t+t)%t}function Ih(n,t,e){return(1-e)*n+e*t}function y0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Uu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gm(n,t){if(t.constructor===Float32Array)return n;let e=Uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Vm(n,t){if(t.constructor===Float32Array)return n;let e=Uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Hu=class Hu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hu.prototype.isVector2=!0;var rt=Hu,Nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],p=r[a+1],d=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*v;m<0&&(f=-f,p=-p,d=-d,v=-v,m=-m);let x=1-o;if(m<.9995){let b=Math.acos(m),y=Math.sin(b);x=Math.sin(x*b)/y,o=Math.sin(o*b)/y,l=l*x+f*o,c=c*x+p*o,h=h*x+d*o,u=u*x+v*o}else{l=l*x+f*o,c=c*x+p*o,h=h*x+d*o,u=u*x+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-o*p,t[e+2]=c*d+h*p+o*f-l*u,t[e+3]=h*d-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gu=class Gu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(od.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Lh.copy(this).projectOnVector(t),this.sub(Lh)}reflect(t){return this.sub(Lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gu.prototype.isVector3=!0;var F=Gu,Lh=new F,od=new Nn,Vu=class Vu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],d=i[8],v=s[0],m=s[3],x=s[6],b=s[1],y=s[4],_=s[7],S=s[2],M=s[5],g=s[8];return r[0]=a*v+o*b+l*S,r[3]=a*m+o*y+l*M,r[6]=a*x+o*_+l*g,r[1]=c*v+h*b+u*S,r[4]=c*m+h*y+u*M,r[7]=c*x+h*_+u*g,r[2]=f*v+p*b+d*S,r[5]=f*m+p*y+d*M,r[8]=f*x+p*_+d*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=e*u+i*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Aa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(t,e)),this}rotate(t){return Aa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-t)),this}translate(t,e){return Aa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vu.prototype.isMatrix3=!0;var qt=Vu,Dh=new qt,ld=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wm(){let n={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ia]:{primaries:t,whitePoint:i,transfer:La,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),n}var he=Wm();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mr,Rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{mr===void 0&&(mr=Da("canvas")),mr.width=t.width,mr.height=t.height;let s=mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=mr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vi(e[i]/255)*255):e[i]=Vi(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xm=0,Nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nh(s[a].image)):r.push(Nh(s[a]))}else r=Nh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Nh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var qm=0,Uh=new F,Un=class n extends Ri{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ai,s=Ai,r=vn,a=xi,o=jn,l=On,c=n.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Zr(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case El:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case El:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Su;Un.DEFAULT_ANISOTROPY=1;var Wu=class Wu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(p+1)/2,S=(x+1)/2,M=(h+f)/4,g=(u+v)/4,w=(d+m)/4;return y>_&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=g/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=g/r,s=w/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-d)*(m-d)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-d)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wu.prototype.isVector4=!0;var Le=Wu,Cl=class extends Ri{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Na=class extends Un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kl=class Kl{constructor(t,e,i,s,r,a,o,l,c,h,u,f,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,p,d,v,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,p,d,v,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=p,x[7]=d,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),a=1/gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,d=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,v=c*u;e[0]=f+v*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-d,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,d=o*h,v=o*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,d=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=d*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,p=a*c,d=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ym,t,$m)}lookAt(t,e,i){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),rs.crossVectors(i,Wn),rs.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),rs.crossVectors(i,Wn)),rs.normalize(),Xo.crossVectors(Wn,rs),s[0]=rs.x,s[4]=Xo.x,s[8]=Wn.x,s[1]=rs.y,s[5]=Xo.y,s[9]=Wn.y,s[2]=rs.z,s[6]=Xo.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],d=i[2],v=i[6],m=i[10],x=i[14],b=i[3],y=i[7],_=i[11],S=i[15],M=s[0],g=s[4],w=s[8],I=s[12],R=s[1],C=s[5],N=s[9],z=s[13],D=s[2],k=s[6],X=s[10],H=s[14],it=s[3],Y=s[7],Q=s[11],nt=s[15];return r[0]=a*M+o*R+l*D+c*it,r[4]=a*g+o*C+l*k+c*Y,r[8]=a*w+o*N+l*X+c*Q,r[12]=a*I+o*z+l*H+c*nt,r[1]=h*M+u*R+f*D+p*it,r[5]=h*g+u*C+f*k+p*Y,r[9]=h*w+u*N+f*X+p*Q,r[13]=h*I+u*z+f*H+p*nt,r[2]=d*M+v*R+m*D+x*it,r[6]=d*g+v*C+m*k+x*Y,r[10]=d*w+v*N+m*X+x*Q,r[14]=d*I+v*z+m*H+x*nt,r[3]=b*M+y*R+_*D+S*it,r[7]=b*g+y*C+_*k+S*Y,r[11]=b*w+y*N+_*X+S*Q,r[15]=b*I+y*z+_*H+S*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],v=t[7],m=t[11],x=t[15],b=l*p-c*f,y=o*p-c*u,_=o*f-l*u,S=a*p-c*h,M=a*f-l*h,g=a*u-o*h;return e*(v*b-m*y+x*_)-i*(d*b-m*S+x*M)+s*(d*y-v*S+x*g)-r*(d*_-v*M+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],v=t[13],m=t[14],x=t[15],b=e*o-i*a,y=e*l-s*a,_=e*c-r*a,S=i*l-s*o,M=i*c-r*o,g=s*c-r*l,w=h*v-u*d,I=h*m-f*d,R=h*x-p*d,C=u*m-f*v,N=u*x-p*v,z=f*x-p*m,D=b*z-y*N+_*C+S*R-M*I+g*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return t[0]=(o*z-l*N+c*C)*k,t[1]=(s*N-i*z-r*C)*k,t[2]=(v*g-m*M+x*S)*k,t[3]=(f*M-u*g-p*S)*k,t[4]=(l*R-a*z-c*I)*k,t[5]=(e*z-s*R+r*I)*k,t[6]=(m*_-d*g-x*y)*k,t[7]=(h*g-f*_+p*y)*k,t[8]=(a*N-o*R+c*w)*k,t[9]=(i*R-e*N-r*w)*k,t[10]=(d*M-v*_+x*b)*k,t[11]=(u*_-h*M-p*b)*k,t[12]=(o*I-a*C-l*w)*k,t[13]=(e*C-i*I+s*w)*k,t[14]=(v*y-d*S-m*b)*k,t[15]=(h*S-u*y+f*b)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,v=a*h,m=a*u,x=o*u,b=l*c,y=l*h,_=l*u,S=i.x,M=i.y,g=i.z;return s[0]=(1-(v+x))*S,s[1]=(p+_)*S,s[2]=(d-y)*S,s[3]=0,s[4]=(p-_)*M,s[5]=(1-(f+x))*M,s[6]=(m+b)*M,s[7]=0,s[8]=(d+y)*g,s[9]=(m-b)*g,s[10]=(1-(f+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,h=1/o,u=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ei,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),d,v;if(l)d=r/(a-r),v=a*r/(a-r);else if(o===ei)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Lr)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ei,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),d,v;if(l)d=1/(a-r),v=a/(a-r);else if(o===ei)d=-2/(a-r),v=-(a+r)/(a-r);else if(o===Lr)d=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Kl.prototype.isMatrix4=!0;var _e=Kl,gr=new F,hi=new _e,Ym=new F(0,0,0),$m=new F(1,1,1),rs=new F,Xo=new F,Wn=new F,hd=new _e,ud=new Nn,Fn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zm=0,fd=new F,xr=new Nn,Bi=new _e,qo=new F,ya=new F,Jm=new F,jm=new Nn,dd=new F(1,0,0),pd=new F(0,1,0),md=new F(0,0,1),gd={type:"added"},Qm={type:"removed"},_r={type:"childadded",child:null},Fh={type:"childremoved",child:null},je=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Fn,i=new Nn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new qt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(dd,t)}rotateY(t){return this.rotateOnAxis(pd,t)}rotateZ(t){return this.rotateOnAxis(md,t)}translateOnAxis(t,e){return fd.copy(t).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dd,t)}translateY(t){return this.translateOnAxis(pd,t)}translateZ(t){return this.translateOnAxis(md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qo.copy(t):qo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(ya,qo,this.up):Bi.lookAt(qo,ya,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Bi),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gd),_r.child=t,this.dispatchEvent(_r),_r.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qm),Fh.child=t,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gd),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,t,Jm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};je.DEFAULT_UP=new F(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fe=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Km={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},M0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Oh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=Hm(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Oh(a,r,t+1/3),this.g=Oh(a,r,t),this.b=Oh(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=qn){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qn){let i=M0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return he.workingToColorSpace(Sn.copy(this),t),Math.round(ne(Sn.r*255,0,255))*65536+Math.round(ne(Sn.g*255,0,255))*256+Math.round(ne(Sn.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Sn.copy(this),e);let i=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=qn){he.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,i=Sn.g,s=Sn.b;return t!==qn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(Yo);let i=Ih(as.h,Yo.h,e),s=Ih(as.s,Yo.s,e),r=Ih(as.l,Yo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new It;It.NAMES=M0;var Fa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Os=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new F,zi=new F,Bh=new F,ki=new F,vr=new F,yr=new F,xd=new F,zh=new F,kh=new F,Hh=new F,Gh=new Le,Vh=new Le,Wh=new Le,hs=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ui.subVectors(s,e),zi.subVectors(i,e),Bh.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(zi),l=ui.dot(Bh),c=zi.dot(zi),h=zi.dot(Bh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Gh.setScalar(0),Vh.setScalar(0),Wh.setScalar(0),Gh.fromBufferAttribute(t,e),Vh.fromBufferAttribute(t,i),Wh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Gh,r.x),a.addScaledVector(Vh,r.y),a.addScaledVector(Wh,r.z),a}static isFrontFacing(t,e,i,s){return ui.subVectors(i,e),zi.subVectors(t,e),ui.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ui.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;vr.subVectors(s,i),yr.subVectors(r,i),zh.subVectors(t,i);let l=vr.dot(zh),c=yr.dot(zh);if(l<=0&&c<=0)return e.copy(i);kh.subVectors(t,s);let h=vr.dot(kh),u=yr.dot(kh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(vr,a);Hh.subVectors(t,r);let p=vr.dot(Hh),d=yr.dot(Hh);if(d>=0&&p<=d)return e.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(i).addScaledVector(yr,o);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return xd.subVectors(r,s),o=(u-h)/(u-h+(p-d)),e.copy(s).addScaledVector(xd,o);let x=1/(m+v+f);return a=v*x,o=f*x,e.copy(i).addScaledVector(vr,a).addScaledVector(yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ci=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$o.copy(i.boundingBox)),$o.applyMatrix4(t.matrixWorld),this.union($o)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),Zo.subVectors(this.max,Ma),Mr.subVectors(t.a,Ma),br.subVectors(t.b,Ma),Sr.subVectors(t.c,Ma),os.subVectors(br,Mr),ls.subVectors(Sr,br),Ls.subVectors(Mr,Sr);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Ls.z,Ls.y,os.z,0,-os.x,ls.z,0,-ls.x,Ls.z,0,-Ls.x,-os.y,os.x,0,-ls.y,ls.x,0,-Ls.y,Ls.x,0];return!Xh(e,Mr,br,Sr,Zo)||(e=[1,0,0,0,1,0,0,0,1],!Xh(e,Mr,br,Sr,Zo))?!1:(Jo.crossVectors(os,ls),e=[Jo.x,Jo.y,Jo.z],Xh(e,Mr,br,Sr,Zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new F,new F,new F,new F,new F,new F,new F,new F],fi=new F,$o=new Ci,Mr=new F,br=new F,Sr=new F,os=new F,ls=new F,Ls=new F,Ma=new F,Zo=new F,Jo=new F,Ds=new F;function Xh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ds.fromArray(n,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=t.dot(Ds),c=e.dot(Ds),h=i.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var en=new F,jo=new rt,tg=0,Ze=class extends Ri{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=m0,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?Uu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vm(t,this.array)}};var Oa=class extends Ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ba=class extends Ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends Ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},eg=new Ci,ba=new F,qh=new F,Xi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):eg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(qh)),this.expandByPoint(ba.copy(t.center).sub(qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ng=0,ti=new _e,Yh=new je,wr=new F,Xn=new Ci,Sa=new Ci,dn=new F,ve=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zm(t)?Ba:Oa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,i){return ti.makeTranslation(t,e,i),this.applyMatrix4(ti),this}scale(t,e,i){return ti.makeScale(t,e,i),this.applyMatrix4(ti),this}lookAt(t){return Yh.lookAt(t),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Xn.min,Sa.min),Xn.expandByPoint(dn),dn.addVectors(Xn.max,Sa.max),Xn.expandByPoint(dn)):(Xn.expandByPoint(Sa.min),Xn.expandByPoint(Sa.max))}Xn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(wr.fromBufferAttribute(t,c),dn.add(wr)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new F,l[I]=new F;let h=new F,u=new F,f=new F,p=new rt,d=new rt,v=new rt,m=new F,x=new F;function b(I,R,C){c[I]=c[R]=c[C]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,C),p.fromBufferAttribute(r,I),d.fromBufferAttribute(r,R),v.fromBufferAttribute(r,C),u.sub(h),f.sub(h),d.sub(p),v.sub(p);let N=1/(d.x*v.y-v.x*d.y);isFinite(N)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(N),x.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(N),o[I].add(m),o[R].add(m),o[C].add(m),l[I].add(x),l[R].add(x),l[C].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,R=y.length;I<R;++I){let C=y[I],N=C.start,z=C.count;for(let D=N,k=N+z;D<k;D+=3)b(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new F,S=new F,M=new F,g=new F;function w(I){M.fromBufferAttribute(s,I),g.copy(M);let R=o[I];_.copy(R),_.sub(M.multiplyScalar(M.dot(R))).normalize(),S.crossVectors(g,R);let N=S.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,N)}for(let I=0,R=i.count;I<R;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let x=0;x<h;x++)f[d++]=c[p++]}return new Ze(f,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $h=new F,ig=new F,sg=new qt,di=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$h.subVectors(i,e).cross(ig.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||sg.getNormalMatrix(t),s=this.coplanarPoint($h).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rg=0,Pi=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=Xr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=qr,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=c0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new F,Zh=new F,Qo=new F,Ko=new F,za=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Zh.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),Ko.copy(this.origin).sub(Zh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qo),o=Ko.dot(this.direction),l=-Ko.dot(Qo),c=Ko.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zh).addScaledVector(Qo,f),p}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,d=e.x-a.x,v=e.y-a.y,m=e.z-a.z,x=i.x-a.x,b=i.y-a.y,y=i.z-a.z,_=Math.abs(l),S=Math.abs(c),M=Math.abs(h),g,w,I,R,C,N,z,D,k,X,H,it;if(_>=S&&_>=M?(I=l,N=u,k=d,it=x,l>=0?(g=c,w=h,R=f,C=p,z=v,D=m,X=b,H=y):(g=h,w=c,R=p,C=f,z=m,D=v,X=y,H=b)):S>=M?(I=c,N=f,k=v,it=b,c>=0?(g=h,w=l,R=p,C=u,z=m,D=d,X=y,H=x):(g=l,w=h,R=u,C=p,z=d,D=m,X=x,H=y)):(I=h,N=p,k=m,it=y,h>=0?(g=l,w=c,R=u,C=f,z=d,D=v,X=x,H=b):(g=c,w=l,R=f,C=u,z=v,D=d,X=b,H=x)),I===0)return null;let Y=g/I,Q=w/I,nt=1/I,wt=R-Y*N,Tt=C-Q*N,Z=z-Y*k,mt=D-Q*k,At=X-Y*it,Bt=H-Q*it,yt=At*mt-Bt*Z,zt=wt*Bt-Tt*At,He=Z*Tt-mt*wt;if(s){if(yt<0||zt<0||He<0)return null}else if((yt<0||zt<0||He<0)&&(yt>0||zt>0||He>0))return null;let Ht=yt+zt+He;if(Ht===0)return null;let Kt=nt*(yt*N+zt*k+He*it);return(Ht>0?Kt<0:Kt>0)?null:this.at(Kt/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Il=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_d=new _e,Ns=new za,tl=new Xi,vd=new F,el=new F,nl=new F,il=new F,Jh=new F,sl=new F,yd=new F,rl=new F,Ue=class extends je{constructor(t=new ve,e=new Il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Jh.fromBufferAttribute(u,t),a?sl.addScaledVector(Jh,h):sl.addScaledVector(Jh.sub(e),h))}e.add(sl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(tl.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(tl,vd)===null||Ns.origin.distanceToSquared(vd)>(t.far-t.near)**2))&&(_d.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(_d),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let m=f[d],x=a[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,S=y;_<S;_+=3){let M=o.getX(_),g=o.getX(_+1),w=o.getX(_+2);s=al(this,x,t,i,c,h,u,M,g,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=d,x=v;m<x;m+=3){let b=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=al(this,a,t,i,c,h,u,b,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let m=f[d],x=a[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,S=y;_<S;_+=3){let M=_,g=_+1,w=_+2;s=al(this,x,t,i,c,h,u,M,g,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=d,x=v;m<x;m+=3){let b=m,y=m+1,_=m+2;s=al(this,a,t,i,c,h,u,b,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ag(n,t,e,i,s,r,a,o){let l;if(t.side===an?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ii,o),l===null)return null;rl.copy(o),rl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(rl);return c<e.near||c>e.far?null:{distance:c,point:rl.clone(),object:n}}function al(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,el),n.getVertexPosition(l,nl),n.getVertexPosition(c,il);let h=ag(n,t,e,i,el,nl,il,yd);if(h){let u=new F;hs.getBarycoord(yd,el,nl,il,u),s&&(h.uv=hs.getInterpolatedAttribute(s,o,l,c,u,new rt)),r&&(h.uv1=hs.getInterpolatedAttribute(r,o,l,c,u,new rt)),a&&(h.normal=hs.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};hs.getNormal(el,nl,il,f.normal),h.face=f,h.barycoord=u}return h}var Bs=class extends Un{constructor(t=null,e=1,i=1,s,r,a,o,l,c=pn,h=pn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class extends Ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Er=new _e,Md=new _e,ol=[],bd=new Ci,og=new _e,wa=new Ue,Ea=new Xi,zs=class extends Ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,og)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),bd.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(bd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),Ea.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(i),t.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),Md.multiplyMatrices(i,Er),wa.matrixWorld=Md,wa.raycast(t,ol);for(let a=0,o=ol.length;a<o;a++){let l=ol[a];l.instanceId=r,l.object=this,e.push(l)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(s*this.count),s,this.count,oc,si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Us=new Xi,lg=new rt(.5,.5),ll=new F,us=class{constructor(t=new di,e=new di,i=new di,s=new di,r=new di,a=new di){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ei,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],v=r[9],m=r[10],x=r[11],b=r[12],y=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-a,p-h,x-d,S-b).normalize(),s[1].setComponents(c+a,p+h,x+d,S+b).normalize(),s[2].setComponents(c+o,p+u,x+v,S+y).normalize(),s[3].setComponents(c-o,p-u,x-v,S-y).normalize(),i)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,p-f,x-m,S-_).normalize();else if(s[4].setComponents(c-l,p-f,x-m,S-_).normalize(),e===ei)s[5].setComponents(c+l,p+f,x+m,S+_).normalize();else if(e===Lr)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=lg.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new _e,Ll=class n{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new us),i[s].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new us),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Dl=class extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wd=new _e,ru=new za,cl=new Xi,hl=new F,ks=class extends je{constructor(t=new ve,e=new Dl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;wd.copy(s).invert(),ru.copy(t.ray).applyMatrix4(wd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=f,v=p;d<v;d++){let m=c.getX(d);hl.fromBufferAttribute(u,m),Ed(hl,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let d=f,v=p;d<v;d++)hl.fromBufferAttribute(u,d),Ed(hl,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ed(n,t,e,i,s,r,a){let o=ru.distanceSqToPoint(n);if(o<e){let l=new F;ru.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ka=class extends Un{constructor(t=[],e=js,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var mi=class extends Un{constructor(t,e,i=_i,s,r,a,o=pn,l=pn,c,h=Wi,u=1){if(h!==Wi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ha=class extends mi{constructor(t,e=_i,i=js,s,r,a=pn,o=pn,l,c=Wi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ga=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fs=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,s,a,2),d("x","z","y",1,-1,t,i,-e,s,a,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function d(v,m,x,b,y,_,S,M,g,w,I){let R=_/g,C=S/w,N=_/2,z=S/2,D=M/2,k=g+1,X=w+1,H=0,it=0,Y=new F;for(let Q=0;Q<X;Q++){let nt=Q*C-z;for(let wt=0;wt<k;wt++){let Tt=wt*R-N;Y[v]=Tt*b,Y[m]=nt*y,Y[x]=D,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[x]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(wt/g),u.push(1-Q/w),H+=1}}for(let Q=0;Q<w;Q++)for(let nt=0;nt<g;nt++){let wt=f+nt+k*Q,Tt=f+nt+k*(Q+1),Z=f+(nt+1)+k*(Q+1),mt=f+(nt+1)+k*Q;l.push(wt,Tt,mt),l.push(Tt,Z,mt),it+=6}o.addGroup(p,it,I),p+=it,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fr=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gi=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,v=[],m=i/2,x=0;b(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(p,2));function b(){let _=new F,S=new F,M=0,g=(e-t)/i;for(let w=0;w<=r;w++){let I=[],R=w/r,C=R*(e-t)+t;for(let N=0;N<=s;N++){let z=N/s,D=z*l+o,k=Math.sin(D),X=Math.cos(D);S.x=C*k,S.y=-R*i+m,S.z=C*X,u.push(S.x,S.y,S.z),_.set(k,g,X).normalize(),f.push(_.x,_.y,_.z),p.push(z,1-R),I.push(d++)}v.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=v[I][w],C=v[I+1][w],N=v[I+1][w+1],z=v[I][w+1];(t>0||I!==0)&&(h.push(R,C,z),M+=3),(e>0||I!==r-1)&&(h.push(C,N,z),M+=3)}c.addGroup(x,M,0),x+=M}function y(_){let S=d,M=new rt,g=new F,w=0,I=_===!0?t:e,R=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*R,0),f.push(0,R,0),p.push(.5,.5),d++;let C=d;for(let N=0;N<=s;N++){let D=N/s*l+o,k=Math.cos(D),X=Math.sin(D);g.x=I*X,g.y=m*R,g.z=I*k,u.push(g.x,g.y,g.z),f.push(0,R,0),M.x=k*.5+.5,M.y=X*.5*R+.5,p.push(M.x,M.y),d++}for(let N=0;N<s;N++){let z=S+N,D=C+N;_===!0?h.push(D,D+1,z):h.push(D+1,D,z),w+=3}c.addGroup(x,w,_===!0?1:2),x+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Va=class n extends gi{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Or=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new F,_=new F,S=new F;for(let M=0;M<e.length;M+=3)p(e[M+0],y),p(e[M+1],_),p(e[M+2],S),l(y,_,S,b)}function l(b,y,_,S){let M=S+1,g=[];for(let w=0;w<=M;w++){g[w]=[];let I=b.clone().lerp(_,w/M),R=y.clone().lerp(_,w/M),C=M-w;for(let N=0;N<=C;N++)N===0&&w===M?g[w][N]=I:g[w][N]=I.clone().lerp(R,N/C)}for(let w=0;w<M;w++)for(let I=0;I<2*(M-w)-1;I++){let R=Math.floor(I/2);I%2===0?(f(g[w][R+1]),f(g[w+1][R]),f(g[w][R])):(f(g[w][R+1]),f(g[w+1][R+1]),f(g[w+1][R]))}}function c(b){let y=new F;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(b),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let b=new F;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let _=m(b)/2/Math.PI+.5,S=x(b)/Math.PI+.5;a.push(_,1-S)}d(),u()}function u(){for(let b=0;b<a.length;b+=6){let y=a[b+0],_=a[b+2],S=a[b+4],M=Math.max(y,_,S),g=Math.min(y,_,S);M>.9&&g<.1&&(y<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,y){let _=b*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function d(){let b=new F,y=new F,_=new F,S=new F,M=new rt,g=new rt,w=new rt;for(let I=0,R=0;I<r.length;I+=9,R+=6){b.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),_.set(r[I+6],r[I+7],r[I+8]),M.set(a[R+0],a[R+1]),g.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),S.copy(b).add(y).add(_).divideScalar(3);let C=m(S);v(M,R+0,b,C),v(g,R+2,y,C),v(w,R+4,_,C)}}function v(b,y,_,S){S<0&&b.x===1&&(a[y]=b.x-1),_.x===0&&_.z===0&&(a[y]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function x(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Wa=class n extends Or{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,s=[],r=[],a=[],o=new F,l=new _e;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(ne(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ne(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Br=class extends Yn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nl=class extends Br{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Td=new F,Ad=new F,jh=new Fu,Qh=new Fu,Kh=new Fu,zr=class extends Yn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ad.subVectors(s[0],s[1]).add(s[0]),c=Ad);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Td.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Td),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),jh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,v,m),Qh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,v,m),Kh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,v,m)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Qh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Kh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(jh.calc(l),Qh.calc(l),Kh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function cg(n,t){let e=1-n;return e*e*t}function hg(n,t){return 2*(1-n)*n*t}function ug(n,t){return n*n*t}function Ra(n,t,e,i){return cg(n,t)+hg(n,e)+ug(n,i)}function fg(n,t){let e=1-n;return e*e*e*t}function dg(n,t){let e=1-n;return 3*e*e*n*t}function pg(n,t){return 3*(1-n)*n*n*t}function mg(n,t){return n*n*n*t}function Ca(n,t,e,i,s){return fg(n,t)+dg(n,e)+pg(n,i)+mg(n,s)}var Xa=class extends Yn{constructor(t=new rt,e=new rt,i=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new rt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ca(t,s.x,r.x,a.x,o.x),Ca(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends Yn{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ca(t,s.x,r.x,a.x,o.x),Ca(t,s.y,r.y,a.y,o.y),Ca(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends Yn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends Yn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Yn{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ra(t,s.x,r.x,a.x),Ra(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Yn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ra(t,s.x,r.x,a.x),Ra(t,s.y,r.y,a.y),Ra(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Rd(o,l.x,c.x,h.x,u.x),Rd(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Ol=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:zr,CubicBezierCurve:Xa,CubicBezierCurve3:Ul,EllipseCurve:Br,LineCurve:qa,LineCurve3:Fl,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:$a,SplineCurve:Za}),Bl=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ol[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ol[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ja=class extends Bl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new qa(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ya(this.currentPoint.clone(),new rt(t,e),new rt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Xa(this.currentPoint.clone(),new rt(t,e),new rt(i,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Za(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Br(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kr=class extends Ja{constructor(t){super(t),this.uuid=Zr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ja().fromJSON(s))}return this}};function gg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=b0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Mg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let f=e;f<s;f+=e){let p=n[f],d=n[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ja(r,a,e,o,l,c,0),a}function b0(n,t,e,i,s){let r;if(s===Lg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Cd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Cd(a/i|0,n[a],n[a+1],r);return r&&Hr(r,r.next)&&(Ka(r),r=r.next),r}function Hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Hr(e,e.next)||We(e.prev,e,e.next)===0)){if(Ka(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ja(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Tg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?_g(n,i,s,r):xg(n)){t.push(l.i,n.i,c.i),Ka(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=vg(Hs(n),t),ja(n,t,e,i,s,r,2)):a===2&&yg(n,t,e,i,s,r):ja(Hs(n),t,e,i,s,r,1);break}}}function xg(n){let t=n.prev,e=n,i=n.next;if(We(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),d=i.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&Ta(s,o,r,l,a,c,d.x,d.y)&&We(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function _g(n,t,e,i){let s=n.prev,r=n,a=n.next;if(We(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),x=au(p,d,t,e,i),b=au(v,m,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=x&&_&&_.z<=b;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==a&&Ta(o,h,l,u,c,f,y.x,y.y)&&We(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=v&&_.y>=d&&_.y<=m&&_!==s&&_!==a&&Ta(o,h,l,u,c,f,_.x,_.y)&&We(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=x;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==a&&Ta(o,h,l,u,c,f,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=b;){if(_.x>=p&&_.x<=v&&_.y>=d&&_.y<=m&&_!==s&&_!==a&&Ta(o,h,l,u,c,f,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function vg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Hr(i,s)&&w0(i,e,e.next,s)&&Qa(i,s)&&Qa(s,i)&&(t.push(i.i,e.i,s.i),Ka(e),Ka(e.next),e=n=s),e=e.next}while(e!==n);return Hs(e)}function yg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cg(a,o)){let l=E0(a,o);a=Hs(a,a.next),l=Hs(l,l.next),ja(a,t,e,i,s,r,0),ja(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Mg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=b0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Rg(c))}s.sort(bg);for(let r=0;r<s.length;r++)e=Sg(s[r],e);return e}function bg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Sg(n,t){let e=wg(n,t);if(!e)return t;let i=E0(e,n);return Hs(i,i.next),Hs(e,e.next)}function wg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Hr(n,e))return e;do{if(Hr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&S0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Qa(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Eg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Eg(n,t){return We(n.prev,n,t.prev)<0&&We(t.next,n,n.next)<0}function Tg(n,t,e,i){let s=n;do s.z===0&&(s.z=au(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ag(s)}function Ag(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function au(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Rg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function S0(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ta(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&S0(n,t,e,i,s,r,a,o)}function Cg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Pg(n,t)&&(Qa(n,t)&&Qa(t,n)&&Ig(n,t)&&(We(n.prev,n,t.prev)||We(n,t.prev,t))||Hr(n,t)&&We(n.prev,n,n.next)>0&&We(t.prev,t,t.next)>0)}function We(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Hr(n,t){return n.x===t.x&&n.y===t.y}function w0(n,t,e,i){let s=fl(We(n,t,e)),r=fl(We(n,t,i)),a=fl(We(e,i,n)),o=fl(We(e,i,t));return!!(s!==r&&a!==o||s===0&&ul(n,e,t)||r===0&&ul(n,i,t)||a===0&&ul(e,n,i)||o===0&&ul(e,t,i))}function ul(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function fl(n){return n>0?1:n<0?-1:0}function Pg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&w0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Qa(n,t){return We(n.prev,n,n.next)<0?We(n,t,n.next)>=0&&We(n,n.prev,t)>=0:We(n,t,n.prev)<0||We(n,n.next,t)<0}function Ig(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function E0(n,t){let e=ou(n.i,n.x,n.y),i=ou(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Cd(n,t,e,i){let s=ou(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ka(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ou(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var lu=class{static triangulate(t,e,i=2){return gg(t,e,i)}},Fs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Pd(t),Id(i,t);let a=t.length;e.forEach(Pd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Id(i,e[l]);let o=lu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Id(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var to=class n extends ve{constructor(t=new kr([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Dg,y,_=!1,S,M,g,w;if(x){y=x.getSpacedPoints(h),_=!0,f=!1;let et=x.isCatmullRomCurve3?x.closed:!1;S=x.computeFrenetFrames(h,et),M=new F,g=new F,w=new F}f||(m=0,p=0,d=0,v=0);let I=o.extractPoints(c),R=I.shape,C=I.holes;if(!Fs.isClockWise(R)){R=R.reverse();for(let et=0,ut=C.length;et<ut;et++){let lt=C[et];Fs.isClockWise(lt)&&(C[et]=lt.reverse())}}function z(et){let lt=10000000000000001e-36,Et=et[0];for(let vt=1;vt<=et.length;vt++){let $t=vt%et.length,Nt=et[$t],ae=Nt.x-Et.x,oe=Nt.y-Et.y,ye=ae*ae+oe*oe,B=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Et.x),Math.abs(Et.y)),Ke=lt*B*B;if(ye<=Ke){et.splice($t,1),vt--;continue}Et=Nt}}z(R),C.forEach(z);let D=C.length,k=R;for(let et=0;et<D;et++){let ut=C[et];R=R.concat(ut)}function X(et,ut,lt){return ut||Wt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ut,lt)}let H=R.length;function it(et,ut,lt){let Et,vt,$t,Nt=et.x-ut.x,ae=et.y-ut.y,oe=lt.x-et.x,ye=lt.y-et.y,B=Nt*Nt+ae*ae,Ke=Nt*ye-ae*oe;if(Math.abs(Ke)>Number.EPSILON){let ee=Math.sqrt(B),De=Math.sqrt(oe*oe+ye*ye),gt=ut.x-ae/ee,$e=ut.y+Nt/ee,kt=lt.x-ye/De,Xt=lt.y+oe/De,P=((kt-gt)*ye-(Xt-$e)*oe)/(Nt*ye-ae*oe);Et=gt+Nt*P-et.x,vt=$e+ae*P-et.y;let E=Et*Et+vt*vt;if(E<=2)return new rt(Et,vt);$t=Math.sqrt(E/2)}else{let ee=!1;Nt>Number.EPSILON?oe>Number.EPSILON&&(ee=!0):Nt<-Number.EPSILON?oe<-Number.EPSILON&&(ee=!0):Math.sign(ae)===Math.sign(ye)&&(ee=!0),ee?(Et=-ae,vt=Nt,$t=Math.sqrt(B)):(Et=Nt,vt=ae,$t=Math.sqrt(B/2))}return new rt(Et/$t,vt/$t)}let Y=[];for(let et=0,ut=k.length,lt=ut-1,Et=et+1;et<ut;et++,lt++,Et++)lt===ut&&(lt=0),Et===ut&&(Et=0),Y[et]=it(k[et],k[lt],k[Et]);let Q=[],nt,wt=Y.concat();for(let et=0,ut=D;et<ut;et++){let lt=C[et];nt=[];for(let Et=0,vt=lt.length,$t=vt-1,Nt=Et+1;Et<vt;Et++,$t++,Nt++)$t===vt&&($t=0),Nt===vt&&(Nt=0),nt[Et]=it(lt[Et],lt[$t],lt[Nt]);Q.push(nt),wt=wt.concat(nt)}let Tt;if(m===0)Tt=Fs.triangulateShape(k,C);else{let et=[],ut=[];for(let lt=0;lt<m;lt++){let Et=lt/m,vt=p*Math.cos(Et*Math.PI/2),$t=d*Math.sin(Et*Math.PI/2)+v;for(let Nt=0,ae=k.length;Nt<ae;Nt++){let oe=X(k[Nt],Y[Nt],$t);zt(oe.x,oe.y,-vt),Et===0&&et.push(oe)}for(let Nt=0,ae=D;Nt<ae;Nt++){let oe=C[Nt];nt=Q[Nt];let ye=[];for(let B=0,Ke=oe.length;B<Ke;B++){let ee=X(oe[B],nt[B],$t);zt(ee.x,ee.y,-vt),Et===0&&ye.push(ee)}Et===0&&ut.push(ye)}}Tt=Fs.triangulateShape(et,ut)}let Z=Tt.length,mt=d+v;for(let et=0;et<H;et++){let ut=f?X(R[et],wt[et],mt):R[et];_?(g.copy(S.normals[0]).multiplyScalar(ut.x),M.copy(S.binormals[0]).multiplyScalar(ut.y),w.copy(y[0]).add(g).add(M),zt(w.x,w.y,w.z)):zt(ut.x,ut.y,0)}for(let et=1;et<=h;et++)for(let ut=0;ut<H;ut++){let lt=f?X(R[ut],wt[ut],mt):R[ut];_?(g.copy(S.normals[et]).multiplyScalar(lt.x),M.copy(S.binormals[et]).multiplyScalar(lt.y),w.copy(y[et]).add(g).add(M),zt(w.x,w.y,w.z)):zt(lt.x,lt.y,u/h*et)}for(let et=m-1;et>=0;et--){let ut=et/m,lt=p*Math.cos(ut*Math.PI/2),Et=d*Math.sin(ut*Math.PI/2)+v;for(let vt=0,$t=k.length;vt<$t;vt++){let Nt=X(k[vt],Y[vt],Et);zt(Nt.x,Nt.y,u+lt)}for(let vt=0,$t=C.length;vt<$t;vt++){let Nt=C[vt];nt=Q[vt];for(let ae=0,oe=Nt.length;ae<oe;ae++){let ye=X(Nt[ae],nt[ae],Et);_?zt(ye.x,ye.y+y[h-1].y,y[h-1].x+lt):zt(ye.x,ye.y,u+lt)}}}At(),Bt();function At(){let et=s.length/3;if(f){let ut=0,lt=H*ut;for(let Et=0;Et<Z;Et++){let vt=Tt[Et];He(vt[2]+lt,vt[1]+lt,vt[0]+lt)}ut=h+m*2,lt=H*ut;for(let Et=0;Et<Z;Et++){let vt=Tt[Et];He(vt[0]+lt,vt[1]+lt,vt[2]+lt)}}else{for(let ut=0;ut<Z;ut++){let lt=Tt[ut];He(lt[2],lt[1],lt[0])}for(let ut=0;ut<Z;ut++){let lt=Tt[ut];He(lt[0]+H*h,lt[1]+H*h,lt[2]+H*h)}}i.addGroup(et,s.length/3-et,0)}function Bt(){let et=s.length/3,ut=0;yt(k,ut),ut+=k.length;for(let lt=0,Et=C.length;lt<Et;lt++){let vt=C[lt];yt(vt,ut),ut+=vt.length}i.addGroup(et,s.length/3-et,1)}function yt(et,ut){let lt=et.length;for(;--lt>=0;){let Et=lt,vt=lt-1;vt<0&&(vt=et.length-1);for(let $t=0,Nt=h+m*2;$t<Nt;$t++){let ae=H*$t,oe=H*($t+1),ye=ut+Et+ae,B=ut+vt+ae,Ke=ut+vt+oe,ee=ut+Et+oe;Ht(ye,B,Ke,ee)}}}function zt(et,ut,lt){l.push(et),l.push(ut),l.push(lt)}function He(et,ut,lt){Kt(et),Kt(ut),Kt(lt);let Et=s.length/3,vt=b.generateTopUV(i,s,Et-3,Et-2,Et-1);re(vt[0]),re(vt[1]),re(vt[2])}function Ht(et,ut,lt,Et){Kt(et),Kt(ut),Kt(Et),Kt(ut),Kt(lt),Kt(Et);let vt=s.length/3,$t=b.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);re($t[0]),re($t[1]),re($t[3]),re($t[1]),re($t[2]),re($t[3])}function Kt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function re(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ng(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ol[s.type]().fromJSON(s)),new n(i,t.options)}},Dg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],v=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-u),new rt(f,1-d),new rt(v,1-x)]:[new rt(o,1-l),new rt(h,1-u),new rt(p,1-d),new rt(m,1-x)]}};function Ng(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qi=class n extends Or{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Gs=class n extends ve{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,f=new rt,p=new F,d=new F,v=new F,m=0,x=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,x=t[b+1].y-t[b].y,p.x=x*1,p.y=-m,p.z=x*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,x=t[b+1].y-t[b].y,p.x=x*1,p.y=-m,p.z=x*0,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let b=0;b<=e;b++){let y=i+b*h*s,_=Math.sin(y),S=Math.cos(y);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*_,u.y=t[M].y,u.z=t[M].x*S,a.push(u.x,u.y,u.z),f.x=b/e,f.y=M/(t.length-1),o.push(f.x,f.y);let g=l[3*M+0]*_,w=l[3*M+1],I=l[3*M+0]*S;c.push(g,w,I)}}for(let b=0;b<e;b++)for(let y=0;y<t.length-1;y++){let _=y+b*t.length,S=_,M=_+t.length,g=_+t.length+1,w=_+1;r.push(S,M,w),r.push(g,w,M)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ni=class n extends Or{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},$n=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],d=[],v=[],m=[];for(let x=0;x<h;x++){let b=x*f-a;for(let y=0;y<c;y++){let _=y*u-r;d.push(_,-b,0),v.push(0,0,1),m.push(y/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let b=0;b<o;b++){let y=b+c*x,_=b+c*(x+1),S=b+1+c*(x+1),M=b+1+c*x;p.push(y,_,M),p.push(_,S,M)}this.setIndex(p),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zn=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,p=[],d=[],v=[],m=[];for(let x=0;x<=i;x++){let b=[],y=x/i,_=a+y*o,S=t*Math.cos(_),M=Math.sqrt(t*t-S*S),g=0;x===0&&a===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let I=w/e,R=s+I*r;u.x=-M*Math.cos(R),u.y=S,u.z=M*Math.sin(R),d.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(I+g,1-y),b.push(c++)}h.push(b)}for(let x=0;x<i;x++)for(let b=0;b<e;b++){let y=h[x][b+1],_=h[x][b],S=h[x+1][b],M=h[x+1][b+1];(x!==0||a>0)&&p.push(y,_,M),(x!==i-1||l<Math.PI)&&p.push(_,S,M)}this.setIndex(p),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var eo=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new F,p=new F,d=new F;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let x=0;x<=s;x++){let b=x/s*r;p.x=(t+e*Math.cos(m))*Math.cos(b),p.y=(t+e*Math.cos(m))*Math.sin(b),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(b),f.y=t*Math.sin(b),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(x/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let x=(s+1)*v+m-1,b=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(x,b,_),l.push(b,y,_)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var no=class n extends ve{constructor(t=new $a(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new rt,h=new F,u=[],f=[],p=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(p,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),b(),x()}function m(y){h=t.getPointAt(y/e,h);let _=a.normals[y],S=a.binormals[y];for(let M=0;M<=s;M++){let g=M/s*Math.PI*2,w=Math.sin(g),I=-Math.cos(g);l.x=I*_.x+w*S.x,l.y=I*_.y+w*S.y,l.z=I*_.z+w*S.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let S=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),g=(s+1)*y+_,w=(s+1)*(y-1)+_;d.push(S,M,w),d.push(M,g,w)}}function b(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ol[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ks(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ld(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ld(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=Ks(n[e]);for(let s in i)t[s]=i[s]}return t}function Ld(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ug(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ou(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var T0={clone:Ks,merge:En},Fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fg,this.fragmentShader=Og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=Ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(s.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _e().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zl=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ds=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Vs=class extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kl=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function dl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ps=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends ps{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case iu:r=t,o=2*e-i;break;case su:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:a=t,l=2*i-e;break;case su:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(i-e)/(s-e),v=d*d,m=v*d,x=-f*m+2*f*v-f*d,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*d+1,y=(-1-p)*m+(1.5+p)*v+.5*d,_=p*m-p*v;for(let S=0;S!==o;++S)r[S]=x*a[h+S]+b*a[c+S]+y*a[l+S]+_*a[u+S];return r}},Vl=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Wl=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xl=class extends ps{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(i-e)/(s-e),v=1-d;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*d;return r}let f=o*2,p=t-1;for(let d=0;d!==o;++d){let v=a[c+d],m=a[l+d],x=p*f+d*2,b=u[x],y=u[x+1],_=t*f+d*2,S=h[_],M=h[_+1],g=zg(i,e,b,S,s);r[d]=A0(g,v,y,M,m)}return r}};function A0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Bg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function zg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=A0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Bg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),dl(t.settings)&&(i.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case Tl:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break;case eu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;dl(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;dl(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&km(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let d=0;d!==i;++d){let v=e[u+d];if(v!==e[f+d]||v!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Nd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Tl;var ms=class extends Jn{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Pa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};ql.prototype.ValueTypeName="color";var Yl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Yl.prototype.ValueTypeName="number";var $l=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},io=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Jn{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Pa;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Zl.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},R0=new Jl,jl=class{constructor(t){this.manager=t!==void 0?t:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},so=class extends Gr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tu=new _e,Ud=new F,Fd=new F,ro=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ud),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pl=new F,ml=new Nn,Ti=new F,ao=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pl,ml,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(pl,ml,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cs=new F,Od=new rt,Bd=new rt,wn=class extends ao{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ph*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Al*2*Math.atan(Math.tan(Ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Od,Bd),e.subVectors(Bd,Od)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ph*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cu=class extends ro{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}},Ws=class extends Gr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Xs=class extends ao{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hu=class extends ro{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends Gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qs=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ar=-90,Rr=1,Vr=class extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Ar,Rr,t,e);s.layers=this.layers,this.add(s);let r=new wn(Ar,Rr,t,e);r.layers=this.layers,this.add(r);let a=new wn(Ar,Rr,t,e);a.layers=this.layers,this.add(a);let o=new wn(Ar,Rr,t,e);o.layers=this.layers,this.add(o);let l=new wn(Ar,Rr,t,e);l.layers=this.layers,this.add(l);let c=new wn(Ar,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Ql=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bu="\\[\\]\\.:\\/",kg=new RegExp("["+Bu+"]","g"),zu="[^"+Bu+"]",Hg="[^"+Bu.replace("\\.","")+"]",Gg=/((?:WC+[\/:])*)/.source.replace("WC",zu),Vg=/(WCOD+)?/.source.replace("WCOD",Hg),Wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),Xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),qg=new RegExp("^"+Gg+Vg+Wg+Xg+"$"),Yg=["material","materials","bones","map"],uu=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(t){let e=qg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Yg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=uu;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hb=new Float32Array(1);var Xu=class Xu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Xu.prototype.isMatrix2=!0;var fu=Xu;function ku(n,t,e,i){let s=$g(i);switch(e){case Ru:return n*t;case oc:return n*t/s.components*s.byteLength;case lc:return n*t/s.components*s.byteLength;case _s:return n*t*2/s.components*s.byteLength;case cc:return n*t*2/s.components*s.byteLength;case Cu:return n*t*3/s.components*s.byteLength;case jn:return n*t*4/s.components*s.byteLength;case hc:return n*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fc:case pc:return Math.max(n,16)*Math.max(t,8)/4;case uc:case dc:return Math.max(n,8)*Math.max(t,8)/2;case mc:case gc:case _c:case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xc:case go:case yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Uc:case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xo:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $g(n){switch(n){case On:case wu:return{byteLength:1,components:1};case $r:case Eu:case Bn:return{byteLength:2,components:1};case rc:case ac:return{byteLength:2,components:4};case _i:case sc:case si:return{byteLength:4,components:1};case Tu:case Au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function J0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function nx(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<u.length;p++){let d=u[f],v=u[p];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,d=u.length;p<d;p++){let v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ux=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gx=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tx=`#define PI 3.141592653589793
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
} // validated`,Ax=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,$x=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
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
#endif`,t_=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,e_=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f_=`#if defined( USE_POINTS_UV )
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
#endif`,d_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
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
#endif`,x_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E_=`#ifdef USE_NORMALMAP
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
#endif`,T_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H_=`float getShadowMask() {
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
}`,G_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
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
}`,cv=`#if DEPTH_PACKING == 3200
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
}`,hv=`#define DISTANCE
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
}`,uv=`#define DISTANCE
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,xv=`uniform vec3 diffuse;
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
}`,_v=`#define LAMBERT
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
}`,vv=`#define LAMBERT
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
}`,yv=`#define MATCAP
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
}`,Mv=`#define MATCAP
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
}`,bv=`#define NORMAL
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
}`,Sv=`#define NORMAL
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
}`,wv=`#define PHONG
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
}`,Ev=`#define PHONG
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
}`,Tv=`#define STANDARD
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
}`,Av=`#define STANDARD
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
}`,Rv=`#define TOON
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
}`,Cv=`#define TOON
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
}`,Pv=`uniform float size;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Dv=`uniform vec3 color;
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
}`,Nv=`uniform float rotation;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:ix,alphahash_pars_fragment:sx,alphamap_fragment:rx,alphamap_pars_fragment:ax,alphatest_fragment:ox,alphatest_pars_fragment:lx,aomap_fragment:cx,aomap_pars_fragment:hx,batching_pars_vertex:ux,batching_vertex:fx,begin_vertex:dx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:xx,clipping_planes_fragment:_x,clipping_planes_pars_fragment:vx,clipping_planes_pars_vertex:yx,clipping_planes_vertex:Mx,color_fragment:bx,color_pars_fragment:Sx,color_pars_vertex:wx,color_vertex:Ex,common:Tx,defaultnormal_vertex:Ax,displacementmap_pars_vertex:Rx,displacementmap_vertex:Cx,emissivemap_fragment:Px,emissivemap_pars_fragment:Ix,colorspace_fragment:Lx,colorspace_pars_fragment:Dx,envmap_fragment:Nx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Fx,envmap_pars_vertex:Ox,envmap_physical_pars_fragment:$x,envmap_vertex:Bx,fog_vertex:zx,fog_pars_vertex:kx,fog_fragment:Hx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Wx,lights_lambert_fragment:Xx,lights_lambert_pars_fragment:qx,lights_pars_begin:Yx,lights_toon_fragment:Zx,lights_toon_pars_fragment:Jx,lights_phong_fragment:jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:Kx,lights_physical_pars_fragment:t_,lights_fragment_begin:e_,lights_fragment_maps:n_,lights_fragment_end:i_,lightprobes_pars_fragment:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:o_,logdepthbuf_vertex:l_,map_fragment:c_,map_pars_fragment:h_,map_particle_fragment:u_,map_particle_pars_fragment:f_,metalnessmap_fragment:d_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:x_,morphtarget_pars_vertex:__,morphtarget_vertex:v_,normal_fragment_begin:y_,normal_fragment_maps:M_,normal_pars_fragment:b_,normal_pars_vertex:S_,normal_vertex:w_,normalmap_pars_fragment:E_,clearcoat_normal_fragment_begin:T_,clearcoat_normal_fragment_maps:A_,clearcoat_pars_fragment:R_,iridescence_pars_fragment:C_,opaque_fragment:P_,packing:I_,premultiplied_alpha_fragment:L_,project_vertex:D_,dithering_fragment:N_,dithering_pars_fragment:U_,roughnessmap_fragment:F_,roughnessmap_pars_fragment:O_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:z_,shadowmap_vertex:k_,shadowmask_pars_fragment:H_,skinbase_vertex:G_,skinning_pars_vertex:V_,skinning_vertex:W_,skinnormal_vertex:X_,specularmap_fragment:q_,specularmap_pars_fragment:Y_,tonemapping_fragment:$_,tonemapping_pars_fragment:Z_,transmission_fragment:J_,transmission_pars_fragment:j_,uv_pars_fragment:Q_,uv_pars_vertex:K_,uv_vertex:tv,worldpos_vertex:ev,background_vert:nv,background_frag:iv,backgroundCube_vert:sv,backgroundCube_frag:rv,cube_vert:av,cube_frag:ov,depth_vert:lv,depth_frag:cv,distance_vert:hv,distance_frag:uv,equirect_vert:fv,equirect_frag:dv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:xv,meshlambert_vert:_v,meshlambert_frag:vv,meshmatcap_vert:yv,meshmatcap_frag:Mv,meshnormal_vert:bv,meshnormal_frag:Sv,meshphong_vert:wv,meshphong_frag:Ev,meshphysical_vert:Tv,meshphysical_frag:Av,meshtoon_vert:Rv,meshtoon_frag:Cv,points_vert:Pv,points_frag:Iv,shadow_vert:Lv,shadow_frag:Dv,sprite_vert:Nv,sprite_frag:Uv},bt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Di={basic:{uniforms:En([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:En([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:En([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:En([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:En([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new It(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:En([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:En([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:En([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:En([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:En([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:En([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:En([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:En([bt.lights,bt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Di.physical={uniforms:En([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Gc={r:0,b:0,g:0},Fv=new _e,j0=new qt;j0.set(-1,0,0,0,1,0,0,0,1);function Ov(n,t,e,i,s,r){let a=new It(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function p(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let _=b.backgroundBlurriness>0;y=t.get(y,_)}return y}function d(b){let y=!1,_=p(b);_===null?m(a,o):_&&_.isColor&&(m(_,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,y){let _=p(y);_&&_.isCubeTexture?(c===void 0&&(c=new Ue(new fs(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Ks(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(j0),c.material.toneMapped=he.getTransfer(_.colorSpace)!==Re,(h!==_||u!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ue(new $n(2,2),new nn({name:"BackgroundMaterial",uniforms:Ks(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,y){b.getRGB(Gc,Ou(n)),e.buffers.color.setClear(Gc.r,Gc.g,Gc.b,y,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:d,addToRenderList:v,dispose:x}}function Bv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(C,N,z,D,k){let X=!1,H=u(C,D,z,N);r!==H&&(r=H,c(r.object)),X=p(C,D,z,k),X&&d(C,D,z,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(C,N,z,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,N,z,D){let k=D.wireframe===!0,X=i[N.id];X===void 0&&(X={},i[N.id]=X);let H=C.isInstancedMesh===!0?C.id:0,it=X[H];it===void 0&&(it={},X[H]=it);let Y=it[z.id];Y===void 0&&(Y={},it[z.id]=Y);let Q=Y[k];return Q===void 0&&(Q=f(l()),Y[k]=Q),Q}function f(C){let N=[],z=[],D=[];for(let k=0;k<e;k++)N[k]=0,z[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:D,object:C,attributes:{},index:null}}function p(C,N,z,D){let k=r.attributes,X=N.attributes,H=0,it=z.getAttributes();for(let Y in it)if(it[Y].location>=0){let nt=k[Y],wt=X[Y];if(wt===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(wt=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(wt=C.instanceColor)),nt===void 0||nt.attribute!==wt||wt&&nt.data!==wt.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function d(C,N,z,D){let k={},X=N.attributes,H=0,it=z.getAttributes();for(let Y in it)if(it[Y].location>=0){let nt=X[Y];nt===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor));let wt={};wt.attribute=nt,nt&&nt.data&&(wt.data=nt.data),k[Y]=wt,H++}r.attributes=k,r.attributesNum=H,r.index=D}function v(){let C=r.newAttributes;for(let N=0,z=C.length;N<z;N++)C[N]=0}function m(C){x(C,0)}function x(C,N){let z=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;z[C]=1,D[C]===0&&(n.enableVertexAttribArray(C),D[C]=1),k[C]!==N&&(n.vertexAttribDivisor(C,N),k[C]=N)}function b(){let C=r.newAttributes,N=r.enabledAttributes;for(let z=0,D=N.length;z<D;z++)N[z]!==C[z]&&(n.disableVertexAttribArray(z),N[z]=0)}function y(C,N,z,D,k,X,H){H===!0?n.vertexAttribIPointer(C,N,z,k,X):n.vertexAttribPointer(C,N,z,D,k,X)}function _(C,N,z,D){v();let k=D.attributes,X=z.getAttributes(),H=N.defaultAttributeValues;for(let it in X){let Y=X[it];if(Y.location>=0){let Q=k[it];if(Q===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let nt=Q.normalized,wt=Q.itemSize,Tt=t.get(Q);if(Tt===void 0)continue;let Z=Tt.buffer,mt=Tt.type,At=Tt.bytesPerElement,Bt=mt===n.INT||mt===n.UNSIGNED_INT||Q.gpuType===sc;if(Q.isInterleavedBufferAttribute){let yt=Q.data,zt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,He=Q.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Ht=0;Ht<Y.locationSize;Ht++)x(Y.location+Ht,yt.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ht=0;Ht<Y.locationSize;Ht++)m(Y.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ht=0;Ht<Y.locationSize;Ht++)y(Y.location+Ht,wt/Y.locationSize,mt,nt,zt*At,(He+wt/Y.locationSize*Ht)*At,Bt)}else{if(Q.isInstancedBufferAttribute){for(let yt=0;yt<Y.locationSize;yt++)x(Y.location+yt,Q.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let yt=0;yt<Y.locationSize;yt++)m(Y.location+yt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let yt=0;yt<Y.locationSize;yt++)y(Y.location+yt,wt/Y.locationSize,mt,nt,wt*At,wt/Y.locationSize*yt*At,Bt)}}else if(H!==void 0){let nt=H[it];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(Y.location,nt);break;case 3:n.vertexAttrib3fv(Y.location,nt);break;case 4:n.vertexAttrib4fv(Y.location,nt);break;default:n.vertexAttrib1fv(Y.location,nt)}}}}b()}function S(){I();for(let C in i){let N=i[C];for(let z in N){let D=N[z];for(let k in D){let X=D[k];for(let H in X)h(X[H].object),delete X[H];delete D[k]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let N=i[C.id];for(let z in N){let D=N[z];for(let k in D){let X=D[k];for(let H in X)h(X[H].object),delete X[H];delete D[k]}}delete i[C.id]}function g(C){for(let N in i){let z=i[N];for(let D in z){let k=z[D];if(k[C.id]===void 0)continue;let X=k[C.id];for(let H in X)h(X[H].object),delete X[H];delete k[C.id]}}}function w(C){for(let N in i){let z=i[N],D=C.isInstancedMesh===!0?C.id:0,k=z[D];if(k!==void 0){for(let X in k){let H=k[X];for(let it in H)h(H[it].object),delete H[it];delete k[X]}delete z[D],Object.keys(z).length===0&&delete i[N]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function zv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==jn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==On&&g!==si&&!w&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,maxSamples:S,samples:M}}function Hv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new di,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,x=n.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,y=b*4,_=x.clippingState||null;l.value=_,_=h(d,f,y,p);for(let S=0;S!==y;++S)_[S]=e[S];x.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,d){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,d!==!0||m===null){let x=p+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,_=p;y!==v;++y,_+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Mo=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fs(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:$s});r.uniforms.tEquirect.value=e;let a=new Ue(s,r),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=vn),new Vr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},C0=256,Gv=3,Vv=20,Q0=256,K0=16,Wv=3,Xv=new F,qv=new It,jr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new Ue(new fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Xv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(qv));let m=new Vr(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=I0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(C0,y0(t))}_fromTexture(t,e){t.mapping===js||t.mapping===Yr?this._setSize(t.image.length===0?C0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=P0(t,!1,!1),i=Math.log2(t)-Gv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=P0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===js||t.mapping===Yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=I0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yv(),this._integrationMaterial=$v());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/K0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Wv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Q0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function P0(n,t,e){return new Mo(n,{minFilter:xi,generateMipmaps:t,type:Bn,colorSpace:Ia,depthBuffer:e})}function bo(n,t,e){return new nn({name:n,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:an,blending:$s,depthTest:!1,depthWrite:!1})}function Yv(){return bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Q0}u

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
	`)}function $v(){return bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:K0}},`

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
	`)}function Zv(){return bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vv}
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
	`)}function I0(){return bo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function L0(){return bo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===ec||p===nc)if(t.has(f)){let d=t.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let v=new Mo(d.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===ec||p===nc,v=p===js||p===Yr;if(d||v){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new jr(n)),m=d?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return d&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new jr(n)),m=d?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===ec?f.mapping=js:p===nc&&(f.mapping=Yr),f}function l(f){let p=0,d=6;for(let v=0;v<d;v++)f[v]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function jv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Aa("WebGLRenderer: "+i+" extension not supported."),s}}}function Qv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(d){let v=d.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function u(d){let v=d.index,m=d.attributes.position,x=0;if(m===void 0)return;let b=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?Ba:Oa,_=new y(Math.ceil(b/3)*6,1),S=_.array;if(v!==null){let g=v.array;x=v.version;for(let w=0,I=0;w<b;w+=3){let R=g[w+0],C=g[w+1],N=g[w+2];S[I++]=R,S[I++]=C,S[I++]=C,S[I++]=N,S[I++]=N,S[I++]=R}}else{x=m.version;for(let g=0,w=0;g<b;g+=3){let I=g+0,R=g+1,C=g+2;S[w++]=I,S[w++]=R,S[w++]=R,S[w++]=C,S[w++]=C,S[w++]=I}}_.version=x;let M=r.get(d);M&&t.remove(M),r.set(d,_)}function f(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Kv(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,u*a,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let v=0;for(let m=0;m<p;m++)v+=f[m];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function e1(n,t,e){let i=new WeakMap,s=new Le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let I=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;p===!0&&(y=1),d===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*S*4*u),g=new Na(M,_,S,u);g.type=si,g.needsUpdate=!0;let w=y*4;for(let R=0;R<u;R++){let C=m[R],N=x[R],z=b[R],D=_*S*4*R;for(let k=0;k<C.count;k++){let X=k*w;p===!0&&(s.fromBufferAttribute(C,k),M[D+X+0]=s.x,M[D+X+1]=s.y,M[D+X+2]=s.z,M[D+X+3]=0),d===!0&&(s.fromBufferAttribute(N,k),M[D+X+4]=s.x,M[D+X+5]=s.y,M[D+X+6]=s.z,M[D+X+7]=0),v===!0&&(s.fromBufferAttribute(z,k),M[D+X+8]=s.x,M[D+X+9]=s.y,M[D+X+10]=s.z,M[D+X+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new rt(_,S)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function n1(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var i1={[xu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[co]:"ACES_FILMIC_TONE_MAPPING",[Mu]:"AGX_TONE_MAPPING",[bu]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function s1(n,t,e,i,s,r){let a=new mn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ve;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ue(h,u),p=new Xs(-1,1,1,-1,0,1),d=null,v=null,m=!1,x,b=null,y=[],_=!1;this.setSize=function(S,M){a.setSize(S,M),o!==null&&o.setSize(S,M),l!==null&&l.setSize(S,M);for(let g=0;g<y.length;g++){let w=y[g];w.setSize&&w.setSize(S,M)}},this.setEffects=function(S){y=S,_=y.length>0&&y[0].isRenderPass===!0;let M=a.width,g=a.height;y.length>0&&o===null&&(o=new mn(M,g,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(M,g,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&y.some(I=>I.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new mi(M,g),r===!0&&(c.format=Yi,c.type=Qs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let I=0;I<y.length;I++){let R=y[I];R.setSize&&R.setSize(M,g),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,M){if(m||S.toneMapping===ii&&y.length===0)return!1;if(b=M,M!==null){let g=M.width,w=M.height;(a.width!==g||a.height!==w)&&this.setSize(g,w)}return _===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=ii,!0},this.hasRenderPass=function(){return _},this.end=function(S,M){S.toneMapping=x,m=!0;let g=a,w=o;for(let I=0;I<y.length;I++){let R=y[I];R.enabled!==!1&&(R.render(S,w,g,M),R.needsSwap!==!1&&(g=w,w=w===o?l:o))}if(d!==S.outputColorSpace||v!==S.toneMapping){d=S.outputColorSpace,v=S.toneMapping,u.defines={},he.getTransfer(d)===Re&&(u.defines.SRGB_TRANSFER="");let I=i1[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,S.setRenderTarget(b),S.render(f,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var tp=new Un,ep=new mi(1,1),np=new Ha(1),ip=new Na,sp=new Pl,rp=new ka,D0=[],N0=[],U0=new Float32Array(16),F0=new Float32Array(9),O0=new Float32Array(4);function Qr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=D0[s];if(r===void 0&&(r=new Float32Array(s),D0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Xc(n,t){let e=N0[t];e===void 0&&(e=new Int32Array(t),N0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function r1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function a1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),ln(e,t)}}function o1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),ln(e,t)}}function l1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),ln(e,t)}}function c1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;O0.set(i),n.uniformMatrix2fv(this.addr,!1,O0),ln(e,i)}}function h1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;F0.set(i),n.uniformMatrix3fv(this.addr,!1,F0),ln(e,i)}}function u1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;U0.set(i),n.uniformMatrix4fv(this.addr,!1,U0),ln(e,i)}}function f1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function d1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),ln(e,t)}}function p1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),ln(e,t)}}function m1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),ln(e,t)}}function g1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function x1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),ln(e,t)}}function _1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),ln(e,t)}}function v1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),ln(e,t)}}function qc(n){return n.version===0&&(n.compareFunction=Lu,n.needsUpdate=!0),n}function y1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=qc(ep):r=tp,e.setTexture2D(t||r,s)}function M1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sp,s)}function b1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=qc(np):r=rp,e.setTextureCube(t||r,s)}function S1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ip,s)}function w1(n){switch(n){case 5126:return r1;case 35664:return a1;case 35665:return o1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return x1;case 36295:return _1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return S1}}function E1(n,t){n.uniform1fv(this.addr,t)}function T1(n,t){let e=Qr(t,this.size,2);n.uniform2fv(this.addr,e)}function A1(n,t){let e=Qr(t,this.size,3);n.uniform3fv(this.addr,e)}function R1(n,t){let e=Qr(t,this.size,4);n.uniform4fv(this.addr,e)}function C1(n,t){let e=Qr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function P1(n,t){let e=Qr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function I1(n,t){let e=Qr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function L1(n,t){n.uniform1iv(this.addr,t)}function D1(n,t){n.uniform2iv(this.addr,t)}function N1(n,t){n.uniform3iv(this.addr,t)}function U1(n,t){n.uniform4iv(this.addr,t)}function F1(n,t){n.uniform1uiv(this.addr,t)}function O1(n,t){n.uniform2uiv(this.addr,t)}function B1(n,t){n.uniform3uiv(this.addr,t)}function z1(n,t){n.uniform4uiv(this.addr,t)}function k1(n,t,e){let i=this.cache,s=t.length,r=Xc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=qc(ep):a=tp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function H1(n,t,e){let i=this.cache,s=t.length,r=Xc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sp,r[a])}function G1(n,t,e){let i=this.cache,s=t.length,r=Xc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=qc(np):a=rp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function V1(n,t,e){let i=this.cache,s=t.length,r=Xc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ip,r[a])}function W1(n){switch(n){case 5126:return E1;case 35664:return T1;case 35665:return A1;case 35666:return R1;case 35674:return C1;case 35675:return P1;case 35676:return I1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return N1;case 35669:case 35673:return U1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return V1}}var $u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=w1(e.type)}},Zu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W1(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},qu=/(\w+)(\])?(\[|\.)?/g;function B0(n,t){n.seq.push(t),n.map[t.id]=t}function X1(n,t,e){let i=n.name,s=i.length;for(qu.lastIndex=0;;){let r=qu.exec(i),a=qu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){B0(e,c===void 0?new $u(o,n,t):new Zu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Ju(o),B0(e,u)),e=u}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);X1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function z0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var q1=37297,Y1=0;function $1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var k0=new qt;function Z1(n){he._getMatrix(k0,he.workingColorSpace,n);let t=`mat3( ${k0.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case La:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function H0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$1(n.getShaderSource(t),o)}else return r}function J1(n,t){let e=Z1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var j1={[xu]:"Linear",[_u]:"Reinhard",[vu]:"Cineon",[co]:"ACESFilmic",[Mu]:"AgX",[bu]:"Neutral",[yu]:"Custom"};function Q1(n,t){let e=j1[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new F;function K1(){he.getLuminanceCoefficients(Vc);let n=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ty(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function ey(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ny(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function yo(n){return n!==""}function G0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function V0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(n){return n.replace(iy,sy)}function sy(n,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ju(e)}var ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function W0(n){return n.replace(ry,ay)}function ay(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function X0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var oy={[Ys]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function ly(n){return oy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cy={[Yr]:"ENVMAP_MODE_REFRACTION"};function hy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uy={[tc]:"ENVMAP_BLENDING_MULTIPLY",[s0]:"ENVMAP_BLENDING_MIX",[r0]:"ENVMAP_BLENDING_ADD"};function fy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":uy[n.combine]||"ENVMAP_BLENDING_NONE"}function dy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ly(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hy(e),u=fy(e),f=ty(e),p=ey(r),d=s.createProgram(),v,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(v=[X0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[X0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?jt.tonemapping_pars_fragment:"",e.toneMapping!==ii?Q1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,J1("linearToOutputTexel",e.outputColorSpace),K1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),a=ju(a),a=G0(a,e),a=V0(a,e),o=ju(o),o=G0(o,e),o=V0(o,e),a=W0(a),o=W0(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=x+v+a,y=x+m+o,_=z0(s,s.VERTEX_SHADER,b),S=z0(s,s.FRAGMENT_SHADER,y);s.attachShader(d,_),s.attachShader(d,S),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(R){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(S)||"",D=C.trim(),k=N.trim(),X=z.trim(),H=!0,it=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,_,S);else{let Y=H0(s,_,"vertex"),Q=H0(s,S,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+Y+`
`+Q)}else D!==""?Gt("WebGLProgram: Program Info Log:",D):(k===""||X==="")&&(it=!1);it&&(R.diagnostics={runnable:H,programLog:D,vertexShader:{log:k,prefix:v},fragmentShader:{log:X,prefix:m}})}s.deleteShader(_),s.deleteShader(S),g=new Jr(s,d),w=ny(s,d)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(d,q1)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y1++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=S,this}var py=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ku(t),e.set(t,i)),i}},Ku=class{constructor(t){this.id=py++,this.code=t,this.usedTimes=0}};function my(n){return n===_s||n===go||n===xo}function gy(n,t,e,i,s,r){let a=new Ua,o=new Qu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function d(g,w,I,R,C,N){let z=R.fog,D=C.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||k,X),it=f[g.type],Y=i.precision;g.precision!==null&&(Y=i.getMaxPrecision(g.precision),Y!==g.precision&&Gt("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,nt=Q!==void 0?Q.length:0,wt=0;D.morphAttributes.position!==void 0&&(wt=1),D.morphAttributes.normal!==void 0&&(wt=2),D.morphAttributes.color!==void 0&&(wt=3);let Tt,Z,mt,At;if(it){let Mt=Di[it];Tt=Mt.vertexShader,Z=Mt.fragmentShader}else{Tt=g.vertexShader,Z=g.fragmentShader;let Mt=o.getVertexShaderStage(g),Ce=o.getFragmentShaderStage(g);o.update(g,Mt,Ce),mt=Mt.id,At=Ce.id}let Bt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),zt=C.isInstancedMesh===!0,He=C.isBatchedMesh===!0,Ht=!!g.map,Kt=!!g.matcap,re=!!H,et=re&&H.isPMREMTexture===!0,ut=!!g.aoMap,lt=!!g.lightMap,Et=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,$t=!!g.displacementMap,Nt=!!g.emissiveMap,ae=!!g.metalnessMap,oe=!!g.roughnessMap,ye=g.anisotropy>0,B=g.clearcoat>0,Ke=g.diffuseRoughness>0,ee=g.dispersion>0,De=g.retroreflectivity>0,gt=g.iridescence>0,$e=g.sheen>0,kt=g.transmission>0,Xt=ye&&!!g.anisotropyMap,P=B&&!!g.clearcoatMap,E=B&&!!g.clearcoatNormalMap,V=B&&!!g.clearcoatRoughnessMap,st=Ke&&!!g.diffuseRoughnessMap,tt=gt&&!!g.iridescenceMap,ct=gt&&!!g.iridescenceThicknessMap,xt=$e&&!!g.sheenColorMap,J=$e&&!!g.sheenRoughnessMap,j=!!g.specularMap,ft=!!g.specularColorMap,U=!!g.specularIntensityMap,K=kt&&!!g.transmissionMap,$=kt&&!!g.thicknessMap,dt=!!g.gradientMap,ot=!!g.alphaMap,ht=g.alphaTest>0,Ut=!!g.alphaHash,Jt=!!g.extensions,at=ii;g.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(at=n.toneMapping);let Ft=et?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Zt={shaderID:it,shaderType:g.type,shaderName:g.name,vertexShader:Tt,fragmentShader:Z,defines:g.defines,customVertexShaderID:mt,customFragmentShaderID:At,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:He,batchingColor:He&&C._colorsTexture!==null,instancing:zt,instancingColor:zt&&C.instanceColor!==null,instancingMorph:zt&&C.morphTexture!==null,outputColorSpace:Bt===null?n.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ht,matcap:Kt,envMap:re,envMapMode:re&&H.mapping,envMapPMREM:et,envMapMaxLod:et?Ft.length-1:null,envMapSize:et?Ft[0].width:null,aoMap:ut,lightMap:lt,bumpMap:Et,normalMap:vt,displacementMap:$t,emissiveMap:Nt,normalMapObjectSpace:vt&&g.normalMapType===l0,normalMapTangentSpace:vt&&g.normalMapType===_o,packedNormalMap:vt&&g.normalMapType===_o&&my(g.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:ye,anisotropyMap:Xt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:Ke,diffuseRoughnessMap:st,dispersion:ee,retroreflection:De,iridescence:gt,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:$e,sheenColorMap:xt,sheenRoughnessMap:J,specularMap:j,specularColorMap:ft,specularIntensityMap:U,transmission:kt,transmissionMap:K,thicknessMap:$,gradientMap:dt,opaque:g.transparent===!1&&g.blending===Xr&&g.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:Ut,combine:g.combine,mapUv:Ht&&p(g.map.channel),aoMapUv:ut&&p(g.aoMap.channel),lightMapUv:lt&&p(g.lightMap.channel),bumpMapUv:Et&&p(g.bumpMap.channel),normalMapUv:vt&&p(g.normalMap.channel),displacementMapUv:$t&&p(g.displacementMap.channel),emissiveMapUv:Nt&&p(g.emissiveMap.channel),metalnessMapUv:ae&&p(g.metalnessMap.channel),roughnessMapUv:oe&&p(g.roughnessMap.channel),anisotropyMapUv:Xt&&p(g.anisotropyMap.channel),clearcoatMapUv:P&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(g.sheenRoughnessMap.channel),specularMapUv:j&&p(g.specularMap.channel),specularColorMapUv:ft&&p(g.specularColorMap.channel),specularIntensityMapUv:U&&p(g.specularIntensityMap.channel),transmissionMapUv:K&&p(g.transmissionMap.channel),thicknessMapUv:$&&p(g.thicknessMap.channel),alphaMapUv:ot&&p(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||ye),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Ht||ot),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:wt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Ht&&g.map.isVideoTexture===!0&&he.getTransfer(g.map.colorSpace)===Re,decodeVideoTextureEmissive:Nt&&g.emissiveMap.isVideoTexture===!0&&he.getTransfer(g.emissiveMap.colorSpace)===Re,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===gn,flipSided:g.side===an,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Jt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&g.extensions.multiDraw===!0||He)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function v(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)w.push(I),w.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(w,g),x(w,g),w.push(n.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function m(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function x(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let w=f[g.type],I;if(w){let R=Di[w];I=T0.clone(R.uniforms)}else I=g.uniforms;return I}function y(g,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new dy(n,w,g,s),c.push(I),h.set(w,I)),I}function _(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){o.remove(g)}function M(){o.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:b,acquireProgram:y,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:M}}function xy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function _y(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function q0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Y0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,v,m,x){let b=n[t];return b===void 0?(b={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:x},n[t]=b):(b.id=f.id,b.object=f,b.geometry=p,b.material=d,b.materialVariant=a(f),b.groupOrder=v,b.renderOrder=f.renderOrder,b.z=m,b.group=x),t++,b}function l(f,p,d,v,m,x,b){b.reversedDepth===!0&&(m=-m);let y=o(f,p,d,v,m,x);d.transmission>0?i.push(y):d.transparent===!0?s.push(y):e.push(y)}function c(f,p,d,v,m,x){let b=o(f,p,d,v,m,x);d.transmission>0?i.unshift(b):d.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,p){e.length>1&&e.sort(f||_y),i.length>1&&i.sort(p||q0),s.length>1&&s.sort(p||q0)}function u(){for(let f=t,p=n.length;f<p;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function vy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Y0,n.set(i,[a])):s>=r.length?(a=new Y0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function yy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new It};break;case"SpotLight":e={position:new F,direction:new F,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function My(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var by=0;function Sy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function wy(n){let t=new yy,e=My(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new _e,a=new _e;function o(c){let h=0,u=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,d=0,v=0,m=0,x=0,b=0,y=0,_=0,S=0,M=0,g=0,w=0,I=0,R=0;c.sort(Sy);for(let N=0,z=c.length;N<z;N++){let D=c[N],k=D.color,X=D.intensity,H=D.distance,it=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===_s?it=D.shadow.map.texture:it=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*X,u+=k.g*X,f+=k.b*X;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],X);R++}else if(D.isSunLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Q=D.shadow,nt=e.get(D);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[d]=nt,i.sunShadowMap[d]=it;let wt=Q.getViewportCount();for(let Tt=0;Tt<wt;Tt++)i.sunShadowMatrix[v+Tt]=Q.getMatrix(Tt),i.sunShadowCascade[v+Tt]=Q._cascadeData[Tt];v+=wt,d++}i.sun[p]=Y,p++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Q=D.shadow,nt=e.get(D);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,i.directionalShadow[m]=nt,i.directionalShadowMap[m]=it,i.directionalShadowMatrix[m]=D.shadow.matrix,S++}i.directional[m]=Y,m++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(k).multiplyScalar(X),Y.distance=H,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[b]=Y;let Q=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,Q.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[b]=Q.matrix,D.castShadow){let nt=e.get(D);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,i.spotShadow[b]=nt,i.spotShadowMap[b]=it,g++}b++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(k).multiplyScalar(X),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=Y,y++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let Q=D.shadow,nt=e.get(D);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,nt.shadowCameraNear=Q.camera.near,nt.shadowCameraFar=Q.camera.far,i.pointShadow[x]=nt,i.pointShadowMap[x]=it,i.pointShadowMatrix[x]=D.shadow.matrix,M++}i.point[x]=Y,x++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(X),Y.groundColor.copy(D.groundColor).multiplyScalar(X),i.hemi[_]=Y,_++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==x||C.spotLength!==b||C.rectAreaLength!==y||C.hemiLength!==_||C.numSunShadows!==d||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==g||C.numSpotMaps!==w||C.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=m,i.spot.length=b,i.rectArea.length=y,i.point.length=x,i.hemi.length=_,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,C.sunLength=p,C.directionalLength=m,C.pointLength=x,C.spotLength=b,C.rectAreaLength=y,C.hemiLength=_,C.numSunShadows=d,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=g,C.numSpotMaps=w,C.numLightProbes=R,i.version=by++)}function l(c,h){let u=0,f=0,p=0,d=0,v=0,m=0,x=h.matrixWorldInverse;for(let b=0,y=c.length;b<y;b++){let _=c[b];if(_.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),f++}else if(_.isSpotLight){let S=i.spot[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),d++}else if(_.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(x),p++}else if(_.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:i}}function $0(n){let t=new wy(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ey(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $0(n),t.set(s,[o])):r>=a.length?(o=new $0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ay=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ry=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Cy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Z0=new _e,vo=new F,Yu=new F;function Py(n,t,e){let i=new us,s=new rt,r=new rt,a=new Le,o=new kl,l=new Hl,c={},h=e.maxTextureSize,u={[Ii]:an,[an]:Ii,[gn]:gn},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Ty,fragmentShader:Ay}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new ve;d.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ue(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let x=this.type;this.render=function(M,g,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Hd&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending($s),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=x!==this.type;z&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=M.length;D<k;D++){let X=M[D],H=X.shadow;if(H===void 0){Gt("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let it=H.getFrameExtents();s.multiply(it),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,H.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Wr){if(X.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new mn(s.x,s.y,{format:_s,type:Bn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new mi(s.x,s.y,si),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=Wi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=pn,H.map.depthTexture.magFilter=pn}else X.isPointLight?(H.map=new Mo(s.x),H.map.depthTexture=new Ha(s.x,_i)):(H.map=new mn(s.x,s.y),H.map.depthTexture=new mi(s.x,s.y,_i)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=Wi,this.type===Ys?(H.map.depthTexture.compareFunction=Y?Iu:Pu,H.map.depthTexture.minFilter=vn,H.map.depthTexture.magFilter=vn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=pn,H.map.depthTexture.magFilter=pn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,w);let nt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let wt=0;wt<Q;wt++){let Tt=H.getCamera(wt);if(X.isPointLight){let Z=H.camera,mt=H.matrix,At=X.distance||Z.far;At!==Z.far&&(Z.far=At,Z.updateProjectionMatrix()),vo.setFromMatrixPosition(X.matrixWorld),Z.position.copy(vo),Yu.copy(Z.position),Yu.add(Ry[wt]),Z.up.copy(Cy[wt]),Z.lookAt(Yu),Z.updateMatrixWorld(),mt.makeTranslation(-vo.x,-vo.y,-vo.z),Z0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Z0,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,wt),n.clear();else{wt===0&&(n.setRenderTarget(H.map),n.clear());let Z=H.getViewport(wt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}i=H.getFrustum(wt),_(g,w,Tt,X,nt,this.type)}H.isPointLightShadow!==!0&&this.type===Wr&&b(H,w),H.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(I,R,C)};function b(M,g){let w=t.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new mn(s.x,s.y,{format:_s,type:Bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(g,null,w,f,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(g,null,w,p,v,null)}function y(M,g,w,I){let R=null,C=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)R=C;else if(R=w.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=R.uuid,z=g.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let k=D[z];k===void 0&&(k=R.clone(),D[z]=k,g.addEventListener("dispose",S)),R=k}if(R.visible=g.visible,R.wireframe=g.wireframe,I===Wr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=w}return R}function _(M,g,w,I,R,C){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Wr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let D=t.update(M),k=M.material;if(Array.isArray(k)){let X=D.groups;for(let H=0,it=X.length;H<it;H++){let Y=X[H],Q=k[Y.materialIndex];if(Q&&Q.visible){let nt=y(M,Q,I,C);M.onBeforeShadow(n,M,g,w,D,nt,Y),n.renderBufferDirect(w,null,D,nt,M,Y),M.onAfterShadow(n,M,g,w,D,nt,Y)}}}else if(k.visible){let X=y(M,k,I,C);M.onBeforeShadow(n,M,g,w,D,X,null),n.renderBufferDirect(w,null,D,X,M,null),M.onAfterShadow(n,M,g,w,D,X,null)}}let z=M.children;for(let D=0,k=z.length;D<k;D++)_(z[D],g,w,I,R,C)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let I=c[w],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Iy(n,t){function e(){let U=!1,K=new Le,$=null,dt=new Le(0,0,0,0);return{setMask:function(ot){$!==ot&&!U&&(n.colorMask(ot,ot,ot,ot),$=ot)},setLocked:function(ot){U=ot},setClear:function(ot,ht,Ut,Jt,at){at===!0&&(ot*=Jt,ht*=Jt,Ut*=Jt),K.set(ot,ht,Ut,Jt),dt.equals(K)===!1&&(n.clearColor(ot,ht,Ut,Jt),dt.copy(K))},reset:function(){U=!1,$=null,dt.set(-1,0,0,0)}}}function i(){let U=!1,K=!1,$=null,dt=null,ot=null;return{setReversed:function(ht){if(K!==ht){let Ut=t.get("EXT_clip_control");ht?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),K=ht;let Jt=ot;ot=null,this.setClear(Jt)}},getReversed:function(){return K},setTest:function(ht){ht?yt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(ht){$!==ht&&!U&&(n.depthMask(ht),$=ht)},setFunc:function(ht){if(K&&(ht=v0[ht]),dt!==ht){switch(ht){case _l:n.depthFunc(n.NEVER);break;case vl:n.depthFunc(n.ALWAYS);break;case yl:n.depthFunc(n.LESS);break;case Pr:n.depthFunc(n.LEQUAL);break;case Ml:n.depthFunc(n.EQUAL);break;case bl:n.depthFunc(n.GEQUAL);break;case Sl:n.depthFunc(n.GREATER);break;case wl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=ht}},setLocked:function(ht){U=ht},setClear:function(ht){ot!==ht&&(ot=ht,K&&(ht=1-ht),n.clearDepth(ht))},reset:function(){U=!1,$=null,dt=null,ot=null,K=!1}}}function s(){let U=!1,K=null,$=null,dt=null,ot=null,ht=null,Ut=null,Jt=null,at=null;return{setTest:function(Ft){U||(Ft?yt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Ft){K!==Ft&&!U&&(n.stencilMask(Ft),K=Ft)},setFunc:function(Ft,Zt,Mt){($!==Ft||dt!==Zt||ot!==Mt)&&(n.stencilFunc(Ft,Zt,Mt),$=Ft,dt=Zt,ot=Mt)},setOp:function(Ft,Zt,Mt){(ht!==Ft||Ut!==Zt||Jt!==Mt)&&(n.stencilOp(Ft,Zt,Mt),ht=Ft,Ut=Zt,Jt=Mt)},setLocked:function(Ft){U=Ft},setClear:function(Ft){at!==Ft&&(n.clearStencil(Ft),at=Ft)},reset:function(){U=!1,K=null,$=null,dt=null,ot=null,ht=null,Ut=null,Jt=null,at=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],v=null,m=!1,x=null,b=null,y=null,_=null,S=null,M=null,g=null,w=new It(0,0,0),I=0,R=!1,C=null,N=null,z=null,D=null,k=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,it=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=it>=1):Y.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=it>=2);let Q=null,nt={},wt=n.getParameter(n.SCISSOR_BOX),Tt=n.getParameter(n.VIEWPORT),Z=new Le().fromArray(wt),mt=new Le().fromArray(Tt);function At(U,K,$,dt){let ot=new Uint8Array(4),ht=n.createTexture();n.bindTexture(U,ht),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<$;Ut++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(K+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return ht}let Bt={};Bt[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Bt[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Bt[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(Pr),Et(!1),vt(du),yt(n.CULL_FACE),ut($s);function yt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function zt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function He(U,K){return f[U]!==K?(n.bindFramebuffer(U,K),f[U]=K,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=K),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=K),!0):!1}function Ht(U,K){let $=d,dt=!1;if(U){$=p.get(K),$===void 0&&($=[],p.set(K,$));let ot=U.textures;if($.length!==ot.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Ut=ot.length;ht<Ut;ht++)$[ht]=n.COLOR_ATTACHMENT0+ht;$.length=ot.length,dt=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,dt=!0);dt&&n.drawBuffers($)}function Kt(U){return v!==U?(n.useProgram(U),v=U,!0):!1}let re={[Js]:n.FUNC_ADD,[Gd]:n.FUNC_SUBTRACT,[Vd]:n.FUNC_REVERSE_SUBTRACT};re[Wd]=n.MIN,re[Xd]=n.MAX;let et={[qd]:n.ZERO,[xs]:n.ONE,[Yd]:n.SRC_COLOR,[gu]:n.SRC_ALPHA,[Kd]:n.SRC_ALPHA_SATURATE,[jd]:n.DST_COLOR,[Zd]:n.DST_ALPHA,[$d]:n.ONE_MINUS_SRC_COLOR,[qr]:n.ONE_MINUS_SRC_ALPHA,[Qd]:n.ONE_MINUS_DST_COLOR,[Jd]:n.ONE_MINUS_DST_ALPHA,[t0]:n.CONSTANT_COLOR,[e0]:n.ONE_MINUS_CONSTANT_COLOR,[n0]:n.CONSTANT_ALPHA,[i0]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(U,K,$,dt,ot,ht,Ut,Jt,at,Ft){if(U===$s){m===!0&&(zt(n.BLEND),m=!1);return}if(m===!1&&(yt(n.BLEND),m=!0),U!==Zs){if(U!==x||Ft!==R){if((b!==Js||S!==Js)&&(n.blendEquation(n.FUNC_ADD),b=Js,S=Js),Ft)switch(U){case Xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lo:n.blendFunc(n.ONE,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",U);break}else switch(U){case Xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pu:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",U);break}y=null,_=null,M=null,g=null,w.set(0,0,0),I=0,x=U,R=Ft}return}ot=ot||K,ht=ht||$,Ut=Ut||dt,(K!==b||ot!==S)&&(n.blendEquationSeparate(re[K],re[ot]),b=K,S=ot),($!==y||dt!==_||ht!==M||Ut!==g)&&(n.blendFuncSeparate(et[$],et[dt],et[ht],et[Ut]),y=$,_=dt,M=ht,g=Ut),(Jt.equals(w)===!1||at!==I)&&(n.blendColor(Jt.r,Jt.g,Jt.b,at),w.copy(Jt),I=at),x=U,R=!1}function lt(U,K){U.side===gn?zt(n.CULL_FACE):yt(n.CULL_FACE);let $=U.side===an;K&&($=!$),Et($),U.blending===Xr&&U.transparent===!1?ut($s):ut(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let dt=U.stencilWrite;o.setTest(dt),dt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Nt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(U){C!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),C=U)}function vt(U){U!==zd?(yt(n.CULL_FACE),U!==N&&(U===du?n.cullFace(n.BACK):U===kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),N=U}function $t(U){U!==z&&(H&&n.lineWidth(U),z=U)}function Nt(U,K,$){U?(yt(n.POLYGON_OFFSET_FILL),(D!==K||k!==$)&&(D=K,k=$,a.getReversed()&&(K=-K,$=-$),n.polygonOffset(K,$))):zt(n.POLYGON_OFFSET_FILL)}function ae(U){U?yt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function oe(U){U===void 0&&(U=n.TEXTURE0+X-1),Q!==U&&(n.activeTexture(U),Q=U)}function ye(U,K,$){$===void 0&&(Q===null?$=n.TEXTURE0+X-1:$=Q);let dt=nt[$];dt===void 0&&(dt={type:void 0,texture:void 0},nt[$]=dt),(dt.type!==U||dt.texture!==K)&&(Q!==$&&(n.activeTexture($),Q=$),n.bindTexture(U,K||Bt[U]),dt.type=U,dt.texture=K)}function B(){let U=nt[Q];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ke(){try{n.compressedTexImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function ee(){try{n.compressedTexImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function De(){try{n.texSubImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function gt(){try{n.texSubImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function $e(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function Xt(){try{n.texStorage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function P(){try{n.texStorage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function E(){try{n.texImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function V(){try{n.texImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function st(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function tt(U,K){u[U]!==K&&(n.pixelStorei(U,K),u[U]=K)}function ct(U){Z.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function xt(U){mt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),mt.copy(U))}function J(U,K){let $=c.get(K);$===void 0&&($=new WeakMap,c.set(K,$));let dt=$.get(U);dt===void 0&&(dt=n.getUniformBlockIndex(K,U.name),n.uniformBlockBinding(K,dt,dt),$.set(U,dt))}function j(U,K,$){let ot=c.get(K).get(U);l[ot]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ot,$),l[ot]=$)}function ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,nt={},f={},l={},p=new WeakMap,d=[],v=null,m=!1,x=null,b=null,y=null,_=null,S=null,M=null,g=null,w=new It(0,0,0),I=0,R=!1,C=null,N=null,z=null,D=null,k=null,Z.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:zt,bindFramebuffer:He,drawBuffers:Ht,useProgram:Kt,setBlending:ut,setMaterial:lt,setFlipSided:Et,setCullFace:vt,setLineWidth:$t,setPolygonOffset:Nt,setScissorTest:ae,activeTexture:oe,bindTexture:ye,unbindTexture:B,compressedTexImage2D:Ke,compressedTexImage3D:ee,texImage2D:E,texImage3D:V,pixelStorei:tt,getParameter:st,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:Xt,texStorage3D:P,texSubImage2D:De,texSubImage3D:gt,compressedTexSubImage2D:$e,compressedTexSubImage3D:kt,scissor:ct,viewport:xt,reset:ft}}function Ly(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(P=>d.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return m?new OffscreenCanvas(P,E):Da("canvas")}function b(P,E,V){let st=1,tt=Xt(P);if((tt.width>V||tt.height>V)&&(st=V/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(st*tt.width),xt=Math.floor(st*tt.height);f===void 0&&(f=x(ct,xt));let J=E?x(ct,xt):f;return J.width=ct,J.height=xt,J.getContext("2d").drawImage(P,0,0,ct,xt),Gt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ct+"x"+xt+")."),J}else return"data"in P&&Gt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function y(P){return P.generateMipmaps}function _(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,E,V,st,tt,ct=!1){if(P!==null){if(n[P]!==void 0)return n[P];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;st&&(xt=t.get("EXT_texture_norm16"),xt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===n.RED&&(V===n.FLOAT&&(J=n.R32F),V===n.HALF_FLOAT&&(J=n.R16F),V===n.UNSIGNED_BYTE&&(J=n.R8),V===n.UNSIGNED_SHORT&&xt&&(J=xt.R16_EXT),V===n.SHORT&&xt&&(J=xt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.R8UI),V===n.UNSIGNED_SHORT&&(J=n.R16UI),V===n.UNSIGNED_INT&&(J=n.R32UI),V===n.BYTE&&(J=n.R8I),V===n.SHORT&&(J=n.R16I),V===n.INT&&(J=n.R32I)),E===n.RG&&(V===n.FLOAT&&(J=n.RG32F),V===n.HALF_FLOAT&&(J=n.RG16F),V===n.UNSIGNED_BYTE&&(J=n.RG8),V===n.UNSIGNED_SHORT&&xt&&(J=xt.RG16_EXT),V===n.SHORT&&xt&&(J=xt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RG8UI),V===n.UNSIGNED_SHORT&&(J=n.RG16UI),V===n.UNSIGNED_INT&&(J=n.RG32UI),V===n.BYTE&&(J=n.RG8I),V===n.SHORT&&(J=n.RG16I),V===n.INT&&(J=n.RG32I)),E===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGB8UI),V===n.UNSIGNED_SHORT&&(J=n.RGB16UI),V===n.UNSIGNED_INT&&(J=n.RGB32UI),V===n.BYTE&&(J=n.RGB8I),V===n.SHORT&&(J=n.RGB16I),V===n.INT&&(J=n.RGB32I)),E===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),V===n.UNSIGNED_INT&&(J=n.RGBA32UI),V===n.BYTE&&(J=n.RGBA8I),V===n.SHORT&&(J=n.RGBA16I),V===n.INT&&(J=n.RGBA32I)),E===n.RGB&&(V===n.UNSIGNED_SHORT&&xt&&(J=xt.RGB16_EXT),V===n.SHORT&&xt&&(J=xt.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),E===n.RGBA){let j=ct?La:he.getTransfer(tt);V===n.FLOAT&&(J=n.RGBA32F),V===n.HALF_FLOAT&&(J=n.RGBA16F),V===n.UNSIGNED_BYTE&&(J=j===Re?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&xt&&(J=xt.RGBA16_EXT),V===n.SHORT&&xt&&(J=xt.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(P,E){let V;return P?E===null||E===_i||E===Qs?V=n.DEPTH24_STENCIL8:E===si?V=n.DEPTH32F_STENCIL8:E===$r&&(V=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_i||E===Qs?V=n.DEPTH_COMPONENT24:E===si?V=n.DEPTH_COMPONENT32F:E===$r&&(V=n.DEPTH_COMPONENT16),V}function w(P,E){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function I(P){let E=new WeakRef(P);i.get(P).__ref=E,d.add(E),v.register(P,E,E)}function R(P){let E=i.get(P).__ref;E!==void 0&&(d.delete(E),v.unregister(E))}function C(P){z(P.target)}function N(P){D(P.target)}function z(P){P.removeEventListener("dispose",C),R(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",N),R(P),it(P)}function k(){for(let P of d){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):z(E))}d.clear(),u.clear()}function X(P){let E=i.get(P);if(E.__webglInit===void 0)return;let V=P.source,st=p.get(V);if(st){let tt=st[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&H(P),Object.keys(st).length===0&&p.delete(V)}i.remove(P)}function H(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let V=P.source,st=p.get(V);delete st[E.__cacheKey],a.memory.textures--}function it(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&z(V),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let ct=0;ct<E.__webglFramebuffer[tt].length;ct++)n.deleteFramebuffer(E.__webglFramebuffer[tt][ct]);else n.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)n.deleteFramebuffer(E.__webglFramebuffer[tt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=P.textures;for(let tt=0,ct=st.length;tt<ct;tt++){let xt=i.get(st[tt]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(st[tt])}i.remove(P)}let Y=0;function Q(){Y=0}function nt(){return Y}function wt(P){Y=P}function Tt(){let P=Y;return P>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,P}function Z(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function mt(P,E){let V=i.get(P);if(P.isVideoTexture&&$e(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let st=P.image;if(st===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(V,P,E);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function At(P,E){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){lt(V,P,E);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function Bt(P,E){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){lt(V,P,E);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function yt(P,E){let V=i.get(P);if(P.version>0&&V.__version!==P.version){Et(V,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let zt={[Ir]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[El]:n.MIRRORED_REPEAT},He={[pn]:n.NEAREST,[a0]:n.NEAREST_MIPMAP_NEAREST,[ho]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[ic]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},Ht={[h0]:n.NEVER,[Lu]:n.ALWAYS,[u0]:n.LESS,[Pu]:n.LEQUAL,[f0]:n.EQUAL,[Iu]:n.GEQUAL,[d0]:n.GREATER,[p0]:n.NOTEQUAL};function Kt(P,E){if(E.type===si&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===vn||E.magFilter===ic||E.magFilter===ho||E.magFilter===xi||E.minFilter===vn||E.minFilter===ic||E.minFilter===ho||E.minFilter===xi)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,zt[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,zt[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,zt[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,He[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,He[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===pn||E.minFilter!==ho&&E.minFilter!==xi||E.type===si&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function re(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),I(E));let st=E.source,tt=p.get(st);tt===void 0&&(tt={},p.set(st,tt));let ct=Z(E);if(ct!==P.__cacheKey){tt[ct]===void 0&&(tt[ct]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[ct].usedTimes++;let xt=tt[P.__cacheKey];xt!==void 0&&(tt[P.__cacheKey].usedTimes--,xt.usedTimes===0&&H(E)),P.__cacheKey=ct,P.__webglTexture=tt[ct].texture}return V}function et(P,E,V){return Math.floor(Math.floor(P/V)/E)}function ut(P,E,V,st){let ct=P.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,V,st,E.data);else{ct.sort((U,K)=>U.start-K.start);let xt=0;for(let U=1;U<ct.length;U++){let K=ct[xt],$=ct[U],dt=K.start+K.count,ot=et($.start,E.width,4),ht=et(K.start,E.width,4);$.start<=dt+1&&ot===ht&&et($.start+$.count-1,E.width,4)===ot?K.count=Math.max(K.count,$.start+$.count-K.start):(++xt,ct[xt]=$)}ct.length=xt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let U=0,K=ct.length;U<K;U++){let $=ct[U],dt=Math.floor($.start/4),ot=Math.ceil($.count/4),ht=dt%E.width,Ut=Math.floor(dt/E.width),Jt=ot,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,ht,Ut,Jt,at,V,st,E.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft)}}function lt(P,E,V){let st=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=n.TEXTURE_3D);let tt=re(P,E),ct=E.source;e.bindTexture(st,P.__webglTexture,n.TEXTURE0+V);let xt=i.get(ct);if(ct.version!==xt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let at=he.getPrimaries(he.workingColorSpace),Ft=E.colorSpace===$i?null:he.getPrimaries(E.colorSpace),Zt=E.colorSpace===$i||at===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let j=b(E.image,!1,s.maxTextureSize);j=kt(E,j);let ft=r.convert(E.format,E.colorSpace),U=r.convert(E.type),K=M(E.internalFormat,ft,U,E.normalized,E.colorSpace,E.isVideoTexture);Kt(st,E);let $,dt=E.mipmaps,ot=E.isVideoTexture!==!0,ht=xt.__version===void 0||tt===!0,Ut=ct.dataReady,Jt=w(E,j);if(E.isDepthTexture)K=g(E.format===Yi,E.type),ht&&(ot?e.texStorage2D(n.TEXTURE_2D,1,K,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,K,j.width,j.height,0,ft,U,null));else if(E.isDataTexture)if(dt.length>0){ot&&ht&&e.texStorage2D(n.TEXTURE_2D,Jt,K,dt[0].width,dt[0].height);for(let at=0,Ft=dt.length;at<Ft;at++)$=dt[at],ot?Ut&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,$.width,$.height,ft,U,$.data):e.texImage2D(n.TEXTURE_2D,at,K,$.width,$.height,0,ft,U,$.data);E.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(n.TEXTURE_2D,Jt,K,j.width,j.height),Ut&&ut(E,j,ft,U)):e.texImage2D(n.TEXTURE_2D,0,K,j.width,j.height,0,ft,U,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,K,dt[0].width,dt[0].height,j.depth);for(let at=0,Ft=dt.length;at<Ft;at++)if($=dt[at],E.format!==jn)if(ft!==null)if(ot){if(Ut)if(E.layerUpdates.size>0){let Zt=ku($.width,$.height,E.format,E.type);for(let Mt of E.layerUpdates){let Ce=$.data.subarray(Mt*Zt/$.data.BYTES_PER_ELEMENT,(Mt+1)*Zt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Mt,$.width,$.height,1,ft,Ce)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,j.depth,ft,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,K,$.width,$.height,j.depth,0,$.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,j.depth,ft,U,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,K,$.width,$.height,j.depth,0,ft,U,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(n.TEXTURE_2D,Jt,K,dt[0].width,dt[0].height);for(let at=0,Ft=dt.length;at<Ft;at++)$=dt[at],E.format!==jn?ft!==null?ot?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,$.width,$.height,ft,$.data):e.compressedTexImage2D(n.TEXTURE_2D,at,K,$.width,$.height,0,$.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ut&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,$.width,$.height,ft,U,$.data):e.texImage2D(n.TEXTURE_2D,at,K,$.width,$.height,0,ft,U,$.data)}else if(E.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,K,j.width,j.height,j.depth),Ut)if(E.layerUpdates.size>0){let at=ku(j.width,j.height,E.format,E.type);for(let Ft of E.layerUpdates){let Zt=j.data.subarray(Ft*at/j.data.BYTES_PER_ELEMENT,(Ft+1)*at/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,j.width,j.height,1,ft,U,Zt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ft,U,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,K,j.width,j.height,j.depth,0,ft,U,j.data);else if(E.isData3DTexture)ot?(ht&&e.texStorage3D(n.TEXTURE_3D,Jt,K,j.width,j.height,j.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ft,U,j.data)):e.texImage3D(n.TEXTURE_3D,0,K,j.width,j.height,j.depth,0,ft,U,j.data);else if(E.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(n.TEXTURE_2D,Jt,K,j.width,j.height);else{let at=j.width,Ft=j.height;for(let Zt=0;Zt<Jt;Zt++)e.texImage2D(n.TEXTURE_2D,Zt,K,at,Ft,0,ft,U,null),at>>=1,Ft>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let at=n.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),j.parentNode!==at){at.appendChild(j),u.add(E),at.onpaint=Ft=>{let Zt=Ft.changedElements;for(let Mt of u)Zt.includes(Mt.image)&&(Mt.needsUpdate=!0)},at.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let Zt=n.RGBA,Mt=n.RGBA,Ce=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Zt,Mt,Ce,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(dt.length>0){if(ot&&ht){let at=Xt(dt[0]);e.texStorage2D(n.TEXTURE_2D,Jt,K,at.width,at.height)}for(let at=0,Ft=dt.length;at<Ft;at++)$=dt[at],ot?Ut&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,ft,U,$):e.texImage2D(n.TEXTURE_2D,at,K,ft,U,$);E.generateMipmaps=!1}else if(ot){if(ht){let at=Xt(j);e.texStorage2D(n.TEXTURE_2D,Jt,K,at.width,at.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,U,j)}else e.texImage2D(n.TEXTURE_2D,0,K,ft,U,j);y(E)&&E.mipmapsAutoUpdate===!0&&_(st),xt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Et(P,E,V){if(E.image.length!==6)return;let st=re(P,E),tt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);let ct=i.get(tt);if(tt.version!==ct.__version||st===!0){e.activeTexture(n.TEXTURE0+V);let xt=he.getPrimaries(he.workingColorSpace),J=E.colorSpace===$i?null:he.getPrimaries(E.colorSpace),j=E.colorSpace===$i||xt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ft=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,K=[];for(let Mt=0;Mt<6;Mt++)!ft&&!U?K[Mt]=b(E.image[Mt],!0,s.maxCubemapSize):K[Mt]=U?E.image[Mt].image:E.image[Mt],K[Mt]=kt(E,K[Mt]);let $=K[0],dt=r.convert(E.format,E.colorSpace),ot=r.convert(E.type),ht=M(E.internalFormat,dt,ot,E.normalized,E.colorSpace),Ut=E.isVideoTexture!==!0,Jt=ct.__version===void 0||st===!0,at=tt.dataReady,Ft=w(E,$);Kt(n.TEXTURE_CUBE_MAP,E);let Zt;if(E.isDepthTexture){if(ht=g(E.format===Yi,E.type),Jt)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ht,$.width,$.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ht,$.width,$.height,0,dt,ot,null)}else if(ft){Ut&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ht,$.width,$.height);for(let Mt=0;Mt<6;Mt++){Zt=K[Mt].mipmaps;for(let Ce=0;Ce<Zt.length;Ce++){let un=Zt[Ce];E.format!==jn?dt!==null?Ut?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ce,0,0,un.width,un.height,dt,un.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ce,ht,un.width,un.height,0,un.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ce,0,0,un.width,un.height,dt,ot,un.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ce,ht,un.width,un.height,0,dt,ot,un.data)}}}else{if(Zt=E.mipmaps,Ut&&Jt){Zt.length>0&&Ft++;let Mt=Xt(K[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ht,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(U){Ut?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,K[Mt].width,K[Mt].height,dt,ot,K[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ht,K[Mt].width,K[Mt].height,0,dt,ot,K[Mt].data);for(let Ce=0;Ce<Zt.length;Ce++){let is=Zt[Ce].image[Mt].image;Ut?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ce+1,0,0,is.width,is.height,dt,ot,is.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ce+1,ht,is.width,is.height,0,dt,ot,is.data)}}else{Ut?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,dt,ot,K[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ht,dt,ot,K[Mt]);for(let Ce=0;Ce<Zt.length;Ce++){let un=Zt[Ce];Ut?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ce+1,0,0,dt,ot,un.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ce+1,ht,dt,ot,un.image[Mt])}}}y(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ct.__version=tt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function vt(P,E,V,st,tt,ct){let xt=r.convert(V.format,V.colorSpace),J=r.convert(V.type),j=M(V.internalFormat,xt,J,V.normalized,V.colorSpace),ft=i.get(E),U=i.get(V);if(U.__renderTarget=E,!ft.__hasExternalTextures){let K=Math.max(1,E.width>>ct),$=Math.max(1,E.height>>ct);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ct,j,K,$,E.depth,0,xt,J,null):e.texImage2D(tt,ct,j,K,$,0,xt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),gt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,tt,U.__webglTexture,0,De(E)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,tt,U.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(P,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let st=E.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ct=g(E.stencilBuffer,tt),xt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(E),ct,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(E),ct,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ct,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,P)}else{let st=E.textures;for(let tt=0;tt<st.length;tt++){let ct=st[tt],xt=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),j=M(ct.internalFormat,xt,J,ct.normalized,ct.colorSpace);gt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(E),j,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(E),j,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,j,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(P,E,V){let st=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(E.depthTexture);tt.__renderTarget=E;let ct=st?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||ct.width!==E.width||ct.height!==E.height)&&(ct.width=E.width,ct.height=E.height,E.depthTexture.needsUpdate=!0),st?yt(E.depthTexture,0):mt(E.depthTexture,0);let xt=tt.__webglTexture,J=De(E),j=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ft=E.depthTexture.format===Yi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Wi)gt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,j,xt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ft,j,xt,0);else if(E.depthTexture.format===Yi)gt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,j,xt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ft,j,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(P){let E=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let st=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=st}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let st=0;st<6;st++)Nt(E.__webglFramebuffer[st],P,st);else P.texture.mipmaps.length>0?Nt(E.__webglFramebuffer[0],P,0):Nt(E.__webglFramebuffer,P,0);else if(V){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=n.createRenderbuffer(),$t(E.__webglDepthbuffer[st],P,!1);else{let tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),$t(E.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(P,E,V){let st=i.get(P);E!==void 0&&vt(st.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ae(P)}function ye(P){let E=P.texture,V=i.get(P),st=i.get(E);P.addEventListener("dispose",N),I(P);let tt=P.textures,ct=P.isWebGLCubeRenderTarget===!0,xt=tt.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=E.version,a.memory.textures++),ct){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let j=0;j<E.mipmaps.length;j++)V.__webglFramebuffer[J][j]=n.createFramebuffer()}else V.__webglFramebuffer[J]=n.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)V.__webglFramebuffer[J]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(xt)for(let J=0,j=tt.length;J<j;J++){let ft=i.get(tt[J]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&gt(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let j=tt[J];V.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let ft=r.convert(j.format,j.colorSpace),U=r.convert(j.type),K=M(j.internalFormat,ft,U,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),$=De(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,K,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,V.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)vt(V.__webglFramebuffer[J][j],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else vt(V.__webglFramebuffer[J],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let J=0,j=tt.length;J<j;J++){let ft=tt[J],U=i.get(ft),K=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,U.__webglTexture),Kt(K,ft),vt(V.__webglFramebuffer,P,ft,n.COLOR_ATTACHMENT0+J,K,0),y(ft)&&_(K)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),Kt(J,E),E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)vt(V.__webglFramebuffer[j],P,E,n.COLOR_ATTACHMENT0,J,j);else vt(V.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,J,0);y(E)?_(J):E.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ae(P)}function B(P){let E=P.textures;for(let V=0,st=E.length;V<st;V++){let tt=E[V];if(y(tt)&&tt.mipmapsAutoUpdate===!0){let ct=S(P),xt=i.get(tt).__webglTexture;e.bindTexture(ct,xt),_(ct),e.unbindTexture()}}}let Ke=[];function ee(P){if(P.samples>0){if(gt(P)===!1){let E=P.textures,V=P.width,st=P.height,tt=n.COLOR_BUFFER_BIT,ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(P),J=E.length>1;if(J)for(let ft=0;ft<E.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ft=0;ft<E.length;ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let U=i.get(E[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,V,st,0,0,V,st,tt,n.NEAREST),l===!0&&(Ke.length=0,Ke.push(n.COLOR_ATTACHMENT0+ft),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ke.push(ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ft=0;ft<E.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let U=i.get(E[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function De(P){return Math.min(s.maxSamples,P.samples)}function gt(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function $e(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function kt(P,E){let V=P.colorSpace,st=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Ia&&V!==$i&&(he.getTransfer(V)===Re?(st!==jn||tt!==On)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",V)),E}function Xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=Q,this.getTextureUnits=nt,this.setTextureUnits=wt,this.setTexture2D=mt,this.setTexture2DArray=At,this.setTexture3D=Bt,this.setTextureCube=yt,this.rebindTextures=oe,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=gt,this.dispose=k}function Dy(n,t){function e(i,s=$i){let r,a=he.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Au)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wu)return n.BYTE;if(i===Eu)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===sc)return n.INT;if(i===_i)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===Ru)return n.ALPHA;if(i===Cu)return n.RGB;if(i===jn)return n.RGBA;if(i===Wi)return n.DEPTH_COMPONENT;if(i===Yi)return n.DEPTH_STENCIL;if(i===oc)return n.RED;if(i===lc)return n.RED_INTEGER;if(i===_s)return n.RG;if(i===cc)return n.RG_INTEGER;if(i===hc)return n.RGBA_INTEGER;if(i===uo||i===fo||i===po||i===mo)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uc||i===fc||i===dc||i===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mc||i===gc||i===xc||i===_c||i===vc||i===go||i===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mc||i===gc)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_c)return r.COMPRESSED_R11_EAC;if(i===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===go)return r.COMPRESSED_RG11_EAC;if(i===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mc||i===bc||i===Sc||i===wc||i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ec)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ac)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ic)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uc||i===Fc||i===Oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Uc)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bc||i===zc||i===xo||i===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uy=`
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

}`,tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new nn({vertexShader:Ny,fragmentShader:Uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ef=class extends Ri{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new tf,x={},b=e.getContextAttributes(),y=null,_=null,S=[],M=[],g=new rt,w=null,I=null,R=new wn;R.viewport=new Le;let C=new wn;C.viewport=new Le;let N=[R,C],z=new Ql,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let mt=S[Z];return mt===void 0&&(mt=new Ur,S[Z]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let mt=S[Z];return mt===void 0&&(mt=new Ur,S[Z]=mt),mt.getGripSpace()},this.getHand=function(Z){let mt=S[Z];return mt===void 0&&(mt=new Ur,S[Z]=mt),mt.getHandSpace()};function X(Z){let mt=M.indexOf(Z.inputSource);if(mt===-1)return;let At=S[mt];At!==void 0&&(At.update(Z.inputSource,Z.frame,c||a),At.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",it);for(let Z=0;Z<S.length;Z++){let mt=M[Z];mt!==null&&(M[Z]=null,S[Z].disconnect(mt))}D=null,k=null,m.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(y),p=null,f=null,u=null,s=null,_=null,Tt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",it),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Bt=null,yt=null;b.depth&&(yt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=b.stencil?Yi:Wi,Bt=b.stencil?Qs:_i);let zt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new mn(f.textureWidth,f.textureHeight,{format:jn,type:On,depthTexture:new mi(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new mn(p.framebufferWidth,p.framebufferHeight,{format:jn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Z){for(let mt=0;mt<Z.removed.length;mt++){let At=Z.removed[mt],Bt=M.indexOf(At);Bt>=0&&(M[Bt]=null,S[Bt].disconnect(At))}for(let mt=0;mt<Z.added.length;mt++){let At=Z.added[mt],Bt=M.indexOf(At);if(Bt===-1){for(let zt=0;zt<S.length;zt++)if(zt>=M.length){M.push(At),Bt=zt;break}else if(M[zt]===null){M[zt]=At,Bt=zt;break}if(Bt===-1)break}let yt=S[Bt];yt&&yt.connect(At)}}function Y(Z,mt){mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let mt=Z.near,At=Z.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),z.near=C.near=R.near=mt,z.far=C.far=R.far=At,(D!==z.near||k!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),D=z.near,k=z.far),z.layers.mask=Z.layers.mask|6,R.layers.mask=z.layers.mask&-5,C.layers.mask=z.layers.mask&-3;let Bt=Z.parent,yt=z.cameras;Y(z,Bt);for(let zt=0;zt<yt.length;zt++)Y(yt[zt],Bt);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,z,Bt)};function Q(Z,mt,At){At===null?Z.matrix.copy(mt.matrixWorld):(Z.matrix.copy(At.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(mt.projectionMatrix),Z.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Al*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Z){return x[Z]};let nt=null;function wt(Z,mt){if(h=mt.getViewerPose(c||a),d=mt,h!==null){let At=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Bt=!1;At.length!==z.cameras.length&&(z.cameras.length=0,Bt=!0);for(let Ht=0;Ht<At.length;Ht++){let Kt=At[Ht],re=null;if(p!==null)re=p.getViewport(Kt);else{let ut=u.getViewSubImage(f,Kt);re=ut.viewport,Ht===0&&(t.setRenderTargetTextures(_,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(_))}let et=N[Ht];et===void 0&&(et=new wn,et.layers.enable(Ht),et.viewport=new Le,N[Ht]=et),et.matrix.fromArray(Kt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Kt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(re.x,re.y,re.width,re.height),Ht===0&&(z.matrix.copy(et.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Bt===!0&&z.cameras.push(et)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Ht=u.getDepthInformation(At[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,s.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Ht=0;Ht<At.length;Ht++){let Kt=At[Ht].camera;if(Kt){let re=x[Kt];re||(re=new Ga,x[Kt]=re);let et=u.getCameraImage(Kt);re.sourceTexture=et}}}}for(let At=0;At<S.length;At++){let Bt=M[At],yt=S[At];Bt!==null&&yt!==void 0&&yt.update(Bt,mt,c||a)}nt&&nt(Z,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),d=null}let Tt=new J0;Tt.setAnimationLoop(wt),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}},Fy=new _e,ap=new qt;ap.set(-1,0,0,0,1,0,0,0,1);function Oy(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Ou(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,b,y,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&p(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),d(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,b,y):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===an&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===an&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let b=t.get(x),y=b.envMap,_=b.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ap),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,b,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*b,m.scale.value=y*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,b){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===an&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let b=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function By(n,t,e,i){let s={},r={};function a(b,y){let _=y.program;i.uniformBlockBinding(b,_,s[b.id])}function o(b,y){let _=s[b.id];_===void 0&&(d(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",m));let S=y.program;i.updateUBOMapping(b,S);let M=t.render.frame;r[b.id]!==M&&(c(b),r[b.id]=M)}function l(b){let y=n.createBuffer(),_=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(b){let y=s[b.id],_=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,g=_.length;M<g;M++){let w=_[M];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)h(w[I],M,I,S);else h(w,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,y,_,S){if(f(b,y,_,S)===!0){let M=b.__offset,g=b.value;if(Array.isArray(g)){let w=0;for(let I=0;I<g.length;I++){let R=g[I],C=v(R,!0);u(R,b.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,b.__data)}}function u(b,y,_){typeof b=="number"||typeof b=="boolean"?y[_]=b:b.isMatrix3?(y[_]=b.elements[0],y[_+1]=b.elements[1],y[_+2]=b.elements[2],y[_+3]=0,y[_+4]=b.elements[3],y[_+5]=b.elements[4],y[_+6]=b.elements[5],y[_+7]=0,y[_+8]=b.elements[6],y[_+9]=b.elements[7],y[_+10]=b.elements[8],y[_+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-_),_):b.toArray(y,_)}function f(b,y,_,S){let M=b.value,g=y+"_"+_;if(Array.isArray(M)){S[g]===void 0&&(S[g]=[]);let w=S[g],I=!1;for(let R=0;R<M.length;R++)p(M[R],w,R)===!0&&(I=!0);return I}return p(M,S,g)}function p(b,y,_){if(y[_]===void 0)return typeof b=="number"||typeof b=="boolean"?y[_]=b:ArrayBuffer.isView(b)?y[_]=b.slice():y[_]=b.clone(),!0;{let S=y[_];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return y[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function d(b){let y=b.uniforms,_=0,S=16;for(let g=0,w=y.length;g<w;g++){let I=Array.isArray(y[g])?y[g]:[y[g]];for(let R=0,C=I.length;R<C;R++){let N=I[R],z=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(y[g])||Array.isArray(N.value),k=_;for(let H=0,it=z.length;H<it;H++){let Y=z[H],Q=v(Y,D),nt=_%S,wt=nt%Q.boundary,Tt=nt+wt;_+=wt,Tt!==0&&S-Tt<Q.storage&&(_+=S-Tt),H===0&&(k=_),_+=Q.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((_-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let M=_%S;return M>0&&(_+=S-M),b.__size=_,b.__cache={},this}function v(b,y){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(b){let y=b.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function x(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:x}}var zy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function ky(){return Li===null&&(Li=new Bs(zy,16,16,_s,Bn),Li.name="DFG_LUT",Li.minFilter=vn,Li.magFilter=vn,Li.wrapS=Ai,Li.wrapT=Ai,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Wc=class{constructor(t={}){let{canvas:e=g0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=On}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let v=p,m=new Set([hc,cc,lc]),x=new Set([On,_i,$r,Qs,rc,ac]),b=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,M=null,g=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,N=null,z=null,D=null,k=null;this._outputColorSpace=qn;let X=0,H=0,it=null,Y=-1,Q=null,nt=new Le,wt=new Le,Tt=null,Z=new It(0),mt=0,At=e.width,Bt=e.height,yt=1,zt=null,He=null,Ht=new Le(0,0,At,Bt),Kt=new Le(0,0,At,Bt),re=!1,et=new us,ut=new Ll,lt=!1,Et=!1,vt=new _e,$t=new F,Nt=new Le,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function ye(){return it===null?yt:1}let B=i;function Ke(T,O){return e.getContext(T,O)}let ee,De,gt,$e,kt,Xt,P,E,V,st,tt,ct,xt,J,j,ft,U,K,$,dt,ot,ht,Ut;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),B===null){let O="webgl2";if(B=Ke(O,T),B===null)throw Ke(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(T){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Wt("WebGLRenderer: "+T.message),T}function Jt(){ee=new jv(B),ee.init(),ot=new Dy(B,ee),De=new kv(B,ee,t,ot),gt=new Iy(B,ee),De.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),z=B.createFramebuffer(),D=B.createFramebuffer(),k=B.createFramebuffer(),$e=new t1(B),kt=new xy,Xt=new Ly(B,ee,gt,kt,De,ot,$e),P=new Jv(R),E=new nx(B),ht=new Bv(B,E),V=new Qv(B,E,$e,ht),st=new n1(B,V,E,ht,$e),K=new e1(B,De,Xt),j=new Hv(kt),tt=new gy(R,P,ee,De,ht,j),ct=new Oy(R,kt),xt=new vy,J=new Ey(ee),U=new Ov(R,P,gt,st,d,l),ft=new Py(R,st,De),Ut=new By(B,$e,De,gt),$=new zv(B,ee,$e),dt=new Kv(B,ee,$e),$e.programs=tt.programs,R.capabilities=De,R.extensions=ee,R.properties=kt,R.renderLists=xt,R.shadowMap=ft,R.state=gt,R.info=$e}v!==On&&(I=new s1(v,e.width,e.height,o,s,r));let at=new ef(R,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=ee.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ee.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(T){T!==void 0&&(yt=T,this.setSize(At,Bt,!1))},this.getSize=function(T){return T.set(At,Bt)},this.setSize=function(T,O,q=!0){if(at.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=T,Bt=O,e.width=Math.floor(T*yt),e.height=Math.floor(O*yt),q===!0&&(e.style.width=T+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(At*yt,Bt*yt).floor()},this.setDrawingBufferSize=function(T,O,q){At=T,Bt=O,yt=q,e.width=Math.floor(T*q),e.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===On){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(nt)},this.getViewport=function(T){return T.copy(Ht)},this.setViewport=function(T,O,q,G){T.isVector4?Ht.set(T.x,T.y,T.z,T.w):Ht.set(T,O,q,G),gt.viewport(nt.copy(Ht).multiplyScalar(ye()).round())},this.getScissor=function(T){return T.copy(Kt)},this.setScissor=function(T,O,q,G){T.isVector4?Kt.set(T.x,T.y,T.z,T.w):Kt.set(T,O,q,G),gt.scissor(wt.copy(Kt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(T){gt.setScissorTest(re=T)},this.setOpaqueSort=function(T){zt=T},this.setTransparentSort=function(T){He=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,q=!0){let G=0;if(T){let W=!1;if(it!==null){let _t=it.texture.format;W=m.has(_t)}if(W){let _t=it.texture.type,Rt=x.has(_t),pt=U.getClearColor(),St=U.getClearAlpha(),Dt=pt.r,Yt=pt.g,le=pt.b;Rt?(b[0]=Dt,b[1]=Yt,b[2]=le,b[3]=St,B.clearBufferuiv(B.COLOR,0,b)):(y[0]=Dt,y[1]=Yt,y[2]=le,y[3]=St,B.clearBufferiv(B.COLOR,0,y))}else G|=B.COLOR_BUFFER_BIT}O&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),U.dispose(),xt.dispose(),J.dispose(),Xt.dispose(),kt.dispose(),P.dispose(),st.dispose(),V.dispose(),ht.dispose(),Ut.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Jf),at.removeEventListener("sessionend",jf),Cs.stop()};function Ft(T){T.preventDefault(),Nu("WebGLRenderer: Context Lost."),C=!0}function Zt(){Nu("WebGLRenderer: Context Restored."),C=!1;let T=$e.autoReset,O=ft.enabled,q=ft.autoUpdate,G=ft.needsUpdate,W=ft.type;Jt(),$e.autoReset=T,ft.enabled=O,ft.autoUpdate=q,ft.needsUpdate=G,ft.type=W}function Mt(T){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ce(T){let O=T.target;O.removeEventListener("dispose",Ce),un(O)}function un(T){is(T),kt.remove(T)}function is(T){let O=kt.get(T).programs;O!==void 0&&(O.forEach(function(q){tt.releaseProgram(q)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,G,W,_t){O===null&&(O=ae);let Rt=W.isMesh&&W.matrixWorld.determinantAffine()<0,pt=Fm(T,O,q,G,W);gt.setMaterial(G,Rt);let St=q.index,Dt=1;if(G.wireframe===!0){if(St=V.getWireframeAttribute(q),St===void 0)return;Dt=2}let Yt=q.drawRange,le=q.attributes.position,Ct=Yt.start*Dt,ce=(Yt.start+Yt.count)*Dt;_t!==null&&(Ct=Math.max(Ct,_t.start*Dt),ce=Math.min(ce,(_t.start+_t.count)*Dt)),St!==null?(Ct=Math.max(Ct,0),ce=Math.min(ce,St.count)):le!=null&&(Ct=Math.max(Ct,0),ce=Math.min(ce,le.count));let tn=ce-Ct;if(tn<0||tn===1/0)return;ht.setup(W,G,pt,q,St);let Be,Ne=$;if(St!==null&&(Be=E.get(St),Ne=dt,Ne.setIndex(Be)),W.isMesh)G.wireframe===!0?(gt.setLineWidth(G.wireframeLinewidth*ye()),Ne.setMode(B.LINES)):Ne.setMode(B.TRIANGLES);else if(W.isLine){let yn=G.linewidth;yn===void 0&&(yn=1),gt.setLineWidth(yn*ye()),W.isLineSegments?Ne.setMode(B.LINES):W.isLineLoop?Ne.setMode(B.LINE_LOOP):Ne.setMode(B.LINE_STRIP)}else W.isPoints?Ne.setMode(B.POINTS):W.isSprite&&Ne.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Ne.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let yn=W._multiDrawStarts,Pt=W._multiDrawCounts,Cn=W._multiDrawCount,we=St?E.get(St).bytesPerElement:1,Ps=kt.get(G).currentProgram.getUniforms();for(let Mn=0;Mn<Cn;Mn++)Ps.setValue(B,"_gl_DrawID",Mn),Ne.render(yn[Mn]/we,Pt[Mn])}else if(W.isInstancedMesh)Ne.renderInstances(Ct,tn,W.count);else if(q.isInstancedBufferGeometry){let yn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pt=Math.min(q.instanceCount,yn);Ne.renderInstances(Ct,tn,Pt)}else Ne.render(Ct,tn)};function Zf(T,O,q,G){N!==null&&T.isNodeMaterial&&N.setObject(G,T),lt===!0&&j.setState(T,q,!1),T.transparent===!0&&T.side===gn&&T.forceSinglePass===!1?(T.side=an,T.needsUpdate=!0,va(T,O,G),T.side=Ii,T.needsUpdate=!0,va(T,O,G),T.side=gn):va(T,O,G)}this.compile=function(T,O,q=null){q===null&&(q=T),N!==null&&N.renderStart(T,O,q),M=J.get(q),M.init(O),w.push(M),q.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),T!==q&&T.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Et=this.localClippingEnabled,lt=j.init(this.clippingPlanes,Et),lt===!0&&j.setGlobalState(this.clippingPlanes,O),N!==null&&ft.render(M.state.shadowsArray,q,O);let G=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _t=W.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){let pt=_t[Rt];Zf(pt,q,O,W),G.add(pt)}else Zf(_t,q,O,W),G.add(_t)}),M=w.pop(),N!==null&&N.renderEnd(),G},this.compileAsync=function(T,O,q=null){let G=this.compile(T,O,q);return new Promise(W=>{function _t(){if(G.forEach(function(Rt){let St=kt.get(Rt).currentProgram;(St===void 0||St.isReady())&&G.delete(Rt)}),G.size===0){W(T);return}setTimeout(_t,10)}ee.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Rh=null;function Nm(T){Rh&&Rh(T)}function Jf(){Cs.stop()}function jf(){Cs.start()}let Cs=new J0;Cs.setAnimationLoop(Nm),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(T){Rh=T,at.setAnimationLoop(T),T===null?Cs.stop():Cs.start()},at.addEventListener("sessionstart",Jf),at.addEventListener("sessionend",jf),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(T,O);let q=at.enabled===!0&&at.isPresenting===!0,G=I!==null&&(it===null||q)&&I.begin(R,it);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,it),M=J.get(T,w.length),M.init(O),M.state.textureUnits=Xt.getTextureUnits(),w.push(M),vt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ut.setFromArrayCamera(O):et.setFromProjectionMatrix(vt,ei,O.reversedDepth),Et=this.localClippingEnabled,lt=j.init(this.clippingPlanes,Et),S=xt.get(T,g.length),S.init(),g.push(S),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&Ch(Rt,O,-1/0,R.sortObjects)}Ch(T,O,0,R.sortObjects),S.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&S.sort(zt,He),oe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,oe&&U.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),lt===!0&&j.beginShadows();let W=M.state.shadowsArray;if(ft.render(W,T,O),lt===!0&&j.endShadows(),(G&&I.hasRenderPass())===!1){let Rt=S.opaque,pt=S.transmissive;if(M.setupLights(),O.isArrayCamera){let St=O.cameras;if(pt.length>0)for(let Dt=0,Yt=St.length;Dt<Yt;Dt++){let le=St[Dt];Kf(Rt,pt,T,le)}oe&&U.render(T);for(let Dt=0,Yt=St.length;Dt<Yt;Dt++){let le=St[Dt];Qf(S,T,le,le.viewport)}}else pt.length>0&&Kf(Rt,pt,T,O),oe&&U.render(T),Qf(S,T,O)}it!==null&&H===0&&(Xt.updateMultisampleRenderTarget(it),Xt.updateRenderTargetMipmap(it)),G&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),ht.resetDefaultState(),Y=-1,Q=null,w.pop(),w.length>0?(M=w[w.length-1],Xt.setTextureUnits(M.state.textureUnits),lt===!0&&j.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,N!==null&&N.renderEnd()};function Ch(T,O,q,G){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Rt=O.isArrayCamera?ut:et;if(!T.frustumCulled||T.intersectsFrustum(Rt)){G&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);let pt=st.update(T),St=T.material;St.visible&&S.push(T,pt,St,q,Nt.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Rt=O.isArrayCamera?ut:et;if(!T.frustumCulled||T.intersectsFrustum(Rt)){let pt=st.update(T),St=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Nt.copy(pt.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(St)){let Dt=pt.groups;for(let Yt=0,le=Dt.length;Yt<le;Yt++){let Ct=Dt[Yt],ce=St[Ct.materialIndex];ce&&ce.visible&&S.push(T,pt,ce,q,Nt.z,Ct,O)}}else St.visible&&S.push(T,pt,St,q,Nt.z,null,O)}}}let _t=T.children;for(let Rt=0,pt=_t.length;Rt<pt;Rt++)Ch(_t[Rt],O,q,G)}function Qf(T,O,q,G){let{opaque:W,transmissive:_t,transparent:Rt}=T;M.setupLightsView(q),lt===!0&&j.setGlobalState(R.clippingPlanes,q),G&&gt.viewport(nt.copy(G)),W.length>0&&Vo(W,O,q),_t.length>0&&Vo(_t,O,q),Rt.length>0&&Vo(Rt,O,q),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Kf(T,O,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let Ct=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new mn(1,1,{generateMipmaps:!0,type:Ct?Bn:On,minFilter:xi,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let _t=M.state.transmissionRenderTarget[G.id],Rt=G.viewport||nt;_t.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),St=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(_t),R.getClearColor(Z),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),oe&&U.render(q);let Yt=R.toneMapping;R.toneMapping=ii;let le=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),lt===!0&&j.setGlobalState(R.clippingPlanes,G),Vo(T,q,G),Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ce=0,tn=O.length;ce<tn;ce++){let Be=O[ce],{object:Ne,geometry:yn,material:Pt,group:Cn}=Be;if(Pt.side===gn&&Ne.layers.test(G.layers)){let we=Pt.side;Pt.side=an,Pt.needsUpdate=!0,td(Ne,q,G,yn,Pt,Cn),Pt.side=we,Pt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t))}R.setRenderTarget(pt,St,Dt),R.setClearColor(Z,mt),le!==void 0&&(G.viewport=le),R.toneMapping=Yt}function Vo(T,O,q){let G=O.isScene===!0?O.overrideMaterial:null;for(let W=0,_t=T.length;W<_t;W++){let Rt=T[W],{object:pt,geometry:St,group:Dt}=Rt,Yt=Rt.material;Yt.allowOverride===!0&&G!==null&&(Yt=G),pt.layers.test(q.layers)&&td(pt,O,q,St,Yt,Dt)}}function td(T,O,q,G,W,_t){N!==null&&W.isNodeMaterial&&N.setObject(T,W),T.onBeforeRender(R,O,q,G,W,_t),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,O,q,G,T,_t),W.transparent===!0&&W.side===gn&&W.forceSinglePass===!1?(W.side=an,W.needsUpdate=!0,R.renderBufferDirect(q,O,G,W,T,_t),W.side=Ii,W.needsUpdate=!0,R.renderBufferDirect(q,O,G,W,T,_t),W.side=gn):R.renderBufferDirect(q,O,G,W,T,_t),T.onAfterRender(R,O,q,G,W,_t)}function ed(T){let O=0;for(let q of T)q.texture!==null&&O++;return O}function va(T,O,q){O.isScene!==!0&&(O=ae);let G=kt.get(T),W=M.state.lights,_t=M.state.shadowsArray,Rt=W.state.version,pt=tt.getParameters(T,W.state,_t,O,q,M.state.lightProbeGridArray),St=tt.getProgramCacheKey(pt),Dt=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let Yt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=P.get(T.envMap||G.environment,Yt),G.envMapRotation=G.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",Ce),Dt=new Map,G.programs=Dt,G.programVariants=new Map);let le=Dt.get(St);if(le!==void 0){if(G.currentProgram===le&&G.lightsStateVersion===Rt)return id(T,pt),le}else pt.uniforms=tt.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,q,pt),T.onBeforeCompile(pt,R),le=tt.acquireProgram(pt,St),Dt.set(St,le),G.uniforms=pt.uniforms;let Ct=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=j.uniform),id(T,pt),G.needsLights=Bm(T),G.lightsStateVersion=Rt,G.needsLights&&(Ct.ambientLightColor.value=W.state.ambient,Ct.lightProbe.value=W.state.probe,Ct.sunLights.value=W.state.sun,Ct.sunLightShadows.value=W.state.sunShadow,Ct.directionalLights.value=W.state.directional,Ct.directionalLightShadows.value=W.state.directionalShadow,Ct.spotLights.value=W.state.spot,Ct.spotLightShadows.value=W.state.spotShadow,Ct.rectAreaLights.value=W.state.rectArea,Ct.ltc_1.value=W.state.rectAreaLTC1,Ct.ltc_2.value=W.state.rectAreaLTC2,Ct.pointLights.value=W.state.point,Ct.pointLightShadows.value=W.state.pointShadow,Ct.hemisphereLights.value=W.state.hemi,Ct.sunShadowMatrix.value=W.state.sunShadowMatrix,Ct.sunShadowCascade.value=W.state.sunShadowCascade,Ct.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ct.spotLightMatrix.value=W.state.spotLightMatrix,Ct.spotLightMap.value=W.state.spotLightMap,Ct.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=ed(M.state.lightProbeGridArray),G.currentProgram=le,G.uniformsList=null,le}function Um(T,O,q,G,W){let _t=kt.get(T),Rt=_t.currentProgram.id+","+G+","+W,pt=_t.programVariants.get(Rt);return pt===void 0?(pt=va(T,O,q),_t.programVariants.set(Rt,pt)):(_t.currentProgram=pt,_t.uniformsList=null,_t.outputColorSpace=G,_t.toneMapping=W),pt}function nd(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Jr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function id(T,O){let q=kt.get(T);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Fm(T,O,q,G,W){O.isScene!==!0&&(O=ae),Xt.resetTextureUnits();let _t=O.fog,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,pt=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:he.workingColorSpace,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Dt=P.get(G.envMap||Rt,St),Yt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,le=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!q.morphAttributes.position,ce=!!q.morphAttributes.normal,tn=!!q.morphAttributes.color,Be=ii;G.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Be=R.toneMapping);let Ne=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yn=Ne!==void 0?Ne.length:0,Pt=kt.get(G),Cn=M.state.lights;if(lt===!0&&(Et===!0||T!==Q)){let Ve=T===Q&&G.id===Y;j.setState(G,T,Ve)}let we=!1,Ps=!1;G.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Cn.state.version||W.isBatchedMesh&&Pt.batching===!1||!W.isBatchedMesh&&Pt.batching===!0||W.isBatchedMesh&&Pt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Pt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Pt.instancing===!1||!W.isInstancedMesh&&Pt.instancing===!0||W.isSkinnedMesh&&Pt.skinning===!1||!W.isSkinnedMesh&&Pt.skinning===!0||W.isInstancedMesh&&Pt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Pt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Pt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Pt.instancingMorph===!1&&W.morphTexture!==null||Pt.envMap!==Dt||G.fog===!0&&Pt.fog!==_t||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==j.numPlanes||Pt.numIntersection!==j.numIntersection)||Pt.vertexAlphas!==Yt||Pt.vertexTangents!==le||Pt.morphTargets!==Ct||Pt.morphNormals!==ce||Pt.morphColors!==tn||Pt.morphTargetsCount!==yn||Pt.numLightProbeGrids!==ed(M.state.lightProbeGridArray)?we=!0:(Pt.outputColorSpace!==pt||Pt.toneMapping!==Be)&&(Ps=!0):(we=!0,Pt.__version=G.version);let Mn=Pt.currentProgram;(we===!0||Ps===!0)&&(Mn=Ps===!0?Um(G,O,W,pt,Be):va(G,O,W),N&&G.isNodeMaterial&&N.onUpdateProgram(G,Mn,Pt));let Wo=!1,ss=!1,Is=!1,xe=Mn.getUniforms(),_n=Pt.uniforms;if(gt.useProgram(Mn.program)&&(Wo=!0,ss=!0,Is=!0),G.id!==Y&&(Y=G.id,ss=!0),Wo||Q!==T){gt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xe.setValue(B,"projectionMatrix",T.projectionMatrix),xe.setValue(B,"viewMatrix",T.matrixWorldInverse);let fn=xe.map.cameraPosition;fn!==void 0&&fn.setValue(B,$t.setFromMatrixPosition(T.matrixWorld)),De.logarithmicDepthBuffer&&xe.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xe.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,ss=!0,Is=!0)}if(Pt.needsLights&&(Cn.state.sunShadowMap.length>0&&xe.setValue(B,"sunShadowMap",Cn.state.sunShadowMap,Xt),Cn.state.directionalShadowMap.length>0&&xe.setValue(B,"directionalShadowMap",Cn.state.directionalShadowMap,Xt),Cn.state.spotShadowMap.length>0&&xe.setValue(B,"spotShadowMap",Cn.state.spotShadowMap,Xt),Cn.state.pointShadowMap.length>0&&xe.setValue(B,"pointShadowMap",Cn.state.pointShadowMap,Xt)),W.isSkinnedMesh){xe.setOptional(B,W,"bindMatrix"),xe.setOptional(B,W,"bindMatrixInverse");let Ve=W.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),xe.setValue(B,"boneTexture",Ve.boneTexture,Xt))}W.isBatchedMesh&&(xe.setOptional(B,W,"batchingTexture"),xe.setValue(B,"batchingTexture",W._matricesTexture,Xt),xe.setOptional(B,W,"batchingIdTexture"),xe.setValue(B,"batchingIdTexture",W._indirectTexture,Xt),xe.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&xe.setValue(B,"batchingColorTexture",W._colorsTexture,Xt));let ci=q.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&K.update(W,q,Mn),(ss||Pt.receiveShadow!==W.receiveShadow)&&(Pt.receiveShadow=W.receiveShadow,xe.setValue(B,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(_n.envMapIntensity.value=O.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=ky()),ss){if(xe.setValue(B,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&Om(_n,Is),_t&&G.fog===!0&&ct.refreshFogUniforms(_n,_t),ct.refreshMaterialUniforms(_n,G,yt,Bt,M.state.transmissionRenderTarget[T.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ve=_,fn=0;for(let Oi of M.state.lightProbeGridArray)Oi.texture!==null&&(Ve.textures[fn]=Oi.texture,Ve.min[fn]=Oi.boundingBox.min,Ve.max[fn]=Oi.boundingBox.max,Ve.resolution[fn]=Oi.resolution,fn++);for(let Oi in Ve)Ve[Oi].length=fn;_n.probesSH.value=Ve.textures,_n.probesMin.value=Ve.min,_n.probesMax.value=Ve.max,_n.probesResolution.value=Ve.resolution}Jr.upload(B,nd(Pt),_n,Xt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Jr.upload(B,nd(Pt),_n,Xt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xe.setValue(B,"center",W.center),xe.setValue(B,"modelViewMatrix",W.modelViewMatrix),xe.setValue(B,"normalMatrix",W.normalMatrix),xe.setValue(B,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Ve=G.uniformsGroups;for(let fn=0,Oi=Ve.length;fn<Oi;fn++){let rd=Ve[fn];Ut.update(rd,Mn),Ut.bind(rd,Mn)}}return Mn}function Om(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Bm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(T,O,q){let G=kt.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),kt.get(T.texture).__webglTexture=O,kt.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let q=kt.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,q=0){it=T,X=O,H=q;let G=null,W=!1,_t=!1;if(T){let pt=kt.get(T);if(pt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(B.FRAMEBUFFER,pt.__webglFramebuffer),nt.copy(T.viewport),wt.copy(T.scissor),Tt=T.scissorTest,gt.viewport(nt),gt.scissor(wt),gt.setScissorTest(Tt),Y=-1;return}else if(pt.__webglFramebuffer===void 0)Xt.setupRenderTarget(T);else if(pt.__hasExternalTextures)Xt.rebindTextures(T,kt.get(T.texture).__webglTexture,kt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Yt=T.depthTexture;if(pt.__boundDepthTexture!==Yt){if(Yt!==null&&kt.has(Yt)&&(T.width!==Yt.image.width||T.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(T)}}let St=T.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(_t=!0);let Dt=kt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Dt[O])?G=Dt[O][q]:G=Dt[O],W=!0):T.samples>0&&Xt.useMultisampledRTT(T)===!1?G=kt.get(T).__webglMultisampledFramebuffer:Array.isArray(Dt)?G=Dt[q]:G=Dt,nt.copy(T.viewport),wt.copy(T.scissor),Tt=T.scissorTest}else nt.copy(Ht).multiplyScalar(yt).floor(),wt.copy(Kt).multiplyScalar(yt).floor(),Tt=re;if(q!==0&&(G=z),gt.bindFramebuffer(B.FRAMEBUFFER,G)&&gt.drawBuffers(T,G),gt.viewport(nt),gt.scissor(wt),gt.setScissorTest(Tt),W){let pt=kt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,pt.__webglTexture,q)}else if(_t){let pt=O;for(let St=0;St<T.textures.length;St++){let Dt=kt.get(T.textures[St]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+St,Dt.__webglTexture,q,pt)}}else if(T!==null&&q!==0){let pt=kt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pt.__webglTexture,q)}Y=-1};function sd(T){let O=kt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=De.textureFormatReadable(T.format),O.__typeReadable=De.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,q,G,W,_t,Rt,pt=0){if(!(T&&T.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt],Array.isArray(St)&&(St=St[0])),St){gt.bindFramebuffer(B.FRAMEBUFFER,St);try{let Dt=T.textures[pt],Yt=Dt.format,le=Dt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+pt);let Ct=sd(Dt);if(Ct.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-G&&q>=0&&q<=T.height-W&&B.readPixels(O,q,G,W,ot.convert(Yt),ot.convert(le),_t)}finally{let Dt=it!==null?kt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(B.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,O,q,G,W,_t,Rt,pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt],Array.isArray(St)&&(St=St[0])),St)if(O>=0&&O<=T.width-G&&q>=0&&q<=T.height-W){gt.bindFramebuffer(B.FRAMEBUFFER,St);let Dt=T.textures[pt],Yt=Dt.format,le=Dt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+pt);let Ct=sd(Dt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ce),B.bufferData(B.PIXEL_PACK_BUFFER,_t.byteLength,B.STREAM_READ),B.readPixels(O,q,G,W,ot.convert(Yt),ot.convert(le),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let tn=it!==null?kt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(B.FRAMEBUFFER,tn);let Be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await _0(B,Be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ce),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_t),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ce),B.deleteSync(Be),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,q=0){let G=Math.pow(2,-q),W=Math.floor(T.image.width*G),_t=Math.floor(T.image.height*G),Rt=O!==null?O.x:0,pt=O!==null?O.y:0;Xt.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,Rt,pt,W,_t),gt.unbindTexture()},this.copyTextureToTexture=function(T,O,q=null,G=null,W=0,_t=0){let Rt,pt,St,Dt,Yt,le,Ct,ce,tn,Be=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(q!==null)Rt=q.max.x-q.min.x,pt=q.max.y-q.min.y,St=q.isBox3?q.max.z-q.min.z:1,Dt=q.min.x,Yt=q.min.y,le=q.isBox3?q.min.z:0;else{let xe=Math.pow(2,-W);Rt=Math.floor(Be.width*xe),pt=Math.floor(Be.height*xe),T.isDataArrayTexture?St=Be.depth:T.isData3DTexture?St=Math.floor(Be.depth*xe):St=1,Dt=0,Yt=0,le=0}G!==null?(Ct=G.x,ce=G.y,tn=G.z):(Ct=0,ce=0,tn=0);let Ne=ot.convert(O.format),yn=ot.convert(O.type),Pt;O.isData3DTexture?(Xt.setTexture3D(O,0),Pt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xt.setTexture2DArray(O,0),Pt=B.TEXTURE_2D_ARRAY):(Xt.setTexture2D(O,0),Pt=B.TEXTURE_2D),gt.activeTexture(B.TEXTURE0),gt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),gt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),gt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Cn=gt.getParameter(B.UNPACK_ROW_LENGTH),we=gt.getParameter(B.UNPACK_IMAGE_HEIGHT),Ps=gt.getParameter(B.UNPACK_SKIP_PIXELS),Mn=gt.getParameter(B.UNPACK_SKIP_ROWS),Wo=gt.getParameter(B.UNPACK_SKIP_IMAGES);gt.pixelStorei(B.UNPACK_ROW_LENGTH,Be.width),gt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Be.height),gt.pixelStorei(B.UNPACK_SKIP_PIXELS,Dt),gt.pixelStorei(B.UNPACK_SKIP_ROWS,Yt),gt.pixelStorei(B.UNPACK_SKIP_IMAGES,le);let ss=T.isDataArrayTexture||T.isData3DTexture,Is=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let xe=kt.get(T),_n=kt.get(O),ci=kt.get(xe.__renderTarget),Ve=kt.get(_n.__renderTarget);gt.bindFramebuffer(B.READ_FRAMEBUFFER,ci.__webglFramebuffer),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let fn=0;fn<St;fn++)ss&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(T).__webglTexture,W,le+fn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(O).__webglTexture,_t,tn+fn)),B.blitFramebuffer(Dt,Yt,Dt+Rt,Yt+pt,Ct,ce,Ct+Rt,ce+pt,B.DEPTH_BUFFER_BIT,B.NEAREST);gt.bindFramebuffer(B.READ_FRAMEBUFFER,null),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||kt.has(T)){let xe=kt.get(T),_n=kt.get(O);gt.bindFramebuffer(B.READ_FRAMEBUFFER,D),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let ci=0;ci<St;ci++)ss?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xe.__webglTexture,W,le+ci):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xe.__webglTexture,W),Is?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_n.__webglTexture,_t,tn+ci):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_n.__webglTexture,_t),W!==0?B.blitFramebuffer(Dt,Yt,Dt+Rt,Yt+pt,Ct,ce,Ct+Rt,ce+pt,B.COLOR_BUFFER_BIT,B.NEAREST):Is?B.copyTexSubImage3D(Pt,_t,Ct,ce,tn+ci,Dt,Yt,Rt,pt):B.copyTexSubImage2D(Pt,_t,Ct,ce,Dt,Yt,Rt,pt);gt.bindFramebuffer(B.READ_FRAMEBUFFER,null),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Is?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Pt,_t,Ct,ce,tn,Rt,pt,St,Ne,yn,Be.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Pt,_t,Ct,ce,tn,Rt,pt,St,Ne,Be.data):B.texSubImage3D(Pt,_t,Ct,ce,tn,Rt,pt,St,Ne,yn,Be):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_t,Ct,ce,Rt,pt,Ne,yn,Be.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_t,Ct,ce,Be.width,Be.height,Ne,Be.data):B.texSubImage2D(B.TEXTURE_2D,_t,Ct,ce,Rt,pt,Ne,yn,Be);gt.pixelStorei(B.UNPACK_ROW_LENGTH,Cn),gt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we),gt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ps),gt.pixelStorei(B.UNPACK_SKIP_ROWS,Mn),gt.pixelStorei(B.UNPACK_SKIP_IMAGES,Wo),_t===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Pt),gt.unbindTexture()},this.initRenderTarget=function(T){kt.get(T).__webglFramebuffer===void 0&&Xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){X=0,H=0,it=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};function lp(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=op(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][f]);let d=op(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function op(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ze(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let v=h.getComponent(f,d);o.setComponent(f+u,d,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Hy=Math.PI*2,vs=(n,t,e)=>n+(t-n)*e,Jc=(n,t,e)=>Math.min(e,Math.max(t,n));function ir(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var up=(()=>{let t=ir(5),e=new Uint8Array(256*256*4),i=f=>{let p=new Float32Array(f*f);for(let d=0;d<p.length;d++)p[d]=t();return p},s=(f,p)=>{let d=new Float32Array(65536),v=1,m=0;for(let x=0,b=f;x<p;x++,b*=2,v*=.5){let y=i(b);m+=v;for(let _=0;_<256;_++)for(let S=0;S<256;S++){let M=S/256*b,g=_/256*b,w=M|0,I=g|0,R=M-w,C=g-I;R=R*R*(3-2*R),C=C*C*(3-2*C);let N=(w+1)%b,z=(I+1)%b;d[_*256+S]+=v*vs(vs(y[I*b+w],y[I*b+N],R),vs(y[z*b+w],y[z*b+N],R),C)}}for(let x=0;x<d.length;x++)d[x]/=m;return d},r=s(4,5),a=s(16,4),o=14,l=i(o),c=i(o),h=i(o);for(let f=0;f<256;f++)for(let p=0;p<256;p++){let d=p/256*o,v=f/256*o,m=d|0,x=v|0,b=9,y=9,_=0;for(let M=-1;M<2;M++)for(let g=-1;g<2;g++){let w=(m+g+o)%o,I=(x+M+o)%o,R=I*o+w,C=Math.hypot(m+g+l[R]-d,x+M+c[R]-v);C<b?(y=b,b=C,_=h[R]):C<y&&(y=C)}let S=(f*256+p)*4;e[S]=Jc((r[f*256+p]-.5)*1.9+.5,0,1)*255,e[S+1]=Jc((a[f*256+p]-.5)*1.8+.5,0,1)*255,e[S+2]=Jc(y-b,0,1)*255,e[S+3]=_*255}let u=new Bs(e,256,256,jn);return u.wrapS=u.wrapT=Ir,u.minFilter=xi,u.magFilter=vn,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u})(),Pe={uTime:{value:0},uNoise:{value:up},uNight:{value:0},uHero:{value:new F},uCenter:{value:new rt},uFocus:{value:new Le(0,0,0,0)},uRim:{value:new It(.5,.6,.8)},uCloud:{value:.35},uPx:{value:1}},Ni=document.getElementById("c"),ze=new Wc({canvas:Ni,antialias:!0,powerPreference:"high-performance"});ze.shadowMap.enabled=!0;ze.shadowMap.type=Ys;ze.info.autoReset=!1;var Lt=new Os;Lt.fog=new Fa(11065584,40,120);var Xe=new wn(36,1,1,260),jc=new so(16777215,6126138,1);Lt.add(jc);var xn=new oo(16777215,3);xn.castShadow=!0;Object.assign(xn.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:1,far:110});xn.shadow.bias=-5e-4;xn.shadow.normalBias=.05;xn.shadow.radius=2.2;Lt.add(xn,xn.target);var nr=[],Kc=new Ws(16757854,0,13,1.5);Lt.add(Kc);var Qc=[0,1,2].map(()=>{let n=new Ws(16754250,0,12,1.5);return Lt.add(n),n}),Zi=[0,1].map(()=>{let n=new Ws(16777215,0,12,1.6);return n.userData={t:0,d:1,i:0},Lt.add(n),n});function Ms(n,t,e,i,s=60,r=.3){let a=Zi[0].userData.t/Zi[0].userData.d<=Zi[1].userData.t/Zi[1].userData.d?Zi[0]:Zi[1];a.position.set(n,t,e),a.color.set(i),a.userData={t:r,d:r,i:s}}{let n=new Os;n.add(new Ue(new Zn(10,24,12),new nn({side:an,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){float h=normalize(p).y;vec3 c=mix(vec3(.95,.9,.8),vec3(.42,.62,.95),smoothstep(0.,.6,h));c=mix(c,vec3(.30,.33,.2),smoothstep(.02,-.15,h));c+=vec3(3.,2.5,1.8)*smoothstep(.9,.99,dot(normalize(p),normalize(vec3(.5,.7,.4))));gl_FragColor=vec4(c,1.);}"})));let t=new jr(ze);Lt.environment=t.fromScene(n,.03).texture,t.dispose()}var Gy="uniform sampler2D uNoise;uniform float uTime;";function vi({char:n=!1,sway:t=!1,fade:e=!1,instColor:i=!1,side:s=Ii}={}){let r=new ds({vertexColors:!0,roughness:1,metalness:1,side:s});r.defines={...r.defines,...n&&{LF_CHAR:1},...t&&{LF_SWAY:1},...e&&{LF_FADE:1}};let a=r.userData.u=n?{uFlash:{value:0},uDis:{value:0},uGlowC:{value:new It(0,0,0)},uTint:{value:new It(1,1,1)}}:{};return r.onBeforeCompile=o=>{Object.assign(o.uniforms,Pe,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aFx; varying vec4 vFx; varying vec3 vWP; varying vec3 vLP; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFx = aFx; vLP = position;
mat4 lfM = modelMatrix;
#ifdef USE_INSTANCING
lfM = modelMatrix * instanceMatrix;
#endif
vWP = (lfM * vec4(transformed, 1.)).xyz;
#ifdef LF_SWAY
float lfA = aFx.y;
transformed.x += (sin(uTime*1.25 + vWP.x*.33 + vWP.z*.21)*.09 + sin(uTime*3.1 + vWP.x*1.9 + vWP.y*2.)*.022) * lfA;
transformed.z += (cos(uTime*1.05 + vWP.z*.37)*.06 + sin(uTime*3.7 + vWP.z*2.1)*.02) * lfA;
#endif`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vFx; varying vec3 vWP; varying vec3 vLP; ${Gy} uniform float uNight; uniform float uCloud; uniform vec4 uFocus; uniform vec3 uRim;
#ifdef LF_CHAR
uniform float uFlash; uniform float uDis; uniform vec3 uGlowC; uniform vec3 uTint;
#endif
float bayer4(vec2 p){ivec2 i=ivec2(mod(p,4.));int k=i.x+i.y*4;float v[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);return (v[k]+.5)/16.;}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
#ifdef LF_FADE
if (uFocus.z > 0. && vViewPosition.z < uFocus.w - 1.2) {
  float q = smoothstep(uFocus.z, uFocus.z*.55, distance(gl_FragCoord.xy, uFocus.xy));
  if (q*.8 > bayer4(gl_FragCoord.xy)) discard;
}
#endif
float lfEdge = 0.;
#ifdef LF_CHAR
if (uDis > 0.) { float n = texture2D(uNoise, vLP.xy*.55 + vLP.z*.37).g; if (n < uDis) discard; lfEdge = smoothstep(uDis + .16, uDis, n); }
#endif`).replace("#include <color_fragment>",`#include <color_fragment>
#ifdef LF_CHAR
diffuseColor.rgb *= uTint;
#endif
diffuseColor.rgb *= .93 + .14 * texture2D(uNoise, vWP.xz*.21 + vWP.y*.17).g;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFx.w;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFx.z;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * (vFx.x >= 0. ? vFx.x : -vFx.x * uNight);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float lfCl = 1. - uCloud * smoothstep(.45,.75, texture2D(uNoise, vWP.xz*.011 + uTime*vec2(.0035,.002)).r);
reflectedLight.directDiffuse *= lfCl; reflectedLight.directSpecular = min(reflectedLight.directSpecular * lfCl, vec3(1.5));`).replace("#include <opaque_fragment>",`
#ifdef LF_CHAR
float lfF = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.);
outgoingLight += (uRim * .75 + uGlowC * 2.2) * lfF + uGlowC * .12;
outgoingLight = mix(outgoingLight, vec3(1.25,1.1,.95), uFlash);
outgoingLight += vec3(4.,1.5,.35) * lfEdge;
#endif
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>"lf"+ +n+ +t+ +e,r}var sn={solid:vi({fade:!0}),foliage:vi({sway:!0,fade:!0,side:gn}),prop:vi()};function Vy(n,t,e,i){let s=[],r=n/2,a=t/2,o=e/2,l=(d,v,m)=>{let x=v[0]-d[0],b=v[1]-d[1],y=v[2]-d[2],_=m[0]-d[0],S=m[1]-d[1],M=m[2]-d[2],g=(b*M-y*S)*d[0]+(y*_-x*M)*d[1]+(x*S-b*_)*d[2];s.push(...d,...g>0?v:m,...g>0?m:v)},c=(d,v,m,x)=>{l(d,v,m),l(d,m,x)},h=(d,v,m)=>[d*r,v*(a-i),m*(o-i)],u=(d,v,m)=>[d*(r-i),v*a,m*(o-i)],f=(d,v,m)=>[d*(r-i),v*(a-i),m*o];for(let d of[-1,1]){c(h(d,-1,-1),h(d,1,-1),h(d,1,1),h(d,-1,1)),c(u(-1,d,-1),u(1,d,-1),u(1,d,1),u(-1,d,1)),c(f(-1,-1,d),f(1,-1,d),f(1,1,d),f(-1,1,d));for(let v of[-1,1]){c(h(d,v,-1),h(d,v,1),u(d,v,1),u(d,v,-1)),c(h(d,-1,v),h(d,1,v),f(d,1,v),f(d,-1,v)),c(u(-1,d,v),u(1,d,v),f(1,d,v),f(-1,d,v));for(let m of[-1,1])l(h(d,v,m),u(d,v,m),f(d,v,m))}}let p=new ve;return p.setAttribute("position",new Vt(s,3)),p}var cp=new Map;function Wy(n,t,e,i){let s=[n,t,e,i].map(a=>a.toFixed(3)).join(),r=cp.get(s);return r||(r=i>.004?Vy(n,t,e,i):new fs(n,t,e),cp.set(s,r)),r}var Kr=new je,tr=new It,Yc=new It,Ee=class{constructor(t=1){this.g=[],this.rng=ir(t),this.base=null}add(t,e,i=0,s=0,r=0,a={}){let o=t.index?t.toNonIndexed():t.clone();a.smooth||o.deleteAttribute("normal");for(let w of Object.keys(o.attributes))w!=="position"&&w!=="normal"&&o.deleteAttribute(w);o.computeBoundingBox();let l=o.boundingBox.min.y,c=Math.max(1e-4,o.boundingBox.max.y-l),h=o.attributes.position.count,u=new Float32Array(h*3),f=new Float32Array(h*4),p=o.attributes.position;tr.set(e);let d=a.top!==void 0;d&&Yc.set(a.top);let v=a.grad??.18,m=a.jit??.06,x=[];for(let w=0;w<h;w++)x.push((p.getY(w)-l)/c);for(let w=0;w<h;w+=3){let I=1+(this.rng()-.5)*2*m;for(let R=0;R<3&&w+R<h;R++){let C=x[w+R],N=(1-v*(1-C))*I,z=(w+R)*3;u[z]=(d?vs(tr.r,Yc.r,C):tr.r)*N,u[z+1]=(d?vs(tr.g,Yc.g,C):tr.g)*N,u[z+2]=(d?vs(tr.b,Yc.b,C):tr.b)*N}}Kr.position.set(i,s,r),Kr.rotation.set(...a.r||[0,0,0]);let b=a.s??1;Array.isArray(b)?Kr.scale.set(...b):Kr.scale.setScalar(b),Kr.updateMatrix(),o.applyMatrix4(Kr.matrix),this.base&&o.applyMatrix4(this.base),a.smooth||o.computeVertexNormals();let y=a.sway||0,_=a.em||0,S=a.metal||0,M=a.rough??.82,g=o.attributes.position;for(let w=0;w<h;w++)f[w*4]=_,f[w*4+1]=typeof y=="function"?y(g.getY(w)):y,f[w*4+2]=S,f[w*4+3]=M;return o.setAttribute("color",new Ze(u,3)),o.setAttribute("aFx",new Ze(f,4)),this.g.push(o),this}box(t,e,i,s,r,a,o,l={}){return this.add(Wy(t,e,i,l.b??Math.min(.07,Math.min(t,e,i)*.22)),s,r,a,o,l)}cyl(t,e,i,s,r,a,o,l,c){return this.add(new gi(t,e,i,s),r,a,o,l,c)}cone(t,e,i,s,r,a,o,l){return this.add(new Va(t,e,i),s,r,a,o,l)}ball(t,e,i,s,r,a={}){return this.add(new qi(t,a.d??1),e,i,s,r,a)}rock(t,e,i,s,r,a={}){let o=new Wa(t,0),l=o.attributes.position,c=this.rng()*9;for(let h=0;h<l.count;h++){let u=l.getX(h),f=l.getY(h),p=l.getZ(h),d=1+Math.sin(u*5/t+c)*Math.cos(p*4/t+f*3/t+c)*.13;l.setXYZ(h,u*d,f*d,p*d)}return this.add(o,e,i,s,r,a)}torus(t,e,i,s,r,a,o={}){return this.add(new eo(t,e,o.a??5,o.b2??14,o.arc??Hy),i,s,r,a,o)}plate(t,e,i,s,r,a,o={}){let l=new kr(t.map(u=>new rt(u[0],u[1]))),c=o.bev??e*.5,h=new to(l,{depth:Math.max(.001,e-c),bevelEnabled:c>0,bevelThickness:c/2,bevelSize:o.bs??c*.8,bevelSegments:1,curveSegments:3});return h.translate(0,0,-(e-c)/2),this.add(h,i,s,r,a,o)}tube(t,e,i,s={}){return this.add(new no(new zr(t.map(r=>new F(...r))),s.seg??t.length*3,e,s.a??5),i,0,0,0,s)}at(t,e,i,s=0,r=1){let a=new _e().compose(new F(t,e,i),new Nn().setFromEuler(new Fn(0,s,0)),new F(r,r,r));return this.base=a,this}geo(){let t=lp(this.g);return this.g=[],t.computeBoundingSphere(),t.userData.shared=!0,t}mesh(t=sn.solid,e=!0){let i=new Ue(this.geo(),t);return i.castShadow=e,i.receiveShadow=!0,i}},ys={low:{dpr:1,post:!1,ao:!1,msaa:0,shadow:1024,grass:5e3,lights:1},medium:{dpr:1.5,post:!0,ao:!1,msaa:2,shadow:2048,grass:9e3,lights:3},high:{dpr:2,post:!0,ao:!0,msaa:4,shadow:2048,grass:17e3,lights:6},ultra:{dpr:2,post:!0,ao:!0,msaa:4,shadow:4096,grass:3e4,lights:6}};if(!ze.extensions.has("EXT_color_buffer_float")&&!ze.extensions.has("EXT_color_buffer_half_float"))for(let n in ys)Object.assign(ys[n],{post:!1,ao:!1});var hp=["low","medium","high","ultra"],fp=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,Je={mode:"auto",tier:fp?"medium":"high",onChange:[]};try{let n=localStorage.getItem("lanternfall.gfx");(n==="auto"||ys[n])&&(Je.mode=n)}catch{}Je.mode!=="auto"&&(Je.tier=Je.mode);function eh(n){Je.mode=n,Je.tier=n==="auto"?fp?"medium":"high":n,Qn.t=Qn.n=0,Qn.wait=2;try{localStorage.setItem("lanternfall.gfx",n)}catch{}of()}function of(){let n=ys[Je.tier];ze.toneMapping=n.post?ii:co,xn.shadow.mapSize.x!==n.shadow&&(xn.shadow.mapSize.set(n.shadow,n.shadow),xn.shadow.map&&(xn.shadow.map.dispose(),xn.shadow.map=null)),[Kc,Zi[0],Qc[0],Zi[1],Qc[1],Qc[2]].forEach((e,i)=>{e.visible=i<n.lights}),_p(),Je.onChange.forEach(e=>e(n))}var Qn={t:0,n:0,wait:3};function dp(n){if(!(Je.mode!=="auto"||Je.tier==="low")){if(Qn.wait>0){Qn.wait-=Math.min(n,250)/1e3;return}Qn.t+=n,Qn.n++,!(Qn.t<2500)&&(Qn.t/Qn.n>25&&(Je.tier=hp[hp.indexOf(Je.tier)-1],of(),Qn.wait=2),Qn.t=Qn.n=0)}}var Xy=new Xs(-1,1,1,-1,0,1),pp=new Os,mp=new ve;mp.setAttribute("position",new Vt([-1,-1,0,3,-1,0,-1,3,0],3));var lf=new Ue(mp);lf.frustumCulled=!1;pp.add(lf);var To=(n,t,e={})=>new nn({uniforms:t,vertexShader:"varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;
`+n,depthTest:!1,depthWrite:!1,toneMapped:!1,...e});function wo(n,t){lf.material=n,ze.setRenderTarget(t),ze.render(pp,Xy)}var ea=()=>({value:new rt}),Ji=()=>({value:null}),$c=To(`uniform sampler2D t;uniform vec2 px;uniform float th;
void main(){vec3 c=texture2D(t,vUv).rgb*4.;vec2 h=px;
c+=texture2D(t,vUv+vec2(-h.x,-h.y)).rgb+texture2D(t,vUv+vec2(h.x,-h.y)).rgb+texture2D(t,vUv+vec2(-h.x,h.y)).rgb+texture2D(t,vUv+h).rgb;c/=8.;
if(th>0.){c=min(c,vec3(14.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.2,l);}
gl_FragColor=vec4(c,1.);}`,{t:Ji(),px:ea(),th:{value:0}}),Zc=To(`uniform sampler2D t;uniform vec2 px;uniform float k;
void main(){vec2 h=px;vec3 c=texture2D(t,vUv).rgb*4.;
c+=2.*(texture2D(t,vUv+vec2(h.x,0.)).rgb+texture2D(t,vUv-vec2(h.x,0.)).rgb+texture2D(t,vUv+vec2(0.,h.y)).rgb+texture2D(t,vUv-vec2(0.,h.y)).rgb);
c+=texture2D(t,vUv+h).rgb+texture2D(t,vUv-h).rgb+texture2D(t,vUv+vec2(h.x,-h.y)).rgb+texture2D(t,vUv+vec2(-h.x,h.y)).rgb;
gl_FragColor=vec4(c/16.*k,1.);}`,{t:Ji(),px:ea(),k:{value:1}},{blending:Zs,blendSrc:xs,blendDst:xs,transparent:!0}),gp=`uniform sampler2D d;uniform vec2 nf;uniform vec2 pj;
float vz(vec2 u){float z=texture2D(d,u).r;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}
vec3 vp(vec2 u){float z=vz(u);return vec3((u*2.-1.)*pj*z,z);}`,xp=()=>({d:Ji(),nf:ea(),pj:ea()}),nf=To(gp+`uniform vec2 px;
void main(){vec3 p=vp(vUv);if(p.z>120.){gl_FragColor=vec4(1.,p.z,0.,1.);return;}
vec3 a=vp(vUv+vec2(px.x,0.))-p,b=p-vp(vUv-vec2(px.x,0.)),c=vp(vUv+vec2(0.,px.y))-p,e=p-vp(vUv-vec2(0.,px.y));
vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));if(n.z>0.)n=-n;
float r=.75/(p.z*pj.y*2.),ang=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,o=0.;
for(int i=0;i<12;i++){float f=(float(i)+.5)/12.;ang+=2.4;vec2 u=vUv+vec2(cos(ang)*pj.y/pj.x,sin(ang))*r*sqrt(f);vec3 v=vp(u)-p;float dd=dot(v,v);o+=max(0.,dot(v,n)-.03)/(dd+.06)*step(dd,1.6);}
gl_FragColor=vec4(clamp(1.-o*.115,0.,1.),p.z,0.,1.);}`,{...xp(),px:ea()}),sf=To(`uniform sampler2D t;uniform vec2 px;
void main(){vec2 c=texture2D(t,vUv).rg;float s=0.,w=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=texture2D(t,vUv+(vec2(x,y)-.5)*px).rg;float k=1./(1.+8.*abs(q.g-c.g));s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`,{t:Ji(),px:ea()}),ri={exposure:{value:1},sat:{value:1.1},lift:{value:new It(0,0,0)},gain:{value:new It(1,1,1)},bloom:{value:.9},vig:{value:.35},hurt:{value:0},dof:{value:new F(22,9,1)}},rf=To(gp+`uniform sampler2D t,b,h1,h2,ao;uniform float exposure,sat,bloom,vig,hurt,uTime,useAo;uniform vec3 lift,gain,dof;
vec3 aces(vec3 x){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(B*x,0.,1.);}
void main(){vec2 q=vUv-.5;float z=vz(vUv);
vec3 c=texture2D(t,vUv).rgb;
if(useAo>.5){float o=texture2D(ao,vUv).r;c*=mix(vec3(.16,.13,.24),vec3(1.),o);}
float co=max(smoothstep(dof.y*.55,dof.y*1.6,abs(z-dof.x)),smoothstep(.30,.56,abs(q.y))*.75)*dof.z;
c=mix(c,mix(texture2D(h1,vUv).rgb,texture2D(h2,vUv).rgb,smoothstep(.4,1.,co)),smoothstep(0.,.45,co));
c+=texture2D(b,vUv).rgb*bloom;
c*=exposure*gain;c=aces(c*1.45);
float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=lift*(1.-l)*(1.-l);c=mix(c,c*c*(3.-2.*c),.22);
float v=dot(q,q);c*=1.-vig*smoothstep(.12,.62,v);c=mix(c,vec3(.75,.03,.02),hurt*smoothstep(.08,.5,v));
c=max(c,0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;
gl_FragColor=vec4(c,1.);}`,{...xp(),t:Ji(),b:Ji(),h1:Ji(),h2:Ji(),ao:Ji(),useAo:{value:0},uTime:Pe.uTime,...ri}),cn=null,af={type:Bn,depthBuffer:!1};function qy(n,t,e){if(cn&&([cn.main,cn.ao,cn.ao2,...cn.mips].forEach(c=>c&&c.dispose()),cn.main.depthTexture.dispose(),cn=null),!e.post)return;let i=new mn(n,t,{type:Bn,samples:e.msaa,depthTexture:new mi(n,t)}),s=[],r=n,a=t;for(let c=0;c<7;c++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),s.push(new mn(r,a,af));let o=Math.max(2,n>>1),l=Math.max(2,t>>1);cn={main:i,mips:s,ao:e.ao?new mn(o,l,af):null,ao2:e.ao?new mn(o,l,af):null}}function _p(){let n=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),e=ys[Je.tier],i=Math.min(window.devicePixelRatio||1,e.dpr);ze.setPixelRatio(i),ze.setSize(n,t,!1),Pe.uPx.value=i,Xe.aspect=n/t,Xe.updateProjectionMatrix(),qy(Math.floor(n*i),Math.floor(t*i),e)}window.addEventListener("resize",_p);function cf(){if(ze.info.reset(),!cn){ze.toneMappingExposure=ri.exposure.value*1.05,ze.setRenderTarget(null),ze.render(Lt,Xe);return}let{main:n,mips:t}=cn;ze.setRenderTarget(n),ze.render(Lt,Xe);let e=Math.tan(Xe.fov*Math.PI/360)*Xe.aspect,i=Math.tan(Xe.fov*Math.PI/360);for(let o of[nf,rf])o.uniforms.d.value=n.depthTexture,o.uniforms.nf.value.set(Xe.near,Xe.far),o.uniforms.pj.value.set(e,i);let s=ze.autoClear;ze.autoClear=!1,cn.ao&&(nf.uniforms.px.value.set(1/n.width,1/n.height),wo(nf,cn.ao),sf.uniforms.t.value=cn.ao.texture,sf.uniforms.px.value.set(1/cn.ao.width,1/cn.ao.height),wo(sf,cn.ao2));let r=n;for(let o=0;o<t.length;o++)$c.uniforms.t.value=r.texture,$c.uniforms.px.value.set(1/r.width,1/r.height),$c.uniforms.th.value=o===2?.95:0,wo($c,t[o]),r=t[o];for(let o=t.length-1;o>2;o--)Zc.uniforms.t.value=t[o].texture,Zc.uniforms.px.value.set(1/t[o].width,1/t[o].height),Zc.uniforms.k.value=.8,wo(Zc,t[o-1]);let a=rf.uniforms;a.t.value=n.texture,a.b.value=t[2].texture,a.h1.value=t[0].texture,a.h2.value=t[1].texture,a.useAo.value=cn.ao?1:0,a.ao.value=cn.ao?cn.ao2.texture:null,wo(rf,null),ze.autoClear=s}var er={day:{az:.9,el:.95,sun:16773328,si:3.5,sky:13625599,gnd:8030792,hi:.95,env:.42,fog:12574958,top:4165596,ex:.98,night:0,sat:1.12,lift:[0,.004,.014],gain:[1.02,1,.98],rim:[.55,.62,.7],cloud:.4,bloom:.6},golden:{az:1.25,el:.62,sun:16764810,si:3.9,sky:16769728,gnd:8022592,hi:.85,env:.36,fog:16175776,top:6987984,ex:1,night:.25,sat:1.14,lift:[.012,.004,.02],gain:[1.05,1,.92],rim:[.9,.62,.35],cloud:.3,bloom:.75},sunset:{az:1.45,el:.42,sun:16751189,si:3.9,sky:15249608,gnd:6965832,hi:.85,env:.3,fog:15507324,top:5921448,ex:1.02,night:.65,sat:1.15,lift:[.02,0,.035],gain:[1.05,.97,.95],rim:[1.1,.5,.3],cloud:.2,bloom:.9},dusk:{az:-.9,el:.6,sun:11116799,si:1.7,sky:10129632,gnd:4867176,hi:1.15,env:.26,fog:7628968,top:2894954,ex:1.12,night:.9,sat:1.12,lift:[.012,.004,.04],gain:[1,.97,1.05],rim:[.7,.55,1.1],cloud:.1,bloom:1},night:{az:-.7,el:.85,sun:10470655,si:1.75,sky:7311320,gnd:2898520,hi:1.05,env:.2,fog:2901112,top:792120,ex:1.02,night:1,sat:1.12,lift:[0,.008,.035],gain:[.96,1,1.07],rim:[.45,.7,1.3],cloud:.25,bloom:1.05},blood:{az:-1.1,el:.6,sun:16748410,si:2.1,sky:9071296,gnd:4204618,hi:1.05,env:.2,fog:4990032,top:1838128,ex:1.04,night:1,sat:1.15,lift:[.022,0,.03],gain:[1.06,.95,1],rim:[1.4,.4,.5],cloud:.3,bloom:1.1},dawn:{az:1.3,el:.5,sun:16763296,si:3.7,sky:16767462,gnd:8022616,hi:1,env:.4,fog:16767176,top:8040680,ex:1.06,night:.3,sat:1.12,lift:[.018,.006,.02],gain:[1.04,1,.98],rim:[1,.7,.6],cloud:.2,bloom:.85}},vp=["golden","day","day","golden","golden","sunset","dusk","dusk","night","night","blood"],Eo=n=>new It(n),yp=n=>({...n,sun:Eo(n.sun),sky:Eo(n.sky),gnd:Eo(n.gnd),fog:Eo(n.fog),top:Eo(n.top)});for(let n in er)er[n]=yp(er[n]);var de=yp(er.golden);de.lift=[...de.lift];de.gain=[...de.gain];de.rim=[...de.rim];for(let n of["sun","sky","gnd","fog","top"])de[n]=er.golden[n].clone();var th=er.golden,nh={top:{value:de.top},hor:{value:de.fog},sunC:{value:de.sun},sunD:{value:new F},uNight:Pe.uNight,uTime:Pe.uTime,uNoise:Pe.uNoise};function Ao(n,t){th=er[n]||th,t&&hf(1e3)}function hf(n){let t=1-Math.exp(-.9*n);for(let e in th){let i=th[e];if(i.isColor)de[e].lerp(i,t);else if(Array.isArray(i))for(let s=0;s<3;s++)de[e][s]=vs(de[e][s],i[s],t);else de[e]=vs(de[e],i,t)}xn.color.copy(de.sun),xn.intensity=de.si,jc.color.copy(de.sky),jc.groundColor.copy(de.gnd),jc.intensity=de.hi,Lt.environmentIntensity=de.env,Lt.fog.color.copy(de.fog),Pe.uNight.value=de.night,Pe.uCloud.value=de.cloud,Pe.uRim.value.setRGB(...de.rim),ri.exposure.value=de.ex,ri.sat.value=de.sat,ri.lift.value.setRGB(...de.lift),ri.gain.value.setRGB(...de.gain),ri.bloom.value=de.bloom,nh.sunD.value.set(Math.sin(de.az)*Math.cos(de.el),Math.sin(de.el),Math.cos(de.az)*Math.cos(de.el))}hf(1e3);var ta=new F;function Mp(n,t,e,i){Pe.uTime.value+=n,hf(n);let s=Pe.uTime.value,r=Pe.uNight.value,a=54/xn.shadow.mapSize.x*8,o=Math.round(e.x/a)*a,l=Math.round(e.z/a)*a;if(xn.target.position.set(o,0,l),xn.position.copy(nh.sunD.value).multiplyScalar(48).add(xn.target.position),Pe.uHero.value.set(t.x,0,t.z),Pe.uCenter.value.set(e.x,e.z-3),Kc.position.set(t.x-.6,3.1,t.z+1.7),Kc.intensity=r*r*(13+Math.sin(s*9)*.8+Math.sin(s*23)*.5),nr.length){let c=nr.map(h=>[(h.x-e.x)**2+(h.z-e.z)**2,h]).sort((h,u)=>h[0]-u[0]);Qc.forEach((h,u)=>{let f=c[u];f&&(h.position.set(f[1].x,f[1].y,f[1].z),h.intensity=r*13*Jc(1-(Math.sqrt(f[0])-15)/5,0,1)*(1+Math.sin(s*7+u*3)*.04))})}for(let c of Zi){let h=c.userData;h.t>0?(h.t=Math.max(0,h.t-n),c.intensity=h.i*(h.t/h.d)**1.5):c.intensity=0}if(i){ta.set(t.x,1,t.z);let c=-ta.clone().applyMatrix4(Xe.matrixWorldInverse).z;ta.project(Xe);let h=Ni.width,u=Ni.height;Pe.uFocus.value.set((ta.x*.5+.5)*h,(ta.y*.5+.5)*u,u*.17,c),ri.dof.value.set(c,13,.85)}else{Pe.uFocus.value.z=0;let c=Xe.position.distanceTo(ta.set(t.x,1,t.z));ri.dof.value.set(c,9,1)}}var bp=of;var Kn=30,Tn=[],te=Math.PI*2,ih=n=>((n+Math.PI)%te+te)%te-Math.PI,zn=[-15,-9],Ap=[.35,1.95,3.6,5.1],lh=[],Rp=[],Cp=Rp,ia=(n,t,e)=>new F(n,t,e),rr=(n,t)=>{let e=Math.hypot(n,t);return e>34?(Math.sin(n*.31)+Math.cos(t*.27))*.45*Math.min(1,(e-34)/8)+Math.pow(Math.max(0,e-52)/40,2)*9:0},Pp=`
float lfH(vec2 p){float r=length(p);return r>34.?(sin(p.x*.31)+cos(p.y*.27))*.45*min(1.,(r-34.)/8.)+pow(max(0.,r-52.)/40.,2.)*9.:0.;}
float lfRoad(vec2 p){float r=length(p);float m=1.-smoothstep(1.25,1.75,abs(r-18.3));
${Ap.map(n=>`{vec2 d=vec2(${Math.sin(n).toFixed(5)},${Math.cos(n).toFixed(5)});float t=dot(p,d);m=max(m,(1.-smoothstep(1.35,1.9,abs(p.x*d.y-p.y*d.x)))*step(5.,t)*(1.-smoothstep(33.,37.,t)));}`).join(`
`)}
return m;}
float lfPlaza(vec2 p){return 1.-smoothstep(6.7,6.95,length(p));}
float lfPond(vec2 p){return 1.-smoothstep(4.9,5.9,length(p-vec2(${zn[0]}.,${zn[1]}.)));}
vec3 lfGrass(vec2 p){float a=texture2D(uNoise,p*.013).r,b=texture2D(uNoise,p*.05+.3).g;
return mix(mix(vec3(.115,.245,.035),vec3(.235,.36,.055),a),vec3(.36,.40,.085),smoothstep(.55,.95,b)*.55);}
`;function na(n,t,e=sn.solid,i=!0){if(!t.length)return null;if(t.length>40){let s=Array.from({length:8},()=>[]);if(t.forEach(r=>s[Math.floor((Math.atan2(r.x,r.z)/te+.5)*7.999)].push(r)),s.every(r=>r.length<=40)||t.length>80)return s.map(r=>Sp(n,r,e,i))}return Sp(n,t,e,i)}function Sp(n,t,e,i){if(!t.length)return null;let s=new zs(n,e,t.length),r=new je,a=new It;return t.forEach((o,l)=>{r.position.set(o.x,o.y??0,o.z),r.rotation.set(o.rx||0,o.ry||0,o.rz||0);let c=o.s??1;Array.isArray(c)?r.scale.set(...c):r.scale.setScalar(c),r.updateMatrix(),s.setMatrixAt(l,r.matrix),s.setColorAt(l,a.set(o.c??16777215))}),s.castShadow=i,s.receiveShadow=!0,Lt.add(s),s}function Yy(){let n=new $n(300,300,150,150);n.rotateX(-Math.PI/2);let t=n.attributes.position;for(let s=0;s<t.count;s++)t.setY(s,rr(t.getX(s),t.getZ(s)));n.computeVertexNormals();let e=new ds({roughness:.96,metalness:0});e.onBeforeCompile=s=>{Object.assign(s.uniforms,Pe),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;uniform sampler2D uNoise;uniform float uTime,uCloud;`+Pp).replace("#include <color_fragment>",`
vec2 p=vWP.xz;vec4 n1=texture2D(uNoise,p*.045),n2=texture2D(uNoise,p*.19),n3=texture2D(uNoise,p*.8);
vec3 gr=lfGrass(p)*(.62+.5*n2.g);
gr=mix(gr,vec3(.30,.235,.12)*(.7+.5*n3.g),smoothstep(.66,.8,n1.g)*.5);
vec3 dirt=mix(vec3(.47,.345,.185),vec3(.66,.52,.315),n2.r)*(.78+.4*n3.g);
dirt*=1.-.28*smoothstep(.10,.0,n2.b)*step(.45,n1.r);
float w=(n2.g-.5)*.55+(n3.g-.5)*.25;
float rd=smoothstep(.35,.62,lfRoad(p)+w);
float edge=smoothstep(.12,.4,lfRoad(p)+w)*(1.-rd);
vec3 c=mix(gr,dirt,rd);c*=1.-.28*edge;
float r=length(p);
float pl=lfPlaza(p);c=mix(c,vec3(.33,.27,.19)*(.7+.5*n3.g),pl);
c*=1.-.35*smoothstep(3.1,2.0,r);
float pd=smoothstep(.2,.75,lfPond(p)+w*.7);c=mix(c,vec3(.25,.19,.105)*(.7+.5*n3.g),pd);
diffuseColor.rgb=c;`).replace("#include <normal_fragment_maps>",`{vec2 q=vWP.xz*.55;float h0=texture2D(uNoise,q).g,hx=texture2D(uNoise,q+vec2(.006,0.)).g,hz=texture2D(uNoise,q+vec2(0.,.006)).g;
normal=normalize(normal+(viewMatrix*vec4((h0-hx)*1.6,0.,(h0-hz)*1.6,0.)).xyz);}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=1.-uCloud*smoothstep(.45,.75,texture2D(uNoise,vWP.xz*.011+uTime*vec2(.0035,.002)).r);`)};let i=new Ue(n,e);i.receiveShadow=!0,Lt.add(i)}var wp,Ep,sh=[54,46];function $y(n){let t=new Vs({side:gn,vertexColors:n==="flower"});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Pe),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aOff;attribute vec3 aCol;varying vec3 vC;varying vec3 vWP;uniform sampler2D uNoise;uniform float uTime;uniform vec3 uHero;uniform vec2 uCenter;`+Pp.replace(/texture2D/g,"texture2D")).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`
vec2 sz=vec2(${sh[0]}.,${sh[1]}.);vec2 lo=uCenter-sz*.5;vec2 c=lo+mod(aOff.xy-lo,sz);
vec2 e=abs(c-uCenter)/(sz*.5);float n=texture2D(uNoise,c*.05).g,n4=texture2D(uNoise,c*.02+.5).r;
float bare=max(max(lfRoad(c)+(n-.5)*.5,lfPlaza(c)*2.),lfPond(c)*1.6);
float s=aOff.w*(1.-smoothstep(.22,.5,bare))*(1.-smoothstep(.86,1.,max(e.x,e.y)))*(.65+.7*n4);
${n==="flower"?"s*=smoothstep(.5,.62,texture2D(uNoise,c*.031+.21).r);":""}
float cs=cos(aOff.z),sn=sin(aOff.z);vec3 transformed=position*s;transformed.xz=mat2(cs,sn,-sn,cs)*transformed.xz;
float h=position.y;float gust=texture2D(uNoise,c*.018-uTime*vec2(.045,.02)).r;
vec2 wd=vec2(.9,.42)*((gust-.35)*.55+sin(uTime*2.6+c.x*1.7+c.y*1.3)*.05);
vec2 d=c-uHero.xz;float dl=length(d)+1e-3;float ps=smoothstep(1.25,.15,dl);
transformed.xz+=(wd+d/dl*ps*.7)*h*h*2.2*s;transformed.y*=1.-ps*.55;
transformed+=vec3(c.x,lfH(c),c.y);vWP=transformed;
${n==="flower"?"vC=mix(vec3(.12,.25,.04),aCol,step(.5,color.r));":"vec3 b=lfGrass(c);vC=mix(b*.62,b*1.55+vec3(.05,.05,0.)+gust*vec3(.06,.07,.01),clamp(h*2.6,0.,1.))*aCol;"}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;varying vec3 vWP;uniform sampler2D uNoise;uniform float uTime,uCloud;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection = 1.0;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=1.-uCloud*smoothstep(.45,.75,texture2D(uNoise,vWP.xz*.011+uTime*vec2(.0035,.002)).r);`)},t.customProgramCacheKey=()=>"wrap"+n,t}function Tp(n,t,e,i,s){let r=ir(e==="flower"?77:33),a=new qs;a.index=n.index;for(let u in n.attributes)a.setAttribute(u,n.attributes[u]);let o=new Float32Array(t*4),l=new Float32Array(t*3),c=new It;for(let u=0;u<t;u++){if(o.set([r()*sh[0],r()*sh[1],r()*te,i*(.7+r()*.6)],u*4),s)c.set(s[Math.floor(r()*s.length)]);else{let f=.85+r()*.3;c.setRGB(f*(.95+r()*.15),f,f*.9)}l.set([c.r,c.g,c.b],u*3)}a.setAttribute("aOff",new pi(o,4)),a.setAttribute("aCol",new pi(l,3)),a.instanceCount=t;let h=new Ue(a,$y(e));return h.frustumCulled=!1,h.receiveShadow=!0,Lt.add(h),h}function Zy(){let n=[],t=[],e=ir(3);for(let h=0;h<4;h++){let u=h/4*te+e(),f=Math.sin(u)*.09,p=Math.cos(u)*.09,d=.034,v=.3+e()*.22,m=Math.sin(u)*v*.42,x=Math.cos(u)*v*.42,b=Math.cos(u)*d,y=-Math.sin(u)*d,_=n.length/3;n.push(f-b,0,p-y,f+b,0,p+y,f-b*.7+m*.3,v*.55,p-y*.7+x*.3,f+b*.7+m*.3,v*.55,p+y*.7+x*.3,f+m,v,p+x),t.push(_,_+1,_+2,_+1,_+3,_+2,_+2,_+3,_+4)}let i=new ve;i.setAttribute("position",new Vt(n,3)),i.setAttribute("normal",new Vt(n.map((h,u)=>u%3===1?1:0),3)),i.setIndex(t),wp=Tp(i,ys.ultra.grass,"grass",1);let s=[],r=[],a=[],o=(h,u,f,p)=>{let d=s.length/3;s.push(...h,...u,...f);for(let v=0;v<3;v++)r.push(p,p,p);a.push(d,d+1,d+2)};o([-.012,0,0],[.012,0,0],[0,.34,0],0);for(let h=0;h<5;h++){let u=h/5*te,f=u+.62,p=u+.31;o([0,.335,0],[Math.sin(u)*.085,.36,Math.cos(u)*.085],[Math.sin(p)*.125,.35,Math.cos(p)*.125],1),o([0,.335,0],[Math.sin(p)*.125,.35,Math.cos(p)*.125],[Math.sin(f)*.085,.36,Math.cos(f)*.085],1)}let l=new ve;l.setAttribute("position",new Vt(s,3)),l.setAttribute("color",new Vt(r,3)),l.setAttribute("normal",new Vt(s.map((h,u)=>u%3===1?1:0),3)),l.setIndex(a),Ep=Tp(l,2600,"flower",1,[16777215,16774352,16763187,15753356,10123504,16742986]);let c=h=>{wp.geometry.instanceCount=h.grass,Ep.geometry.instanceCount=Math.round(h.grass/11)};Je.onChange.push(c),c(ys[Je.tier])}function uf(n,t,e,i,s){let r=new ds({roughness:.08,metalness:0,transparent:!0});r.onBeforeCompile=l=>{Object.assign(l.uniforms,Pe,{uR:{value:i},uJet:{value:s?1:0}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLP=position;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLP;uniform sampler2D uNoise;uniform float uTime,uR,uJet,uNight;`).replace("#include <color_fragment>",`
vec2 p=vLP.xz;float q=length(p)/uR;vec2 w1=p*.09+uTime*vec2(.012,.008),w2=p*.13-uTime*vec2(.009,.014);
float n=texture2D(uNoise,w1).r*.5+texture2D(uNoise,w2).g*.5;
vec2 wb=(vec2(texture2D(uNoise,w2*1.3).r,texture2D(uNoise,w1*1.7).r)-.5)*.10;
float ca=1.-smoothstep(.0,.16,texture2D(uNoise,p*.075+wb+uTime*.004).b);
float ca2=1.-smoothstep(.0,.12,texture2D(uNoise,p*.11-wb-uTime*.005).b);
vec3 c=mix(vec3(.02,.17,.30),vec3(.07,.46,.55),smoothstep(.15,1.,q+(n-.5)*.35));
c+=vec3(.10,.30,.32)*ca*(.35+.65*q)+vec3(.05,.14,.16)*ca2;
float rim=q+(texture2D(uNoise,p*.21+uTime*.02).g-.5)*.12;
float foam=smoothstep(.93,.97,rim)+smoothstep(.015,.0,abs(rim-.86-.02*sin(uTime*1.1)))*.7;
float rp=sin(length(p)*9.-uTime*5.)*uJet;foam+=smoothstep(.86,1.,rp)*(1.-q)*.7;
c=mix(c,vec3(.85,.95,.97),clamp(foam,0.,1.)*.85);
diffuseColor.rgb=c;diffuseColor.a=.93;`).replace("#include <normal_fragment_maps>",`{float e=.012;vec2 a=w1*2.;vec2 b2=w2*3.;
float h0=texture2D(uNoise,a).r+texture2D(uNoise,b2).g,hx=texture2D(uNoise,a+vec2(e,0.)).r+texture2D(uNoise,b2+vec2(e,0.)).g,hz=texture2D(uNoise,a+vec2(0.,e)).r+texture2D(uNoise,b2+vec2(0.,e)).g;
normal=normalize(normal+(viewMatrix*vec4((h0-hx)*.9,0.,(h0-hz)*.9,0.)).xyz);}`)},r.customProgramCacheKey=()=>"water";let a=new Fr(i,48);a.rotateX(-Math.PI/2);let o=new Ue(a,r);return o.position.set(n,t,e),o.receiveShadow=!0,Lt.add(o),o}var pf=9067060,sr=6175266,rh=11565119,ai=3815234;function ah(n,t,e,i,s=.9,r=0){n.box(s*.94,s*.94,s*.94,11038778,t,e+s/2,i,{r:[0,r,0],jit:.1});let a=s*.13,o=s/2,l=(c,h,u,f,p,d)=>{let v=ia(f,p,d).applyAxisAngle(ia(0,1,0),r);n.box(c,h,u,8014886,t+v.x,e+o+v.y,i+v.z,{r:[0,r,0]})};for(let c of[-1,1])for(let h of[-1,1])l(a,s*1.02,a,c*(o-a/2),0,h*(o-a/2)),l(s*1.02,a,a,0,c*(o-a/2),h*(o-a/2)),l(a,a,s*1.02,c*(o-a/2),h*(o-a/2),0)}function mf(n,t,e,i,s=1){n.add(new Gs([[0,0],[.32,0],[.4,.24],[.42,.48],[.4,.72],[.32,.96],[0,.96]].map(r=>new rt(r[0]*s,r[1]*s)),12),9394734,t,e,i,{jit:.14});for(let r of[.2,.76])n.cyl(.405*s,.405*s,.07*s,12,ai,t,e+r*s,i,{metal:.6,rough:.5})}function df(n,t,e,i,s){for(let r=0;r<7;r++){let a=r/7*te;n.ball(.2*s,15234858,t+Math.sin(a)*.14*s,e+.17*s,i+Math.cos(a)*.14*s,{s:[.75,.9,.75],top:16095802})}n.cyl(.025*s,.04*s,.14*s,5,5929520,t,e+.39*s,i)}function oh(n,t,e,i,s=1){n.box(.3*s,.36*s,.3*s,16760928,t,e,i,{em:1.1,b:.02}),n.box(.2*s,.26*s,.2*s,16769184,t,e,i,{em:2.5});for(let r of[-1,1])for(let a of[-1,1])n.box(.05*s,.42*s,.05*s,ai,t+r*.16*s,e,i+a*.16*s,{metal:.5,rough:.5});n.cone(.33*s,.24*s,4,ai,t,e+.33*s,i,{r:[0,Math.PI/4,0],metal:.5,rough:.5}),n.box(.4*s,.06*s,.4*s,ai,t,e-.22*s,i,{metal:.5,rough:.5}),n.ball(.05*s,ai,t,e+.48*s,i,{d:0})}function Jy(n){for(let t of[-1,0,1])n.box(1.7,.08,.17,rh,0,.5,t*.19);for(let t of[0,1])n.box(1.7,.15,.07,rh,0,.78+t*.2,-.32-t*.04,{r:[-.15,0,0]});for(let t of[-1,1])n.box(.1,.5,.5,ai,t*.7,.25,0),n.box(.09,.6,.09,ai,t*.7,.8,-.3,{r:[-.15,0,0]})}function jy(n,t,e){n.cyl(.62,.62,.9,12,14265160,t,.62,e,{r:[0,0,Math.PI/2],jit:.16});for(let i of[-.25,.25])n.cyl(.635,.635,.05,12,10119722,t+i,.62,e,{r:[0,0,Math.PI/2]})}function Ro(n,t,e,i,s,r=1,a=!0,o=1){let l=new Ee(o),c=l.rng;l.at(n,rr(n,t),t,e,r);let h=4,u=4,f=3,p=6963750,d=10129796,v=.42,m=2.25;for(let C of[0,1,2,3])for(let N=0;N<7;N++){let z=-h/2+.28+N*.573,D=h/2+.03,k=[[z,D],[D,z],[z,-D],[-D,z]][C],X=.32+c()*.2;l.box(C%2?.26:.55,X,C%2?.55:.26,d,k[0],X/2,k[1],{jit:.16})}l.box(h,f,u,i,0,f/2,0,{grad:.3,jit:.02,b:.02});let x=[[-h/2,0],[h/2,0],[0,m]];l.plate(x,u,i,0,f,0,{bev:0,grad:0,jit:.02});let b=u/2+.04;for(let C of[-1,1]){for(let N of[-1,1])l.box(.24,f,.24,p,N*(h/2-.03),f/2,C*(u/2-.03));l.box(h+.1,.2,.14,p,0,f,C*b),l.box(h,.16,.12,p,0,1.32,C*b),l.box(.16,m-.25,.12,p,0,f+m/2-.1,C*b);for(let N of[-1,1])l.box(.14,1.35,.1,p,N*.98,f+.55,C*b,{r:[0,0,N*.62]}),l.box(.14,1.75,.1,p,C*b,2.15,N*1.4,{r:[N*.55,0,0]});l.box(.14,.2,u,p,C*(h/2+.02),f,0),l.box(.12,.16,u,p,C*(h/2+.04),1.32,0)}let y=Math.atan2(m,h/2),_=Math.hypot(h/2,m)+v,S=8,M=10,g=(u+v*2)/M,w=new It(s),I=new It;for(let C of[-1,1]){l.box(_,.12,u+v*2-.1,5912098,C*(Math.cos(y)*(_/2)),f+m-Math.sin(y)*(_/2),0,{r:[0,0,-C*y]});for(let N=0;N<S;N++)for(let z=0;z<M+N%2;z++){let D=(N+.62)/S*_,k=-u/2-v+(z+(N%2?0:.5))*g,X=.11+c()*.03;I.copy(w).multiplyScalar(.8+c()*.38+N/S*-.08),c()<.05&&I.lerp(new It(8034890),.5),l.box(_/S*1.28,.09,g*(N%2&&(z===0||z===M)?.5:.93),I.getHex(),C*(Math.cos(y)*D+Math.sin(y)*X),f+m-Math.sin(y)*D+Math.cos(y)*X,k+(N%2&&z===0?g*.25:N%2&&z===M?-g*.25:0),{r:[0,0,-C*(y-.07)],b:0,jit:.03,grad:.1,rough:.7})}}for(let C=0;C<9;C++)l.box(.34,.2,.6,s,0,f+m+.13,-u/2-v+.27+C*.54,{jit:.1});for(let C of[-1,1])for(let N of[-1,1])l.box(_,.22,.12,p,N*Math.cos(y)*_/2,f+m-Math.sin(y)*_/2+.03,C*(u/2+v),{r:[0,0,-N*y]});for(let C=0;C<6;C++)l.box(.66-C%2*.05,.3,.66-C%2*.05,10115656,1.05,f+.75+C*.3,-.9,{jit:.12});l.box(.82,.16,.82,d,1.05,f+2.5,-.9);{let C=Math.cos(e),N=Math.sin(e);Rp.push({x:n+(1.05*C-.9*N)*r,y:(f+2.7)*r,z:t+(-1.05*N-.9*C)*r})}l.box(1.24,2,.16,p,0,1,b);for(let C=0;C<4;C++)l.box(.24,1.76,.12,4160106,-.375+C*.25,.92,b+.06,{jit:.1});for(let C of[.45,1.4])l.box(.96,.09,.05,ai,0,C,b+.13,{metal:.5,rough:.5});l.ball(.06,15777872,.32,.95,b+.17,{metal:.8,rough:.3}),l.box(1.5,.14,.7,d,0,.07,b+.35),l.box(1.5,.1,.8,s,0,2.2,b+.3,{r:[.35,0,0]});let R=(C,N,z,D)=>{let k=(H,it,Y)=>{let Q=ia(H,it,Y).applyAxisAngle(ia(0,1,0),D);return[C+Q.x,N+Q.y,z+Q.z]},X=(H,it,Y,Q,nt,wt={})=>l.box(H,it,Y,Q,...nt,{...wt,r:[0,D,0]});X(.92,.98,.1,p,k(0,0,0)),X(.72,.78,.06,16761962,k(0,0,.05),{em:-2,rough:.15,b:0,jit:0,grad:0}),X(.07,.8,.07,15918799,k(0,0,.07)),X(.74,.07,.07,15918799,k(0,0,.07));for(let H of[-1,1])X(.32,.94,.07,s,k(H*.64,0,.05),{jit:.1});X(.98,.2,.26,rh,k(0,-.6,.15));for(let H=0;H<6;H++){let it=k(-.4+H*.16,-.45,.16+H%2*.06);l.ball(.09,H%2?5937722:[15753356,16763187,16777215][H%3],...it,{d:0})}};for(let C of[-1,1])R(C*1.32,2.08,b,0);R(h/2+.05,2.08,0,Math.PI/2),R(-h/2-.05,2.08,0,-Math.PI/2),R(0,2.08,-b,Math.PI),mf(l,1.7,0,2.45,.8),ah(l,-1.75,0,2.45,.6,.3),oh(l,.92,1.75,b+.22,.6),Lt.add(l.mesh(sn.solid)),a&&(Tn.push({x:n,z:t,r:2.85*r}),nr.push({x:n+Math.sin(e)*2.7*r+Math.cos(e)*.9*r,y:1.8,z:t+Math.cos(e)*2.7*r-Math.sin(e)*.9*r}))}function ff(n,t,e,i){let s=new Ee(i),r=s.rng;s.at(n,0,t,r()*.6-.3);let a=16,o=16182488,l=1.45,c=2;for(let f=0;f<a;f++){let p=f/a*te,d=(f+1)/a*te,v=f%2?o:e,m=M=>1+(1/Math.max(Math.abs(Math.cos(M)),Math.abs(Math.sin(M)))-1)*.55,x=(M,g,w)=>[Math.sin(M)*g*m(M),w,Math.cos(M)*g*m(M)],b=[],y=(M,g,w,I)=>b.push(...M,...g,...w,...M,...w,...I);y(x(p,c,2.2),x(d,c,2.2),x(d,c*.5,2.2+l*.38),x(p,c*.5,2.2+l*.38)),b.push(...x(p,c*.5,2.2+l*.38),...x(d,c*.5,2.2+l*.38),0,2.2+l,0);let _=(p+d)/2;y(x(p,c,1.98),x(d,c,1.98),x(d,c,2.2),x(p,c,2.2)),b.push(...x(p,c,1.98),...x(_,c*1.01,1.82),...x(d,c,1.98));let S=new ve;S.setAttribute("position",new Vt(b,3)),s.add(S,v,0,0,0,{jit:.03,grad:.12})}s.ball(.13,15909198,0,2.2+l+.08,0,{metal:.7,rough:.35});for(let f of[-1,1])for(let p of[-1,1])s.cyl(.07,.08,2.3,7,sr,f*1.25,1.1,p*1.25);s.box(2.1,.12,1.1,rh,0,.92,.35),s.box(1.95,.85,.9,pf,0,.44,.35,{jit:.1});for(let f=0;f<6;f++)s.box(.05,.8,.05,sr,-.85+f*.34,.45,.82);let h=[14172986,15902010,9420602,15913038,10112944];for(let f=0;f<3;f++){s.box(.56,.16,.7,8014886,-.66+f*.66,1.06,.35);for(let p=0;p<9;p++)s.ball(.1,h[(f+i)%5],-.84+f*.66+p%3*.18,1.17+r()*.04,.15+Math.floor(p/3)*.2,{rough:.45,jit:.1})}ah(s,-.7,0,-.75,.7,.2),mf(s,.6,0,-.75,.8),df(s,-1.1,0,1.2,1.1),df(s,1.2,0,1.15,.8),oh(s,0,1.72,.9,.55);let u=s.mesh(vi({fade:!0,side:gn}));Lt.add(u),Tn.push({x:n,z:t,r:1.6}),nr.push({x:n,y:1.8,z:t+.9})}function Qy(n){let t=new Ee(n),e=t.rng;t.cyl(.13,.24,1.3,7,6964264,0,.6,0,{jit:.12});for(let s=0;s<4;s++){let r=s/4*te+.4;t.cone(.1,.5,4,6175266,Math.sin(r)*.22,.08,Math.cos(r)*.22,{r:[Math.cos(r)*1.1,0,-Math.sin(r)*1.1]})}let i=12;for(let s=0;s<6;s++){let r=1.42*(1-s/7.2),a=.95+s*.56,o=1.05-s*.05,l=e()*3,c=[],h=[0,a+o,0],u=d=>{let v=l+d/i*te;return[Math.sin(v)*r*.42,a+o*.45,Math.cos(v)*r*.42]},f=d=>{let v=d%i,m=v%2===0,x=l+d/i*te,b=r*(m?1:.68);return[Math.sin(x)*b,a-(m?.16:-.06),Math.cos(x)*b]};for(let d=0;d<i;d++)c.push(...u(d),...u(d+1),...h),c.push(...f(d),...f(d+1),...u(d+1),...f(d),...u(d+1),...u(d)),c.push(...f(d+1),...f(d),0,a+.18,0);let p=new ve;p.setAttribute("position",new Vt(c,3)),t.add(p,1923638,0,0,0,{top:5941326,jit:.13,grad:.3,sway:d=>d*d*.05})}return t.geo()}function Ky(n){let t=new Ee(n),e=t.rng,i=r=>Math.max(0,r-.8)*.3;t.cyl(.12,.24,1.9,7,7555371,0,.9,0,{jit:.12});for(let r of[-1,1])t.cyl(.05,.1,.9,5,7555371,r*.3,1.75,.05*r,{r:[0,0,-r*.7]});return Ip(t,[[0,2.55,0,1],[.75,2.2,.2,.68],[-.72,2.3,-.1,.7],[.1,2.15,.75,.66],[-.1,2.3,-.75,.68],[.32,3.15,.12,.66],[-.4,3,.25,.56]],9083520,16777215,i,1.75,3.8),t.geo()}function Ip(n,t,e,i,s,r,a,o=.24,l=80){let c=n.rng,h=[],u=[],f=new F,p=new F,d=new F,v=new F,m=0,x=0,b=0;for(let _ of t)m+=_[0]/t.length,x+=_[1]/t.length,b+=_[2]/t.length;for(let[_,S,M,g]of t){n.ball(g*.9,e,_,S,M,{smooth:!0,jit:0,grad:.4,sway:s});let w=Math.round(l*g*g*1.7)+8;for(let I=0;I<w;I++){let R=1-2*(I+.5)/w,C=I*2.39996+c()*.5,N=Math.sqrt(1-R*R);d.set(Math.sin(C)*N,R,Math.cos(C)*N);let z=_+d.x*g*.93,D=S+d.y*g*.86,k=M+d.z*g*.93;if(t.some(Tt=>Tt[3]!==g&&Math.hypot(z-Tt[0],D-Tt[1],k-Tt[2])<Tt[3]*.8))continue;f.set(c()-.5,c()-.5,c()-.5).cross(d).normalize(),p.copy(d).cross(f).addScaledVector(d,.45).normalize();let X=o*(.75+c()*.6),H=(Tt,Z,mt)=>[z+p.x*Tt*X+f.x*Z*X+d.x*mt*X,D+p.y*Tt*X+f.y*Z*X+d.y*mt*X,k+p.z*Tt*X+f.z*Z*X+d.z*mt*X],it=H(-.9,0,0),Y=H(0,.62,.05),Q=H(1.05,0,.35),nt=H(0,-.62,.05),wt=H(0,0,.3);h.push(...it,...Y,...wt,...Y,...Q,...wt,...Q,...nt,...wt,...nt,...it,...wt),v.set(z-m,(D-x)*1.1+.25,k-b).normalize().lerp(d,.45).normalize();for(let Tt=0;Tt<12;Tt++)u.push(v.x,v.y,v.z)}}let y=new ve;y.setAttribute("position",new Vt(h,3)),y.setAttribute("normal",new Vt(u,3)),n.add(y,e,0,0,0,{smooth:!0,top:i,jit:.13,grad:.1,sway:s})}function tM(){let n=new Ee(8);return Ip(n,[[0,.35,0,.5],[.42,.27,.1,.36],[-.38,.28,-.1,.38],[.05,.25,.4,.34]],4885048,9226328,.08,0,.9,.2,70),n.geo()}function eM(n){let t=new Ee(4),e=[14172986,15909198,4165514,16182488,4155064],i=0;for(let[r,a,o,l]of n){let c=ia(...r),h=ia(...a),u=Math.max(4,Math.round(c.distanceTo(h)/.62)),f=d=>{let v=c.clone().lerp(h,d);return v.y-=o*4*d*(1-d),v};t.tube(Array.from({length:9},(d,v)=>f(v/8).toArray()),.018,3813424,{a:3,seg:16});let p=Math.atan2(h.x-c.x,h.z-c.z);for(let d=1;d<u;d++){let v=f(d/u);l&&d%2===0?(t.ball(.085,[16765040,16751210,16770728][i%3],v.x,v.y-.1,v.z,{d:0,em:1.6,jit:0}),t.cyl(.035,.035,.07,5,ai,v.x,v.y-.02,v.z)):t.add(new ve().setAttribute("position",new Vt([0,0,-.17,0,0,.17,0,-.38,0],3)),e[i%5],v.x,v.y,v.z,{r:[0,p,0],grad:0,sway:.7}),i++}}let s=t.mesh(sn.foliage);Lt.add(s)}function nM(){let n=new fe;n.position.set(3,rr(3,-44),-44),n.rotation.y=.5,Lt.add(n);let t=new Ee(9);for(let r of[-1,1])for(let a of[-1,1])t.box(.4,10.8,.4,4151208,a*.95,4.9,r*2.3,{r:[-r*.23,0,0]});for(let r of[-1,1])t.box(.3,.3,3.2,4151208,r*.95,4,0),t.box(.3,.3,4.6,4151208,r*.95,1.6,0);t.box(4,.5,6.5,pf,0,.2,0,{jit:.1}),n.add(t.mesh());let e=new fe;e.position.y=9.8,n.add(e),t=new Ee(10);for(let r of[-.55,.55]){t.torus(6.4,.14,15253834,r,0,0,{r:[0,Math.PI/2,0],b2:40,metal:.3,rough:.5}),t.torus(3.4,.09,16182488,r,0,0,{r:[0,Math.PI/2,0],b2:32});for(let a=0;a<12;a++){let o=a/12*te;t.box(.13,6.4,.13,a%2?16182488:14172986,r,Math.cos(o)*3.2,Math.sin(o)*3.2,{r:[o,0,0]})}for(let a=0;a<36;a++){let o=a/36*te;t.ball(.13,a%2?16765040:16747114,r*1.35,Math.cos(o)*6.4,Math.sin(o)*6.4,{d:0,em:2.2})}}t.cyl(.55,.55,2.2,12,15909198,0,0,0,{r:[0,0,Math.PI/2],metal:.6,rough:.35}),e.add(t.mesh());let i=[],s=[14172986,4155064,15902010,4165514];for(let r=0;r<12;r++){let a=(r+.5)/12*te;t=new Ee(20+r),t.box(1.05,.62,1.05,s[r%4],0,-1.15,0),t.box(1.12,.1,1.12,16182488,0,-.83,0),t.cone(.95,.5,8,s[r%4],0,-.02,0);for(let l of[-1,1])for(let c of[-1,1])t.box(.06,.75,.06,16182488,l*.46,-.5,c*.46);t.ball(.09,16769184,0,-.35,0,{em:2.4});let o=t.mesh();o.position.set(0,Math.cos(a)*6.4,Math.sin(a)*6.4),e.add(o),i.push(o)}lh.push(r=>{e.rotation.x+=r*.12,i.forEach(a=>{a.rotation.x=-e.rotation.x})})}function iM(n,t){let e=rr(n,t),i=new fe;i.position.set(n,e,t),i.rotation.y=Math.atan2(-n,-t)+.3,i.scale.setScalar(1.25),Lt.add(i);let s=new Ee(14);for(let o=0;o<9;o++)s.cyl(1.95-o*.13,2.08-o*.13,.82,10,o<2?10129796:15917764,0,.4+o*.8,0,{jit:.06,grad:.05});s.cone(1.35,1.7,10,13124666,0,8.3,0,{jit:.12}),s.box(1.1,1.9,.3,sr,0,.95,1.95);for(let o of[3.2,5.4])s.box(.8,.9,.2,sr,0,o,1.72-(o-3)*.17),s.box(.6,.7,.2,16761962,0,o,1.78-(o-3)*.17,{em:-2});s.cyl(.18,.18,1.5,8,sr,0,7.1,1.4,{r:[Math.PI/2,0,0]}),i.add(s.mesh());let r=new Ee(15);for(let o=0;o<4;o++){let l=o/4*te,c=Math.cos(l),h=Math.sin(l),u=(f,p,d,v,m,x=0)=>r.box(d,v,.08,m,f*c-p*h,f*h+p*c,x,{r:[0,0,l]});u(0,2.2,.16,4.4,sr),u(.48,2.5,.8,3.4,16182488,-.04);for(let f=0;f<6;f++)u(.46,1+f*.62,.95,.07,pf,.03)}r.ball(.3,14725184,0,0,.05,{metal:.6,rough:.4});let a=r.mesh();a.position.set(0,7.1,2.2),i.add(a),lh.push(o=>{a.rotation.z-=o*.5})}function sM(){let n=new nn({side:an,depthWrite:!1,fog:!1,uniforms:nh,vertexShader:"varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=q.xyww;}",fragmentShader:`varying vec3 p;uniform vec3 top,hor,sunC,sunD;uniform float uNight,uTime;uniform sampler2D uNoise;
void main(){vec3 d=normalize(p);float h=max(d.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,h),.65));
float s=max(dot(d,sunD),0.);c+=sunC*(pow(s,6.)*.22+pow(s,60.)*.5+smoothstep(.9985,.9992,s)*7.);
vec2 q=d.xz/(d.y+.16);float n=texture2D(uNoise,q*.07+uTime*.0012).r*.65+texture2D(uNoise,q*.2+uTime*.002).g*.35;
float cl=smoothstep(.5,.75,n)*smoothstep(.02,.2,d.y);c=mix(c,mix(hor*1.1,sunC,.35)*(1.1-.5*uNight),cl*.75);
vec2 g=floor(d.xz/(d.y+.4)*90.);float st=fract(sin(dot(g,vec2(12.98,78.23)))*43758.5);c+=step(.9965,st)*(.5+.5*sin(uTime*2.+st*900.))*smoothstep(.8,1.,uNight)*(1.-cl)*smoothstep(.05,.3,d.y)*1.5;
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),t=new Ue(new Zn(10,32,16),n);t.frustumCulled=!1,t.renderOrder=-10,Lt.add(t)}function rM(){let t=new ve,e=new Float32Array(260*3),i=ir(6);for(let a=0;a<e.length;a++)e[a]=i();t.setAttribute("position",new Ze(e,3));let s=new nn({transparent:!0,depthWrite:!1,blending:lo,uniforms:Pe,vertexShader:`uniform float uTime,uNight,uPx;uniform vec2 uCenter;varying float vA;varying vec3 vC;void main(){vec3 s=vec3(44.,5.,38.);vec3 p=position*s;p+=vec3(sin(uTime*.3+position.y*40.)*1.4+uTime*.25*(1.-uNight),sin(uTime*.5+position.x*50.)*.6,cos(uTime*.27+position.z*45.)*1.4);
vec2 lo=uCenter-s.xz*.5;p.xz=lo+mod(p.xz-lo,s.xz);p.y=mod(p.y,5.)+.25;vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
float bl=pow(.5+.5*sin(uTime*(1.+position.x*2.)+position.z*60.),3.);vA=mix(.28,bl*1.6,uNight)*smoothstep(0.,2.,-v.z-2.);vC=mix(vec3(1.,.95,.75),vec3(1.1,1.5,.35),uNight);gl_PointSize=uPx*mix(75.,190.,uNight)/-v.z;}`,fragmentShader:"varying float vA;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*7.)+smoothstep(.22,.1,d)*1.2;gl_FragColor=vec4(vC*a*vA*smoothstep(1.,.7,d),1.);}"}),r=new ks(t,s);r.frustumCulled=!1,Lt.add(r)}function Lp(){let n=ir(11),t=(y,_)=>y+n()*(_-y),e=y=>y[Math.floor(n()*y.length)];sM(),Yy(),Zy(),rM();let i=new Ee(2).box(1,1,1,16777215,0,0,0,{b:.13,grad:.25,jit:.04}).geo(),s=[],r=[13088662,12101768,13812900,11115394,12562067];for(let y=0;y<7;y++){let _=2.55+y*.64,S=Math.round(_*te/.86);for(let M=0;M<S;M++){let g=(M+y%2*.5)/S*te+t(-.012,.012);s.push({x:Math.sin(g)*_,y:t(-.02,.012),z:Math.cos(g)*_,ry:g,s:[_*te/S*.94,.14,.59],c:e(r)})}}for(let y=0;y<46;y++){let _=y/46*te;s.push({x:Math.sin(_)*6.88,y:.06,z:Math.cos(_)*6.88,ry:_,s:[.88,.3,.34],c:e([10261638,9406330,11182740])})}for(let y of Ap)for(let _=7.6;_<30;_+=.62)for(let S=-1;S<=1;S++)if(n()<.3){let M=S*.95+t(-.2,.2);s.push({x:Math.sin(y)*_+Math.cos(y)*M,y:-.025,z:Math.cos(y)*_-Math.sin(y)*M,ry:y+t(-.3,.3),s:[t(.5,.95),.12,t(.4,.62)],c:e(r)})}for(let y=0;y<150;y++)if(n()<.55){let _=y/150*te,S=18.3+t(-1,1);s.push({x:Math.sin(_)*S,y:-.025,z:Math.cos(_)*S,ry:_+t(-.4,.4),s:[t(.5,.9),.12,t(.4,.6)],c:e(r)})}na(i,s,sn.prop,!1);{let y=new Ee(3),_=13616562,S=11050894;y.cyl(2.12,2.25,.16,16,S,0,.08,0);for(let M=0;M<16;M++){let g=(M+.5)/16*te;y.box(.8,.52,.34,M%2?_:S,Math.sin(g)*1.92,.4,Math.cos(g)*1.92,{r:[0,g,0]}),y.box(.84,.13,.46,_,Math.sin(g)*1.92,.7,Math.cos(g)*1.92,{r:[0,g,0]})}y.add(new Gs([[.62,0],[.5,.3],[.26,.5],[.24,1.25],[.4,1.45],[1.02,1.75],[1.08,1.86],[.98,1.86],[.3,1.66],[.16,1.8],[.15,2.3],[.26,2.42],[.5,2.55],[.54,2.63],[.46,2.63],[0,2.52]].map(M=>new rt(...M)),14),_,0,.1,0,{jit:.05}),y.add(new ni(.24),8380671,0,3.05,0,{em:1.5,s:[1,1.5,1]}),Lt.add(y.mesh())}uf(0,.56,0,1.78,!0),uf(0,1.9,0,.98,!0);{let y=new nn({transparent:!0,depthWrite:!1,side:gn,uniforms:{...Pe},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform float uTime,uNight;uniform sampler2D uNoise;void main(){float n=texture2D(uNoise,vec2(vUv.x*1.5,vUv.y*.35+uTime*.55)).g*.6+texture2D(uNoise,vec2(vUv.x*3.,vUv.y*.7+uTime*.9)).r*.5;float a=smoothstep(.42,.72,n)*.75+.12;gl_FragColor=vec4(mix(vec3(.75,.93,1.),vec3(.35,.55,.85),uNight*.6),a*smoothstep(0.,.08,vUv.y));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),_=(S,M,g,w)=>{let I=[];for(let C=0;C<=8;C++){let N=C/8;I.push(new rt(S+(M-S)*Math.sqrt(N),g+(w-g)*N*N))}let R=new Ue(new Gs(I.reverse(),28),y);R.position.y=.1,Lt.add(R)};_(1.06,1.34,1.82,.5),_(.52,.72,2.6,1.82)}Tn.push({x:0,z:0,r:2.2}),uf(zn[0],.07,zn[1],4.75,!1);{let y=new Ee(21);for(let S=0;S<40;S++){let M=S/40*te,g=4.95+t(-.12,.22);y.rock(t(.32,.56),e([11117204,9538173,12103840,8748916]),zn[0]+Math.sin(M)*g,.1,zn[1]+Math.cos(M)*g,{s:[1.1,.75,1],r:[0,n()*6,0],jit:.08})}for(let S=0;S<10;S++){let M=n()*te,g=t(1.2,3.9),w=zn[0]+Math.sin(M)*g,I=zn[1]+Math.cos(M)*g,R=t(.28,.55);if(y.add(new Fr(R,11,.3,5.7).rotateX(-Math.PI/2),5216828,w,.1,I,{r:[0,n()*6,0],jit:.1}),S%3===0){for(let C=0;C<7;C++){let N=C/7*te;y.cone(.06,.24,4,16751296,w+Math.sin(N)*.1,.2,I+Math.cos(N)*.1,{r:[Math.cos(N)*.7,0,-Math.sin(N)*.7],top:16777215})}y.ball(.06,16765773,w,.2,I,{d:0})}}Lt.add(y.mesh(sn.solid));let _=new Ee(22);for(let S=0;S<46;S++){let M=e([.6,2.4,4.3])+t(-.35,.35),g=4.4+t(-.4,.3),w=zn[0]+Math.sin(M)*g,I=zn[1]+Math.cos(M)*g,R=t(.9,1.7);_.cone(.035,R,3,5212724,w,R/2,I,{r:[t(-.12,.12),0,t(-.12,.12)],top:10142298,sway:C=>C*.5}),S%4===0&&_.cyl(.055,.055,.3,6,8014378,w,R*.95,I,{sway:R*.5})}Lt.add(_.mesh(sn.foliage))}Tn.push({x:zn[0],z:zn[1],r:4.9});for(let y=0;y<3;y++){let _=new Ee(30+y),S=y?16175182:16777215,M=y?.6:1;_.ball(.26*M,S,0,.12*M,0,{s:[.85,.7,1.25],smooth:!0,d:2}),_.ball(.15*M,S,0,.42*M,.24*M,{smooth:!0,d:2}),_.cone(.06*M,.16*M,5,15895082,0,.4*M,.42*M,{r:[Math.PI/2,0,0]}),_.cone(.1*M,.24*M,4,S,0,.24*M,-.33*M,{r:[-.9,0,0]});for(let w of[-1,1])_.ball(.025*M,1118481,w*.09*M,.46*M,.34*M,{d:0}),_.ball(.16*M,S,w*.18*M,.17*M,-.02,{s:[.4,.6,1.2]});let g=_.mesh(sn.prop);Lt.add(g),lh.push((w,I)=>{let R=I*.16-y*.28,C=2.7+Math.sin(I*.2)*.7,N=zn[0]+Math.sin(R)*C,z=zn[1]+Math.cos(R)*C;g.position.set(N,.07+Math.sin(I*2.2+y)*.015,z),g.rotation.y=R+Math.PI/2})}Ro(18.5,-10,-.5,16049864,12597551,1,!0,41),Ro(-18.5,12.5,2.4,15653038,3496348,1,!0,42),Ro(10.5,20,3.1,16181972,12076076,.9,!0,43),Ro(-6,-22.5,.1,14995368,3112826,.95,!0,44);let a=[12597551,3496348,3112826,13198894,7292820],o=[16049864,15653038,14995368,14264440,16181972];for(let y=0;y<14;y++){let _=y/14*te+t(-.1,.1),S=t(37,43);Math.abs(ih(_-Math.PI))<.35||Math.abs(ih(_-1.75))<.2||Ro(Math.sin(_)*S,Math.cos(_)*S,_+Math.PI,e(o),e(a),t(.95,1.25),!1,50+y)}ff(10,3.5,13123631,1),ff(-10.5,-1.5,3495344,2),ff(5,-12,14254638,3);let l=[[],[],[]],c=[[],[]],h=[16777215,14217424,15269848,13166808],u=[8372298,9686096,6860100,15766842,14969392,15900860],f=(y,_,S)=>e(l).push({x:y,y:rr(y,_),z:_,ry:n()*6,s:S*1.05,c:e(h)}),p=(y,_,S,M)=>e(c).push({x:y,y:rr(y,_),z:_,ry:n()*6,s:S*.98,c:e(M?u.slice(3):u.slice(0,3))}),d=(y,_,S)=>Tn.every(M=>Math.hypot(y-M.x,_-M.z)>M.r+S),v=0,m=0;for(;v<16&&m++<500;){let y=n()*te,_=t(9,27.5),S=Math.sin(y)*_,M=Math.cos(y)*_;if(!d(S,M,2.2)||Math.hypot(S,M-8)<5||_>16.3&&_<20.3)continue;let g=t(.95,1.25);n()<.5?f(S,M,g):p(S,M,g,n()<.35),Tn.push({x:S,z:M,r:.6*g}),v++}let x=[];for(let y=0;y<170;y++){let _=n()*te,S=32.8+Math.pow(n(),1.7)*38,M=Math.sin(_)*S,g=Math.cos(_)*S;if(Math.abs(ih(_-Math.PI))<.3&&S<54||Math.abs(ih(_-1.75))<.12&&S<46||x.some(I=>Math.hypot(I[0]-M,I[1]-g)<1.7))continue;x.push([M,g]);let w=t(.95,1.7);n()<.6?f(M,g,w):p(M,g,w,n()<.4)}l.forEach((y,_)=>na(Qy(60+_),y,sn.foliage)),c.forEach((y,_)=>na(Ky(70+_),y,sn.foliage));let b=[];for(let y=0;y<90;y++){let _=n()*te,S=t(31.6,36),M=Math.sin(_)*S,g=Math.cos(_)*S;b.push({x:M,y:rr(M,g),z:g,ry:n()*6,s:t(.7,1.5),c:e([16777215,15269840,13693136])})}na(tM(),b,sn.foliage);{let _=[],S=[],M=Kn+.9,g=te*M/84,w=new Ee(80).box(.24,1.2,.24,9067060,0,.6,0,{jit:.1}).cone(.2,.2,4,6963750,0,1.28,0,{r:[0,Math.PI/4,0]}).geo(),I=new Ee(81).box(g*1.03,.15,.09,11039812,0,0,0,{jit:.1}).geo(),R=new Ee(82);for(let C=0;C<84;C++){let N=C/84*te,z=(C+.5)/84*te;_.push({x:Math.sin(N)*M,z:Math.cos(N)*M,ry:N,rz:t(-.05,.05),c:e([16777215,14733504,16773344])});for(let D of[.42,.86])S.push({x:Math.sin(z)*M,y:D,z:Math.cos(z)*M,ry:z,rz:t(-.035,.035),c:e([16777215,15128262,16773344])});if(C%6===0){let D=Math.sin(N)*M,k=Math.cos(N)*M;R.box(.1,.8,.1,sr,D,1.6,k),oh(R,D,2.15,k,.75),nr.push({x:D*.98,y:2.1,z:k*.98})}}na(w,_),na(I,S),Lt.add(R.mesh())}{let y=new Ee(83);for(let _=0;_<10;_++){let S=_/10*te+.18,M=Math.sin(S)*20.4,g=Math.cos(S)*20.4;d(M,g,.6)&&(y.cyl(.2,.26,.3,8,9406330,M,.15,g),y.cyl(.06,.09,2.7,8,ai,M,1.6,g,{metal:.5,rough:.5}),y.cyl(.12,.12,.09,8,ai,M,.9,g,{metal:.5,rough:.5}),y.box(.62,.06,.06,ai,M,2.55,g,{metal:.5}),oh(y,M,3.15,g,1.15),nr.push({x:M,y:3,z:g}))}Lt.add(y.mesh())}{let _=[],S=new Ee(84);for(let M=0;M<8;M++){let g=(M+.5)/8*te,w=Math.sin(g)*7.5,I=Math.cos(g)*7.5;_.push([w,3.5,I]),S.cyl(.06,.09,3.6,7,M%2?16182488:13123631,w,1.8,I,{grad:.3}),S.ball(.13,15909198,w,3.66,I,{metal:.7,rough:.35}),S.cyl(.22,.28,.24,8,9406330,w,.12,I),S.ball(.24,4164148,w,.32,I,{top:8831572});for(let R=0;R<6;R++){let C=R/6*te;S.ball(.075,[15753356,16763187,16777215][R%3],w+Math.sin(C)*.2,.42,I+Math.cos(C)*.2,{d:0})}}Lt.add(S.mesh()),eM(_.map((M,g)=>[M,_[(g+1)%8],.55,!0]).concat([[[-13,3.6,34],[0,3.8,33],.7,!0],[[0,3.8,33],[13,3.6,34],.7,!0]]))}{let y=new Ee(85);for(let _=0;_<7;_++){let S=n()*te,M=t(10,27),g=Math.sin(S)*M,w=Math.cos(S)*M;if(!d(g,w,1.5)||Math.hypot(g,w-8)<5)continue;let I=t(.7,1.15);y.rock(I,10459534,g,.32*I,w,{s:[1,.8,.95],r:[0,n()*6,.2],top:12367528}),y.rock(I*.5,9078139,g+I*.8,.15*I,w+I*.3,{r:[1,n()*6,0]}),y.ball(I*.55,6265404,g-I*.1,.8*I,w,{s:[1.1,.35,1]});for(let R=0;R<3;R++){let C=g-I*(.7+R*.16),N=w+I*(.65-R*.3),z=.14+R*.05;y.cyl(.035,.05,z,6,16050900,C,z/2,N),y.ball(.1,14172986,C,z,N,{s:[1,.7,1]})}Tn.push({x:g,z:w,r:I*.95})}for(let[_,S]of[[16,-6.5],[-15,16],[13.5,17],[-3,-19.5]])ah(y,_,0,S,.95,n()),ah(y,_+.1,.95,S,.6,n()*2),mf(y,_+1.05,0,S+.3,.95),df(y,_+.4,0,S+.95,1),Tn.push({x:_+.5,z:S+.15,r:1.05});for(let _=0;_<9;_++){let S=_/9*te+.5;jy(y,Math.sin(S)*33.3,Math.cos(S)*33.3)}for(let _=0;_<90;_++){let S=n()*te,M=t(8,30);y.rock(t(.05,.13),11051152,Math.sin(S)*M,.03,Math.cos(S)*M,{})}Lt.add(y.mesh())}for(let y of[.95,2.75,4.35,5.75]){let _=new Ee(90);_.at(Math.sin(y)*32.3,0,Math.cos(y)*32.3,y+Math.PI),Jy(_),Lt.add(_.mesh())}nM(),iM(41,-8)}function Dp(n,t){for(let e of lh)e(n,t)}var sa=Math.PI*2,aM=n=>1-(1-n)*(1-n),Np=(n=0,t=1)=>n+Math.random()*(t-n),Fp=n=>n[Math.floor(Math.random()*n.length)],Me={GLOW:0,SHOCK:1,TELE:2,LINE:3,PORTAL:4,FROST:5,RUNE:6,SCORCH:7,SLASH:8,THRUST:9,BOLT:10,PILLAR:11,WARD:12,STREAK:13},oM=`uniform float uKind,uBias;uniform vec4 uA;varying vec2 vUv;varying vec3 vN,vV;
void main(){vUv=uv;vec3 p=position;vec4 mv;
if(uKind<.5){mv=modelViewMatrix*vec4(0.,0.,0.,1.);float s=length(modelMatrix[0].xyz);mv.xy+=position.xy*s;}
else{if(uKind>7.5&&uKind<8.5){float a=(uv.x-.5)*uA.x;float r=mix(uA.y,1.,uv.y);p=vec3(sin(a)*r,(uv.y-.5)*uA.z+sin(uv.x*3.14)*uA.w,cos(a)*r);}
mv=modelViewMatrix*vec4(p,1.);}
vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;
if(uBias>0.){vec4 q=mv;q.z+=uBias;q=projectionMatrix*q;gl_Position.z=q.z/q.w*gl_Position.w;}}`,lM=`uniform float uKind,uP,uO,uTime,uSeed;uniform vec3 uC;uniform vec4 uA;uniform sampler2D uNoise;varying vec2 vUv;varying vec3 vN,vV;
vec4 nz(vec2 p){return texture2D(uNoise,p);}
void main(){vec2 q=(vUv-.5)*2.;float r=length(q),an=atan(q.x,q.y),a=0.,k=0.;vec3 c=uC;float t=uTime;
if(uKind<.5){a=exp(-r*r*5.)*.75+exp(-r*r*40.)*.7;a*=smoothstep(1.,.75,r);c*=1.1;}
else if(uKind<1.5){ // shockwave
 float e=uP,w=.32*(1.-uP)+.05;float n=nz(vec2(an*.32,r*.35-uP*.5)+uSeed).g;float d=(e-r)/w;a=smoothstep(0.,.12,d)*smoothstep(1.,.1,d)*(.45+.9*n);a+=smoothstep(.05,0.,abs(r-e*.985))*1.2;a*=1.-uP*uP;a*=step(r,1.);c*=2.;}
else if(uKind<2.5){ // danger circle
 float edge=smoothstep(.955,.975,r)*smoothstep(1.,.985,r);float fill=step(r,uP);float st=smoothstep(.35,.5,abs(fract((q.x+q.y)*uA.x*.55-t*.35)-.5));float ticks=smoothstep(.86,.88,r)*step(r,.94)*step(.55,fract(an*uA.x*.9549+t*.4));
 float hot=smoothstep(.10,0.,uP-r)*fill;a=(.16+.12*st)+fill*(.16+.16*r)+edge*1.2+ticks*.55+hot*.6;a*=smoothstep(1.,.99,r);c*=1.+edge*1.2+hot;k=.35;}
else if(uKind<3.5){ // danger lane
 float y=vUv.y,x=abs(q.x);float ch=smoothstep(.32,.42,fract(y*uA.x*.55-x*.35-t*1.8))*smoothstep(1.,.92,fract(y*uA.x*.55-x*.35-t*1.8));a=.17+ch*.4*smoothstep(1.,.6,x)+smoothstep(.9,.95,x)*.8+step(y,uP)*.18;a*=smoothstep(1.,.85,y)*smoothstep(0.,.05,y);c*=1.3;k=.3;}
else if(uKind<4.5){ // summoning portal
 float sw=nz(vec2(an*.159*2.+r*.9-t*.35,r*.55+t*.25)).g;float core=smoothstep(.95,.1,r);a=core*smoothstep(.38,.75,sw)*1.1+core*core*.35;a+=smoothstep(.08,0.,abs(r-.86-.04*sin(an*6.+t*5.)))*1.1;a*=smoothstep(1.,.92,r)*uP;c=mix(c,vec3(1.),smoothstep(.65,.9,sw)*.5)*1.7;k=.45;}
else if(uKind<5.5){ // frost field
 vec4 n=nz(q*uA.x*.055+uSeed);float cr=1.-smoothstep(0.,.11,n.b);float rim=smoothstep(.72,.98,r)*smoothstep(1.,.985,r);float sp=0.;for(int i=0;i<6;i++){float b=float(i)*1.0472+t*.12;vec2 d=vec2(sin(b),cos(b));float u=dot(q,d),v=abs(dot(q,vec2(d.y,-d.x)));sp+=smoothstep(.016,.004,v)*step(0.,u)*.7;float f=fract(u*5.);sp+=smoothstep(.02,.006,abs(v-(.5-f)*.18))*step(.1,u)*step(f,.5)*.6;}
 a=(.08+cr*.32*smoothstep(.1,.8,r)+rim*.75+sp*.28)*smoothstep(1.,.97,r);c*=1.15;k=.15;}
else if(uKind<6.5){ // rune ring
 float ri=smoothstep(.03,.0,abs(r-.95))+smoothstep(.022,0.,abs(r-.74));float se=an*uA.x/6.2832+t*.12;float id=floor(se),f=fract(se);float g=step(.2,f)*step(f,.8)*step(.79,r)*step(r,.9)*step(.5,nz(vec2(id*.137+f*.22,r*.9+id*.31)+uSeed).g);a=ri*.8+g*.8+exp(-pow((r-.85)*5.,2.))*.13;a*=smoothstep(1.,.98,r);c*=1.35;}
else if(uKind<7.5){ // scorched, cracked earth
 vec4 n=nz(q*uA.x*.045+uSeed);float cr=1.-smoothstep(0.,.075,n.b);float m=smoothstep(1.,.25,r+(n.g-.5)*.7);float heat=pow(1.-uP,3.);float dark=m*(.42+cr*.5)*smoothstep(1.,.6,uP);vec3 g=uC*cr*m*heat*3.;gl_FragColor=vec4(g+vec3(.055,.04,.03)*dark,dark);
#include <tonemapping_fragment>
#include <colorspace_fragment>
return;}
else if(uKind<8.5){ // blade swoosh: x along the arc, y outwards
 float x=vUv.x;float head=uP*1.5;float tail=head-.95;float along=smoothstep(tail,head-.06,x)*smoothstep(head+.015,head-.01,x);
 float taper=pow(sin(clamp(vUv.x,0.,1.)*3.1416),.55);float n=nz(vec2(x*.32-uP*.3,vUv.y*.75)+uSeed).g,n2=nz(vec2(x*.12,vUv.y*2.2)+uSeed).g;float body=smoothstep(1.-taper*.98,1.-taper*.98+.5,vUv.y);float edge=smoothstep(.80,.95,vUv.y)*smoothstep(1.,.965,vUv.y);
 a=along*(body*(.10+1.1*smoothstep(.42,.62,n2)*smoothstep(.25,.7,n))+edge*1.5*taper);a*=1.-smoothstep(.55,1.,uP);c=mix(c*c,vec3(1.),edge*.6)*(.95+edge*1.3);}
else if(uKind<9.5){ // thrust lance
 float y=vUv.y;float w=(1.-y)*.75+.1;float x=abs(q.x)/w;float n=nz(vec2(q.x*.5,y*.35-uP*1.1)+uSeed).g;a=smoothstep(1.,.2,x)*smoothstep(.25,.7,n+.2*(1.-x))*smoothstep(0.,.25,y)*smoothstep(uP*3.,uP*3.-.5,y-.0)+smoothstep(.28,0.,x)*smoothstep(1.,.9,y)*.9;a*=(1.-uP);c=mix(c,vec3(1.),smoothstep(.3,0.,x)*.7)*1.7;}
else if(uKind<10.5){ // lightning
 float y=vUv.y;float s=floor(uP*7.)*.37+uSeed;float sp=smoothstep(0.,.1,y);float d=(nz(vec2(s,y*.22)).r-.5)*.85*sp+(nz(vec2(s+.4,y*.9)).g-.5)*.32*sp;float x=q.x-d;a=.012/(abs(x)+.004);a=min(a,3.)*smoothstep(1.,.6,abs(q.x));
 for(int i=0;i<3;i++){float f=float(i),y0=.32+f*.2;float b=d+(y0-y)*(mod(f,2.)<.5?1.1:-1.2)+(nz(vec2(s+f,y*1.1)).g-.5)*.25;a+=min(.0045/(abs(q.x-b)+.003),1.4)*step(y,y0)*step(y0-.26,y);}
 a*=(1.-uP)*(1.-uP*.3)*smoothstep(1.,.85,y);c=mix(c,vec3(1.),smoothstep(.6,2.,a))*2.2;}
else if(uKind<11.5){ // loot pillar
 float x=abs(q.x);float n=nz(vec2(q.x*.25,vUv.y*.25-t*.12)+uSeed).g;a=(exp(-x*x*9.)*.5+exp(-x*x*90.)*.7)*pow(1.-vUv.y,1.5)*(.6+.9*n)*smoothstep(1.,.8,x);c*=1.6;}
else if(uKind<12.5){ // ward bubble
 float f=1.-abs(dot(normalize(vN),normalize(vV)));vec4 n=nz(vUv*vec2(2.2,1.1)*.42+vec2(t*.01,0.));float hx=1.-smoothstep(0.,.07,n.b);a=pow(f,2.6)*.9+hx*(.12+.5*f)*(.55+.45*sin(t*3.+n.a*20.))+.03;c*=1.35;}
else { // projectile streak, head at y=1
 float y=vUv.y,x=abs(q.x)/(.12+.88*y);a=smoothstep(1.,0.,x)*y*y*smoothstep(1.,.93,y);c=mix(c,vec3(1.),smoothstep(.35,0.,x)*.7)*1.7;}
a*=uO;if(a<.003)discard;gl_FragColor=vec4(c*a,min(a,1.)*k);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,cM=new $n(2,2),hM=new $n(2,2).rotateX(-Math.PI/2).rotateY(Math.PI),uM=new $n(1,1).rotateX(-Math.PI/2).rotateY(Math.PI).translate(0,0,.5),fM=new $n(1,1).translate(0,.5,0),dM=new $n(1,1,36,1),pM=new qi(1,3),gf=new Set([Me.SHOCK,Me.TELE,Me.PORTAL,Me.FROST,Me.RUNE,Me.SCORCH]),vf=new Map;function An(n,t,e=1){let i=vf.get(n),s=i&&i.pop();if(!s){let a=new nn({vertexShader:oM,fragmentShader:lM,transparent:!0,depthWrite:!1,side:gn,blending:Zs,blendSrc:xs,blendDst:qr,uniforms:{uKind:{value:n},uP:{value:0},uO:{value:1},uC:{value:new It},uA:{value:new Le},uSeed:{value:0},uBias:{value:gf.has(n)||n===Me.LINE?.75:0},uTime:Pe.uTime,uNoise:Pe.uNoise}});s=new Ue(gf.has(n)?hM:n===Me.LINE||n===Me.THRUST||n===Me.STREAK?uM:n===Me.SLASH?dM:n===Me.BOLT||n===Me.PILLAR?fM:n===Me.WARD?pM:cM,a),s.userData={kind:n,u:a.uniforms},s.renderOrder=n===Me.SCORCH?1:gf.has(n)||n===Me.LINE?2:5,s.frustumCulled=!1,s.isFx=!0}let r=s.userData.u;return r.uC.value.set(t),r.uO.value=e,r.uP.value=0,r.uSeed.value=Math.random(),r.uA.value.set(6,0,0,0),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.setScalar(1),s.visible=!0,s}function yi(n){let t=[];n.traverse(e=>e.isFx&&t.push(e));for(let e of t){e.parent&&e.parent.remove(e);let i=vf.get(e.userData.kind);i||vf.set(e.userData.kind,i=[]),i.push(e)}}function Mi(n,t,e=1){let i=An(Me.GLOW,n,e);return i.scale.setScalar(t*.5),i}var uh=(n,t)=>{n.userData.u.uO.value=t},bs=(n,t)=>{n.userData.u.uP.value=t},qe={fxs:[],sim:!1};function or(n,t,e){if(qe.sim){yi(n);return}Lt.add(n),e(n,0),qe.fxs.push({obj:n,t:0,dur:t,upd:e})}function fh(n){let t=qe.fxs;for(let e=t.length-1;e>=0;e--){let i=t[e];i.t+=n;let s=Math.min(1,i.t/i.dur);i.upd(i.obj,s),s>=1&&(Lt.remove(i.obj),yi(i.obj),t.splice(e,1))}}function Op(){qe.fxs.forEach(n=>{Lt.remove(n.obj),yi(n.obj)}),qe.fxs.length=0}function bf(n,t,e,i,s,r=16777215,a=1,o=1,l=0){if(qe.sim)return;let c=new fe;c.position.set(n,a,t),c.rotation.order="YXZ",c.rotation.set(0,e,l);for(let h=0;h<2;h++){let u=An(Me.SLASH,r,h?.55:1);u.userData.u.uA.value.set(s*o*(1.12-h*.12),.34,.14,0),u.scale.setScalar(i*(h?.84:1.06)),u.position.y=-h*.16,c.add(u)}or(c,.3,(h,u)=>h.children.forEach((f,p)=>bs(f,Math.max(0,u-p*.06))))}function Fi(n,t,e,i,s=.4,r=.1){if(qe.sim)return;let a=An(Me.SHOCK,i);a.position.set(n,r,t),a.scale.setScalar(e*1.05),or(a,s,(o,l)=>bs(o,aM(l)))}function Sf(n,t,e,i=16734746,s=5){if(qe.sim||qe.fxs.filter(a=>a.scorch).length>12)return;let r=An(Me.SCORCH,i);r.userData.u.uA.value.x=e,r.position.set(n,.045,t),r.scale.setScalar(e),or(r,s,bs),qe.fxs[qe.fxs.length-1].scorch=!0}function Bp(n,t,e){if(qe.sim)return;let i=new fe;i.position.set(n,0,t);let s=An(Me.BOLT,e);s.scale.set(6,15,1),i.add(s);let r=Mi(e,5,1);r.position.y=.7,i.add(r),or(i,.34,(a,o)=>{bs(s,o),uh(r,1-o)}),Ms(n,2.2,t,e,130,.3),Sf(n,t,1.3,e,3),Te("spark",n,.3,t,e,12,7,.14,.4,4)}function zp(n,t,e,i,s){if(qe.sim)return;let r=new fe;r.position.set(n,1,t),r.rotation.y=e;for(let a of[0,Math.PI/2]){let o=An(Me.THRUST,s);o.rotation.z=a,o.scale.set(1.15,1,i*1.08),r.add(o)}or(r,.22,(a,o)=>a.children.forEach(l=>bs(l,o)))}function Co(n,t,e,i,s,r){if(qe.sim)return;let a=Mi(i,s);a.position.set(n,t,e),or(a,r,(o,l)=>{uh(o,(1-l)**1.5),o.scale.setScalar(s*.5*(.7+l*.6))})}function kp(n,t,e){qe.sim||(Co(n,.9,t,16760944,e*2.6,.22),Fi(n,t,e*1.15,16747069,.42),Sf(n,t,e*.85),Ms(n,1.6,t,16747066,90,.35),Te("fire",n,.6,t,16742946,16,e*2.2,.95,.45,2.2,0,e*.35),Te("smoke",n,.8,t,3813420,7,e*.8,1.3,1.1,1.5,-.6,e*.4),Te("spark",n,.6,t,16760928,14,e*3.2,.12,.6,5,11))}function ra(n,t,e,i=16767392){if(qe.sim)return;Fi(n,t,e,i,.5),Fi(n,t,e*.62,16777215,.32),Sf(n,t,e*.78,16752704,4),Ms(n,1.4,t,i,60,.3);let s=Math.round(10+e*3);for(let r=0;r<s;r++){let a=r/s*sa;Te("smoke",n+Math.sin(a)*e*.45,.25,t+Math.cos(a)*e*.45,11771e3,1,.1,.8+e*.1,.8,.7,-.3,.2,Math.sin(a)*e*1.5,Math.cos(a)*e*1.5)}}var mM=new Ee(77).cone(.3,1,5,7304592,0,.5,0,{top:7334143,em:.5,jit:.1}).geo(),gM=vi();function Hp(n,t,e){if(qe.sim)return;let i=new fe;i.position.set(n,0,t);for(let s=0;s<11;s++){let r=s/10*sa,a=new Ue(mM,gM),o=s===10?0:e*(s%2?.72:.42);a.castShadow=!0,a.position.set(Math.sin(r)*o,-.1,Math.cos(r)*o),a.rotation.set(Math.cos(r)*o*.2,r,-Math.sin(r)*o*.2),a.userData={h:s===10?2.9:Np(1.2,2.1),w:s===10?1.7:Np(.8,1.3),d:s*.012},i.add(a)}or(i,.85,(s,r)=>s.children.forEach(a=>{let o=Math.max(0,r-a.userData.d),l=o<.12?o/.12:r>.72?1-(r-.72)/.28:1;a.scale.set(a.userData.w,a.userData.h*l+.01,a.userData.w)})),ra(n,t,e*.9,8382719)}function Gp(n,t,e,i){let s=An(Me.TELE,i);return s.userData.u.uA.value.x=e,s.position.set(n,.09,t),s.scale.setScalar(e),s}function Vp(n,t,e,i,s,r){let a=An(Me.LINE,r);return a.userData.u.uA.value.x=i,a.position.set(n,.09,t),a.rotation.y=e,a.scale.set(s,1,i),a}var Pn=700,Wp=new qs().copy(new Ee(1).box(1,1,1,16777215,0,0,0,{b:.16,grad:0,jit:0}).geo()),Xp=new Vs;Xp.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow;varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow=aGlow;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vGlow*2.;")};var Ui=new zs(Wp,Xp,Pn);Ui.instanceMatrix.setUsage(Hc);Ui.frustumCulled=!1;Lt.add(Ui);var yf=new pi(new Float32Array(Pn),1);Wp.setAttribute("aGlow",yf);var Fe=n=>new Float32Array(n),pe={x:Fe(Pn),y:Fe(Pn),z:Fe(Pn),vx:Fe(Pn),vy:Fe(Pn),vz:Fe(Pn),life:Fe(Pn),max:Fe(Pn),s:Fe(Pn),g:Fe(Pn)},xf=0,ar=new It,Mf=new _e,Up=new Nn,xM=new F,_M=new F,vM=new Fn;ar.set(1,1,1);for(let n=0;n<Pn;n++)Ui.setMatrixAt(n,Mf.makeScale(0,0,0)),Ui.setColorAt(n,ar);function Rn(n,t,e,i,s=10,r=5,a=.18,o=.6,l=4,c=14){if(!qe.sim){for(let h=0;h<s;h++){let u=xf;xf=(xf+1)%Pn;let f=Math.random()*sa,p=r*(.4+Math.random()*.6),d=Array.isArray(i)?Fp(i):i;pe.x[u]=n,pe.y[u]=t,pe.z[u]=e,pe.vx[u]=Math.sin(f)*p,pe.vz[u]=Math.cos(f)*p,pe.vy[u]=l*(.5+Math.random()),pe.life[u]=pe.max[u]=o*(.6+Math.random()*.6),pe.s[u]=a*(.6+Math.random()*.8),pe.g[u]=c,Ui.setColorAt(u,ar.set(d)),yf.array[u]=(d&255)===255||d>>16===255||(d>>8&255)===255?1:0}Ui.instanceColor.needsUpdate=!0,yf.needsUpdate=!0}}var hn=1100,ie={x:Fe(hn),y:Fe(hn),z:Fe(hn),vx:Fe(hn),vy:Fe(hn),vz:Fe(hn),life:Fe(hn),max:Fe(hn),s:Fe(hn),g:Fe(hn),k:Fe(hn),r:Fe(hn),gr:Fe(hn),b:Fe(hn)},_f=0,dh=new ve,ch=new Ze(Fe(hn*3),3),hh=new Ze(Fe(hn*4),4),ji=new Ze(Fe(hn*4),4);[ch,hh,ji].forEach(n=>n.setUsage(Hc));dh.setAttribute("position",ch);dh.setAttribute("aCol",hh);dh.setAttribute("aDat",ji);var ph=new ks(dh,new nn({transparent:!0,depthWrite:!1,blending:Zs,blendSrc:xs,blendDst:qr,uniforms:{uNoise:Pe.uNoise,uRes:{value:700},uNight:Pe.uNight},vertexShader:"attribute vec4 aCol,aDat;varying vec4 vC,vD;uniform float uRes;void main(){vC=aCol;vD=aDat;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=aDat.x<=0.?0.:aDat.x*uRes*projectionMatrix[1][1]/-m.z;if(aDat.x<=0.)gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:`varying vec4 vC,vD;uniform sampler2D uNoise;uniform float uNight;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float t=vD.y,a,k=0.;vec3 c=vC.rgb;
if(vD.z<.5){a=exp(-r*r*6.)+smoothstep(.35,.0,r)*1.4;c*=2.2;a*=1.-t;}
else{float s=sin(vD.w),e=cos(vD.w);vec2 p=mat2(e,s,-s,e)*q;float n=texture2D(uNoise,p*.13+vD.w*.37).g;float n2=texture2D(uNoise,p*.05+vD.w*.21).r;float m=smoothstep(.0,.42,(1.-r)*(.55+n)+(n2-.5)*.4-t*.55*step(vD.z,1.5));
 if(vD.z<1.5){float h=clamp((1.-r)*1.2+n*.6-t*1.1,0.,1.);c=mix(c*.55,mix(c*1.6,vec3(2.6,2.1,1.1),smoothstep(.55,1.,h)),h);a=m*(1.-t*t);k=.25;}
 else{c*=(.75+.5*(-q.y*.5+n))*mix(1.,.45,uNight);a=m*.62*(1.-t)*smoothstep(0.,.12,t);k=1.;}}
gl_FragColor=vec4(c*a,min(a,1.)*k);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));ph.frustumCulled=!1;ph.renderOrder=6;Lt.add(ph);var yM={spark:0,fire:1,smoke:2};function Te(n,t,e,i,s,r=1,a=1,o=.4,l=.6,c=1,h=0,u=0,f=0,p=0){if(qe.sim)return;let d=yM[n];for(let v=0;v<r;v++){let m=_f;_f=(_f+1)%hn;let x=Math.random()*sa,b=a*(.3+Math.random()*.7),y=Math.random()*u,_=Math.random()*sa;ie.x[m]=t+Math.sin(_)*y,ie.y[m]=e+Math.random()*u*.5,ie.z[m]=i+Math.cos(_)*y,ie.vx[m]=Math.sin(x)*b+f,ie.vz[m]=Math.cos(x)*b+p,ie.vy[m]=c*(.4+Math.random()*.9),ie.life[m]=ie.max[m]=l*(.65+Math.random()*.7),ie.s[m]=o*(.7+Math.random()*.6),ie.g[m]=h,ie.k[m]=d,ar.set(Array.isArray(s)?Fp(s):s),hh.setXYZW(m,ar.r,ar.g,ar.b,1),ji.setW(m,Math.random()*sa)}hh.needsUpdate=!0}function qp(n){ph.material.uniforms.uRes.value=n*.5}function Po(n){for(let t=0;t<Pn;t++){if(pe.life[t]<=0)continue;if(pe.life[t]-=n,pe.life[t]<=0){Ui.setMatrixAt(t,Mf.makeScale(0,0,0));continue}pe.vy[t]-=pe.g[t]*n,pe.x[t]+=pe.vx[t]*n,pe.y[t]+=pe.vy[t]*n,pe.z[t]+=pe.vz[t]*n,pe.y[t]<.05&&(pe.y[t]=.05,pe.vy[t]*=-.35,pe.vx[t]*=.6,pe.vz[t]*=.6);let e=pe.s[t]*Math.min(1,pe.life[t]/pe.max[t]*2);Up.setFromEuler(vM.set(pe.life[t]*7,pe.life[t]*5,0)),Ui.setMatrixAt(t,Mf.compose(xM.set(pe.x[t],pe.y[t],pe.z[t]),Up,_M.set(e,e,e)))}Ui.instanceMatrix.needsUpdate=!0;for(let t=0;t<hn;t++){if(ie.life[t]<=0){ji.array[t*4]!==0&&(ji.array[t*4]=0);continue}ie.life[t]-=n;let e=1-Math.max(0,ie.life[t])/ie.max[t],i=Math.exp(-(ie.k[t]===0?1.2:3)*n);ie.vx[t]*=i,ie.vz[t]*=i,ie.vy[t]=ie.vy[t]*(ie.k[t]===0?1:Math.exp(-.8*n))-ie.g[t]*n,ie.x[t]+=ie.vx[t]*n,ie.y[t]=Math.max(.05,ie.y[t]+ie.vy[t]*n),ie.z[t]+=ie.vz[t]*n,ch.setXYZ(t,ie.x[t],ie.y[t],ie.z[t]);let s=ie.k[t]===0?1:ie.k[t]===1?.75+e*.5:.6+e*1.1;ji.array[t*4]=ie.life[t]>0?ie.s[t]*s:0,ji.array[t*4+1]=e,ji.array[t*4+2]=ie.k[t]}ch.needsUpdate=ji.needsUpdate=!0}function Yp(){pe.life.fill(1e-4),ie.life.fill(0),Po(.001)}var In=Math.PI*2,$p=new Map,be=(n,t)=>{let e=$p.get(n);if(!e){let i=new Ee(n.length*7+3);t(i),e=i.geo(),$p.set(n,e)}return e},Ye=(n,t,e,i)=>{let s=new fe;return s.position.set(n,t,e),s.rotation.order="YXZ",i.add(s),s},Se=(n,t,e,i=!0)=>{let s=new Ue(t,e);return s.castShadow=i,s.receiveShadow=!0,n.add(s),s},Zp=[];function Jp(){let n=Zp.pop()||vi({char:!0}),t=n.userData.u;return t.uFlash.value=0,t.uDis.value=0,t.uGlowC.value.setRGB(0,0,0),t.uTint.value.setRGB(1,1,1),n}function jp(n){Zp.push(n)}var Oe={metal:.75,rough:.32},Ae={metal:.8,rough:.3},kn=15393484,MM=(n,t,e,i,s,r,a,o={})=>{for(let l=0;l<t;l++){let c=l/t*In+(o.a||0);n.cone(r,s,5,a,Math.sin(c)*e,i,Math.cos(c)*e,{...o,r:[Math.cos(c)*1.57,0,-Math.sin(c)*1.57]})}};function bM(n,t){let e=[0,8378623,16758845][t],i=[14673902,14217471,16772802][t],s=[0,1.4,1.7][t],r=[9080729,13227750,15909198][t],a=[5913124,3099256,8004656][t];return be(`w-${n}-${t}`,o=>{switch(n){case"sword":{o.cyl(.045,.05,.42,8,a,0,0,0);for(let l=0;l<5;l++)o.torus(.052,.012,2759700,0,-.16+l*.08,0,{r:[1.4,0,0],b2:8,a:4});if(o.ball(.09,r,0,.25,0,{...Ae,d:0}),o.add(new ni(.05),t?e:12597551,0,.25,.07,{em:1}),o.plate([[-.38,-.02],[-.42,.1],[-.3,.05],[0,.09],[.3,.05],[.42,.1],[.38,-.02],[.12,-.12],[-.12,-.12]],.13,r,0,-.26,0,Ae),o.add(new ni(.075),t?e:14172986,0,-.27,.07,{em:1.2,rough:.2}),o.plate([[-.115,0],[-.15,-.16],[-.125,-.3],[-.17,-1.35],[-.12,-1.68],[0,-2],[.12,-1.68],[.17,-1.35],[.125,-.3],[.15,-.16],[.115,0]],.075,i,0,-.34,0,{...Oe,bs:.045,grad:0}),o.box(.075,1.25,.1,t?e:10135218,0,-1.08,0,{...t?{em:s}:Oe,b:.02,grad:0}),t===2)for(let l of[-1,1])o.plate([[0,0],[l*.24,-.12],[l*.05,-.34]],.07,r,l*.13,-.42,0,Ae);break}case"bow":{let l=[9066034,4156058,10107436][t];for(let c of[-1,1])o.tube([[0,-.13,0],[0,-.14,c*.24],[0,-.03,c*.52],[0,.17,c*.76],[0,.2,c*.92]],.045,l,{a:6,seg:12,jit:.08}),o.cone(.06,.2,5,r,0,.16,c*.97,{r:[c*1.2,0,0],...Ae}),o.torus(.055,.02,r,0,-.03,c*.5,{r:[.4,0,0],b2:8,...Ae}),o.box(.012,.012,.93,16183520,0,.2,c*.46,{em:t?1.2:.2,b:0}),t&&o.plate([[0,0],[.18,-.16],[.42,-.02],[.2,.03]],.03,e,0,-.14,c*.2,{r:[0,-c*Math.PI/2,0],em:s*.7,bev:0});o.cyl(.058,.058,.24,8,a,0,-.13,0,{r:[Math.PI/2,0,0]});break}case"hammer":{o.cyl(.05,.06,1.35,8,8014378,0,-.42,0,{jit:.1});for(let l=0;l<4;l++)o.torus(.06,.016,a,0,.1-l*.09,0,{r:[1.5,0,0],b2:8});o.ball(.09,r,0,.28,0,{d:0,...Ae}),o.box(.62,.5,.5,i,0,-1.18,0,{...Oe,b:.1,rough:.42});for(let l of[-1,1])o.box(.13,.62,.62,r,l*.36,-1.18,0,{...Ae,b:.07}),o.cyl(.2,.25,.09,6,i,l*.46,-1.18,0,{r:[0,0,Math.PI/2],...Oe});o.cyl(.16,.16,.54,8,t?e:5923436,0,-1.18,0,{r:[Math.PI/2,0,0],em:s,rough:.4}),o.cone(.09,.22,4,r,0,-1.53,0,{r:[Math.PI,0,0],...Ae});break}case"daggers":o.cyl(.036,.042,.22,7,a,0,0,0),o.ball(.055,r,0,.13,0,{d:0,...Ae}),o.plate([[-.17,.04],[0,.02],[.17,.04],[.12,-.04],[-.12,-.04]],.07,r,0,-.13,0,Ae),o.plate([[-.06,0],[-.085,-.2],[-.03,-.46],[.07,-.66],[.08,-.36],[.055,0]],.05,i,0,-.17,0,{...Oe,bs:.02}),t&&o.box(.028,.34,.07,e,0,-.38,0,{em:s,b:0});break;case"staff":{let l=[16742954,16734880,16762941][t];o.tube([[0,.38,0],[.02,0,.01],[-.015,-.6,0],[0,-1.18,0]],.05,7029286,{a:6,seg:12,jit:.12}),o.torus(.06,.02,r,0,-1.02,0,{r:[1.57,0,0],b2:8,...Ae}),o.torus(.06,.02,r,0,.12,0,{r:[1.57,0,0],b2:8,...Ae});for(let c=0;c<4;c++){let h=c/4*In,u=Math.sin(h),f=Math.cos(h);o.tube([[0,-1.12,0],[u*.19,-1.27,f*.19],[u*.2,-1.5,f*.2],[u*.06,-1.76,f*.06]],.028,r,{a:5,seg:8,...Ae})}o.add(new ni(.17),l,0,-1.48,0,{em:2.6,s:[1,1.3,1],jit:.2});break}case"spear":o.cyl(.036,.042,2.5,7,[9067060,3824262,8004656][t],0,-.62,0);for(let l=0;l<3;l++)o.torus(.048,.016,r,0,-.1-l*.1,0,{r:[1.57,0,0],b2:8,...Ae});o.cone(.05,.2,5,r,0,.72,0,Ae),o.plate([[-.05,0],[-.19,-.2],[-.1,-.42],[0,-.78],[.1,-.42],[.19,-.2],[.05,0]],.07,i,0,-1.86,0,{...Oe,bs:.03}),o.box(.045,.42,.09,t?e:5943551,0,-2.2,0,{em:t?s:.7,b:.01});for(let l of[-1,1])o.plate([[0,0],[l*.2,.05],[l*.26,-.22],[l*.1,-.1]],.05,r,0,-1.84,0,Ae);for(let l=0;l<6;l++){let c=l/6*In;o.cone(.03,.3,4,14172986,Math.sin(c)*.06,-1.66,Math.cos(c)*.06,{r:[Math.cos(c)*.3,0,-Math.sin(c)*.3]})}break}})}var mh=n=>n>=6?2:n>=3?1:0,wf=[12903167,9428223,16760909];function oa(n,t=1){let e=new fe,i=mh(t);if(Se(e,bM(n,i),sn.prop),n==="staff"){let s=Mi([16742954,16734880,16762941][i],1.5,.8);s.position.y=-1.48,e.add(s)}return e}function Qp(){let n=vi({char:!0}),t=new fe;Lt.add(t);let e=new fe;t.add(e);let i=15976866,s=12139052,r=9184800,a=15918278,o=6044196,l=3810842,c=6961696,h=S=>{let M=Ye(S*.18,.84,0,e);Se(M,be("h-th",w=>w.box(.29,.46,.32,5522490,0,-.18,0).box(.33,.14,.36,s,0,-.02,0)),n);let g=Ye(0,-.4,0,M);return Se(g,be("h-sh",w=>w.box(.25,.34,.28,l,0,-.14,0).box(.31,.12,.34,o,0,-.03,0).box(.29,.17,.45,l,0,-.35,.07).box(.31,.06,.48,2102286,0,-.42,.07).box(.2,.18,.08,13226457,0,.02,.17,Oe)),n),M.userData.kn=g,M},u=h(-1),f=h(1);Se(e,be("h-torso",S=>{S.add(new gi(.4,.33,.72,8,1).rotateY(Math.PI/8),s,0,1.26,0,{s:[1,1,.74]});for(let M=0;M<9;M++){let g=M/9*In;Math.cos(g)>.92||S.box(.27,.36,.07,M%2?s:r,Math.sin(g)*.36,.78,Math.cos(g)*.27,{r:[Math.cos(g)*-.22,g*.9,Math.sin(g)*.2]})}S.box(.72,.13,.52,o,0,.94,0),S.box(.17,.17,.07,15777872,0,.94,.27,Ae);for(let M of[-1,1])S.box(.16,.18,.13,8015408,M*.27,.86,.24);S.plate([[-.3,.26],[-.33,-.06],[-.16,-.28],[.16,-.28],[.33,-.06],[.3,.26],[.12,.2],[-.12,.2]],.11,13884388,0,1.33,.27,Oe),S.add(new ni(.085),16758845,0,1.33,.36,{em:1.6}),S.box(.1,.9,.05,o,.02,1.28,-.28,{r:[0,0,.7]}),S.torus(.25,.1,15905082,0,1.63,.01,{r:[1.45,0,0],a:6,b2:12,s:[1.1,.95,1],jit:.08}),S.box(.15,.4,.07,15905082,.16,1.42,.35,{r:[-.12,0,.12]}),S.box(.13,.28,.06,14719530,.02,1.47,.36,{r:[-.1,0,-.1]})}),n);let p=Ye(0,1.63,0,e);Se(p,be("h-head",S=>{S.box(.6,.56,.54,i,0,.32,.01,{b:.13,grad:.1}),S.box(.09,.09,.09,15250572,0,.27,.29);for(let g of[-1,1])S.box(.085,.13,.04,1840144,g*.145,.33,.275,{b:.02,rough:.2}),S.box(.03,.035,.02,16777215,g*.145+.02,.37,.297,{em:.6,b:0}),S.box(.13,.035,.04,c,g*.15,.435,.28,{r:[0,0,-g*.12]}),S.box(.07,.03,.02,15768192,g*.21,.23,.278,{b:0}),S.box(.1,.15,.13,i,g*.32,.29,0);S.box(.12,.025,.03,11033160,.01,.16,.28,{b:0});let M=(g,w,I,R,C,N,z,D=c)=>S.box(g,w,I,D,R,C,N,{r:z,b:.05,jit:.1});M(.68,.26,.62,0,.61,-.03,[-.08,0,0]),M(.68,.46,.2,0,.42,-.27,[.05,0,0]),M(.26,.2,.2,-.22,.56,.24,[.3,.2,.35]),M(.28,.22,.2,.04,.6,.27,[.35,0,-.2]),M(.22,.2,.18,.25,.54,.22,[.3,-.2,-.5]),M(.12,.3,.26,-.32,.42,-.08,[0,0,.06]),M(.12,.3,.26,.32,.42,-.08,[0,0,-.06]),M(.2,.3,.2,.05,.77,-.1,[-.7,0,-.3],8210472),M(.18,.24,.18,-.16,.74,-.06,[-.6,0,.5],8210472),M(.24,.24,.24,0,.62,-.38,[-.6,0,0])}),n);let d=[],v=Ye(0,1.57,-.27,e);d.push(v);for(let S=0;S<3;S++){let M=.66+S*.13;Se(v,be("h-cape"+S,g=>{if(g.box(M,.42,.055,[10824995,9971744,9052956][S],0,-.19,0,{jit:.03,grad:.12}),S===2)for(let w=0;w<5;w++)g.box(M/5-.012,.07,.066,15909198,(w-2)*M/5,-.36,0,{jit:.05})}),n),S<2&&(v=Ye(0,-.38,0,v),d.push(v))}let m=S=>{let M=Ye(S*.47,1.5,0,e);Se(M,be("h-ua"+S,w=>{w.box(.23,.38,.25,a,0,-.16,0),w.add(new Zn(.25,8,4,0,In,0,1.5),13884388,S*.03,0,0,{s:[1.05,.95,1.15],...Oe}),w.torus(.25,.03,15777872,S*.03,-.01,0,{r:[1.57,0,0],b2:10,s:[1.05,1.12,1],...Ae})}),n);let g=Ye(0,-.34,0,M);return Se(g,be("h-fa",w=>w.box(.22,.28,.24,o,0,-.12,0).box(.255,.07,.275,15777872,0,-.02,0,Ae).box(.2,.2,.22,i,0,-.31,.01,{b:.06}).box(.07,.12,.08,i,0,-.29,.13)),n),M.userData.el=g,M.userData.hand=Ye(0,-.33,0,g),M},x=m(-1),b=m(1),y=Ye(-.42,.98,.06,e);Se(y,be("h-lan",S=>{S.box(.15,.17,.15,16762976,0,-.17,0,{em:2.2,b:.02}),S.cone(.14,.09,4,3815234,0,-.04,0,{r:[0,.785,0],...Oe}),S.box(.19,.035,.19,3815234,0,-.27,0,Oe);for(let M of[-1,1])for(let g of[-1,1])S.box(.025,.2,.025,3815234,M*.08,-.17,g*.08,Oe);S.torus(.05,.012,3815234,0,.03,0,{b2:8})}),n,!1);let _=Mi(16756810,1.3,.55);return _.position.y=-.17,y.add(_),{root:t,body:e,legL:u,legR:f,armL:x,armR:b,head:p,cape:d,lan:y,lg:_,handL:x.userData.hand,handR:b.userData.hand,mat:n,wpn:[]}}function Io(n,t,e,i){let s=n.mat,r=new fe;r.rotation.order="YXZ",n.g.add(r),Se(r,be(t+"-t",i.torso),s);let a=Ye(-e.lx,e.hip,0,r),o=Ye(e.lx,e.hip,0,r);Se(a,be(t+"-l-1",u=>i.leg(u,-1)),s),Se(o,be(t+"-l1",u=>i.leg(u,1)),s);let l=Ye(0,e.neck,e.nz||0,r);Se(l,be(t+"-h",i.head),s);let c=Ye(-e.ax,e.sh,0,r),h=Ye(e.ax,e.sh,0,r);return Se(c,be(t+"-a-1",u=>i.arm(u,-1)),s),Se(h,be(t+"-a1",u=>i.arm(u,1)),s),n.parts={body:r,legL:a,legR:o,armL:c,armR:h,head:l,k:e.k||1,bob:e.bob||.06},n.parts}var aa=(n,t,e,i,s,r,a,o=1)=>{for(let l of[-1,1])n.box(s*2,s*2*o,s,r,l*t,e,i,{em:a,b:s*.4,jit:0,grad:0,rough:.2})},Kp={slime(n,t){let e=[[3115556,8837192],[1732526,5424368],[10104704,15760576]][t%3],i="slime"+t%3,s=new fe;n.g.add(s),Se(s,be(i,r=>{let a=new qi(.6,4),o=a.attributes.position;for(let l=0;l<o.count;l++){let c=o.getY(l),h=Math.atan2(o.getX(l),o.getZ(l)),u=c<0?1+.14*(-c/.6)+Math.max(0,-c-.25)*.28*Math.sin(h*6):1;o.setXYZ(l,o.getX(l)*u,Math.max(c*.9,-.4),o.getZ(l)*u)}a.computeVertexNormals(),r.add(a,e[0],0,.4,0,{smooth:!0,top:e[1],rough:.12,jit:0,em:.12,grad:.1});for(let[l,c,h,u]of[[.3,.72,.28,.055],[-.34,.5,.34,.04],[.42,.45,.24,.035]])r.ball(u,16777215,l,c,h,{smooth:!0,em:.3,rough:.1});for(let l of[-1,1])r.ball(.085,1512480,l*.18,.52,.535,{smooth:!0,s:[.85,1.25,.5],rough:.1,d:2}),r.ball(.028,16777215,l*.18+.03,.57,.58,{em:1}),r.ball(.05,16747168,l*.33,.42,.5,{s:[1.2,.6,.4],em:.1});r.torus(.06,.02,1512480,0,.42,.59,{r:[-.1,0,Math.PI],arc:Math.PI,b2:7}),r.tube([[0,.92,0],[.02,1.05,.02],[.1,1.14,.04]],.025,4880938,{a:5}),r.plate([[0,0],[.1,.09],[.26,.06],[.14,-.05]],.03,8372298,.08,1.12,.03)}),n.mat),n.parts={body:s,head:null}},goblin(n,t){let s=t%2===1,r="gob"+t%2;Io(n,r,{hip:.5,lx:.16,neck:1.06,ax:.36,sh:.98,k:.8},{torso:a=>{a.add(new gi(.27,.33,.58,8),9067062,0,.78,0,{s:[1,1,.78],jit:.08}),a.box(.2,.42,.08,8239941,0,.84,.23);for(let o=0;o<3;o++)a.box(.26,.03,.03,4861724,0,.72+o*.11,.285,{r:[0,0,o%2?.3:-.3]});a.box(.62,.11,.5,4861724,0,.55,0),a.box(.13,.13,.06,14198848,0,.55,.26,Ae),a.box(.26,.3,.05,10107436,0,.38,.24,{r:[-.08,0,.03]}),a.box(.32,.28,.05,10107436,0,.4,-.23,{r:[.1,0,0]}),a.box(.16,.2,.14,6964262,.3,.47,.08)},leg:a=>a.box(.18,.32,.2,8239941,0,-.13,0).box(.21,.1,.23,5913124,0,-.2,0).box(.21,.15,.34,4861724,0,-.42,.06).box(.07,.07,.1,8239941,0,-.44,.25),arm:(a,o)=>{if(a.box(.16,.3,.18,8239941,0,-.12,0),a.box(.19,.2,.2,6964262,0,-.34,0),a.box(.18,.15,.18,8239941,0,-.48,.01,{b:.05}),o>0)if(a.box(.3,.13,.3,9080729,.03,.04,0,Oe),a.cone(.06,.2,5,kn,.1,.18,0,{r:[0,0,-.4]}),s)a.cyl(.04,.045,.34,7,4861724,0,-.5,.12,{r:[1.2,0,0]}),a.plate([[-.03,0],[-.06,.62],[.12,.7],[.17,.3],[.1,0]],.05,12107978,0,-.42,.28,{r:[1.2,0,0],...Oe});else{a.cyl(.13,.05,.85,7,8014890,0,-.38,.38,{r:[1.2,0,0],jit:.12});for(let l=0;l<5;l++){let c=l*1.3;a.cone(.03,.12,4,13222322,Math.sin(c)*.13,-.29+Math.cos(c)*.12,.6+l%2*.12,{r:[Math.cos(c)*.3,0,-c],...Oe})}}},head:a=>{a.box(.56,.44,.46,8239941,0,.21,.03,{b:.12,top:9686101}),a.box(.4,.14,.4,5936178,0,.04,.07),a.cone(.075,.24,5,6989114,0,.2,.34,{r:[1.75,0,0]});for(let o of[-1,1])a.plate([[0,-.1],[o*.5,.17],[o*.1,.13],[0,.1]],.05,8239941,o*.25,.23,0,{r:[0,o*.35,0]}),a.plate([[0,-.05],[o*.34,.1],[o*.06,.07]],.03,14192762,o*.27,.24,.03,{r:[0,o*.35,0]}),a.box(.17,.05,.08,5936178,o*.13,.34,.26,{r:[0,0,o*.35]}),a.cone(.03,.1,4,kn,o*.11,.1,.29);aa(a,.13,.26,.255,.05,16765501,1.5,.8);for(let o of[-1,1])a.box(.03,.06,.02,1708552,o*.12,.26,.285,{b:0});if(a.box(.28,.035,.03,2760720,0,.09,.275,{b:0}),s)a.add(new Zn(.34,9,4,0,In,0,1.45),9410724,0,.33,.01,{s:[1,.8,.88],...Oe}),a.torus(.335,.04,6964262,0,.35,.01,{r:[1.57,0,0],s:[1,.88,1],b2:12}),a.cone(.05,.2,5,14198848,0,.67,0,Ae);else for(let o=0;o<4;o++)a.cone(.05,.2+o%2*.07,4,2759704,(o-1.5)*.07,.47,-.04-o*.03,{r:[-.4,0,(1.5-o)*.25]})}})},bat(n){let t=n.mat,e=new fe;e.position.y=1.3,n.g.add(e),Se(e,be("bat-b",s=>{s.ball(.32,4863080,0,0,0,{s:[1,.95,1.05],top:8018600,jit:.12});for(let r=0;r<9;r++){let a=r/9*In;s.cone(.09,.22,4,9071288,Math.sin(a)*.23,-.05,.12+Math.cos(a)*.16,{r:[2.6,a,0]})}for(let r of[-1,1])s.plate([[-.08,0],[r*.07,.34],[.08,0]],.05,5914752,r*.16,.22,0,{r:[0,r*.3,-r*.2]}),s.plate([[-.04,0],[r*.04,.22],[.04,0]],.03,14715560,r*.165,.25,.03,{r:[0,r*.3,-r*.2]}),s.cone(.028,.12,4,16777215,r*.06,-.1,.34,{r:[Math.PI,0,0]}),s.cone(.03,.12,4,2759738,r*.1,-.33,0,{r:[Math.PI,0,0]});s.box(.09,.06,.05,14715560,0,0,.35),aa(s,.115,.08,.3,.05,16726570,3)}),t);let i=s=>{let r=Ye(s*.24,.05,0,e);Se(r,be("bat-w"+s,o=>{o.plate([[0,.13],[s*.5,.3],[s*.5,-.2],[s*.3,-.08],[0,-.22]],.03,9067168,0,0,0,{r:[-1.57,0,0],bev:0,top:5913208}),o.cyl(.022,.032,.55,5,3811410,s*.26,.01,-.21,{r:[0,s*.33,1.57]})}),t);let a=Ye(s*.5,0,0,r);return Se(a,be("bat-o"+s,o=>{o.plate([[0,.3],[s*.3,.32],[s*.72,-.12],[s*.42,-.04],[s*.3,-.28],[s*.14,-.1],[0,-.2]],.03,10119344,0,0,0,{r:[-1.57,0,0],bev:0}),o.cyl(.012,.025,.78,5,3811410,s*.36,.01,-.1,{r:[0,-s*.5,1.57]}),o.cone(.03,.12,4,kn,0,.03,-.35,{r:[-1.57,0,0]})}),t),r.userData.o=a,r};n.parts={body:e,wl:i(-1),wr:i(1)}},archer(n){let t=kn,e=13484968;Io(n,"skel",{hip:.66,lx:.14,neck:1.28,ax:.35,sh:1.2,k:.85},{torso:i=>{i.cyl(.055,.06,.62,6,e,0,.94,-.04);for(let s=0;s<4;s++)i.torus(.24-s*.025,.036,t,0,1.17-s*.11,.01,{r:[1.5,0,0],s:[1,.72,1],a:4,b2:10});i.box(.07,.36,.05,t,0,1.03,.17),i.box(.36,.13,.22,e,0,.66,0),i.box(.42,.09,.3,5913124,0,.7,0),i.box(.22,.32,.04,3824234,0,.52,.15,{r:[-.06,0,0]}),i.box(.26,.32,.04,3824234,0,.52,-.14,{r:[.08,0,0]}),i.torus(.24,.1,4156028,0,1.27,0,{r:[1.5,0,0],b2:10,a:5,jit:.12}),i.cyl(.11,.09,.56,7,6963750,.14,1.06,-.26,{r:[.15,0,-.35]});for(let s=0;s<4;s++)i.cone(.04,.16,3,s%2?14172986:16052196,.2+s*.045,1.42,-.3+s%2*.07,{r:[0,0,Math.PI-.35]})},leg:i=>i.cyl(.05,.06,.34,6,t,0,-.14,0).ball(.075,e,0,-.32,.02,{d:0}).cyl(.045,.05,.28,6,t,0,-.46,0).box(.14,.09,.28,e,0,-.61,.05),arm:(i,s)=>{if(i.ball(.1,e,0,0,0,{d:0}),i.cyl(.045,.05,.28,6,t,0,-.15,0),i.ball(.06,e,0,-.3,0,{d:0}),i.cyl(.04,.045,.26,6,t,0,-.42,0),i.box(.11,.12,.12,t,0,-.57,0),s<0){i.box(.13,.17,.14,5913124,0,-.42,0);for(let r of[-1,1])i.tube([[0,-.66,0],[0,-.66,r*.2],[0,-.55,r*.46],[0,-.38,r*.62]],.035,5913128,{a:5,seg:9}),i.box(.012,.012,.62,15261904,0,-.38,r*.31,{b:0})}},head:i=>{i.box(.46,.36,.44,t,0,.27,.02,{b:.11}),i.box(.3,.15,.3,t,0,.08,.07);for(let s=0;s<4;s++)i.box(.045,.06,.03,16777215,(s-1.5)*.06,.09,.225,{b:0});for(let s of[-1,1])i.box(.13,.13,.05,1709088,s*.105,.26,.228,{b:.02});aa(i,.105,.26,.245,.032,6546687,4),i.box(.05,.07,.03,1709088,0,.17,.235,{b:0}),i.add(new Zn(.34,9,5,0,In,0,1.75),4156028,0,.27,-.05,{s:[1,1,1],jit:.08,r:[-.42,0,0]}),i.cone(.16,.36,6,3496298,0,.42,-.36,{r:[-2,0,0]})}})},brute(n){Io(n,"brute",{hip:.86,lx:.34,neck:2.05,nz:.18,ax:.8,sh:1.86,k:1.35,bob:.1},{torso:s=>{s.add(new gi(.72,.5,1.1,9),7311448,0,1.46,0,{s:[1,1,.74],top:8824936}),s.ball(.5,7311448,0,1.22,.14,{s:[1.02,.85,.9]}),s.box(1.1,.24,.82,4861724,0,.94,.02),s.box(.34,.32,.12,kn,0,.95,.45);for(let r of[-1,1])s.box(.08,.09,.05,1708552,r*.08,.98,.52,{b:0});for(let r=0;r<5;r++)s.box(.24,.46,.07,r%2?8014380:9066550,(r-2)*.22,.68,.36-Math.abs(r-2)*.05,{r:[-.1,0,0]});s.box(.8,.5,.08,6963238,0,.7,-.36,{r:[.12,0,0]}),s.box(.14,1.35,.08,4861724,-.02,1.5,.52,{r:[-.1,0,.7]}),s.plate([[-.3,.22],[-.34,-.12],[0,-.3],[.34,-.12],[.3,.22]],.12,8160143,0,1.68,.53,{r:[-.18,0,0],...Oe,rough:.5});for(let r=0;r<4;r++)s.box(.05,.14,.05,11549228,(r-1.5)*.1,1.24,.6,{b:0})},leg:s=>s.box(.4,.5,.44,5914672,0,-.18,0).box(.36,.3,.38,5533760,0,-.44,0).box(.44,.3,.6,3811356,0,-.71,.08).box(.3,.26,.1,8160143,0,-.42,.21,Oe),arm:(s,r)=>{s.ball(.36,7311448,0,-.05,0),s.box(.36,.55,.4,7311448,0,-.4,0,{b:.1}),s.box(.42,.5,.46,5913126,0,-.82,0,{b:.1}),s.box(.46,.08,.5,8160143,0,-.68,0,Oe),s.box(.46,.08,.5,8160143,0,-.96,0,Oe),s.box(.38,.32,.4,7311448,0,-1.16,.02,{b:.1}),s.add(new Zn(.47,8,4,0,In,0,1.4),8160143,r*.06,.02,0,{...Oe,rough:.5});for(let a=0;a<3;a++)s.cone(.09,.34,5,kn,r*(.1+a*.14),.52-a*.13,0,{r:[0,0,-r*(.2+a*.35)]});if(r>0){s.cyl(.055,.065,1.9,7,6963750,0,-1.14,.42,{r:[1.25,0,0],jit:.1});for(let a of[-1,1])s.plate([[.06,-.14],[a*.55,-.46],[a*.66,0],[a*.55,.46],[.06,.14]].map(o=>[o[0]*(o[0]===.06?a:1),o[1]]),.11,11186877,0,-.93,1.12,{r:[1.25,0,0],...Oe,bs:.05});s.box(.2,.4,.22,8160143,0,-.93,1.12,{r:[1.25,0,0],...Oe})}},head:s=>{s.box(.6,.5,.56,7311448,0,.18,.12,{b:.13,top:8824936}),s.box(.54,.24,.5,5533760,0,0,.2,{b:.08}),s.box(.56,.12,.16,5533760,0,.3,.38),aa(s,.14,.22,.41,.045,16752698,3,.7),s.box(.15,.13,.12,5533760,0,.13,.43);for(let r of[-1,1])s.cone(.065,.3,5,kn,r*.17,.12,.46,{r:[.15,0,-r*.12]}),s.plate([[0,-.08],[r*.28,.1],[0,.1]],.06,7311448,r*.29,.22,.08);s.torus(.05,.016,14198848,0,.06,.5,{b2:8,...Ae});for(let r=0;r<4;r++)s.box(.13,.26-r*.03,.16,2759190,0,.52-r*.08,.14-r*.15,{r:[-.3-r*.3,0,0]})}})},ogre(n){let i=Io(n,"ogre",{hip:1.4,lx:.58,neck:3.42,nz:.35,ax:1.35,sh:3.12,k:2.3,bob:.13},{torso:s=>{s.add(new gi(1.2,.98,1.75,10),12088910,0,2.45,0,{s:[1,1,.8],top:13602916}),s.ball(1.05,13011552,0,2.05,.3,{d:2,s:[1.02,.86,.9],jit:.05}),s.ball(.07,9655862,0,1.95,1.24,{d:0});for(let r=0;r<3;r++)for(let a of[-1,1])s.box(.4,.08,.05,14172986,a*.62,2.85-r*.17,.86-r*-.05,{r:[-.1,a*.5,a*.25],b:0});s.box(2.05,.36,1.66,4860954,0,1.45,.08,{b:.1}),s.cyl(.3,.3,.14,8,15250496,0,1.45,.96,{r:[1.57,0,0],...Ae}),s.ball(.13,14168874,0,1.45,1.04,{d:0,em:.8});for(let r=0;r<7;r++)s.box(.36,.8,.12,r%2?8012840:6501920,(r-3)*.31,.98,.78-Math.abs(r-3)*.1,{r:[-.08,0,(r-3)*-.03]});s.box(1.7,.9,.14,6501920,0,1,-.72,{r:[.1,0,0]});for(let r=0;r<15;r++){let a=r/15*In;s.cone(.3,.62,5,r%2?5915444:7230272,Math.sin(a)*.98,3.2,Math.cos(a)*.72-.05,{r:[2.55*Math.cos(a)||.01,0,-2.55*Math.sin(a)].map((o,l)=>l===1?0:o),jit:.15})}s.box(1.5,1.9,.14,9184800,0,2.2,-1,{r:[.14,0,0],jit:.05});for(let r=0;r<5;r++){let a=(r-2)*.34;s.ball(r===2?.17:.13,kn,Math.sin(a)*1,2.82-Math.cos(a)*.14,Math.cos(a)*.98+.05,{d:0})}},leg:s=>s.box(.72,.8,.8,12088910,0,-.32,0,{b:.16}).box(.78,.4,.84,4860954,0,-.78,0,{b:.1}).box(.8,.12,.88,15250496,0,-.62,0,Ae).box(.8,.36,1.12,12088910,0,-1.2,.16,{b:.12}).box(.2,.16,.12,kn,-.25,-1.26,.72).box(.2,.16,.12,kn,.02,-1.26,.74).box(.18,.16,.12,kn,.27,-1.26,.7),arm:(s,r)=>{s.ball(.62,12088910,0,-.05,0,{d:1}),s.box(.62,.9,.68,12088910,0,-.7,0,{b:.16}),s.box(.72,.78,.78,5911584,0,-1.4,0,{b:.14});for(let a of[-1.12,-1.68])s.box(.78,.12,.84,15250496,0,a,0,Ae);if(MM(s,6,.46,-1.4,.24,.08,13222322,Oe),s.box(.66,.54,.7,12088910,0,-1.98,.03,{b:.16}),r<0){s.add(new Zn(.72,8,4,0,In,0,1.4),6976126,-.08,.02,0,{...Oe,rough:.5});for(let a=0;a<3;a++)s.cone(.14,.55,5,kn,-.15-a*.2,.8-a*.2,0,{r:[0,0,.2+a*.35]})}if(r>0){s.cyl(.34,.12,3,8,6964264,0,-1.6,1.15,{r:[1.3,0,0],jit:.12});let a=(o,l)=>[Math.sin(l)*.36,-1.98+o*.268+Math.cos(l)*.35,o*.964];for(let o of[1.5,2.25])s.torus(.32,.07,5923438,0,-1.98+o*.268,o*.964,{r:[-.27,0,0],b2:10,...Oe});for(let o=0;o<12;o++){let l=o*2.4,c=1.35+o%4*.34,h=a(c,l);s.cone(.09,.4,5,14209216,...h,{r:[Math.cos(l)*.27,0,-l],...Oe})}}},head:s=>{s.box(1.12,.94,.98,12088910,0,.42,.08,{b:.22,top:13602916}),s.box(1.02,.42,.9,9655862,0,.1,.24,{b:.15}),s.box(.98,.18,.24,9655862,0,.62,.52),aa(s,.25,.48,.57,.075,16761405,3.5,.75),s.box(.32,.28,.28,9655862,0,.36,.64,{b:.09}),s.torus(.1,.03,15250496,0,.2,.77,{b2:10,...Ae}),s.box(.66,.06,.05,3808276,0,.12,.69,{b:0});for(let r of[-1,1])s.cone(.12,.56,6,kn,r*.34,.3,.68,{r:[.1,0,-r*.15]}),s.plate([[0,-.16],[r*.5,.12],[.02*r,.2]],.1,12088910,r*.53,.44,.02),s.torus(.09,.025,15250496,r*.82,.42,.02,{b2:8,...Ae});s.cyl(.56,.52,.24,10,15250496,0,.96,.05,Ae);for(let r=0;r<8;r++){let a=r/8*In;s.cone(.13,.42,4,15911008,Math.sin(a)*.5,1.24,.05+Math.cos(a)*.5,Ae),s.ball(.07,r%2?14168874:4169960,Math.sin(a+.39)*.55,.97,.05+Math.cos(a+.39)*.55,{d:0,em:1})}}})},golem(n){let a=Io(n,"golem",{hip:1.75,lx:.85,neck:4.7,nz:.45,ax:2.05,sh:4.25,k:3,bob:.1},{torso:h=>{h.rock(1.55,8817824,0,3.55,0,{s:[1.18,.92,.86],jit:.05,top:10396854}),h.rock(1,6975622,0,2.3,0,{s:[1.15,.8,.9]}),h.rock(.7,8817824,-.95,3.95,.3,{}),h.rock(.7,8817824,.95,3.95,.3,{}),h.rock(.45,6975622,-.55,2.75,.72,{}),h.rock(.45,6975622,.55,2.75,.72,{}),h.rock(.8,6975622,0,3.9,-.9,{});for(let[u,f,p,d,v]of[[-.62,3.35,1.16,.7,.7],[.62,3.35,1.16,-.7,.7],[-.5,3.95,1.1,-.6,.6],[.5,3.95,1.1,.6,.6],[0,2.9,1.12,0,.6],[-.3,2.35,.95,.4,.5],[.34,2.3,.95,-.5,.5]])h.box(.09,v,.1,5235967,u,f,p,{r:[0,0,d],em:1.7,b:0,jit:0,grad:0});for(let[u,f,p,d]of[[-.8,4.65,-.1,.8],[.7,4.7,-.2,.75],[0,4.6,-.6,.8],[-.4,2.9,.95,.25]])h.ball(d,6987582,u,f,p,{s:[1,.3,.8],top:10143824,jit:.15});for(let u=0;u<5;u++)h.cone(.16+u%2*.08,1+u%3*.35,5,5235967,(u-2)*.42,4.75,-.95,{r:[-.55,0,-(u-2)*.24],em:.7,top:14220287,rough:.2});h.torus(.62,.1,6975622,0,3.62,1.14,{b2:8,r:[-.05,0,.4]})},leg:h=>{h.rock(.72,6975622,0,-.35,0,{s:[.95,1.1,.95]}),h.rock(.66,8817824,0,-1,.04,{s:[1,.9,1]}),h.box(1.25,.52,1.5,6975622,0,-1.5,.14,{b:.14}),h.box(.08,.5,.08,5235967,.1,-.7,.68,{r:[0,0,.4],em:1.7,b:0}),h.ball(.35,6987582,.2,-1.22,.4,{s:[1.2,.3,1]})},arm:(h,u)=>{h.rock(.98,8817824,u*.1,.1,0,{top:10396854}),h.ball(.8,6987582,u*.1,.85,0,{s:[1,.3,.9],top:10143824,jit:.15}),h.rock(.6,6975622,u*.08,-.95,0,{s:[.95,1.15,.95]}),h.rock(.82,8817824,u*.08,-1.95,.05,{s:[.95,1.1,1]}),h.box(1.25,.95,1.2,6975622,u*.08,-2.85,.1,{b:.24});for(let f=0;f<3;f++)h.box(.36,.42,.42,8817824,u*.08+(f-1)*.4,-3.2,.5,{b:.1});h.torus(.74,.1,5235967,u*.08,-2.36,.08,{r:[1.57,0,0],b2:9,em:1.4,a:4});for(let f=0;f<3;f++)h.cone(.15,.7-f*.12,5,5235967,u*(.5+f*.24),.9-f*.3,-.1,{r:[0,0,-u*(.3+f*.3)],em:.7,top:14220287,rough:.2})},head:h=>{h.box(1.35,1.1,1.15,8817824,0,.42,.12,{b:.24,top:10396854}),h.box(1.1,.4,.5,6975622,0,.02,.6,{b:.1}),h.box(1.3,.28,.34,6975622,0,.78,.62,{b:.08}),aa(h,.32,.5,.69,.1,5235967,3,.75),h.box(.07,.34,.05,5235967,0,.92,.8,{em:1.7,b:0});for(let u=0;u<5;u++)h.cone(.15,.62+(u===2?.4:0),5,5235967,(u-2)*.28,1.2,.05,{r:[0,0,-(u-2)*.2],em:.8,top:14744831,rough:.2});h.ball(.5,6987582,-.3,.98,-.1,{s:[1.2,.3,1]})}}),o=Ye(0,3.62,1.16,a.body);Se(o,be("core",h=>h.add(new ni(.42),10483455,0,0,0,{em:2.2,jit:.25,rough:.15})),n.mat,!1);let l=Mi(5234943,3.6,.4);o.add(l),a.core=o;let c=Ye(0,3.2,0,a.body);for(let h=0;h<6;h++){let u=h/6*In,f=Se(c,be("gr"+h%3,p=>p.rock(.28+h%3*.08,8817824,0,0,0)),n.mat);f.position.set(Math.sin(u)*3.1,Math.sin(h*2.4)*.9,Math.cos(u)*3.1),f.rotation.set(h,h*2,0)}a.orbit=c}};function tm(){let n=vi({char:!0}),t=new fe;t.visible=!1,Lt.add(t);let e=new fe;t.add(e);let i=9062620,s=11828479,r=16175738;Se(e,be("d-b",h=>{h.ball(.32,i,0,0,0,{s:[.9,.95,1.2],top:s}),h.ball(.27,r,0,-.09,.06,{s:[.85,.85,1.15]}),h.cyl(.13,.19,.32,7,i,0,.2,.3,{r:[.75,0,0],top:s});for(let u=0;u<4;u++)h.cone(.055,.17,4,16756794,0,.32-u*.025,.14-u*.14,{r:[-.4,0,0],em:.5});for(let u of[-1,1]){h.ball(.12,i,u*.19,-.2,.16,{s:[.8,1.1,1]}),h.ball(.14,i,u*.2,-.18,-.18,{s:[.8,1.1,1.1]});for(let f of[.2,-.13])h.cone(.035,.1,4,kn,u*.2,-.33,f+.06,{r:[2,0,0]})}}),n);let a=Ye(0,.32,.44,e);Se(a,be("d-h",h=>{h.box(.4,.33,.38,i,0,.06,.04,{b:.1,top:s}),h.box(.27,.18,.28,i,0,.01,.3,{b:.06,top:s}),h.box(.24,.07,.24,r,0,-.1,.27);for(let u of[-1,1])h.cone(.055,.32,5,16773328,u*.13,.28,-.1,{r:[-.75,0,-u*.25]}),h.plate([[0,-.05],[u*.2,.1],[0,.08]],.04,16756794,u*.19,.08,-.06),h.ball(.02,2757696,u*.06,.07,.44,{d:0}),h.ball(.075,1839144,u*.185,.1,.13,{s:[.5,1.1,.9],rough:.1}),h.ball(.03,16770138,u*.215,.12,.15,{em:2.5})}),n);let o=[],l=Ye(0,0,-.32,e);for(let h=0;h<4;h++){o.push(l);let u=.17-h*.036;Se(l,be("d-t"+h,f=>{f.cyl(u*.72,u,.25,7,i,0,0,-.1,{r:[-1.57,0,0],top:s}),f.cone(.04,.12,4,16756794,0,u+.02,-.1,{r:[-.4,0,0],em:.5}),h===3&&f.plate([[0,.12],[.15,-.05],[0,-.26],[-.15,-.05]],.05,16756794,0,0,-.32,{r:[1.57,0,0],em:.8})}),n),h<3&&(l=Ye(0,0,-.21,l))}let c=h=>{let u=Ye(h*.2,.2,-.02,e);Se(u,be("d-w"+h,p=>{p.plate([[0,.14],[h*.48,.34],[h*.46,-.22],[h*.24,-.1],[0,-.2]],.03,16752714,0,0,0,{r:[-1.57,0,0],bev:0,em:.25}),p.cyl(.025,.04,.54,5,i,h*.25,.015,-.24,{r:[0,h*.4,1.57]})}),n);let f=Ye(h*.47,0,0,u);return Se(f,be("d-o"+h,p=>{p.plate([[0,.34],[h*.32,.34],[h*.78,-.14],[h*.46,-.05],[h*.32,-.34],[h*.15,-.12],[0,-.22]],.03,16757850,0,0,0,{r:[-1.57,0,0],bev:0,em:.25}),p.cyl(.014,.03,.84,5,i,h*.38,.015,-.12,{r:[0,-h*.52,1.57]})}),n),u.userData.o=f,u};return{g:t,body:e,head:a,tail:o,wl:c(-1),wr:c(1),mat:n,x:0,y:2.4,z:0,face:0}}function em(n,t){let e=new fe;if(n==="arrow"||n==="earrow"){let i=n==="earrow",s=t&&t!==16777215&&t!==12903167?t===16760909?2:1:0;Se(e,be("p-"+n+s,r=>{r.cyl(.025,.025,.95,5,i?3810352:10119744,0,0,0,{r:[1.57,0,0]}),r.cone(.075,.26,4,i?16730682:[15134454,10477823,16765286][s],0,0,.56,{r:[1.57,0,0],em:i?2.5:s?2.2:.5});for(let a=0;a<3;a++){let o=a/3*In;r.plate([[.01,0],[.11,-.05],[.11,-.24],[.01,-.2]],.012,i?10103338:16052196,0,0,-.28,{r:[1.57,o,0],bev:0})}}),sn.prop,!1),e.add(Mi(i?16726832:t&&s?t:16769712,i?1.3:1,i?.75:.5))}else n==="rock"?(Se(e,be("p-rock",i=>{i.rock(.46,8159894,0,0,0);for(let s=0;s<4;s++)i.box(.05,.5,.05,5235967,Math.sin(s*1.6)*.38,0,Math.cos(s*1.6)*.38,{r:[s,0,s],em:1.7,b:0})}),sn.prop),e.add(Mi(16730672,1.9,.6))):nm(e,n==="bolt"?.27:.21,n==="bolt"?2:1.6);return e}function nm(n,t,e){let i=Se(n,be("orb",s=>{s.ball(1,16756810,0,0,0,{em:3.2,jit:.35}),s.ball(.7,16773296,0,0,0,{em:5,d:0});for(let r=0;r<6;r++){let a=r/6*In;s.cone(.35,.9,4,16738842,Math.sin(a)*.75,Math.cos(a)*.75,0,{r:[0,0,-a+.5],em:2.5})}}),sn.prop,!1);return i.scale.setScalar(t),n.add(Mi(16738842,e,.9)),i}function im(){let n=new fe;return nm(n,.27,2),n}function sm(){let n=new fe;return Se(n,be("heart",t=>t.plate([[0,-.3],[-.29,.02],[-.31,.17],[-.21,.27],[-.09,.25],[0,.14],[.09,.25],[.21,.27],[.31,.17],[.29,.02]],.17,16727906,0,0,0,{bev:.12,em:.7,rough:.2,grad:.3}).ball(.04,16777215,-.17,.15,.13,{em:1})),sn.prop),n.add(Mi(16731501,1.6,.6)),n}function rm(n){let t=new fe,e=n.toString(16);Se(t,be("gem"+e,s=>{s.add(new ni(.27),n,0,0,0,{em:1.6,s:[1,1.4,1],jit:.35,rough:.1})}),sn.prop,!1);let i=Se(t,be("gemr",s=>s.torus(.46,.035,16767370,0,0,0,{...Ae,em:.5,b2:22,r:[1.2,0,0]}).torus(.52,.025,16767370,0,0,0,{...Ae,em:.5,b2:22,r:[1.9,.5,0]})),sn.prop,!1);return t.userData.ring=i,t.add(Mi(n,2,.8)),t}var Qi=Math.PI*2,ge=(n=0,t=1)=>n+Math.random()*(t-n),SM=(n,t)=>Math.floor(ge(n,t+1)),fa=n=>n[Math.floor(Math.random()*n.length)],Eh=(n,t,e)=>n<t?t:n>e?e:n,ue=(n,t,e)=>n+(t-n)*e,Vn=(n,t)=>Math.atan2(n,t),pm=n=>((n+Math.PI)%Qi+Qi)%Qi-Math.PI,wM=(n,t)=>Math.abs(pm(n-t)),Oo=(n,t,e)=>n+pm(t-n)*e,Fo=n=>1-(1-n)*(1-n),yh=n=>{for(let t=n.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[n[t],n[e]]=[n[e],n[t]]}return n},Ot=n=>document.getElementById(n),Ki=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),EM=new F(0,17.5,13.5),bi=new F(0,0,8),TM=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);Lp();queueMicrotask(()=>HM());var Qt={ctx:null,master:null,noise:null,muted:!1,last:{}};function xa(){if(Qt.ctx){Qt.ctx.state==="suspended"&&Qt.ctx.resume().catch(()=>{});return}try{Qt.ctx=new(window.AudioContext||window.webkitAudioContext),Qt.master=Qt.ctx.createGain(),Qt.master.gain.value=Qt.muted?0:.32,Qt.master.connect(Qt.ctx.destination);let n=Qt.ctx.sampleRate,t=Qt.ctx.createBuffer(1,n,Qt.ctx.sampleRate),e=t.getChannelData(0);for(let i=0;i<n;i++)e[i]=Math.random()*2-1;Qt.noise=t}catch{Qt.ctx=null}}function Ss(n,t){let e=performance.now();return Qt.last[n]&&e-Qt.last[n]<t?!1:(Qt.last[n]=e,!0)}function Hn(n,t,e="square",i=.15,s=0,r=0){if(!Qt.ctx||Qt.muted||L.sim)return;let a=Qt.ctx.currentTime+r,o=Qt.ctx.createOscillator(),l=Qt.ctx.createGain();o.type=e,o.frequency.setValueAtTime(n,a),s&&o.frequency.exponentialRampToValueAtTime(Math.max(30,n+s),a+t),l.gain.setValueAtTime(i,a),l.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l),l.connect(Qt.master),o.start(a),o.stop(a+t+.02)}function lr(n,t,e,i="lowpass",s=0,r=0){if(!Qt.ctx||Qt.muted||!Qt.noise||L.sim)return;let a=Qt.ctx.currentTime+r,o=Qt.ctx.createBufferSource(),l=Qt.ctx.createBiquadFilter(),c=Qt.ctx.createGain();o.buffer=Qt.noise,l.type=i,l.frequency.setValueAtTime(e,a),s&&l.frequency.exponentialRampToValueAtTime(s,a+n),c.gain.setValueAtTime(t,a),c.gain.exponentialRampToValueAtTime(.001,a+n),o.connect(l),l.connect(c),c.connect(Qt.master),o.start(a,Math.random()*.5),o.stop(a+n+.02)}var se={swing:()=>Ss("sw",60)&&lr(.14,.3,3e3,"bandpass",700),bow:()=>Ss("bw",60)&&(Hn(520,.08,"triangle",.12,-300),lr(.08,.15,4e3,"highpass")),hit:()=>Ss("hit",45)&&Hn(180+Math.random()*60,.07,"square",.07,-90),crit:()=>Ss("crit",60)&&Hn(880,.08,"square",.06,400),boom:()=>Ss("boom",70)&&lr(.35,.4,900,"lowpass",80),zap:()=>Ss("zap",80)&&(lr(.18,.3,6e3,"highpass"),Hn(1200,.15,"sawtooth",.05,-900)),pickup:()=>[660,880,1320].forEach((n,t)=>Hn(n,.09,"triangle",.12,0,t*.05)),heal:()=>[520,780].forEach((n,t)=>Hn(n,.12,"sine",.15,0,t*.07)),hurt:()=>Ss("hurt",120)&&(Hn(140,.2,"sawtooth",.18,-80),lr(.15,.2,1200)),dash:()=>lr(.18,.25,1800,"bandpass",400),die:()=>Ss("die",40)&&Hn(300,.12,"triangle",.08,-200),roar:()=>{Hn(90,1.1,"sawtooth",.25,-40),lr(1,.25,500,"lowpass",120)},wave:()=>[392,523,659,784].forEach((n,t)=>Hn(n,.16,"square",.08,0,t*.09)),win:()=>[523,659,784,1046,784,1046].forEach((n,t)=>Hn(n,.22,"triangle",.14,0,t*.14)),lose:()=>[392,330,262,196].forEach((n,t)=>Hn(n,.3,"triangle",.14,0,t*.2)),shield:()=>Hn(1e3,.2,"sine",.12,-500),click:()=>Hn(700,.05,"triangle",.1)},Dn={sword:{name:"Greatsword",desc:"Wide cleaving arcs with heavy knockback.",cd:.72,dmg:24,range:3.3,arc:2.5,aim:5.2,kb:7,anim:.3},bow:{name:"Hunter Bow",desc:"Long-range arrows that pierce.",cd:.5,dmg:15,aim:17,kb:2.5,speed:30,anim:.25},hammer:{name:"War Hammer",desc:"Slow ground slams that stun everything nearby.",cd:1.15,dmg:40,range:3.4,aim:4.8,kb:10,anim:.42},daggers:{name:"Twin Daggers",desc:"Lightning-fast stabs with high critical chance.",cd:.21,dmg:8,range:2.5,arc:1.5,aim:3.6,kb:1.2,crit:.25,anim:.16},staff:{name:"Ember Staff",desc:"Fire bolts that explode on impact.",cd:.85,dmg:20,aoe:2.3,aim:15,kb:4,speed:17,anim:.3},spear:{name:"Storm Spear",desc:"Long thrusts that pierce a whole line.",cd:.5,dmg:27,range:5.4,width:1.1,aim:5.6,kb:5,anim:.24}},AM=Object.keys(Dn),Mh=8,mm=5,oi={multi:{name:"Multi-Slash",color:"#ffd166",desc:n=>`Every attack strikes ${n} extra time${n>1?"s":""}.`},dragon:{name:"Dragon Pet",color:"#c86bff",desc:n=>`A baby dragon spits ${n>=5?3:n>=3?2:1} fireball${n>=3?"s":""} every ${(1.8-.2*n).toFixed(1)}s.`},orbs:{name:"Fire Orbs",color:"#ff7a33",desc:n=>`${n+1} fireballs circle you, burning whatever they touch.`},lightning:{name:"Thunder Call",color:"#7fd3ff",desc:n=>`Every ${(3.4-.4*n).toFixed(1)}s lightning strikes ${n} enem${n>1?"ies":"y"}.`},frost:{name:"Frost Aura",color:"#a8ecff",desc:n=>`Enemies within ${(2.4+.45*n).toFixed(1)}m are slowed ${30+5*n}% and take ${8*n} damage/s.`},swift:{name:"Swiftness",color:"#7ce0a3",desc:n=>`+${8*n}% move speed and +${10*n}% attack speed.`},might:{name:"Might",color:"#ff5d5d",desc:n=>`+${15*n}% damage on everything.`},vital:{name:"Vitality",color:"#ff8fb1",desc:n=>`+${20*n} max health.`},vamp:{name:"Bloodthirst",color:"#d6334a",desc:n=>`Heal ${n} health on every kill.`},magnet:{name:"Magnet",color:"#9aa7ff",desc:n=>`Collect drops from ${(2+1.5*n).toFixed(1)}m away.`},shield:{name:"Guardian Ward",color:"#5ee0e0",desc:n=>`A barrier blocks one hit, recharging every ${(12-1.5*n).toFixed(1)}s.`}},Of=Object.keys(oi),RM={multi:'<path d="M4 20L14 4M9 21L19 7M3 12L9 3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',dragon:'<path d="M2 15c5 0 8-3 9-9 1 4 3 6 6 6l5-3-1 5-4 3c-4 3-10 3-15-2z" fill="currentColor"/><circle cx="17" cy="11" r="1" fill="#000"/>',orbs:'<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 3"/><circle cx="12" cy="4" r="2.4" fill="currentColor"/><circle cx="19" cy="16" r="2.4" fill="currentColor"/><circle cx="5" cy="16" r="2.4" fill="currentColor"/>',lightning:'<path d="M13 2L4 14h6l-2 8 10-13h-6z" fill="currentColor"/>',frost:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',swift:'<path d="M4 5l7 7-7 7M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',might:'<path d="M12 3l3 6 6 1-4.5 4 1 6.5L12 17l-5.5 3.5 1-6.5L3 10l6-1z" fill="currentColor"/>',vital:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="currentColor"/>',vamp:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" fill="currentColor"/>',magnet:'<path d="M5 3h4v9a3 3 0 0 0 6 0V3h4v9a7 7 0 0 1-14 0z" fill="currentColor"/>',shield:'<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="currentColor"/>',temper:'<path d="M3 9h13l3-3 2 2-3 3v2H3zM8 13h6v3h3v4H5v-4h3z" fill="currentColor"/>',feast:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="currentColor"/><path d="M12 8v7M8.5 11.5h7" stroke="#000" stroke-width="2"/>',sword:'<path d="M20 2h2v2L9 17l-2-2zM5 13l6 6-1.5 1.5-1.5-1.5-3 3-2-2 3-3-1.5-1.5z" fill="currentColor"/>',bow:'<path d="M5 3c9 2 14 7 16 16" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M5 3l16 16M3 21l12-12M12 8l3 1 1 3" fill="none" stroke="currentColor" stroke-width="1.5"/>',hammer:'<path d="M10 3h9v7h-9zM13 10h3v11h-3z" fill="currentColor"/>',daggers:'<path d="M4 3l9 9-2 2-9-9zM20 3l-9 9 2 2 9-9z" fill="currentColor"/><path d="M8 15l-4 4M16 15l4 4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',staff:'<path d="M6 21L16 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="18" cy="6" r="4" fill="currentColor"/>',spear:'<path d="M3 21L16 8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M21 3l-2 8-6-6z" fill="currentColor"/>'},ur=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${RM[n]||""}</svg>`,ca={slime:{name:"Slime",hp:20,spd:3,dmg:7,r:.5,h:1.1,mass:.8},goblin:{name:"Goblin",hp:32,spd:3.7,dmg:9,r:.5,h:1.7,mass:1},bat:{name:"Bat",hp:14,spd:5,dmg:6,r:.42,h:1.8,mass:.6},archer:{name:"Skeleton Archer",hp:28,spd:2.9,dmg:8,r:.5,h:1.9,mass:1},brute:{name:"Orc Brute",hp:140,spd:2.35,dmg:17,r:.95,h:2.9,mass:3},ogre:{name:"The Ogre Chieftain",hp:1800,spd:2.7,dmg:22,r:1.7,h:4.6,mass:18,boss:!0},golem:{name:"The Golem King",hp:5400,spd:2.15,dmg:26,r:2.3,h:6.2,mass:40,boss:!0}},wi=[{mix:{slime:10},sub:"Slimes ooze out of the woods"},{mix:{slime:8,goblin:8},sub:"Goblins smell your lantern"},{mix:{slime:6,goblin:10,bat:6},sub:"Bats darken the sky"},{mix:{goblin:12,bat:8,archer:5},sub:"Skeleton archers take aim"},{mix:{slime:10,goblin:10,archer:6},boss:"ogre",sub:"The Ogre Chieftain approaches"},{mix:{goblin:14,bat:10,archer:6,brute:3},sub:"Orc brutes join the raid"},{mix:{goblin:14,bat:12,archer:8,brute:5},sub:"The horde grows bolder"},{mix:{slime:14,goblin:14,archer:10,brute:7},sub:"No end in sight"},{mix:{goblin:18,bat:14,archer:10,brute:10},sub:"The ground trembles"},{mix:{goblin:14,bat:10,archer:8,brute:6},boss:"golem",sub:"The Golem King awakens"}],L={run:0,phase:"title",paused:!1,wave:0,time:0,kills:0,dmgDealt:0,god:!1,bot:!1,get sim(){return qe.sim},set sim(n){qe.sim=n},hitStop:0,shake:0,phaseT:0,queue:[],spawnT:0,bossSpawned:!1,boss:null,waveWeaponDrop:!1,boonChoices:[],startWeapon:"sword",checkpoint:null,best:null,titleT:0,errors:0},A={x:0,z:8,vx:0,vz:0,face:0,hp:100,maxHp:100,inv:0,dashT:0,dashCd:0,dx:0,dz:0,atkT:0,animT:9,animDur:.3,animDir:0,animAlt:!1,weapon:{type:"sword",lvl:1},skills:{},shieldT:0,shieldReady:!1,walkPh:0,moveAmt:0,orbA:0,lightT:2,frostT:0,dragonT:1},ke=[],ts=[],Ei=[],es=[],Es=[],li=[],Ts=[],Ie=n=>A.skills[n]||0,Lo=()=>1+.15*Ie("might"),Gn=(n,t)=>Es.push({t:n,fn:t}),Ln=Qp();function dr(){Ln.wpn.forEach(e=>e.parent&&e.parent.remove(e)),Ln.wpn=[];let{type:n,lvl:t}=A.weapon;if(n==="bow"){let e=oa("bow",t);Ln.handL.add(e),Ln.wpn.push(e)}else if(n==="daggers"){let e=oa("daggers",t),i=oa("daggers",t);Ln.handR.add(e),Ln.handL.add(i),Ln.wpn.push(e,i)}else{let e=oa(n,t);Ln.handR.add(e),Ln.wpn.push(e)}}var hr=[];function Bf(){let n=Ie("orbs")?Ie("orbs")+1:0;for(;hr.length<n;){let t=im();t.position.set(A.x,1,A.z),Ln.orbs.add(t),hr.push(t)}for(;hr.length>n;){let t=hr.pop();Ln.orbs.remove(t),yi(t)}}Ln.orbs=new fe;Lt.add(Ln.orbs);var la=An(Me.FROST,7324912,.5);la.visible=!1;Lt.add(la);var cr=An(Me.WARD,6282472,.6);cr.visible=!1;Lt.add(cr);var me=tm(),CM=(n,t,e)=>{n.wl.rotation.z=-t,n.wr.rotation.z=t,n.wl.userData.o.rotation.z=-e,n.wr.userData.o.rotation.z=e},gm=Ot("labels"),Bo=[];for(let n=0;n<60;n++){let t=document.createElement("div");t.className="num",t.style.display="none",gm.appendChild(t),Bo.push({el:t,life:0,x:0,y:0,z:0})}var Ef=0;function zf(n,t,e,i,s,r,a=null){if(L.sim)return;if(a&&a.num&&a.num.owner===a&&a.num.life>.3){let l=a.num;l.sum+=i,l.el.textContent=l.sum,s&&(l.el.className="num crit"),l.life=.6,l.x=n,l.z=e,l.y=Math.min(l.y,t+.7);return}let o=Bo[Ef];Ef=(Ef+1)%Bo.length,o.el.textContent=i,o.el.className="num"+(s?" crit":"")+(r?" "+r:""),o.el.style.display="block",o.life=.75,o.x=n,o.y=t,o.z=e,o.sum=i,o.owner=a,a&&(a.num=o)}var gh=new F;function am(n,t,e){return gh.set(n,t,e).project(Xe),[(gh.x+1)/2*window.innerWidth,(1-gh.y)/2*window.innerHeight,gh.z<1]}function PM(n){for(let t of Bo){if(t.life<=0)continue;if(t.life-=n,t.y+=n*1.6,t.life<=0){t.el.style.display="none";continue}let[e,i,s]=am(t.x,t.y,t.z);t.el.style.transform=`translate(${e|0}px,${i|0}px) translate(-50%,-50%) scale(${.8+Math.min(1,(.75-t.life)*8)*.3})`,t.el.style.opacity=s?Math.min(1,t.life*3):0}for(let t of es){if(!t.label)continue;let[e,i,s]=am(t.x,2.3,t.z);t.label.style.transform=`translate(${e|0}px,${i|0}px) translate(-50%,-100%)`,t.label.style.opacity=s?1:0}}function Tf(n,t,e,i,s,r=16726832){let a=Gp(n,t,e,r);Lt.add(a),Ts.push({g:a,t:0,dur:i,onDone:s})}function IM(n,t,e,i,s,r,a=16726832){let o=Vp(n,t,e,i,s,a);Lt.add(o),Ts.push({g:o,t:0,dur:r,onDone:null})}function xm(n,t,e,i={}){let s=ca[n],r=Math.max(1,L.wave),a={type:n,def:s,g:new fe,mat:Jp(),parts:{},pose:{},x:t,z:e,kx:0,kz:0,ph:Math.random()*10,seed:Math.random()*100,flash:0,slow:0,stun:0,orbCd:0,frostCd:0,atkCd:ge(1,2.5),dying:0,boss:!!s.boss,elite:!!i.elite,mass:s.mass,face:Vn(A.x-t,A.z-e),state:"chase",st:0,cd:2.5,enraged:!1,spawnT:.35},o=s.boss?1:1+.045*(r-1),l=s.hp*(s.boss?1:1+.27*(r-1)),c=s.dmg*(1+.1*(r-1));a.elite&&(o*=1.5,l*=4.2,c*=1.4,a.mass*=2.5),a.scale=o,a.hp=a.maxHp=Math.round(l),a.dmg=Math.round(c),a.r=s.r*o,a.h=s.h*o,a.spd=s.spd*(a.elite?.92:1)*ge(.92,1.08),Kp[n](a,SM(0,5));let h=1+ge(-.1,.1);if(a.mat.userData.u.uTint.value.setRGB(h*ge(.94,1.06),h,h*ge(.92,1.06)),a.elite){a.mat.userData.u.uGlowC.value.setRGB(.62,.32,.04);let u=An(Me.RUNE,16756781,.7);u.userData.u.uA.value.x=16,u.position.y=.08,u.scale.setScalar(s.r*1.9),a.g.add(u),a.eliteRing=u}return a.g.scale.setScalar(o*.01),a.g.position.set(t,0,e),a.g.rotation.y=a.face,Lt.add(a.g),a.boss&&(L.boss=a,a.cd=2.2),ke.push(a),a}function kf(n){n.mat&&(Lt.remove(n.g),yi(n.g),jp(n.mat),n.mat=null)}function bh(n=11,t=18){for(let i=0;i<25;i++){let s=Math.random()*Qi,r=ge(n,t),a=A.x+Math.sin(s)*r,o=A.z+Math.cos(s)*r,l=Math.hypot(a,o);if(l>Kn-1.5&&(a*=(Kn-1.5)/l,o*=(Kn-1.5)/l),!(Math.hypot(a-A.x,o-A.z)<Math.min(8,n-.5))&&!Tn.some(c=>Math.hypot(a-c.x,o-c.z)<c.r+1.2))return[a,o]}let e=Vn(-A.x,-A.z)+ge(-.6,.6);return[Math.sin(e)*(Kn-3),Math.cos(e)*(Kn-3)]}function Hf(n){Lt.remove(n.fx),yi(n.fx)}function Lf(n,t,e,i={}){let s=ca[n].r*(i.elite?1.5:1)*1.4,r=An(Me.PORTAL,i.elite?16756781:ca[n].boss?16730714:10767615,1);r.position.set(t,.08,e),r.scale.setScalar(s*1.35),Lt.add(r);let a=ca[n].boss?1.4:.75;li.push({type:n,x:t,z:e,opts:i,t:a,dur:a,fx:r,r:s})}function _m(){let n=A.weapon,t=Dn[n.type];return{W:t,dmg:t.dmg*(1+.22*(n.lvl-1))*Lo(),cd:t.cd*(1-.04*(n.lvl-1))/(1+.1*Ie("swift")),lvl:n.lvl}}function Th(){return ke.filter(n=>!n.dying)}function da(n,t,e,i){let s=null,r=e*e;for(let a of ke){if(a.dying||i&&i.has(a))continue;let o=(a.x-n)**2+(a.z-t)**2-a.r*a.r;o<r&&(r=o,s=a)}return s}function As(n,t,e,i,s,r={}){if(n.dying||n.hp<=0)return;let a=Math.random()<(r.crit??.08),o=Math.max(1,Math.round(t*(a?2:1)*ge(.9,1.1)));n.hp-=o,L.dmgDealt+=o,n.flash=.1;let l=Math.hypot(i,s)||1;if(n.kx+=i/l*e/n.mass,n.kz+=s/l*e/n.mass,r.stun&&(n.stun=Math.max(n.stun,r.stun*(n.boss?.12:1))),zf(n.x,n.h+.2,n.z,o,a,r.col,n),a?se.crit():se.hit(),!L.sim&&r.crit!==0){let c=n.x-i/l*n.r*.6,h=n.z-s/l*n.r*.6;Rn(c,n.h*.5,h,r.pcol||[16777215,16771496],3,4,.1,.35,3),Te("spark",c,n.h*.5,h,r.pcol||16769184,a?9:4,a?9:6,.1,.28,2.5,8),Co(c,n.h*.55,h,a?16761418:16773328,a?2.6:1.5,.12)}n.hp<=0&&$M(n)}function om(n,t,e,i,s,r,a,o){let l=0;for(let c of ke){if(c.dying)continue;let h=c.x-n,u=c.z-t,f=Math.hypot(h,u);f>i+c.r||f>.6+c.r&&wM(Vn(h,u),e)>s/2+Math.atan2(c.r,f)||(As(c,r,a,h||Math.sin(e),u||Math.cos(e),o),l++)}return l}function vm(n,t,e,i,s,r){for(let a of ke){if(a.dying)continue;let o=a.x-n,l=a.z-t;Math.hypot(o,l)<=e+a.r&&As(a,i,s,o||.01,l,r)}}function LM(n){let{W:t,dmg:e,lvl:i}=_m(),s=Vn(n.x-A.x,n.z-A.z);A.animT=0,A.animDur=t.anim,A.animDir=s,A.face=s,A.animAlt=!A.animAlt;let r=Ie("multi"),a=wf[mh(i)];switch(A.weapon.type){case"sword":{let o=[0,Math.PI,.8,-.8,Math.PI/2,-Math.PI/2],l=t.range*(1+.04*(i-1));for(let c=0;c<=r;c++){let h=s+o[c%o.length];Gn(c*.1,()=>{om(A.x,A.z,h,l,t.arc,e*(c?.8:1),t.kb,{}),bf(A.x,A.z,h,l,t.arc+.5,c?16760909:a,1.05+c*.12,c%2?1:-1,c%2?.12:-.08),c&&se.swing()})}se.swing();break}case"bow":{let o=1+r;for(let l=0;l<o;l++)DM(s+(l-(o-1)/2)*.13,e,1+Math.floor(i/3),a);se.bow();break}case"hammer":{Gn(.17,()=>{for(let o=0;o<=r;o++)Gn(o*.17,()=>{let l=1.5+o*1.6,c=A.x+Math.sin(s)*l,h=A.z+Math.cos(s)*l,u=t.range*(1+.05*(i-1))*(1+o*.12);vm(c,h,u,e*(o?.75:1),t.kb,{stun:.7}),ra(c,h,u,o?16760909:i<3?16769712:a),Rn(c,.2,h,[13218954,10848860,9075292],14,7,.22,.6,5),L.shake=Math.max(L.shake,.28),se.boom()})}),se.swing();break}case"daggers":{let o=new Set([n]),l=c=>{om(A.x,A.z,c,t.range,t.arc,e,t.kb,{crit:t.crit}),bf(A.x,A.z,c,t.range,t.arc+.35,a,1.1,A.animAlt?1:-1,A.animAlt?.4:-.4)};l(s);for(let c=1;c<=r;c++){let h=da(A.x,A.z,t.aim+1,o);h&&o.add(h);let u=h?Vn(h.x-A.x,h.z-A.z):s+ge(-1,1);Gn(c*.06,()=>l(u))}se.swing();break}case"staff":{let o=new Set;for(let l=0;l<=r;l++){let c=l===0?n:da(A.x,A.z,t.aim,o);c&&o.add(c);let h=c?Vn(c.x-A.x,c.z-A.z):s+(l%2?1:-1)*.3*Math.ceil(l/2);Gn(l*.08,()=>NM(h,e,t.aoe*(1+.05*(i-1))))}se.bow();break}case"spear":{let o=t.range*(1+.04*(i-1));for(let l=0;l<=r;l++){let c=s+(l?(l%2?1:-1)*.32*Math.ceil(l/2):0);Gn(l*.08,()=>{let h=Math.sin(c),u=Math.cos(c);for(let f of ke){if(f.dying)continue;let p=f.x-A.x,d=f.z-A.z,v=p*h+d*u,m=Math.abs(p*u-d*h);v>-.3&&v<o+f.r&&m<t.width/2+f.r&&As(f,e*(l?.8:1),t.kb,h,u,{})}zp(A.x,A.z,c,o,l||i>=6?16760909:8376319),Te("spark",A.x+h*o,1,A.z+u*o,10475775,7,4,.12,.3,1,2)})}se.swing();break}}}function ko(n,t,e,i,s,r,a){let o={kind:n,x:t,y:e,z:i,vx:Math.sin(s)*r,vz:Math.cos(s)*r,life:a.life??1,r:a.r??.35,dmg:a.dmg,pierce:a.pierce??0,aoe:a.aoe||0,hit:new Set,mesh:null,kb:a.kb??3,col:a.col},l=em(n,a.col);l.position.set(t,e,i),l.rotation.y=s;let c={arrow:1.7,earrow:1.5,bolt:1.8,fire:1.3}[n];if(c){let h=An(Me.STREAK,n==="earrow"?16726832:n==="arrow"?a.col===wf[0]?16768160:a.col:16742946,.85);h.scale.set(n==="arrow"||n==="earrow"?.26:.75,1,c),h.position.z=-c+.35,l.add(h)}return o.mesh=l,Lt.add(l),o}function DM(n,t,e,i){let s=Dn.bow;ts.push(ko("arrow",A.x+Math.sin(n)*.6,1.25,A.z+Math.cos(n)*.6,n,s.speed,{dmg:t,pierce:e,life:.75,r:.35,kb:s.kb,col:i}))}function NM(n,t,e){ts.push(ko("bolt",A.x+Math.sin(n)*.8,1.3,A.z+Math.cos(n)*.8,n,Dn.staff.speed,{dmg:t,aoe:e,life:1,r:.4,kb:Dn.staff.kb}))}function UM(n,t,e,i,s){vm(n,t,e,i,s,{pcol:[16747069,16765286]}),kp(n,t,e),Rn(n,.6,t,[3813936,5917248,16756810],9,6,.18,.6,5),se.boom()}function zo(n,t){let e=n[t];e.mesh&&(Lt.remove(e.mesh),yi(e.mesh)),n.splice(t,1)}function FM(n){for(let t=ts.length-1;t>=0;t--){let e=ts[t];e.x+=e.vx*n,e.z+=e.vz*n,e.life-=n,e.mesh&&(e.mesh.position.set(e.x,e.y,e.z),e.kind!=="arrow"&&(e.mesh.children[0].rotation.z+=n*12)),!L.sim&&(e.kind==="bolt"||e.kind==="fire")&&Math.random()<n*55&&(Te("fire",e.x,e.y,e.z,16742946,1,.4,.42,.34,.5,-1),Math.random()<.4&&Te("spark",e.x,e.y,e.z,16756800,1,1.2,.09,.5,.8,3));let i=e.life<=0||Math.hypot(e.x,e.z)>Kn+4;if(!i&&Tn.some(s=>s.r>1.2&&Math.hypot(e.x-s.x,e.z-s.z)<s.r-.3)&&(i=!0),!i){for(let s of ke)if(!(s.dying||e.hit.has(s))&&Math.hypot(s.x-e.x,s.z-e.z)<s.r+e.r){if(e.aoe){i=!0;break}if(e.hit.add(s),As(s,e.dmg,e.kb,e.vx,e.vz,{}),e.hit.size>e.pierce){i=!0;break}}}i&&(e.aoe&&UM(e.x,e.z,e.aoe,e.dmg,e.kb),zo(ts,t))}}function OM(n){for(let t=Ei.length-1;t>=0;t--){let e=Ei[t];e.x+=e.vx*n,e.z+=e.vz*n,e.life-=n,e.mesh&&(e.mesh.position.set(e.x,e.y,e.z),e.kind==="rock"&&(e.mesh.children[0].rotation.x+=n*6,!L.sim&&Math.random()<n*22&&Te("smoke",e.x,e.y,e.z,9075312,1,.3,.6,.6,.3)));let i=e.life<=0||Math.hypot(e.x,e.z)>Kn+4;!i&&Math.hypot(A.x-e.x,A.z-e.z)<e.r+.45&&(Ho(e.dmg,e.x,e.z),i=!0),i&&(e.kind==="rock"&&(Rn(e.x,e.y,e.z,[8159894,5922934],8,4,.2,.5,3),Te("smoke",e.x,e.y,e.z,10129544,3,1.2,.8,.6,.6)),zo(Ei,t))}}var Si=new Set,Qe={active:!1,id:null,ox:0,oy:0,dx:0,dy:0};function Ho(n,t,e){if(A.inv>0||A.dashT>0||L.phase==="over"||L.phase==="won")return;if(A.shieldReady){A.shieldReady=!1,A.shieldT=12-1.5*Ie("shield"),A.inv=.5,Fi(A.x,A.z,2.6,7336176,.45,1),Ms(A.x,1.5,A.z,7336176,60,.3),Rn(A.x,1.2,A.z,[7336176,16777215],14,5,.15,.4,3),se.shield(),ua("Ward blocked a hit","shield");return}if(L.god){A.inv=.4;return}A.hp-=n,A.inv=.65;let i=A.x-t,s=A.z-e,r=Math.hypot(i,s)||1;A.vx+=i/r*9,A.vz+=s/r*9,L.shake=Math.max(L.shake,.35),zf(A.x,2.3,A.z,n,!1,"hurt"),Rn(A.x,1.2,A.z,[16726832,12071466],10,5,.15,.5,3),se.hurt();let a=Ot("vignette");a.classList.remove("on"),a.offsetWidth,a.classList.add("on"),A.hp<=0&&(A.hp=0,rb())}function fr(n,t=!0){let e=A.hp;A.hp=Math.min(A.maxHp,A.hp+n),t&&A.hp>e&&zf(A.x,2.4,A.z,"+"+Math.round(A.hp-e),!1,"heal")}function ym(){let n=0,t=0;(Si.has("KeyW")||Si.has("ArrowUp"))&&(t-=1),(Si.has("KeyS")||Si.has("ArrowDown"))&&(t+=1),(Si.has("KeyA")||Si.has("ArrowLeft"))&&(n-=1),(Si.has("KeyD")||Si.has("ArrowRight"))&&(n+=1),Qe.active&&(n+=Qe.dx,t+=Qe.dy),L.bot&&([n,t]=BM());let e=Math.hypot(n,t);return e>1?[n/e,t/e]:[n,t]}function BM(){let n=0,t=0;for(let o of ke){if(o.dying)continue;let l=A.x-o.x,c=A.z-o.z,h=l*l+c*c+.1;h<64&&(n+=l/h,t+=c/h)}let e=Math.hypot(A.x,A.z);n+=-A.x/Math.max(e,1)*(e/Kn)*.6,t+=-A.z/Math.max(e,1)*(e/Kn)*.6;let i=da(A.x,A.z,60);if(i){let o=0;for(let f of ke)!f.dying&&Math.hypot(f.x-A.x,f.z-A.z)<3.5&&o++;let l=i.x-A.x,c=i.z-A.z,h=Math.hypot(l,c)||1,u=Dn[A.weapon.type].aim*.7;if(o<4&&h>u){let f=Df(A.x,A.z,i.x,i.z,.5)?[l/h,c/h]:WM(i.x,i.z)||[l/h,c/h];n=n*.3+f[0],t=t*.3+f[1]}}let s=es.find(o=>o.kind!=="weapon"||Math.random()<.002);if(s){let o=s.x-A.x,l=s.z-A.z,c=Math.hypot(o,l)||1;n+=o/c*.25,t+=l/c*.25}let r=L.time;n+=Math.cos(r*.7)*.1,t+=Math.sin(r*.7)*.1;let a=Math.hypot(n,t)||1;return[n/a,t/a]}function Gf(){if(A.dashCd>0||A.dashT>0||!Rs())return;let[n,t]=ym();!n&&!t&&(n=Math.sin(A.face),t=Math.cos(A.face));let e=Math.hypot(n,t);A.dx=n/e,A.dz=t/e,A.dashT=.2,A.dashCd=1.1,se.dash(),Te("smoke",A.x,.3,A.z,14207136,7,2.2,.9,.55,.6,0,.3),Fi(A.x,A.z,1.5,13625599,.3)}var Rs=()=>L.phase==="intro"||L.phase==="fight"||L.phase==="cleared";function Go(n,t){for(let s of Tn){let r=n.x-s.x,a=n.z-s.z,o=Math.hypot(r,a),l=s.r+t;if(o<l){if(o<1e-4){n.x+=l;continue}n.x=s.x+r/o*l,n.z=s.z+a/o*l}}let e=Math.hypot(n.x,n.z),i=Kn-t;e>i&&(n.x*=i/e,n.z*=i/e)}function zM(n){let[t,e]=ym(),i=6.4*(1+.08*Ie("swift"));if(A.dashT>0)A.dashT-=n,A.vx=A.dx*21,A.vz=A.dz*21,L.sim||(Te("smoke",A.x,.3,A.z,14207136,1,.6,.8,.45,.5),Te("spark",A.x,.5+Math.random(),A.z,16762976,1,.5,.16,.4,.2));else{let a=1-Math.exp(-14*n);A.vx=ue(A.vx,t*i,a),A.vz=ue(A.vz,e*i,a)}A.x+=A.vx*n,A.z+=A.vz*n,Go(A,.45),A.moveAmt=Math.min(1,Math.hypot(A.vx,A.vz)/i),A.inv=Math.max(0,A.inv-n),A.dashCd=Math.max(0,A.dashCd-n),A.animT+=n,A.animT<A.animDur+.08?A.face=Oo(A.face,A.animDir,1-Math.exp(-30*n)):Math.hypot(t,e)>.1&&(A.face=Oo(A.face,Vn(t,e),1-Math.exp(-14*n)));let{W:s,cd:r}=_m();if(A.atkT-=n,A.atkT<=0&&L.phase!=="cleared"){let a=da(A.x,A.z,s.aim);a&&(LM(a),A.atkT=r)}Ie("shield")&&!A.shieldReady&&(A.shieldT-=n,A.shieldT<=0&&(A.shieldReady=!0,se.shield()))}function Af(n){let t=Ln,e=A.moveAmt,i=A.dashT>0,s=L.titleT,r=1-Math.exp(-22*n),a=1-Math.exp(-9*n);t.root.position.set(A.x,0,A.z),t.root.rotation.y=A.face;let o=A.walkPh;A.walkPh+=n*(4+9*e)*(e>.05||!i?1:.3);let l=Math.sin(A.walkPh),c=Math.cos(A.walkPh),h=Math.sin(s*2.1)*(1-e);e>.6&&!i&&!L.sim&&Math.floor(o/Math.PI)!==Math.floor(A.walkPh/Math.PI)&&Te("smoke",A.x,.12,A.z,13153418,2,.5,.42,.45,.35),t.legL.rotation.x=ue(t.legL.rotation.x,i?.9:l*.85*e,r),t.legR.rotation.x=ue(t.legR.rotation.x,i?-.7:-l*.85*e,r),t.legL.userData.kn.rotation.x=ue(t.legL.userData.kn.rotation.x,i?.9:Math.max(0,-c)*1.15*e+.05,r),t.legR.userData.kn.rotation.x=ue(t.legR.userData.kn.rotation.x,i?.4:Math.max(0,c)*1.15*e+.05,r),t.body.position.y=Math.abs(c)*.09*e+h*.014-(i?.16:0);let u=i?.55:e*.13,f=-l*.1*e;t.body.rotation.z=ue(t.body.rotation.z,l*.035*e,r),t.cape.forEach((g,w)=>{let I=i?1.05-w*.28:.1+e*(.5-w*.12);g.rotation.x=ue(g.rotation.x,(w?I*.35:I)+Math.sin(s*(3+e*5)-w*.9)*(.035+e*.07),a)}),t.lan.rotation.x=ue(t.lan.rotation.x,-l*.35*e-u,a),t.lan.rotation.z=Math.sin(s*2.4)*.06,uh(t.lg,.35+Pe.uNight.value*.6);let p=[-l*.75*e+h*.02,0,-.1,-.25-.55*e],d=[l*.75*e-h*.02,0,.1,-.25-.55*e],v=A.weapon.type,m=Eh(A.animT/A.animDur,0,1),x=A.animT<A.animDur,b=Fo(m),y=Math.sin(m*Math.PI);if(v==="sword"&&(d=[-.35+l*.25*e,.1,.18,-.55]),v==="bow"&&(p=[-.75,.2,-.1,-.35]),v==="hammer"&&(d=[-.3+l*.18*e,0,.12,-.55]),v==="staff"&&(d=[-.65+l*.12*e,0,.18,-.4+1]),v==="spear"&&(d=[-.8+l*.1*e,.1,.12,-.35]),v==="daggers"&&(p=[-.4-l*.35*e,.15,-.15,-.9],d=[-.4+l*.35*e,-.15,.15,-.9]),x)switch(v){case"sword":d=[-1.5,ue(1.6,-1.8,b),0,0],p=[-.5,.4,-.5,-.8],f=ue(.7,-.75,b),u+=.12;break;case"bow":p=[-1.57,.05,0,0],d=[-1.45,-.15-.35*(1-m),.1,-1.7*(1-m)],f=.35;break;case"hammer":{let g=m<.4?Fo(m/.4):1-((m-.4)/.6)**.6;d=[ue(-.75,-3,g),0,0,-.35*g],p=[ue(-.75,-2.9,g),0,.45,-.5],u=m>.4?.42*(1-(m-.4)/.6):-.24*g,t.body.position.y+=(m<.4?g:0)*.12;break}case"daggers":{let g=[-.6-1.05*y,0,0,-.9*(1-y)];A.animAlt?(d=g,f=-.45*y):(p=g,f=.45*y),u+=.15;break}case"staff":d=[ue(-2.7,-1.35,b),0,0,ue(-.4,.5,b)],u+=.12*y,f=-.2;break;case"spear":d=[-1.57,0,0,0],p=[-1,-.3,0,-.8],f=ue(.35,-.35,y),u+=.1;break}let _=x?1-Math.exp(-60*n):1-Math.exp(-14*n);for(let[g,w]of[[t.armL,p],[t.armR,d]])g.rotation.set(ue(g.rotation.x,w[0],_),ue(g.rotation.y,w[1],_),ue(g.rotation.z,w[2],_)),g.userData.el.rotation.x=ue(g.userData.el.rotation.x,w[3],_);t.body.rotation.x=ue(t.body.rotation.x,u,_),t.body.rotation.y=ue(t.body.rotation.y,f,_),t.head.rotation.x=ue(t.head.rotation.x,i?-.3:-u*.5+h*.02,r),t.head.rotation.y=-t.body.rotation.y*.7+(L.phase==="title"?Math.sin(s*.6)*.25:0),t.armR.position.z=v==="spear"&&x?y*.75:0;let S=t.mat.userData.u,M=A.inv>0&&A.dashT<=0&&L.phase!=="title"&&L.phase!=="over";S.uFlash.value=M&&Math.floor(A.inv*16)%2?.75:0,S.uGlowC.value.setRGB(M?.5:0,0,0),t.root.rotation.x=ue(t.root.rotation.x,L.phase==="over"?-1.45:0,L.phase==="over"?1-Math.exp(-6*n):1),L.phase==="over"&&(t.root.position.y=.25)}function kM(n,t){let e=Ie("orbs");if(e){A.orbA+=n*2.7;let a=hr.length,o=2.3+.12*e,l=12*(1+.25*(e-1))*Lo();for(let c=0;c<a;c++){let h=A.orbA+c/a*Qi,u=A.x+Math.sin(h)*o,f=A.z+Math.cos(h)*o;hr[c].position.set(u,1+Math.sin(t*3+c)*.12,f);for(let p of ke)p.dying||p.orbCd>0||Math.hypot(p.x-u,p.z-f)<p.r+.45&&(p.orbCd=.45,As(p,l,3,p.x-A.x,p.z-A.z,{col:"fire",pcol:[16742954,16765286]}))}}let i=Ie("dragon");if(me.g.visible=i>0&&!L.sim,e&&!L.sim)for(let a of hr)a.children[0].rotation.z+=n*9,Math.random()<n*24&&Te("fire",a.position.x,a.position.y,a.position.z,16742946,1,.3,.42,.34,.7,-1);if(i){let a=A.x-1.5+Math.sin(t*.8)*.25,o=A.z-.9,l=1-Math.exp(-4*n);me.x=ue(me.x,a,l),me.z=ue(me.z,o,l),me.y=2.6+Math.sin(t*3)*.18;let c=da(me.x,me.z,14),h=c?Vn(c.x-me.x,c.z-me.z):A.face;me.face=Oo(me.face,h,1-Math.exp(-8*n)),me.g.position.set(me.x,me.y,me.z),me.g.rotation.y=me.face;let u=.9+.06*i;if(me.g.scale.setScalar(u),CM(me,Math.sin(t*13)*.65+.15,Math.sin(t*13-.9)*.6),me.tail.forEach((f,p)=>{f.rotation.y=Math.sin(t*3-p*.7)*.28,f.rotation.x=Math.sin(t*4-p*.6)*.14+.08}),me.head.rotation.x=Math.sin(t*3)*.08-Math.max(0,.3-(1.8-.2*i-A.dragonT))*1.2,me.body.rotation.x=-.12,A.dragonT-=n,A.dragonT<=0&&c){A.dragonT=1.8-.2*i;let f=i>=5?3:i>=3?2:1,p=new Set;for(let d=0;d<f;d++){let v=d===0?c:da(me.x,me.z,14,p)||c;p.add(v),Gn(d*.12,()=>{if(!Ie("dragon"))return;let m=Vn(v.x-me.x,v.z-me.z);ts.push(ko("fire",me.x+Math.sin(m)*.5,me.y,me.z+Math.cos(m)*.5,m,15,{dmg:(16+7*i)*Lo(),aoe:1.5+.12*i,life:1.1,r:.35,kb:3})),se.bow()})}}}let s=Ie("lightning");if(s&&(A.lightT-=n,A.lightT<=0)){let a=Th().filter(o=>Math.hypot(o.x-A.x,o.z-A.z)<14);a.length?(A.lightT=3.4-.4*s,yh(a).slice(0,s).forEach((o,l)=>Gn(l*.07,()=>{o.dying||(Bp(o.x,o.z,9427199),Fi(o.x,o.z,1.9,10478847,.35),Rn(o.x,.5,o.z,[10478847,16777215],10,6,.12,.35,5),As(o,(30+8*s)*Lo(),2,o.x-A.x,o.z-A.z,{stun:.35,col:"zap"}),se.zap())}))):A.lightT=.3}let r=Ie("frost");if(la.visible=r>0&&!L.sim,r){let a=2.4+.45*r;la.position.set(A.x,.08,A.z),la.scale.setScalar(a),la.userData.u.uA.value.x=a,A.frostT-=n;let o=A.frostT<=0;o&&(A.frostT=.5);for(let l of ke)l.dying||Math.hypot(l.x-A.x,l.z-A.z)<a+l.r&&(l.slow=Math.max(l.slow,(.3+.05*r)*(l.boss?.5:1)),o&&As(l,4*r*Lo(),0,0,0,{col:"ice",crit:0,pcol:[11070719,16777215]}));if(!L.sim&&Math.random()<.3){let l=Math.random()*Qi,c=Math.random()*a;Te("spark",A.x+Math.sin(l)*c,.2,A.z+Math.cos(l)*c,12578559,1,.3,.1,1,1.2,.4)}}cr.visible=Ie("shield")>0&&A.shieldReady&&!L.sim,cr.visible&&(cr.position.set(A.x,1.15,A.z),cr.rotation.y+=n*.4,cr.scale.setScalar(1.45+Math.sin(t*4)*.03))}var rn={N:64,off:32,dist:new Int32Array(4096),block:new Uint8Array(4096),queue:new Int32Array(4096),t:0};function HM(){let{N:n,off:t}=rn;for(let e=0;e<n;e++)for(let i=0;i<n;i++){let s=i-t+.5,r=e-t+.5,a=Math.hypot(s,r)>Kn-.4;if(!a){for(let o of Tn)if(Math.hypot(s-o.x,r-o.z)<o.r+.45){a=!0;break}}rn.block[e*n+i]=a?1:0}}var Sh=(n,t)=>{let e=Math.floor(n+rn.off),i=Math.floor(t+rn.off);return e<0||i<0||e>=rn.N||i>=rn.N?-1:i*rn.N+e},pa=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function GM(){let{N:n,dist:t,block:e,queue:i}=rn;t.fill(-1);let s=Sh(A.x,A.z);if(s<0)return;let r=0,a=0;for(t[s]=0,i[a++]=s;r<a;){let o=i[r++],l=o%n,c=o/n|0,h=t[o];for(let u=0;u<8;u++){let f=l+pa[u][0],p=c+pa[u][1];if(f<0||p<0||f>=n||p>=n)continue;let d=p*n+f;t[d]!==-1||e[d]||u>=4&&(e[c*n+f]||e[p*n+l])||(t[d]=h+1,i[a++]=d)}}}function VM(n,t){let e=Sh(n,t);if(e<0)return null;let{N:i,dist:s}=rn,r=e%i,a=e/i|0,o=s[e]>=0?s[e]:1e9,l=-1,c=-1;for(let p=0;p<8;p++){let d=r+pa[p][0],v=a+pa[p][1];if(d<0||v<0||d>=i||v>=i)continue;let m=s[v*i+d];m>=0&&m<o&&(o=m,l=d,c=v)}if(l<0)return null;let h=l-rn.off+.5-n,u=c-rn.off+.5-t,f=Math.hypot(h,u)||1;return[h/f,u/f]}function WM(n,t){let e=Sh(A.x,A.z),i=Sh(n,t);if(e<0||i<0||rn.dist[i]<0)return null;let{N:s,dist:r}=rn,a=e%s,o=e/s|0,l=-1,c=-1,h=-1;for(let d=0;d<8;d++){let v=a+pa[d][0],m=o+pa[d][1];if(v<0||m<0||v>=s||m>=s)continue;let x=r[m*s+v];if(x<0||x>r[i])continue;let b=-Math.hypot(v-rn.off+.5-n,m-rn.off+.5-t);(c<0||b>l)&&(l=b,c=v,h=m)}if(c<0)return null;let u=c-rn.off+.5-A.x,f=h-rn.off+.5-A.z,p=Math.hypot(u,f)||1;return[u/p,f/p]}function Df(n,t,e,i,s){let r=e-n,a=i-t,o=r*r+a*a||1;for(let l of Tn){let c=Eh(((l.x-n)*r+(l.z-t)*a)/o,0,1),h=n+r*c-l.x,u=t+a*c-l.z;if(h*h+u*u<(l.r+s)**2)return!1}return!0}function XM(n){if(n.dying||n.spawnT>0)return;Math.hypot(A.x-n.x,A.z-n.z)<n.r+.5&&Ho(n.dmg,n.x,n.z)}function Mm(n,t,e,i,s=0,r=!0){let a=Math.hypot(A.x-n.x,A.z-n.z),o=r?a/e:0,l=A.x+A.vx*o*.6,c=A.z+A.vz*o*.6,h=Vn(l-n.x,c-n.z)+s;Ei.push(ko(t,n.x+Math.sin(h)*n.r,t==="rock"?2.2:1.3,n.z+Math.cos(h)*n.r,h,e,{dmg:i,life:3,r:t==="rock"?.55:.3}))}function qM(n,t,e,i,s){let r=n.hp<n.maxHp*.5;r&&!n.enraged&&(n.enraged=!0,ma(n.def.name.replace("The ","")+" is enraged!","Attacks come faster",2),se.roar(),L.shake=.5);let a=r?.68:1,o=1;switch(n.st-=t,n.state){case"chase":if(n.cd-=t,n.cd<=0){if(n.type==="ogre")e<7||Math.random()<.4?(n.state="slam",n.st=.95,Tf(n.x,n.z,5,.95,()=>{n.dying||lm(n,5,1.25)})):(n.state="wind",n.st=.65,n.lockA=Vn(A.x-n.x,A.z-n.z),IM(n.x,n.z,n.lockA,13,n.r*1.6,.65));else{let l=["slam","volley","spikes","summon"].filter(h=>h!==n.last),c=e<6?"slam":fa(l);if(n.last=c,c==="slam")n.state="slam",n.st=1.1,Tf(n.x,n.z,6.5,1.1,()=>{n.dying||lm(n,6.5,1.3)});else if(c==="volley")n.state="cast",n.st=.8,Gn(.8,()=>{if(n.dying)return;let h=r?18:14,u=Math.random();for(let f=0;f<h;f++)Ei.push(ko("rock",n.x,2.2,n.z,(f+u)/h*Qi,8.5,{dmg:Math.round(n.dmg*.6),life:4,r:.55}));for(let f=0;f<3;f++)Gn(f*.25,()=>{n.dying||Mm(n,"rock",13,Math.round(n.dmg*.6))});L.shake=.3,se.boom()});else if(c==="spikes"){n.state="cast",n.st=1.2;for(let h=0;h<(r?4:3);h++)Gn(h*.42,()=>{if(n.dying)return;let u=A.x+A.vx*.3,f=A.z+A.vz*.3;Tf(u,f,2.2,.75,()=>{n.dying||(Hp(u,f,2.2),Math.hypot(A.x-u,A.z-f)<2.6&&Ho(Math.round(n.dmg*.8),u,f),se.boom())})})}else{n.state="cast",n.st=.9;for(let h=0;h<(r?6:4);h++){let u=h/4*Qi+Math.random(),f=n.x+Math.sin(u)*(n.r+2.5),p=n.z+Math.cos(u)*(n.r+2.5),d={x:f,z:p};Go(d,.6),Lf(fa(["goblin","slime","bat"]),d.x,d.z)}ma("","The Golem King calls for help",1.4,!0)}}n.cd=(n.type==="ogre"?3:2.9)*a}break;case"slam":case"cast":o=0,n.st<=0&&(n.state="chase");break;case"wind":o=0,n.face=n.lockA,n.st<=0&&(n.state="dash",n.st=.8,se.dash());break;case"dash":o=0,n.x+=Math.sin(n.lockA)*15*t,n.z+=Math.cos(n.lockA)*15*t,n.face=n.lockA,!L.sim&&Math.random()<.5&&(Te("smoke",n.x,.4,n.z,12626048,2,1.5,1.6,.7,.8,0,.8),Rn(n.x,.2,n.z,13218954,1,3,.25,.5,4)),n.st<=0&&(n.state="chase");break}return o}function lm(n,t,e){ra(n.x,n.z,t,n.type==="golem"?8382719:16760928),Rn(n.x,.3,n.z,[13218954,10848860,9080736],30,9,.3,.7,6),L.shake=Math.max(L.shake,.6),se.boom(),Math.hypot(A.x-n.x,A.z-n.z)<t+.4&&Ho(Math.round(n.dmg*e),n.x,n.z)}function YM(n,t){let e=ke.length;for(let i=0;i<e;i++){let s=ke[i];if(s.dying)continue;s.flash-=n,s.orbCd-=n,s.spawnT>0&&(s.spawnT-=n);let r=A.x-s.x,a=A.z-s.z,o=Math.hypot(r,a)||.001,l=r/o,c=a/o,h=l,u=c,f=1;if(o>2.5&&!Df(s.x,s.z,A.x,A.z,s.r*.8)){let v=VM(s.x,s.z);v&&(h=v[0],u=v[1])}if(s.stun>0)s.stun-=n,f=0;else if(s.boss)f=qM(s,n,o,l,c);else if(s.type==="archer")o<6?(h=-l,u=-c):o<10.5&&Df(s.x,s.z,A.x,A.z,.3)&&(h=-c*.5,u=l*.5,Math.sin(s.seed+t*.5)<0&&(h=-h,u=-u)),s.atkCd-=n,s.atkCd<=0&&o<13&&(s.atkCd=ge(2.1,2.9),s.aim=.35,Gn(.35,()=>{!s.dying&&s.stun<=0&&(Mm(s,"earrow",12,s.dmg),se.bow())})),s.aim>0&&(s.aim-=n,f=0);else if(s.type==="bat"){let v=Math.sin(t*3+s.seed)*.7,m=Math.cos(v),x=Math.sin(v),b=h,y=u;h=b*m-y*x,u=b*x+y*m}if(f){for(let m of Tn){let x=s.x-m.x,b=s.z-m.z,y=Math.hypot(x,b);if(y<m.r+s.r+1&&y>.001){let _=x/y,S=b/y;if(h*_+u*S<0){let M=-S,g=_;M*h+g*u<0&&(M=-M,g=-g),h+=M*.9,u+=g*.9}}}let v=Math.hypot(h,u)||1;h/=v,u/=v}let p=s.spd*(1-s.slow)*(s.enraged?1.2:1)*f*(s.spawnT>0?0:1);s.x+=(h*p+s.kx)*n,s.z+=(u*p+s.kz)*n;let d=Math.exp(-7*n);if(s.kx*=d,s.kz*=d,s.slow=0,f&&p>0?s.face=Oo(s.face,s.type==="archer"&&o<13?Vn(r,a):Vn(h,u),1-Math.exp(-10*n)):(s.type==="archer"||s.boss&&s.state!=="dash"&&s.state!=="wind")&&(s.face=Oo(s.face,Vn(r,a),1-Math.exp(-6*n))),s.ph+=n*(p*2.2+1),XM(s),s.spawnT<=0&&s.stun<=0&&s.state==="chase"){let v=s.type==="archer"?12:s.r+1.5;if(o<v||o<(s.bestD??1e9)-1)s.bestD=o,s.stuckT=0;else if((s.stuckT=(s.stuckT||0)+n)>5){Rn(s.x,.5,s.z,[11558143,8006911],8,3,.15,.4,3);let[m,x]=bh(s.boss?9:7,s.boss?12:10);s.x=m,s.z=x,s.kx=s.kz=0,s.stuckT=0,s.bestD=1e9,s.spawnT=.35}}}for(let i=0;i<e;i++){let s=ke[i];if(!s.dying)for(let r=i+1;r<e;r++){let a=ke[r];if(a.dying)continue;let o=a.x-s.x,l=a.z-s.z,c=s.r+a.r;if(Math.abs(o)>c||Math.abs(l)>c)continue;let h=Math.hypot(o,l);if(h<c&&h>1e-4){let u=c-h,f=s.mass+a.mass,p=o/h,d=l/h;s.x-=p*u*(a.mass/f),s.z-=d*u*(a.mass/f),a.x+=p*u*(s.mass/f),a.z+=d*u*(s.mass/f)}else h<=1e-4&&(a.x+=.05)}}for(let i of ke){if(i.dying)continue;let s=i.x-A.x,r=i.z-A.z,a=Math.hypot(s,r),o=i.r+.42;a<o&&a>1e-4&&(i.x=A.x+s/a*o,i.z=A.z+r/a*o),Go(i,i.r*.9),(!Number.isFinite(i.x)||!Number.isFinite(i.z))&&(i.x=0,i.z=-20,L.errors++)}}var xh=(n,t,e,i,s)=>{n.rotation.x=ue(n.rotation.x,t,s),n.rotation.y=ue(n.rotation.y,e,s),n.rotation.z=ue(n.rotation.z,i,s)};function Nf(n,t){for(let e=ke.length-1;e>=0;e--){let i=ke[e];if(i.dying){if(i.dying-=n,i.dying<=0){kf(i),ke.splice(e,1);continue}if(L.sim)continue;let d=1-i.dying/i.dieT,v=i.mat.userData.u;v.uFlash.value=Math.max(0,.8-d*4),v.uDis.value=Eh((d-.12)/.88,0,1)*.95+.02,i.x+=i.kx*n*.6,i.z+=i.kz*n*.6,i.g.position.set(i.x,i.type==="bat"?-d*.8:Math.sin(Math.min(1,d*2)*Math.PI)*(i.boss?0:.35),i.z),i.g.rotation.x=-Fo(Math.min(1,d*1.4))*(i.type==="slime"?0:1.25);let m=i.type==="slime"?d*.6:0;i.g.scale.set(i.scale*(1+m),i.scale*(1-m),i.scale*(1+m)),Math.random()<n*(i.boss?60:16)&&Te("spark",i.x+ge(-i.r,i.r),ge(.1,i.h*.6),i.z+ge(-i.r,i.r),16752704,1,.5,i.boss?.26:.13,.8,1.8,-.5);continue}if(L.sim)continue;let s=i.spawnT>0?1-i.spawnT/.35:1,r=Fo(s),a=Math.max(0,i.flash)/.1,o=i.boss?.03:.14,l=s<1?1+Math.sin(s*Math.PI)*.25:1;i.g.scale.set(i.scale*Math.max(.01,r)*(1+a*o),i.scale*Math.max(.01,r)*l*(1-a*o),i.scale*Math.max(.01,r)*(1+a*o)),i.g.position.set(i.x,0,i.z),i.g.rotation.y=i.face,i.g.rotation.x=-a*(i.boss?.02:.16);let c=i.mat.userData.u;if(c.uFlash.value=a*(i.boss?.16:i.elite||i.type==="brute"?.3:.5),i.enraged){let d=.45+.25*Math.sin(t*8);c.uGlowC.value.setRGB(d*1.5,d*.2,d*.1),Math.random()<n*14&&Te("spark",i.x+ge(-1,1)*i.r,ge(.3,1)*i.h*.7,i.z+ge(-1,1)*i.r,16734762,1,.4,.2,.9,1.8,-.6)}let h=i.parts,u=Math.sin(i.ph),f=1-Math.exp(-16*n),p=Math.hypot(A.x-i.x,A.z-i.z)<i.r+1.3;if(i.type==="slime"){let d=Math.sin(i.ph*.9),v=Math.abs(d),m=.78+.42*v;h.body.scale.set(1.16-.24*v,m,1.16-.24*v),h.body.position.y=v*v*.42,h.body.rotation.x=Math.cos(i.ph*1.8)*.12,v<.12&&!i.sq?(i.sq=!0,Te("smoke",i.x,.1,i.z,10141808,1,.6,.6,.4,.2)):v>.5&&(i.sq=!1)}else if(i.type==="bat"){let d=t*17+i.seed;h.wl.rotation.z=-Math.sin(d)*.75-.1,h.wr.rotation.z=Math.sin(d)*.75+.1,h.wl.userData.o.rotation.z=-Math.sin(d-1)*.7,h.wr.userData.o.rotation.z=Math.sin(d-1)*.7,h.body.position.y=1.35+Math.sin(t*4+i.seed)*.2-Math.sin(d)*.05,h.body.rotation.x=.2,h.body.rotation.z=Math.sin(t*3+i.seed)*.25}else if(h.legL){let d=i.stun>0?0:1,v=i.boss?.45:.75,m=i.type==="goblin"?.16:.05,x=-u*.12*d,b=[-u*v*.75*d,0,-.12],y=[u*v*.75*d,0,.12];if(xh(h.legL,u*v*d,0,0,f),xh(h.legR,-u*v*d,0,0,f),h.body.position.y=Math.abs(Math.cos(i.ph))*h.bob*d,h.body.rotation.z=ue(h.body.rotation.z,u*.06*d,f),p&&!i.boss&&i.type!=="archer"){let _=Math.sin(t*9+i.seed);y=[-1.5+_*1.1,.2,.1],m+=.12+_*.12,x=_*.25}if(i.type==="archer"&&(b=[-1.45,.15,0],y=i.aim>0?[-1.4,-.55,0]:[-.8,-.3,0],i.aim>0&&(x=.35)),i.boss){if(i.state==="slam"){let S=1-Math.max(0,i.st)/(i.type==="ogre"?.95:1.1),M=S<.85?-3*Fo(Math.min(1,S*1.35)):ue(-3,-.5,(S-.85)/.15);b=[M,0,.12],y=[M,0,-.12],m=S<.85?-.28*S:.4}else i.state==="cast"?(b=[-2.6+Math.sin(t*9)*.1,0,-.5],y=[-2.6-Math.sin(t*9)*.1,0,.5],m=-.18,Math.random()<n*30&&Te("spark",i.x+ge(-2,2),ge(1,5),i.z+ge(-2,2),i.type==="golem"?7334143:16756800,1,.6,.24,.6,2.4,-1)):i.state==="wind"?(m=.38,y=[-2.3,.3,.2]):i.state==="dash"&&(m=.55,y=[-1.5,.2,0],b=[-1.2,-.2,0]);h.core&&(h.core.rotation.y+=n*2,h.core.scale.setScalar(1+Math.sin(t*5)*.08),h.orbit.rotation.y+=n*(i.enraged?1.8:.7),h.orbit.children.forEach((S,M)=>{S.position.y=Math.sin(t*1.6+M*1.3)*.7}));let _=Math.floor(i.ph/Math.PI);_!==i.step&&i.state==="chase"&&d&&(i.step=_,Te("smoke",i.x,.2,i.z,12100220,4,1.8,1.1,.6,.5,0,i.r*.7),Math.hypot(A.x-i.x,A.z-i.z)<12&&(L.shake=Math.max(L.shake,.13)))}xh(h.armL,b[0],b[1],b[2],f),xh(h.armR,y[0],y[1],y[2],f),h.body.rotation.x=ue(h.body.rotation.x,m,f),h.body.rotation.y=ue(h.body.rotation.y,x,f),h.head.rotation.x=-h.body.rotation.x*.7,h.head.rotation.y=Math.sin(t*1.3+i.seed)*.12}h.head&&(h.head.rotation.z=i.stun>0?Math.sin(t*20)*.18:0),i.stun>0&&Math.random()<n*10&&Te("spark",i.x+ge(-.4,.4),i.h+.2,i.z+ge(-.4,.4),16769120,1,.8,.14,.5,.6)}}function $M(n){n.dying=n.dieT=n.boss?1.3:.55,L.kills++;let t=n.type==="slime"?[7127626,10215514]:n.type==="bat"?[4863328,6966406]:n.type==="archer"?[15262416,13617333]:n.type==="golem"?[9080736,7336191]:[8106058,9067066,11563340];Rn(n.x,n.h*.5,n.z,t,n.boss?60:n.elite?22:9,n.boss?10:6,n.boss?.4:.18,.7,5),Te("smoke",n.x,n.h*.3,n.z,9075334,n.boss?14:3,n.r*2,n.r*2.2,.7,1,-.5,n.r*.6),se.die(),Ie("vamp")&&fr(Ie("vamp"),!1),n.elite&&(L.hitStop=.06,Fi(n.x,n.z,2.5,16761405,.4)),n.boss&&(L.hitStop=.25,L.shake=.9,L.boss=null,se.boom(),se.roar(),ra(n.x,n.z,8,16765286),Co(n.x,2,n.z,16765286,16,.9),Ms(n.x,3,n.z,16760928,260,1),ma(n.def.name.replace("The ","")+" falls!","",2)),ZM(n)}function bm(){return Of.filter(n=>Ie(n)<mm)}function Do(n,t){let e=sm();Vf("heart",null,n,t,e)}function No(n,t,e){let i=bm();if(!i.length){Do(n,t);return}e=e||fa(i);let s=new It(oi[e].color),r=rm(s.getHex());Vf("skill",e,n,t,r)}function ha(n,t,e,i,s=!1){if(!e){let f=AM.filter(p=>p!==A.weapon.type);e=Math.random()<.8?fa(f):A.weapon.type}i=i||Math.max(1,1+Math.floor((L.wave-1)/3));let r=new fe,a=oa(e,i),o=[16769184,8376575,16758845][mh(i)];a.rotation.x=Math.PI,a.position.y=e==="spear"?-1:e==="staff"?-.6:e==="bow"?.1:-.55,e==="bow"&&(a.rotation.x=Math.PI/2),a.scale.setScalar(.9);let l=new fe;l.add(a),r.add(l);let c=An(Me.PILLAR,o,.9);c.scale.set(2,6.5,1),c.position.y=-.95,r.add(c);let h=An(Me.RUNE,o,1);h.userData.u.uA.value.x=10,h.scale.setScalar(1.15),h.position.y=-.92,r.add(h);let u=Vf("weapon",e,n,t,r);if(u.spin=l,u.lvl=i,u.lock=s,u.delay=s?1.2:.4,!L.sim){let f=document.createElement("div");f.className="wlabel",f.innerHTML=`${ur(e)}<span>${Ki(Dn[e].name)} <b>Lv ${i}</b></span>`,gm.appendChild(f),u.label=f}L.waveWeaponDrop=!0}function Vf(n,t,e,i,s){let r={x:e,z:i};Go(r,.4);let a={kind:n,key:t,x:r.x,z:r.z,g:s,spin:s,t:Math.random()*6,delay:.3,vy:5,y:.2,label:null};return s.position.set(a.x,1,a.z),Lt.add(s),es.push(a),a}function Sm(n){let t=es[n];Lt.remove(t.g),yi(t.g),t.label&&t.label.remove(),es.splice(n,1)}function ZM(n){let t=n.x,e=n.z;if(n.boss){ha(t+1.5,e),No(t-1.4,e+.5),No(t,e+1.6),Do(t,e-1.5),Do(t-1,e-1);return}if(n.elite){No(t,e),Math.random()<.4?ha(t+1,e):Math.random()<.5&&Do(t+.8,e);return}let i=Math.random();i<.022?ha(t,e):i<.022+.05?No(t,e):i<.022+.05+.045&&Do(t,e)}function JM(n){if(n.kind==="heart")fr(22),se.heal(),Rn(A.x,1.2,A.z,[16731501,16757697],8,3,.12,.5,3);else if(n.kind==="skill")Wf(n.key);else if(n.kind==="weapon"){let t=A.weapon;if(n.key===t.type)t.lvl<Mh?(t.lvl=Math.min(Mh,Math.max(t.lvl+1,n.lvl)),ua(`${Dn[t.type].name} upgraded to Lv ${t.lvl}`,t.type)):(fr(30),ua(`${Dn[t.type].name} is maxed. Healed instead`,t.type));else{let e={...t};A.weapon={type:n.key,lvl:n.lvl},ha(A.x,A.z,e.type,e.lvl,!0),ua(`Equipped ${Dn[n.key].name} Lv ${n.lvl}`,n.key)}A.atkT=.1,dr(),Ah(),se.pickup(),Fi(A.x,A.z,1.8,16765286,.4),Rn(A.x,1.2,A.z,[16765286,16777215],14,4,.14,.5,4)}}function Wf(n){if(Ie(n)>=mm){fr(20);return}A.skills[n]=Ie(n)+1,n==="vital"&&(A.maxHp+=20,fr(20,!1)),n==="shield"&&Ie("shield")===1&&(A.shieldReady=!0),n==="dragon"&&Ie("dragon")===1&&(me.x=A.x,me.z=A.z),Bf(),Em(),ua(`${oi[n].name} Lv ${Ie(n)}`,n,oi[n].color),se.pickup(),Rn(A.x,1.2,A.z,[oi[n].color,"#ffffff"].map(t=>new It(t).getHex()),14,4,.14,.5,4)}function cm(n,t){let e=2+1.5*Ie("magnet");for(let i=es.length-1;i>=0;i--){let s=es[i];s.t+=n,s.delay-=n,(s.y<1||s.vy>0)&&(s.vy-=18*n,s.y=Math.max(1,s.y+s.vy*n),s.y===1&&(s.vy=0));let r=A.x-s.x,a=A.z-s.z,o=Math.hypot(r,a);if(s.kind!=="weapon"&&s.delay<=0&&(o<e||t)){let l=(t?18:12)*n,c=Math.min(1,l/Math.max(o,.01));s.x+=r*c,s.z+=a*c}s.kind==="weapon"&&s.lock&&o>1.8&&(s.lock=!1),s.g.position.set(s.x,s.y+Math.sin(s.t*3)*.12,s.z),s.spin.rotation.y+=n*2,!L.sim&&Math.random()<n*3&&Te("spark",s.x+ge(-.4,.4),s.y+ge(-.4,.5),s.z+ge(-.4,.4),s.kind==="heart"?16748456:16769696,1,.2,.12,.9,.9,-.2),s.delay<=0&&!s.lock&&o<(s.kind==="weapon"?1.1:.9)&&A.hp>0&&(JM(s),Sm(i))}}function jM(n){let t=[];for(let[e,i]of Object.entries(wi[n-1].mix))for(let s=0;s<i;s++)t.push(e);return yh(t)}function pr(n,t){wm(),L.run++,L.startWeapon=n,Object.assign(A,{x:0,z:8,vx:0,vz:0,face:Math.PI,hp:100,maxHp:100,inv:0,dashT:0,dashCd:0,atkT:.5,animT:9,skills:{},shieldReady:!1,shieldT:0,orbA:0,lightT:2,frostT:0,dragonT:1,weapon:{type:n,lvl:1}}),Object.assign(L,{wave:0,time:0,kills:0,dmgDealt:0,paused:!1,boss:null,hitStop:0,shake:0}),t&&(A.weapon={...t.weapon},A.skills={...t.skills},A.maxHp=t.maxHp,A.hp=Math.max(1,t.hp),L.wave=t.wave-1,L.kills=t.kills,L.time=t.time,L.dmgDealt=t.dmg||0,Ie("shield")&&(A.shieldReady=!0)),me.x=A.x,me.z=A.z,dr(),Bf(),Em(),Ah(),ns(null),Ot("hud").hidden=!1,Xf()}function wm(){ke.forEach(kf),ke=[];for(let n=ts.length-1;n>=0;n--)zo(ts,n);for(let n=Ei.length-1;n>=0;n--)zo(Ei,n);for(let n=es.length-1;n>=0;n--)Sm(n);Op(),Ts.forEach(n=>{Lt.remove(n.g),yi(n.g)}),Ts=[],li.forEach(Hf),li=[],Es=[],Bo.forEach(n=>{n.life=0,n.el.style.display="none"}),Yp(),Ot("boss").hidden=!0}function Xf(){if(L.wave++,L.wave>wi.length){Am();return}let n=wi[L.wave-1];L.queue=jM(L.wave),L.waveTotal=L.queue.length+(n.boss?1:0),L.spawnT=.6,L.bossSpawned=!n.boss,L.waveWeaponDrop=!1,L.phase="intro",L.phaseT=2,Ao(vp[L.wave]),ma(`Wave ${L.wave}`,n.sub,2),se.wave(),L.checkpoint={wave:L.wave,weapon:{...A.weapon},skills:{...A.skills},hp:Math.round(A.hp),maxHp:A.maxHp,kills:L.kills,time:Math.round(L.time),dmg:L.dmgDealt},Yf()}function QM(n){if(L.phase==="intro"&&(L.phaseT-=n,L.phaseT<=0&&(L.phase="fight",L.phaseT=0)),L.phase==="fight"){L.phaseT+=n;let t=wi[L.wave-1];if(!L.bossSpawned&&L.phaseT>1.2){L.bossSpawned=!0;let[s,r]=bh(10,13);Lf(t.boss,s,r),ma(ca[t.boss].name,"Boss",2.4),se.roar(),L.shake=.5}let e=Th().length,i=Math.min(60,20+4*L.wave);if(L.spawnT-=n,L.queue.length&&L.spawnT<=0&&e+li.length<i){L.spawnT=Math.max(.3,1.15-.09*L.wave);let s=Math.min(L.queue.length,1+Math.floor(Math.random()*(1+L.wave/3))),[r,a]=bh();for(let o=0;o<s;o++){let l=L.queue.pop(),c={x:r+ge(-1.6,1.6),z:a+ge(-1.6,1.6)};Go(c,.8);let h=L.wave>=3&&l!=="bat"&&Math.random()<.03*L.wave;Lf(l,c.x,c.z,{elite:h})}}if(!L.queue.length&&!li.length&&e===0&&L.bossSpawned){if(L.phase="cleared",L.phaseT=2,Ei.slice().forEach(()=>zo(Ei,Ei.length-1)),ma(`Wave ${L.wave} cleared`,L.wave===wi.length?"":"The village holds",1.8),fr(Math.round(A.maxHp*.12)),!L.waveWeaponDrop&&L.wave%2===0&&L.wave<wi.length){let s=ge(0,Qi);ha(A.x+Math.sin(s)*2.5,A.z+Math.cos(s)*2.5)}se.wave()}}else L.phase==="cleared"&&(L.phaseT-=n,L.phaseT<=0&&(L.wave>=wi.length?Am():sb()))}function KM(n){for(let t=li.length-1;t>=0;t--){let e=li[t];if(e.t-=n,!L.sim){let i=1-e.t/e.dur;bs(e.fx,Math.min(1,i*3)),Math.random()<n*22&&Te("spark",e.x+ge(-e.r,e.r)*.7,.1,e.z+ge(-e.r,e.r)*.7,e.opts.elite?16758848:11559167,1,.3,.16,.7,2.6,-.5)}e.t<=0&&(Hf(e),li.splice(t,1),xm(e.type,e.x,e.z,e.opts),L.sim||(Fi(e.x,e.z,e.r*1.8,11558143,.35),Te("smoke",e.x,.5,e.z,6965904,4,1.4,.9,.6,1),ca[e.type].boss&&(ra(e.x,e.z,5,16738906),L.shake=.7)))}}function tb(n){for(let t=Ts.length-1;t>=0;t--){let e=Ts[t];e.t+=n;let i=Math.min(1,e.t/e.dur);bs(e.g,i),i>=1&&(Lt.remove(e.g),yi(e.g),Ts.splice(t,1),e.onDone&&e.onDone())}}function hm(n){for(let e=0;e<Es.length;e++){let i=Es[e];i.t-=n}let t=Es.filter(e=>e.t<=0);t.length&&(Es=Es.filter(e=>e.t>0),t.forEach(e=>e.fn()))}var eb=["title","boon","pause","over"];function ns(n){document.body.classList.toggle("modal",!!n),eb.forEach(t=>{Ot(t).hidden=t!==n})}var Uo=0;function ma(n,t,e=2,i=!1){if(L.sim)return;let s=Ot("banner");s.innerHTML=(n?`<h2>${Ki(n)}</h2>`:"")+(t?`<p>${Ki(t)}</p>`:""),s.className=i?"small show":"show",Uo=e}function ua(n,t,e){if(L.sim)return;let i=document.createElement("div");i.className="toast",i.innerHTML=`<i style="color:${e||"#f2c14e"}">${ur(t)}</i><span>${Ki(n)}</span>`;let s=Ot("toasts");for(s.appendChild(i);s.children.length>1;)s.firstChild.remove();setTimeout(()=>i.classList.add("out"),1500),setTimeout(()=>i.remove(),1900)}function Em(){Ot("skills").innerHTML=Of.filter(n=>Ie(n)).map(n=>`<div class="chip" ${n==="shield"?'id="ward"':""} title="${Ki(oi[n].name)}" style="--c:${oi[n].color}">${ur(n)}<b>${Ie(n)}</b></div>`).join("")}function Ah(){let{type:n,lvl:t}=A.weapon;Ot("weaponCard").innerHTML=`<div class="chip" title="${Ki(Dn[n].name)}">${ur(n)}<b>${t}</b></div>`}var ga={};function Rf(n,t){ga[n]!==t&&(ga[n]=t,Ot(n).textContent=t)}function _h(n,t){let e=(t*100).toFixed(1)+"%";ga[n]!==e&&(ga[n]=e,Ot(n).style.width=e)}function Tm(n){return n=Math.floor(n),`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`}function nb(n){_h("hpFill",A.hp/A.maxHp),Rf("hpTxt",Math.ceil(A.hp)),Rf("waveTxt",`Wave ${Math.max(1,L.wave)} / ${wi.length}`);let t=L.queue.length+li.length+Th().length+(L.bossSpawned?0:1);_h("waveFill",L.waveTotal?1-t/L.waveTotal:0);let e=Ot("ward");e&&e.classList.toggle("ready",A.shieldReady),_h("dashFill",1-A.dashCd/1.1);let i=(1-A.dashCd/1.1).toFixed(2);ga.dp!==i&&(ga.dp=i,Ot("dashBtn").style.setProperty("--p",i),Ot("dashBtn").classList.toggle("wait",A.dashCd>0));let s=L.boss&&!L.boss.dying?L.boss:null;Ot("boss").hidden=!s||Uo>0,s&&(Rf("bossName",s.def.name),_h("bossFill",Math.max(0,s.hp/s.maxHp))),Uo>0&&(Uo-=n,Uo<=0&&(Ot("banner").className="")),Ot("hud").classList.toggle("low",A.hp/A.maxHp<.3)}function ib(){let n=yh(bm()).slice(0,3).map(t=>({kind:"skill",key:t}));for(A.weapon.lvl<Mh&&(n.length<3||Math.random()<.35)&&(n.length>=3&&n.pop(),n.push({kind:"temper"}));n.length<3;)n.push({kind:"feast"});return yh(n)}function sb(){L.phase="boon",L.boonChoices=ib(),!L.sim&&(Ot("boonCards").innerHTML=L.boonChoices.map((n,t)=>{let e,i,s,r,a;if(n.kind==="skill"){let o=n.key,l=Ie(o);e=oi[o].name,i=oi[o].desc(l+1),s=l?`Lv ${l} \u2192 ${l+1}`:"New",r=oi[o].color,a=o}else n.kind==="temper"?(e="Temper "+Dn[A.weapon.type].name,i=`+22% weapon damage and faster attacks (Lv ${A.weapon.lvl} \u2192 ${A.weapon.lvl+1}).`,s="Weapon",r="#f2c14e",a="temper"):(e="Feast",i="Fully restore your health.",s="Heal",r="#ff8fb1",a="feast");return`<button class="card" id="boon${t}" style="--c:${r}"><i>${ur(a)}</i><b>${Ki(e)}</b><em>${Ki(s)}</em><p>${Ki(i)}</p></button>`}).join(""),L.boonChoices.forEach((n,t)=>{Ot("boon"+t).onclick=()=>wh(t)}),Ot("boonTitle").textContent="Choose a boon",ns("boon"),document.body.classList.contains("touch")||setTimeout(()=>Ot("boon0")&&Ot("boon0").focus({preventScroll:!0}),50))}function wh(n){if(L.phase!=="boon")return;let t=L.boonChoices[n];t&&(se.click(),t.kind==="skill"?Wf(t.key):t.kind==="temper"?(A.weapon.lvl=Math.min(Mh,A.weapon.lvl+1),dr(),Ah(),ua(`${Dn[A.weapon.type].name} Lv ${A.weapon.lvl}`,A.weapon.type)):(fr(A.maxHp),se.heal()),ns(null),Xf())}function qf(){let n=Of.filter(t=>Ie(t)).map(t=>`<span class="chip" style="--c:${oi[t].color}">${ur(t)}<b>${Ie(t)}</b></span>`).join("");return`<div class="stats"><div><b>${Math.min(L.wave,wi.length)}</b><span>wave</span></div><div><b>${L.kills}</b><span>kills</span></div><div><b>${Tm(L.time)}</b><span>time</span></div><div><b>${L.dmgDealt.toLocaleString()}</b><span>damage</span></div></div>
  <div class="build"><span class="chip">${ur(A.weapon.type)}<b>${A.weapon.lvl}</b></span>${n}</div>`}function rb(){L.phase="over",L.checkpoint=L.checkpoint||null,se.lose(),Yf();let n=L.run;setTimeout(()=>{L.phase!=="over"||L.run!==n||(Ot("overTitle").textContent="You have fallen",Ot("overSub").textContent=`The horde broke through on wave ${L.wave}.`,Ot("overStats").innerHTML=qf(),Ot("retryWave").hidden=!L.checkpoint||L.checkpoint.wave<=1,L.checkpoint&&(Ot("retryWave").textContent=`Retry wave ${L.checkpoint.wave}`),Ot("over").classList.remove("win"),ns("over"),Ot("hud").hidden=!0)},1100)}function Am(){L.phase="won",Ao("dawn"),se.win(),L.checkpoint=null,Yf(!0);for(let t=0;t<6;t++)Gn(t*.25,()=>Rn(A.x+ge(-4,4),3,A.z+ge(-4,4),[16765286,16748465,8377343,8183971],30,7,.18,1.4,8,9));for(let t=0;t<9;t++)Gn(.2+t*.28,()=>{let e=A.x+ge(-7,7),i=A.z-ge(1,8),s=ge(5,8),r=fa([16765286,16740256,7325951,8183971]);Te("spark",e,s,i,r,46,9,.26,1.3,2.5,5),Co(e,s,i,r,7,.3),Ms(e,s,i,r,120,.5)});let n=L.run;setTimeout(()=>{L.phase!=="won"||L.run!==n||(Ot("overTitle").textContent="The village is saved",Ot("overSub").textContent="All ten waves defeated, Golem King included.",Ot("overStats").innerHTML=qf(),Ot("retryWave").hidden=!0,Ot("over").classList.add("win"),ns("over"),Ot("hud").hidden=!0)},1800)}function _a(n){Rs()&&(L.paused=n??!L.paused,L.paused?(Ot("pauseBuild").innerHTML=qf(),ns("pause")):ns(null))}function Rm(){wm(),Ao("golden"),L.run++,L.phase="title",L.paused=!1,Ot("hud").hidden=!0,A.x=0,A.z=8,A.face=0,A.moveAmt=0,A.skills={},Bf(),A.weapon={type:L.startWeapon,lvl:1},dr(),$f(),ns("title")}function Yf(n){let t={wave:Math.min(L.wave,wi.length),won:!!n,kills:L.kills,time:Math.round(L.time)},e=L.best;(!e||t.won>e.won||t.won===e.won&&t.wave>e.wave||n&&e.won&&t.time<e.time)&&(L.best=t);try{localStorage.setItem("lanternfall.best",JSON.stringify(L.best))}catch{}}function $f(){let n=L.best;Ot("bestTxt").textContent=n?n.won?`Best: village saved in ${Tm(n.time)}`:`Best: reached wave ${n.wave}`:"";let t=L.checkpoint;Ot("continueBtn").hidden=!(t&&t.wave>1),t&&(Ot("continueBtn").textContent=`Continue from wave ${t.wave}`),document.querySelectorAll(".wpick").forEach(e=>e.classList.toggle("on",e.dataset.w===L.startWeapon))}window.addEventListener("keydown",n=>{if(xa(),n.code==="Escape"||n.code==="KeyP"){_a();return}if(n.code==="KeyM"){Im();return}if(L.phase==="boon"&&["Digit1","Digit2","Digit3"].includes(n.code)){wh(+n.code.slice(-1)-1);return}if(L.phase==="title"&&n.code==="Enter"&&document.activeElement===document.body){pr(L.startWeapon);return}(n.code==="Space"||n.code==="ShiftLeft"||n.code==="ShiftRight")&&Rs()&&!L.paused&&(n.preventDefault(),Gf()),["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&(Si.add(n.code),Rs()&&n.preventDefault())});window.addEventListener("keyup",n=>Si.delete(n.code));window.addEventListener("blur",()=>{Si.clear(),Qe.active=!1,Ot("stick").hidden=!0,Rs()&&!L.sim&&_a(!0)});document.addEventListener("visibilitychange",()=>{document.hidden&&Rs()&&!L.sim&&_a(!0)});var vh=Ot("stick"),Cm=Ot("knob");Ni.addEventListener("pointerdown",n=>{if(xa(),!(n.pointerType==="mouse"||Qe.active||!Rs())){Qe.active=!0,Qe.id=n.pointerId,Qe.ox=n.clientX,Qe.oy=n.clientY,Qe.dx=Qe.dy=0,vh.hidden=!1,vh.style.left=n.clientX+"px",vh.style.top=n.clientY+"px",Cm.style.transform="translate(-50%,-50%)";try{Ni.setPointerCapture(n.pointerId)}catch{}}});Ni.addEventListener("pointermove",n=>{if(!Qe.active||n.pointerId!==Qe.id)return;let t=n.clientX-Qe.ox,e=n.clientY-Qe.oy,i=Math.hypot(t,e),s=48;i>s&&(t*=s/i,e*=s/i),Qe.dx=t/s,Qe.dy=e/s,Cm.style.transform=`translate(calc(-50% + ${t}px), calc(-50% + ${e}px))`});var Pm=n=>{n.pointerId===Qe.id&&(Qe.active=!1,Qe.dx=Qe.dy=0,vh.hidden=!0)};Ni.addEventListener("pointerup",Pm);Ni.addEventListener("pointercancel",Pm);Ot("dashBtn").addEventListener("pointerdown",n=>{n.preventDefault(),xa(),Gf()});function Im(){Qt.muted=!Qt.muted,Qt.master&&(Qt.master.gain.value=Qt.muted?0:.32),document.querySelectorAll(".muteBtn").forEach(n=>{n.lastElementChild.textContent=Qt.muted?"Off":"On",n.setAttribute("aria-pressed",String(!Qt.muted))})}document.querySelectorAll(".wpick").forEach(n=>n.addEventListener("click",()=>{xa(),se.click(),L.startWeapon=n.dataset.w,A.weapon={type:n.dataset.w,lvl:1},dr(),$f()}));Ot("startBtn").addEventListener("click",()=>{xa(),pr(L.startWeapon)});Ot("continueBtn").addEventListener("click",()=>{xa();let n=L.checkpoint;pr(n.weapon.type,n)});Ot("resumeBtn").addEventListener("click",()=>_a(!1));Ot("restartBtn").addEventListener("click",()=>{L.paused=!1,pr(L.startWeapon)});Ot("quitBtn").addEventListener("click",()=>Rm());Ot("pauseBtn").addEventListener("click",()=>_a());Ot("againBtn").addEventListener("click",()=>pr(L.startWeapon));Ot("retryWave").addEventListener("click",()=>{let n=L.checkpoint;n&&pr(n.weapon.type,n)});Ot("titleBtn").addEventListener("click",()=>Rm());document.querySelectorAll(".muteBtn").forEach(n=>n.addEventListener("click",Im));window.matchMedia&&window.matchMedia("(pointer: coarse)").matches&&document.body.classList.add("touch");function ab(n){(L.phase==="boon"||L.phase==="over"||L.phase==="won")&&ke.length&&Nf(n,L.titleT)}function Uf(n){if(L.titleT+=n,!L.sim&&(Dp(n,L.titleT),Math.random()<n*5)){let e=fa(Cp);Math.hypot(e.x-bi.x,e.z-bi.z)<34&&Te("smoke",e.x,e.y,e.z,13617348,1,.12,1.3,3.2,1,0,0,.7,0)}if(L.phase==="title"){Af(n),fh(n),Po(n);return}if(L.paused)return;if(L.phase!=="intro"&&L.phase!=="fight"&&ab(n),L.phase==="boon"||L.phase==="over"||L.phase==="won"){fh(n),Po(n),hm(L.phase==="won"?n:0),Af(n),L.phase!=="over"&&cm(n,!0);return}let t=L.time;L.time+=n,hm(n),zM(n),kM(n,t),KM(n),rn.t-=n,rn.t<=0&&(rn.t=.2,GM()),YM(n,t),FM(n),OM(n),tb(n),cm(n,L.phase==="cleared"),QM(n),L.sim?Nf(n,t):(Nf(n,t),Af(n),fh(n),Po(n))}var Cf=new F,Pf=new F,um=new F,fm=new F,ob=(()=>{let n=0,t=-1;for(let e=-.9;e<=.9;e+=.1){let i=9;for(let s of Tn)for(let r=-.3;r<=.31;r+=.15)for(let a=2;a<=10;a++)i=Math.min(i,Math.hypot(Math.sin(e+r)*a-1.5-s.x,8+Math.cos(e+r)*a-s.z)-s.r*(s.r<1.3?2.6:1));i-=Math.abs(e)*.5,i>t&&(t=i,n=e)}return n})(),ws=1;function Lm(n){let t=L.phase==="title",e=Xe.aspect;if(t)bi.set(A.x,0,A.z);else{let s=1-Math.exp(-8*n);bi.x=ue(bi.x,A.x,s),bi.z=ue(bi.z,A.z,s)}let i=e<.9?1.45:e<1.3?1.15:1;if(Cf.copy(bi).addScaledVector(EM,i),Pf.set(bi.x,.8,bi.z),ws=Eh(ws+(t?1:-1)*n/1.3,0,1),L.phase!=="intro"&&!t&&(ws=0),ws>0){let s=Math.sin(L.titleT*.11)*.2+ob,r=e<.9?10.5:7.6,a=e<.9?0:-1.75*Math.min(1.25,e/1.6),o=e<.9?-1.1:0,l=Math.sin(s),c=Math.cos(s),h=ws*ws*(3-2*ws);um.set(A.x+l*r+c*a,2.3+Math.sin(L.titleT*.17)*.25,A.z+c*r-l*a),fm.set(A.x+c*a,1.65+o,A.z-l*a),Cf.lerp(um,h),Pf.lerp(fm,h)}if(Xe.position.copy(Cf),L.shake>0&&(L.shake=Math.max(0,L.shake-n*1.8),!TM)){let s=L.shake*L.shake*.8,r=L.titleT*47;Xe.position.x+=Math.sin(r)*s,Xe.position.y+=Math.sin(r*1.3+1)*s,Xe.position.z+=Math.cos(r*.9)*s}Xe.lookAt(Pf),Xe.updateMatrixWorld(),Mp(L.paused?0:n,A,bi,ws<.5),ri.hurt.value=ue(ri.hurt.value,Rs()&&A.hp/A.maxHp<.3?.28+Math.sin(L.titleT*5)*.1:0,.1),qp(Ni.height),PM(n),t||nb(n),cf()}var Ff=performance.now();function Dm(n){requestAnimationFrame(Dm);let t=n-Ff,e=Math.min(.05,Math.max(0,t/1e3));if(Ff=n,!(L.sim||document.hidden)){dp(t);try{let i=e;L.hitStop>0&&(L.hitStop-=e,i*=.1),Uf(i),Lm(e)}catch(i){L.errors++,console.error(i)}}}var If=["auto","low","medium","high","ultra"],lb=n=>n[0].toUpperCase()+n.slice(1);function cb(){document.querySelectorAll(".gfxBtn").forEach(n=>{n.lastElementChild.textContent=lb(Je.mode)})}Je.onChange.push(cb);document.querySelectorAll(".gfxBtn").forEach(n=>n.addEventListener("click",()=>{se.click(),eh(If[(If.indexOf(Je.mode)+1)%If.length])}));function dm(n){try{let t=JSON.parse(localStorage.getItem("lanternfall.best")||"null");t&&(L.best=t)}catch{}n&&n.checkpoint&&n.checkpoint.wave&&(L.checkpoint=n.checkpoint),n&&n.startWeapon&&Dn[n.startWeapon]&&(L.startWeapon=n.startWeapon),A.weapon={type:L.startWeapon,lvl:1},dr(),$f(),ns("title"),bp(),ze.compile(Lt,Xe),Ot("loading").remove(),requestAnimationFrame(t=>{Ff=t,Dm(t)})}window.claude?.hot?.snapshot?.(()=>({checkpoint:L.phase==="won"?null:L.checkpoint,startWeapon:L.startWeapon}));window.claude?.hot?.ready?window.claude.hot.ready(dm):dm(window.claude?.hot?.data??{});window.__game={S:L,P:A,WAVES:wi,WEAPONS:Dn,SKILLS:oi,scene:Lt,camera:Xe,draw:cf,hero:Ln,dragon:me,get enemies(){return ke},get pickups(){return es},get pproj(){return ts},get eproj(){return Ei},get fxs(){return qe.fxs},get teles(){return Ts},get pending(){return li},get timers(){return Es},sceneCount:()=>Lt.children.length,start:(n="sword",t)=>pr(n,t),sim(n,{bot:t=!0,god:e=!0,autoBoon:i=!0,step:s=1/60,fx:r=!1}={}){L.bot=t,L.god=e,L.sim=!r;let a=Math.round(n/s),o=0;try{for(;o<a&&(L.phase==="boon"&&i&&wh(Math.floor(Math.random()*L.boonChoices.length)),!(L.phase==="won"||L.phase==="over"||L.phase==="title"));o++)Uf(s)}finally{L.sim=!1,L.bot=!1}return{phase:L.phase,wave:L.wave,steps:o,enemies:ke.length,hp:A.hp}},give(n,t=1){for(let e=0;e<t;e++)Wf(n)},giveWeapon(n,t=1){A.weapon={type:n,lvl:t},dr(),Ah()},dropWeapon:n=>ha(A.x+1.5,A.z,n),dropSkill:n=>No(A.x+1.2,A.z,n),spawn:(n,t=!1)=>{let[e,i]=bh(5,7);return xm(n,e,i,{elite:t})},jumpWave(n){L.boss=null,L.wave=n-1,L.queue=[],li.forEach(Hf),li=[],ke.forEach(kf),ke=[],Xf()},killAll(){Th().forEach(n=>As(n,1e9,0,0,1))},setQuality:eh,setMood:Ao,Q:Je,info:()=>({...ze.info.render,geometries:ze.info.memory.geometries,textures:ze.info.memory.textures,programs:ze.info.programs.length,tier:Je.tier}),chooseBoon:wh,togglePause:_a,tryDash:Gf,update:Uf,render:()=>Lm(1/60),hurt:Ho};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
