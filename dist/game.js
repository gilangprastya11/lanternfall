(()=>{var Sp=0,If=1,wp=2;var Sr=1,Ep=2,Eo=3,es=0,bn=1,Ln=2,wr=0,To=1,Ya=2,Df=3,Lf=4,Er=5;var Tr=100,Tp=101,Ap=102,Rp=103,Cp=104,Pp=200,Xs=201,Ip=202,Dp=203,Nf=204,Ao=205,Lp=206,Np=207,Fp=208,Up=209,Op=210,Bp=211,zp=212,kp=213,Gp=214,yc=0,bc=1,Mc=2,ho=3,Sc=4,wc=5,Ec=6,Tc=7,nh=0,Hp=1,Vp=2,Ai=0,Ff=1,Uf=2,Of=3,$a=4,Bf=5,zf=6,kf=7;var Gf=300,Ar=301,Ro=302,ih=303,sh=304,uo=1e3,ji=1001,Ac=1002,In=1003,Wp=1004;var Za=1005;var Un=1006,rh=1007;var Hi=1008;var ii=1009,Hf=1010,Vf=1011,Co=1012,oh=1013,Vi=1014,Ri=1015,si=1016,ah=1017,lh=1018,Rr=1020,Wf=35902,Xf=35899,qf=1021,Yf=1022,vi=1023,ps=1026,xs=1027,ch=1028,hh=1029,qs=1030,uh=1031;var fh=1033,Ja=33776,ja=33777,Qa=33778,Ka=33779,dh=35840,ph=35841,mh=35842,gh=35843,xh=36196,vh=37492,_h=37496,yh=37488,bh=37489,tl=37490,Mh=37491,Sh=37808,wh=37809,Eh=37810,Th=37811,Ah=37812,Rh=37813,Ch=37814,Ph=37815,Ih=37816,Dh=37817,Lh=37818,Nh=37819,Fh=37820,Uh=37821,Oh=36492,Bh=36494,zh=36495,kh=36283,Gh=36284,el=36285,Hh=36286;var ma=2300,Rc=2301,vc=2302,_f=2303,yf=2400,bf=2401,Mf=2402;var Xp=3200;var nl=0,qp=1,vs="",di="srgb",ga="srgb-linear",xa="linear",Ue="srgb";var _c=7680;var Yp=519,$p=512,Zp=513,Jp=514,$f=515,jp=516,Qp=517,Zf=518,Jf=519,Kp=35044,Vh=35048;var jf="300 es",Ei=2e3,fo=2001;function qx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Yx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tm(){let n=va("canvas");return n.style.display="block",n}var Wd={},po=null;function Qf(...n){let t="THREE."+n.shift();po?po("log",t,...n):console.log(t,...n)}function em(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=em(n);let t="THREE."+n.shift();if(po)po("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=em(n);let t="THREE."+n.shift();if(po)po("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function fa(...n){let t=n.join(" ");t in Wd||(Wd[t]=!0,$t(...n))}function nm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var im={[yc]:yc,[Mc]:Ec,[Sc]:Sc,[ho]:wc,[bc]:bc,[Ec]:Mc,[Tc]:Tc,[wc]:ho},Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yu=Math.PI/180,Cc=180/Math.PI;function Po(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function $x(n,t){return(n%t+t)%t}function $u(n,t,e){return(1-e)*n+e*t}function sm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zx(n,t){if(t.constructor===Float32Array)return n;let e=Kf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Jx(n,t){if(t.constructor===Float32Array)return n;let e=Kf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var r0=class r0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};r0.prototype.isVector2=!0;var rt=r0,ti=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],d=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*_;m<0&&(f=-f,p=-p,d=-d,_=-_,m=-m);let x=1-a;if(m<.9995){let M=Math.acos(m),y=Math.sin(M);x=Math.sin(x*M)/y,a=Math.sin(a*M)/y,l=l*x+f*a,c=c*x+p*a,h=h*x+d*a,u=u*x+_*a}else{l=l*x+f*a,c=c*x+p*a,h=h*x+d*a,u=u*x+_*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-a*p,t[e+2]=c*d+h*p+a*f-l*u,t[e+3]=h*d-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},o0=class o0{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zu.copy(this).projectOnVector(t),this.sub(Zu)}reflect(t){return this.sub(Zu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};o0.prototype.isVector3=!0;var U=o0,Zu=new U,Xd=new ti,a0=class a0{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],d=i[8],_=s[0],m=s[3],x=s[6],M=s[1],y=s[4],v=s[7],S=s[2],b=s[5],g=s[8];return r[0]=o*_+a*M+l*S,r[3]=o*m+a*y+l*b,r[6]=o*x+a*v+l*g,r[1]=c*_+h*M+u*S,r[4]=c*m+h*y+u*b,r[7]=c*x+h*v+u*g,r[2]=f*_+p*M+d*S,r[5]=f*m+p*y+d*b,r[8]=f*x+p*v+d*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,d=e*u+i*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return fa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ju.makeScale(t,e)),this}rotate(t){return fa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ju.makeRotation(-t)),this}translate(t,e){return fa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ju.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};a0.prototype.isMatrix3=!0;var Kt=a0,Ju=new Kt,qd=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jx(){let n={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ga]:{primaries:t,whitePoint:i,transfer:xa,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),n}var ve=jx();function ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zr,Pc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Zr===void 0&&(Zr=va("canvas")),Zr.width=t.width,Zr.height=t.height;let s=Zr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Zr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=va("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ds(e[i]/255)*255):e[i]=ds(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qx=0,mo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=Po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ju(s[o].image)):r.push(ju(s[o]))}else r=ju(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ju(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Kx=0,Qu=new U,ei=class n extends Qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ji,s=ji,r=Un,o=Hi,a=vi,l=ii,c=n.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Po(),this.name="",this.source=new mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qu).x}get height(){return this.source.getSize(Qu).y}get depth(){return this.source.getSize(Qu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case uo:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case Ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case uo:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case Ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=Gf;ei.DEFAULT_ANISOTROPY=1;var l0=class l0{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(p+1)/2,S=(x+1)/2,b=(h+f)/4,g=(u+_)/4,w=(d+m)/4;return y>v&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=g/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=g/r,s=w/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-d)*(m-d)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-d)/M,this.y=(u-_)/M,this.z=(f-h)/M,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};l0.prototype.isVector4=!0;var Ge=l0,Ic=class extends Qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Ic{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_a=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var eh=class eh{constructor(t,e,i,s,r,o,a,l,c,h,u,f,p,d,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,p,d,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,p,d,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=p,x[7]=d,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Jr.setFromMatrixColumn(t,0).length(),r=1/Jr.setFromMatrixColumn(t,1).length(),o=1/Jr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,d=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,_=c*u;e[0]=f+_*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-d,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,d=a*h,_=a*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=d*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,p=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t1,t,e1)}lookAt(t,e,i){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Ls.crossVectors(i,ui),Ls.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Ls.crossVectors(i,ui)),Ls.normalize(),Yl.crossVectors(ui,Ls),s[0]=Ls.x,s[4]=Yl.x,s[8]=ui.x,s[1]=Ls.y,s[5]=Yl.y,s[9]=ui.y,s[2]=Ls.z,s[6]=Yl.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],d=i[2],_=i[6],m=i[10],x=i[14],M=i[3],y=i[7],v=i[11],S=i[15],b=s[0],g=s[4],w=s[8],I=s[12],R=s[1],C=s[5],N=s[9],z=s[13],L=s[2],k=s[6],X=s[10],G=s[14],it=s[3],Y=s[7],Q=s[11],nt=s[15];return r[0]=o*b+a*R+l*L+c*it,r[4]=o*g+a*C+l*k+c*Y,r[8]=o*w+a*N+l*X+c*Q,r[12]=o*I+a*z+l*G+c*nt,r[1]=h*b+u*R+f*L+p*it,r[5]=h*g+u*C+f*k+p*Y,r[9]=h*w+u*N+f*X+p*Q,r[13]=h*I+u*z+f*G+p*nt,r[2]=d*b+_*R+m*L+x*it,r[6]=d*g+_*C+m*k+x*Y,r[10]=d*w+_*N+m*X+x*Q,r[14]=d*I+_*z+m*G+x*nt,r[3]=M*b+y*R+v*L+S*it,r[7]=M*g+y*C+v*k+S*Y,r[11]=M*w+y*N+v*X+S*Q,r[15]=M*I+y*z+v*G+S*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],_=t[7],m=t[11],x=t[15],M=l*p-c*f,y=a*p-c*u,v=a*f-l*u,S=o*p-c*h,b=o*f-l*h,g=o*u-a*h;return e*(_*M-m*y+x*v)-i*(d*M-m*S+x*b)+s*(d*y-_*S+x*g)-r*(d*v-_*b+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],_=t[13],m=t[14],x=t[15],M=e*a-i*o,y=e*l-s*o,v=e*c-r*o,S=i*l-s*a,b=i*c-r*a,g=s*c-r*l,w=h*_-u*d,I=h*m-f*d,R=h*x-p*d,C=u*m-f*_,N=u*x-p*_,z=f*x-p*m,L=M*z-y*N+v*C+S*R-b*I+g*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return t[0]=(a*z-l*N+c*C)*k,t[1]=(s*N-i*z-r*C)*k,t[2]=(_*g-m*b+x*S)*k,t[3]=(f*b-u*g-p*S)*k,t[4]=(l*R-o*z-c*I)*k,t[5]=(e*z-s*R+r*I)*k,t[6]=(m*v-d*g-x*y)*k,t[7]=(h*g-f*v+p*y)*k,t[8]=(o*N-a*R+c*w)*k,t[9]=(i*R-e*N-r*w)*k,t[10]=(d*b-_*v+x*M)*k,t[11]=(u*v-h*b-p*M)*k,t[12]=(a*I-o*C-l*w)*k,t[13]=(e*C-i*I+s*w)*k,t[14]=(_*y-d*S-m*M)*k,t[15]=(h*S-u*y+f*M)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,d=r*u,_=o*h,m=o*u,x=a*u,M=l*c,y=l*h,v=l*u,S=i.x,b=i.y,g=i.z;return s[0]=(1-(_+x))*S,s[1]=(p+v)*S,s[2]=(d-y)*S,s[3]=0,s[4]=(p-v)*b,s[5]=(1-(f+x))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(d+y)*g,s[9]=(m-M)*g,s[10]=(1-(f+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Jr.set(s[0],s[1],s[2]).length(),a=Jr.set(s[4],s[5],s[6]).length(),l=Jr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Fi.copy(this);let c=1/o,h=1/a,u=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,e.setFromRotationMatrix(Fi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Ei,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),d,_;if(l)d=r/(o-r),_=o*r/(o-r);else if(a===Ei)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===fo)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ei,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),d,_;if(l)d=1/(o-r),_=o/(o-r);else if(a===Ei)d=-2/(o-r),_=-(o+r)/(o-r);else if(a===fo)d=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};eh.prototype.isMatrix4=!0;var Ee=eh,Jr=new U,Fi=new Ee,t1=new U(0,0,0),e1=new U(1,1,1),Ls=new U,Yl=new U,ui=new U,$d=new Ee,Zd=new ti,ni=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},n1=0,Jd=new U,jr=new ti,ls=new Ee,$l=new U,ra=new U,i1=new U,s1=new ti,jd=new U(1,0,0),Qd=new U(0,1,0),Kd=new U(0,0,1),tp={type:"added"},r1={type:"removed"},Qr={type:"childadded",child:null},Ku={type:"childremoved",child:null},fn=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new ni,i=new ti,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Kt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(jd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return Jd.copy(t).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$l.copy(t):$l.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(ra,$l,this.up):ls.lookAt($l,ra,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(ls),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tp),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r1),Ku.child=t,this.dispatchEvent(Ku),Ku.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tp),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,i1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,s1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fn.DEFAULT_UP=new U(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ye=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},o1={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(o1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Zl={h:0,s:0,l:0};function tf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=$x(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=tf(o,r,t+1/3),this.g=tf(o,r,t),this.b=tf(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=di){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=di){let i=rm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return ve.workingToColorSpace(kn.copy(this),t),Math.round(he(kn.r*255,0,255))*65536+Math.round(he(kn.g*255,0,255))*256+Math.round(he(kn.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(kn.copy(this),e);let i=kn.r,s=kn.g,r=kn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=di){ve.workingToColorSpace(kn.copy(this),t);let e=kn.r,i=kn.g,s=kn.b;return t!==di?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ns),this.setHSL(Ns.h+t,Ns.s+e,Ns.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ns),t.getHSL(Zl);let i=$u(Ns.h,Zl.h,e),s=$u(Ns.s,Zl.s,e),r=$u(Ns.l,Zl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Ft;Ft.NAMES=rm;var ba=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dr=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new U,cs=new U,ef=new U,hs=new U,Kr=new U,to=new U,ep=new U,nf=new U,sf=new U,rf=new U,of=new Ge,af=new Ge,lf=new Ge,Bs=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ui.subVectors(s,e),cs.subVectors(i,e),ef.subVectors(t,e);let o=Ui.dot(Ui),a=Ui.dot(cs),l=Ui.dot(ef),c=cs.dot(cs),h=cs.dot(ef),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(o,hs.y),l.addScaledVector(a,hs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return of.setScalar(0),af.setScalar(0),lf.setScalar(0),of.fromBufferAttribute(t,e),af.fromBufferAttribute(t,i),lf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(of,r.x),o.addScaledVector(af,r.y),o.addScaledVector(lf,r.z),o}static isFrontFacing(t,e,i,s){return Ui.subVectors(i,e),cs.subVectors(t,e),Ui.cross(cs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Ui.cross(cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Kr.subVectors(s,i),to.subVectors(r,i),nf.subVectors(t,i);let l=Kr.dot(nf),c=to.dot(nf);if(l<=0&&c<=0)return e.copy(i);sf.subVectors(t,s);let h=Kr.dot(sf),u=to.dot(sf);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Kr,o);rf.subVectors(t,r);let p=Kr.dot(rf),d=to.dot(rf);if(d>=0&&p<=d)return e.copy(r);let _=p*c-l*d;if(_<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(to,a);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return ep.subVectors(r,s),a=(u-h)/(u-h+(p-d)),e.copy(s).addScaledVector(ep,a);let x=1/(m+_+f);return o=_*x,a=f*x,e.copy(i).addScaledVector(Kr,o).addScaledVector(to,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ki=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Oi):Oi.fromBufferAttribute(r,o),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jl.copy(i.boundingBox)),Jl.applyMatrix4(t.matrixWorld),this.union(Jl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),jl.subVectors(this.max,oa),eo.subVectors(t.a,oa),no.subVectors(t.b,oa),io.subVectors(t.c,oa),Fs.subVectors(no,eo),Us.subVectors(io,no),lr.subVectors(eo,io);let e=[0,-Fs.z,Fs.y,0,-Us.z,Us.y,0,-lr.z,lr.y,Fs.z,0,-Fs.x,Us.z,0,-Us.x,lr.z,0,-lr.x,-Fs.y,Fs.x,0,-Us.y,Us.x,0,-lr.y,lr.x,0];return!cf(e,eo,no,io,jl)||(e=[1,0,0,0,1,0,0,0,1],!cf(e,eo,no,io,jl))?!1:(Ql.crossVectors(Fs,Us),e=[Ql.x,Ql.y,Ql.z],cf(e,eo,no,io,jl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},us=[new U,new U,new U,new U,new U,new U,new U,new U],Oi=new U,Jl=new Ki,eo=new U,no=new U,io=new U,Fs=new U,Us=new U,lr=new U,oa=new U,jl=new U,Ql=new U,cr=new U;function cf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cr.fromArray(n,r);let a=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),l=t.dot(cr),c=e.dot(cr),h=i.dot(cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var gn=new U,Kl=new rt,a1=0,hn=class extends Qi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Kp,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=t!==void 0?Kf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Kl.fromBufferAttribute(this,e),Kl.applyMatrix3(t),this.setXY(e,Kl.x,Kl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jx(t,this.array)}};var Ma=class extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sa=class extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},l1=new Ki,aa=new U,hf=new U,ms=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):l1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(hf)),this.expandByPoint(aa.copy(t.center).sub(hf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},c1=0,wi=new Ee,uf=new fn,so=new U,fi=new Ki,la=new Ki,Pn=new U,Te=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qx(t)?Sa:Ma)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return uf.lookAt(t),uf.updateMatrix(),this.applyMatrix4(uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];la.setFromBufferAttribute(a),this.morphTargetsRelative?(Pn.addVectors(fi.min,la.min),fi.expandByPoint(Pn),Pn.addVectors(fi.max,la.max),fi.expandByPoint(Pn)):(fi.expandByPoint(la.min),fi.expandByPoint(la.max))}fi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pn.fromBufferAttribute(a,c),l&&(so.fromBufferAttribute(t,c),Pn.add(so)),s=Math.max(s,i.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new U,l[I]=new U;let h=new U,u=new U,f=new U,p=new rt,d=new rt,_=new rt,m=new U,x=new U;function M(I,R,C){c[I]=c[R]=c[C]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,C),p.fromBufferAttribute(r,I),d.fromBufferAttribute(r,R),_.fromBufferAttribute(r,C),u.sub(h),f.sub(h),d.sub(p),_.sub(p);let N=1/(d.x*_.y-_.x*d.y);isFinite(N)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(N),x.copy(f).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(N),a[I].add(m),a[R].add(m),a[C].add(m),l[I].add(x),l[R].add(x),l[C].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,R=y.length;I<R;++I){let C=y[I],N=C.start,z=C.count;for(let L=N,k=N+z;L<k;L+=3)M(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new U,S=new U,b=new U,g=new U;function w(I){b.fromBufferAttribute(s,I),g.copy(b);let R=a[I];v.copy(R),v.sub(b.multiplyScalar(b.dot(R))).normalize(),S.crossVectors(g,R);let N=S.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,N)}for(let I=0,R=i.count;I<R;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let x=0;x<h;x++)f[d++]=c[p++]}return new hn(f,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ff=new U,h1=new U,u1=new Kt,Bi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ff.subVectors(i,e).cross(h1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ff),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||u1.getNormalMatrix(t),s=this.coplanarPoint(ff).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},f1=0,ts=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=Po(),this.name="",this.type="Material",this.blending=To,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nf,this.blendDst=Ao,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_c,this.stencilZFail=_c,this.stencilZPass=_c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Bi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fs=new U,df=new U,tc=new U,ec=new U,wa=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){df.copy(t).add(e).multiplyScalar(.5),tc.copy(e).sub(t).normalize(),ec.copy(this.origin).sub(df);let r=t.distanceTo(e)*.5,o=-this.direction.dot(tc),a=ec.dot(this.direction),l=-ec.dot(tc),c=ec.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*l-a,f=o*a-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(df).addScaledVector(tc,f),p}intersectSphere(t,e){if(t.radius<0)return null;fs.subVectors(t.center,this.origin);let i=fs.dot(this.direction),s=fs.dot(fs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=i.x-o.x,M=i.y-o.y,y=i.z-o.z,v=Math.abs(l),S=Math.abs(c),b=Math.abs(h),g,w,I,R,C,N,z,L,k,X,G,it;if(v>=S&&v>=b?(I=l,N=u,k=d,it=x,l>=0?(g=c,w=h,R=f,C=p,z=_,L=m,X=M,G=y):(g=h,w=c,R=p,C=f,z=m,L=_,X=y,G=M)):S>=b?(I=c,N=f,k=_,it=M,c>=0?(g=h,w=l,R=p,C=u,z=m,L=d,X=y,G=x):(g=l,w=h,R=u,C=p,z=d,L=m,X=x,G=y)):(I=h,N=p,k=m,it=y,h>=0?(g=l,w=c,R=u,C=f,z=d,L=_,X=x,G=M):(g=c,w=l,R=f,C=u,z=_,L=d,X=M,G=x)),I===0)return null;let Y=g/I,Q=w/I,nt=1/I,Tt=R-Y*N,Pt=C-Q*N,Z=z-Y*k,xt=L-Q*k,It=X-Y*it,Wt=G-Q*it,Mt=It*xt-Wt*Z,Xt=Tt*Wt-Pt*It,Ke=Z*Pt-xt*Tt;if(s){if(Mt<0||Xt<0||Ke<0)return null}else if((Mt<0||Xt<0||Ke<0)&&(Mt>0||Xt>0||Ke>0))return null;let Yt=Mt+Xt+Ke;if(Yt===0)return null;let oe=nt*(Mt*N+Xt*k+Ke*it);return(Yt>0?oe<0:oe>0)?null:this.at(oe/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lc=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},np=new Ee,hr=new wa,nc=new ms,ip=new U,ic=new U,sc=new U,rc=new U,pf=new U,oc=new U,sp=new U,ac=new U,Xe=class extends fn{constructor(t=new Te,e=new Lc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){oc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(pf.fromBufferAttribute(u,t),o?oc.addScaledVector(pf,h):oc.addScaledVector(pf.sub(e),h))}e.add(oc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(r),hr.copy(t.ray).recast(t.near),!(nc.containsPoint(hr.origin)===!1&&(hr.intersectSphere(nc,ip)===null||hr.origin.distanceToSquared(ip)>(t.far-t.near)**2))&&(np.copy(r).invert(),hr.copy(t.ray).applyMatrix4(np),!(i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],x=o[m.materialIndex],M=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,S=y;v<S;v+=3){let b=a.getX(v),g=a.getX(v+1),w=a.getX(v+2);s=lc(this,x,t,i,c,h,u,b,g,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=d,x=_;m<x;m+=3){let M=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=lc(this,o,t,i,c,h,u,M,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],x=o[m.materialIndex],M=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,S=y;v<S;v+=3){let b=v,g=v+1,w=v+2;s=lc(this,x,t,i,c,h,u,b,g,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=d,x=_;m<x;m+=3){let M=m,y=m+1,v=m+2;s=lc(this,o,t,i,c,h,u,M,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function d1(n,t,e,i,s,r,o,a){let l;if(t.side===bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===es,a),l===null)return null;ac.copy(a),ac.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ac);return c<e.near||c>e.far?null:{distance:c,point:ac.clone(),object:n}}function lc(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ic),n.getVertexPosition(l,sc),n.getVertexPosition(c,rc);let h=d1(n,t,e,i,ic,sc,rc,sp);if(h){let u=new U;Bs.getBarycoord(sp,ic,sc,rc,u),s&&(h.uv=Bs.getInterpolatedAttribute(s,a,l,c,u,new rt)),r&&(h.uv1=Bs.getInterpolatedAttribute(r,a,l,c,u,new rt)),o&&(h.normal=Bs.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Bs.getNormal(ic,sc,rc,f.normal),h.face=f,h.barycoord=u}return h}var pr=class extends ei{constructor(t=null,e=1,i=1,s,r,o,a,l,c=In,h=In,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class extends hn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ro=new Ee,rp=new Ee,cc=[],op=new Ki,p1=new Ee,ca=new Xe,ha=new ms,mr=class extends Xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,p1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ro),op.copy(t.boundingBox).applyMatrix4(ro),this.boundingBox.union(op)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ro),ha.copy(t.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(ha)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(i),t.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ro),rp.multiplyMatrices(i,ro),ca.matrixWorld=rp,ca.raycast(t,cc);for(let o=0,a=cc.length;o<a;o++){let l=cc[o];l.instanceId=r,l.object=this,e.push(l)}cc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,ch,Ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ur=new ms,m1=new rt(.5,.5),hc=new U,zs=class{constructor(t=new Bi,e=new Bi,i=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],_=r[9],m=r[10],x=r[11],M=r[12],y=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,x-d,S-M).normalize(),s[1].setComponents(c+o,p+h,x+d,S+M).normalize(),s[2].setComponents(c+a,p+u,x+_,S+y).normalize(),s[3].setComponents(c-a,p-u,x-_,S-y).normalize(),i)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,p-f,x-m,S-v).normalize();else if(s[4].setComponents(c-l,p-f,x-m,S-v).normalize(),e===Ei)s[5].setComponents(c+l,p+f,x+m,S+v).normalize();else if(e===fo)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(t){ur.center.set(0,0,0);let e=m1.distanceTo(t.center);return ur.radius=.7071067811865476+e,ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(hc.x=s.normal.x>0?t.max.x:t.min.x,hc.y=s.normal.y>0?t.max.y:t.min.y,hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ap=new Ee,Nc=class n{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ap.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new zs),i[s].setFromProjectionMatrix(ap,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Fc=class extends ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lp=new Ee,Sf=new wa,uc=new ms,fc=new U,gr=class extends fn{constructor(t=new Te,e=new Fc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uc.copy(i.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,t.ray.intersectsSphere(uc)===!1)return;lp.copy(s).invert(),Sf.copy(t.ray).applyMatrix4(lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,_=p;d<_;d++){let m=c.getX(d);fc.fromBufferAttribute(u,m),cp(fc,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=f,_=p;d<_;d++)fc.fromBufferAttribute(u,d),cp(fc,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cp(n,t,e,i,s,r,o){let a=Sf.distanceSqToPoint(n);if(a<e){let l=new U;Sf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ea=class extends ei{constructor(t=[],e=Ar,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ki=class extends ei{constructor(t,e,i=Vi,s,r,o,a=In,l=In,c,h=ps,u=1){if(h!==ps&&h!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ta=class extends ki{constructor(t,e=Vi,i=Ar,s,r,o=In,a=In,l,c=ps){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Aa=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ks=class n extends Te{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function d(_,m,x,M,y,v,S,b,g,w,I){let R=v/g,C=S/w,N=v/2,z=S/2,L=b/2,k=g+1,X=w+1,G=0,it=0,Y=new U;for(let Q=0;Q<X;Q++){let nt=Q*C-z;for(let Tt=0;Tt<k;Tt++){let Pt=Tt*R-N;Y[_]=Pt*M,Y[m]=nt*y,Y[x]=L,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[x]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Tt/g),u.push(1-Q/w),G+=1}}for(let Q=0;Q<w;Q++)for(let nt=0;nt<g;nt++){let Tt=f+nt+k*Q,Pt=f+nt+k*(Q+1),Z=f+(nt+1)+k*(Q+1),xt=f+(nt+1)+k*Q;l.push(Tt,Pt,xt),l.push(Pt,Z,xt),it+=6}a.addGroup(p,it,I),p+=it,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var xo=class n extends Te{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gi=class n extends Te{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,_=[],m=i/2,x=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(p,2));function M(){let v=new U,S=new U,b=0,g=(e-t)/i;for(let w=0;w<=r;w++){let I=[],R=w/r,C=R*(e-t)+t;for(let N=0;N<=s;N++){let z=N/s,L=z*l+a,k=Math.sin(L),X=Math.cos(L);S.x=C*k,S.y=-R*i+m,S.z=C*X,u.push(S.x,S.y,S.z),v.set(k,g,X).normalize(),f.push(v.x,v.y,v.z),p.push(z,1-R),I.push(d++)}_.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=_[I][w],C=_[I+1][w],N=_[I+1][w+1],z=_[I][w+1];(t>0||I!==0)&&(h.push(R,C,z),b+=3),(e>0||I!==r-1)&&(h.push(C,N,z),b+=3)}c.addGroup(x,b,0),x+=b}function y(v){let S=d,b=new rt,g=new U,w=0,I=v===!0?t:e,R=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*R,0),f.push(0,R,0),p.push(.5,.5),d++;let C=d;for(let N=0;N<=s;N++){let L=N/s*l+a,k=Math.cos(L),X=Math.sin(L);g.x=I*X,g.y=m*R,g.z=I*k,u.push(g.x,g.y,g.z),f.push(0,R,0),b.x=k*.5+.5,b.y=X*.5*R+.5,p.push(b.x,b.y),d++}for(let N=0;N<s;N++){let z=S+N,L=C+N;v===!0?h.push(L,L+1,z):h.push(L+1,L,z),w+=3}c.addGroup(x,w,v===!0?1:2),x+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ra=class n extends Gi{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vo=class n extends Te{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new U,v=new U,S=new U;for(let b=0;b<e.length;b+=3)p(e[b+0],y),p(e[b+1],v),p(e[b+2],S),l(y,v,S,M)}function l(M,y,v,S){let b=S+1,g=[];for(let w=0;w<=b;w++){g[w]=[];let I=M.clone().lerp(v,w/b),R=y.clone().lerp(v,w/b),C=b-w;for(let N=0;N<=C;N++)N===0&&w===b?g[w][N]=I:g[w][N]=I.clone().lerp(R,N/C)}for(let w=0;w<b;w++)for(let I=0;I<2*(b-w)-1;I++){let R=Math.floor(I/2);I%2===0?(f(g[w][R+1]),f(g[w+1][R]),f(g[w][R])):(f(g[w][R+1]),f(g[w+1][R+1]),f(g[w+1][R]))}}function c(M){let y=new U;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let M=new U;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let v=m(M)/2/Math.PI+.5,S=x(M)/Math.PI+.5;o.push(v,1-S)}d(),u()}function u(){for(let M=0;M<o.length;M+=6){let y=o[M+0],v=o[M+2],S=o[M+4],b=Math.max(y,v,S),g=Math.min(y,v,S);b>.9&&g<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,y){let v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function d(){let M=new U,y=new U,v=new U,S=new U,b=new rt,g=new rt,w=new rt;for(let I=0,R=0;I<r.length;I+=9,R+=6){M.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),b.set(o[R+0],o[R+1]),g.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),S.copy(M).add(y).add(v).divideScalar(3);let C=m(S);_(b,R+0,M,C),_(g,R+2,y,C),_(w,R+4,v,C)}}function _(M,y,v,S){S<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=S/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Ca=class n extends vo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new rt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],o=[],a=new U,l=new Ee;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(he(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(he(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_o=class extends pi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uc=class extends _o{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function t0(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var hp=new U,up=new U,mf=new t0,gf=new t0,xf=new t0,yo=class extends pi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(up.subVectors(s[0],s[1]).add(s[0]),c=up);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(hp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hp),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),d<1e-4&&(d=_),m<1e-4&&(m=_),mf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,_,m),gf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,_,m),xf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,_,m)}else this.curveType==="catmullrom"&&(mf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),gf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),xf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(mf.calc(l),gf.calc(l),xf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function g1(n,t){let e=1-n;return e*e*t}function x1(n,t){return 2*(1-n)*n*t}function v1(n,t){return n*n*t}function da(n,t,e,i){return g1(n,t)+x1(n,e)+v1(n,i)}function _1(n,t){let e=1-n;return e*e*e*t}function y1(n,t){let e=1-n;return 3*e*e*n*t}function b1(n,t){return 3*(1-n)*n*n*t}function M1(n,t){return n*n*n*t}function pa(n,t,e,i,s){return _1(n,t)+y1(n,e)+b1(n,i)+M1(n,s)}var Pa=class extends pi{constructor(t=new rt,e=new rt,i=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new rt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(pa(t,s.x,r.x,o.x,a.x),pa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oc=class extends pi{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(pa(t,s.x,r.x,o.x,a.x),pa(t,s.y,r.y,o.y,a.y),pa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends pi{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bc=class extends pi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends pi{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(da(t,s.x,r.x,o.x),da(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends pi{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(da(t,s.x,r.x,o.x),da(t,s.y,r.y,o.y),da(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(fp(a,l.x,c.x,h.x,u.x),fp(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},zc=Object.freeze({__proto__:null,ArcCurve:Uc,CatmullRomCurve3:yo,CubicBezierCurve:Pa,CubicBezierCurve3:Oc,EllipseCurve:_o,LineCurve:Ia,LineCurve3:Bc,QuadraticBezierCurve:Da,QuadraticBezierCurve3:La,SplineCurve:Na}),kc=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new zc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fa=class extends kc{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ia(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Da(this.currentPoint.clone(),new rt(t,e),new rt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Pa(this.currentPoint.clone(),new rt(t,e),new rt(i,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Na(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new _o(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bo=class extends Fa{constructor(t){super(t),this.uuid=Po(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Fa().fromJSON(s))}return this}};function S1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=om(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=R1(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let p=n[f],d=n[f+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ua(r,o,e,a,l,c,0),o}function om(n,t,e,i,s){let r;if(s===z1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=dp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=dp(o/i|0,n[o],n[o+1],r);return r&&Mo(r,r.next)&&(Ba(r),r=r.next),r}function xr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Mo(e,e.next)||sn(e.prev,e,e.next)===0)){if(Ba(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ua(n,t,e,i,s,r,o){if(!n)return;!o&&r&&L1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?E1(n,i,s,r):w1(n)){t.push(l.i,n.i,c.i),Ba(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=T1(xr(n),t),Ua(n,t,e,i,s,r,2)):o===2&&A1(n,t,e,i,s,r):Ua(xr(n),t,e,i,s,r,1);break}}}function w1(n){let t=n.prev,e=n,i=n.next;if(sn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),d=i.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&ua(s,a,r,l,o,c,d.x,d.y)&&sn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function E1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),d=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),x=wf(p,d,t,e,i),M=wf(_,m,t,e,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=x&&v&&v.z<=M;){if(y.x>=p&&y.x<=_&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&ua(a,h,l,u,c,f,y.x,y.y)&&sn(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=_&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&ua(a,h,l,u,c,f,v.x,v.y)&&sn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=x;){if(y.x>=p&&y.x<=_&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&ua(a,h,l,u,c,f,y.x,y.y)&&sn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=p&&v.x<=_&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&ua(a,h,l,u,c,f,v.x,v.y)&&sn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function T1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Mo(i,s)&&lm(i,e,e.next,s)&&Oa(i,s)&&Oa(s,i)&&(t.push(i.i,e.i,s.i),Ba(e),Ba(e.next),e=n=s),e=e.next}while(e!==n);return xr(e)}function A1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&U1(o,a)){let l=cm(o,a);o=xr(o,o.next),l=xr(l,l.next),Ua(o,t,e,i,s,r,0),Ua(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function R1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=om(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(F1(c))}s.sort(C1);for(let r=0;r<s.length;r++)e=P1(s[r],e);return e}function C1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function P1(n,t){let e=I1(n,t);if(!e)return t;let i=cm(e,n);return xr(i,i.next),xr(e,e.next)}function I1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Mo(n,e))return e;do{if(Mo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&am(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Oa(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&D1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function D1(n,t){return sn(n.prev,n,t.prev)<0&&sn(t.next,n,n.next)<0}function L1(n,t,e,i){let s=n;do s.z===0&&(s.z=wf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,N1(s)}function N1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function wf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function F1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function am(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ua(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&am(n,t,e,i,s,r,o,a)}function U1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!O1(n,t)&&(Oa(n,t)&&Oa(t,n)&&B1(n,t)&&(sn(n.prev,n,t.prev)||sn(n,t.prev,t))||Mo(n,t)&&sn(n.prev,n,n.next)>0&&sn(t.prev,t,t.next)>0)}function sn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Mo(n,t){return n.x===t.x&&n.y===t.y}function lm(n,t,e,i){let s=pc(sn(n,t,e)),r=pc(sn(n,t,i)),o=pc(sn(e,i,n)),a=pc(sn(e,i,t));return!!(s!==r&&o!==a||s===0&&dc(n,e,t)||r===0&&dc(n,i,t)||o===0&&dc(e,n,i)||a===0&&dc(e,t,i))}function dc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function pc(n){return n>0?1:n<0?-1:0}function O1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&lm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Oa(n,t){return sn(n.prev,n,n.next)<0?sn(n,t,n.next)>=0&&sn(n,n.prev,t)>=0:sn(n,t,n.prev)<0||sn(n,n.next,t)<0}function B1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function cm(n,t){let e=Ef(n.i,n.x,n.y),i=Ef(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function dp(n,t,e,i){let s=Ef(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ba(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ef(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function z1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Tf=class{static triangulate(t,e,i=2){return S1(t,e,i)}},fr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pp(t),mp(i,t);let o=t.length;e.forEach(pp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,mp(i,e[l]);let a=Tf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function mp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var za=class n extends Te{constructor(t=new bo([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:k1,y,v=!1,S,b,g,w;if(x){y=x.getSpacedPoints(h),v=!0,f=!1;let et=x.isCatmullRomCurve3?x.closed:!1;S=x.computeFrenetFrames(h,et),b=new U,g=new U,w=new U}f||(m=0,p=0,d=0,_=0);let I=a.extractPoints(c),R=I.shape,C=I.holes;if(!fr.isClockWise(R)){R=R.reverse();for(let et=0,dt=C.length;et<dt;et++){let ht=C[et];fr.isClockWise(ht)&&(C[et]=ht.reverse())}}function z(et){let ht=10000000000000001e-36,Rt=et[0];for(let bt=1;bt<=et.length;bt++){let ne=bt%et.length,zt=et[ne],de=zt.x-Rt.x,me=zt.y-Rt.y,Re=de*de+me*me,B=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Rt.x),Math.abs(Rt.y)),pn=ht*B*B;if(Re<=pn){et.splice(ne,1),bt--;continue}Rt=zt}}z(R),C.forEach(z);let L=C.length,k=R;for(let et=0;et<L;et++){let dt=C[et];R=R.concat(dt)}function X(et,dt,ht){return dt||Jt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,ht)}let G=R.length;function it(et,dt,ht){let Rt,bt,ne,zt=et.x-dt.x,de=et.y-dt.y,me=ht.x-et.x,Re=ht.y-et.y,B=zt*zt+de*de,pn=zt*Re-de*me;if(Math.abs(pn)>Number.EPSILON){let ce=Math.sqrt(B),Ve=Math.sqrt(me*me+Re*Re),vt=dt.x-de/ce,cn=dt.y+zt/ce,qt=ht.x-Re/Ve,jt=ht.y+me/Ve,P=((qt-vt)*Re-(jt-cn)*me)/(zt*Re-de*me);Rt=vt+zt*P-et.x,bt=cn+de*P-et.y;let E=Rt*Rt+bt*bt;if(E<=2)return new rt(Rt,bt);ne=Math.sqrt(E/2)}else{let ce=!1;zt>Number.EPSILON?me>Number.EPSILON&&(ce=!0):zt<-Number.EPSILON?me<-Number.EPSILON&&(ce=!0):Math.sign(de)===Math.sign(Re)&&(ce=!0),ce?(Rt=-de,bt=zt,ne=Math.sqrt(B)):(Rt=zt,bt=de,ne=Math.sqrt(B/2))}return new rt(Rt/ne,bt/ne)}let Y=[];for(let et=0,dt=k.length,ht=dt-1,Rt=et+1;et<dt;et++,ht++,Rt++)ht===dt&&(ht=0),Rt===dt&&(Rt=0),Y[et]=it(k[et],k[ht],k[Rt]);let Q=[],nt,Tt=Y.concat();for(let et=0,dt=L;et<dt;et++){let ht=C[et];nt=[];for(let Rt=0,bt=ht.length,ne=bt-1,zt=Rt+1;Rt<bt;Rt++,ne++,zt++)ne===bt&&(ne=0),zt===bt&&(zt=0),nt[Rt]=it(ht[Rt],ht[ne],ht[zt]);Q.push(nt),Tt=Tt.concat(nt)}let Pt;if(m===0)Pt=fr.triangulateShape(k,C);else{let et=[],dt=[];for(let ht=0;ht<m;ht++){let Rt=ht/m,bt=p*Math.cos(Rt*Math.PI/2),ne=d*Math.sin(Rt*Math.PI/2)+_;for(let zt=0,de=k.length;zt<de;zt++){let me=X(k[zt],Y[zt],ne);Xt(me.x,me.y,-bt),Rt===0&&et.push(me)}for(let zt=0,de=L;zt<de;zt++){let me=C[zt];nt=Q[zt];let Re=[];for(let B=0,pn=me.length;B<pn;B++){let ce=X(me[B],nt[B],ne);Xt(ce.x,ce.y,-bt),Rt===0&&Re.push(ce)}Rt===0&&dt.push(Re)}}Pt=fr.triangulateShape(et,dt)}let Z=Pt.length,xt=d+_;for(let et=0;et<G;et++){let dt=f?X(R[et],Tt[et],xt):R[et];v?(g.copy(S.normals[0]).multiplyScalar(dt.x),b.copy(S.binormals[0]).multiplyScalar(dt.y),w.copy(y[0]).add(g).add(b),Xt(w.x,w.y,w.z)):Xt(dt.x,dt.y,0)}for(let et=1;et<=h;et++)for(let dt=0;dt<G;dt++){let ht=f?X(R[dt],Tt[dt],xt):R[dt];v?(g.copy(S.normals[et]).multiplyScalar(ht.x),b.copy(S.binormals[et]).multiplyScalar(ht.y),w.copy(y[et]).add(g).add(b),Xt(w.x,w.y,w.z)):Xt(ht.x,ht.y,u/h*et)}for(let et=m-1;et>=0;et--){let dt=et/m,ht=p*Math.cos(dt*Math.PI/2),Rt=d*Math.sin(dt*Math.PI/2)+_;for(let bt=0,ne=k.length;bt<ne;bt++){let zt=X(k[bt],Y[bt],Rt);Xt(zt.x,zt.y,u+ht)}for(let bt=0,ne=C.length;bt<ne;bt++){let zt=C[bt];nt=Q[bt];for(let de=0,me=zt.length;de<me;de++){let Re=X(zt[de],nt[de],Rt);v?Xt(Re.x,Re.y+y[h-1].y,y[h-1].x+ht):Xt(Re.x,Re.y,u+ht)}}}It(),Wt();function It(){let et=s.length/3;if(f){let dt=0,ht=G*dt;for(let Rt=0;Rt<Z;Rt++){let bt=Pt[Rt];Ke(bt[2]+ht,bt[1]+ht,bt[0]+ht)}dt=h+m*2,ht=G*dt;for(let Rt=0;Rt<Z;Rt++){let bt=Pt[Rt];Ke(bt[0]+ht,bt[1]+ht,bt[2]+ht)}}else{for(let dt=0;dt<Z;dt++){let ht=Pt[dt];Ke(ht[2],ht[1],ht[0])}for(let dt=0;dt<Z;dt++){let ht=Pt[dt];Ke(ht[0]+G*h,ht[1]+G*h,ht[2]+G*h)}}i.addGroup(et,s.length/3-et,0)}function Wt(){let et=s.length/3,dt=0;Mt(k,dt),dt+=k.length;for(let ht=0,Rt=C.length;ht<Rt;ht++){let bt=C[ht];Mt(bt,dt),dt+=bt.length}i.addGroup(et,s.length/3-et,1)}function Mt(et,dt){let ht=et.length;for(;--ht>=0;){let Rt=ht,bt=ht-1;bt<0&&(bt=et.length-1);for(let ne=0,zt=h+m*2;ne<zt;ne++){let de=G*ne,me=G*(ne+1),Re=dt+Rt+de,B=dt+bt+de,pn=dt+bt+me,ce=dt+Rt+me;Yt(Re,B,pn,ce)}}}function Xt(et,dt,ht){l.push(et),l.push(dt),l.push(ht)}function Ke(et,dt,ht){oe(et),oe(dt),oe(ht);let Rt=s.length/3,bt=M.generateTopUV(i,s,Rt-3,Rt-2,Rt-1);fe(bt[0]),fe(bt[1]),fe(bt[2])}function Yt(et,dt,ht,Rt){oe(et),oe(dt),oe(Rt),oe(dt),oe(ht),oe(Rt);let bt=s.length/3,ne=M.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);fe(ne[0]),fe(ne[1]),fe(ne[3]),fe(ne[1]),fe(ne[2]),fe(ne[3])}function oe(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function fe(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return G1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new zc[s.type]().fromJSON(s)),new n(i,t.options)}},k1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(f,1-d),new rt(_,1-x)]:[new rt(a,1-l),new rt(h,1-u),new rt(p,1-d),new rt(m,1-x)]}};function G1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gs=class n extends vo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},vr=class n extends Te{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,f=new rt,p=new U,d=new U,_=new U,m=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,p.x=x*1,p.y=-m,p.z=x*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,p.x=x*1,p.y=-m,p.z=x*0,d.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(d)}for(let M=0;M<=e;M++){let y=i+M*h*s,v=Math.sin(y),S=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*S,o.push(u.x,u.y,u.z),f.x=M/e,f.y=b/(t.length-1),a.push(f.x,f.y);let g=l[3*b+0]*v,w=l[3*b+1],I=l[3*b+0]*S;c.push(g,w,I)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){let v=y+M*t.length,S=v,b=v+t.length,g=v+t.length+1,w=v+1;r.push(S,b,w),r.push(g,w,b)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Ti=class n extends vo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},mi=class n extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],d=[],_=[],m=[];for(let x=0;x<h;x++){let M=x*f-o;for(let y=0;y<c;y++){let v=y*u-r;d.push(v,-M,0),_.push(0,0,1),m.push(y/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let y=M+c*x,v=M+c*(x+1),S=M+1+c*(x+1),b=M+1+c*x;p.push(y,v,b),p.push(v,S,b)}this.setIndex(p),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var gi=class n extends Te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,f=new U,p=[],d=[],_=[],m=[];for(let x=0;x<=i;x++){let M=[],y=x/i,v=o+y*a,S=t*Math.cos(v),b=Math.sqrt(t*t-S*S),g=0;x===0&&o===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let I=w/e,R=s+I*r;u.x=-b*Math.cos(R),u.y=S,u.z=b*Math.sin(R),d.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(I+g,1-y),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let y=h[x][M+1],v=h[x][M],S=h[x+1][M],b=h[x+1][M+1];(x!==0||o>0)&&p.push(y,v,b),(x!==i-1||l<Math.PI)&&p.push(v,S,b)}this.setIndex(p),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ka=class n extends Te{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new U,p=new U,d=new U;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let x=0;x<=s;x++){let M=x/s*r;p.x=(t+e*Math.cos(m))*Math.cos(M),p.y=(t+e*Math.cos(m))*Math.sin(M),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(x/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,y=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(x,M,v),l.push(M,y,v)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ga=class n extends Te{constructor(t=new La(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new rt,h=new U,u=[],f=[],p=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(p,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),M(),x()}function m(y){h=t.getPointAt(y/e,h);let v=o.normals[y],S=o.binormals[y];for(let b=0;b<=s;b++){let g=b/s*Math.PI*2,w=Math.sin(g),I=-Math.cos(g);l.x=I*v.x+w*S.x,l.y=I*v.y+w*S.y,l.z=I*v.z+w*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let S=(s+1)*(y-1)+(v-1),b=(s+1)*y+(v-1),g=(s+1)*y+v,w=(s+1)*(y-1)+v;d.push(S,b,w),d.push(b,g,w)}}function M(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new zc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(gp(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(gp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Hn(n){let t={};for(let e=0;e<n.length;e++){let i=Cr(n[e]);for(let s in i)t[s]=i[s]}return t}function gp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function H1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function e0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var hm={clone:Cr,merge:Hn},V1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V1,this.fragmentShader=W1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cr(t.uniforms),this.uniformsGroups=H1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gc=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gs=class extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _r=class extends ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=nh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hc=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vc=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function oo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function mc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Hs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wc=class extends Hs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yf,endingEnd:yf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bf:r=t,a=2*e-i;break;case Mf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bf:o=t,l=2*i-e;break;case Mf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(i-e)/(s-e),_=d*d,m=_*d,x=-f*m+2*f*_-f*d,M=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*d+1,y=(-1-p)*m+(1.5+p)*_+.5*d,v=p*m-p*_;for(let S=0;S!==a;++S)r[S]=x*o[h+S]+M*o[c+S]+y*o[l+S]+v*o[u+S];return r}},Xc=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},qc=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yc=class extends Hs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(i-e)/(s-e),_=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*d;return r}let f=a*2,p=t-1;for(let d=0;d!==a;++d){let _=o[c+d],m=o[l+d],x=p*f+d*2,M=u[x],y=u[x+1],v=t*f+d*2,S=h[v],b=h[v+1],g=q1(i,e,M,S,s);r[d]=um(g,_,y,b,m)}return r}};function um(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function X1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function q1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=um(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=X1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oo(e,this.TimeBufferType),this.values=oo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:oo(t.times,Array),values:oo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),mc(t.settings)&&(i.settings={inTangents:oo(t.settings.inTangents,Array),outTangents:oo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ma:e=this.InterpolantFactoryMethodDiscrete;break;case Rc:e=this.InterpolantFactoryMethodLinear;break;case vc:e=this.InterpolantFactoryMethodSmooth;break;case _f:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return vc;case this.InterpolantFactoryMethodBezier:return _f}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;mc(this.settings)&&(xp(this.settings.inTangents,t),xp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;mc(this.settings)&&(vp(this.settings.inTangents,t),vp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Yx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let d=0;d!==i;++d){let _=e[u+d];if(_!==e[f+d]||_!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,mc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function vp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Rc;var Vs=class extends xi{constructor(t,e,i){super(t,e,i)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=ma;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};$c.prototype.ValueTypeName="color";var Zc=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};Zc.prototype.ValueTypeName="number";var Jc=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ti.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ha=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends xi{constructor(t,e,i){super(t,e,i)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=ma;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};jc.prototype.ValueTypeName="vector";var Qc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fm=new Qc,Kc=class{constructor(t){this.manager=t!==void 0?t:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Va=class extends So{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},vf=new Ee,_p=new U,yp=new U,Wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_p.setFromMatrixPosition(t.matrixWorld),e.position.copy(_p),yp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){vf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(vf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===fo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(vf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gc=new U,xc=new ti,Ji=new U,Xa=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gc,xc,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,xc,Ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(gc,xc,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,xc,Ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new U,bp=new rt,Mp=new rt,Gn=class extends Xa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cc*2*Math.atan(Math.tan(Yu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Os.x,Os.y).multiplyScalar(-t/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Os.x,Os.y).multiplyScalar(-t/Os.z)}getViewSize(t,e){return this.getViewBounds(t,bp,Mp),e.subVectors(Mp,bp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Af=class extends Wa{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},yr=class extends So{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Af}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},br=class extends Xa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rf=class extends Wa{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qa=class extends So{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Rf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Mr=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ao=-90,lo=1,wo=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(ao,lo,t,e);s.layers=this.layers,this.add(s);let r=new Gn(ao,lo,t,e);r.layers=this.layers,this.add(r);let o=new Gn(ao,lo,t,e);o.layers=this.layers,this.add(o);let a=new Gn(ao,lo,t,e);a.layers=this.layers,this.add(a);let l=new Gn(ao,lo,t,e);l.layers=this.layers,this.add(l);let c=new Gn(ao,lo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},th=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var n0="\\[\\]\\.:\\/",Y1=new RegExp("["+n0+"]","g"),i0="[^"+n0+"]",$1="[^"+n0.replace("\\.","")+"]",Z1=/((?:WC+[\/:])*)/.source.replace("WC",i0),J1=/(WCOD+)?/.source.replace("WCOD",$1),j1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",i0),Q1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",i0),K1=new RegExp("^"+Z1+J1+j1+Q1+"$"),tv=["material","materials","bones","map"],Cf=class{constructor(t,e,i){let s=i||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},tn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Y1,"")}static parseTrackName(t){let e=K1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Cf;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZS=new Float32Array(1);var c0=class c0{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};c0.prototype.isMatrix2=!0;var Pf=c0;function s0(n,t,e,i){let s=ev(i);switch(e){case qf:return n*t;case ch:return n*t/s.components*s.byteLength;case hh:return n*t/s.components*s.byteLength;case qs:return n*t*2/s.components*s.byteLength;case uh:return n*t*2/s.components*s.byteLength;case Yf:return n*t*3/s.components*s.byteLength;case vi:return n*t*4/s.components*s.byteLength;case fh:return n*t*4/s.components*s.byteLength;case Ja:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qa:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ph:case gh:return Math.max(n,16)*Math.max(t,8)/4;case dh:case mh:return Math.max(n,8)*Math.max(t,8)/2;case xh:case vh:case yh:case bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _h:case tl:case Mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Th:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Oh:case Bh:case zh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kh:case Gh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case el:case Hh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ev(n){switch(n){case ii:case Hf:return{byteLength:1,components:1};case Co:case Vf:case si:return{byteLength:2,components:1};case ah:case lh:return{byteLength:2,components:4};case Vi:case oh:case Ri:return{byteLength:4,components:1};case Wf:case Xf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Nm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function cv(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<u.length;p++){let d=u[f],_=u[p];_.start<=d.start+d.count+1?d.count=Math.max(d.count,_.start+_.count-d.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,d=u.length;p<d;p++){let _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uv=`#ifdef USE_ALPHAHASH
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
#endif`,fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gv=`#ifdef USE_AOMAP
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
#endif`,xv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vv=`#ifdef USE_BATCHING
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
#endif`,_v=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sv=`#ifdef USE_IRIDESCENCE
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
#endif`,wv=`#ifdef USE_BUMPMAP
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
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lv=`#define PI 3.141592653589793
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
} // validated`,Nv=`vec3 transformedNormal = objectNormal;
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
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ov=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",kv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Wv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jv=`#ifdef USE_GRADIENTMAP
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
}`,jv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e_=`#ifdef USE_ENVMAP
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
#endif`,n_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o_=`PhysicalMaterial material;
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
#endif`,a_=`uniform sampler2D dfgLUT;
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
}`,l_=`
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
#endif`,c_=`#if defined( RE_IndirectDiffuse )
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,__=`#if defined( USE_POINTS_UV )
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
#endif`,y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S_=`#if defined( USE_MORPHCOLORS )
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
#endif`,w_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`#ifdef USE_MORPHTARGETS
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
#endif`,T_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D_=`#ifdef USE_NORMALMAP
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
#endif`,L_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,j_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,K_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#ifdef USE_TRANSMISSION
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hy=`uniform sampler2D t2D;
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`uniform float backgroundBlurriness;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`#include <common>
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
}`,gy=`#if DEPTH_PACKING == 3200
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
}`,xy=`#define DISTANCE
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
}`,vy=`#define DISTANCE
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`uniform float scale;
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
}`,My=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ey=`#define LAMBERT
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
}`,Ty=`#define LAMBERT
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
}`,Ay=`#define MATCAP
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
}`,Ry=`#define MATCAP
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
}`,Cy=`#define NORMAL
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
}`,Py=`#define NORMAL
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
}`,Iy=`#define PHONG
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
}`,Dy=`#define PHONG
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
}`,Ly=`#define STANDARD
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
}`,Ny=`#define STANDARD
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
}`,Fy=`#define TOON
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
}`,Uy=`#define TOON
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
}`,Oy=`uniform float size;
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
}`,By=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,ky=`uniform vec3 color;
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
}`,Gy=`uniform float rotation;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:hv,alphahash_pars_fragment:uv,alphamap_fragment:fv,alphamap_pars_fragment:dv,alphatest_fragment:pv,alphatest_pars_fragment:mv,aomap_fragment:gv,aomap_pars_fragment:xv,batching_pars_vertex:vv,batching_vertex:_v,begin_vertex:yv,beginnormal_vertex:bv,bsdfs:Mv,iridescence_fragment:Sv,bumpmap_pars_fragment:wv,clipping_planes_fragment:Ev,clipping_planes_pars_fragment:Tv,clipping_planes_pars_vertex:Av,clipping_planes_vertex:Rv,color_fragment:Cv,color_pars_fragment:Pv,color_pars_vertex:Iv,color_vertex:Dv,common:Lv,defaultnormal_vertex:Nv,displacementmap_pars_vertex:Fv,displacementmap_vertex:Uv,emissivemap_fragment:Ov,emissivemap_pars_fragment:Bv,colorspace_fragment:zv,colorspace_pars_fragment:kv,envmap_fragment:Gv,envmap_common_pars_fragment:Hv,envmap_pars_fragment:Vv,envmap_pars_vertex:Wv,envmap_physical_pars_fragment:e_,envmap_vertex:Xv,fog_vertex:qv,fog_pars_vertex:Yv,fog_fragment:$v,fog_pars_fragment:Zv,gradientmap_pars_fragment:Jv,lightmap_pars_fragment:jv,lights_lambert_fragment:Qv,lights_lambert_pars_fragment:Kv,lights_pars_begin:t_,lights_toon_fragment:n_,lights_toon_pars_fragment:i_,lights_phong_fragment:s_,lights_phong_pars_fragment:r_,lights_physical_fragment:o_,lights_physical_pars_fragment:a_,lights_fragment_begin:l_,lights_fragment_maps:c_,lights_fragment_end:h_,lightprobes_pars_fragment:u_,logdepthbuf_fragment:f_,logdepthbuf_pars_fragment:d_,logdepthbuf_pars_vertex:p_,logdepthbuf_vertex:m_,map_fragment:g_,map_pars_fragment:x_,map_particle_fragment:v_,map_particle_pars_fragment:__,metalnessmap_fragment:y_,metalnessmap_pars_fragment:b_,morphinstance_vertex:M_,morphcolor_vertex:S_,morphnormal_vertex:w_,morphtarget_pars_vertex:E_,morphtarget_vertex:T_,normal_fragment_begin:A_,normal_fragment_maps:R_,normal_pars_fragment:C_,normal_pars_vertex:P_,normal_vertex:I_,normalmap_pars_fragment:D_,clearcoat_normal_fragment_begin:L_,clearcoat_normal_fragment_maps:N_,clearcoat_pars_fragment:F_,iridescence_pars_fragment:U_,opaque_fragment:O_,packing:B_,premultiplied_alpha_fragment:z_,project_vertex:k_,dithering_fragment:G_,dithering_pars_fragment:H_,roughnessmap_fragment:V_,roughnessmap_pars_fragment:W_,shadowmap_pars_fragment:X_,shadowmap_pars_vertex:q_,shadowmap_vertex:Y_,shadowmask_pars_fragment:$_,skinbase_vertex:Z_,skinning_pars_vertex:J_,skinning_vertex:j_,skinnormal_vertex:Q_,specularmap_fragment:K_,specularmap_pars_fragment:ty,tonemapping_fragment:ey,tonemapping_pars_fragment:ny,transmission_fragment:iy,transmission_pars_fragment:sy,uv_pars_fragment:ry,uv_pars_vertex:oy,uv_vertex:ay,worldpos_vertex:ly,background_vert:cy,background_frag:hy,backgroundCube_vert:uy,backgroundCube_frag:fy,cube_vert:dy,cube_frag:py,depth_vert:my,depth_frag:gy,distance_vert:xy,distance_frag:vy,equirect_vert:_y,equirect_frag:yy,linedashed_vert:by,linedashed_frag:My,meshbasic_vert:Sy,meshbasic_frag:wy,meshlambert_vert:Ey,meshlambert_frag:Ty,meshmatcap_vert:Ay,meshmatcap_frag:Ry,meshnormal_vert:Cy,meshnormal_frag:Py,meshphong_vert:Iy,meshphong_frag:Dy,meshphysical_vert:Ly,meshphysical_frag:Ny,meshtoon_vert:Fy,meshtoon_frag:Uy,points_vert:Oy,points_frag:By,shadow_vert:zy,shadow_frag:ky,sprite_vert:Gy,sprite_frag:Hy},wt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},is={basic:{uniforms:Hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Hn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Hn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Hn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Hn([wt.points,wt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Hn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Hn([wt.common,wt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Hn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Hn([wt.sprite,wt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Hn([wt.common,wt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Hn([wt.lights,wt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};is.physical={uniforms:Hn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Wh={r:0,b:0,g:0},Vy=new Ee,Fm=new Kt;Fm.set(-1,0,0,0,1,0,0,0,1);function Wy(n,t,e,i,s,r){let o=new Ft(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function p(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let v=M.backgroundBlurriness>0;y=t.get(y,v)}return y}function d(M){let y=!1,v=p(M);v===null?m(o,a):v&&v.isColor&&(m(v,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,y){let v=p(y);v&&v.isCubeTexture?(c===void 0&&(c=new Xe(new ks(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Cr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fm),c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Ue,(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Xe(new mi(2,2),new xn({name:"BackgroundMaterial",uniforms:Cr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ve.getTransfer(v.colorSpace)!==Ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,y){M.getRGB(Wh,e0(n)),e.buffers.color.setClear(Wh.r,Wh.g,Wh.b,y,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:d,addToRenderList:_,dispose:x}}function Xy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(C,N,z,L,k){let X=!1,G=u(C,L,z,N);r!==G&&(r=G,c(r.object)),X=p(C,L,z,k),X&&d(C,L,z,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(C,N,z,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,N,z,L){let k=L.wireframe===!0,X=i[N.id];X===void 0&&(X={},i[N.id]=X);let G=C.isInstancedMesh===!0?C.id:0,it=X[G];it===void 0&&(it={},X[G]=it);let Y=it[z.id];Y===void 0&&(Y={},it[z.id]=Y);let Q=Y[k];return Q===void 0&&(Q=f(l()),Y[k]=Q),Q}function f(C){let N=[],z=[],L=[];for(let k=0;k<e;k++)N[k]=0,z[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:L,object:C,attributes:{},index:null}}function p(C,N,z,L){let k=r.attributes,X=N.attributes,G=0,it=z.getAttributes();for(let Y in it)if(it[Y].location>=0){let nt=k[Y],Tt=X[Y];if(Tt===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(Tt=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(Tt=C.instanceColor)),nt===void 0||nt.attribute!==Tt||Tt&&nt.data!==Tt.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function d(C,N,z,L){let k={},X=N.attributes,G=0,it=z.getAttributes();for(let Y in it)if(it[Y].location>=0){let nt=X[Y];nt===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor));let Tt={};Tt.attribute=nt,nt&&nt.data&&(Tt.data=nt.data),k[Y]=Tt,G++}r.attributes=k,r.attributesNum=G,r.index=L}function _(){let C=r.newAttributes;for(let N=0,z=C.length;N<z;N++)C[N]=0}function m(C){x(C,0)}function x(C,N){let z=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;z[C]=1,L[C]===0&&(n.enableVertexAttribArray(C),L[C]=1),k[C]!==N&&(n.vertexAttribDivisor(C,N),k[C]=N)}function M(){let C=r.newAttributes,N=r.enabledAttributes;for(let z=0,L=N.length;z<L;z++)N[z]!==C[z]&&(n.disableVertexAttribArray(z),N[z]=0)}function y(C,N,z,L,k,X,G){G===!0?n.vertexAttribIPointer(C,N,z,k,X):n.vertexAttribPointer(C,N,z,L,k,X)}function v(C,N,z,L){_();let k=L.attributes,X=z.getAttributes(),G=N.defaultAttributeValues;for(let it in X){let Y=X[it];if(Y.location>=0){let Q=k[it];if(Q===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let nt=Q.normalized,Tt=Q.itemSize,Pt=t.get(Q);if(Pt===void 0)continue;let Z=Pt.buffer,xt=Pt.type,It=Pt.bytesPerElement,Wt=xt===n.INT||xt===n.UNSIGNED_INT||Q.gpuType===oh;if(Q.isInterleavedBufferAttribute){let Mt=Q.data,Xt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ke=Q.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Yt=0;Yt<Y.locationSize;Yt++)x(Y.location+Yt,Mt.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Yt=0;Yt<Y.locationSize;Yt++)m(Y.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Yt=0;Yt<Y.locationSize;Yt++)y(Y.location+Yt,Tt/Y.locationSize,xt,nt,Xt*It,(Ke+Tt/Y.locationSize*Yt)*It,Wt)}else{if(Q.isInstancedBufferAttribute){for(let Mt=0;Mt<Y.locationSize;Mt++)x(Y.location+Mt,Q.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Mt=0;Mt<Y.locationSize;Mt++)m(Y.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Mt=0;Mt<Y.locationSize;Mt++)y(Y.location+Mt,Tt/Y.locationSize,xt,nt,Tt*It,Tt/Y.locationSize*Mt*It,Wt)}}else if(G!==void 0){let nt=G[it];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(Y.location,nt);break;case 3:n.vertexAttrib3fv(Y.location,nt);break;case 4:n.vertexAttrib4fv(Y.location,nt);break;default:n.vertexAttrib1fv(Y.location,nt)}}}}M()}function S(){I();for(let C in i){let N=i[C];for(let z in N){let L=N[z];for(let k in L){let X=L[k];for(let G in X)h(X[G].object),delete X[G];delete L[k]}}delete i[C]}}function b(C){if(i[C.id]===void 0)return;let N=i[C.id];for(let z in N){let L=N[z];for(let k in L){let X=L[k];for(let G in X)h(X[G].object),delete X[G];delete L[k]}}delete i[C.id]}function g(C){for(let N in i){let z=i[N];for(let L in z){let k=z[L];if(k[C.id]===void 0)continue;let X=k[C.id];for(let G in X)h(X[G].object),delete X[G];delete k[C.id]}}}function w(C){for(let N in i){let z=i[N],L=C.isInstancedMesh===!0?C.id:0,k=z[L];if(k!==void 0){for(let X in k){let G=k[X];for(let it in G)h(G[it].object),delete G[it];delete k[X]}delete z[L],Object.keys(z).length===0&&delete i[N]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function qy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Yy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==vi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let w=g===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ii&&g!==Ri&&!w&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,maxSamples:S,samples:b}}function $y(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Bi,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,x=n.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,y=M*4,v=x.clippingState||null;l.value=v,v=h(d,f,y,p);for(let S=0;S!==y;++S)v[S]=e[S];x.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,d){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,d!==!0||m===null){let x=p+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,v=p;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var rl=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:wr});r.uniforms.tEquirect.value=e;let o=new Xe(s,r),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Un),new wo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},dm=256,Zy=3,Jy=20,Um=256,Om=16,jy=3,Qy=new U,Ky=new Ft,Do=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wo(1,10,null),this._boxMesh=new Xe(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Qy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Ky));let m=new wo(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dm,sm(t))}_fromTexture(t,e){t.mapping===Ar||t.mapping===Ro?this._setSize(t.image.length===0?dm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=pm(t,!1,!1),i=Math.log2(t)-Zy;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ar||t.mapping===Ro?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t2(),this._integrationMaterial=e2());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Om);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-jy)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Um*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=n2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function pm(n,t,e){return new rl(n,{minFilter:Hi,generateMipmaps:t,type:si,colorSpace:ga,depthBuffer:e})}function ol(n,t,e){return new xn({name:n,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:bn,blending:wr,depthTest:!1,depthWrite:!1})}function t2(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Um}u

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
	`)}function e2(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Om}},`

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
	`)}function n2(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jy}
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
	`)}function mm(){return ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gm(){return ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function i2(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===ih||p===sh)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let _=new rl(d.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===ih||p===sh,_=p===Ar||p===Ro;if(d||_){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new Do(n)),m=d?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let M=f.image;return d&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Do(n)),m=d?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,p){return p===ih?f.mapping=Ar:p===sh&&(f.mapping=Ro),f}function l(f){let p=0,d=6;for(let _=0;_<d;_++)f[_]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function s2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fa("WebGLRenderer: "+i+" extension not supported."),s}}}function r2(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function u(d){let _=d.index,m=d.attributes.position,x=0;if(m===void 0)return;let M=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?Sa:Ma,v=new y(Math.ceil(M/3)*6,1),S=v.array;if(_!==null){let g=_.array;x=_.version;for(let w=0,I=0;w<M;w+=3){let R=g[w+0],C=g[w+1],N=g[w+2];S[I++]=R,S[I++]=C,S[I++]=C,S[I++]=N,S[I++]=N,S[I++]=R}}else{x=m.version;for(let g=0,w=0;g<M;g+=3){let I=g+0,R=g+1,C=g+2;S[w++]=I,S[w++]=R,S[w++]=R,S[w++]=C,S[w++]=C,S[w++]=I}}v.version=x;let b=r.get(d);b&&t.remove(b),r.set(d,v)}function f(d){let _=r.get(d);if(_){let m=d.index;m!==null&&_.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function o2(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,u*o,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function l2(n,t,e){let i=new WeakMap,s=new Ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let I=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;p===!0&&(y=1),d===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*S*4*u),g=new _a(b,v,S,u);g.type=Ri,g.needsUpdate=!0;let w=y*4;for(let R=0;R<u;R++){let C=m[R],N=x[R],z=M[R],L=v*S*4*R;for(let k=0;k<C.count;k++){let X=k*w;p===!0&&(s.fromBufferAttribute(C,k),b[L+X+0]=s.x,b[L+X+1]=s.y,b[L+X+2]=s.z,b[L+X+3]=0),d===!0&&(s.fromBufferAttribute(N,k),b[L+X+4]=s.x,b[L+X+5]=s.y,b[L+X+6]=s.z,b[L+X+7]=0),_===!0&&(s.fromBufferAttribute(z,k),b[L+X+8]=s.x,b[L+X+9]=s.y,b[L+X+10]=s.z,b[L+X+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new rt(v,S)},i.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function c2(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var h2={[Ff]:"LINEAR_TONE_MAPPING",[Uf]:"REINHARD_TONE_MAPPING",[Of]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[zf]:"AGX_TONE_MAPPING",[kf]:"NEUTRAL_TONE_MAPPING",[Bf]:"CUSTOM_TONE_MAPPING"};function u2(n,t,e,i,s,r){let o=new Dn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Te;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let u=new Gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xe(h,u),p=new br(-1,1,1,-1,0,1),d=null,_=null,m=!1,x,M=null,y=[],v=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),l!==null&&l.setSize(S,b);for(let g=0;g<y.length;g++){let w=y[g];w.setSize&&w.setSize(S,b)}},this.setEffects=function(S){y=S,v=y.length>0&&y[0].isRenderPass===!0;let b=o.width,g=o.height;y.length>0&&a===null&&(a=new Dn(b,g,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(b,g,{type:si,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&y.some(I=>I.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new ki(b,g),r===!0&&(c.format=xs,c.type=Rr)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let I=0;I<y.length;I++){let R=y[I];R.setSize&&R.setSize(b,g),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===Ai&&y.length===0)return!1;if(M=b,b!==null){let g=b.width,w=b.height;(o.width!==g||o.height!==w)&&this.setSize(g,w)}return v===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=Ai,!0},this.hasRenderPass=function(){return v},this.end=function(S,b){S.toneMapping=x,m=!0;let g=o,w=a;for(let I=0;I<y.length;I++){let R=y[I];R.enabled!==!1&&(R.render(S,w,g,b),R.needsSwap!==!1&&(g=w,w=w===a?l:a))}if(d!==S.outputColorSpace||_!==S.toneMapping){d=S.outputColorSpace,_=S.toneMapping,u.defines={},ve.getTransfer(d)===Ue&&(u.defines.SRGB_TRANSFER="");let I=h2[_];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,S.setRenderTarget(M),S.render(f,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Bm=new ei,zm=new ki(1,1),km=new Ta(1),Gm=new _a,Hm=new Dc,Vm=new Ea,xm=[],vm=[],_m=new Float32Array(16),ym=new Float32Array(9),bm=new Float32Array(4);function Lo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=xm[s];if(r===void 0&&(r=new Float32Array(s),xm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Yh(n,t){let e=vm[t];e===void 0&&(e=new Int32Array(t),vm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function f2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function d2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2fv(this.addr,t),Sn(e,t)}}function p2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;n.uniform3fv(this.addr,t),Sn(e,t)}}function m2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4fv(this.addr,t),Sn(e,t)}}function g2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;bm.set(i),n.uniformMatrix2fv(this.addr,!1,bm),Sn(e,i)}}function x2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;ym.set(i),n.uniformMatrix3fv(this.addr,!1,ym),Sn(e,i)}}function v2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;_m.set(i),n.uniformMatrix4fv(this.addr,!1,_m),Sn(e,i)}}function _2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function y2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2iv(this.addr,t),Sn(e,t)}}function b2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3iv(this.addr,t),Sn(e,t)}}function M2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4iv(this.addr,t),Sn(e,t)}}function S2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function w2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2uiv(this.addr,t),Sn(e,t)}}function E2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3uiv(this.addr,t),Sn(e,t)}}function T2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4uiv(this.addr,t),Sn(e,t)}}function $h(n){return n.version===0&&(n.compareFunction=Jf,n.needsUpdate=!0),n}function A2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=$h(zm):r=Bm,e.setTexture2D(t||r,s)}function R2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hm,s)}function C2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=$h(km):r=Vm,e.setTextureCube(t||r,s)}function P2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Gm,s)}function I2(n){switch(n){case 5126:return f2;case 35664:return d2;case 35665:return p2;case 35666:return m2;case 35674:return g2;case 35675:return x2;case 35676:return v2;case 5124:case 35670:return _2;case 35667:case 35671:return y2;case 35668:case 35672:return b2;case 35669:case 35673:return M2;case 5125:return S2;case 36294:return w2;case 36295:return E2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return R2;case 35680:case 36300:case 36308:case 36293:return C2;case 36289:case 36303:case 36311:case 36292:return P2}}function D2(n,t){n.uniform1fv(this.addr,t)}function L2(n,t){let e=Lo(t,this.size,2);n.uniform2fv(this.addr,e)}function N2(n,t){let e=Lo(t,this.size,3);n.uniform3fv(this.addr,e)}function F2(n,t){let e=Lo(t,this.size,4);n.uniform4fv(this.addr,e)}function U2(n,t){let e=Lo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function O2(n,t){let e=Lo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function B2(n,t){let e=Lo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function z2(n,t){n.uniform1iv(this.addr,t)}function k2(n,t){n.uniform2iv(this.addr,t)}function G2(n,t){n.uniform3iv(this.addr,t)}function H2(n,t){n.uniform4iv(this.addr,t)}function V2(n,t){n.uniform1uiv(this.addr,t)}function W2(n,t){n.uniform2uiv(this.addr,t)}function X2(n,t){n.uniform3uiv(this.addr,t)}function q2(n,t){n.uniform4uiv(this.addr,t)}function Y2(n,t,e){let i=this.cache,s=t.length,r=Yh(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=$h(zm):o=Bm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function $2(n,t,e){let i=this.cache,s=t.length,r=Yh(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hm,r[o])}function Z2(n,t,e){let i=this.cache,s=t.length,r=Yh(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=$h(km):o=Vm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function J2(n,t,e){let i=this.cache,s=t.length,r=Yh(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gm,r[o])}function j2(n){switch(n){case 5126:return D2;case 35664:return L2;case 35665:return N2;case 35666:return F2;case 35674:return U2;case 35675:return O2;case 35676:return B2;case 5124:case 35670:return z2;case 35667:case 35671:return k2;case 35668:case 35672:return G2;case 35669:case 35673:return H2;case 5125:return V2;case 36294:return W2;case 36295:return X2;case 36296:return q2;case 35678:case 36198:case 36298:case 36306:case 35682:return Y2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return J2}}var f0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=I2(e.type)}},d0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j2(e.type)}},p0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},h0=/(\w+)(\])?(\[|\.)?/g;function Mm(n,t){n.seq.push(t),n.map[t.id]=t}function Q2(n,t,e){let i=n.name,s=i.length;for(h0.lastIndex=0;;){let r=h0.exec(i),o=h0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mm(e,c===void 0?new f0(a,n,t):new d0(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new p0(a),Mm(e,u)),e=u}}}var Io=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Q2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Sm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var K2=37297,tb=0;function eb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var wm=new Kt;function nb(n){ve._getMatrix(wm,ve.workingColorSpace,n);let t=`mat3( ${wm.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case xa:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Em(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+eb(n.getShaderSource(t),a)}else return r}function ib(n,t){let e=nb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sb={[Ff]:"Linear",[Uf]:"Reinhard",[Of]:"Cineon",[$a]:"ACESFilmic",[zf]:"AgX",[kf]:"Neutral",[Bf]:"Custom"};function rb(n,t){let e=sb[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xh=new U;function ob(){ve.getLuminanceCoefficients(Xh);let n=Xh.x.toFixed(4),t=Xh.y.toFixed(4),e=Xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ab(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function lb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function sl(n){return n!==""}function Tm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Am(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function m0(n){return n.replace(hb,ub)}function ub(n,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return m0(e)}var fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rm(n){return n.replace(fb,db)}function db(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var pb={[Sr]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"};function mb(n){return pb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gb={[Ro]:"ENVMAP_MODE_REFRACTION"};function xb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vb={[nh]:"ENVMAP_BLENDING_MULTIPLY",[Hp]:"ENVMAP_BLENDING_MIX",[Vp]:"ENVMAP_BLENDING_ADD"};function _b(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":vb[n.combine]||"ENVMAP_BLENDING_NONE"}function yb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=mb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xb(e),u=_b(e),f=ab(e),p=lb(r),d=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(sl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(sl).join(`
`),m.length>0&&(m+=`
`)):(_=[Cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),m=[Cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?re.tonemapping_pars_fragment:"",e.toneMapping!==Ai?rb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,ib("linearToOutputTexel",e.outputColorSpace),ob(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sl).join(`
`)),o=m0(o),o=Tm(o,e),o=Am(o,e),a=m0(a),a=Tm(a,e),a=Am(a,e),o=Rm(o),a=Rm(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+_+o,y=x+m+a,v=Sm(s,s.VERTEX_SHADER,M),S=Sm(s,s.FRAGMENT_SHADER,y);s.attachShader(d,v),s.attachShader(d,S),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(R){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(v)||"",z=s.getShaderInfoLog(S)||"",L=C.trim(),k=N.trim(),X=z.trim(),G=!0,it=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,v,S);else{let Y=Em(s,v,"vertex"),Q=Em(s,S,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+Y+`
`+Q)}else L!==""?$t("WebGLProgram: Program Info Log:",L):(k===""||X==="")&&(it=!1);it&&(R.diagnostics={runnable:G,programLog:L,vertexShader:{log:k,prefix:_},fragmentShader:{log:X,prefix:m}})}s.deleteShader(v),s.deleteShader(S),g=new Io(s,d),w=cb(s,d)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(d,K2)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tb++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=S,this}var bb=0,g0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new x0(t),e.set(t,i)),i}},x0=class{constructor(t){this.id=bb++,this.code=t,this.usedTimes=0}};function Mb(n){return n===qs||n===tl||n===el}function Sb(n,t,e,i,s,r){let o=new ya,a=new g0,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function d(g,w,I,R,C,N){let z=R.fog,L=C.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=t.get(g.envMap||k,X),it=f[g.type],Y=i.precision;g.precision!==null&&(Y=i.getMaxPrecision(g.precision),Y!==g.precision&&$t("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=Q!==void 0?Q.length:0,Tt=0;L.morphAttributes.position!==void 0&&(Tt=1),L.morphAttributes.normal!==void 0&&(Tt=2),L.morphAttributes.color!==void 0&&(Tt=3);let Pt,Z,xt,It;if(it){let St=is[it];Pt=St.vertexShader,Z=St.fragmentShader}else{Pt=g.vertexShader,Z=g.fragmentShader;let St=a.getVertexShaderStage(g),ze=a.getFragmentShaderStage(g);a.update(g,St,ze),xt=St.id,It=ze.id}let Wt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),Xt=C.isInstancedMesh===!0,Ke=C.isBatchedMesh===!0,Yt=!!g.map,oe=!!g.matcap,fe=!!G,et=fe&&G.isPMREMTexture===!0,dt=!!g.aoMap,ht=!!g.lightMap,Rt=!!g.bumpMap&&g.wireframe===!1,bt=!!g.normalMap,ne=!!g.displacementMap,zt=!!g.emissiveMap,de=!!g.metalnessMap,me=!!g.roughnessMap,Re=g.anisotropy>0,B=g.clearcoat>0,pn=g.diffuseRoughness>0,ce=g.dispersion>0,Ve=g.retroreflectivity>0,vt=g.iridescence>0,cn=g.sheen>0,qt=g.transmission>0,jt=Re&&!!g.anisotropyMap,P=B&&!!g.clearcoatMap,E=B&&!!g.clearcoatNormalMap,V=B&&!!g.clearcoatRoughnessMap,st=pn&&!!g.diffuseRoughnessMap,tt=vt&&!!g.iridescenceMap,ut=vt&&!!g.iridescenceThicknessMap,_t=cn&&!!g.sheenColorMap,J=cn&&!!g.sheenRoughnessMap,j=!!g.specularMap,pt=!!g.specularColorMap,F=!!g.specularIntensityMap,K=qt&&!!g.transmissionMap,$=qt&&!!g.thicknessMap,mt=!!g.gradientMap,lt=!!g.alphaMap,ft=g.alphaTest>0,kt=!!g.alphaHash,se=!!g.extensions,ot=Ai;g.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(ot=n.toneMapping);let Ht=et?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ie={shaderID:it,shaderType:g.type,shaderName:g.name,vertexShader:Pt,fragmentShader:Z,defines:g.defines,customVertexShaderID:xt,customFragmentShaderID:It,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:Ke,batchingColor:Ke&&C._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&C.instanceColor!==null,instancingMorph:Xt&&C.morphTexture!==null,outputColorSpace:Wt===null?n.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Yt,matcap:oe,envMap:fe,envMapMode:fe&&G.mapping,envMapPMREM:et,envMapMaxLod:et?Ht.length-1:null,envMapSize:et?Ht[0].width:null,aoMap:dt,lightMap:ht,bumpMap:Rt,normalMap:bt,displacementMap:ne,emissiveMap:zt,normalMapObjectSpace:bt&&g.normalMapType===qp,normalMapTangentSpace:bt&&g.normalMapType===nl,packedNormalMap:bt&&g.normalMapType===nl&&Mb(g.normalMap.format),metalnessMap:de,roughnessMap:me,anisotropy:Re,anisotropyMap:jt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:pn,diffuseRoughnessMap:st,dispersion:ce,retroreflection:Ve,iridescence:vt,iridescenceMap:tt,iridescenceThicknessMap:ut,sheen:cn,sheenColorMap:_t,sheenRoughnessMap:J,specularMap:j,specularColorMap:pt,specularIntensityMap:F,transmission:qt,transmissionMap:K,thicknessMap:$,gradientMap:mt,opaque:g.transparent===!1&&g.blending===To&&g.alphaToCoverage===!1,alphaMap:lt,alphaTest:ft,alphaHash:kt,combine:g.combine,mapUv:Yt&&p(g.map.channel),aoMapUv:dt&&p(g.aoMap.channel),lightMapUv:ht&&p(g.lightMap.channel),bumpMapUv:Rt&&p(g.bumpMap.channel),normalMapUv:bt&&p(g.normalMap.channel),displacementMapUv:ne&&p(g.displacementMap.channel),emissiveMapUv:zt&&p(g.emissiveMap.channel),metalnessMapUv:de&&p(g.metalnessMap.channel),roughnessMapUv:me&&p(g.roughnessMap.channel),anisotropyMapUv:jt&&p(g.anisotropyMap.channel),clearcoatMapUv:P&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(g.sheenRoughnessMap.channel),specularMapUv:j&&p(g.specularMap.channel),specularColorMapUv:pt&&p(g.specularColorMap.channel),specularIntensityMapUv:F&&p(g.specularIntensityMap.channel),transmissionMapUv:K&&p(g.transmissionMap.channel),thicknessMapUv:$&&p(g.thicknessMap.channel),alphaMapUv:lt&&p(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(bt||Re),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Yt||lt),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&bt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Tt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:Yt&&g.map.isVideoTexture===!0&&ve.getTransfer(g.map.colorSpace)===Ue,decodeVideoTextureEmissive:zt&&g.emissiveMap.isVideoTexture===!0&&ve.getTransfer(g.emissiveMap.colorSpace)===Ue,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ln,flipSided:g.side===bn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:se&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&g.extensions.multiDraw===!0||Ke)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function _(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)w.push(I),w.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(w,g),x(w,g),w.push(n.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function m(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function x(g,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let w=f[g.type],I;if(w){let R=is[w];I=hm.clone(R.uniforms)}else I=g.uniforms;return I}function y(g,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new yb(n,w,g,s),c.push(I),h.set(w,I)),I}function v(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function b(){a.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:M,acquireProgram:y,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:b}}function wb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Eb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Pm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Im(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,d,_,m,x){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:x},n[t]=M):(M.id=f.id,M.object=f,M.geometry=p,M.material=d,M.materialVariant=o(f),M.groupOrder=_,M.renderOrder=f.renderOrder,M.z=m,M.group=x),t++,M}function l(f,p,d,_,m,x,M){M.reversedDepth===!0&&(m=-m);let y=a(f,p,d,_,m,x);d.transmission>0?i.push(y):d.transparent===!0?s.push(y):e.push(y)}function c(f,p,d,_,m,x){let M=a(f,p,d,_,m,x);d.transmission>0?i.unshift(M):d.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,p){e.length>1&&e.sort(f||Eb),i.length>1&&i.sort(p||Pm),s.length>1&&s.sort(p||Pm)}function u(){for(let f=t,p=n.length;f<p;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Tb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Im,n.set(i,[o])):s>=r.length?(o=new Im,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ab(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Ft};break;case"SpotLight":e={position:new U,direction:new U,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function Rb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Cb=0;function Pb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ib(n){let t=new Ab,e=Rb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new Ee,o=new Ee;function a(c){let h=0,u=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,d=0,_=0,m=0,x=0,M=0,y=0,v=0,S=0,b=0,g=0,w=0,I=0,R=0;c.sort(Pb);for(let N=0,z=c.length;N<z;N++){let L=c[N],k=L.color,X=L.intensity,G=L.distance,it=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===qs?it=L.shadow.map.texture:it=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*X,u+=k.g*X,f+=k.b*X;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],X);R++}else if(L.isSunLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,nt=e.get(L);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[d]=nt,i.sunShadowMap[d]=it;let Tt=Q.getViewportCount();for(let Pt=0;Pt<Tt;Pt++)i.sunShadowMatrix[_+Pt]=Q.getMatrix(Pt),i.sunShadowCascade[_+Pt]=Q._cascadeData[Pt];_+=Tt,d++}i.sun[p]=Y,p++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,nt=e.get(L);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,i.directionalShadow[m]=nt,i.directionalShadowMap[m]=it,i.directionalShadowMatrix[m]=L.shadow.matrix,S++}i.directional[m]=Y,m++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(k).multiplyScalar(X),Y.distance=G,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[M]=Y;let Q=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,Q.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[M]=Q.matrix,L.castShadow){let nt=e.get(L);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,i.spotShadow[M]=nt,i.spotShadowMap[M]=it,g++}M++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(k).multiplyScalar(X),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=Y,y++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let Q=L.shadow,nt=e.get(L);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,nt.shadowCameraNear=Q.camera.near,nt.shadowCameraFar=Q.camera.far,i.pointShadow[x]=nt,i.pointShadowMap[x]=it,i.pointShadowMatrix[x]=L.shadow.matrix,b++}i.point[x]=Y,x++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(X),Y.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[v]=Y,v++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==x||C.spotLength!==M||C.rectAreaLength!==y||C.hemiLength!==v||C.numSunShadows!==d||C.numDirectionalShadows!==S||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==w||C.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=m,i.spot.length=M,i.rectArea.length=y,i.point.length=x,i.hemi.length=v,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,C.sunLength=p,C.directionalLength=m,C.pointLength=x,C.spotLength=M,C.rectAreaLength=y,C.hemiLength=v,C.numSunShadows=d,C.numDirectionalShadows=S,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=w,C.numLightProbes=R,i.version=Cb++)}function l(c,h){let u=0,f=0,p=0,d=0,_=0,m=0,x=h.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){let v=c[M];if(v.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(x),u++}else if(v.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),f++}else if(v.isSpotLight){let S=i.spot[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),d++}else if(v.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),p++}else if(v.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function Dm(n){let t=new Ib(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Db(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dm(n),t.set(s,[a])):r>=o.length?(a=new Dm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nb=`uniform sampler2D shadow_pass;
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
}`,Fb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ub=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Lm=new Ee,il=new U,u0=new U;function Ob(n,t,e){let i=new zs,s=new rt,r=new rt,o=new Ge,a=new Hc,l=new Vc,c={},h=e.maxTextureSize,u={[es]:bn,[bn]:es,[Ln]:Ln},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Lb,fragmentShader:Nb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Te;d.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xe(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let x=this.type;this.render=function(b,g,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Ep&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(wr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=x!==this.type;z&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=b.length;L<k;L++){let X=b[L],G=X.shadow;if(G===void 0){$t("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();s.multiply(it),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,G.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Eo){if(X.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Dn(s.x,s.y,{format:qs,type:si,minFilter:Un,magFilter:Un,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new ki(s.x,s.y,Ri),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=ps,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=In,G.map.depthTexture.magFilter=In}else X.isPointLight?(G.map=new rl(s.x),G.map.depthTexture=new Ta(s.x,Vi)):(G.map=new Dn(s.x,s.y),G.map.depthTexture=new ki(s.x,s.y,Vi)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=ps,this.type===Sr?(G.map.depthTexture.compareFunction=Y?Zf:$f,G.map.depthTexture.minFilter=Un,G.map.depthTexture.magFilter=Un):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=In,G.map.depthTexture.magFilter=In);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,w);let nt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Tt=0;Tt<Q;Tt++){let Pt=G.getCamera(Tt);if(X.isPointLight){let Z=G.camera,xt=G.matrix,It=X.distance||Z.far;It!==Z.far&&(Z.far=It,Z.updateProjectionMatrix()),il.setFromMatrixPosition(X.matrixWorld),Z.position.copy(il),u0.copy(Z.position),u0.add(Fb[Tt]),Z.up.copy(Ub[Tt]),Z.lookAt(u0),Z.updateMatrixWorld(),xt.makeTranslation(-il.x,-il.y,-il.z),Lm.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Lm,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Tt),n.clear();else{Tt===0&&(n.setRenderTarget(G.map),n.clear());let Z=G.getViewport(Tt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(o)}i=G.getFrustum(Tt),v(g,w,Pt,X,nt,this.type)}G.isPointLightShadow!==!0&&this.type===Eo&&M(G,w),G.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(I,R,C)};function M(b,g){let w=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Dn(s.x,s.y,{format:qs,type:si}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,w,f,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,w,p,_,null)}function y(b,g,w,I){let R=null,C=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)R=C;else if(R=w.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=R.uuid,z=g.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let k=L[z];k===void 0&&(k=R.clone(),L[z]=k,g.addEventListener("dispose",S)),R=k}if(R.visible=g.visible,R.wireframe=g.wireframe,I===Eo?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=w}return R}function v(b,g,w,I,R,C){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Eo)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let L=t.update(b),k=b.material;if(Array.isArray(k)){let X=L.groups;for(let G=0,it=X.length;G<it;G++){let Y=X[G],Q=k[Y.materialIndex];if(Q&&Q.visible){let nt=y(b,Q,I,C);b.onBeforeShadow(n,b,g,w,L,nt,Y),n.renderBufferDirect(w,null,L,nt,b,Y),b.onAfterShadow(n,b,g,w,L,nt,Y)}}}else if(k.visible){let X=y(b,k,I,C);b.onBeforeShadow(n,b,g,w,L,X,null),n.renderBufferDirect(w,null,L,X,b,null),b.onAfterShadow(n,b,g,w,L,X,null)}}let z=b.children;for(let L=0,k=z.length;L<k;L++)v(z[L],g,w,I,R,C)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let I=c[w],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Bb(n,t){function e(){let F=!1,K=new Ge,$=null,mt=new Ge(0,0,0,0);return{setMask:function(lt){$!==lt&&!F&&(n.colorMask(lt,lt,lt,lt),$=lt)},setLocked:function(lt){F=lt},setClear:function(lt,ft,kt,se,ot){ot===!0&&(lt*=se,ft*=se,kt*=se),K.set(lt,ft,kt,se),mt.equals(K)===!1&&(n.clearColor(lt,ft,kt,se),mt.copy(K))},reset:function(){F=!1,$=null,mt.set(-1,0,0,0)}}}function i(){let F=!1,K=!1,$=null,mt=null,lt=null;return{setReversed:function(ft){if(K!==ft){let kt=t.get("EXT_clip_control");ft?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),K=ft;let se=lt;lt=null,this.setClear(se)}},getReversed:function(){return K},setTest:function(ft){ft?Mt(n.DEPTH_TEST):Xt(n.DEPTH_TEST)},setMask:function(ft){$!==ft&&!F&&(n.depthMask(ft),$=ft)},setFunc:function(ft){if(K&&(ft=im[ft]),mt!==ft){switch(ft){case yc:n.depthFunc(n.NEVER);break;case bc:n.depthFunc(n.ALWAYS);break;case Mc:n.depthFunc(n.LESS);break;case ho:n.depthFunc(n.LEQUAL);break;case Sc:n.depthFunc(n.EQUAL);break;case wc:n.depthFunc(n.GEQUAL);break;case Ec:n.depthFunc(n.GREATER);break;case Tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=ft}},setLocked:function(ft){F=ft},setClear:function(ft){lt!==ft&&(lt=ft,K&&(ft=1-ft),n.clearDepth(ft))},reset:function(){F=!1,$=null,mt=null,lt=null,K=!1}}}function s(){let F=!1,K=null,$=null,mt=null,lt=null,ft=null,kt=null,se=null,ot=null;return{setTest:function(Ht){F||(Ht?Mt(n.STENCIL_TEST):Xt(n.STENCIL_TEST))},setMask:function(Ht){K!==Ht&&!F&&(n.stencilMask(Ht),K=Ht)},setFunc:function(Ht,ie,St){($!==Ht||mt!==ie||lt!==St)&&(n.stencilFunc(Ht,ie,St),$=Ht,mt=ie,lt=St)},setOp:function(Ht,ie,St){(ft!==Ht||kt!==ie||se!==St)&&(n.stencilOp(Ht,ie,St),ft=Ht,kt=ie,se=St)},setLocked:function(Ht){F=Ht},setClear:function(Ht){ot!==Ht&&(n.clearStencil(Ht),ot=Ht)},reset:function(){F=!1,K=null,$=null,mt=null,lt=null,ft=null,kt=null,se=null,ot=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],_=null,m=!1,x=null,M=null,y=null,v=null,S=null,b=null,g=null,w=new Ft(0,0,0),I=0,R=!1,C=null,N=null,z=null,L=null,k=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,it=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=it>=1):Y.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=it>=2);let Q=null,nt={},Tt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),Z=new Ge().fromArray(Tt),xt=new Ge().fromArray(Pt);function It(F,K,$,mt){let lt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(F,ft),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<$;kt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(K+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return ft}let Wt={};Wt[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),Wt[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Wt[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(n.DEPTH_TEST),o.setFunc(ho),Rt(!1),bt(If),Mt(n.CULL_FACE),dt(wr);function Mt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Xt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Ke(F,K){return f[F]!==K?(n.bindFramebuffer(F,K),f[F]=K,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=K),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=K),!0):!1}function Yt(F,K){let $=d,mt=!1;if(F){$=p.get(K),$===void 0&&($=[],p.set(K,$));let lt=F.textures;if($.length!==lt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,kt=lt.length;ft<kt;ft++)$[ft]=n.COLOR_ATTACHMENT0+ft;$.length=lt.length,mt=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,mt=!0);mt&&n.drawBuffers($)}function oe(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let fe={[Tr]:n.FUNC_ADD,[Tp]:n.FUNC_SUBTRACT,[Ap]:n.FUNC_REVERSE_SUBTRACT};fe[Rp]=n.MIN,fe[Cp]=n.MAX;let et={[Pp]:n.ZERO,[Xs]:n.ONE,[Ip]:n.SRC_COLOR,[Nf]:n.SRC_ALPHA,[Op]:n.SRC_ALPHA_SATURATE,[Fp]:n.DST_COLOR,[Lp]:n.DST_ALPHA,[Dp]:n.ONE_MINUS_SRC_COLOR,[Ao]:n.ONE_MINUS_SRC_ALPHA,[Up]:n.ONE_MINUS_DST_COLOR,[Np]:n.ONE_MINUS_DST_ALPHA,[Bp]:n.CONSTANT_COLOR,[zp]:n.ONE_MINUS_CONSTANT_COLOR,[kp]:n.CONSTANT_ALPHA,[Gp]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(F,K,$,mt,lt,ft,kt,se,ot,Ht){if(F===wr){m===!0&&(Xt(n.BLEND),m=!1);return}if(m===!1&&(Mt(n.BLEND),m=!0),F!==Er){if(F!==x||Ht!==R){if((M!==Tr||S!==Tr)&&(n.blendEquation(n.FUNC_ADD),M=Tr,S=Tr),Ht)switch(F){case To:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFunc(n.ONE,n.ONE);break;case Df:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",F);break}else switch(F){case To:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Df:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lf:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",F);break}y=null,v=null,b=null,g=null,w.set(0,0,0),I=0,x=F,R=Ht}return}lt=lt||K,ft=ft||$,kt=kt||mt,(K!==M||lt!==S)&&(n.blendEquationSeparate(fe[K],fe[lt]),M=K,S=lt),($!==y||mt!==v||ft!==b||kt!==g)&&(n.blendFuncSeparate(et[$],et[mt],et[ft],et[kt]),y=$,v=mt,b=ft,g=kt),(se.equals(w)===!1||ot!==I)&&(n.blendColor(se.r,se.g,se.b,ot),w.copy(se),I=ot),x=F,R=!1}function ht(F,K){F.side===Ln?Xt(n.CULL_FACE):Mt(n.CULL_FACE);let $=F.side===bn;K&&($=!$),Rt($),F.blending===To&&F.transparent===!1?dt(wr):dt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let mt=F.stencilWrite;a.setTest(mt),mt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),zt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(F){C!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),C=F)}function bt(F){F!==Sp?(Mt(n.CULL_FACE),F!==N&&(F===If?n.cullFace(n.BACK):F===wp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xt(n.CULL_FACE),N=F}function ne(F){F!==z&&(G&&n.lineWidth(F),z=F)}function zt(F,K,$){F?(Mt(n.POLYGON_OFFSET_FILL),(L!==K||k!==$)&&(L=K,k=$,o.getReversed()&&(K=-K,$=-$),n.polygonOffset(K,$))):Xt(n.POLYGON_OFFSET_FILL)}function de(F){F?Mt(n.SCISSOR_TEST):Xt(n.SCISSOR_TEST)}function me(F){F===void 0&&(F=n.TEXTURE0+X-1),Q!==F&&(n.activeTexture(F),Q=F)}function Re(F,K,$){$===void 0&&(Q===null?$=n.TEXTURE0+X-1:$=Q);let mt=nt[$];mt===void 0&&(mt={type:void 0,texture:void 0},nt[$]=mt),(mt.type!==F||mt.texture!==K)&&(Q!==$&&(n.activeTexture($),Q=$),n.bindTexture(F,K||Wt[F]),mt.type=F,mt.texture=K)}function B(){let F=nt[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function pn(){try{n.compressedTexImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function Ve(){try{n.texSubImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function vt(){try{n.texSubImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function cn(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function jt(){try{n.texStorage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function P(){try{n.texStorage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function E(){try{n.texImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function V(){try{n.texImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function st(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function tt(F,K){u[F]!==K&&(n.pixelStorei(F,K),u[F]=K)}function ut(F){Z.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function _t(F){xt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),xt.copy(F))}function J(F,K){let $=c.get(K);$===void 0&&($=new WeakMap,c.set(K,$));let mt=$.get(F);mt===void 0&&(mt=n.getUniformBlockIndex(K,F.name),n.uniformBlockBinding(K,mt,mt),$.set(F,mt))}function j(F,K,$){let lt=c.get(K).get(F);l[lt]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,lt,$),l[lt]=$)}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,nt={},f={},l={},p=new WeakMap,d=[],_=null,m=!1,x=null,M=null,y=null,v=null,S=null,b=null,g=null,w=new Ft(0,0,0),I=0,R=!1,C=null,N=null,z=null,L=null,k=null,Z.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Xt,bindFramebuffer:Ke,drawBuffers:Yt,useProgram:oe,setBlending:dt,setMaterial:ht,setFlipSided:Rt,setCullFace:bt,setLineWidth:ne,setPolygonOffset:zt,setScissorTest:de,activeTexture:me,bindTexture:Re,unbindTexture:B,compressedTexImage2D:pn,compressedTexImage3D:ce,texImage2D:E,texImage3D:V,pixelStorei:tt,getParameter:st,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:jt,texStorage3D:P,texSubImage2D:Ve,texSubImage3D:vt,compressedTexSubImage2D:cn,compressedTexSubImage3D:qt,scissor:ut,viewport:_t,reset:pt}}function zb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,_=new FinalizationRegistry(P=>d.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return m?new OffscreenCanvas(P,E):va("canvas")}function M(P,E,V){let st=1,tt=jt(P);if((tt.width>V||tt.height>V)&&(st=V/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ut=Math.floor(st*tt.width),_t=Math.floor(st*tt.height);f===void 0&&(f=x(ut,_t));let J=E?x(ut,_t):f;return J.width=ut,J.height=_t,J.getContext("2d").drawImage(P,0,0,ut,_t),$t("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ut+"x"+_t+")."),J}else return"data"in P&&$t("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function y(P){return P.generateMipmaps}function v(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,E,V,st,tt,ut=!1){if(P!==null){if(n[P]!==void 0)return n[P];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _t;st&&(_t=t.get("EXT_texture_norm16"),_t||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===n.RED&&(V===n.FLOAT&&(J=n.R32F),V===n.HALF_FLOAT&&(J=n.R16F),V===n.UNSIGNED_BYTE&&(J=n.R8),V===n.UNSIGNED_SHORT&&_t&&(J=_t.R16_EXT),V===n.SHORT&&_t&&(J=_t.R16_SNORM_EXT)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.R8UI),V===n.UNSIGNED_SHORT&&(J=n.R16UI),V===n.UNSIGNED_INT&&(J=n.R32UI),V===n.BYTE&&(J=n.R8I),V===n.SHORT&&(J=n.R16I),V===n.INT&&(J=n.R32I)),E===n.RG&&(V===n.FLOAT&&(J=n.RG32F),V===n.HALF_FLOAT&&(J=n.RG16F),V===n.UNSIGNED_BYTE&&(J=n.RG8),V===n.UNSIGNED_SHORT&&_t&&(J=_t.RG16_EXT),V===n.SHORT&&_t&&(J=_t.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RG8UI),V===n.UNSIGNED_SHORT&&(J=n.RG16UI),V===n.UNSIGNED_INT&&(J=n.RG32UI),V===n.BYTE&&(J=n.RG8I),V===n.SHORT&&(J=n.RG16I),V===n.INT&&(J=n.RG32I)),E===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGB8UI),V===n.UNSIGNED_SHORT&&(J=n.RGB16UI),V===n.UNSIGNED_INT&&(J=n.RGB32UI),V===n.BYTE&&(J=n.RGB8I),V===n.SHORT&&(J=n.RGB16I),V===n.INT&&(J=n.RGB32I)),E===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),V===n.UNSIGNED_INT&&(J=n.RGBA32UI),V===n.BYTE&&(J=n.RGBA8I),V===n.SHORT&&(J=n.RGBA16I),V===n.INT&&(J=n.RGBA32I)),E===n.RGB&&(V===n.UNSIGNED_SHORT&&_t&&(J=_t.RGB16_EXT),V===n.SHORT&&_t&&(J=_t.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),E===n.RGBA){let j=ut?xa:ve.getTransfer(tt);V===n.FLOAT&&(J=n.RGBA32F),V===n.HALF_FLOAT&&(J=n.RGBA16F),V===n.UNSIGNED_BYTE&&(J=j===Ue?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&_t&&(J=_t.RGBA16_EXT),V===n.SHORT&&_t&&(J=_t.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(P,E){let V;return P?E===null||E===Vi||E===Rr?V=n.DEPTH24_STENCIL8:E===Ri?V=n.DEPTH32F_STENCIL8:E===Co&&(V=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Vi||E===Rr?V=n.DEPTH_COMPONENT24:E===Ri?V=n.DEPTH_COMPONENT32F:E===Co&&(V=n.DEPTH_COMPONENT16),V}function w(P,E){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==In&&P.minFilter!==Un?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function I(P){let E=new WeakRef(P);i.get(P).__ref=E,d.add(E),_.register(P,E,E)}function R(P){let E=i.get(P).__ref;E!==void 0&&(d.delete(E),_.unregister(E))}function C(P){z(P.target)}function N(P){L(P.target)}function z(P){P.removeEventListener("dispose",C),R(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function L(P){P.removeEventListener("dispose",N),R(P),it(P)}function k(){for(let P of d){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):z(E))}d.clear(),u.clear()}function X(P){let E=i.get(P);if(E.__webglInit===void 0)return;let V=P.source,st=p.get(V);if(st){let tt=st[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&G(P),Object.keys(st).length===0&&p.delete(V)}i.remove(P)}function G(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let V=P.source,st=p.get(V);delete st[E.__cacheKey],o.memory.textures--}function it(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&z(V),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let ut=0;ut<E.__webglFramebuffer[tt].length;ut++)n.deleteFramebuffer(E.__webglFramebuffer[tt][ut]);else n.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)n.deleteFramebuffer(E.__webglFramebuffer[tt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=P.textures;for(let tt=0,ut=st.length;tt<ut;tt++){let _t=i.get(st[tt]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(st[tt])}i.remove(P)}let Y=0;function Q(){Y=0}function nt(){return Y}function Tt(P){Y=P}function Pt(){let P=Y;return P>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,P}function Z(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function xt(P,E){let V=i.get(P);if(P.isVideoTexture&&cn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let st=P.image;if(st===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(V,P,E);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function It(P,E){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){ht(V,P,E);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function Wt(P,E){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){ht(V,P,E);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function Mt(P,E){let V=i.get(P);if(P.version>0&&V.__version!==P.version){Rt(V,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let Xt={[uo]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},Ke={[In]:n.NEAREST,[Wp]:n.NEAREST_MIPMAP_NEAREST,[Za]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[rh]:n.LINEAR_MIPMAP_NEAREST,[Hi]:n.LINEAR_MIPMAP_LINEAR},Yt={[$p]:n.NEVER,[Jf]:n.ALWAYS,[Zp]:n.LESS,[$f]:n.LEQUAL,[Jp]:n.EQUAL,[Zf]:n.GEQUAL,[jp]:n.GREATER,[Qp]:n.NOTEQUAL};function oe(P,E){if(E.type===Ri&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Un||E.magFilter===rh||E.magFilter===Za||E.magFilter===Hi||E.minFilter===Un||E.minFilter===rh||E.minFilter===Za||E.minFilter===Hi)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Xt[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Xt[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Xt[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ke[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ke[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Yt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===In||E.minFilter!==Za&&E.minFilter!==Hi||E.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function fe(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),I(E));let st=E.source,tt=p.get(st);tt===void 0&&(tt={},p.set(st,tt));let ut=Z(E);if(ut!==P.__cacheKey){tt[ut]===void 0&&(tt[ut]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[ut].usedTimes++;let _t=tt[P.__cacheKey];_t!==void 0&&(tt[P.__cacheKey].usedTimes--,_t.usedTimes===0&&G(E)),P.__cacheKey=ut,P.__webglTexture=tt[ut].texture}return V}function et(P,E,V){return Math.floor(Math.floor(P/V)/E)}function dt(P,E,V,st){let ut=P.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,V,st,E.data);else{ut.sort((F,K)=>F.start-K.start);let _t=0;for(let F=1;F<ut.length;F++){let K=ut[_t],$=ut[F],mt=K.start+K.count,lt=et($.start,E.width,4),ft=et(K.start,E.width,4);$.start<=mt+1&&lt===ft&&et($.start+$.count-1,E.width,4)===lt?K.count=Math.max(K.count,$.start+$.count-K.start):(++_t,ut[_t]=$)}ut.length=_t+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let F=0,K=ut.length;F<K;F++){let $=ut[F],mt=Math.floor($.start/4),lt=Math.ceil($.count/4),ft=mt%E.width,kt=Math.floor(mt/E.width),se=lt,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(n.TEXTURE_2D,0,ft,kt,se,ot,V,st,E.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function ht(P,E,V){let st=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=n.TEXTURE_3D);let tt=fe(P,E),ut=E.source;e.bindTexture(st,P.__webglTexture,n.TEXTURE0+V);let _t=i.get(ut);if(ut.version!==_t.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ot=ve.getPrimaries(ve.workingColorSpace),Ht=E.colorSpace===vs?null:ve.getPrimaries(E.colorSpace),ie=E.colorSpace===vs||ot===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let j=M(E.image,!1,s.maxTextureSize);j=qt(E,j);let pt=r.convert(E.format,E.colorSpace),F=r.convert(E.type),K=b(E.internalFormat,pt,F,E.normalized,E.colorSpace,E.isVideoTexture);oe(st,E);let $,mt=E.mipmaps,lt=E.isVideoTexture!==!0,ft=_t.__version===void 0||tt===!0,kt=ut.dataReady,se=w(E,j);if(E.isDepthTexture)K=g(E.format===xs,E.type),ft&&(lt?e.texStorage2D(n.TEXTURE_2D,1,K,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,K,j.width,j.height,0,pt,F,null));else if(E.isDataTexture)if(mt.length>0){lt&&ft&&e.texStorage2D(n.TEXTURE_2D,se,K,mt[0].width,mt[0].height);for(let ot=0,Ht=mt.length;ot<Ht;ot++)$=mt[ot],lt?kt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,$.width,$.height,pt,F,$.data):e.texImage2D(n.TEXTURE_2D,ot,K,$.width,$.height,0,pt,F,$.data);E.generateMipmaps=!1}else lt?(ft&&e.texStorage2D(n.TEXTURE_2D,se,K,j.width,j.height),kt&&dt(E,j,pt,F)):e.texImage2D(n.TEXTURE_2D,0,K,j.width,j.height,0,pt,F,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){lt&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,K,mt[0].width,mt[0].height,j.depth);for(let ot=0,Ht=mt.length;ot<Ht;ot++)if($=mt[ot],E.format!==vi)if(pt!==null)if(lt){if(kt)if(E.layerUpdates.size>0){let ie=s0($.width,$.height,E.format,E.type);for(let St of E.layerUpdates){let ze=$.data.subarray(St*ie/$.data.BYTES_PER_ELEMENT,(St+1)*ie/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,St,$.width,$.height,1,pt,ze)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,j.depth,pt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,K,$.width,$.height,j.depth,0,$.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?kt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,j.depth,pt,F,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,K,$.width,$.height,j.depth,0,pt,F,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{lt&&ft&&e.texStorage2D(n.TEXTURE_2D,se,K,mt[0].width,mt[0].height);for(let ot=0,Ht=mt.length;ot<Ht;ot++)$=mt[ot],E.format!==vi?pt!==null?lt?kt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,$.width,$.height,pt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,K,$.width,$.height,0,$.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?kt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,$.width,$.height,pt,F,$.data):e.texImage2D(n.TEXTURE_2D,ot,K,$.width,$.height,0,pt,F,$.data)}else if(E.isDataArrayTexture)if(lt){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,K,j.width,j.height,j.depth),kt)if(E.layerUpdates.size>0){let ot=s0(j.width,j.height,E.format,E.type);for(let Ht of E.layerUpdates){let ie=j.data.subarray(Ht*ot/j.data.BYTES_PER_ELEMENT,(Ht+1)*ot/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ht,j.width,j.height,1,pt,F,ie)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pt,F,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,K,j.width,j.height,j.depth,0,pt,F,j.data);else if(E.isData3DTexture)lt?(ft&&e.texStorage3D(n.TEXTURE_3D,se,K,j.width,j.height,j.depth),kt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pt,F,j.data)):e.texImage3D(n.TEXTURE_3D,0,K,j.width,j.height,j.depth,0,pt,F,j.data);else if(E.isFramebufferTexture){if(ft)if(lt)e.texStorage2D(n.TEXTURE_2D,se,K,j.width,j.height);else{let ot=j.width,Ht=j.height;for(let ie=0;ie<se;ie++)e.texImage2D(n.TEXTURE_2D,ie,K,ot,Ht,0,pt,F,null),ot>>=1,Ht>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let ot=n.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),j.parentNode!==ot){ot.appendChild(j),u.add(E),ot.onpaint=Ht=>{let ie=Ht.changedElements;for(let St of u)ie.includes(St.image)&&(St.needsUpdate=!0)},ot.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let ie=n.RGBA,St=n.RGBA,ze=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ie,St,ze,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(lt&&ft){let ot=jt(mt[0]);e.texStorage2D(n.TEXTURE_2D,se,K,ot.width,ot.height)}for(let ot=0,Ht=mt.length;ot<Ht;ot++)$=mt[ot],lt?kt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,pt,F,$):e.texImage2D(n.TEXTURE_2D,ot,K,pt,F,$);E.generateMipmaps=!1}else if(lt){if(ft){let ot=jt(j);e.texStorage2D(n.TEXTURE_2D,se,K,ot.width,ot.height)}kt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,F,j)}else e.texImage2D(n.TEXTURE_2D,0,K,pt,F,j);y(E)&&E.mipmapsAutoUpdate===!0&&v(st),_t.__version=ut.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Rt(P,E,V){if(E.image.length!==6)return;let st=fe(P,E),tt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);let ut=i.get(tt);if(tt.version!==ut.__version||st===!0){e.activeTexture(n.TEXTURE0+V);let _t=ve.getPrimaries(ve.workingColorSpace),J=E.colorSpace===vs?null:ve.getPrimaries(E.colorSpace),j=E.colorSpace===vs||_t===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pt=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,K=[];for(let St=0;St<6;St++)!pt&&!F?K[St]=M(E.image[St],!0,s.maxCubemapSize):K[St]=F?E.image[St].image:E.image[St],K[St]=qt(E,K[St]);let $=K[0],mt=r.convert(E.format,E.colorSpace),lt=r.convert(E.type),ft=b(E.internalFormat,mt,lt,E.normalized,E.colorSpace),kt=E.isVideoTexture!==!0,se=ut.__version===void 0||st===!0,ot=tt.dataReady,Ht=w(E,$);oe(n.TEXTURE_CUBE_MAP,E);let ie;if(E.isDepthTexture){if(ft=g(E.format===xs,E.type),se)if(kt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ft,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,$.width,$.height,0,mt,lt,null)}else if(pt){kt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,ft,$.width,$.height);for(let St=0;St<6;St++){ie=K[St].mipmaps;for(let ze=0;ze<ie.length;ze++){let Rn=ie[ze];E.format!==vi?mt!==null?kt?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze,0,0,Rn.width,Rn.height,mt,Rn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze,ft,Rn.width,Rn.height,0,Rn.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze,0,0,Rn.width,Rn.height,mt,lt,Rn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze,ft,Rn.width,Rn.height,0,mt,lt,Rn.data)}}}else{if(ie=E.mipmaps,kt&&se){ie.length>0&&Ht++;let St=jt(K[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,ft,St.width,St.height)}for(let St=0;St<6;St++)if(F){kt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,K[St].width,K[St].height,mt,lt,K[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,K[St].width,K[St].height,0,mt,lt,K[St].data);for(let ze=0;ze<ie.length;ze++){let Is=ie[ze].image[St].image;kt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze+1,0,0,Is.width,Is.height,mt,lt,Is.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze+1,ft,Is.width,Is.height,0,mt,lt,Is.data)}}else{kt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,mt,lt,K[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,mt,lt,K[St]);for(let ze=0;ze<ie.length;ze++){let Rn=ie[ze];kt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze+1,0,0,mt,lt,Rn.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ze+1,ft,mt,lt,Rn.image[St])}}}y(E)&&E.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ut.__version=tt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function bt(P,E,V,st,tt,ut){let _t=r.convert(V.format,V.colorSpace),J=r.convert(V.type),j=b(V.internalFormat,_t,J,V.normalized,V.colorSpace),pt=i.get(E),F=i.get(V);if(F.__renderTarget=E,!pt.__hasExternalTextures){let K=Math.max(1,E.width>>ut),$=Math.max(1,E.height>>ut);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ut,j,K,$,E.depth,0,_t,J,null):e.texImage2D(tt,ut,j,K,$,0,_t,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),vt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,tt,F.__webglTexture,0,Ve(E)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,tt,F.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(P,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let st=E.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ut=g(E.stencilBuffer,tt),_t=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(E),ut,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(E),ut,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ut,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,P)}else{let st=E.textures;for(let tt=0;tt<st.length;tt++){let ut=st[tt],_t=r.convert(ut.format,ut.colorSpace),J=r.convert(ut.type),j=b(ut.internalFormat,_t,J,ut.normalized,ut.colorSpace);vt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(E),j,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(E),j,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,j,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(P,E,V){let st=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(E.depthTexture);tt.__renderTarget=E;let ut=st?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||ut.width!==E.width||ut.height!==E.height)&&(ut.width=E.width,ut.height=E.height,E.depthTexture.needsUpdate=!0),st?Mt(E.depthTexture,0):xt(E.depthTexture,0);let _t=tt.__webglTexture,J=Ve(E),j=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,pt=E.depthTexture.format===xs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===ps)vt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,j,_t,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,pt,j,_t,0);else if(E.depthTexture.format===xs)vt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,j,_t,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,pt,j,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(P){let E=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let st=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=st}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let st=0;st<6;st++)zt(E.__webglFramebuffer[st],P,st);else P.texture.mipmaps.length>0?zt(E.__webglFramebuffer[0],P,0):zt(E.__webglFramebuffer,P,0);else if(V){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=n.createRenderbuffer(),ne(E.__webglDepthbuffer[st],P,!1);else{let tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ut)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ne(E.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(P,E,V){let st=i.get(P);E!==void 0&&bt(st.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&de(P)}function Re(P){let E=P.texture,V=i.get(P),st=i.get(E);P.addEventListener("dispose",N),I(P);let tt=P.textures,ut=P.isWebGLCubeRenderTarget===!0,_t=tt.length>1;if(_t||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=E.version,o.memory.textures++),ut){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let j=0;j<E.mipmaps.length;j++)V.__webglFramebuffer[J][j]=n.createFramebuffer()}else V.__webglFramebuffer[J]=n.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)V.__webglFramebuffer[J]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(_t)for(let J=0,j=tt.length;J<j;J++){let pt=i.get(tt[J]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&vt(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let j=tt[J];V.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let pt=r.convert(j.format,j.colorSpace),F=r.convert(j.type),K=b(j.internalFormat,pt,F,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),$=Ve(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,K,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,V.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),oe(n.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)bt(V.__webglFramebuffer[J][j],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else bt(V.__webglFramebuffer[J],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(E)?v(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let J=0,j=tt.length;J<j;J++){let pt=tt[J],F=i.get(pt),K=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,F.__webglTexture),oe(K,pt),bt(V.__webglFramebuffer,P,pt,n.COLOR_ATTACHMENT0+J,K,0),y(pt)&&v(K)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),oe(J,E),E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)bt(V.__webglFramebuffer[j],P,E,n.COLOR_ATTACHMENT0,J,j);else bt(V.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,J,0);y(E)?v(J):E.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&de(P)}function B(P){let E=P.textures;for(let V=0,st=E.length;V<st;V++){let tt=E[V];if(y(tt)&&tt.mipmapsAutoUpdate===!0){let ut=S(P),_t=i.get(tt).__webglTexture;e.bindTexture(ut,_t),v(ut),e.unbindTexture()}}}let pn=[];function ce(P){if(P.samples>0){if(vt(P)===!1){let E=P.textures,V=P.width,st=P.height,tt=n.COLOR_BUFFER_BIT,ut=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(P),J=E.length>1;if(J)for(let pt=0;pt<E.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let pt=0;pt<E.length;pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);let F=i.get(E[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,V,st,0,0,V,st,tt,n.NEAREST),l===!0&&(pn.length=0,pn.push(n.COLOR_ATTACHMENT0+pt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&pn.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let pt=0;pt<E.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);let F=i.get(E[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,F,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ve(P){return Math.min(s.maxSamples,P.samples)}function vt(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function cn(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function qt(P,E){let V=P.colorSpace,st=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==ga&&V!==vs&&(ve.getTransfer(V)===Ue?(st!==vi||tt!==ii)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",V)),E}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=Q,this.getTextureUnits=nt,this.setTextureUnits=Tt,this.setTexture2D=xt,this.setTexture2DArray=It,this.setTexture3D=Wt,this.setTextureCube=Mt,this.rebindTextures=me,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=vt,this.dispose=k}function kb(n,t){function e(i,s=vs){let r,o=ve.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===ah)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hf)return n.BYTE;if(i===Vf)return n.SHORT;if(i===Co)return n.UNSIGNED_SHORT;if(i===oh)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===Ri)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===qf)return n.ALPHA;if(i===Yf)return n.RGB;if(i===vi)return n.RGBA;if(i===ps)return n.DEPTH_COMPONENT;if(i===xs)return n.DEPTH_STENCIL;if(i===ch)return n.RED;if(i===hh)return n.RED_INTEGER;if(i===qs)return n.RG;if(i===uh)return n.RG_INTEGER;if(i===fh)return n.RGBA_INTEGER;if(i===Ja||i===ja||i===Qa||i===Ka)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dh||i===ph||i===mh||i===gh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ph)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xh||i===vh||i===_h||i===yh||i===bh||i===tl||i===Mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xh||i===vh)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_h)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yh)return r.COMPRESSED_R11_EAC;if(i===bh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===tl)return r.COMPRESSED_RG11_EAC;if(i===Mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sh||i===wh||i===Eh||i===Th||i===Ah||i===Rh||i===Ch||i===Ph||i===Ih||i===Dh||i===Lh||i===Nh||i===Fh||i===Uh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Eh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Th)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ah)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ch)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ph)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ih)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oh||i===Bh||i===zh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Oh)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kh||i===Gh||i===el||i===Hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===kh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Gb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hb=`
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

}`,v0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xn({vertexShader:Gb,fragmentShader:Hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_0=class extends Qi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,_=typeof XRWebGLBinding<"u",m=new v0,x={},M=e.getContextAttributes(),y=null,v=null,S=[],b=[],g=new rt,w=null,I=null,R=new Gn;R.viewport=new Ge;let C=new Gn;C.viewport=new Ge;let N=[R,C],z=new th,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xt=S[Z];return xt===void 0&&(xt=new go,S[Z]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Z){let xt=S[Z];return xt===void 0&&(xt=new go,S[Z]=xt),xt.getGripSpace()},this.getHand=function(Z){let xt=S[Z];return xt===void 0&&(xt=new go,S[Z]=xt),xt.getHandSpace()};function X(Z){let xt=b.indexOf(Z.inputSource);if(xt===-1)return;let It=S[xt];It!==void 0&&(It.update(Z.inputSource,Z.frame,c||o),It.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",it);for(let Z=0;Z<S.length;Z++){let xt=b[Z];xt!==null&&(b[Z]=null,S[Z].disconnect(xt))}L=null,k=null,m.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(y),p=null,f=null,u=null,s=null,v=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",it),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Wt=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=M.stencil?xs:ps,Wt=M.stencil?Rr:Vi);let Xt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Dn(f.textureWidth,f.textureHeight,{format:vi,type:ii,depthTexture:new ki(f.textureWidth,f.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Dn(p.framebufferWidth,p.framebufferHeight,{format:vi,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Z){for(let xt=0;xt<Z.removed.length;xt++){let It=Z.removed[xt],Wt=b.indexOf(It);Wt>=0&&(b[Wt]=null,S[Wt].disconnect(It))}for(let xt=0;xt<Z.added.length;xt++){let It=Z.added[xt],Wt=b.indexOf(It);if(Wt===-1){for(let Xt=0;Xt<S.length;Xt++)if(Xt>=b.length){b.push(It),Wt=Xt;break}else if(b[Xt]===null){b[Xt]=It,Wt=Xt;break}if(Wt===-1)break}let Mt=S[Wt];Mt&&Mt.connect(It)}}function Y(Z,xt){xt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let xt=Z.near,It=Z.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(It=m.depthFar)),z.near=C.near=R.near=xt,z.far=C.far=R.far=It,(L!==z.near||k!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,k=z.far),z.layers.mask=Z.layers.mask|6,R.layers.mask=z.layers.mask&-5,C.layers.mask=z.layers.mask&-3;let Wt=Z.parent,Mt=z.cameras;Y(z,Wt);for(let Xt=0;Xt<Mt.length;Xt++)Y(Mt[Xt],Wt);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,z,Wt)};function Q(Z,xt,It){It===null?Z.matrix.copy(xt.matrixWorld):(Z.matrix.copy(It.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xt.projectionMatrix),Z.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Cc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Z){return x[Z]};let nt=null;function Tt(Z,xt){if(h=xt.getViewerPose(c||o),d=xt,h!==null){let It=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Wt=!1;It.length!==z.cameras.length&&(z.cameras.length=0,Wt=!0);for(let Yt=0;Yt<It.length;Yt++){let oe=It[Yt],fe=null;if(p!==null)fe=p.getViewport(oe);else{let dt=u.getViewSubImage(f,oe);fe=dt.viewport,Yt===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let et=N[Yt];et===void 0&&(et=new Gn,et.layers.enable(Yt),et.viewport=new Ge,N[Yt]=et),et.matrix.fromArray(oe.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(oe.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(fe.x,fe.y,fe.width,fe.height),Yt===0&&(z.matrix.copy(et.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Wt===!0&&z.cameras.push(et)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Yt=u.getDepthInformation(It[0]);Yt&&Yt.isValid&&Yt.texture&&m.init(Yt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Yt=0;Yt<It.length;Yt++){let oe=It[Yt].camera;if(oe){let fe=x[oe];fe||(fe=new Aa,x[oe]=fe);let et=u.getCameraImage(oe);fe.sourceTexture=et}}}}for(let It=0;It<S.length;It++){let Wt=b[It],Mt=S[It];Wt!==null&&Mt!==void 0&&Mt.update(Wt,xt,c||o)}nt&&nt(Z,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),d=null}let Pt=new Nm;Pt.setAnimationLoop(Tt),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}},Vb=new Ee,Wm=new Kt;Wm.set(-1,0,0,0,1,0,0,0,1);function Wb(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,e0(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,y,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&p(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),d(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,M,y):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===bn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===bn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=t.get(x),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wm),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=y*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===bn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xb(n,t,e,i){let s={},r={};function o(M,y){let v=y.program;i.uniformBlockBinding(M,v,s[M.id])}function a(M,y){let v=s[M.id];v===void 0&&(d(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",m));let S=y.program;i.updateUBOMapping(M,S);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let y=n.createBuffer(),v=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(M){let y=s[M.id],v=M.uniforms,S=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,g=v.length;b<g;b++){let w=v[b];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)h(w[I],b,I,S);else h(w,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,y,v,S){if(f(M,y,v,S)===!0){let b=M.__offset,g=M.value;if(Array.isArray(g)){let w=0;for(let I=0;I<g.length;I++){let R=g[I],C=_(R,!0);u(R,M.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function u(M,y,v){typeof M=="number"||typeof M=="boolean"?y[v]=M:M.isMatrix3?(y[v]=M.elements[0],y[v+1]=M.elements[1],y[v+2]=M.elements[2],y[v+3]=0,y[v+4]=M.elements[3],y[v+5]=M.elements[4],y[v+6]=M.elements[5],y[v+7]=0,y[v+8]=M.elements[6],y[v+9]=M.elements[7],y[v+10]=M.elements[8],y[v+11]=0):ArrayBuffer.isView(M)?y.set(M.subarray(0,y.length-v),v):M.toArray(y,v)}function f(M,y,v,S){let b=M.value,g=y+"_"+v;if(Array.isArray(b)){S[g]===void 0&&(S[g]=[]);let w=S[g],I=!1;for(let R=0;R<b.length;R++)p(b[R],w,R)===!0&&(I=!0);return I}return p(b,S,g)}function p(M,y,v){if(y[v]===void 0)return typeof M=="number"||typeof M=="boolean"?y[v]=M:ArrayBuffer.isView(M)?y[v]=M.slice():y[v]=M.clone(),!0;{let S=y[v];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return y[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function d(M){let y=M.uniforms,v=0,S=16;for(let g=0,w=y.length;g<w;g++){let I=Array.isArray(y[g])?y[g]:[y[g]];for(let R=0,C=I.length;R<C;R++){let N=I[R],z=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(y[g])||Array.isArray(N.value),k=v;for(let G=0,it=z.length;G<it;G++){let Y=z[G],Q=_(Y,L),nt=v%S,Tt=nt%Q.boundary,Pt=nt+Tt;v+=Tt,Pt!==0&&S-Pt<Q.storage&&(v+=S-Pt),G===0&&(k=v),v+=Q.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((v-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let b=v%S;return b>0&&(v+=S-b),M.__size=v,M.__cache={},this}function _(M,y){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",M),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(M){let y=M.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function Yb(){return ns===null&&(ns=new pr(qb,16,16,qs,si),ns.name="DFG_LUT",ns.minFilter=Un,ns.magFilter=Un,ns.wrapS=ji,ns.wrapT=ji,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var qh=class{constructor(t={}){let{canvas:e=tm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ii}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let _=p,m=new Set([fh,uh,hh]),x=new Set([ii,Vi,Co,Rr,ah,lh]),M=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,b=null,g=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,N=null,z=null,L=null,k=null;this._outputColorSpace=di;let X=0,G=0,it=null,Y=-1,Q=null,nt=new Ge,Tt=new Ge,Pt=null,Z=new Ft(0),xt=0,It=e.width,Wt=e.height,Mt=1,Xt=null,Ke=null,Yt=new Ge(0,0,It,Wt),oe=new Ge(0,0,It,Wt),fe=!1,et=new zs,dt=new Nc,ht=!1,Rt=!1,bt=new Ee,ne=new U,zt=new Ge,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Re(){return it===null?Mt:1}let B=i;function pn(T,O){return e.getContext(T,O)}let ce,Ve,vt,cn,qt,jt,P,E,V,st,tt,ut,_t,J,j,pt,F,K,$,mt,lt,ft,kt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",St,!1),B===null){let O="webgl2";if(B=pn(O,T),B===null)throw pn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(T){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Jt("WebGLRenderer: "+T.message),T}function se(){ce=new s2(B),ce.init(),lt=new kb(B,ce),Ve=new Yy(B,ce,t,lt),vt=new Bb(B,ce),Ve.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),z=B.createFramebuffer(),L=B.createFramebuffer(),k=B.createFramebuffer(),cn=new a2(B),qt=new wb,jt=new zb(B,ce,vt,qt,Ve,lt,cn),P=new i2(R),E=new cv(B),ft=new Xy(B,E),V=new r2(B,E,cn,ft),st=new c2(B,V,E,ft,cn),K=new l2(B,Ve,jt),j=new $y(qt),tt=new Sb(R,P,ce,Ve,ft,j),ut=new Wb(R,qt),_t=new Tb,J=new Db(ce),F=new Wy(R,P,vt,st,d,l),pt=new Ob(R,st,Ve),kt=new Xb(B,cn,Ve,vt),$=new qy(B,ce,cn),mt=new o2(B,ce,cn),cn.programs=tt.programs,R.capabilities=Ve,R.extensions=ce,R.properties=qt,R.renderLists=_t,R.shadowMap=pt,R.state=vt,R.info=cn}_!==ii&&(I=new u2(_,e.width,e.height,a,s,r));let ot=new _0(R,B);this.xr=ot,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=ce.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ce.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(T){T!==void 0&&(Mt=T,this.setSize(It,Wt,!1))},this.getSize=function(T){return T.set(It,Wt)},this.setSize=function(T,O,q=!0){if(ot.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}It=T,Wt=O,e.width=Math.floor(T*Mt),e.height=Math.floor(O*Mt),q===!0&&(e.style.width=T+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(It*Mt,Wt*Mt).floor()},this.setDrawingBufferSize=function(T,O,q){It=T,Wt=O,Mt=q,e.width=Math.floor(T*q),e.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(_===ii){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(nt)},this.getViewport=function(T){return T.copy(Yt)},this.setViewport=function(T,O,q,H){T.isVector4?Yt.set(T.x,T.y,T.z,T.w):Yt.set(T,O,q,H),vt.viewport(nt.copy(Yt).multiplyScalar(Re()).round())},this.getScissor=function(T){return T.copy(oe)},this.setScissor=function(T,O,q,H){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,O,q,H),vt.scissor(Tt.copy(oe).multiplyScalar(Re()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){vt.setScissorTest(fe=T)},this.setOpaqueSort=function(T){Xt=T},this.setTransparentSort=function(T){Ke=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,q=!0){let H=0;if(T){let W=!1;if(it!==null){let yt=it.texture.format;W=m.has(yt)}if(W){let yt=it.texture.type,Dt=x.has(yt),gt=F.getClearColor(),Et=F.getClearAlpha(),Bt=gt.r,ee=gt.g,ge=gt.b;Dt?(M[0]=Bt,M[1]=ee,M[2]=ge,M[3]=Et,B.clearBufferuiv(B.COLOR,0,M)):(y[0]=Bt,y[1]=ee,y[2]=ge,y[3]=Et,B.clearBufferiv(B.COLOR,0,y))}else H|=B.COLOR_BUFFER_BIT}O&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",St,!1),F.dispose(),_t.dispose(),J.dispose(),jt.dispose(),qt.dispose(),P.dispose(),st.dispose(),V.dispose(),ft.dispose(),kt.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Nd),ot.removeEventListener("sessionend",Fd),rr.stop()};function Ht(T){T.preventDefault(),Qf("WebGLRenderer: Context Lost."),C=!0}function ie(){Qf("WebGLRenderer: Context Restored."),C=!1;let T=cn.autoReset,O=pt.enabled,q=pt.autoUpdate,H=pt.needsUpdate,W=pt.type;se(),cn.autoReset=T,pt.enabled=O,pt.autoUpdate=q,pt.needsUpdate=H,pt.type=W}function St(T){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ze(T){let O=T.target;O.removeEventListener("dispose",ze),Rn(O)}function Rn(T){Is(T),qt.remove(T)}function Is(T){let O=qt.get(T).programs;O!==void 0&&(O.forEach(function(q){tt.releaseProgram(q)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,H,W,yt){O===null&&(O=de);let Dt=W.isMesh&&W.matrixWorld.determinantAffine()<0,gt=Vx(T,O,q,H,W);vt.setMaterial(H,Dt);let Et=q.index,Bt=1;if(H.wireframe===!0){if(Et=V.getWireframeAttribute(q),Et===void 0)return;Bt=2}let ee=q.drawRange,ge=q.attributes.position,Lt=ee.start*Bt,xe=(ee.start+ee.count)*Bt;yt!==null&&(Lt=Math.max(Lt,yt.start*Bt),xe=Math.min(xe,(yt.start+yt.count)*Bt)),Et!==null?(Lt=Math.max(Lt,0),xe=Math.min(xe,Et.count)):ge!=null&&(Lt=Math.max(Lt,0),xe=Math.min(xe,ge.count));let mn=xe-Lt;if(mn<0||mn===1/0)return;ft.setup(W,H,gt,q,Et);let $e,We=$;if(Et!==null&&($e=E.get(Et),We=mt,We.setIndex($e)),W.isMesh)H.wireframe===!0?(vt.setLineWidth(H.wireframeLinewidth*Re()),We.setMode(B.LINES)):We.setMode(B.TRIANGLES);else if(W.isLine){let On=H.linewidth;On===void 0&&(On=1),vt.setLineWidth(On*Re()),W.isLineSegments?We.setMode(B.LINES):W.isLineLoop?We.setMode(B.LINE_LOOP):We.setMode(B.LINE_STRIP)}else W.isPoints?We.setMode(B.POINTS):W.isSprite&&We.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))We.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let On=W._multiDrawStarts,Nt=W._multiDrawCounts,Zn=W._multiDrawCount,De=Et?E.get(Et).bytesPerElement:1,or=qt.get(H).currentProgram.getUniforms();for(let Bn=0;Bn<Zn;Bn++)or.setValue(B,"_gl_DrawID",Bn),We.render(On[Bn]/De,Nt[Bn])}else if(W.isInstancedMesh)We.renderInstances(Lt,mn,W.count);else if(q.isInstancedBufferGeometry){let On=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Nt=Math.min(q.instanceCount,On);We.renderInstances(Lt,mn,Nt)}else We.render(Lt,mn)};function Ld(T,O,q,H){N!==null&&T.isNodeMaterial&&N.setObject(H,T),ht===!0&&j.setState(T,q,!1),T.transparent===!0&&T.side===Ln&&T.forceSinglePass===!1?(T.side=bn,T.needsUpdate=!0,sa(T,O,H),T.side=es,T.needsUpdate=!0,sa(T,O,H),T.side=Ln):sa(T,O,H)}this.compile=function(T,O,q=null){q===null&&(q=T),N!==null&&N.renderStart(T,O,q),b=J.get(q),b.init(O),w.push(b),q.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),T!==q&&T.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),Rt=this.localClippingEnabled,ht=j.init(this.clippingPlanes,Rt),ht===!0&&j.setGlobalState(this.clippingPlanes,O),N!==null&&pt.render(b.state.shadowsArray,q,O);let H=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let yt=W.material;if(yt)if(Array.isArray(yt))for(let Dt=0;Dt<yt.length;Dt++){let gt=yt[Dt];Ld(gt,q,O,W),H.add(gt)}else Ld(yt,q,O,W),H.add(yt)}),b=w.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(T,O,q=null){let H=this.compile(T,O,q);return new Promise(W=>{function yt(){if(H.forEach(function(Dt){let Et=qt.get(Dt).currentProgram;(Et===void 0||Et.isReady())&&H.delete(Dt)}),H.size===0){W(T);return}setTimeout(yt,10)}ce.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Xu=null;function Gx(T){Xu&&Xu(T)}function Nd(){rr.stop()}function Fd(){rr.start()}let rr=new Nm;rr.setAnimationLoop(Gx),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(T){Xu=T,ot.setAnimationLoop(T),T===null?rr.stop():rr.start()},ot.addEventListener("sessionstart",Nd),ot.addEventListener("sessionend",Fd),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(T,O);let q=ot.enabled===!0&&ot.isPresenting===!0,H=I!==null&&(it===null||q)&&I.begin(R,it);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,it),b=J.get(T,w.length),b.init(O),b.state.textureUnits=jt.getTextureUnits(),w.push(b),bt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?dt.setFromArrayCamera(O):et.setFromProjectionMatrix(bt,Ei,O.reversedDepth),Rt=this.localClippingEnabled,ht=j.init(this.clippingPlanes,Rt),S=_t.get(T,g.length),S.init(),g.push(S),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Dt=R.xr.getDepthSensingMesh();Dt!==null&&qu(Dt,O,-1/0,R.sortObjects)}qu(T,O,0,R.sortObjects),S.finish(),N!==null&&N.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(Xt,Ke),me=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,me&&F.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),ht===!0&&j.beginShadows();let W=b.state.shadowsArray;if(pt.render(W,T,O),ht===!0&&j.endShadows(),(H&&I.hasRenderPass())===!1){let Dt=S.opaque,gt=S.transmissive;if(b.setupLights(),O.isArrayCamera){let Et=O.cameras;if(gt.length>0)for(let Bt=0,ee=Et.length;Bt<ee;Bt++){let ge=Et[Bt];Od(Dt,gt,T,ge)}me&&F.render(T);for(let Bt=0,ee=Et.length;Bt<ee;Bt++){let ge=Et[Bt];Ud(S,T,ge,ge.viewport)}}else gt.length>0&&Od(Dt,gt,T,O),me&&F.render(T),Ud(S,T,O)}it!==null&&G===0&&(jt.updateMultisampleRenderTarget(it),jt.updateRenderTargetMipmap(it)),H&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),ft.resetDefaultState(),Y=-1,Q=null,w.pop(),w.length>0?(b=w[w.length-1],jt.setTextureUnits(b.state.textureUnits),ht===!0&&j.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,N!==null&&N.renderEnd()};function qu(T,O,q,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Dt=O.isArrayCamera?dt:et;if(!T.frustumCulled||T.intersectsFrustum(Dt)){H&&zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(bt);let gt=st.update(T),Et=T.material;Et.visible&&S.push(T,gt,Et,q,zt.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Dt=O.isArrayCamera?dt:et;if(!T.frustumCulled||T.intersectsFrustum(Dt)){let gt=st.update(T),Et=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),zt.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),zt.copy(gt.boundingSphere.center)),zt.applyMatrix4(T.matrixWorld).applyMatrix4(bt)),Array.isArray(Et)){let Bt=gt.groups;for(let ee=0,ge=Bt.length;ee<ge;ee++){let Lt=Bt[ee],xe=Et[Lt.materialIndex];xe&&xe.visible&&S.push(T,gt,xe,q,zt.z,Lt,O)}}else Et.visible&&S.push(T,gt,Et,q,zt.z,null,O)}}}let yt=T.children;for(let Dt=0,gt=yt.length;Dt<gt;Dt++)qu(yt[Dt],O,q,H)}function Ud(T,O,q,H){let{opaque:W,transmissive:yt,transparent:Dt}=T;b.setupLightsView(q),ht===!0&&j.setGlobalState(R.clippingPlanes,q),H&&vt.viewport(nt.copy(H)),W.length>0&&Xl(W,O,q),yt.length>0&&Xl(yt,O,q),Dt.length>0&&Xl(Dt,O,q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Od(T,O,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Lt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Dn(1,1,{generateMipmaps:!0,type:Lt?si:ii,minFilter:Hi,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let yt=b.state.transmissionRenderTarget[H.id],Dt=H.viewport||nt;yt.setSize(Dt.z*R.transmissionResolutionScale,Dt.w*R.transmissionResolutionScale);let gt=R.getRenderTarget(),Et=R.getActiveCubeFace(),Bt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(Z),xt=R.getClearAlpha(),xt<1&&R.setClearColor(16777215,.5),R.clear(),me&&F.render(q);let ee=R.toneMapping;R.toneMapping=Ai;let ge=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),ht===!0&&j.setGlobalState(R.clippingPlanes,H),Xl(T,q,H),jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let xe=0,mn=O.length;xe<mn;xe++){let $e=O[xe],{object:We,geometry:On,material:Nt,group:Zn}=$e;if(Nt.side===Ln&&We.layers.test(H.layers)){let De=Nt.side;Nt.side=bn,Nt.needsUpdate=!0,Bd(We,q,H,On,Nt,Zn),Nt.side=De,Nt.needsUpdate=!0,Lt=!0}}Lt===!0&&(jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt))}R.setRenderTarget(gt,Et,Bt),R.setClearColor(Z,xt),ge!==void 0&&(H.viewport=ge),R.toneMapping=ee}function Xl(T,O,q){let H=O.isScene===!0?O.overrideMaterial:null;for(let W=0,yt=T.length;W<yt;W++){let Dt=T[W],{object:gt,geometry:Et,group:Bt}=Dt,ee=Dt.material;ee.allowOverride===!0&&H!==null&&(ee=H),gt.layers.test(q.layers)&&Bd(gt,O,q,Et,ee,Bt)}}function Bd(T,O,q,H,W,yt){N!==null&&W.isNodeMaterial&&N.setObject(T,W),T.onBeforeRender(R,O,q,H,W,yt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,O,q,H,T,yt),W.transparent===!0&&W.side===Ln&&W.forceSinglePass===!1?(W.side=bn,W.needsUpdate=!0,R.renderBufferDirect(q,O,H,W,T,yt),W.side=es,W.needsUpdate=!0,R.renderBufferDirect(q,O,H,W,T,yt),W.side=Ln):R.renderBufferDirect(q,O,H,W,T,yt),T.onAfterRender(R,O,q,H,W,yt)}function zd(T){let O=0;for(let q of T)q.texture!==null&&O++;return O}function sa(T,O,q){O.isScene!==!0&&(O=de);let H=qt.get(T),W=b.state.lights,yt=b.state.shadowsArray,Dt=W.state.version,gt=tt.getParameters(T,W.state,yt,O,q,b.state.lightProbeGridArray),Et=tt.getProgramCacheKey(gt),Bt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let ee=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=P.get(T.envMap||H.environment,ee),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",ze),Bt=new Map,H.programs=Bt,H.programVariants=new Map);let ge=Bt.get(Et);if(ge!==void 0){if(H.currentProgram===ge&&H.lightsStateVersion===Dt)return Gd(T,gt),ge}else gt.uniforms=tt.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,q,gt),T.onBeforeCompile(gt,R),ge=tt.acquireProgram(gt,Et),Bt.set(Et,ge),H.uniforms=gt.uniforms;let Lt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=j.uniform),Gd(T,gt),H.needsLights=Xx(T),H.lightsStateVersion=Dt,H.needsLights&&(Lt.ambientLightColor.value=W.state.ambient,Lt.lightProbe.value=W.state.probe,Lt.sunLights.value=W.state.sun,Lt.sunLightShadows.value=W.state.sunShadow,Lt.directionalLights.value=W.state.directional,Lt.directionalLightShadows.value=W.state.directionalShadow,Lt.spotLights.value=W.state.spot,Lt.spotLightShadows.value=W.state.spotShadow,Lt.rectAreaLights.value=W.state.rectArea,Lt.ltc_1.value=W.state.rectAreaLTC1,Lt.ltc_2.value=W.state.rectAreaLTC2,Lt.pointLights.value=W.state.point,Lt.pointLightShadows.value=W.state.pointShadow,Lt.hemisphereLights.value=W.state.hemi,Lt.sunShadowMatrix.value=W.state.sunShadowMatrix,Lt.sunShadowCascade.value=W.state.sunShadowCascade,Lt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Lt.spotLightMatrix.value=W.state.spotLightMatrix,Lt.spotLightMap.value=W.state.spotLightMap,Lt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=zd(b.state.lightProbeGridArray),H.currentProgram=ge,H.uniformsList=null,ge}function Hx(T,O,q,H,W){let yt=qt.get(T),Dt=yt.currentProgram.id+","+H+","+W,gt=yt.programVariants.get(Dt);return gt===void 0?(gt=sa(T,O,q),yt.programVariants.set(Dt,gt)):(yt.currentProgram=gt,yt.uniformsList=null,yt.outputColorSpace=H,yt.toneMapping=W),gt}function kd(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Io.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Gd(T,O){let q=qt.get(T);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Vx(T,O,q,H,W){O.isScene!==!0&&(O=de),jt.resetTextureUnits();let yt=O.fog,Dt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,gt=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ve.workingColorSpace,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Bt=P.get(H.envMap||Dt,Et),ee=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ge=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!q.morphAttributes.position,xe=!!q.morphAttributes.normal,mn=!!q.morphAttributes.color,$e=Ai;H.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&($e=R.toneMapping);let We=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,On=We!==void 0?We.length:0,Nt=qt.get(H),Zn=b.state.lights;if(ht===!0&&(Rt===!0||T!==Q)){let nn=T===Q&&H.id===Y;j.setState(H,T,nn)}let De=!1,or=!1;H.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Zn.state.version||W.isBatchedMesh&&Nt.batching===!1||!W.isBatchedMesh&&Nt.batching===!0||W.isBatchedMesh&&Nt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Nt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Nt.instancing===!1||!W.isInstancedMesh&&Nt.instancing===!0||W.isSkinnedMesh&&Nt.skinning===!1||!W.isSkinnedMesh&&Nt.skinning===!0||W.isInstancedMesh&&Nt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Nt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Nt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Nt.instancingMorph===!1&&W.morphTexture!==null||Nt.envMap!==Bt||H.fog===!0&&Nt.fog!==yt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==j.numPlanes||Nt.numIntersection!==j.numIntersection)||Nt.vertexAlphas!==ee||Nt.vertexTangents!==ge||Nt.morphTargets!==Lt||Nt.morphNormals!==xe||Nt.morphColors!==mn||Nt.morphTargetsCount!==On||Nt.numLightProbeGrids!==zd(b.state.lightProbeGridArray)?De=!0:(Nt.outputColorSpace!==gt||Nt.toneMapping!==$e)&&(or=!0):(De=!0,Nt.__version=H.version);let Bn=Nt.currentProgram;(De===!0||or===!0)&&(Bn=or===!0?Hx(H,O,W,gt,$e):sa(H,O,W),N&&H.isNodeMaterial&&N.onUpdateProgram(H,Bn,Nt));let ql=!1,Ds=!1,ar=!1,we=Bn.getUniforms(),Fn=Nt.uniforms;if(vt.useProgram(Bn.program)&&(ql=!0,Ds=!0,ar=!0),H.id!==Y&&(Y=H.id,Ds=!0),ql||Q!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),we.setValue(B,"projectionMatrix",T.projectionMatrix),we.setValue(B,"viewMatrix",T.matrixWorldInverse);let Cn=we.map.cameraPosition;Cn!==void 0&&Cn.setValue(B,ne.setFromMatrixPosition(T.matrixWorld)),Ve.logarithmicDepthBuffer&&we.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&we.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ds=!0,ar=!0)}if(Nt.needsLights&&(Zn.state.sunShadowMap.length>0&&we.setValue(B,"sunShadowMap",Zn.state.sunShadowMap,jt),Zn.state.directionalShadowMap.length>0&&we.setValue(B,"directionalShadowMap",Zn.state.directionalShadowMap,jt),Zn.state.spotShadowMap.length>0&&we.setValue(B,"spotShadowMap",Zn.state.spotShadowMap,jt),Zn.state.pointShadowMap.length>0&&we.setValue(B,"pointShadowMap",Zn.state.pointShadowMap,jt)),W.isSkinnedMesh){we.setOptional(B,W,"bindMatrix"),we.setOptional(B,W,"bindMatrixInverse");let nn=W.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),we.setValue(B,"boneTexture",nn.boneTexture,jt))}W.isBatchedMesh&&(we.setOptional(B,W,"batchingTexture"),we.setValue(B,"batchingTexture",W._matricesTexture,jt),we.setOptional(B,W,"batchingIdTexture"),we.setValue(B,"batchingIdTexture",W._indirectTexture,jt),we.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&we.setValue(B,"batchingColorTexture",W._colorsTexture,jt));let Ni=q.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&K.update(W,q,Bn),(Ds||Nt.receiveShadow!==W.receiveShadow)&&(Nt.receiveShadow=W.receiveShadow,we.setValue(B,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(Fn.envMapIntensity.value=O.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=Yb()),Ds){if(we.setValue(B,"toneMappingExposure",R.toneMappingExposure),Nt.needsLights&&Wx(Fn,ar),yt&&H.fog===!0&&ut.refreshFogUniforms(Fn,yt),ut.refreshMaterialUniforms(Fn,H,Mt,Wt,b.state.transmissionRenderTarget[T.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let nn=v,Cn=0;for(let as of b.state.lightProbeGridArray)as.texture!==null&&(nn.textures[Cn]=as.texture,nn.min[Cn]=as.boundingBox.min,nn.max[Cn]=as.boundingBox.max,nn.resolution[Cn]=as.resolution,Cn++);for(let as in nn)nn[as].length=Cn;Fn.probesSH.value=nn.textures,Fn.probesMin.value=nn.min,Fn.probesMax.value=nn.max,Fn.probesResolution.value=nn.resolution}Io.upload(B,kd(Nt),Fn,jt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Io.upload(B,kd(Nt),Fn,jt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&we.setValue(B,"center",W.center),we.setValue(B,"modelViewMatrix",W.modelViewMatrix),we.setValue(B,"normalMatrix",W.normalMatrix),we.setValue(B,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let nn=H.uniformsGroups;for(let Cn=0,as=nn.length;Cn<as;Cn++){let Vd=nn[Cn];kt.update(Vd,Bn),kt.bind(Vd,Bn)}}return Bn}function Wx(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Xx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(T,O,q){let H=qt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),qt.get(T.texture).__webglTexture=O,qt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let q=qt.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,q=0){it=T,X=O,G=q;let H=null,W=!1,yt=!1;if(T){let gt=qt.get(T);if(gt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(B.FRAMEBUFFER,gt.__webglFramebuffer),nt.copy(T.viewport),Tt.copy(T.scissor),Pt=T.scissorTest,vt.viewport(nt),vt.scissor(Tt),vt.setScissorTest(Pt),Y=-1;return}else if(gt.__webglFramebuffer===void 0)jt.setupRenderTarget(T);else if(gt.__hasExternalTextures)jt.rebindTextures(T,qt.get(T.texture).__webglTexture,qt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ee=T.depthTexture;if(gt.__boundDepthTexture!==ee){if(ee!==null&&qt.has(ee)&&(T.width!==ee.image.width||T.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(T)}}let Et=T.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(yt=!0);let Bt=qt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[O])?H=Bt[O][q]:H=Bt[O],W=!0):T.samples>0&&jt.useMultisampledRTT(T)===!1?H=qt.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?H=Bt[q]:H=Bt,nt.copy(T.viewport),Tt.copy(T.scissor),Pt=T.scissorTest}else nt.copy(Yt).multiplyScalar(Mt).floor(),Tt.copy(oe).multiplyScalar(Mt).floor(),Pt=fe;if(q!==0&&(H=z),vt.bindFramebuffer(B.FRAMEBUFFER,H)&&vt.drawBuffers(T,H),vt.viewport(nt),vt.scissor(Tt),vt.setScissorTest(Pt),W){let gt=qt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt.__webglTexture,q)}else if(yt){let gt=O;for(let Et=0;Et<T.textures.length;Et++){let Bt=qt.get(T.textures[Et]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Et,Bt.__webglTexture,q,gt)}}else if(T!==null&&q!==0){let gt=qt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,q)}Y=-1};function Hd(T){let O=qt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Ve.textureFormatReadable(T.format),O.__typeReadable=Ve.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,q,H,W,yt,Dt,gt=0){if(!(T&&T.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=qt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt],Array.isArray(Et)&&(Et=Et[0])),Et){vt.bindFramebuffer(B.FRAMEBUFFER,Et);try{let Bt=T.textures[gt],ee=Bt.format,ge=Bt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let Lt=Hd(Bt);if(Lt.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&q>=0&&q<=T.height-W&&B.readPixels(O,q,H,W,lt.convert(ee),lt.convert(ge),yt)}finally{let Bt=it!==null?qt.get(it).__webglFramebuffer:null;vt.bindFramebuffer(B.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,O,q,H,W,yt,Dt,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=qt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt],Array.isArray(Et)&&(Et=Et[0])),Et)if(O>=0&&O<=T.width-H&&q>=0&&q<=T.height-W){vt.bindFramebuffer(B.FRAMEBUFFER,Et);let Bt=T.textures[gt],ee=Bt.format,ge=Bt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let Lt=Hd(Bt);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,xe),B.bufferData(B.PIXEL_PACK_BUFFER,yt.byteLength,B.STREAM_READ),B.readPixels(O,q,H,W,lt.convert(ee),lt.convert(ge),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let mn=it!==null?qt.get(it).__webglFramebuffer:null;vt.bindFramebuffer(B.FRAMEBUFFER,mn);let $e=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await nm(B,$e,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,xe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,yt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(xe),B.deleteSync($e),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,q=0){let H=Math.pow(2,-q),W=Math.floor(T.image.width*H),yt=Math.floor(T.image.height*H),Dt=O!==null?O.x:0,gt=O!==null?O.y:0;jt.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,Dt,gt,W,yt),vt.unbindTexture()},this.copyTextureToTexture=function(T,O,q=null,H=null,W=0,yt=0){let Dt,gt,Et,Bt,ee,ge,Lt,xe,mn,$e=T.isCompressedTexture?T.mipmaps[yt]:T.image;if(q!==null)Dt=q.max.x-q.min.x,gt=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,Bt=q.min.x,ee=q.min.y,ge=q.isBox3?q.min.z:0;else{let we=Math.pow(2,-W);Dt=Math.floor($e.width*we),gt=Math.floor($e.height*we),T.isDataArrayTexture?Et=$e.depth:T.isData3DTexture?Et=Math.floor($e.depth*we):Et=1,Bt=0,ee=0,ge=0}H!==null?(Lt=H.x,xe=H.y,mn=H.z):(Lt=0,xe=0,mn=0);let We=lt.convert(O.format),On=lt.convert(O.type),Nt;O.isData3DTexture?(jt.setTexture3D(O,0),Nt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(jt.setTexture2DArray(O,0),Nt=B.TEXTURE_2D_ARRAY):(jt.setTexture2D(O,0),Nt=B.TEXTURE_2D),vt.activeTexture(B.TEXTURE0),vt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),vt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),vt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Zn=vt.getParameter(B.UNPACK_ROW_LENGTH),De=vt.getParameter(B.UNPACK_IMAGE_HEIGHT),or=vt.getParameter(B.UNPACK_SKIP_PIXELS),Bn=vt.getParameter(B.UNPACK_SKIP_ROWS),ql=vt.getParameter(B.UNPACK_SKIP_IMAGES);vt.pixelStorei(B.UNPACK_ROW_LENGTH,$e.width),vt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,$e.height),vt.pixelStorei(B.UNPACK_SKIP_PIXELS,Bt),vt.pixelStorei(B.UNPACK_SKIP_ROWS,ee),vt.pixelStorei(B.UNPACK_SKIP_IMAGES,ge);let Ds=T.isDataArrayTexture||T.isData3DTexture,ar=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let we=qt.get(T),Fn=qt.get(O),Ni=qt.get(we.__renderTarget),nn=qt.get(Fn.__renderTarget);vt.bindFramebuffer(B.READ_FRAMEBUFFER,Ni.__webglFramebuffer),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let Cn=0;Cn<Et;Cn++)Ds&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.get(T).__webglTexture,W,ge+Cn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.get(O).__webglTexture,yt,mn+Cn)),B.blitFramebuffer(Bt,ee,Bt+Dt,ee+gt,Lt,xe,Lt+Dt,xe+gt,B.DEPTH_BUFFER_BIT,B.NEAREST);vt.bindFramebuffer(B.READ_FRAMEBUFFER,null),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||qt.has(T)){let we=qt.get(T),Fn=qt.get(O);vt.bindFramebuffer(B.READ_FRAMEBUFFER,L),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Ni=0;Ni<Et;Ni++)Ds?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,we.__webglTexture,W,ge+Ni):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,W),ar?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fn.__webglTexture,yt,mn+Ni):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Fn.__webglTexture,yt),W!==0?B.blitFramebuffer(Bt,ee,Bt+Dt,ee+gt,Lt,xe,Lt+Dt,xe+gt,B.COLOR_BUFFER_BIT,B.NEAREST):ar?B.copyTexSubImage3D(Nt,yt,Lt,xe,mn+Ni,Bt,ee,Dt,gt):B.copyTexSubImage2D(Nt,yt,Lt,xe,Bt,ee,Dt,gt);vt.bindFramebuffer(B.READ_FRAMEBUFFER,null),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ar?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Nt,yt,Lt,xe,mn,Dt,gt,Et,We,On,$e.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Nt,yt,Lt,xe,mn,Dt,gt,Et,We,$e.data):B.texSubImage3D(Nt,yt,Lt,xe,mn,Dt,gt,Et,We,On,$e):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,yt,Lt,xe,Dt,gt,We,On,$e.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,yt,Lt,xe,$e.width,$e.height,We,$e.data):B.texSubImage2D(B.TEXTURE_2D,yt,Lt,xe,Dt,gt,We,On,$e);vt.pixelStorei(B.UNPACK_ROW_LENGTH,Zn),vt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,De),vt.pixelStorei(B.UNPACK_SKIP_PIXELS,or),vt.pixelStorei(B.UNPACK_SKIP_ROWS,Bn),vt.pixelStorei(B.UNPACK_SKIP_IMAGES,ql),yt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Nt),vt.unbindTexture()},this.initRenderTarget=function(T){qt.get(T).__webglFramebuffer===void 0&&jt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?jt.setTextureCube(T,0):T.isData3DTexture?jt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?jt.setTexture2DArray(T,0):jt.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){X=0,G=0,it=null,vt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};function qm(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Te;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Xm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][f]);let d=Xm(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Xm(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new hn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let _=h.getComponent(f,d);a.setComponent(f+u,d,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var $b=Math.PI*2,Ys=(n,t,e)=>n+(t-n)*e,Qh=(n,t,e)=>Math.min(e,Math.max(t,n));function Lr(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Zm=(()=>{let t=Lr(5),e=new Uint8Array(256*256*4),i=f=>{let p=new Float32Array(f*f);for(let d=0;d<p.length;d++)p[d]=t();return p},s=(f,p)=>{let d=new Float32Array(65536),_=1,m=0;for(let x=0,M=f;x<p;x++,M*=2,_*=.5){let y=i(M);m+=_;for(let v=0;v<256;v++)for(let S=0;S<256;S++){let b=S/256*M,g=v/256*M,w=b|0,I=g|0,R=b-w,C=g-I;R=R*R*(3-2*R),C=C*C*(3-2*C);let N=(w+1)%M,z=(I+1)%M;d[v*256+S]+=_*Ys(Ys(y[I*M+w],y[I*M+N],R),Ys(y[z*M+w],y[z*M+N],R),C)}}for(let x=0;x<d.length;x++)d[x]/=m;return d},r=s(4,5),o=s(16,4),a=14,l=i(a),c=i(a),h=i(a);for(let f=0;f<256;f++)for(let p=0;p<256;p++){let d=p/256*a,_=f/256*a,m=d|0,x=_|0,M=9,y=9,v=0;for(let b=-1;b<2;b++)for(let g=-1;g<2;g++){let w=(m+g+a)%a,I=(x+b+a)%a,R=I*a+w,C=Math.hypot(m+g+l[R]-d,x+b+c[R]-_);C<M?(y=M,M=C,v=h[R]):C<y&&(y=C)}let S=(f*256+p)*4;e[S]=Qh((r[f*256+p]-.5)*1.9+.5,0,1)*255,e[S+1]=Qh((o[f*256+p]-.5)*1.8+.5,0,1)*255,e[S+2]=Qh(y-M,0,1)*255,e[S+3]=v*255}let u=new pr(e,256,256,vi);return u.wrapS=u.wrapT=uo,u.minFilter=Hi,u.magFilter=Un,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u})(),ke={uTime:{value:0},uNoise:{value:Zm},uNight:{value:0},uHero:{value:new U},uCenter:{value:new rt},uFocus:{value:new Ge(0,0,0,0)},uRim:{value:new Ft(.5,.6,.8)},uCloud:{value:.35},uPx:{value:1}},ss=document.getElementById("c"),Ze=new qh({canvas:ss,antialias:!0,powerPreference:"high-performance"});Ze.shadowMap.enabled=!0;Ze.shadowMap.type=Sr;Ze.info.autoReset=!1;var Ot=new dr;Ot.fog=new ba(11065584,40,120);var rn=new Gn(36,1,1,260),Kh=new Va(16777215,6126138,1);Ot.add(Kh);var Nn=new qa(16777215,3);Nn.castShadow=!0;Object.assign(Nn.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:1,far:110});Nn.shadow.bias=-5e-4;Nn.shadow.normalBias=.05;Nn.shadow.radius=2.2;Ot.add(Nn,Nn.target);var Dr=[],eu=new yr(16757854,0,13,1.5);Ot.add(eu);var tu=[0,1,2].map(()=>{let n=new yr(16754250,0,12,1.5);return Ot.add(n),n}),_s=[0,1].map(()=>{let n=new yr(16777215,0,12,1.6);return n.userData={t:0,d:1,i:0},Ot.add(n),n});function Zs(n,t,e,i,s=60,r=.3){let o=_s[0].userData.t/_s[0].userData.d<=_s[1].userData.t/_s[1].userData.d?_s[0]:_s[1];o.position.set(n,t,e),o.color.set(i),o.userData={t:r,d:r,i:s}}{let n=new dr;n.add(new Xe(new gi(10,24,12),new xn({side:bn,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){float h=normalize(p).y;vec3 c=mix(vec3(.95,.9,.8),vec3(.42,.62,.95),smoothstep(0.,.6,h));c=mix(c,vec3(.30,.33,.2),smoothstep(.02,-.15,h));c+=vec3(3.,2.5,1.8)*smoothstep(.9,.99,dot(normalize(p),normalize(vec3(.5,.7,.4))));gl_FragColor=vec4(c,1.);}"})));let t=new Do(Ze);Ot.environment=t.fromScene(n,.03).texture,t.dispose()}var Zb="uniform sampler2D uNoise;uniform float uTime;";function Wi({char:n=!1,sway:t=!1,fade:e=!1,instColor:i=!1,side:s=es}={}){let r=new Gs({vertexColors:!0,roughness:1,metalness:1,side:s});r.defines={...r.defines,...n&&{LF_CHAR:1},...t&&{LF_SWAY:1},...e&&{LF_FADE:1}};let o=r.userData.u=n?{uFlash:{value:0},uDis:{value:0},uGlowC:{value:new Ft(0,0,0)},uTint:{value:new Ft(1,1,1)}}:{};return r.onBeforeCompile=a=>{Object.assign(a.uniforms,ke,o),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
#endif`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vFx; varying vec3 vWP; varying vec3 vLP; ${Zb} uniform float uNight; uniform float uCloud; uniform vec4 uFocus; uniform vec3 uRim;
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
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>"lf"+ +n+ +t+ +e,r}var vn={solid:Wi({fade:!0}),foliage:Wi({sway:!0,fade:!0,side:Ln}),prop:Wi()};function Jb(n,t,e,i){let s=[],r=n/2,o=t/2,a=e/2,l=(d,_,m)=>{let x=_[0]-d[0],M=_[1]-d[1],y=_[2]-d[2],v=m[0]-d[0],S=m[1]-d[1],b=m[2]-d[2],g=(M*b-y*S)*d[0]+(y*v-x*b)*d[1]+(x*S-M*v)*d[2];s.push(...d,...g>0?_:m,...g>0?m:_)},c=(d,_,m,x)=>{l(d,_,m),l(d,m,x)},h=(d,_,m)=>[d*r,_*(o-i),m*(a-i)],u=(d,_,m)=>[d*(r-i),_*o,m*(a-i)],f=(d,_,m)=>[d*(r-i),_*(o-i),m*a];for(let d of[-1,1]){c(h(d,-1,-1),h(d,1,-1),h(d,1,1),h(d,-1,1)),c(u(-1,d,-1),u(1,d,-1),u(1,d,1),u(-1,d,1)),c(f(-1,-1,d),f(1,-1,d),f(1,1,d),f(-1,1,d));for(let _ of[-1,1]){c(h(d,_,-1),h(d,_,1),u(d,_,1),u(d,_,-1)),c(h(d,-1,_),h(d,1,_),f(d,1,_),f(d,-1,_)),c(u(-1,d,_),u(1,d,_),f(1,d,_),f(-1,d,_));for(let m of[-1,1])l(h(d,_,m),u(d,_,m),f(d,_,m))}}let p=new Te;return p.setAttribute("position",new Zt(s,3)),p}var Ym=new Map;function jb(n,t,e,i){let s=[n,t,e,i].map(o=>o.toFixed(3)).join(),r=Ym.get(s);return r||(r=i>.004?Jb(n,t,e,i):new ks(n,t,e),Ym.set(s,r)),r}var No=new fn,Pr=new Ft,Zh=new Ft,Le=class{constructor(t=1){this.g=[],this.rng=Lr(t),this.base=null}add(t,e,i=0,s=0,r=0,o={}){let a=t.index?t.toNonIndexed():t.clone();o.smooth||a.deleteAttribute("normal");for(let w of Object.keys(a.attributes))w!=="position"&&w!=="normal"&&a.deleteAttribute(w);a.computeBoundingBox();let l=a.boundingBox.min.y,c=Math.max(1e-4,a.boundingBox.max.y-l),h=a.attributes.position.count,u=new Float32Array(h*3),f=new Float32Array(h*4),p=a.attributes.position;Pr.set(e);let d=o.top!==void 0;d&&Zh.set(o.top);let _=o.grad??.18,m=o.jit??.06,x=[];for(let w=0;w<h;w++)x.push((p.getY(w)-l)/c);for(let w=0;w<h;w+=3){let I=1+(this.rng()-.5)*2*m;for(let R=0;R<3&&w+R<h;R++){let C=x[w+R],N=(1-_*(1-C))*I,z=(w+R)*3;u[z]=(d?Ys(Pr.r,Zh.r,C):Pr.r)*N,u[z+1]=(d?Ys(Pr.g,Zh.g,C):Pr.g)*N,u[z+2]=(d?Ys(Pr.b,Zh.b,C):Pr.b)*N}}No.position.set(i,s,r),No.rotation.set(...o.r||[0,0,0]);let M=o.s??1;Array.isArray(M)?No.scale.set(...M):No.scale.setScalar(M),No.updateMatrix(),a.applyMatrix4(No.matrix),this.base&&a.applyMatrix4(this.base),o.smooth||a.computeVertexNormals();let y=o.sway||0,v=o.em||0,S=o.metal||0,b=o.rough??.82,g=a.attributes.position;for(let w=0;w<h;w++)f[w*4]=v,f[w*4+1]=typeof y=="function"?y(g.getY(w)):y,f[w*4+2]=S,f[w*4+3]=b;return a.setAttribute("color",new hn(u,3)),a.setAttribute("aFx",new hn(f,4)),this.g.push(a),this}box(t,e,i,s,r,o,a,l={}){return this.add(jb(t,e,i,l.b??Math.min(.07,Math.min(t,e,i)*.22)),s,r,o,a,l)}cyl(t,e,i,s,r,o,a,l,c){return this.add(new Gi(t,e,i,s),r,o,a,l,c)}cone(t,e,i,s,r,o,a,l){return this.add(new Ra(t,e,i),s,r,o,a,l)}ball(t,e,i,s,r,o={}){return this.add(new gs(t,o.d??1),e,i,s,r,o)}rock(t,e,i,s,r,o={}){let a=new Ca(t,0),l=a.attributes.position,c=this.rng()*9;for(let h=0;h<l.count;h++){let u=l.getX(h),f=l.getY(h),p=l.getZ(h),d=1+Math.sin(u*5/t+c)*Math.cos(p*4/t+f*3/t+c)*.13;l.setXYZ(h,u*d,f*d,p*d)}return this.add(a,e,i,s,r,o)}torus(t,e,i,s,r,o,a={}){return this.add(new ka(t,e,a.a??5,a.b2??14,a.arc??$b),i,s,r,o,a)}plate(t,e,i,s,r,o,a={}){let l=new bo(t.map(u=>new rt(u[0],u[1]))),c=a.bev??e*.5,h=new za(l,{depth:Math.max(.001,e-c),bevelEnabled:c>0,bevelThickness:c/2,bevelSize:a.bs??c*.8,bevelSegments:1,curveSegments:3});return h.translate(0,0,-(e-c)/2),this.add(h,i,s,r,o,a)}tube(t,e,i,s={}){return this.add(new Ga(new yo(t.map(r=>new U(...r))),s.seg??t.length*3,e,s.a??5),i,0,0,0,s)}at(t,e,i,s=0,r=1){let o=new Ee().compose(new U(t,e,i),new ti().setFromEuler(new ni(0,s,0)),new U(r,r,r));return this.base=o,this}geo(){let t=qm(this.g);return this.g=[],t.computeBoundingSphere(),t.userData.shared=!0,t}mesh(t=vn.solid,e=!0){let i=new Xe(this.geo(),t);return i.castShadow=e,i.receiveShadow=!0,i}},$s={low:{dpr:1,post:!1,ao:!1,msaa:0,shadow:1024,grass:5e3,lights:1},medium:{dpr:1.5,post:!0,ao:!1,msaa:2,shadow:2048,grass:9e3,lights:3},high:{dpr:2,post:!0,ao:!0,msaa:4,shadow:2048,grass:17e3,lights:6},ultra:{dpr:2,post:!0,ao:!0,msaa:4,shadow:4096,grass:3e4,lights:6}};if(!Ze.extensions.has("EXT_color_buffer_float")&&!Ze.extensions.has("EXT_color_buffer_half_float"))for(let n in $s)Object.assign($s[n],{post:!1,ao:!1});var $m=["low","medium","high","ultra"],Jm=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,un={mode:"auto",tier:Jm?"medium":"high",onChange:[]};try{let n=localStorage.getItem("lanternfall.gfx");(n==="auto"||$s[n])&&(un.mode=n)}catch{}un.mode!=="auto"&&(un.tier=un.mode);function iu(n){un.mode=n,un.tier=n==="auto"?Jm?"medium":"high":n,_i.t=_i.n=0,_i.wait=2;try{localStorage.setItem("lanternfall.gfx",n)}catch{}w0()}function w0(){let n=$s[un.tier];Ze.toneMapping=n.post?Ai:$a,Nn.shadow.mapSize.x!==n.shadow&&(Nn.shadow.mapSize.set(n.shadow,n.shadow),Nn.shadow.map&&(Nn.shadow.map.dispose(),Nn.shadow.map=null)),[eu,_s[0],tu[0],_s[1],tu[1],tu[2]].forEach((e,i)=>{e.visible=i<n.lights}),ig(),un.onChange.forEach(e=>e(n))}var _i={t:0,n:0,wait:3};function jm(n){if(!(un.mode!=="auto"||un.tier==="low")){if(_i.wait>0){_i.wait-=Math.min(n,250)/1e3;return}_i.t+=n,_i.n++,!(_i.t<2500)&&(_i.t/_i.n>25&&(un.tier=$m[$m.indexOf(un.tier)-1],w0(),_i.wait=2),_i.t=_i.n=0)}}var Qb=new br(-1,1,1,-1,0,1),Qm=new dr,Km=new Te;Km.setAttribute("position",new Zt([-1,-1,0,3,-1,0,-1,3,0],3));var E0=new Xe(Km);E0.frustumCulled=!1;Qm.add(E0);var hl=(n,t,e={})=>new xn({uniforms:t,vertexShader:"varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;
`+n,depthTest:!1,depthWrite:!1,toneMapped:!1,...e});function ll(n,t){E0.material=n,Ze.setRenderTarget(t),Ze.render(Qm,Qb)}var Uo=()=>({value:new rt}),ys=()=>({value:null}),tg=`vec3 ok(vec3 c){uvec3 e=floatBitsToUint(c)&0x7f800000u;return any(equal(e,uvec3(0x7f800000u)))?vec3(0.):c;}
`,Jh=hl(tg+`uniform sampler2D t;uniform vec2 px;uniform float th;
void main(){vec3 c=ok(texture2D(t,vUv).rgb)*4.;vec2 h=px;
c+=ok(texture2D(t,vUv+vec2(-h.x,-h.y)).rgb)+ok(texture2D(t,vUv+vec2(h.x,-h.y)).rgb)+ok(texture2D(t,vUv+vec2(-h.x,h.y)).rgb)+ok(texture2D(t,vUv+h).rgb);c/=8.;
if(th>0.){c=min(c,vec3(14.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.2,l);}
gl_FragColor=vec4(c,1.);}`,{t:ys(),px:Uo(),th:{value:0}}),jh=hl(`uniform sampler2D t;uniform vec2 px;uniform float k;
void main(){vec2 h=px;vec3 c=texture2D(t,vUv).rgb*4.;
c+=2.*(texture2D(t,vUv+vec2(h.x,0.)).rgb+texture2D(t,vUv-vec2(h.x,0.)).rgb+texture2D(t,vUv+vec2(0.,h.y)).rgb+texture2D(t,vUv-vec2(0.,h.y)).rgb);
c+=texture2D(t,vUv+h).rgb+texture2D(t,vUv-h).rgb+texture2D(t,vUv+vec2(h.x,-h.y)).rgb+texture2D(t,vUv+vec2(-h.x,h.y)).rgb;
gl_FragColor=vec4(c/16.*k,1.);}`,{t:ys(),px:Uo(),k:{value:1}},{blending:Er,blendSrc:Xs,blendDst:Xs,transparent:!0}),eg=`uniform sampler2D d;uniform vec2 nf;uniform vec2 pj;
float vz(vec2 u){float z=texture2D(d,u).r;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}
vec3 vp(vec2 u){float z=vz(u);return vec3((u*2.-1.)*pj*z,z);}`,ng=()=>({d:ys(),nf:Uo(),pj:Uo()}),y0=hl(eg+`uniform vec2 px;
void main(){vec3 p=vp(vUv);if(p.z>120.){gl_FragColor=vec4(1.,p.z,0.,1.);return;}
vec3 a=vp(vUv+vec2(px.x,0.))-p,b=p-vp(vUv-vec2(px.x,0.)),c=vp(vUv+vec2(0.,px.y))-p,e=p-vp(vUv-vec2(0.,px.y));
vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));if(n.z>0.)n=-n;
float r=.75/(p.z*pj.y*2.),ang=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,o=0.;
for(int i=0;i<12;i++){float f=(float(i)+.5)/12.;ang+=2.4;vec2 u=vUv+vec2(cos(ang)*pj.y/pj.x,sin(ang))*r*sqrt(f);vec3 v=vp(u)-p;float dd=dot(v,v);o+=max(0.,dot(v,n)-.03)/(dd+.06)*step(dd,1.6);}
gl_FragColor=vec4(clamp(1.-o*.115,0.,1.),p.z,0.,1.);}`,{...ng(),px:Uo()}),b0=hl(`uniform sampler2D t;uniform vec2 px;
void main(){vec2 c=texture2D(t,vUv).rg;float s=0.,w=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=texture2D(t,vUv+(vec2(x,y)-.5)*px).rg;float k=1./(1.+8.*abs(q.g-c.g));s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`,{t:ys(),px:Uo()}),Ci={exposure:{value:1},sat:{value:1.1},lift:{value:new Ft(0,0,0)},gain:{value:new Ft(1,1,1)},bloom:{value:.9},vig:{value:.35},hurt:{value:0},dof:{value:new U(22,9,1)}},M0=hl(eg+tg+`uniform sampler2D t,b,h1,h2,ao;uniform float exposure,sat,bloom,vig,hurt,uTime,useAo;uniform vec3 lift,gain,dof;
vec3 aces(vec3 x){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(B*x,0.,1.);}
void main(){vec2 q=vUv-.5;float z=vz(vUv);
vec3 c=texture2D(t,vUv).rgb;if(any(equal(floatBitsToUint(c)&0x7f800000u,uvec3(0x7f800000u))))c=ok(texture2D(h1,vUv).rgb);
if(useAo>.5){float o=clamp(texture2D(ao,vUv).r,0.,1.);c*=mix(vec3(.16,.13,.24),vec3(1.),o);}
float co=max(smoothstep(dof.y*.55,dof.y*1.6,abs(z-dof.x)),smoothstep(.30,.56,abs(q.y))*.75)*dof.z;
c=mix(c,mix(texture2D(h1,vUv).rgb,texture2D(h2,vUv).rgb,smoothstep(.4,1.,co)),smoothstep(0.,.45,co));
c+=texture2D(b,vUv).rgb*bloom;
c*=exposure*gain;c=aces(c*1.45);
float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=lift*(1.-l)*(1.-l);c=mix(c,c*c*(3.-2.*c),.22);
float v=dot(q,q);c*=1.-vig*smoothstep(.12,.62,v);c=mix(c,vec3(.75,.03,.02),hurt*smoothstep(.08,.5,v));
c=max(c,0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;
gl_FragColor=vec4(c,1.);}`,{...ng(),t:ys(),b:ys(),h1:ys(),h2:ys(),ao:ys(),useAo:{value:0},uTime:ke.uTime,...Ci}),wn=null,S0={type:si,depthBuffer:!1};function Kb(n,t,e){if(wn&&([wn.main,wn.ao,wn.ao2,...wn.mips].forEach(c=>c&&c.dispose()),wn.main.depthTexture.dispose(),wn=null),!e.post)return;let i=new Dn(n,t,{type:si,samples:e.msaa,depthTexture:new ki(n,t)}),s=[],r=n,o=t;for(let c=0;c<7;c++)r=Math.max(2,r>>1),o=Math.max(2,o>>1),s.push(new Dn(r,o,S0));let a=Math.max(2,n>>1),l=Math.max(2,t>>1);wn={main:i,mips:s,ao:e.ao?new Dn(a,l,S0):null,ao2:e.ao?new Dn(a,l,S0):null}}function ig(){let n=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),e=$s[un.tier],i=Math.min(window.devicePixelRatio||1,e.dpr);Ze.setPixelRatio(i),Ze.setSize(n,t,!1),ke.uPx.value=i,rn.aspect=n/t,rn.updateProjectionMatrix(),Kb(Math.floor(n*i),Math.floor(t*i),e)}window.addEventListener("resize",ig);function T0(){if(Ze.info.reset(),!wn){Ze.toneMappingExposure=Ci.exposure.value*1.05,Ze.setRenderTarget(null),Ze.render(Ot,rn);return}let{main:n,mips:t}=wn;Ze.setRenderTarget(n),Ze.render(Ot,rn);let e=Math.tan(rn.fov*Math.PI/360)*rn.aspect,i=Math.tan(rn.fov*Math.PI/360);for(let a of[y0,M0])a.uniforms.d.value=n.depthTexture,a.uniforms.nf.value.set(rn.near,rn.far),a.uniforms.pj.value.set(e,i);let s=Ze.autoClear;Ze.autoClear=!1,wn.ao&&(y0.uniforms.px.value.set(1/n.width,1/n.height),ll(y0,wn.ao),b0.uniforms.t.value=wn.ao.texture,b0.uniforms.px.value.set(1/wn.ao.width,1/wn.ao.height),ll(b0,wn.ao2));let r=n;for(let a=0;a<t.length;a++)Jh.uniforms.t.value=r.texture,Jh.uniforms.px.value.set(1/r.width,1/r.height),Jh.uniforms.th.value=a===2?.95:0,ll(Jh,t[a]),r=t[a];for(let a=t.length-1;a>2;a--)jh.uniforms.t.value=t[a].texture,jh.uniforms.px.value.set(1/t[a].width,1/t[a].height),jh.uniforms.k.value=.8,ll(jh,t[a-1]);let o=M0.uniforms;o.t.value=n.texture,o.b.value=t[2].texture,o.h1.value=t[0].texture,o.h2.value=t[1].texture,o.useAo.value=wn.ao?1:0,o.ao.value=wn.ao?wn.ao2.texture:null,ll(M0,null),Ze.autoClear=s}var Ir={day:{az:.9,el:.95,sun:16773328,si:3.5,sky:13625599,gnd:8030792,hi:.95,env:.42,fog:12574958,top:4165596,ex:.98,night:0,sat:1.12,lift:[0,.004,.014],gain:[1.02,1,.98],rim:[.55,.62,.7],cloud:.4,bloom:.6},golden:{az:1.25,el:.62,sun:16764810,si:3.9,sky:16769728,gnd:8022592,hi:.85,env:.36,fog:16175776,top:6987984,ex:1,night:.25,sat:1.14,lift:[.012,.004,.02],gain:[1.05,1,.92],rim:[.9,.62,.35],cloud:.3,bloom:.75},sunset:{az:1.45,el:.42,sun:16751189,si:3.9,sky:15249608,gnd:6965832,hi:.85,env:.3,fog:15507324,top:5921448,ex:1.02,night:.65,sat:1.15,lift:[.02,0,.035],gain:[1.05,.97,.95],rim:[1.1,.5,.3],cloud:.2,bloom:.9},dusk:{az:-.9,el:.6,sun:11116799,si:1.7,sky:10129632,gnd:4867176,hi:1.15,env:.26,fog:7628968,top:2894954,ex:1.12,night:.9,sat:1.12,lift:[.012,.004,.04],gain:[1,.97,1.05],rim:[.7,.55,1.1],cloud:.1,bloom:1},night:{az:-.7,el:.85,sun:10470655,si:1.75,sky:7311320,gnd:2898520,hi:1.05,env:.2,fog:2901112,top:792120,ex:1.02,night:1,sat:1.12,lift:[0,.008,.035],gain:[.96,1,1.07],rim:[.45,.7,1.3],cloud:.25,bloom:1.05},blood:{az:-1.1,el:.6,sun:16748410,si:2.1,sky:9071296,gnd:4204618,hi:1.05,env:.2,fog:4990032,top:1838128,ex:1.04,night:1,sat:1.15,lift:[.022,0,.03],gain:[1.06,.95,1],rim:[1.4,.4,.5],cloud:.3,bloom:1.1},dawn:{az:1.3,el:.5,sun:16763296,si:3.7,sky:16767462,gnd:8022616,hi:1,env:.4,fog:16767176,top:8040680,ex:1.06,night:.3,sat:1.12,lift:[.018,.006,.02],gain:[1.04,1,.98],rim:[1,.7,.6],cloud:.2,bloom:.85}},A0=["golden","day","day","golden","golden","sunset","dusk","dusk","night","night","blood"],cl=n=>new Ft(n),sg=n=>({...n,sun:cl(n.sun),sky:cl(n.sky),gnd:cl(n.gnd),fog:cl(n.fog),top:cl(n.top)});for(let n in Ir)Ir[n]=sg(Ir[n]);var be=sg(Ir.golden);be.lift=[...be.lift];be.gain=[...be.gain];be.rim=[...be.rim];for(let n of["sun","sky","gnd","fog","top"])be[n]=Ir.golden[n].clone();var nu=Ir.golden,su={top:{value:be.top},hor:{value:be.fog},sunC:{value:be.sun},sunD:{value:new U},uNight:ke.uNight,uTime:ke.uTime,uNoise:ke.uNoise};function ul(n,t){nu=Ir[n]||nu,t&&R0(1e3)}function R0(n){let t=1-Math.exp(-.9*n);for(let e in nu){let i=nu[e];if(i.isColor)be[e].lerp(i,t);else if(Array.isArray(i))for(let s=0;s<3;s++)be[e][s]=Ys(be[e][s],i[s],t);else be[e]=Ys(be[e],i,t)}Nn.color.copy(be.sun),Nn.intensity=be.si,Kh.color.copy(be.sky),Kh.groundColor.copy(be.gnd),Kh.intensity=be.hi,Ot.environmentIntensity=be.env,Ot.fog.color.copy(be.fog),ke.uNight.value=be.night,ke.uCloud.value=be.cloud,ke.uRim.value.setRGB(...be.rim),Ci.exposure.value=be.ex,Ci.sat.value=be.sat,Ci.lift.value.setRGB(...be.lift),Ci.gain.value.setRGB(...be.gain),Ci.bloom.value=be.bloom,su.sunD.value.set(Math.sin(be.az)*Math.cos(be.el),Math.sin(be.el),Math.cos(be.az)*Math.cos(be.el))}R0(1e3);var Fo=new U;function rg(n,t,e,i){ke.uTime.value+=n,R0(n);let s=ke.uTime.value,r=ke.uNight.value,o=54/Nn.shadow.mapSize.x*8,a=Math.round(e.x/o)*o,l=Math.round(e.z/o)*o;if(Nn.target.position.set(a,0,l),Nn.position.copy(su.sunD.value).multiplyScalar(48).add(Nn.target.position),ke.uHero.value.set(t.x,0,t.z),ke.uCenter.value.set(e.x,e.z-3),eu.position.set(t.x-.6,3.1,t.z+1.7),eu.intensity=r*r*(13+Math.sin(s*9)*.8+Math.sin(s*23)*.5),Dr.length){let c=Dr.map(h=>[(h.x-e.x)**2+(h.z-e.z)**2,h]).sort((h,u)=>h[0]-u[0]);tu.forEach((h,u)=>{let f=c[u];f&&(h.position.set(f[1].x,f[1].y,f[1].z),h.intensity=r*13*Qh(1-(Math.sqrt(f[0])-15)/5,0,1)*(1+Math.sin(s*7+u*3)*.04))})}for(let c of _s){let h=c.userData;h.t>0?(h.t=Math.max(0,h.t-n),c.intensity=h.i*(h.t/h.d)**1.5):c.intensity=0}if(i){Fo.set(t.x,1,t.z);let c=-Fo.clone().applyMatrix4(rn.matrixWorldInverse).z;Fo.project(rn);let h=ss.width,u=ss.height;ke.uFocus.value.set((Fo.x*.5+.5)*h,(Fo.y*.5+.5)*u,u*.17,c),Ci.dof.value.set(c,13,.85)}else{ke.uFocus.value.z=0;let c=rn.position.distanceTo(Fo.set(t.x,1,t.z));Ci.dof.value.set(c,9,1)}}var og=w0;var yi=30,Vn=[],ae=Math.PI*2,ru=n=>((n+Math.PI)%ae+ae)%ae-Math.PI,ri=[-15,-9],ug=[.35,1.95,3.6,5.1],hu=[],fg=[],dg=fg,Bo=(n,t,e)=>new U(n,t,e),Fr=(n,t)=>{let e=Math.hypot(n,t);return e>34?(Math.sin(n*.31)+Math.cos(t*.27))*.45*Math.min(1,(e-34)/8)+Math.pow(Math.max(0,e-52)/40,2)*9:0},pg=`
float lfH(vec2 p){float r=length(p);return r>34.?(sin(p.x*.31)+cos(p.y*.27))*.45*min(1.,(r-34.)/8.)+pow(max(0.,r-52.)/40.,2.)*9.:0.;}
float lfRoad(vec2 p){float r=length(p);float m=1.-smoothstep(1.25,1.75,abs(r-18.3));
${ug.map(n=>`{vec2 d=vec2(${Math.sin(n).toFixed(5)},${Math.cos(n).toFixed(5)});float t=dot(p,d);m=max(m,(1.-smoothstep(1.35,1.9,abs(p.x*d.y-p.y*d.x)))*step(5.,t)*(1.-smoothstep(33.,37.,t)));}`).join(`
`)}
return m;}
float lfPlaza(vec2 p){return 1.-smoothstep(6.7,6.95,length(p));}
float lfPond(vec2 p){return 1.-smoothstep(4.9,5.9,length(p-vec2(${ri[0]}.,${ri[1]}.)));}
vec3 lfGrass(vec2 p){float a=texture2D(uNoise,p*.013).r,b=texture2D(uNoise,p*.05+.3).g;
return mix(mix(vec3(.115,.245,.035),vec3(.235,.36,.055),a),vec3(.36,.40,.085),smoothstep(.55,.95,b)*.55);}
`;function Oo(n,t,e=vn.solid,i=!0){if(!t.length)return null;if(t.length>40){let s=Array.from({length:8},()=>[]);if(t.forEach(r=>s[Math.floor((Math.atan2(r.x,r.z)/ae+.5)*7.999)].push(r)),s.every(r=>r.length<=40)||t.length>80)return s.map(r=>ag(n,r,e,i))}return ag(n,t,e,i)}function ag(n,t,e,i){if(!t.length)return null;let s=new mr(n,e,t.length),r=new fn,o=new Ft;return t.forEach((a,l)=>{r.position.set(a.x,a.y??0,a.z),r.rotation.set(a.rx||0,a.ry||0,a.rz||0);let c=a.s??1;Array.isArray(c)?r.scale.set(...c):r.scale.setScalar(c),r.updateMatrix(),s.setMatrixAt(l,r.matrix),s.setColorAt(l,o.set(a.c??16777215))}),s.castShadow=i,s.receiveShadow=!0,Ot.add(s),s}function tM(){let n=new mi(300,300,150,150);n.rotateX(-Math.PI/2);let t=n.attributes.position;for(let s=0;s<t.count;s++)t.setY(s,Fr(t.getX(s),t.getZ(s)));n.computeVertexNormals();let e=new Gs({roughness:.96,metalness:0});e.onBeforeCompile=s=>{Object.assign(s.uniforms,ke),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;uniform sampler2D uNoise;uniform float uTime,uCloud;`+pg).replace("#include <color_fragment>",`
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
reflectedLight.directDiffuse*=1.-uCloud*smoothstep(.45,.75,texture2D(uNoise,vWP.xz*.011+uTime*vec2(.0035,.002)).r);`)};let i=new Xe(n,e);i.receiveShadow=!0,Ot.add(i)}var lg,cg,ou=[54,46];function eM(n){let t=new _r({side:Ln,vertexColors:n==="flower"});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,ke),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aOff;attribute vec3 aCol;varying vec3 vC;varying vec3 vWP;uniform sampler2D uNoise;uniform float uTime;uniform vec3 uHero;uniform vec2 uCenter;`+pg.replace(/texture2D/g,"texture2D")).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`
vec2 sz=vec2(${ou[0]}.,${ou[1]}.);vec2 lo=uCenter-sz*.5;vec2 c=lo+mod(aOff.xy-lo,sz);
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
reflectedLight.directDiffuse*=1.-uCloud*smoothstep(.45,.75,texture2D(uNoise,vWP.xz*.011+uTime*vec2(.0035,.002)).r);`)},t.customProgramCacheKey=()=>"wrap"+n,t}function hg(n,t,e,i,s){let r=Lr(e==="flower"?77:33),o=new Mr;o.index=n.index;for(let u in n.attributes)o.setAttribute(u,n.attributes[u]);let a=new Float32Array(t*4),l=new Float32Array(t*3),c=new Ft;for(let u=0;u<t;u++){if(a.set([r()*ou[0],r()*ou[1],r()*ae,i*(.7+r()*.6)],u*4),s)c.set(s[Math.floor(r()*s.length)]);else{let f=.85+r()*.3;c.setRGB(f*(.95+r()*.15),f,f*.9)}l.set([c.r,c.g,c.b],u*3)}o.setAttribute("aOff",new zi(a,4)),o.setAttribute("aCol",new zi(l,3)),o.instanceCount=t;let h=new Xe(o,eM(e));return h.frustumCulled=!1,h.receiveShadow=!0,Ot.add(h),h}function nM(){let n=[],t=[],e=Lr(3);for(let h=0;h<4;h++){let u=h/4*ae+e(),f=Math.sin(u)*.09,p=Math.cos(u)*.09,d=.034,_=.3+e()*.22,m=Math.sin(u)*_*.42,x=Math.cos(u)*_*.42,M=Math.cos(u)*d,y=-Math.sin(u)*d,v=n.length/3;n.push(f-M,0,p-y,f+M,0,p+y,f-M*.7+m*.3,_*.55,p-y*.7+x*.3,f+M*.7+m*.3,_*.55,p+y*.7+x*.3,f+m,_,p+x),t.push(v,v+1,v+2,v+1,v+3,v+2,v+2,v+3,v+4)}let i=new Te;i.setAttribute("position",new Zt(n,3)),i.setAttribute("normal",new Zt(n.map((h,u)=>u%3===1?1:0),3)),i.setIndex(t),lg=hg(i,$s.ultra.grass,"grass",1);let s=[],r=[],o=[],a=(h,u,f,p)=>{let d=s.length/3;s.push(...h,...u,...f);for(let _=0;_<3;_++)r.push(p,p,p);o.push(d,d+1,d+2)};a([-.012,0,0],[.012,0,0],[0,.34,0],0);for(let h=0;h<5;h++){let u=h/5*ae,f=u+.62,p=u+.31;a([0,.335,0],[Math.sin(u)*.085,.36,Math.cos(u)*.085],[Math.sin(p)*.125,.35,Math.cos(p)*.125],1),a([0,.335,0],[Math.sin(p)*.125,.35,Math.cos(p)*.125],[Math.sin(f)*.085,.36,Math.cos(f)*.085],1)}let l=new Te;l.setAttribute("position",new Zt(s,3)),l.setAttribute("color",new Zt(r,3)),l.setAttribute("normal",new Zt(s.map((h,u)=>u%3===1?1:0),3)),l.setIndex(o),cg=hg(l,2600,"flower",1,[16777215,16774352,16763187,15753356,10123504,16742986]);let c=h=>{lg.geometry.instanceCount=h.grass,cg.geometry.instanceCount=Math.round(h.grass/11)};un.onChange.push(c),c($s[un.tier])}function C0(n,t,e,i,s){let r=new Gs({roughness:.08,metalness:0,transparent:!0});r.onBeforeCompile=l=>{Object.assign(l.uniforms,ke,{uR:{value:i},uJet:{value:s?1:0}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
normal=normalize(normal+(viewMatrix*vec4((h0-hx)*.9,0.,(h0-hz)*.9,0.)).xyz);}`)},r.customProgramCacheKey=()=>"water";let o=new xo(i,48);o.rotateX(-Math.PI/2);let a=new Xe(o,r);return a.position.set(n,t,e),a.receiveShadow=!0,Ot.add(a),a}var D0=9067060,Nr=6175266,au=11565119,Pi=3815234;function lu(n,t,e,i,s=.9,r=0){n.box(s*.94,s*.94,s*.94,11038778,t,e+s/2,i,{r:[0,r,0],jit:.1});let o=s*.13,a=s/2,l=(c,h,u,f,p,d)=>{let _=Bo(f,p,d).applyAxisAngle(Bo(0,1,0),r);n.box(c,h,u,8014886,t+_.x,e+a+_.y,i+_.z,{r:[0,r,0]})};for(let c of[-1,1])for(let h of[-1,1])l(o,s*1.02,o,c*(a-o/2),0,h*(a-o/2)),l(s*1.02,o,o,0,c*(a-o/2),h*(a-o/2)),l(o,o,s*1.02,c*(a-o/2),h*(a-o/2),0)}function L0(n,t,e,i,s=1){n.add(new vr([[0,0],[.32,0],[.4,.24],[.42,.48],[.4,.72],[.32,.96],[0,.96]].map(r=>new rt(r[0]*s,r[1]*s)),12),9394734,t,e,i,{jit:.14});for(let r of[.2,.76])n.cyl(.405*s,.405*s,.07*s,12,Pi,t,e+r*s,i,{metal:.6,rough:.5})}function I0(n,t,e,i,s){for(let r=0;r<7;r++){let o=r/7*ae;n.ball(.2*s,15234858,t+Math.sin(o)*.14*s,e+.17*s,i+Math.cos(o)*.14*s,{s:[.75,.9,.75],top:16095802})}n.cyl(.025*s,.04*s,.14*s,5,5929520,t,e+.39*s,i)}function cu(n,t,e,i,s=1){n.box(.3*s,.36*s,.3*s,16760928,t,e,i,{em:1.1,b:.02}),n.box(.2*s,.26*s,.2*s,16769184,t,e,i,{em:2.5});for(let r of[-1,1])for(let o of[-1,1])n.box(.05*s,.42*s,.05*s,Pi,t+r*.16*s,e,i+o*.16*s,{metal:.5,rough:.5});n.cone(.33*s,.24*s,4,Pi,t,e+.33*s,i,{r:[0,Math.PI/4,0],metal:.5,rough:.5}),n.box(.4*s,.06*s,.4*s,Pi,t,e-.22*s,i,{metal:.5,rough:.5}),n.ball(.05*s,Pi,t,e+.48*s,i,{d:0})}function iM(n){for(let t of[-1,0,1])n.box(1.7,.08,.17,au,0,.5,t*.19);for(let t of[0,1])n.box(1.7,.15,.07,au,0,.78+t*.2,-.32-t*.04,{r:[-.15,0,0]});for(let t of[-1,1])n.box(.1,.5,.5,Pi,t*.7,.25,0),n.box(.09,.6,.09,Pi,t*.7,.8,-.3,{r:[-.15,0,0]})}function sM(n,t,e){n.cyl(.62,.62,.9,12,14265160,t,.62,e,{r:[0,0,Math.PI/2],jit:.16});for(let i of[-.25,.25])n.cyl(.635,.635,.05,12,10119722,t+i,.62,e,{r:[0,0,Math.PI/2]})}function fl(n,t,e,i,s,r=1,o=!0,a=1){let l=new Le(a),c=l.rng;l.at(n,Fr(n,t),t,e,r);let h=4,u=4,f=3,p=6963750,d=10129796,_=.42,m=2.25;for(let C of[0,1,2,3])for(let N=0;N<7;N++){let z=-h/2+.28+N*.573,L=h/2+.03,k=[[z,L],[L,z],[z,-L],[-L,z]][C],X=.32+c()*.2;l.box(C%2?.26:.55,X,C%2?.55:.26,d,k[0],X/2,k[1],{jit:.16})}l.box(h,f,u,i,0,f/2,0,{grad:.3,jit:.02,b:.02});let x=[[-h/2,0],[h/2,0],[0,m]];l.plate(x,u,i,0,f,0,{bev:0,grad:0,jit:.02});let M=u/2+.04;for(let C of[-1,1]){for(let N of[-1,1])l.box(.24,f,.24,p,N*(h/2-.03),f/2,C*(u/2-.03));l.box(h+.1,.2,.14,p,0,f,C*M),l.box(h,.16,.12,p,0,1.32,C*M),l.box(.16,m-.25,.12,p,0,f+m/2-.1,C*M);for(let N of[-1,1])l.box(.14,1.35,.1,p,N*.98,f+.55,C*M,{r:[0,0,N*.62]}),l.box(.14,1.75,.1,p,C*M,2.15,N*1.4,{r:[N*.55,0,0]});l.box(.14,.2,u,p,C*(h/2+.02),f,0),l.box(.12,.16,u,p,C*(h/2+.04),1.32,0)}let y=Math.atan2(m,h/2),v=Math.hypot(h/2,m)+_,S=8,b=10,g=(u+_*2)/b,w=new Ft(s),I=new Ft;for(let C of[-1,1]){l.box(v,.12,u+_*2-.1,5912098,C*(Math.cos(y)*(v/2)),f+m-Math.sin(y)*(v/2),0,{r:[0,0,-C*y]});for(let N=0;N<S;N++)for(let z=0;z<b+N%2;z++){let L=(N+.62)/S*v,k=-u/2-_+(z+(N%2?0:.5))*g,X=.11+c()*.03;I.copy(w).multiplyScalar(.8+c()*.38+N/S*-.08),c()<.05&&I.lerp(new Ft(8034890),.5),l.box(v/S*1.28,.09,g*(N%2&&(z===0||z===b)?.5:.93),I.getHex(),C*(Math.cos(y)*L+Math.sin(y)*X),f+m-Math.sin(y)*L+Math.cos(y)*X,k+(N%2&&z===0?g*.25:N%2&&z===b?-g*.25:0),{r:[0,0,-C*(y-.07)],b:0,jit:.03,grad:.1,rough:.7})}}for(let C=0;C<9;C++)l.box(.34,.2,.6,s,0,f+m+.13,-u/2-_+.27+C*.54,{jit:.1});for(let C of[-1,1])for(let N of[-1,1])l.box(v,.22,.12,p,N*Math.cos(y)*v/2,f+m-Math.sin(y)*v/2+.03,C*(u/2+_),{r:[0,0,-N*y]});for(let C=0;C<6;C++)l.box(.66-C%2*.05,.3,.66-C%2*.05,10115656,1.05,f+.75+C*.3,-.9,{jit:.12});l.box(.82,.16,.82,d,1.05,f+2.5,-.9);{let C=Math.cos(e),N=Math.sin(e);fg.push({x:n+(1.05*C-.9*N)*r,y:(f+2.7)*r,z:t+(-1.05*N-.9*C)*r})}l.box(1.24,2,.16,p,0,1,M);for(let C=0;C<4;C++)l.box(.24,1.76,.12,4160106,-.375+C*.25,.92,M+.06,{jit:.1});for(let C of[.45,1.4])l.box(.96,.09,.05,Pi,0,C,M+.13,{metal:.5,rough:.5});l.ball(.06,15777872,.32,.95,M+.17,{metal:.8,rough:.3}),l.box(1.5,.14,.7,d,0,.07,M+.35),l.box(1.5,.1,.8,s,0,2.2,M+.3,{r:[.35,0,0]});let R=(C,N,z,L)=>{let k=(G,it,Y)=>{let Q=Bo(G,it,Y).applyAxisAngle(Bo(0,1,0),L);return[C+Q.x,N+Q.y,z+Q.z]},X=(G,it,Y,Q,nt,Tt={})=>l.box(G,it,Y,Q,...nt,{...Tt,r:[0,L,0]});X(.92,.98,.1,p,k(0,0,0)),X(.72,.78,.06,16761962,k(0,0,.05),{em:-2,rough:.15,b:0,jit:0,grad:0}),X(.07,.8,.07,15918799,k(0,0,.07)),X(.74,.07,.07,15918799,k(0,0,.07));for(let G of[-1,1])X(.32,.94,.07,s,k(G*.64,0,.05),{jit:.1});X(.98,.2,.26,au,k(0,-.6,.15));for(let G=0;G<6;G++){let it=k(-.4+G*.16,-.45,.16+G%2*.06);l.ball(.09,G%2?5937722:[15753356,16763187,16777215][G%3],...it,{d:0})}};for(let C of[-1,1])R(C*1.32,2.08,M,0);R(h/2+.05,2.08,0,Math.PI/2),R(-h/2-.05,2.08,0,-Math.PI/2),R(0,2.08,-M,Math.PI),L0(l,1.7,0,2.45,.8),lu(l,-1.75,0,2.45,.6,.3),cu(l,.92,1.75,M+.22,.6),Ot.add(l.mesh(vn.solid)),o&&(Vn.push({x:n,z:t,r:2.85*r}),Dr.push({x:n+Math.sin(e)*2.7*r+Math.cos(e)*.9*r,y:1.8,z:t+Math.cos(e)*2.7*r-Math.sin(e)*.9*r}))}function P0(n,t,e,i){let s=new Le(i),r=s.rng;s.at(n,0,t,r()*.6-.3);let o=16,a=16182488,l=1.45,c=2;for(let f=0;f<o;f++){let p=f/o*ae,d=(f+1)/o*ae,_=f%2?a:e,m=b=>1+(1/Math.max(Math.abs(Math.cos(b)),Math.abs(Math.sin(b)))-1)*.55,x=(b,g,w)=>[Math.sin(b)*g*m(b),w,Math.cos(b)*g*m(b)],M=[],y=(b,g,w,I)=>M.push(...b,...g,...w,...b,...w,...I);y(x(p,c,2.2),x(d,c,2.2),x(d,c*.5,2.2+l*.38),x(p,c*.5,2.2+l*.38)),M.push(...x(p,c*.5,2.2+l*.38),...x(d,c*.5,2.2+l*.38),0,2.2+l,0);let v=(p+d)/2;y(x(p,c,1.98),x(d,c,1.98),x(d,c,2.2),x(p,c,2.2)),M.push(...x(p,c,1.98),...x(v,c*1.01,1.82),...x(d,c,1.98));let S=new Te;S.setAttribute("position",new Zt(M,3)),s.add(S,_,0,0,0,{jit:.03,grad:.12})}s.ball(.13,15909198,0,2.2+l+.08,0,{metal:.7,rough:.35});for(let f of[-1,1])for(let p of[-1,1])s.cyl(.07,.08,2.3,7,Nr,f*1.25,1.1,p*1.25);s.box(2.1,.12,1.1,au,0,.92,.35),s.box(1.95,.85,.9,D0,0,.44,.35,{jit:.1});for(let f=0;f<6;f++)s.box(.05,.8,.05,Nr,-.85+f*.34,.45,.82);let h=[14172986,15902010,9420602,15913038,10112944];for(let f=0;f<3;f++){s.box(.56,.16,.7,8014886,-.66+f*.66,1.06,.35);for(let p=0;p<9;p++)s.ball(.1,h[(f+i)%5],-.84+f*.66+p%3*.18,1.17+r()*.04,.15+Math.floor(p/3)*.2,{rough:.45,jit:.1})}lu(s,-.7,0,-.75,.7,.2),L0(s,.6,0,-.75,.8),I0(s,-1.1,0,1.2,1.1),I0(s,1.2,0,1.15,.8),cu(s,0,1.72,.9,.55);let u=s.mesh(Wi({fade:!0,side:Ln}));Ot.add(u),Vn.push({x:n,z:t,r:1.6}),Dr.push({x:n,y:1.8,z:t+.9})}function rM(n){let t=new Le(n),e=t.rng;t.cyl(.13,.24,1.3,7,6964264,0,.6,0,{jit:.12});for(let s=0;s<4;s++){let r=s/4*ae+.4;t.cone(.1,.5,4,6175266,Math.sin(r)*.22,.08,Math.cos(r)*.22,{r:[Math.cos(r)*1.1,0,-Math.sin(r)*1.1]})}let i=12;for(let s=0;s<6;s++){let r=1.42*(1-s/7.2),o=.95+s*.56,a=1.05-s*.05,l=e()*3,c=[],h=[0,o+a,0],u=d=>{let _=l+d/i*ae;return[Math.sin(_)*r*.42,o+a*.45,Math.cos(_)*r*.42]},f=d=>{let _=d%i,m=_%2===0,x=l+d/i*ae,M=r*(m?1:.68);return[Math.sin(x)*M,o-(m?.16:-.06),Math.cos(x)*M]};for(let d=0;d<i;d++)c.push(...u(d),...u(d+1),...h),c.push(...f(d),...f(d+1),...u(d+1),...f(d),...u(d+1),...u(d)),c.push(...f(d+1),...f(d),0,o+.18,0);let p=new Te;p.setAttribute("position",new Zt(c,3)),t.add(p,1923638,0,0,0,{top:5941326,jit:.13,grad:.3,sway:d=>d*d*.05})}return t.geo()}function oM(n){let t=new Le(n),e=t.rng,i=r=>Math.max(0,r-.8)*.3;t.cyl(.12,.24,1.9,7,7555371,0,.9,0,{jit:.12});for(let r of[-1,1])t.cyl(.05,.1,.9,5,7555371,r*.3,1.75,.05*r,{r:[0,0,-r*.7]});return mg(t,[[0,2.55,0,1],[.75,2.2,.2,.68],[-.72,2.3,-.1,.7],[.1,2.15,.75,.66],[-.1,2.3,-.75,.68],[.32,3.15,.12,.66],[-.4,3,.25,.56]],9083520,16777215,i,1.75,3.8),t.geo()}function mg(n,t,e,i,s,r,o,a=.24,l=80){let c=n.rng,h=[],u=[],f=new U,p=new U,d=new U,_=new U,m=0,x=0,M=0;for(let v of t)m+=v[0]/t.length,x+=v[1]/t.length,M+=v[2]/t.length;for(let[v,S,b,g]of t){n.ball(g*.9,e,v,S,b,{smooth:!0,jit:0,grad:.4,sway:s});let w=Math.round(l*g*g*1.7)+8;for(let I=0;I<w;I++){let R=1-2*(I+.5)/w,C=I*2.39996+c()*.5,N=Math.sqrt(1-R*R);d.set(Math.sin(C)*N,R,Math.cos(C)*N);let z=v+d.x*g*.93,L=S+d.y*g*.86,k=b+d.z*g*.93;if(t.some(Pt=>Pt[3]!==g&&Math.hypot(z-Pt[0],L-Pt[1],k-Pt[2])<Pt[3]*.8))continue;f.set(c()-.5,c()-.5,c()-.5).cross(d).normalize(),p.copy(d).cross(f).addScaledVector(d,.45).normalize();let X=a*(.75+c()*.6),G=(Pt,Z,xt)=>[z+p.x*Pt*X+f.x*Z*X+d.x*xt*X,L+p.y*Pt*X+f.y*Z*X+d.y*xt*X,k+p.z*Pt*X+f.z*Z*X+d.z*xt*X],it=G(-.9,0,0),Y=G(0,.62,.05),Q=G(1.05,0,.35),nt=G(0,-.62,.05),Tt=G(0,0,.3);h.push(...it,...Y,...Tt,...Y,...Q,...Tt,...Q,...nt,...Tt,...nt,...it,...Tt),_.set(z-m,(L-x)*1.1+.25,k-M).normalize().lerp(d,.45).normalize();for(let Pt=0;Pt<12;Pt++)u.push(_.x,_.y,_.z)}}let y=new Te;y.setAttribute("position",new Zt(h,3)),y.setAttribute("normal",new Zt(u,3)),n.add(y,e,0,0,0,{smooth:!0,top:i,jit:.13,grad:.1,sway:s})}function aM(){let n=new Le(8);return mg(n,[[0,.35,0,.5],[.42,.27,.1,.36],[-.38,.28,-.1,.38],[.05,.25,.4,.34]],4885048,9226328,.08,0,.9,.2,70),n.geo()}function lM(n){let t=new Le(4),e=[14172986,15909198,4165514,16182488,4155064],i=0;for(let[r,o,a,l]of n){let c=Bo(...r),h=Bo(...o),u=Math.max(4,Math.round(c.distanceTo(h)/.62)),f=d=>{let _=c.clone().lerp(h,d);return _.y-=a*4*d*(1-d),_};t.tube(Array.from({length:9},(d,_)=>f(_/8).toArray()),.018,3813424,{a:3,seg:16});let p=Math.atan2(h.x-c.x,h.z-c.z);for(let d=1;d<u;d++){let _=f(d/u);l&&d%2===0?(t.ball(.085,[16765040,16751210,16770728][i%3],_.x,_.y-.1,_.z,{d:0,em:1.6,jit:0}),t.cyl(.035,.035,.07,5,Pi,_.x,_.y-.02,_.z)):t.add(new Te().setAttribute("position",new Zt([0,0,-.17,0,0,.17,0,-.38,0],3)),e[i%5],_.x,_.y,_.z,{r:[0,p,0],grad:0,sway:.7}),i++}}let s=t.mesh(vn.foliage);Ot.add(s)}function cM(){let n=new ye;n.position.set(3,Fr(3,-44),-44),n.rotation.y=.5,Ot.add(n);let t=new Le(9);for(let r of[-1,1])for(let o of[-1,1])t.box(.4,10.8,.4,4151208,o*.95,4.9,r*2.3,{r:[-r*.23,0,0]});for(let r of[-1,1])t.box(.3,.3,3.2,4151208,r*.95,4,0),t.box(.3,.3,4.6,4151208,r*.95,1.6,0);t.box(4,.5,6.5,D0,0,.2,0,{jit:.1}),n.add(t.mesh());let e=new ye;e.position.y=9.8,n.add(e),t=new Le(10);for(let r of[-.55,.55]){t.torus(6.4,.14,15253834,r,0,0,{r:[0,Math.PI/2,0],b2:40,metal:.3,rough:.5}),t.torus(3.4,.09,16182488,r,0,0,{r:[0,Math.PI/2,0],b2:32});for(let o=0;o<12;o++){let a=o/12*ae;t.box(.13,6.4,.13,o%2?16182488:14172986,r,Math.cos(a)*3.2,Math.sin(a)*3.2,{r:[a,0,0]})}for(let o=0;o<36;o++){let a=o/36*ae;t.ball(.13,o%2?16765040:16747114,r*1.35,Math.cos(a)*6.4,Math.sin(a)*6.4,{d:0,em:2.2})}}t.cyl(.55,.55,2.2,12,15909198,0,0,0,{r:[0,0,Math.PI/2],metal:.6,rough:.35}),e.add(t.mesh());let i=[],s=[14172986,4155064,15902010,4165514];for(let r=0;r<12;r++){let o=(r+.5)/12*ae;t=new Le(20+r),t.box(1.05,.62,1.05,s[r%4],0,-1.15,0),t.box(1.12,.1,1.12,16182488,0,-.83,0),t.cone(.95,.5,8,s[r%4],0,-.02,0);for(let l of[-1,1])for(let c of[-1,1])t.box(.06,.75,.06,16182488,l*.46,-.5,c*.46);t.ball(.09,16769184,0,-.35,0,{em:2.4});let a=t.mesh();a.position.set(0,Math.cos(o)*6.4,Math.sin(o)*6.4),e.add(a),i.push(a)}hu.push(r=>{e.rotation.x+=r*.12,i.forEach(o=>{o.rotation.x=-e.rotation.x})})}function hM(n,t){let e=Fr(n,t),i=new ye;i.position.set(n,e,t),i.rotation.y=Math.atan2(-n,-t)+.3,i.scale.setScalar(1.25),Ot.add(i);let s=new Le(14);for(let a=0;a<9;a++)s.cyl(1.95-a*.13,2.08-a*.13,.82,10,a<2?10129796:15917764,0,.4+a*.8,0,{jit:.06,grad:.05});s.cone(1.35,1.7,10,13124666,0,8.3,0,{jit:.12}),s.box(1.1,1.9,.3,Nr,0,.95,1.95);for(let a of[3.2,5.4])s.box(.8,.9,.2,Nr,0,a,1.72-(a-3)*.17),s.box(.6,.7,.2,16761962,0,a,1.78-(a-3)*.17,{em:-2});s.cyl(.18,.18,1.5,8,Nr,0,7.1,1.4,{r:[Math.PI/2,0,0]}),i.add(s.mesh());let r=new Le(15);for(let a=0;a<4;a++){let l=a/4*ae,c=Math.cos(l),h=Math.sin(l),u=(f,p,d,_,m,x=0)=>r.box(d,_,.08,m,f*c-p*h,f*h+p*c,x,{r:[0,0,l]});u(0,2.2,.16,4.4,Nr),u(.48,2.5,.8,3.4,16182488,-.04);for(let f=0;f<6;f++)u(.46,1+f*.62,.95,.07,D0,.03)}r.ball(.3,14725184,0,0,.05,{metal:.6,rough:.4});let o=r.mesh();o.position.set(0,7.1,2.2),i.add(o),hu.push(a=>{o.rotation.z-=a*.5})}function uM(){let n=new xn({side:bn,depthWrite:!1,fog:!1,uniforms:su,vertexShader:"varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=q.xyww;}",fragmentShader:`varying vec3 p;uniform vec3 top,hor,sunC,sunD;uniform float uNight,uTime;uniform sampler2D uNoise;
void main(){vec3 d=normalize(p);float h=max(d.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,h),.65));
float s=max(dot(d,sunD),0.);c+=sunC*(pow(s,6.)*.22+pow(s,60.)*.5+smoothstep(.9985,.9992,s)*7.);
vec2 q=d.xz/(d.y+.16);float n=texture2D(uNoise,q*.07+uTime*.0012).r*.65+texture2D(uNoise,q*.2+uTime*.002).g*.35;
float cl=smoothstep(.5,.75,n)*smoothstep(.02,.2,d.y);c=mix(c,mix(hor*1.1,sunC,.35)*(1.1-.5*uNight),cl*.75);
vec2 g=floor(d.xz/(d.y+.4)*90.);float st=fract(sin(dot(g,vec2(12.98,78.23)))*43758.5);c+=step(.9965,st)*(.5+.5*sin(uTime*2.+st*900.))*smoothstep(.8,1.,uNight)*(1.-cl)*smoothstep(.05,.3,d.y)*1.5;
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),t=new Xe(new gi(10,32,16),n);t.frustumCulled=!1,t.renderOrder=-10,Ot.add(t)}function fM(){let t=new Te,e=new Float32Array(260*3),i=Lr(6);for(let o=0;o<e.length;o++)e[o]=i();t.setAttribute("position",new hn(e,3));let s=new xn({transparent:!0,depthWrite:!1,blending:Ya,uniforms:ke,vertexShader:`uniform float uTime,uNight,uPx;uniform vec2 uCenter;varying float vA;varying vec3 vC;void main(){vec3 s=vec3(44.,5.,38.);vec3 p=position*s;p+=vec3(sin(uTime*.3+position.y*40.)*1.4+uTime*.25*(1.-uNight),sin(uTime*.5+position.x*50.)*.6,cos(uTime*.27+position.z*45.)*1.4);
vec2 lo=uCenter-s.xz*.5;p.xz=lo+mod(p.xz-lo,s.xz);p.y=mod(p.y,5.)+.25;vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
float bl=pow(.5+.5*sin(uTime*(1.+position.x*2.)+position.z*60.),3.);vA=mix(.28,bl*1.6,uNight)*smoothstep(0.,2.,-v.z-2.);vC=mix(vec3(1.,.95,.75),vec3(1.1,1.5,.35),uNight);gl_PointSize=uPx*mix(75.,190.,uNight)/-v.z;}`,fragmentShader:"varying float vA;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*7.)+smoothstep(.22,.1,d)*1.2;gl_FragColor=vec4(vC*a*vA*smoothstep(1.,.7,d),1.);}"}),r=new gr(t,s);r.frustumCulled=!1,Ot.add(r)}function gg(){let n=Lr(11),t=(y,v)=>y+n()*(v-y),e=y=>y[Math.floor(n()*y.length)];uM(),tM(),nM(),fM();let i=new Le(2).box(1,1,1,16777215,0,0,0,{b:.13,grad:.25,jit:.04}).geo(),s=[],r=[13088662,12101768,13812900,11115394,12562067];for(let y=0;y<7;y++){let v=2.55+y*.64,S=Math.round(v*ae/.86);for(let b=0;b<S;b++){let g=(b+y%2*.5)/S*ae+t(-.012,.012);s.push({x:Math.sin(g)*v,y:t(-.02,.012),z:Math.cos(g)*v,ry:g,s:[v*ae/S*.94,.14,.59],c:e(r)})}}for(let y=0;y<46;y++){let v=y/46*ae;s.push({x:Math.sin(v)*6.88,y:.06,z:Math.cos(v)*6.88,ry:v,s:[.88,.3,.34],c:e([10261638,9406330,11182740])})}for(let y of ug)for(let v=7.6;v<30;v+=.62)for(let S=-1;S<=1;S++)if(n()<.3){let b=S*.95+t(-.2,.2);s.push({x:Math.sin(y)*v+Math.cos(y)*b,y:-.025,z:Math.cos(y)*v-Math.sin(y)*b,ry:y+t(-.3,.3),s:[t(.5,.95),.12,t(.4,.62)],c:e(r)})}for(let y=0;y<150;y++)if(n()<.55){let v=y/150*ae,S=18.3+t(-1,1);s.push({x:Math.sin(v)*S,y:-.025,z:Math.cos(v)*S,ry:v+t(-.4,.4),s:[t(.5,.9),.12,t(.4,.6)],c:e(r)})}Oo(i,s,vn.prop,!1);{let y=new Le(3),v=13616562,S=11050894;y.cyl(2.12,2.25,.16,16,S,0,.08,0);for(let b=0;b<16;b++){let g=(b+.5)/16*ae;y.box(.8,.52,.34,b%2?v:S,Math.sin(g)*1.92,.4,Math.cos(g)*1.92,{r:[0,g,0]}),y.box(.84,.13,.46,v,Math.sin(g)*1.92,.7,Math.cos(g)*1.92,{r:[0,g,0]})}y.add(new vr([[.62,0],[.5,.3],[.26,.5],[.24,1.25],[.4,1.45],[1.02,1.75],[1.08,1.86],[.98,1.86],[.3,1.66],[.16,1.8],[.15,2.3],[.26,2.42],[.5,2.55],[.54,2.63],[.46,2.63],[0,2.52]].map(b=>new rt(...b)),14),v,0,.1,0,{jit:.05}),y.add(new Ti(.24),8380671,0,3.05,0,{em:1.5,s:[1,1.5,1]}),Ot.add(y.mesh())}C0(0,.56,0,1.78,!0),C0(0,1.9,0,.98,!0);{let y=new xn({transparent:!0,depthWrite:!1,side:Ln,uniforms:{...ke},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;uniform float uTime,uNight;uniform sampler2D uNoise;void main(){float n=texture2D(uNoise,vec2(vUv.x*1.5,vUv.y*.35+uTime*.55)).g*.6+texture2D(uNoise,vec2(vUv.x*3.,vUv.y*.7+uTime*.9)).r*.5;float a=smoothstep(.42,.72,n)*.75+.12;gl_FragColor=vec4(mix(vec3(.75,.93,1.),vec3(.35,.55,.85),uNight*.6),a*smoothstep(0.,.08,vUv.y));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),v=(S,b,g,w)=>{let I=[];for(let C=0;C<=8;C++){let N=C/8;I.push(new rt(S+(b-S)*Math.sqrt(N),g+(w-g)*N*N))}let R=new Xe(new vr(I.reverse(),28),y);R.position.y=.1,Ot.add(R)};v(1.06,1.34,1.82,.5),v(.52,.72,2.6,1.82)}Vn.push({x:0,z:0,r:2.2}),C0(ri[0],.07,ri[1],4.75,!1);{let y=new Le(21);for(let S=0;S<40;S++){let b=S/40*ae,g=4.95+t(-.12,.22);y.rock(t(.32,.56),e([11117204,9538173,12103840,8748916]),ri[0]+Math.sin(b)*g,.1,ri[1]+Math.cos(b)*g,{s:[1.1,.75,1],r:[0,n()*6,0],jit:.08})}for(let S=0;S<10;S++){let b=n()*ae,g=t(1.2,3.9),w=ri[0]+Math.sin(b)*g,I=ri[1]+Math.cos(b)*g,R=t(.28,.55);if(y.add(new xo(R,11,.3,5.7).rotateX(-Math.PI/2),5216828,w,.1,I,{r:[0,n()*6,0],jit:.1}),S%3===0){for(let C=0;C<7;C++){let N=C/7*ae;y.cone(.06,.24,4,16751296,w+Math.sin(N)*.1,.2,I+Math.cos(N)*.1,{r:[Math.cos(N)*.7,0,-Math.sin(N)*.7],top:16777215})}y.ball(.06,16765773,w,.2,I,{d:0})}}Ot.add(y.mesh(vn.solid));let v=new Le(22);for(let S=0;S<46;S++){let b=e([.6,2.4,4.3])+t(-.35,.35),g=4.4+t(-.4,.3),w=ri[0]+Math.sin(b)*g,I=ri[1]+Math.cos(b)*g,R=t(.9,1.7);v.cone(.035,R,3,5212724,w,R/2,I,{r:[t(-.12,.12),0,t(-.12,.12)],top:10142298,sway:C=>C*.5}),S%4===0&&v.cyl(.055,.055,.3,6,8014378,w,R*.95,I,{sway:R*.5})}Ot.add(v.mesh(vn.foliage))}Vn.push({x:ri[0],z:ri[1],r:4.9});for(let y=0;y<3;y++){let v=new Le(30+y),S=y?16175182:16777215,b=y?.6:1;v.ball(.26*b,S,0,.12*b,0,{s:[.85,.7,1.25],smooth:!0,d:2}),v.ball(.15*b,S,0,.42*b,.24*b,{smooth:!0,d:2}),v.cone(.06*b,.16*b,5,15895082,0,.4*b,.42*b,{r:[Math.PI/2,0,0]}),v.cone(.1*b,.24*b,4,S,0,.24*b,-.33*b,{r:[-.9,0,0]});for(let w of[-1,1])v.ball(.025*b,1118481,w*.09*b,.46*b,.34*b,{d:0}),v.ball(.16*b,S,w*.18*b,.17*b,-.02,{s:[.4,.6,1.2]});let g=v.mesh(vn.prop);Ot.add(g),hu.push((w,I)=>{let R=I*.16-y*.28,C=2.7+Math.sin(I*.2)*.7,N=ri[0]+Math.sin(R)*C,z=ri[1]+Math.cos(R)*C;g.position.set(N,.07+Math.sin(I*2.2+y)*.015,z),g.rotation.y=R+Math.PI/2})}fl(18.5,-10,-.5,16049864,12597551,1,!0,41),fl(-18.5,12.5,2.4,15653038,3496348,1,!0,42),fl(10.5,20,3.1,16181972,12076076,.9,!0,43),fl(-6,-22.5,.1,14995368,3112826,.95,!0,44);let o=[12597551,3496348,3112826,13198894,7292820],a=[16049864,15653038,14995368,14264440,16181972];for(let y=0;y<14;y++){let v=y/14*ae+t(-.1,.1),S=t(37,43);Math.abs(ru(v-Math.PI))<.35||Math.abs(ru(v-1.75))<.2||fl(Math.sin(v)*S,Math.cos(v)*S,v+Math.PI,e(a),e(o),t(.95,1.25),!1,50+y)}P0(10,3.5,13123631,1),P0(-10.5,-1.5,3495344,2),P0(5,-12,14254638,3);let l=[[],[],[]],c=[[],[]],h=[16777215,14217424,15269848,13166808],u=[8372298,9686096,6860100,15766842,14969392,15900860],f=(y,v,S)=>e(l).push({x:y,y:Fr(y,v),z:v,ry:n()*6,s:S*1.05,c:e(h)}),p=(y,v,S,b)=>e(c).push({x:y,y:Fr(y,v),z:v,ry:n()*6,s:S*.98,c:e(b?u.slice(3):u.slice(0,3))}),d=(y,v,S)=>Vn.every(b=>Math.hypot(y-b.x,v-b.z)>b.r+S),_=0,m=0;for(;_<16&&m++<500;){let y=n()*ae,v=t(9,27.5),S=Math.sin(y)*v,b=Math.cos(y)*v;if(!d(S,b,2.2)||Math.hypot(S,b-8)<5||v>16.3&&v<20.3)continue;let g=t(.95,1.25);n()<.5?f(S,b,g):p(S,b,g,n()<.35),Vn.push({x:S,z:b,r:.6*g}),_++}let x=[];for(let y=0;y<170;y++){let v=n()*ae,S=32.8+Math.pow(n(),1.7)*38,b=Math.sin(v)*S,g=Math.cos(v)*S;if(Math.abs(ru(v-Math.PI))<.3&&S<54||Math.abs(ru(v-1.75))<.12&&S<46||x.some(I=>Math.hypot(I[0]-b,I[1]-g)<1.7))continue;x.push([b,g]);let w=t(.95,1.7);n()<.6?f(b,g,w):p(b,g,w,n()<.4)}l.forEach((y,v)=>Oo(rM(60+v),y,vn.foliage)),c.forEach((y,v)=>Oo(oM(70+v),y,vn.foliage));let M=[];for(let y=0;y<90;y++){let v=n()*ae,S=t(31.6,36),b=Math.sin(v)*S,g=Math.cos(v)*S;M.push({x:b,y:Fr(b,g),z:g,ry:n()*6,s:t(.7,1.5),c:e([16777215,15269840,13693136])})}Oo(aM(),M,vn.foliage);{let v=[],S=[],b=yi+.9,g=ae*b/84,w=new Le(80).box(.24,1.2,.24,9067060,0,.6,0,{jit:.1}).cone(.2,.2,4,6963750,0,1.28,0,{r:[0,Math.PI/4,0]}).geo(),I=new Le(81).box(g*1.03,.15,.09,11039812,0,0,0,{jit:.1}).geo(),R=new Le(82);for(let C=0;C<84;C++){let N=C/84*ae,z=(C+.5)/84*ae;v.push({x:Math.sin(N)*b,z:Math.cos(N)*b,ry:N,rz:t(-.05,.05),c:e([16777215,14733504,16773344])});for(let L of[.42,.86])S.push({x:Math.sin(z)*b,y:L,z:Math.cos(z)*b,ry:z,rz:t(-.035,.035),c:e([16777215,15128262,16773344])});if(C%6===0){let L=Math.sin(N)*b,k=Math.cos(N)*b;R.box(.1,.8,.1,Nr,L,1.6,k),cu(R,L,2.15,k,.75),Dr.push({x:L*.98,y:2.1,z:k*.98})}}Oo(w,v),Oo(I,S),Ot.add(R.mesh())}{let y=new Le(83);for(let v=0;v<10;v++){let S=v/10*ae+.18,b=Math.sin(S)*20.4,g=Math.cos(S)*20.4;d(b,g,.6)&&(y.cyl(.2,.26,.3,8,9406330,b,.15,g),y.cyl(.06,.09,2.7,8,Pi,b,1.6,g,{metal:.5,rough:.5}),y.cyl(.12,.12,.09,8,Pi,b,.9,g,{metal:.5,rough:.5}),y.box(.62,.06,.06,Pi,b,2.55,g,{metal:.5}),cu(y,b,3.15,g,1.15),Dr.push({x:b,y:3,z:g}))}Ot.add(y.mesh())}{let v=[],S=new Le(84);for(let b=0;b<8;b++){let g=(b+.5)/8*ae,w=Math.sin(g)*7.5,I=Math.cos(g)*7.5;v.push([w,3.5,I]),S.cyl(.06,.09,3.6,7,b%2?16182488:13123631,w,1.8,I,{grad:.3}),S.ball(.13,15909198,w,3.66,I,{metal:.7,rough:.35}),S.cyl(.22,.28,.24,8,9406330,w,.12,I),S.ball(.24,4164148,w,.32,I,{top:8831572});for(let R=0;R<6;R++){let C=R/6*ae;S.ball(.075,[15753356,16763187,16777215][R%3],w+Math.sin(C)*.2,.42,I+Math.cos(C)*.2,{d:0})}}Ot.add(S.mesh()),lM(v.map((b,g)=>[b,v[(g+1)%8],.55,!0]).concat([[[-13,3.6,34],[0,3.8,33],.7,!0],[[0,3.8,33],[13,3.6,34],.7,!0]]))}{let y=new Le(85);for(let v=0;v<7;v++){let S=n()*ae,b=t(10,27),g=Math.sin(S)*b,w=Math.cos(S)*b;if(!d(g,w,1.5)||Math.hypot(g,w-8)<5)continue;let I=t(.7,1.15);y.rock(I,10459534,g,.32*I,w,{s:[1,.8,.95],r:[0,n()*6,.2],top:12367528}),y.rock(I*.5,9078139,g+I*.8,.15*I,w+I*.3,{r:[1,n()*6,0]}),y.ball(I*.55,6265404,g-I*.1,.8*I,w,{s:[1.1,.35,1]});for(let R=0;R<3;R++){let C=g-I*(.7+R*.16),N=w+I*(.65-R*.3),z=.14+R*.05;y.cyl(.035,.05,z,6,16050900,C,z/2,N),y.ball(.1,14172986,C,z,N,{s:[1,.7,1]})}Vn.push({x:g,z:w,r:I*.95})}for(let[v,S]of[[16,-6.5],[-15,16],[13.5,17],[-3,-19.5]])lu(y,v,0,S,.95,n()),lu(y,v+.1,.95,S,.6,n()*2),L0(y,v+1.05,0,S+.3,.95),I0(y,v+.4,0,S+.95,1),Vn.push({x:v+.5,z:S+.15,r:1.05});for(let v=0;v<9;v++){let S=v/9*ae+.5;sM(y,Math.sin(S)*33.3,Math.cos(S)*33.3)}for(let v=0;v<90;v++){let S=n()*ae,b=t(8,30);y.rock(t(.05,.13),11051152,Math.sin(S)*b,.03,Math.cos(S)*b,{})}Ot.add(y.mesh())}for(let y of[.95,2.75,4.35,5.75]){let v=new Le(90);v.at(Math.sin(y)*32.3,0,Math.cos(y)*32.3,y+Math.PI),iM(v),Ot.add(v.mesh())}cM(),hM(41,-8)}function xg(n,t){for(let e of hu)e(n,t)}var zo=Math.PI*2,dM=n=>1-(1-n)*(1-n),vg=(n=0,t=1)=>n+Math.random()*(t-n),yg=n=>n[Math.floor(Math.random()*n.length)],Ce={GLOW:0,SHOCK:1,TELE:2,LINE:3,PORTAL:4,FROST:5,RUNE:6,SCORCH:7,SLASH:8,THRUST:9,BOLT:10,PILLAR:11,WARD:12,STREAK:13},pM=`uniform float uKind,uBias;uniform vec4 uA;varying vec2 vUv;varying vec3 vN,vV;
void main(){vUv=uv;vec3 p=position;vec4 mv;
if(uKind<.5){mv=modelViewMatrix*vec4(0.,0.,0.,1.);float s=length(modelMatrix[0].xyz);mv.xy+=position.xy*s;}
else{if(uKind>7.5&&uKind<8.5){float a=(uv.x-.5)*uA.x;float r=mix(uA.y,1.,uv.y);p=vec3(sin(a)*r,(uv.y-.5)*uA.z+sin(uv.x*3.14)*uA.w,cos(a)*r);}
mv=modelViewMatrix*vec4(p,1.);}
vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;
if(uBias>0.){vec4 q=mv;q.z+=uBias;q=projectionMatrix*q;gl_Position.z=q.z/q.w*gl_Position.w;}}`,mM=`uniform float uKind,uP,uO,uTime,uSeed;uniform vec3 uC;uniform vec4 uA;uniform sampler2D uNoise;varying vec2 vUv;varying vec3 vN,vV;
vec4 nz(vec2 p){return texture2D(uNoise,p);}
float pw(float x,float e){return pow(max(x,0.),e);} // pow of a negative is not a number on Apple chips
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
 float ri=smoothstep(.03,.0,abs(r-.95))+smoothstep(.022,0.,abs(r-.74));float se=an*uA.x/6.2832+t*.12;float id=floor(se),f=fract(se);float g=step(.2,f)*step(f,.8)*step(.79,r)*step(r,.9)*step(.5,nz(vec2(id*.137+f*.22,r*.9+id*.31)+uSeed).g);a=ri*.8+g*.8+exp(-(r-.85)*(r-.85)*25.)*.13;a*=smoothstep(1.,.98,r);c*=1.35;}
else if(uKind<7.5){ // scorched, cracked earth
 vec4 n=nz(q*uA.x*.045+uSeed);float cr=1.-smoothstep(0.,.075,n.b);float m=smoothstep(1.,.25,r+(n.g-.5)*.7);float heat=pw(1.-uP,3.);float dark=m*(.42+cr*.5)*smoothstep(1.,.6,uP);vec3 g=uC*cr*m*heat*3.;gl_FragColor=vec4(g+vec3(.055,.04,.03)*dark,dark);
#include <tonemapping_fragment>
#include <colorspace_fragment>
return;}
else if(uKind<8.5){ // blade swoosh: x along the arc, y outwards
 float x=vUv.x;float head=uP*1.5;float tail=head-.95;float along=smoothstep(tail,head-.06,x)*smoothstep(head+.015,head-.01,x);
 float taper=pw(sin(clamp(vUv.x,0.,1.)*3.14159),.55);float n=nz(vec2(x*.32-uP*.3,vUv.y*.75)+uSeed).g,n2=nz(vec2(x*.12,vUv.y*2.2)+uSeed).g;float body=smoothstep(1.-taper*.98,1.-taper*.98+.5,vUv.y);float edge=smoothstep(.80,.95,vUv.y)*smoothstep(1.,.965,vUv.y);
 a=along*(body*(.10+1.1*smoothstep(.42,.62,n2)*smoothstep(.25,.7,n))+edge*1.5*taper);a*=1.-smoothstep(.55,1.,uP);c=mix(c*c,vec3(1.),edge*.6)*(.95+edge*1.3);}
else if(uKind<9.5){ // thrust lance
 float y=vUv.y;float w=(1.-y)*.75+.1;float x=abs(q.x)/w;float n=nz(vec2(q.x*.5,y*.35-uP*1.1)+uSeed).g;a=smoothstep(1.,.2,x)*smoothstep(.25,.7,n+.2*(1.-x))*smoothstep(0.,.25,y)*smoothstep(uP*3.,uP*3.-.5,y-.0)+smoothstep(.28,0.,x)*smoothstep(1.,.9,y)*.9;a*=(1.-uP);c=mix(c,vec3(1.),smoothstep(.3,0.,x)*.7)*1.7;}
else if(uKind<10.5){ // lightning
 float y=vUv.y;float s=floor(uP*7.)*.37+uSeed;float sp=smoothstep(0.,.1,y);float d=(nz(vec2(s,y*.22)).r-.5)*.85*sp+(nz(vec2(s+.4,y*.9)).g-.5)*.32*sp;float x=q.x-d;a=.012/(abs(x)+.004);a=min(a,3.)*smoothstep(1.,.6,abs(q.x));
 for(int i=0;i<3;i++){float f=float(i),y0=.32+f*.2;float b=d+(y0-y)*(mod(f,2.)<.5?1.1:-1.2)+(nz(vec2(s+f,y*1.1)).g-.5)*.25;a+=min(.0045/(abs(q.x-b)+.003),1.4)*step(y,y0)*step(y0-.26,y);}
 a*=(1.-uP)*(1.-uP*.3)*smoothstep(1.,.85,y);c=mix(c,vec3(1.),smoothstep(.6,2.,a))*2.2;}
else if(uKind<11.5){ // loot pillar
 float x=abs(q.x);float n=nz(vec2(q.x*.25,vUv.y*.25-t*.12)+uSeed).g;a=(exp(-x*x*9.)*.5+exp(-x*x*90.)*.7)*pw(1.-vUv.y,1.5)*(.6+.9*n)*smoothstep(1.,.8,x);c*=1.6;}
else if(uKind<12.5){ // ward bubble
 float f=1.-abs(dot(normalize(vN),normalize(vV)));vec4 n=nz(vUv*vec2(2.2,1.1)*.42+vec2(t*.01,0.));float hx=1.-smoothstep(0.,.07,n.b);a=pw(f,2.6)*.9+hx*(.12+.5*f)*(.55+.45*sin(t*3.+n.a*20.))+.03;c*=1.35;}
else { // projectile streak, head at y=1
 float y=vUv.y,x=abs(q.x)/(.12+.88*y);a=smoothstep(1.,0.,x)*y*y*smoothstep(1.,.93,y);c=mix(c,vec3(1.),smoothstep(.35,0.,x)*.7)*1.7;}
a*=uO;if(!(a>.003))discard;gl_FragColor=vec4(c*a,min(a,1.)*k);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,gM=new mi(2,2),xM=new mi(2,2).rotateX(-Math.PI/2).rotateY(Math.PI),vM=new mi(1,1).rotateX(-Math.PI/2).rotateY(Math.PI).translate(0,0,.5),_M=new mi(1,1).translate(0,.5,0),yM=new mi(1,1,36,1),bM=new gs(1,3),N0=new Set([Ce.SHOCK,Ce.TELE,Ce.PORTAL,Ce.FROST,Ce.RUNE,Ce.SCORCH]),O0=new Map;function Wn(n,t,e=1){let i=O0.get(n),s=i&&i.pop();if(!s){let o=new xn({vertexShader:pM,fragmentShader:mM,transparent:!0,depthWrite:!1,side:Ln,blending:Er,blendSrc:Xs,blendDst:Ao,uniforms:{uKind:{value:n},uP:{value:0},uO:{value:1},uC:{value:new Ft},uA:{value:new Ge},uSeed:{value:0},uBias:{value:N0.has(n)||n===Ce.LINE?.75:0},uTime:ke.uTime,uNoise:ke.uNoise}});s=new Xe(N0.has(n)?xM:n===Ce.LINE||n===Ce.THRUST||n===Ce.STREAK?vM:n===Ce.SLASH?yM:n===Ce.BOLT||n===Ce.PILLAR?_M:n===Ce.WARD?bM:gM,o),s.userData={kind:n,u:o.uniforms},s.renderOrder=n===Ce.SCORCH?1:N0.has(n)||n===Ce.LINE?2:5,s.frustumCulled=!1,s.isFx=!0}let r=s.userData.u;return r.uC.value.set(t),r.uO.value=e,r.uP.value=0,r.uSeed.value=Math.random(),r.uA.value.set(6,0,0,0),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.setScalar(1),s.visible=!0,s}function Xi(n){let t=[];n.traverse(e=>e.isFx&&t.push(e));for(let e of t){e.parent&&e.parent.remove(e);let i=O0.get(e.userData.kind);i||O0.set(e.userData.kind,i=[]),i.push(e)}}function qi(n,t,e=1){let i=Wn(Ce.GLOW,n,e);return i.scale.setScalar(t*.5),i}var du=(n,t)=>{n.userData.u.uO.value=t},Js=(n,t)=>{n.userData.u.uP.value=t},on={fxs:[],sim:!1};function Or(n,t,e){if(on.sim){Xi(n);return}Ot.add(n),e(n,0),on.fxs.push({obj:n,t:0,dur:t,upd:e})}function pu(n){let t=on.fxs;for(let e=t.length-1;e>=0;e--){let i=t[e];i.t+=n;let s=Math.min(1,i.t/i.dur);i.upd(i.obj,s),s>=1&&(Ot.remove(i.obj),Xi(i.obj),t.splice(e,1))}}function bg(){on.fxs.forEach(n=>{Ot.remove(n.obj),Xi(n.obj)}),on.fxs.length=0}function k0(n,t,e,i,s,r=16777215,o=1,a=1,l=0,c=null){if(on.sim)return;let h=new ye;h.position.set(n,o,t),h.rotation.order="YXZ",h.rotation.set(0,e,l);for(let u=0;u<2;u++){let f=Wn(Ce.SLASH,r,u?.55:1);f.userData.u.uA.value.set(s*a*(1.12-u*.12),.34,.14,0),f.scale.setScalar(i*(u?.84:1.06)),f.position.y=-u*.16,h.add(f)}Or(h,.3,(u,f)=>{c&&(u.position.x=c.x,u.position.z=c.z),u.children.forEach((p,d)=>Js(p,Math.max(0,f-d*.06)))})}function os(n,t,e,i,s=.4,r=.1){if(on.sim)return;let o=Wn(Ce.SHOCK,i);o.position.set(n,r,t),o.scale.setScalar(e*1.05),Or(o,s,(a,l)=>Js(a,dM(l)))}function G0(n,t,e,i=16734746,s=5){if(on.sim||on.fxs.filter(o=>o.scorch).length>12)return;let r=Wn(Ce.SCORCH,i);r.userData.u.uA.value.x=e,r.position.set(n,.045,t),r.scale.setScalar(e),Or(r,s,Js),on.fxs[on.fxs.length-1].scorch=!0}function Mg(n,t,e){if(on.sim)return;let i=new ye;i.position.set(n,0,t);let s=Wn(Ce.BOLT,e);s.scale.set(6,15,1),i.add(s);let r=qi(e,5,1);r.position.y=.7,i.add(r),Or(i,.34,(o,a)=>{Js(s,a),du(r,1-a)}),Zs(n,2.2,t,e,130,.3),G0(n,t,1.3,e,3),Ne("spark",n,.3,t,e,12,7,.14,.4,4)}function Sg(n,t,e,i,s){if(on.sim)return;let r=new ye;r.position.set(n,1,t),r.rotation.y=e;for(let o of[0,Math.PI/2]){let a=Wn(Ce.THRUST,s);a.rotation.z=o,a.scale.set(1.15,1,i*1.08),r.add(a)}Or(r,.22,(o,a)=>o.children.forEach(l=>Js(l,a)))}function dl(n,t,e,i,s,r){if(on.sim)return;let o=qi(i,s);o.position.set(n,t,e),Or(o,r,(a,l)=>{du(a,(1-l)**1.5),a.scale.setScalar(s*.5*(.7+l*.6))})}function wg(n,t,e){on.sim||(dl(n,.9,t,16760944,e*2.6,.22),os(n,t,e*1.15,16747069,.42),G0(n,t,e*.85),Zs(n,1.6,t,16747066,90,.35),Ne("fire",n,.6,t,16742946,16,e*2.2,.95,.45,2.2,0,e*.35),Ne("smoke",n,.8,t,3813420,7,e*.8,1.3,1.1,1.5,-.6,e*.4),Ne("spark",n,.6,t,16760928,14,e*3.2,.12,.6,5,11))}function ko(n,t,e,i=16767392){if(on.sim)return;os(n,t,e,i,.5),os(n,t,e*.62,16777215,.32),G0(n,t,e*.78,16752704,4),Zs(n,1.4,t,i,60,.3);let s=Math.round(10+e*3);for(let r=0;r<s;r++){let o=r/s*zo;Ne("smoke",n+Math.sin(o)*e*.45,.25,t+Math.cos(o)*e*.45,11771e3,1,.1,.8+e*.1,.8,.7,-.3,.2,Math.sin(o)*e*1.5,Math.cos(o)*e*1.5)}}var MM=new Le(77).cone(.3,1,5,7304592,0,.5,0,{top:7334143,em:.5,jit:.1}).geo(),SM=Wi();function Eg(n,t,e){if(on.sim)return;let i=new ye;i.position.set(n,0,t);for(let s=0;s<11;s++){let r=s/10*zo,o=new Xe(MM,SM),a=s===10?0:e*(s%2?.72:.42);o.castShadow=!0,o.position.set(Math.sin(r)*a,-.1,Math.cos(r)*a),o.rotation.set(Math.cos(r)*a*.2,r,-Math.sin(r)*a*.2),o.userData={h:s===10?2.9:vg(1.2,2.1),w:s===10?1.7:vg(.8,1.3),d:s*.012},i.add(o)}Or(i,.85,(s,r)=>s.children.forEach(o=>{let a=Math.max(0,r-o.userData.d),l=a<.12?a/.12:r>.72?1-(r-.72)/.28:1;o.scale.set(o.userData.w,o.userData.h*l+.01,o.userData.w)})),ko(n,t,e*.9,8382719)}function Tg(n,t,e,i){let s=Wn(Ce.TELE,i);return s.userData.u.uA.value.x=e,s.position.set(n,.09,t),s.scale.setScalar(e),s}function Ag(n,t,e,i,s,r){let o=Wn(Ce.LINE,r);return o.userData.u.uA.value.x=i,o.position.set(n,.09,t),o.rotation.y=e,o.scale.set(s,1,i),o}var Jn=700,Rg=new Mr().copy(new Le(1).box(1,1,1,16777215,0,0,0,{b:.16,grad:0,jit:0}).geo()),Cg=new _r;Cg.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow;varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow=aGlow;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vGlow*2.;")};var rs=new mr(Rg,Cg,Jn);rs.instanceMatrix.setUsage(Vh);rs.frustumCulled=!1;Ot.add(rs);var B0=new zi(new Float32Array(Jn),1);Rg.setAttribute("aGlow",B0);var qe=n=>new Float32Array(n),Me={x:qe(Jn),y:qe(Jn),z:qe(Jn),vx:qe(Jn),vy:qe(Jn),vz:qe(Jn),life:qe(Jn),max:qe(Jn),s:qe(Jn),g:qe(Jn)},F0=0,Ur=new Ft,z0=new Ee,_g=new ti,wM=new U,EM=new U,TM=new ni;Ur.set(1,1,1);for(let n=0;n<Jn;n++)rs.setMatrixAt(n,z0.makeScale(0,0,0)),rs.setColorAt(n,Ur);function Xn(n,t,e,i,s=10,r=5,o=.18,a=.6,l=4,c=14){if(!on.sim){for(let h=0;h<s;h++){let u=F0;F0=(F0+1)%Jn;let f=Math.random()*zo,p=r*(.4+Math.random()*.6),d=Array.isArray(i)?yg(i):i;Me.x[u]=n,Me.y[u]=t,Me.z[u]=e,Me.vx[u]=Math.sin(f)*p,Me.vz[u]=Math.cos(f)*p,Me.vy[u]=l*(.5+Math.random()),Me.life[u]=Me.max[u]=a*(.6+Math.random()*.6),Me.s[u]=o*(.6+Math.random()*.8),Me.g[u]=c,rs.setColorAt(u,Ur.set(d)),B0.array[u]=(d&255)===255||d>>16===255||(d>>8&255)===255?1:0}rs.instanceColor.needsUpdate=!0,B0.needsUpdate=!0}}var En=1100,ue={x:qe(En),y:qe(En),z:qe(En),vx:qe(En),vy:qe(En),vz:qe(En),life:qe(En),max:qe(En),s:qe(En),g:qe(En),k:qe(En),r:qe(En),gr:qe(En),b:qe(En)},U0=0,mu=new Te,uu=new hn(qe(En*3),3),fu=new hn(qe(En*4),4),bs=new hn(qe(En*4),4);[uu,fu,bs].forEach(n=>n.setUsage(Vh));mu.setAttribute("position",uu);mu.setAttribute("aCol",fu);mu.setAttribute("aDat",bs);var gu=new gr(mu,new xn({transparent:!0,depthWrite:!1,blending:Er,blendSrc:Xs,blendDst:Ao,uniforms:{uNoise:ke.uNoise,uRes:{value:700},uNight:ke.uNight},vertexShader:"attribute vec4 aCol,aDat;varying vec4 vC,vD;uniform float uRes;void main(){vC=aCol;vD=aDat;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=aDat.x<=0.?0.:aDat.x*uRes*projectionMatrix[1][1]/-m.z;if(aDat.x<=0.)gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:`varying vec4 vC,vD;uniform sampler2D uNoise;uniform float uNight;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float t=vD.y,a,k=0.;vec3 c=vC.rgb;
if(vD.z<.5){a=exp(-r*r*6.)+smoothstep(.35,.0,r)*1.4;c*=2.2;a*=1.-t;}
else{float s=sin(vD.w),e=cos(vD.w);vec2 p=mat2(e,s,-s,e)*q;float n=texture2D(uNoise,p*.13+vD.w*.37).g;float n2=texture2D(uNoise,p*.05+vD.w*.21).r;float m=smoothstep(.0,.42,(1.-r)*(.55+n)+(n2-.5)*.4-t*.55*step(vD.z,1.5));
 if(vD.z<1.5){float h=clamp((1.-r)*1.2+n*.6-t*1.1,0.,1.);c=mix(c*.55,mix(c*1.6,vec3(2.6,2.1,1.1),smoothstep(.55,1.,h)),h);a=m*(1.-t*t);k=.25;}
 else{c*=(.75+.5*(-q.y*.5+n))*mix(1.,.45,uNight);a=m*.62*(1.-t)*smoothstep(0.,.12,t);k=1.;}}
gl_FragColor=vec4(c*a,min(a,1.)*k);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));gu.frustumCulled=!1;gu.renderOrder=6;Ot.add(gu);var AM={spark:0,fire:1,smoke:2};function Ne(n,t,e,i,s,r=1,o=1,a=.4,l=.6,c=1,h=0,u=0,f=0,p=0){if(on.sim)return;let d=AM[n];for(let _=0;_<r;_++){let m=U0;U0=(U0+1)%En;let x=Math.random()*zo,M=o*(.3+Math.random()*.7),y=Math.random()*u,v=Math.random()*zo;ue.x[m]=t+Math.sin(v)*y,ue.y[m]=e+Math.random()*u*.5,ue.z[m]=i+Math.cos(v)*y,ue.vx[m]=Math.sin(x)*M+f,ue.vz[m]=Math.cos(x)*M+p,ue.vy[m]=c*(.4+Math.random()*.9),ue.life[m]=ue.max[m]=l*(.65+Math.random()*.7),ue.s[m]=a*(.7+Math.random()*.6),ue.g[m]=h,ue.k[m]=d,Ur.set(Array.isArray(s)?yg(s):s),fu.setXYZW(m,Ur.r,Ur.g,Ur.b,1),bs.setW(m,Math.random()*zo)}fu.needsUpdate=!0}function Pg(n){gu.material.uniforms.uRes.value=n*.5}function pl(n){for(let t=0;t<Jn;t++){if(Me.life[t]<=0)continue;if(Me.life[t]-=n,Me.life[t]<=0){rs.setMatrixAt(t,z0.makeScale(0,0,0));continue}Me.vy[t]-=Me.g[t]*n,Me.x[t]+=Me.vx[t]*n,Me.y[t]+=Me.vy[t]*n,Me.z[t]+=Me.vz[t]*n,Me.y[t]<.05&&(Me.y[t]=.05,Me.vy[t]*=-.35,Me.vx[t]*=.6,Me.vz[t]*=.6);let e=Me.s[t]*Math.min(1,Me.life[t]/Me.max[t]*2);_g.setFromEuler(TM.set(Me.life[t]*7,Me.life[t]*5,0)),rs.setMatrixAt(t,z0.compose(wM.set(Me.x[t],Me.y[t],Me.z[t]),_g,EM.set(e,e,e)))}rs.instanceMatrix.needsUpdate=!0;for(let t=0;t<En;t++){if(ue.life[t]<=0){bs.array[t*4]!==0&&(bs.array[t*4]=0);continue}ue.life[t]-=n;let e=1-Math.max(0,ue.life[t])/ue.max[t],i=Math.exp(-(ue.k[t]===0?1.2:3)*n);ue.vx[t]*=i,ue.vz[t]*=i,ue.vy[t]=ue.vy[t]*(ue.k[t]===0?1:Math.exp(-.8*n))-ue.g[t]*n,ue.x[t]+=ue.vx[t]*n,ue.y[t]=Math.max(.05,ue.y[t]+ue.vy[t]*n),ue.z[t]+=ue.vz[t]*n,uu.setXYZ(t,ue.x[t],ue.y[t],ue.z[t]);let s=ue.k[t]===0?1:ue.k[t]===1?.75+e*.5:.6+e*1.1;bs.array[t*4]=ue.life[t]>0?ue.s[t]*s:0,bs.array[t*4+1]=e,bs.array[t*4+2]=ue.k[t]}uu.needsUpdate=bs.needsUpdate=!0}function Ig(){Me.life.fill(1e-4),ue.life.fill(0),pl(.001)}var jn=Math.PI*2,Dg=new Map,Pe=(n,t)=>{let e=Dg.get(n);if(!e){let i=new Le(n.length*7+3);t(i),e=i.geo(),Dg.set(n,e)}return e},an=(n,t,e,i)=>{let s=new ye;return s.position.set(n,t,e),s.rotation.order="YXZ",i.add(s),s},Ie=(n,t,e,i=!0)=>{let s=new Xe(t,e);return s.castShadow=i,s.receiveShadow=!0,n.add(s),s},Lg=[];function Ng(){let n=Lg.pop()||Wi({char:!0}),t=n.userData.u;return t.uFlash.value=0,t.uDis.value=0,t.uGlowC.value.setRGB(0,0,0),t.uTint.value.setRGB(1,1,1),n}function Fg(n){Lg.push(n)}var Ye={metal:.75,rough:.32},Fe={metal:.8,rough:.3},oi=15393484,RM=(n,t,e,i,s,r,o,a={})=>{for(let l=0;l<t;l++){let c=l/t*jn+(a.a||0);n.cone(r,s,5,o,Math.sin(c)*e,i,Math.cos(c)*e,{...a,r:[Math.cos(c)*1.57,0,-Math.sin(c)*1.57]})}};function CM(n,t){let e=[0,8378623,16758845][t],i=[14673902,14217471,16772802][t],s=[0,1.4,1.7][t],r=[9080729,13227750,15909198][t],o=[5913124,3099256,8004656][t];return Pe(`w-${n}-${t}`,a=>{switch(n){case"sword":{a.cyl(.045,.05,.42,8,o,0,0,0);for(let l=0;l<5;l++)a.torus(.052,.012,2759700,0,-.16+l*.08,0,{r:[1.4,0,0],b2:8,a:4});if(a.ball(.09,r,0,.25,0,{...Fe,d:0}),a.add(new Ti(.05),t?e:12597551,0,.25,.07,{em:1}),a.plate([[-.38,-.02],[-.42,.1],[-.3,.05],[0,.09],[.3,.05],[.42,.1],[.38,-.02],[.12,-.12],[-.12,-.12]],.13,r,0,-.26,0,Fe),a.add(new Ti(.075),t?e:14172986,0,-.27,.07,{em:1.2,rough:.2}),a.plate([[-.115,0],[-.15,-.16],[-.125,-.3],[-.17,-1.35],[-.12,-1.68],[0,-2],[.12,-1.68],[.17,-1.35],[.125,-.3],[.15,-.16],[.115,0]],.075,i,0,-.34,0,{...Ye,bs:.045,grad:0}),a.box(.075,1.25,.1,t?e:10135218,0,-1.08,0,{...t?{em:s}:Ye,b:.02,grad:0}),t===2)for(let l of[-1,1])a.plate([[0,0],[l*.24,-.12],[l*.05,-.34]],.07,r,l*.13,-.42,0,Fe);break}case"bow":{let l=[9066034,4156058,10107436][t];for(let c of[-1,1])a.tube([[0,-.13,0],[0,-.14,c*.24],[0,-.03,c*.52],[0,.17,c*.76],[0,.2,c*.92]],.045,l,{a:6,seg:12,jit:.08}),a.cone(.06,.2,5,r,0,.16,c*.97,{r:[c*1.2,0,0],...Fe}),a.torus(.055,.02,r,0,-.03,c*.5,{r:[.4,0,0],b2:8,...Fe}),a.box(.012,.012,.93,16183520,0,.2,c*.46,{em:t?1.2:.2,b:0}),t&&a.plate([[0,0],[.18,-.16],[.42,-.02],[.2,.03]],.03,e,0,-.14,c*.2,{r:[0,-c*Math.PI/2,0],em:s*.7,bev:0});a.cyl(.058,.058,.24,8,o,0,-.13,0,{r:[Math.PI/2,0,0]});break}case"hammer":{a.cyl(.05,.06,1.35,8,8014378,0,-.42,0,{jit:.1});for(let l=0;l<4;l++)a.torus(.06,.016,o,0,.1-l*.09,0,{r:[1.5,0,0],b2:8});a.ball(.09,r,0,.28,0,{d:0,...Fe}),a.box(.62,.5,.5,i,0,-1.18,0,{...Ye,b:.1,rough:.42});for(let l of[-1,1])a.box(.13,.62,.62,r,l*.36,-1.18,0,{...Fe,b:.07}),a.cyl(.2,.25,.09,6,i,l*.46,-1.18,0,{r:[0,0,Math.PI/2],...Ye});a.cyl(.16,.16,.54,8,t?e:5923436,0,-1.18,0,{r:[Math.PI/2,0,0],em:s,rough:.4}),a.cone(.09,.22,4,r,0,-1.53,0,{r:[Math.PI,0,0],...Fe});break}case"daggers":a.cyl(.036,.042,.22,7,o,0,0,0),a.ball(.055,r,0,.13,0,{d:0,...Fe}),a.plate([[-.17,.04],[0,.02],[.17,.04],[.12,-.04],[-.12,-.04]],.07,r,0,-.13,0,Fe),a.plate([[-.06,0],[-.085,-.2],[-.03,-.46],[.07,-.66],[.08,-.36],[.055,0]],.05,i,0,-.17,0,{...Ye,bs:.02}),t&&a.box(.028,.34,.07,e,0,-.38,0,{em:s,b:0});break;case"staff":{let l=[16742954,16734880,16762941][t];a.tube([[0,.38,0],[.02,0,.01],[-.015,-.6,0],[0,-1.18,0]],.05,7029286,{a:6,seg:12,jit:.12}),a.torus(.06,.02,r,0,-1.02,0,{r:[1.57,0,0],b2:8,...Fe}),a.torus(.06,.02,r,0,.12,0,{r:[1.57,0,0],b2:8,...Fe});for(let c=0;c<4;c++){let h=c/4*jn,u=Math.sin(h),f=Math.cos(h);a.tube([[0,-1.12,0],[u*.19,-1.27,f*.19],[u*.2,-1.5,f*.2],[u*.06,-1.76,f*.06]],.028,r,{a:5,seg:8,...Fe})}a.add(new Ti(.17),l,0,-1.48,0,{em:2.6,s:[1,1.3,1],jit:.2});break}case"spear":a.cyl(.036,.042,2.5,7,[9067060,3824262,8004656][t],0,-.62,0);for(let l=0;l<3;l++)a.torus(.048,.016,r,0,-.1-l*.1,0,{r:[1.57,0,0],b2:8,...Fe});a.cone(.05,.2,5,r,0,.72,0,Fe),a.plate([[-.05,0],[-.19,-.2],[-.1,-.42],[0,-.78],[.1,-.42],[.19,-.2],[.05,0]],.07,i,0,-1.86,0,{...Ye,bs:.03}),a.box(.045,.42,.09,t?e:5943551,0,-2.2,0,{em:t?s:.7,b:.01});for(let l of[-1,1])a.plate([[0,0],[l*.2,.05],[l*.26,-.22],[l*.1,-.1]],.05,r,0,-1.84,0,Fe);for(let l=0;l<6;l++){let c=l/6*jn;a.cone(.03,.3,4,14172986,Math.sin(c)*.06,-1.66,Math.cos(c)*.06,{r:[Math.cos(c)*.3,0,-Math.sin(c)*.3]})}break}})}var xu=n=>n>=6?2:n>=3?1:0,H0=[12903167,9428223,16760909];function Ho(n,t=1){let e=new ye,i=xu(t);if(Ie(e,CM(n,i),vn.prop),n==="staff"){let s=qi([16742954,16734880,16762941][i],1.5,.8);s.position.y=-1.48,e.add(s)}return e}function Ug(){let n=Wi({char:!0}),t=new ye;Ot.add(t);let e=new ye;t.add(e);let i=15976866,s=12139052,r=9184800,o=15918278,a=6044196,l=3810842,c=6961696,h=S=>{let b=an(S*.18,.84,0,e);Ie(b,Pe("h-th",w=>w.box(.29,.46,.32,5522490,0,-.18,0).box(.33,.14,.36,s,0,-.02,0)),n);let g=an(0,-.4,0,b);return Ie(g,Pe("h-sh",w=>w.box(.25,.34,.28,l,0,-.14,0).box(.31,.12,.34,a,0,-.03,0).box(.29,.17,.45,l,0,-.35,.07).box(.31,.06,.48,2102286,0,-.42,.07).box(.2,.18,.08,13226457,0,.02,.17,Ye)),n),b.userData.kn=g,b},u=h(-1),f=h(1);Ie(e,Pe("h-torso",S=>{S.add(new Gi(.4,.33,.72,8,1).rotateY(Math.PI/8),s,0,1.26,0,{s:[1,1,.74]});for(let b=0;b<9;b++){let g=b/9*jn;Math.cos(g)>.92||S.box(.27,.36,.07,b%2?s:r,Math.sin(g)*.36,.78,Math.cos(g)*.27,{r:[Math.cos(g)*-.22,g*.9,Math.sin(g)*.2]})}S.box(.72,.13,.52,a,0,.94,0),S.box(.17,.17,.07,15777872,0,.94,.27,Fe);for(let b of[-1,1])S.box(.16,.18,.13,8015408,b*.27,.86,.24);S.plate([[-.3,.26],[-.33,-.06],[-.16,-.28],[.16,-.28],[.33,-.06],[.3,.26],[.12,.2],[-.12,.2]],.11,13884388,0,1.33,.27,Ye),S.add(new Ti(.085),16758845,0,1.33,.36,{em:1.6}),S.box(.1,.9,.05,a,.02,1.28,-.28,{r:[0,0,.7]}),S.torus(.25,.1,15905082,0,1.63,.01,{r:[1.45,0,0],a:6,b2:12,s:[1.1,.95,1],jit:.08}),S.box(.15,.4,.07,15905082,.16,1.42,.35,{r:[-.12,0,.12]}),S.box(.13,.28,.06,14719530,.02,1.47,.36,{r:[-.1,0,-.1]})}),n);let p=an(0,1.63,0,e);Ie(p,Pe("h-head",S=>{S.box(.6,.56,.54,i,0,.32,.01,{b:.13,grad:.1}),S.box(.09,.09,.09,15250572,0,.27,.29);for(let g of[-1,1])S.box(.085,.13,.04,1840144,g*.145,.33,.275,{b:.02,rough:.2}),S.box(.03,.035,.02,16777215,g*.145+.02,.37,.297,{em:.6,b:0}),S.box(.13,.035,.04,c,g*.15,.435,.28,{r:[0,0,-g*.12]}),S.box(.07,.03,.02,15768192,g*.21,.23,.278,{b:0}),S.box(.1,.15,.13,i,g*.32,.29,0);S.box(.12,.025,.03,11033160,.01,.16,.28,{b:0});let b=(g,w,I,R,C,N,z,L=c)=>S.box(g,w,I,L,R,C,N,{r:z,b:.05,jit:.1});b(.68,.26,.62,0,.61,-.03,[-.08,0,0]),b(.68,.46,.2,0,.42,-.27,[.05,0,0]),b(.26,.2,.2,-.22,.56,.24,[.3,.2,.35]),b(.28,.22,.2,.04,.6,.27,[.35,0,-.2]),b(.22,.2,.18,.25,.54,.22,[.3,-.2,-.5]),b(.12,.3,.26,-.32,.42,-.08,[0,0,.06]),b(.12,.3,.26,.32,.42,-.08,[0,0,-.06]),b(.2,.3,.2,.05,.77,-.1,[-.7,0,-.3],8210472),b(.18,.24,.18,-.16,.74,-.06,[-.6,0,.5],8210472),b(.24,.24,.24,0,.62,-.38,[-.6,0,0])}),n);let d=[],_=an(0,1.57,-.27,e);d.push(_);for(let S=0;S<3;S++){let b=.66+S*.13;Ie(_,Pe("h-cape"+S,g=>{if(g.box(b,.42,.055,[10824995,9971744,9052956][S],0,-.19,0,{jit:.03,grad:.12}),S===2)for(let w=0;w<5;w++)g.box(b/5-.012,.07,.066,15909198,(w-2)*b/5,-.36,0,{jit:.05})}),n),S<2&&(_=an(0,-.38,0,_),d.push(_))}let m=S=>{let b=an(S*.47,1.5,0,e);Ie(b,Pe("h-ua"+S,w=>{w.box(.23,.38,.25,o,0,-.16,0),w.add(new gi(.25,8,4,0,jn,0,1.5),13884388,S*.03,0,0,{s:[1.05,.95,1.15],...Ye}),w.torus(.25,.03,15777872,S*.03,-.01,0,{r:[1.57,0,0],b2:10,s:[1.05,1.12,1],...Fe})}),n);let g=an(0,-.34,0,b);return Ie(g,Pe("h-fa",w=>w.box(.22,.28,.24,a,0,-.12,0).box(.255,.07,.275,15777872,0,-.02,0,Fe).box(.2,.2,.22,i,0,-.31,.01,{b:.06}).box(.07,.12,.08,i,0,-.29,.13)),n),b.userData.el=g,b.userData.hand=an(0,-.33,0,g),b},x=m(-1),M=m(1),y=an(-.42,.98,.06,e);Ie(y,Pe("h-lan",S=>{S.box(.15,.17,.15,16762976,0,-.17,0,{em:2.2,b:.02}),S.cone(.14,.09,4,3815234,0,-.04,0,{r:[0,.785,0],...Ye}),S.box(.19,.035,.19,3815234,0,-.27,0,Ye);for(let b of[-1,1])for(let g of[-1,1])S.box(.025,.2,.025,3815234,b*.08,-.17,g*.08,Ye);S.torus(.05,.012,3815234,0,.03,0,{b2:8})}),n,!1);let v=qi(16756810,1.3,.55);return v.position.y=-.17,y.add(v),{root:t,body:e,legL:u,legR:f,armL:x,armR:M,head:p,cape:d,lan:y,lg:v,handL:x.userData.hand,handR:M.userData.hand,mat:n,wpn:[]}}function ml(n,t,e,i){let s=n.mat,r=new ye;r.rotation.order="YXZ",n.g.add(r),Ie(r,Pe(t+"-t",i.torso),s);let o=an(-e.lx,e.hip,0,r),a=an(e.lx,e.hip,0,r);Ie(o,Pe(t+"-l-1",u=>i.leg(u,-1)),s),Ie(a,Pe(t+"-l1",u=>i.leg(u,1)),s);let l=an(0,e.neck,e.nz||0,r);Ie(l,Pe(t+"-h",i.head),s);let c=an(-e.ax,e.sh,0,r),h=an(e.ax,e.sh,0,r);return Ie(c,Pe(t+"-a-1",u=>i.arm(u,-1)),s),Ie(h,Pe(t+"-a1",u=>i.arm(u,1)),s),n.parts={body:r,legL:o,legR:a,armL:c,armR:h,head:l,k:e.k||1,bob:e.bob||.06},n.parts}var Go=(n,t,e,i,s,r,o,a=1)=>{for(let l of[-1,1])n.box(s*2,s*2*a,s,r,l*t,e,i,{em:o,b:s*.4,jit:0,grad:0,rough:.2})},Og={slime(n,t){let e=[[3115556,8837192],[1732526,5424368],[10104704,15760576]][t%3],i="slime"+t%3,s=new ye;n.g.add(s),Ie(s,Pe(i,r=>{let o=new gs(.6,4),a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getY(l),h=Math.atan2(a.getX(l),a.getZ(l)),u=c<0?1+.14*(-c/.6)+Math.max(0,-c-.25)*.28*Math.sin(h*6):1;a.setXYZ(l,a.getX(l)*u,Math.max(c*.9,-.4),a.getZ(l)*u)}o.computeVertexNormals(),r.add(o,e[0],0,.4,0,{smooth:!0,top:e[1],rough:.12,jit:0,em:.12,grad:.1});for(let[l,c,h,u]of[[.3,.72,.28,.055],[-.34,.5,.34,.04],[.42,.45,.24,.035]])r.ball(u,16777215,l,c,h,{smooth:!0,em:.3,rough:.1});for(let l of[-1,1])r.ball(.085,1512480,l*.18,.52,.535,{smooth:!0,s:[.85,1.25,.5],rough:.1,d:2}),r.ball(.028,16777215,l*.18+.03,.57,.58,{em:1}),r.ball(.05,16747168,l*.33,.42,.5,{s:[1.2,.6,.4],em:.1});r.torus(.06,.02,1512480,0,.42,.59,{r:[-.1,0,Math.PI],arc:Math.PI,b2:7}),r.tube([[0,.92,0],[.02,1.05,.02],[.1,1.14,.04]],.025,4880938,{a:5}),r.plate([[0,0],[.1,.09],[.26,.06],[.14,-.05]],.03,8372298,.08,1.12,.03)}),n.mat),n.parts={body:s,head:null}},goblin(n,t){let s=t%2===1,r="gob"+t%2;ml(n,r,{hip:.5,lx:.16,neck:1.06,ax:.36,sh:.98,k:.8},{torso:o=>{o.add(new Gi(.27,.33,.58,8),9067062,0,.78,0,{s:[1,1,.78],jit:.08}),o.box(.2,.42,.08,8239941,0,.84,.23);for(let a=0;a<3;a++)o.box(.26,.03,.03,4861724,0,.72+a*.11,.285,{r:[0,0,a%2?.3:-.3]});o.box(.62,.11,.5,4861724,0,.55,0),o.box(.13,.13,.06,14198848,0,.55,.26,Fe),o.box(.26,.3,.05,10107436,0,.38,.24,{r:[-.08,0,.03]}),o.box(.32,.28,.05,10107436,0,.4,-.23,{r:[.1,0,0]}),o.box(.16,.2,.14,6964262,.3,.47,.08)},leg:o=>o.box(.18,.32,.2,8239941,0,-.13,0).box(.21,.1,.23,5913124,0,-.2,0).box(.21,.15,.34,4861724,0,-.42,.06).box(.07,.07,.1,8239941,0,-.44,.25),arm:(o,a)=>{if(o.box(.16,.3,.18,8239941,0,-.12,0),o.box(.19,.2,.2,6964262,0,-.34,0),o.box(.18,.15,.18,8239941,0,-.48,.01,{b:.05}),a>0)if(o.box(.3,.13,.3,9080729,.03,.04,0,Ye),o.cone(.06,.2,5,oi,.1,.18,0,{r:[0,0,-.4]}),s)o.cyl(.04,.045,.34,7,4861724,0,-.5,.12,{r:[1.2,0,0]}),o.plate([[-.03,0],[-.06,.62],[.12,.7],[.17,.3],[.1,0]],.05,12107978,0,-.42,.28,{r:[1.2,0,0],...Ye});else{o.cyl(.13,.05,.85,7,8014890,0,-.38,.38,{r:[1.2,0,0],jit:.12});for(let l=0;l<5;l++){let c=l*1.3;o.cone(.03,.12,4,13222322,Math.sin(c)*.13,-.29+Math.cos(c)*.12,.6+l%2*.12,{r:[Math.cos(c)*.3,0,-c],...Ye})}}},head:o=>{o.box(.56,.44,.46,8239941,0,.21,.03,{b:.12,top:9686101}),o.box(.4,.14,.4,5936178,0,.04,.07),o.cone(.075,.24,5,6989114,0,.2,.34,{r:[1.75,0,0]});for(let a of[-1,1])o.plate([[0,-.1],[a*.5,.17],[a*.1,.13],[0,.1]],.05,8239941,a*.25,.23,0,{r:[0,a*.35,0]}),o.plate([[0,-.05],[a*.34,.1],[a*.06,.07]],.03,14192762,a*.27,.24,.03,{r:[0,a*.35,0]}),o.box(.17,.05,.08,5936178,a*.13,.34,.26,{r:[0,0,a*.35]}),o.cone(.03,.1,4,oi,a*.11,.1,.29);Go(o,.13,.26,.255,.05,16765501,1.5,.8);for(let a of[-1,1])o.box(.03,.06,.02,1708552,a*.12,.26,.285,{b:0});if(o.box(.28,.035,.03,2760720,0,.09,.275,{b:0}),s)o.add(new gi(.34,9,4,0,jn,0,1.45),9410724,0,.33,.01,{s:[1,.8,.88],...Ye}),o.torus(.335,.04,6964262,0,.35,.01,{r:[1.57,0,0],s:[1,.88,1],b2:12}),o.cone(.05,.2,5,14198848,0,.67,0,Fe);else for(let a=0;a<4;a++)o.cone(.05,.2+a%2*.07,4,2759704,(a-1.5)*.07,.47,-.04-a*.03,{r:[-.4,0,(1.5-a)*.25]})}})},bat(n){let t=n.mat,e=new ye;e.position.y=1.3,n.g.add(e),Ie(e,Pe("bat-b",s=>{s.ball(.32,4863080,0,0,0,{s:[1,.95,1.05],top:8018600,jit:.12});for(let r=0;r<9;r++){let o=r/9*jn;s.cone(.09,.22,4,9071288,Math.sin(o)*.23,-.05,.12+Math.cos(o)*.16,{r:[2.6,o,0]})}for(let r of[-1,1])s.plate([[-.08,0],[r*.07,.34],[.08,0]],.05,5914752,r*.16,.22,0,{r:[0,r*.3,-r*.2]}),s.plate([[-.04,0],[r*.04,.22],[.04,0]],.03,14715560,r*.165,.25,.03,{r:[0,r*.3,-r*.2]}),s.cone(.028,.12,4,16777215,r*.06,-.1,.34,{r:[Math.PI,0,0]}),s.cone(.03,.12,4,2759738,r*.1,-.33,0,{r:[Math.PI,0,0]});s.box(.09,.06,.05,14715560,0,0,.35),Go(s,.115,.08,.3,.05,16726570,3)}),t);let i=s=>{let r=an(s*.24,.05,0,e);Ie(r,Pe("bat-w"+s,a=>{a.plate([[0,.13],[s*.5,.3],[s*.5,-.2],[s*.3,-.08],[0,-.22]],.03,9067168,0,0,0,{r:[-1.57,0,0],bev:0,top:5913208}),a.cyl(.022,.032,.55,5,3811410,s*.26,.01,-.21,{r:[0,s*.33,1.57]})}),t);let o=an(s*.5,0,0,r);return Ie(o,Pe("bat-o"+s,a=>{a.plate([[0,.3],[s*.3,.32],[s*.72,-.12],[s*.42,-.04],[s*.3,-.28],[s*.14,-.1],[0,-.2]],.03,10119344,0,0,0,{r:[-1.57,0,0],bev:0}),a.cyl(.012,.025,.78,5,3811410,s*.36,.01,-.1,{r:[0,-s*.5,1.57]}),a.cone(.03,.12,4,oi,0,.03,-.35,{r:[-1.57,0,0]})}),t),r.userData.o=o,r};n.parts={body:e,wl:i(-1),wr:i(1)}},archer(n){let t=oi,e=13484968;ml(n,"skel",{hip:.66,lx:.14,neck:1.28,ax:.35,sh:1.2,k:.85},{torso:i=>{i.cyl(.055,.06,.62,6,e,0,.94,-.04);for(let s=0;s<4;s++)i.torus(.24-s*.025,.036,t,0,1.17-s*.11,.01,{r:[1.5,0,0],s:[1,.72,1],a:4,b2:10});i.box(.07,.36,.05,t,0,1.03,.17),i.box(.36,.13,.22,e,0,.66,0),i.box(.42,.09,.3,5913124,0,.7,0),i.box(.22,.32,.04,3824234,0,.52,.15,{r:[-.06,0,0]}),i.box(.26,.32,.04,3824234,0,.52,-.14,{r:[.08,0,0]}),i.torus(.24,.1,4156028,0,1.27,0,{r:[1.5,0,0],b2:10,a:5,jit:.12}),i.cyl(.11,.09,.56,7,6963750,.14,1.06,-.26,{r:[.15,0,-.35]});for(let s=0;s<4;s++)i.cone(.04,.16,3,s%2?14172986:16052196,.2+s*.045,1.42,-.3+s%2*.07,{r:[0,0,Math.PI-.35]})},leg:i=>i.cyl(.05,.06,.34,6,t,0,-.14,0).ball(.075,e,0,-.32,.02,{d:0}).cyl(.045,.05,.28,6,t,0,-.46,0).box(.14,.09,.28,e,0,-.61,.05),arm:(i,s)=>{if(i.ball(.1,e,0,0,0,{d:0}),i.cyl(.045,.05,.28,6,t,0,-.15,0),i.ball(.06,e,0,-.3,0,{d:0}),i.cyl(.04,.045,.26,6,t,0,-.42,0),i.box(.11,.12,.12,t,0,-.57,0),s<0){i.box(.13,.17,.14,5913124,0,-.42,0);for(let r of[-1,1])i.tube([[0,-.66,0],[0,-.66,r*.2],[0,-.55,r*.46],[0,-.38,r*.62]],.035,5913128,{a:5,seg:9}),i.box(.012,.012,.62,15261904,0,-.38,r*.31,{b:0})}},head:i=>{i.box(.46,.36,.44,t,0,.27,.02,{b:.11}),i.box(.3,.15,.3,t,0,.08,.07);for(let s=0;s<4;s++)i.box(.045,.06,.03,16777215,(s-1.5)*.06,.09,.225,{b:0});for(let s of[-1,1])i.box(.13,.13,.05,1709088,s*.105,.26,.228,{b:.02});Go(i,.105,.26,.245,.032,6546687,4),i.box(.05,.07,.03,1709088,0,.17,.235,{b:0}),i.add(new gi(.34,9,5,0,jn,0,1.75),4156028,0,.27,-.05,{s:[1,1,1],jit:.08,r:[-.42,0,0]}),i.cone(.16,.36,6,3496298,0,.42,-.36,{r:[-2,0,0]})}})},brute(n){ml(n,"brute",{hip:.86,lx:.34,neck:2.05,nz:.18,ax:.8,sh:1.86,k:1.35,bob:.1},{torso:s=>{s.add(new Gi(.72,.5,1.1,9),7311448,0,1.46,0,{s:[1,1,.74],top:8824936}),s.ball(.5,7311448,0,1.22,.14,{s:[1.02,.85,.9]}),s.box(1.1,.24,.82,4861724,0,.94,.02),s.box(.34,.32,.12,oi,0,.95,.45);for(let r of[-1,1])s.box(.08,.09,.05,1708552,r*.08,.98,.52,{b:0});for(let r=0;r<5;r++)s.box(.24,.46,.07,r%2?8014380:9066550,(r-2)*.22,.68,.36-Math.abs(r-2)*.05,{r:[-.1,0,0]});s.box(.8,.5,.08,6963238,0,.7,-.36,{r:[.12,0,0]}),s.box(.14,1.35,.08,4861724,-.02,1.5,.52,{r:[-.1,0,.7]}),s.plate([[-.3,.22],[-.34,-.12],[0,-.3],[.34,-.12],[.3,.22]],.12,8160143,0,1.68,.53,{r:[-.18,0,0],...Ye,rough:.5});for(let r=0;r<4;r++)s.box(.05,.14,.05,11549228,(r-1.5)*.1,1.24,.6,{b:0})},leg:s=>s.box(.4,.5,.44,5914672,0,-.18,0).box(.36,.3,.38,5533760,0,-.44,0).box(.44,.3,.6,3811356,0,-.71,.08).box(.3,.26,.1,8160143,0,-.42,.21,Ye),arm:(s,r)=>{s.ball(.36,7311448,0,-.05,0),s.box(.36,.55,.4,7311448,0,-.4,0,{b:.1}),s.box(.42,.5,.46,5913126,0,-.82,0,{b:.1}),s.box(.46,.08,.5,8160143,0,-.68,0,Ye),s.box(.46,.08,.5,8160143,0,-.96,0,Ye),s.box(.38,.32,.4,7311448,0,-1.16,.02,{b:.1}),s.add(new gi(.47,8,4,0,jn,0,1.4),8160143,r*.06,.02,0,{...Ye,rough:.5});for(let o=0;o<3;o++)s.cone(.09,.34,5,oi,r*(.1+o*.14),.52-o*.13,0,{r:[0,0,-r*(.2+o*.35)]});if(r>0){s.cyl(.055,.065,1.9,7,6963750,0,-1.14,.42,{r:[1.25,0,0],jit:.1});for(let o of[-1,1])s.plate([[.06,-.14],[o*.55,-.46],[o*.66,0],[o*.55,.46],[.06,.14]].map(a=>[a[0]*(a[0]===.06?o:1),a[1]]),.11,11186877,0,-.93,1.12,{r:[1.25,0,0],...Ye,bs:.05});s.box(.2,.4,.22,8160143,0,-.93,1.12,{r:[1.25,0,0],...Ye})}},head:s=>{s.box(.6,.5,.56,7311448,0,.18,.12,{b:.13,top:8824936}),s.box(.54,.24,.5,5533760,0,0,.2,{b:.08}),s.box(.56,.12,.16,5533760,0,.3,.38),Go(s,.14,.22,.41,.045,16752698,3,.7),s.box(.15,.13,.12,5533760,0,.13,.43);for(let r of[-1,1])s.cone(.065,.3,5,oi,r*.17,.12,.46,{r:[.15,0,-r*.12]}),s.plate([[0,-.08],[r*.28,.1],[0,.1]],.06,7311448,r*.29,.22,.08);s.torus(.05,.016,14198848,0,.06,.5,{b2:8,...Fe});for(let r=0;r<4;r++)s.box(.13,.26-r*.03,.16,2759190,0,.52-r*.08,.14-r*.15,{r:[-.3-r*.3,0,0]})}})},ogre(n){let i=ml(n,"ogre",{hip:1.4,lx:.58,neck:3.42,nz:.35,ax:1.35,sh:3.12,k:2.3,bob:.13},{torso:s=>{s.add(new Gi(1.2,.98,1.75,10),12088910,0,2.45,0,{s:[1,1,.8],top:13602916}),s.ball(1.05,13011552,0,2.05,.3,{d:2,s:[1.02,.86,.9],jit:.05}),s.ball(.07,9655862,0,1.95,1.24,{d:0});for(let r=0;r<3;r++)for(let o of[-1,1])s.box(.4,.08,.05,14172986,o*.62,2.85-r*.17,.86-r*-.05,{r:[-.1,o*.5,o*.25],b:0});s.box(2.05,.36,1.66,4860954,0,1.45,.08,{b:.1}),s.cyl(.3,.3,.14,8,15250496,0,1.45,.96,{r:[1.57,0,0],...Fe}),s.ball(.13,14168874,0,1.45,1.04,{d:0,em:.8});for(let r=0;r<7;r++)s.box(.36,.8,.12,r%2?8012840:6501920,(r-3)*.31,.98,.78-Math.abs(r-3)*.1,{r:[-.08,0,(r-3)*-.03]});s.box(1.7,.9,.14,6501920,0,1,-.72,{r:[.1,0,0]});for(let r=0;r<15;r++){let o=r/15*jn;s.cone(.3,.62,5,r%2?5915444:7230272,Math.sin(o)*.98,3.2,Math.cos(o)*.72-.05,{r:[2.55*Math.cos(o)||.01,0,-2.55*Math.sin(o)].map((a,l)=>l===1?0:a),jit:.15})}s.box(1.5,1.9,.14,9184800,0,2.2,-1,{r:[.14,0,0],jit:.05});for(let r=0;r<5;r++){let o=(r-2)*.34;s.ball(r===2?.17:.13,oi,Math.sin(o)*1,2.82-Math.cos(o)*.14,Math.cos(o)*.98+.05,{d:0})}},leg:s=>s.box(.72,.8,.8,12088910,0,-.32,0,{b:.16}).box(.78,.4,.84,4860954,0,-.78,0,{b:.1}).box(.8,.12,.88,15250496,0,-.62,0,Fe).box(.8,.36,1.12,12088910,0,-1.2,.16,{b:.12}).box(.2,.16,.12,oi,-.25,-1.26,.72).box(.2,.16,.12,oi,.02,-1.26,.74).box(.18,.16,.12,oi,.27,-1.26,.7),arm:(s,r)=>{s.ball(.62,12088910,0,-.05,0,{d:1}),s.box(.62,.9,.68,12088910,0,-.7,0,{b:.16}),s.box(.72,.78,.78,5911584,0,-1.4,0,{b:.14});for(let o of[-1.12,-1.68])s.box(.78,.12,.84,15250496,0,o,0,Fe);if(RM(s,6,.46,-1.4,.24,.08,13222322,Ye),s.box(.66,.54,.7,12088910,0,-1.98,.03,{b:.16}),r<0){s.add(new gi(.72,8,4,0,jn,0,1.4),6976126,-.08,.02,0,{...Ye,rough:.5});for(let o=0;o<3;o++)s.cone(.14,.55,5,oi,-.15-o*.2,.8-o*.2,0,{r:[0,0,.2+o*.35]})}if(r>0){s.cyl(.34,.12,3,8,6964264,0,-1.6,1.15,{r:[1.3,0,0],jit:.12});let o=(a,l)=>[Math.sin(l)*.36,-1.98+a*.268+Math.cos(l)*.35,a*.964];for(let a of[1.5,2.25])s.torus(.32,.07,5923438,0,-1.98+a*.268,a*.964,{r:[-.27,0,0],b2:10,...Ye});for(let a=0;a<12;a++){let l=a*2.4,c=1.35+a%4*.34,h=o(c,l);s.cone(.09,.4,5,14209216,...h,{r:[Math.cos(l)*.27,0,-l],...Ye})}}},head:s=>{s.box(1.12,.94,.98,12088910,0,.42,.08,{b:.22,top:13602916}),s.box(1.02,.42,.9,9655862,0,.1,.24,{b:.15}),s.box(.98,.18,.24,9655862,0,.62,.52),Go(s,.25,.48,.57,.075,16761405,3.5,.75),s.box(.32,.28,.28,9655862,0,.36,.64,{b:.09}),s.torus(.1,.03,15250496,0,.2,.77,{b2:10,...Fe}),s.box(.66,.06,.05,3808276,0,.12,.69,{b:0});for(let r of[-1,1])s.cone(.12,.56,6,oi,r*.34,.3,.68,{r:[.1,0,-r*.15]}),s.plate([[0,-.16],[r*.5,.12],[.02*r,.2]],.1,12088910,r*.53,.44,.02),s.torus(.09,.025,15250496,r*.82,.42,.02,{b2:8,...Fe});s.cyl(.56,.52,.24,10,15250496,0,.96,.05,Fe);for(let r=0;r<8;r++){let o=r/8*jn;s.cone(.13,.42,4,15911008,Math.sin(o)*.5,1.24,.05+Math.cos(o)*.5,Fe),s.ball(.07,r%2?14168874:4169960,Math.sin(o+.39)*.55,.97,.05+Math.cos(o+.39)*.55,{d:0,em:1})}}})},golem(n){let o=ml(n,"golem",{hip:1.75,lx:.85,neck:4.7,nz:.45,ax:2.05,sh:4.25,k:3,bob:.1},{torso:h=>{h.rock(1.55,8817824,0,3.55,0,{s:[1.18,.92,.86],jit:.05,top:10396854}),h.rock(1,6975622,0,2.3,0,{s:[1.15,.8,.9]}),h.rock(.7,8817824,-.95,3.95,.3,{}),h.rock(.7,8817824,.95,3.95,.3,{}),h.rock(.45,6975622,-.55,2.75,.72,{}),h.rock(.45,6975622,.55,2.75,.72,{}),h.rock(.8,6975622,0,3.9,-.9,{});for(let[u,f,p,d,_]of[[-.62,3.35,1.16,.7,.7],[.62,3.35,1.16,-.7,.7],[-.5,3.95,1.1,-.6,.6],[.5,3.95,1.1,.6,.6],[0,2.9,1.12,0,.6],[-.3,2.35,.95,.4,.5],[.34,2.3,.95,-.5,.5]])h.box(.09,_,.1,5235967,u,f,p,{r:[0,0,d],em:1.7,b:0,jit:0,grad:0});for(let[u,f,p,d]of[[-.8,4.65,-.1,.8],[.7,4.7,-.2,.75],[0,4.6,-.6,.8],[-.4,2.9,.95,.25]])h.ball(d,6987582,u,f,p,{s:[1,.3,.8],top:10143824,jit:.15});for(let u=0;u<5;u++)h.cone(.16+u%2*.08,1+u%3*.35,5,5235967,(u-2)*.42,4.75,-.95,{r:[-.55,0,-(u-2)*.24],em:.7,top:14220287,rough:.2});h.torus(.62,.1,6975622,0,3.62,1.14,{b2:8,r:[-.05,0,.4]})},leg:h=>{h.rock(.72,6975622,0,-.35,0,{s:[.95,1.1,.95]}),h.rock(.66,8817824,0,-1,.04,{s:[1,.9,1]}),h.box(1.25,.52,1.5,6975622,0,-1.5,.14,{b:.14}),h.box(.08,.5,.08,5235967,.1,-.7,.68,{r:[0,0,.4],em:1.7,b:0}),h.ball(.35,6987582,.2,-1.22,.4,{s:[1.2,.3,1]})},arm:(h,u)=>{h.rock(.98,8817824,u*.1,.1,0,{top:10396854}),h.ball(.8,6987582,u*.1,.85,0,{s:[1,.3,.9],top:10143824,jit:.15}),h.rock(.6,6975622,u*.08,-.95,0,{s:[.95,1.15,.95]}),h.rock(.82,8817824,u*.08,-1.95,.05,{s:[.95,1.1,1]}),h.box(1.25,.95,1.2,6975622,u*.08,-2.85,.1,{b:.24});for(let f=0;f<3;f++)h.box(.36,.42,.42,8817824,u*.08+(f-1)*.4,-3.2,.5,{b:.1});h.torus(.74,.1,5235967,u*.08,-2.36,.08,{r:[1.57,0,0],b2:9,em:1.4,a:4});for(let f=0;f<3;f++)h.cone(.15,.7-f*.12,5,5235967,u*(.5+f*.24),.9-f*.3,-.1,{r:[0,0,-u*(.3+f*.3)],em:.7,top:14220287,rough:.2})},head:h=>{h.box(1.35,1.1,1.15,8817824,0,.42,.12,{b:.24,top:10396854}),h.box(1.1,.4,.5,6975622,0,.02,.6,{b:.1}),h.box(1.3,.28,.34,6975622,0,.78,.62,{b:.08}),Go(h,.32,.5,.69,.1,5235967,3,.75),h.box(.07,.34,.05,5235967,0,.92,.8,{em:1.7,b:0});for(let u=0;u<5;u++)h.cone(.15,.62+(u===2?.4:0),5,5235967,(u-2)*.28,1.2,.05,{r:[0,0,-(u-2)*.2],em:.8,top:14744831,rough:.2});h.ball(.5,6987582,-.3,.98,-.1,{s:[1.2,.3,1]})}}),a=an(0,3.62,1.16,o.body);Ie(a,Pe("core",h=>h.add(new Ti(.42),10483455,0,0,0,{em:2.2,jit:.25,rough:.15})),n.mat,!1);let l=qi(5234943,3.6,.4);a.add(l),o.core=a;let c=an(0,3.2,0,o.body);for(let h=0;h<6;h++){let u=h/6*jn,f=Ie(c,Pe("gr"+h%3,p=>p.rock(.28+h%3*.08,8817824,0,0,0)),n.mat);f.position.set(Math.sin(u)*3.1,Math.sin(h*2.4)*.9,Math.cos(u)*3.1),f.rotation.set(h,h*2,0)}o.orbit=c}};function Bg(){let n=Wi({char:!0}),t=new ye;t.visible=!1,Ot.add(t);let e=new ye;t.add(e);let i=9062620,s=11828479,r=16175738;Ie(e,Pe("d-b",h=>{h.ball(.32,i,0,0,0,{s:[.9,.95,1.2],top:s}),h.ball(.27,r,0,-.09,.06,{s:[.85,.85,1.15]}),h.cyl(.13,.19,.32,7,i,0,.2,.3,{r:[.75,0,0],top:s});for(let u=0;u<4;u++)h.cone(.055,.17,4,16756794,0,.32-u*.025,.14-u*.14,{r:[-.4,0,0],em:.5});for(let u of[-1,1]){h.ball(.12,i,u*.19,-.2,.16,{s:[.8,1.1,1]}),h.ball(.14,i,u*.2,-.18,-.18,{s:[.8,1.1,1.1]});for(let f of[.2,-.13])h.cone(.035,.1,4,oi,u*.2,-.33,f+.06,{r:[2,0,0]})}}),n);let o=an(0,.32,.44,e);Ie(o,Pe("d-h",h=>{h.box(.4,.33,.38,i,0,.06,.04,{b:.1,top:s}),h.box(.27,.18,.28,i,0,.01,.3,{b:.06,top:s}),h.box(.24,.07,.24,r,0,-.1,.27);for(let u of[-1,1])h.cone(.055,.32,5,16773328,u*.13,.28,-.1,{r:[-.75,0,-u*.25]}),h.plate([[0,-.05],[u*.2,.1],[0,.08]],.04,16756794,u*.19,.08,-.06),h.ball(.02,2757696,u*.06,.07,.44,{d:0}),h.ball(.075,1839144,u*.185,.1,.13,{s:[.5,1.1,.9],rough:.1}),h.ball(.03,16770138,u*.215,.12,.15,{em:2.5})}),n);let a=[],l=an(0,0,-.32,e);for(let h=0;h<4;h++){a.push(l);let u=.17-h*.036;Ie(l,Pe("d-t"+h,f=>{f.cyl(u*.72,u,.25,7,i,0,0,-.1,{r:[-1.57,0,0],top:s}),f.cone(.04,.12,4,16756794,0,u+.02,-.1,{r:[-.4,0,0],em:.5}),h===3&&f.plate([[0,.12],[.15,-.05],[0,-.26],[-.15,-.05]],.05,16756794,0,0,-.32,{r:[1.57,0,0],em:.8})}),n),h<3&&(l=an(0,0,-.21,l))}let c=h=>{let u=an(h*.2,.2,-.02,e);Ie(u,Pe("d-w"+h,p=>{p.plate([[0,.14],[h*.48,.34],[h*.46,-.22],[h*.24,-.1],[0,-.2]],.03,16752714,0,0,0,{r:[-1.57,0,0],bev:0,em:.25}),p.cyl(.025,.04,.54,5,i,h*.25,.015,-.24,{r:[0,h*.4,1.57]})}),n);let f=an(h*.47,0,0,u);return Ie(f,Pe("d-o"+h,p=>{p.plate([[0,.34],[h*.32,.34],[h*.78,-.14],[h*.46,-.05],[h*.32,-.34],[h*.15,-.12],[0,-.22]],.03,16757850,0,0,0,{r:[-1.57,0,0],bev:0,em:.25}),p.cyl(.014,.03,.84,5,i,h*.38,.015,-.12,{r:[0,-h*.52,1.57]})}),n),u.userData.o=f,u};return{g:t,body:e,head:o,tail:a,wl:c(-1),wr:c(1),mat:n,x:0,y:2.4,z:0,face:0}}function zg(n,t){let e=new ye;if(n==="arrow"||n==="earrow"){let i=n==="earrow",s=t&&t!==16777215&&t!==12903167?t===16760909?2:1:0;Ie(e,Pe("p-"+n+s,r=>{r.cyl(.025,.025,.95,5,i?3810352:10119744,0,0,0,{r:[1.57,0,0]}),r.cone(.075,.26,4,i?16730682:[15134454,10477823,16765286][s],0,0,.56,{r:[1.57,0,0],em:i?2.5:s?2.2:.5});for(let o=0;o<3;o++){let a=o/3*jn;r.plate([[.01,0],[.11,-.05],[.11,-.24],[.01,-.2]],.012,i?10103338:16052196,0,0,-.28,{r:[1.57,a,0],bev:0})}}),vn.prop,!1),e.add(qi(i?16726832:t&&s?t:16769712,i?1.3:1,i?.75:.5))}else n==="rock"?(Ie(e,Pe("p-rock",i=>{i.rock(.46,8159894,0,0,0);for(let s=0;s<4;s++)i.box(.05,.5,.05,5235967,Math.sin(s*1.6)*.38,0,Math.cos(s*1.6)*.38,{r:[s,0,s],em:1.7,b:0})}),vn.prop),e.add(qi(16730672,1.9,.6))):kg(e,n==="bolt"?.27:.21,n==="bolt"?2:1.6);return e}function kg(n,t,e){let i=Ie(n,Pe("orb",s=>{s.ball(1,16756810,0,0,0,{em:3.2,jit:.35}),s.ball(.7,16773296,0,0,0,{em:5,d:0});for(let r=0;r<6;r++){let o=r/6*jn;s.cone(.35,.9,4,16738842,Math.sin(o)*.75,Math.cos(o)*.75,0,{r:[0,0,-o+.5],em:2.5})}}),vn.prop,!1);return i.scale.setScalar(t),n.add(qi(16738842,e,.9)),i}function Gg(){let n=new ye;return kg(n,.27,2),n}function Hg(){let n=new ye;return Ie(n,Pe("heart",t=>t.plate([[0,-.3],[-.29,.02],[-.31,.17],[-.21,.27],[-.09,.25],[0,.14],[.09,.25],[.21,.27],[.31,.17],[.29,.02]],.17,16727906,0,0,0,{bev:.12,em:.7,rough:.2,grad:.3}).ball(.04,16777215,-.17,.15,.13,{em:1})),vn.prop),n.add(qi(16731501,1.6,.6)),n}function Vg(n){let t=new ye,e=n.toString(16);Ie(t,Pe("gem"+e,s=>{s.add(new Ti(.27),n,0,0,0,{em:1.6,s:[1,1.4,1],jit:.35,rough:.1})}),vn.prop,!1);let i=Ie(t,Pe("gemr",s=>s.torus(.46,.035,16767370,0,0,0,{...Fe,em:.5,b2:22,r:[1.2,0,0]}).torus(.52,.025,16767370,0,0,0,{...Fe,em:.5,b2:22,r:[1.9,.5,0]})),vn.prop,!1);return t.userData.ring=i,t.add(qi(n,2,.8)),t}var Tn=Math.PI*2,{sin:Ae,exp:en,min:Oe,max:ln,abs:W0,pow:yu,tanh:Je,tan:PM,random:_n,floor:Ss,PI:_u}=Math,IM=44100,Wg=22222,Ms=()=>(Wg=Wg*1664525+1013904223>>>0)/4294967296,At=()=>Ms()*2-1,ct=(n,t,e)=>n<0?0:n<t?n/t:en((t-n)/e),He=(n,t,e)=>en(-(((n-t)/e)**2)),js=(n,t,e)=>n+(t-n)*(e<0?0:e>1?1:e),Ut=(n,t,e)=>n*yu(t/n,e<0?0:e>1?1:e),DM=n=>440*yu(2,(n-69)/12);function at(n){let t=0,e=0;return(i,s,r,o)=>{let a=PM(_u*Oe(s,n*.45)/n),l=1/r,c=1/(1+a*(a+l)),h=a*c,u=i-e,f=c*t+h*u,p=e+h*t+a*h*u;return t=2*f-t,e=2*p-e,o===0?p:o===1?f*l:i-l*f-p}}function qg(n,t=0){return e=>(t+=e/n,t>=1&&(t-=1),t)}function te(n,t=0){let e=qg(n,t);return i=>Ae(Tn*e(i))}function Yn(n,t=0){return e=>{let i=e/n;t+=i,t>=1&&(t-=1);let s=2*t-1;if(t<i){let r=t/i;s-=r+r-r*r-1}else if(t>1-i){let r=(t-1)/i;s-=r*r+r+r+1}return s}}var qn=(n,t)=>e=>{let i=0;for(let s=0;s<n.length;s++)i+=Ae(Tn*n[s][0]*e)*n[s][1]*en(-e/(t/(1+s*.55)));return i};function Qs(n){let t=Yn(n),e=Yn(n,.4),i=at(n),s=at(n),r=at(n),o=te(n),a=0;return(l,c,h,u,f,p)=>{a+=(At()-a)*.004;let d=l*(1+a*1.6),_=(t(d)+e(d*1.007))*.5*(1-f*(.5+.5*o(l<120?27:48)))+At()*p;return i(_,c,6,1)+s(_,h,8,1)*.7+r(_,u,9,1)*.35}}function Ks(n,t,e){let i=[];for(let s=0;s<n;s++)i.push([t*yu(_n(),1.3),e(s),.4+_n()*.6]);return s=>{let r=0;for(let[o,a,l]of i)s>o&&s<o+.25&&(r+=a(s-o)*l);return r}}var V0=()=>{let n=.85+_n()*.5;return qn([[880*n,1],[1490*n,.6],[2380*n,.4]],.03)},Br=()=>{let n=.7+_n()*.7;return qn([[310*n,1],[760*n,.7],[1730*n,.4]],.035)},Vo={swingSword:[.36,n=>{let t=at(n),e=at(n),i=qn([[2210,1],[3370,.7],[5120,.5]],.14);return s=>{let r=He(s,.1,.055),o=At();return t(o,450+2300*He(s,.1,.07),1.5,1)*r*1.6+e(o,5e3,.8,2)*He(s,.09,.03)*.16+i(ln(0,s-.05))*.035*Oe(1,ln(0,s-.05)*60)}},3],swingHammer:[.5,n=>{let t=at(n),e=te(n);return i=>{let s=He(i,.17,.09);return t(At(),170+620*He(i,.18,.09),1.4,1)*s*2+e(70+40*s)*s*.35}},2],swingDagger:[.16,n=>{let t=at(n),e=qn([[4100,1],[6200,.6]],.05);return i=>t(At(),1500+4200*He(i,.045,.04),1.8,1)*He(i,.045,.026)*1.4+e(i)*.05*ct(i,.01,.04)},3],swingSpear:[.34,n=>{let t=at(n),e=qn([[1650,1],[2790,.7],[4400,.5]],.12);return i=>t(At(),Ut(700,3900,i/.1),2,1)*ct(i,.05,.05)*1.5+e(i)*.07*ct(i,.03,.1)},2],bow:[.42,n=>{let t=Yn(n),e=at(n),i=at(n),s=at(n);return r=>e(t(178+60*en(-r/.03))+.5*Ae(Tn*356*r),Ut(3200,500,r/.12),1.2,0)*ct(r,.002,.055)*.8+s(At(),2600,1,1)*ct(r,.001,.008)+i(At(),Ut(5200,1700,r/.25),1.3,1)*He(r,.07,.05)*.5},3],bowEnemy:[.34,n=>{let t=Yn(n),e=at(n),i=at(n);return s=>e(t(120+40*en(-s/.03)),Ut(1800,300,s/.1),1.2,0)*ct(s,.002,.05)+i(At(),Ut(3400,1100,s/.2),1.3,1)*He(s,.06,.05)*.35},2],castFire:[.6,n=>{let t=at(n),e=at(n),i=te(n),s=te(n);return r=>t(At(),350+2300*He(r,.08,.09),.9,0)*ct(r,.05,.13)*1.1+e(At(),5200,1,1)*ct(r,.02,.05)*.25+(i(Ut(330,660,r/.12))+.6*s(Ut(495,990,r/.12)))*ct(r,.02,.1)*.22},2],dragonFire:[.55,n=>{let t=Qs(n),e=at(n);return i=>t(Ut(420,230,i/.2),900,1900,3300,.5,.15)*ct(i,.015,.07)*.8+e(At(),300+1900*He(i,.11,.09),.9,0)*He(i,.13,.1)*.9},2],hitFlesh:[.2,n=>{let t=te(n),e=at(n),i=.9+_n()*.3;return s=>Je(t(Ut(210*i,75,s/.06))*1.6)*ct(s,.001,.045)+e(At(),1100*i,1,1)*ct(s,.001,.022)*1.2},4],hitSlime:[.26,n=>{let t=te(n),e=at(n),i=.85+_n()*.4;return s=>e(At(),(420+800*W0(Ae(s*46)))*i,5,1)*ct(s,.004,.05)*2+t((190+260*He(s,.07,.04))*i)*ct(s,.004,.05)*.8},4],hitBone:[.18,n=>{let t=V0(),e=V0(),i=at(n);return s=>t(s)*.7+e(ln(0,s-.018))*.4+i(At(),3200,1,1)*ct(s,.001,.01)},4],hitStone:[.26,n=>{let t=Br(),e=te(n),i=at(n);return s=>t(s)*.8+e(Ut(150,60,s/.08))*ct(s,.001,.05)*.8+i(At(),1900,.8,1)*ct(s,.001,.03)},4],hitBat:[.18,n=>{let t=te(n),e=te(n),i=at(n),s=.9+_n()*.3;return r=>t(Ut(340*s,130,r/.05))*ct(r,.001,.035)+i(At(),2300,1,1)*ct(r,.001,.02)*.8+e((2500-5e3*r)*s+300*Ae(r*380))*ct(r,.012,.03)*.22},3],crit:[.42,n=>{let t=qn([[1870,1],[2825,.8],[4170,.6],[5420,.45],[7650,.3]],.16),e=te(n),i=at(n);return s=>t(s)*.35*Oe(1,s*900)+Je(e(Ut(260,62,s/.07))*2)*ct(s,.001,.06)*.8+i(At(),3600,.8,2)*ct(s,.001,.02)*.7},2],dieSlime:[.42,n=>{let t=te(n),e=at(n),i=Ks(6,.25,()=>{let s=500+_n()*700;return r=>Ae(Tn*(s*r+s*5*r*r))*en(-r/.018)});return s=>t(Ut(170,820,s/.07))*ct(s,.004,.04)*.9+e(At(),Ut(2200,350,s/.16),1.6,0)*ct(ln(0,s-.03),.004,.06)*.9+i(ln(0,s-.08))*.25},3],dieGoblin:[.45,n=>{let t=Qs(n),e=te(n),i=.85+_n()*.4;return s=>t(i*(260+210*He(s,.05,.05)-260*s),js(850,420,s/.3),js(1700,1e3,s/.3),2900,.35,.12)*ct(s,.012,.11)+e(Ut(150,55,s/.09))*ct(ln(0,s-.1),.002,.05)*.5},4],dieBat:[.34,n=>{let t=te(n),e=te(n),i=at(n),s=.9+_n()*.35;return r=>t(s*(Ut(3300,1300,r/.2)+500*e(70)))*ct(r,.006,.07)*.5+i(At(),900,1.2,1)*(.5+.5*Ae(r*170))*ct(r,.01,.09)*.8},3],dieBone:[.75,n=>{let t=Ks(12,.5,V0),e=at(n);return i=>t(i)*.7+e(At(),1500,.8,1)*ct(i,.001,.03)*.8},3],dieBrute:[.95,n=>{let t=Qs(n),e=te(n),i=at(n),s=.9+_n()*.2;return r=>Je(t(s*(112+40*He(r,.08,.08)-60*r),js(700,330,r/.5),js(1150,700,r/.5),2400,.55,.1)*2)*ct(r,.03,.2)*.8+(e(Ut(120,38,r/.2))*1.2+i(At(),500,.8,0))*ct(r-.36,.003,.12)*.8},2],roarOgre:[2.1,n=>{let t=Qs(n),e=Qs(n),i=at(n);return s=>{let r=Oe(1,s/.12)*(s<1.1?1:en((1.1-s)/.28)),o=74+34*He(s,.45,.35)-14*ln(0,s-.9),a=He(s,.55,.5);return i(Je((t(o,360+420*a,780+420*a,2350,.75,.22)+.7*e(o*.5,300+300*a,900,2600,.5,.1))*3.2),4200,.7,0)*r}}],roarGolem:[2.6,n=>{let t=Qs(n),e=at(n),i=Ks(26,1.9,Br),s=te(n),r=qn([[523,1],[787,.7],[1190,.6],[2110,.3]],.9);return o=>{let a=Oe(1,o/.25)*(o<1.4?1:en((1.4-o)/.35));return Je(t(50+16*He(o,.7,.5),260+260*He(o,.7,.6),620,1500,.85,.3)*3.4)*a*.8+e(At(),260,1.2,0)*a*(.6+.4*Ae(o*61))*1.2+i(o)*.35+s(41)*a*.4+r(ln(0,o-.15))*.06*Oe(1,ln(0,o-.15)*8)}}],bossDie:[3.2,n=>{let t=Qs(n),e=at(n),i=te(n),s=Ks(34,2.2,Br);return r=>Je(t(Ut(118,34,r/1.7),js(760,260,r/1.6),js(1200,560,r/1.6),2300,.7,.2)*3)*Oe(1,r/.05)*en(-ln(0,r-.8)/.4)*.7+(Je(i(Ut(95,26,(r-1.1)/.5))*2)+e(At(),Ut(1600,90,(r-1.1)/.8),.8,0)*1.3)*ct(r-1.1,.004,.42)+s(r)*.3}],grunt:[.6,n=>{let t=Qs(n);return e=>Je(t(82+50*He(e,.16,.12),js(420,720,e/.2),1050,2300,.7,.16)*2.6)*ct(e,.05,.14)},2],boom:[.85,n=>{let t=te(n),e=at(n),i=at(n);return s=>Je((Je(t(Ut(135,36,s/.18))*2.4)*ct(s,.002,.13)+e(At(),Ut(3400,130,s/.35),.8,0)*ct(s,.003,.14)*1.5)*1.3)+(Ms()<.004?1:0)*i(At(),3e3,1,1)*ct(s,.05,.25)*2},3],bigBoom:[1.9,n=>{let t=te(n),e=at(n),i=at(n),s=Ks(16,1,Br);return r=>Je((Je(t(Ut(110,27,r/.4))*3)*ct(r,.002,.34)+e(At(),Ut(4200,80,r/.7),.8,0)*ct(r,.003,.3)*1.6)*1.5)+i(At(),140,1,0)*ct(r,.1,.6)+s(ln(0,r-.12))*.22},2],slam:[.8,n=>{let t=te(n),e=at(n),i=Ks(9,.4,Br);return s=>Je((Je(t(Ut(170,40,s/.12))*3)*ct(s,.001,.12)+e(At(),Ut(2600,180,s/.18),.9,0)*ct(s,.001,.07)*1.6)*1.4)+i(ln(0,s-.04))*.28},3],spikes:[.8,n=>{let t=Ks(14,.18,Br),e=qn([[1320,1],[1987,.8],[2960,.6],[4410,.4]],.3),i=te(n),s=at(n);return r=>t(r)*.5+e(r)*.16*Oe(1,r*100)+Je(i(Ut(160,45,r/.1))*2)*ct(r,.002,.1)*.8+s(At(),Ut(900,4e3,r/.08),1.5,1)*ct(r,.02,.05)*.8},2],rock:[.4,n=>{let t=Ks(7,.12,Br),e=at(n);return i=>t(i)*.7+e(At(),900,.8,1)*ct(i,.001,.05)},3],zap:[1.3,n=>{let t=at(n),e=at(n),i=at(n),s=Yn(n),r=1;return o=>(Ms()<.006&&(r=Ms()<.5?.15:1),Je((t(At(),3300,.7,2)*r*ct(o,.001,.05)*1.4+e(s(110+900*Ms()),2200,2,1)*r*ct(o,.001,.09)*1.1+i(At(),Ut(1100,90,o/.5),.8,0)*ct(o,.006,.3)*1.5)*1.4))},3],frost:[.5,n=>{let t=[...Array(7)].map(()=>[_n()*.2,2600+_n()*4200]);return e=>{let i=0;for(let[s,r]of t)e>s&&(i+=Ae(Tn*r*(e-s))*en((s-e)/.06));return i*.3}},3],block:[.9,n=>{let t=qn([[660,1],[1108,.8],[1760,.7],[2640,.5],[4430,.3]],.34),e=te(n),i=at(n);return s=>t(s)*.35*Oe(1,s*500)+e(Ut(230,70,s/.08))*ct(s,.001,.07)*.8+i(At(),5200,.8,2)*ct(s,.001,.03)*.5}],shieldUp:[.9,n=>{let t=te(n),e=te(n),i=te(n);return s=>(t(Ut(523,1046,s/.3))+.6*e(Ut(784,1568,s/.3))+.3*i(Ut(1318,2637,s/.3)))*ct(s,.18,.2)*.5}],hurt:[.45,n=>{let t=te(n),e=at(n),i=qn([[930,1],[1460,.7],[2330,.5]],.09);return s=>Je((Je(t(Ut(200,48,s/.1))*3)*ct(s,.001,.09)+e(At(),Ut(1700,300,s/.1),1,0)*ct(s,.001,.06)*1.4)*1.3)+i(s)*.22*Oe(1,s*400)},3],heartbeat:[.6,n=>{let t=te(n),e=te(n);return i=>Je((t(Ut(88,46,i/.1))*ct(i,.008,.055)+e(Ut(78,42,(i-.2)/.1))*ct(i-.2,.008,.06)*.8)*2.4)}],dash:[.42,n=>{let t=at(n),e=at(n);return i=>t(At(),Ut(2600,420,i/.26),1.1,1)*ct(i,.03,.09)*1.5+e(At(),700,1,1)*He(i,.1,.07)*(.6+.4*Ae(i*190))*.9},2],stepGrass:[.16,n=>{let t=at(n),e=at(n),i=.8+_n()*.5;return s=>t(At(),1900*i,.9,1)*(ct(s,.008,.018)+.6*ct(s-.05,.008,.016))+e(At(),260*i,1,0)*ct(s,.003,.02)*1.3},5],stepStone:[.14,n=>{let t=at(n),e=te(n),i=.85+_n()*.35;return s=>t(At(),2700*i,1.4,1)*ct(s,.001,.009)+e(Ut(240*i,90,s/.03))*ct(s,.001,.02)*.9},5],bossStep:[.55,n=>{let t=te(n),e=at(n);return i=>Je((t(Ut(105,34,i/.12))*ct(i,.003,.11)+e(At(),420,.9,0)*ct(i,.003,.07)*.8)*2)},3],portal:[.85,n=>{let t=at(n),e=te(n),i=te(n);return s=>{let r=Oe(1,(s/.62)**2)*(s<.62?1:en((.62-s)/.05));return(t(At(),Ut(180,1500,s/.62),3,1)*1.3+e(Ut(92,185,s/.62))*.5+i(Ut(97,262,s/.62))*.4)*r}},2],portalBig:[1.6,n=>{let t=at(n),e=te(n),i=Yn(n),s=at(n);return r=>{let o=Oe(1,(r/1.35)**2)*(r<1.35?1:en((1.35-r)/.06));return(t(At(),Ut(120,1900,r/1.35),2.5,1)*1.5+e(Ut(46,98,r/1.35))*.8+s(i(Ut(49,104,r/1.35)),700,1,0)*.5)*o}}],warn:[1,n=>{let t=Yn(n),e=Yn(n,.3),i=at(n);return s=>i(t(Ut(98,147,s/.95))+e(Ut(103.8,155.6,s/.95)),Ut(260,2100,s/.95),1.6,0)*Oe(1,s/.7)**1.5*(s<.95?1:en((.95-s)/.01))*(.72+.28*Ae(Tn*s*js(6,15,s)))}],heal:[.9,n=>{let t=r=>qn([[r,1],[r*2,.35],[r*3.01,.12]],.3),e=t(523.25),i=t(659.25),s=t(783.99);return r=>e(r)*Oe(1,r*80)*.5+i(ln(0,r-.08))*Oe(1,ln(0,r-.08)*80)*.5+s(ln(0,r-.16))*Oe(1,ln(0,r-.16)*80)*.6}],equip:[.8,n=>{let t=at(n),e=qn([[1244,1],[2093,.8],[3322,.6],[4978,.4]],.3),i=te(n);return s=>t(At(),Ut(2300,6800,s/.16),2.2,1)*He(s,.1,.05)*1.3+e(ln(0,s-.14))*.26*Oe(1,ln(0,s-.14)*300)+i(Ut(210,80,(s-.14)/.06))*ct(s-.14,.001,.04)*.7}],tap:[.1,n=>{let t=qn([[720,1],[1830,.35]],.018),e=at(n);return i=>t(i)+e(At(),3e3,1,1)*ct(i,.001,.004)*.5}],open:[.4,n=>{let t=at(n);return e=>t(At(),Ut(700,2600,e/.2),1,1)*He(e,.1,.06)}],firework:[1.2,n=>{let t=te(n),e=at(n),i=at(n);return s=>Je(t(Ut(150,45,s/.1))*2)*ct(s,.002,.08)*.7+e(At(),Ut(3e3,300,s/.2),.8,0)*ct(s,.002,.09)+(Ms()<.012?6:0)*i(At(),4500,.8,2)*ct(s-.12,.05,.28)},3],bird:[.9,n=>{let t=te(n),e=2+Ss(_n()*4),i=2300+_n()*1700,s=_n()<.5?1:-1,r=_n()<.4?260:0,o=.11+_n()*.07;return a=>{let l=Ss(a/o),c=a-l*o;return l>=e?t(i)*0:t(i*(1+s*.22*(c/o)+.07*(l%2))+r*Ae(c*260))*Ae(_u*Oe(1,c/(o*.72)))**2}},6],owl:[1.7,n=>{let t=te(n),e=at(n);return i=>{let s=He(i,.22,.1)*.8+He(i,.95,.24);return t(372+22*He(i,.95,.2)+14*He(i,.22,.1)+3*Ae(i*40))*s+e(At(),500,2,1)*s*.1}}]},LM={wind:[7,n=>{let t=at(n),e=at(n);return i=>{let s=.6+.4*Ae(Tn*i/7)*Ae(Tn*2*i/7+1);return t(At(),330+260*s,.9,1)*s+e(At(),1500+700*s,.7,1)*s*s*.22}}],water:[4,n=>{let t=at(n),e=at(n),i=te(n),s=900,r=0;return()=>(Ms()<7e-4&&(s=500+Ms()*1300,r=.5+Ms()*.5),r*=.9988,s*=1.00006,t(At(),1500,.6,1)*.5+e(At(),5200,.7,1)*.18+i(s)*r*.2)}],crickets:[3.6,n=>{let t=te(n),e=te(n);return i=>{let s=i%.9/.9,r=(i+.37)%1.2/1.2,o=ln(0,Ae(Tn*27*i));return t(4350)*(s<.45?Ae(_u*s/.45):0)*o*.7+e(3890)*(r<.35?Ae(_u*r/.35):0)*o*.4}}]};function vu(n,t,e,i,s){let r=n/t-.5,o=Ss(r),a=r-o,l=new Float32Array(o+2),c=o+2,h=new Float32Array(o+2),u=0,f=0;for(let x=0;x<o;x++)u+=(At()-u)*e,h[x]=u,f+=u;let p=ln(1,Ss(o*s));f/=o;for(let x=0;x<o;x++)l[x]=h[x]-f-(x>=p?h[x-p]-f:0);let d=yu(.001,1/(t*i)),_=o,m=0;return()=>{let x=(_-o+c)%c,M=(x-1+c)%c,y=l[x]*(1-a)+l[M]*a,v=(y+m)*.5*d;return m=y,l[_]=v,_=(_+1)%c,y}}var Xg=(n,t,e)=>qn(t.map(([i,s])=>[n*i,s]),e),Yg={lute:{d:1.5,z:4,make:(n,t)=>{let e=vu(n,t,.55,1.9,.17),i=vu(n,t*1.0016,.45,1.7,.13),s=at(n),r=at(n);return o=>{let a=e()+i()*.7;return a+s(a,210,1.4,1)*.7+r(At(),1800,1,1)*ct(o,.001,.006)*.25}}},harp:{d:2.4,z:4,make:(n,t)=>{let e=vu(n,t,.22,3.2,.4),i=at(n);return s=>{let r=e();return r+i(r,320,1,1)*.5+Ae(Tn*t*s)*en(-s/.7)*.16}}},bass:{d:1.4,z:4,make:(n,t)=>{let e=vu(n,t,.3,1.7,.22),i=at(n);return s=>Je(i(e()*1.4+Ae(Tn*t*s)*en(-s/.5)*.7,1500,.8,0)*1.3)}},flute:{d:2.6,z:3,make:(n,t)=>{let e=qg(n),i=at(n),s=at(n);return r=>{let o=Oe(1,ln(0,r-.22)/.3),a=Tn*e(t*(1+.0055*o*Ae(Tn*5.1*r)-.02*en(-r/.018))),l=Oe(1,r/.055)*(1+.1*o*Ae(Tn*5.1*r)),c=At();return(Ae(a)+.42*Ae(2*a)+.16*Ae(3*a)+.07*Ae(4*a)+.03*Ae(5*a))*l+i(c,t*2,3,1)*.1*l+s(c,3400,1,1)*.35*ct(r,.01,.03)}}},fiddle:{d:2.6,z:3,make:(n,t)=>{let e=Yn(n),i=at(n),s=at(n),r=at(n),o=at(n);return a=>{let l=Oe(1,ln(0,a-.16)/.25),c=e(t*(1+.0075*l*Ae(Tn*5.7*a)-.012*en(-a/.03)))+At()*(.05+.35*en(-a/.025));return o(c*.4+i(c,290,2.5,1)*.7+s(c,520,3,1)*.6+r(c,2600,1.8,1)*.7,5200,.8,0)*Oe(1,a/.05)*(1+.14*l*Ae(Tn*5.7*a+.6))}}},strings:{d:4.4,z:4,sr:32e3,make:(n,t)=>{let e=[.9958,.9987,1.0013,1.0045].map((r,o)=>[Yn(n,o*.23),r]),i=at(n),s=at(n);return r=>{let o=0;for(let a=0;a<4;a++)o+=e[a][0](t*e[a][1]*(1+.003*Ae(Tn*(4.6+a*.4)*r+a)));return i(o*.3+s(o,480,1.5,1)*.2,700+t*3.2,.7,0)*Oe(1,r/.22)}}},spic:{d:.4,z:4,sr:32e3,make:(n,t)=>{let e=Yn(n),i=Yn(n,.4),s=Yn(n,.7),r=at(n);return o=>r((e(t*.997)+i(t)+s(t*1.004))*.35+At()*.5*en(-o/.012),500+3800*en(-o/.07),1,0)*ct(o,.007,.1)}},choir:{d:4.4,z:4,sr:32e3,make:(n,t)=>{let e=[.994,1,1.0055].map((a,l)=>[Yn(n,l*.3),a]),i=at(n),s=at(n),r=at(n),o=at(n);return a=>{let l=0;for(let c=0;c<3;c++)l+=e[c][0](t*e[c][1]*(1+.006*Ae(Tn*(4.9+c*.5)*a+c*2)));return l+=At()*.12,o(i(l,640,5,1)+s(l,1080,7,1)*.6+r(l,2650,8,1)*.3+l*.05,4e3,.7,0)*Oe(1,a/.28)}}},brass:{d:2.4,z:3,sr:32e3,make:(n,t)=>{let e=Yn(n),i=Yn(n,.5),s=at(n);return r=>{let o=Oe(1,r/.045),a=en(-r/.35),l=1+.004*Oe(1,r)*Ae(Tn*5*r)-.02*en(-r/.02);return Je(s((e(t*l)+i(t*1.003*l))*.6,420+t*(2.2+4*a)*o,1,0)*1.5)*o}}},bell:{d:1.9,z:4,make:(n,t)=>{let e=Xg(t,[[1,1],[2.004,.4],[4.07,.3],[6.9,.12]],.75);return i=>e(i)*Oe(1,i*400)}},marimba:{d:.7,z:4,make:(n,t)=>{let e=Xg(t,[[1,1],[3.93,.28],[9.4,.1]],.2),i=at(n);return s=>e(s)*Oe(1,s*500)+i(At(),1400,1,1)*ct(s,.001,.006)*.4}},doum:{d:.6,make:n=>{let t=te(n),e=at(n);return i=>Je((t(Ut(150,64,i/.07))*ct(i,.002,.15)+e(At(),900,.8,0)*ct(i,.001,.014))*1.6)}},tek:{d:.2,make:n=>{let t=at(n),e=te(n);return i=>t(At(),2500,1.4,1)*ct(i,.001,.028)*1.5+e(Ut(480,330,i/.03))*ct(i,.001,.03)*.6}},taiko:{d:1.3,make:n=>{let t=te(n),e=te(n),i=at(n);return s=>Je((t(Ut(128,58,s/.09))*ct(s,.002,.3)+e(Ut(210,101,s/.06))*ct(s,.002,.09)*.5+i(At(),Ut(2600,300,s/.06),.8,0)*ct(s,.001,.03))*1.9)}},tom:{d:.7,make:n=>{let t=te(n),e=at(n);return i=>Je((t(Ut(230,118,i/.07))*ct(i,.002,.15)+e(At(),1500,.8,0)*ct(i,.001,.018))*1.6)}},snare:{d:.35,make:n=>{let t=te(n),e=at(n),i=at(n);return s=>t(Ut(290,185,s/.03))*ct(s,.001,.05)*.8+e(At(),1900,.7,1)*ct(s,.001,.075)*1.2+i(At(),6e3,.7,2)*ct(s,.001,.05)*.5}},shaker:{d:.12,make:n=>{let t=at(n);return e=>t(At(),6400,1.2,1)*He(e,.03,.018)}},tamb:{d:.4,make:n=>{let t=at(n),e=qn([[5230,1],[6890,.9],[8420,.8],[10100,.6]],.12);return i=>t(At(),7600,.9,2)*ct(i,.002,.035)+e(i)*.22}},crash:{d:2.6,make:n=>{let t=at(n),e=at(n),i=qn([[3170,1],[4410,.9],[5870,.8],[7230,.7]],.9);return s=>t(At(),5200,.7,2)*ct(s,.002,.45)+e(At(),2600,1,1)*ct(s,.002,.12)*.7+i(s)*.07}},riser:{d:2,make:n=>{let t=at(n);return e=>t(At(),Ut(900,7500,e/1.9),1,1)*Oe(1,e/1.9)**2.6*(e<1.9?1:en((1.9-e)/.02))}}},X0=(n,t)=>{let e=Yg[n].z;return e?Math.round(t/e)*e:0},gl=class{constructor(t){this.key=t;let[e,i,s]=t.split(":"),r=e==="i"?Yg[i]:null,o=e==="s"?Vo[i]:e==="l"?LM[i]:null;if(!r&&!o)throw new Error("unknown sound "+t);this.sr=r?.sr||IM,this.n=Ss((r?r.d:o[0])*this.sr),this.xf=e==="l"?Ss(this.sr*.5):0,this.fn=r?r.make(this.sr,DM(+s)):o[1](this.sr),this.data=new Float32Array(this.n+this.xf),this.i=0}run(t){let{data:e,fn:i,sr:s}=this,r=e.length;for(;this.i<r;){let o=Oe(r,this.i+1024);for(let a=this.i;a<o;a++)e[a]=i(a/s);if(this.i=o,performance.now()>t)break}return this.i>=r}samples(){let{data:t}=this,{n:e,xf:i,sr:s}=this;if(i){for(let l=0;l<i;l++){let c=l/i;t[l]=t[l]*Math.sqrt(c)+t[e+l]*Math.sqrt(1-c)}t=t.slice(0,e)}let r=1e-6;for(let l=0;l<e;l++)W0(t[l])<1e3||(t[l]=0),r=ln(r,W0(t[l]));let o=.9/r,a=i?0:Ss(s*.02);for(let l=0;l<e;l++)t[l]*=l>e-a?o*(e-l)/a:o;return t}};function q0(n,t){let e=new AudioBuffer({length:n.length,numberOfChannels:1,sampleRate:t});return e.copyToChannel(n,0),e}function $g(n){let t=n.sampleRate,e=Ss(t*2.1),i=n.createBuffer(2,e,t);for(let s=0;s<2;s++){let r=i.getChannelData(s),o=0,a=Ss(t*.014);for(let l=a;l<e;l++){let c=(l-a)/t;o+=(At()-o)*(.75*en(-c/.55)+.07),r[l]=o*en(-c/.42)*(c<.01?c/.01:1)}}return i}var Zg=`(()=>{var S=Math.PI*2,{sin:d,exp:x,min:k,max:w,abs:X,pow:H,tanh:g,tan:Z,random:B,floor:N,PI:j}=Math,_=44100,K=22222,z=()=>(K=K*1664525+1013904223>>>0)/4294967296,a=()=>z()*2-1,u=(n,o,c)=>n<0?0:n<o?n/o:x((o-n)/c),b=(n,o,c)=>x(-(((n-o)/c)**2)),P=(n,o,c)=>n+(o-n)*(c<0?0:c>1?1:c),l=(n,o,c)=>n*H(o/n,c<0?0:c>1?1:c),$=n=>440*H(2,(n-69)/12);function s(n){let o=0,c=0;return(r,e,t,f)=>{let i=Z(j*k(e,n*.45)/n),m=1/t,p=1/(1+i*(i+m)),q=i*p,A=r-c,M=p*o+q*A,I=c+q*o+i*q*A;return o=2*M-o,c=2*I-c,f===0?I:f===1?M*m:r-m*M-I}}function V(n,o=0){return c=>(o+=c/n,o>=1&&(o-=1),o)}function h(n,o=0){let c=V(n,o);return r=>d(S*c(r))}function y(n,o=0){return c=>{let r=c/n;o+=r,o>=1&&(o-=1);let e=2*o-1;if(o<r){let t=o/r;e-=t+t-t*t-1}else if(o>1-r){let t=(o-1)/r;e-=t*t+t+t+1}return e}}var v=(n,o)=>c=>{let r=0;for(let e=0;e<n.length;e++)r+=d(S*n[e][0]*c)*n[e][1]*x(-c/(o/(1+e*.55)));return r};function C(n){let o=y(n),c=y(n,.4),r=s(n),e=s(n),t=s(n),f=h(n),i=0;return(m,p,q,A,M,I)=>{i+=(a()-i)*.004;let R=m*(1+i*1.6),O=(o(R)+c(R*1.007))*.5*(1-M*(.5+.5*f(m<120?27:48)))+a()*I;return r(O,p,6,1)+e(O,q,8,1)*.7+t(O,A,9,1)*.35}}function D(n,o,c){let r=[];for(let e=0;e<n;e++)r.push([o*H(B(),1.3),c(e),.4+B()*.6]);return e=>{let t=0;for(let[f,i,m]of r)e>f&&e<f+.25&&(t+=i(e-f)*m);return t}}var U=()=>{let n=.85+B()*.5;return v([[880*n,1],[1490*n,.6],[2380*n,.4]],.03)},G=()=>{let n=.7+B()*.7;return v([[310*n,1],[760*n,.7],[1730*n,.4]],.035)},n0={swingSword:[.36,n=>{let o=s(n),c=s(n),r=v([[2210,1],[3370,.7],[5120,.5]],.14);return e=>{let t=b(e,.1,.055),f=a();return o(f,450+2300*b(e,.1,.07),1.5,1)*t*1.6+c(f,5e3,.8,2)*b(e,.09,.03)*.16+r(w(0,e-.05))*.035*k(1,w(0,e-.05)*60)}},3],swingHammer:[.5,n=>{let o=s(n),c=h(n);return r=>{let e=b(r,.17,.09);return o(a(),170+620*b(r,.18,.09),1.4,1)*e*2+c(70+40*e)*e*.35}},2],swingDagger:[.16,n=>{let o=s(n),c=v([[4100,1],[6200,.6]],.05);return r=>o(a(),1500+4200*b(r,.045,.04),1.8,1)*b(r,.045,.026)*1.4+c(r)*.05*u(r,.01,.04)},3],swingSpear:[.34,n=>{let o=s(n),c=v([[1650,1],[2790,.7],[4400,.5]],.12);return r=>o(a(),l(700,3900,r/.1),2,1)*u(r,.05,.05)*1.5+c(r)*.07*u(r,.03,.1)},2],bow:[.42,n=>{let o=y(n),c=s(n),r=s(n),e=s(n);return t=>c(o(178+60*x(-t/.03))+.5*d(S*356*t),l(3200,500,t/.12),1.2,0)*u(t,.002,.055)*.8+e(a(),2600,1,1)*u(t,.001,.008)+r(a(),l(5200,1700,t/.25),1.3,1)*b(t,.07,.05)*.5},3],bowEnemy:[.34,n=>{let o=y(n),c=s(n),r=s(n);return e=>c(o(120+40*x(-e/.03)),l(1800,300,e/.1),1.2,0)*u(e,.002,.05)+r(a(),l(3400,1100,e/.2),1.3,1)*b(e,.06,.05)*.35},2],castFire:[.6,n=>{let o=s(n),c=s(n),r=h(n),e=h(n);return t=>o(a(),350+2300*b(t,.08,.09),.9,0)*u(t,.05,.13)*1.1+c(a(),5200,1,1)*u(t,.02,.05)*.25+(r(l(330,660,t/.12))+.6*e(l(495,990,t/.12)))*u(t,.02,.1)*.22},2],dragonFire:[.55,n=>{let o=C(n),c=s(n);return r=>o(l(420,230,r/.2),900,1900,3300,.5,.15)*u(r,.015,.07)*.8+c(a(),300+1900*b(r,.11,.09),.9,0)*b(r,.13,.1)*.9},2],hitFlesh:[.2,n=>{let o=h(n),c=s(n),r=.9+B()*.3;return e=>g(o(l(210*r,75,e/.06))*1.6)*u(e,.001,.045)+c(a(),1100*r,1,1)*u(e,.001,.022)*1.2},4],hitSlime:[.26,n=>{let o=h(n),c=s(n),r=.85+B()*.4;return e=>c(a(),(420+800*X(d(e*46)))*r,5,1)*u(e,.004,.05)*2+o((190+260*b(e,.07,.04))*r)*u(e,.004,.05)*.8},4],hitBone:[.18,n=>{let o=U(),c=U(),r=s(n);return e=>o(e)*.7+c(w(0,e-.018))*.4+r(a(),3200,1,1)*u(e,.001,.01)},4],hitStone:[.26,n=>{let o=G(),c=h(n),r=s(n);return e=>o(e)*.8+c(l(150,60,e/.08))*u(e,.001,.05)*.8+r(a(),1900,.8,1)*u(e,.001,.03)},4],hitBat:[.18,n=>{let o=h(n),c=h(n),r=s(n),e=.9+B()*.3;return t=>o(l(340*e,130,t/.05))*u(t,.001,.035)+r(a(),2300,1,1)*u(t,.001,.02)*.8+c((2500-5e3*t)*e+300*d(t*380))*u(t,.012,.03)*.22},3],crit:[.42,n=>{let o=v([[1870,1],[2825,.8],[4170,.6],[5420,.45],[7650,.3]],.16),c=h(n),r=s(n);return e=>o(e)*.35*k(1,e*900)+g(c(l(260,62,e/.07))*2)*u(e,.001,.06)*.8+r(a(),3600,.8,2)*u(e,.001,.02)*.7},2],dieSlime:[.42,n=>{let o=h(n),c=s(n),r=D(6,.25,()=>{let e=500+B()*700;return t=>d(S*(e*t+e*5*t*t))*x(-t/.018)});return e=>o(l(170,820,e/.07))*u(e,.004,.04)*.9+c(a(),l(2200,350,e/.16),1.6,0)*u(w(0,e-.03),.004,.06)*.9+r(w(0,e-.08))*.25},3],dieGoblin:[.45,n=>{let o=C(n),c=h(n),r=.85+B()*.4;return e=>o(r*(260+210*b(e,.05,.05)-260*e),P(850,420,e/.3),P(1700,1e3,e/.3),2900,.35,.12)*u(e,.012,.11)+c(l(150,55,e/.09))*u(w(0,e-.1),.002,.05)*.5},4],dieBat:[.34,n=>{let o=h(n),c=h(n),r=s(n),e=.9+B()*.35;return t=>o(e*(l(3300,1300,t/.2)+500*c(70)))*u(t,.006,.07)*.5+r(a(),900,1.2,1)*(.5+.5*d(t*170))*u(t,.01,.09)*.8},3],dieBone:[.75,n=>{let o=D(12,.5,U),c=s(n);return r=>o(r)*.7+c(a(),1500,.8,1)*u(r,.001,.03)*.8},3],dieBrute:[.95,n=>{let o=C(n),c=h(n),r=s(n),e=.9+B()*.2;return t=>g(o(e*(112+40*b(t,.08,.08)-60*t),P(700,330,t/.5),P(1150,700,t/.5),2400,.55,.1)*2)*u(t,.03,.2)*.8+(c(l(120,38,t/.2))*1.2+r(a(),500,.8,0))*u(t-.36,.003,.12)*.8},2],roarOgre:[2.1,n=>{let o=C(n),c=C(n),r=s(n);return e=>{let t=k(1,e/.12)*(e<1.1?1:x((1.1-e)/.28)),f=74+34*b(e,.45,.35)-14*w(0,e-.9),i=b(e,.55,.5);return r(g((o(f,360+420*i,780+420*i,2350,.75,.22)+.7*c(f*.5,300+300*i,900,2600,.5,.1))*3.2),4200,.7,0)*t}}],roarGolem:[2.6,n=>{let o=C(n),c=s(n),r=D(26,1.9,G),e=h(n),t=v([[523,1],[787,.7],[1190,.6],[2110,.3]],.9);return f=>{let i=k(1,f/.25)*(f<1.4?1:x((1.4-f)/.35));return g(o(50+16*b(f,.7,.5),260+260*b(f,.7,.6),620,1500,.85,.3)*3.4)*i*.8+c(a(),260,1.2,0)*i*(.6+.4*d(f*61))*1.2+r(f)*.35+e(41)*i*.4+t(w(0,f-.15))*.06*k(1,w(0,f-.15)*8)}}],bossDie:[3.2,n=>{let o=C(n),c=s(n),r=h(n),e=D(34,2.2,G);return t=>g(o(l(118,34,t/1.7),P(760,260,t/1.6),P(1200,560,t/1.6),2300,.7,.2)*3)*k(1,t/.05)*x(-w(0,t-.8)/.4)*.7+(g(r(l(95,26,(t-1.1)/.5))*2)+c(a(),l(1600,90,(t-1.1)/.8),.8,0)*1.3)*u(t-1.1,.004,.42)+e(t)*.3}],grunt:[.6,n=>{let o=C(n);return c=>g(o(82+50*b(c,.16,.12),P(420,720,c/.2),1050,2300,.7,.16)*2.6)*u(c,.05,.14)},2],boom:[.85,n=>{let o=h(n),c=s(n),r=s(n);return e=>g((g(o(l(135,36,e/.18))*2.4)*u(e,.002,.13)+c(a(),l(3400,130,e/.35),.8,0)*u(e,.003,.14)*1.5)*1.3)+(z()<.004?1:0)*r(a(),3e3,1,1)*u(e,.05,.25)*2},3],bigBoom:[1.9,n=>{let o=h(n),c=s(n),r=s(n),e=D(16,1,G);return t=>g((g(o(l(110,27,t/.4))*3)*u(t,.002,.34)+c(a(),l(4200,80,t/.7),.8,0)*u(t,.003,.3)*1.6)*1.5)+r(a(),140,1,0)*u(t,.1,.6)+e(w(0,t-.12))*.22},2],slam:[.8,n=>{let o=h(n),c=s(n),r=D(9,.4,G);return e=>g((g(o(l(170,40,e/.12))*3)*u(e,.001,.12)+c(a(),l(2600,180,e/.18),.9,0)*u(e,.001,.07)*1.6)*1.4)+r(w(0,e-.04))*.28},3],spikes:[.8,n=>{let o=D(14,.18,G),c=v([[1320,1],[1987,.8],[2960,.6],[4410,.4]],.3),r=h(n),e=s(n);return t=>o(t)*.5+c(t)*.16*k(1,t*100)+g(r(l(160,45,t/.1))*2)*u(t,.002,.1)*.8+e(a(),l(900,4e3,t/.08),1.5,1)*u(t,.02,.05)*.8},2],rock:[.4,n=>{let o=D(7,.12,G),c=s(n);return r=>o(r)*.7+c(a(),900,.8,1)*u(r,.001,.05)},3],zap:[1.3,n=>{let o=s(n),c=s(n),r=s(n),e=y(n),t=1;return f=>(z()<.006&&(t=z()<.5?.15:1),g((o(a(),3300,.7,2)*t*u(f,.001,.05)*1.4+c(e(110+900*z()),2200,2,1)*t*u(f,.001,.09)*1.1+r(a(),l(1100,90,f/.5),.8,0)*u(f,.006,.3)*1.5)*1.4))},3],frost:[.5,n=>{let o=[...Array(7)].map(()=>[B()*.2,2600+B()*4200]);return c=>{let r=0;for(let[e,t]of o)c>e&&(r+=d(S*t*(c-e))*x((e-c)/.06));return r*.3}},3],block:[.9,n=>{let o=v([[660,1],[1108,.8],[1760,.7],[2640,.5],[4430,.3]],.34),c=h(n),r=s(n);return e=>o(e)*.35*k(1,e*500)+c(l(230,70,e/.08))*u(e,.001,.07)*.8+r(a(),5200,.8,2)*u(e,.001,.03)*.5}],shieldUp:[.9,n=>{let o=h(n),c=h(n),r=h(n);return e=>(o(l(523,1046,e/.3))+.6*c(l(784,1568,e/.3))+.3*r(l(1318,2637,e/.3)))*u(e,.18,.2)*.5}],hurt:[.45,n=>{let o=h(n),c=s(n),r=v([[930,1],[1460,.7],[2330,.5]],.09);return e=>g((g(o(l(200,48,e/.1))*3)*u(e,.001,.09)+c(a(),l(1700,300,e/.1),1,0)*u(e,.001,.06)*1.4)*1.3)+r(e)*.22*k(1,e*400)},3],heartbeat:[.6,n=>{let o=h(n),c=h(n);return r=>g((o(l(88,46,r/.1))*u(r,.008,.055)+c(l(78,42,(r-.2)/.1))*u(r-.2,.008,.06)*.8)*2.4)}],dash:[.42,n=>{let o=s(n),c=s(n);return r=>o(a(),l(2600,420,r/.26),1.1,1)*u(r,.03,.09)*1.5+c(a(),700,1,1)*b(r,.1,.07)*(.6+.4*d(r*190))*.9},2],stepGrass:[.16,n=>{let o=s(n),c=s(n),r=.8+B()*.5;return e=>o(a(),1900*r,.9,1)*(u(e,.008,.018)+.6*u(e-.05,.008,.016))+c(a(),260*r,1,0)*u(e,.003,.02)*1.3},5],stepStone:[.14,n=>{let o=s(n),c=h(n),r=.85+B()*.35;return e=>o(a(),2700*r,1.4,1)*u(e,.001,.009)+c(l(240*r,90,e/.03))*u(e,.001,.02)*.9},5],bossStep:[.55,n=>{let o=h(n),c=s(n);return r=>g((o(l(105,34,r/.12))*u(r,.003,.11)+c(a(),420,.9,0)*u(r,.003,.07)*.8)*2)},3],portal:[.85,n=>{let o=s(n),c=h(n),r=h(n);return e=>{let t=k(1,(e/.62)**2)*(e<.62?1:x((.62-e)/.05));return(o(a(),l(180,1500,e/.62),3,1)*1.3+c(l(92,185,e/.62))*.5+r(l(97,262,e/.62))*.4)*t}},2],portalBig:[1.6,n=>{let o=s(n),c=h(n),r=y(n),e=s(n);return t=>{let f=k(1,(t/1.35)**2)*(t<1.35?1:x((1.35-t)/.06));return(o(a(),l(120,1900,t/1.35),2.5,1)*1.5+c(l(46,98,t/1.35))*.8+e(r(l(49,104,t/1.35)),700,1,0)*.5)*f}}],warn:[1,n=>{let o=y(n),c=y(n,.3),r=s(n);return e=>r(o(l(98,147,e/.95))+c(l(103.8,155.6,e/.95)),l(260,2100,e/.95),1.6,0)*k(1,e/.7)**1.5*(e<.95?1:x((.95-e)/.01))*(.72+.28*d(S*e*P(6,15,e)))}],heal:[.9,n=>{let o=t=>v([[t,1],[t*2,.35],[t*3.01,.12]],.3),c=o(523.25),r=o(659.25),e=o(783.99);return t=>c(t)*k(1,t*80)*.5+r(w(0,t-.08))*k(1,w(0,t-.08)*80)*.5+e(w(0,t-.16))*k(1,w(0,t-.16)*80)*.6}],equip:[.8,n=>{let o=s(n),c=v([[1244,1],[2093,.8],[3322,.6],[4978,.4]],.3),r=h(n);return e=>o(a(),l(2300,6800,e/.16),2.2,1)*b(e,.1,.05)*1.3+c(w(0,e-.14))*.26*k(1,w(0,e-.14)*300)+r(l(210,80,(e-.14)/.06))*u(e-.14,.001,.04)*.7}],tap:[.1,n=>{let o=v([[720,1],[1830,.35]],.018),c=s(n);return r=>o(r)+c(a(),3e3,1,1)*u(r,.001,.004)*.5}],open:[.4,n=>{let o=s(n);return c=>o(a(),l(700,2600,c/.2),1,1)*b(c,.1,.06)}],firework:[1.2,n=>{let o=h(n),c=s(n),r=s(n);return e=>g(o(l(150,45,e/.1))*2)*u(e,.002,.08)*.7+c(a(),l(3e3,300,e/.2),.8,0)*u(e,.002,.09)+(z()<.012?6:0)*r(a(),4500,.8,2)*u(e-.12,.05,.28)},3],bird:[.9,n=>{let o=h(n),c=2+N(B()*4),r=2300+B()*1700,e=B()<.5?1:-1,t=B()<.4?260:0,f=.11+B()*.07;return i=>{let m=N(i/f),p=i-m*f;return m>=c?o(r)*0:o(r*(1+e*.22*(p/f)+.07*(m%2))+t*d(p*260))*d(j*k(1,p/(f*.72)))**2}},6],owl:[1.7,n=>{let o=h(n),c=s(n);return r=>{let e=b(r,.22,.1)*.8+b(r,.95,.24);return o(372+22*b(r,.95,.2)+14*b(r,.22,.1)+3*d(r*40))*e+c(a(),500,2,1)*e*.1}}]},e0={wind:[7,n=>{let o=s(n),c=s(n);return r=>{let e=.6+.4*d(S*r/7)*d(S*2*r/7+1);return o(a(),330+260*e,.9,1)*e+c(a(),1500+700*e,.7,1)*e*e*.22}}],water:[4,n=>{let o=s(n),c=s(n),r=h(n),e=900,t=0;return()=>(z()<7e-4&&(e=500+z()*1300,t=.5+z()*.5),t*=.9988,e*=1.00006,o(a(),1500,.6,1)*.5+c(a(),5200,.7,1)*.18+r(e)*t*.2)}],crickets:[3.6,n=>{let o=h(n),c=h(n);return r=>{let e=r%.9/.9,t=(r+.37)%1.2/1.2,f=w(0,d(S*27*r));return o(4350)*(e<.45?d(j*e/.45):0)*f*.7+c(3890)*(t<.35?d(j*t/.35):0)*f*.4}}]};function T(n,o,c,r,e){let t=n/o-.5,f=N(t),i=t-f,m=new Float32Array(f+2),p=f+2,q=new Float32Array(f+2),A=0,M=0;for(let F=0;F<f;F++)A+=(a()-A)*c,q[F]=A,M+=A;let I=w(1,N(f*e));M/=f;for(let F=0;F<f;F++)m[F]=q[F]-M-(F>=I?q[F-I]-M:0);let R=H(.001,1/(o*r)),O=f,J=0;return()=>{let F=(O-f+p)%p,W=(F-1+p)%p,L=m[F]*(1-i)+m[W]*i,Y=(L+J)*.5*R;return J=L,m[O]=Y,O=(O+1)%p,L}}var Q=(n,o,c)=>v(o.map(([r,e])=>[n*r,e]),c),o0={lute:{d:1.5,z:4,make:(n,o)=>{let c=T(n,o,.55,1.9,.17),r=T(n,o*1.0016,.45,1.7,.13),e=s(n),t=s(n);return f=>{let i=c()+r()*.7;return i+e(i,210,1.4,1)*.7+t(a(),1800,1,1)*u(f,.001,.006)*.25}}},harp:{d:2.4,z:4,make:(n,o)=>{let c=T(n,o,.22,3.2,.4),r=s(n);return e=>{let t=c();return t+r(t,320,1,1)*.5+d(S*o*e)*x(-e/.7)*.16}}},bass:{d:1.4,z:4,make:(n,o)=>{let c=T(n,o,.3,1.7,.22),r=s(n);return e=>g(r(c()*1.4+d(S*o*e)*x(-e/.5)*.7,1500,.8,0)*1.3)}},flute:{d:2.6,z:3,make:(n,o)=>{let c=V(n),r=s(n),e=s(n);return t=>{let f=k(1,w(0,t-.22)/.3),i=S*c(o*(1+.0055*f*d(S*5.1*t)-.02*x(-t/.018))),m=k(1,t/.055)*(1+.1*f*d(S*5.1*t)),p=a();return(d(i)+.42*d(2*i)+.16*d(3*i)+.07*d(4*i)+.03*d(5*i))*m+r(p,o*2,3,1)*.1*m+e(p,3400,1,1)*.35*u(t,.01,.03)}}},fiddle:{d:2.6,z:3,make:(n,o)=>{let c=y(n),r=s(n),e=s(n),t=s(n),f=s(n);return i=>{let m=k(1,w(0,i-.16)/.25),p=c(o*(1+.0075*m*d(S*5.7*i)-.012*x(-i/.03)))+a()*(.05+.35*x(-i/.025));return f(p*.4+r(p,290,2.5,1)*.7+e(p,520,3,1)*.6+t(p,2600,1.8,1)*.7,5200,.8,0)*k(1,i/.05)*(1+.14*m*d(S*5.7*i+.6))}}},strings:{d:4.4,z:4,sr:32e3,make:(n,o)=>{let c=[.9958,.9987,1.0013,1.0045].map((t,f)=>[y(n,f*.23),t]),r=s(n),e=s(n);return t=>{let f=0;for(let i=0;i<4;i++)f+=c[i][0](o*c[i][1]*(1+.003*d(S*(4.6+i*.4)*t+i)));return r(f*.3+e(f,480,1.5,1)*.2,700+o*3.2,.7,0)*k(1,t/.22)}}},spic:{d:.4,z:4,sr:32e3,make:(n,o)=>{let c=y(n),r=y(n,.4),e=y(n,.7),t=s(n);return f=>t((c(o*.997)+r(o)+e(o*1.004))*.35+a()*.5*x(-f/.012),500+3800*x(-f/.07),1,0)*u(f,.007,.1)}},choir:{d:4.4,z:4,sr:32e3,make:(n,o)=>{let c=[.994,1,1.0055].map((i,m)=>[y(n,m*.3),i]),r=s(n),e=s(n),t=s(n),f=s(n);return i=>{let m=0;for(let p=0;p<3;p++)m+=c[p][0](o*c[p][1]*(1+.006*d(S*(4.9+p*.5)*i+p*2)));return m+=a()*.12,f(r(m,640,5,1)+e(m,1080,7,1)*.6+t(m,2650,8,1)*.3+m*.05,4e3,.7,0)*k(1,i/.28)}}},brass:{d:2.4,z:3,sr:32e3,make:(n,o)=>{let c=y(n),r=y(n,.5),e=s(n);return t=>{let f=k(1,t/.045),i=x(-t/.35),m=1+.004*k(1,t)*d(S*5*t)-.02*x(-t/.02);return g(e((c(o*m)+r(o*1.003*m))*.6,420+o*(2.2+4*i)*f,1,0)*1.5)*f}}},bell:{d:1.9,z:4,make:(n,o)=>{let c=Q(o,[[1,1],[2.004,.4],[4.07,.3],[6.9,.12]],.75);return r=>c(r)*k(1,r*400)}},marimba:{d:.7,z:4,make:(n,o)=>{let c=Q(o,[[1,1],[3.93,.28],[9.4,.1]],.2),r=s(n);return e=>c(e)*k(1,e*500)+r(a(),1400,1,1)*u(e,.001,.006)*.4}},doum:{d:.6,make:n=>{let o=h(n),c=s(n);return r=>g((o(l(150,64,r/.07))*u(r,.002,.15)+c(a(),900,.8,0)*u(r,.001,.014))*1.6)}},tek:{d:.2,make:n=>{let o=s(n),c=h(n);return r=>o(a(),2500,1.4,1)*u(r,.001,.028)*1.5+c(l(480,330,r/.03))*u(r,.001,.03)*.6}},taiko:{d:1.3,make:n=>{let o=h(n),c=h(n),r=s(n);return e=>g((o(l(128,58,e/.09))*u(e,.002,.3)+c(l(210,101,e/.06))*u(e,.002,.09)*.5+r(a(),l(2600,300,e/.06),.8,0)*u(e,.001,.03))*1.9)}},tom:{d:.7,make:n=>{let o=h(n),c=s(n);return r=>g((o(l(230,118,r/.07))*u(r,.002,.15)+c(a(),1500,.8,0)*u(r,.001,.018))*1.6)}},snare:{d:.35,make:n=>{let o=h(n),c=s(n),r=s(n);return e=>o(l(290,185,e/.03))*u(e,.001,.05)*.8+c(a(),1900,.7,1)*u(e,.001,.075)*1.2+r(a(),6e3,.7,2)*u(e,.001,.05)*.5}},shaker:{d:.12,make:n=>{let o=s(n);return c=>o(a(),6400,1.2,1)*b(c,.03,.018)}},tamb:{d:.4,make:n=>{let o=s(n),c=v([[5230,1],[6890,.9],[8420,.8],[10100,.6]],.12);return r=>o(a(),7600,.9,2)*u(r,.002,.035)+c(r)*.22}},crash:{d:2.6,make:n=>{let o=s(n),c=s(n),r=v([[3170,1],[4410,.9],[5870,.8],[7230,.7]],.9);return e=>o(a(),5200,.7,2)*u(e,.002,.45)+c(a(),2600,1,1)*u(e,.002,.12)*.7+r(e)*.07}},riser:{d:2,make:n=>{let o=s(n);return c=>o(a(),l(900,7500,c/1.9),1,1)*k(1,c/1.9)**2.6*(c<1.9?1:x((1.9-c)/.02))}}};var E=class{constructor(o){this.key=o;let[c,r,e]=o.split(":"),t=c==="i"?o0[r]:null,f=c==="s"?n0[r]:c==="l"?e0[r]:null;if(!t&&!f)throw new Error("unknown sound "+o);this.sr=t?.sr||_,this.n=N((t?t.d:f[0])*this.sr),this.xf=c==="l"?N(this.sr*.5):0,this.fn=t?t.make(this.sr,$(+e)):f[1](this.sr),this.data=new Float32Array(this.n+this.xf),this.i=0}run(o){let{data:c,fn:r,sr:e}=this,t=c.length;for(;this.i<t;){let f=k(t,this.i+1024);for(let i=this.i;i<f;i++)c[i]=r(i/e);if(this.i=f,performance.now()>o)break}return this.i>=t}samples(){let{data:o}=this,{n:c,xf:r,sr:e}=this;if(r){for(let m=0;m<r;m++){let p=m/r;o[m]=o[m]*Math.sqrt(p)+o[c+m]*Math.sqrt(1-p)}o=o.slice(0,c)}let t=1e-6;for(let m=0;m<c;m++)X(o[m])<1e3||(o[m]=0),t=w(t,X(o[m]));let f=.9/t,i=r?0:N(e*.02);for(let m=0;m<c;m++)o[m]*=m>c-i?f*(c-m)/i:f;return o}};onmessage=n=>{let o=new E(n.data);o.run(1/0);let c=o.samples();postMessage([n.data,c,o.sr],[c.buffer])};postMessage(["ready"]);})();
`;var ix={C:0,D:2,E:4,F:5,G:7,A:9,B:11},FM=n=>{let t=/^([A-G])([#b]?)(-?\d)$/.exec(n);return ix[t[1]]+(t[2]==="#"?1:t[2]==="b"?-1:0)+12*(+t[3]+1)};function UM(n){let t=/^([A-G])([#b]?)(m|dim|sus)?$/.exec(n);return{root:(ix[t[1]]+(t[2]==="#"?1:t[2]==="b"?11:0))%12,iv:{m:[0,3,7],dim:[0,3,6],sus:[0,5,7]}[t[3]]||[0,4,7]}}var le=(n,t,e={})=>({i:n,notes:t,layer:"lead",vol:.3,...e}),$n=(n,t,e={})=>({i:n,pat:t,layer:"base",vol:.2,oct:4,...e}),je=(n,t={})=>({i:n,pad:!0,layer:"base",vol:.1,oct:4,rev:.5,...t}),An=(n,t,e={})=>({i:n,hits:t,layer:"perc",vol:.3,rev:.12,...e}),OM="A4:2 D5:2 E5:2 | F#5:4 E5 D5 | B4:2 D5:2 G5:2 | E5:6 | F#5:2 G5:2 A5:2 | A5:3 F#5 C#5:2 | D5:2 E5 D5 B4:2 | C#5:4 A4:2",bu="A4:2 D5:2 E5:2 | F#5:4 E5 D5 | B4:2 D5:2 G5:2 | E5:4 F#5 G5 | A5:4 F#5:2 | B5:3 A5 G5:2 | F#5:2 E5:2 C#5:2 | D5:6",BM="B5:4 A5:2 | F#5:4 D5:2 | G5:2 F#5:2 E5:2 | F#5:4 B4:2 | D5:2 E5:2 G5:2 | F#5:2 A5:4 | G5:2 E5:2 B4:2 | C#5:2 E5:4",zM="D Bm G A Bm F#m G A",Jg="D Bm G A D G A D",kM="G D Em Bm G D Em A",xl=$n("harp","0.2.3.4.3.2.",{vol:.3,pan:-.25,rev:.45}),Xo=$n("harp","0...........",{vol:.34,oct:2,rev:.3}),wu={bpm:92,beats:3,key:2,order:"I A A2 B C",sections:{I:{chords:"D G D A",parts:[xl,Xo,le("bell","- | - | A5:2 D6:2 E6:2 | C#6:6",{vol:.12,rev:.6})]},A:{chords:zM,parts:[xl,Xo,je("strings",{vol:.07}),le("flute",OM,{rev:.45})]},A2:{chords:Jg,parts:[xl,Xo,je("strings",{vol:.09}),le("flute",bu,{rev:.45}),le("bell",bu,{vol:.09,up:12,rev:.6,pan:.3})]},B:{chords:kM,parts:[xl,Xo,je("strings",{vol:.1}),je("choir",{vol:.05,oct:4}),le("fiddle",BM,{vol:.2,rev:.45,pan:.15})]},C:{chords:Jg,parts:[xl,Xo,je("strings",{vol:.1}),le("bell",bu,{vol:.2,up:12,rev:.6}),le("harp",bu,{vol:.24,pan:.2})]}}},GM={...wu,bpm:104,order:"A2 B C A",sections:Object.fromEntries(Object.entries(wu.sections).map(([n,t])=>[n,{...t,parts:[...t.parts,An("tamb",["....x...x..."],{vol:.07,layer:"base"}),An("doum",["x.......o..."],{vol:.2,layer:"base"})]}]))},HM={...wu,bpm:66,order:"S",sections:{S:{chords:"Bm G D A Bm Em G A",parts:[$n("harp","0.2.3.4.3.2.",{vol:.26,rev:.5}),Xo,je("strings",{vol:.08}),le("flute","F#5:4 E5:2 | D5:6 | A4:2 D5:2 E5:2 | C#5:6 | F#5:2 E5:2 D5:2 | B4:6 | D5:2 C#5:2 B4:2 | A4:6",{vol:.2,rev:.6})]}}},vl="A4 D5 E5 F#5:3 E5 D5 | F#5 A5 F#5 D5:3 B4 D5 | B4 D5 G5 B5:2 A5 G5 D5 | E5:3 C#5 A4:2 B4 C#5 | A4 D5 E5 F#5:3 E5 D5 | F#5 A5 B5 A5:2 F#5 D5 F#5 | G5 F#5 E5 D5 E5 F#5 E5 C#5 | D5:5 -:3",Y0="G5:3 E5 C5:2 E5 G5 | D5:2 B4 D5 G5:3 F#5 | A5:3 F#5 D5:2 F#5 A5 | F#5:2 E5 F#5 D5:4 | G5:3 E5 C5:2 E5 G5 | B5:3 A5 G5:2 D5 G5 | E5 G5 B5 A5 G5 F#5 E5 G5 | A5:2 E5:2 C#5:2 A4 C#5",VM="D5:6 C#5 D5 | C#5:4 A4:4 | B4:6 D5 B4 | A4:8 | F#5:6 E5 D5 | C#5:6 E5:2 | G5:4 D5:4 | E5:6 A4 C#5",$0="D Bm G A D Bm G D",jg="C G D D C G Em A",WM="Bm F#m G D Bm F#m G A",_l=$n("lute","0.23.2320.23.432",{vol:.2,pan:-.3,oct:4,rev:.18}),Wo=$n("bass","0.....0.2...0.2.",{vol:.42,oct:2,rev:.05}),zr=[An("doum",["X.....x...x.....","X.....x...x...o."],{vol:.4,layer:"base"}),An("tek",["....x..o....x.oo","....x..o....xoxo"],{vol:.2,pan:.2}),An("shaker",["x.oox.oox.oox.oo"],{vol:.12,pan:-.35}),An("tamb",["....x.......x..."],{vol:.12,pan:.35,layer:"high"})],Yi=An("crash",["X...............","","","","","","",""],{vol:.1,rev:.3}),XM={bpm:134,beats:4,key:2,order:"A A2 B A3 C B2",sections:{A:{chords:$0,parts:[_l,Wo,...zr,le("flute",vl)]},A2:{chords:$0,parts:[_l,Wo,...zr,le("flute",vl),le("fiddle",vl,{vol:.13,pan:.25,layer:"high"}),je("strings",{vol:.05})]},B:{chords:jg,parts:[_l,Wo,...zr,Yi,le("fiddle",Y0,{vol:.22,pan:.15}),je("strings",{vol:.06})]},A3:{chords:$0,parts:[_l,Wo,...zr,le("lute",vl,{vol:.3,pan:.1}),le("bell",vl,{vol:.09,up:12,layer:"high",rev:.4})]},C:{chords:WM,parts:[$n("harp","0.2.3.4.5.4.3.2.",{vol:.26,pan:-.25,rev:.35}),Wo,zr[0],zr[2],le("flute",VM,{rev:.4}),je("strings",{vol:.11}),$n("marimba","..3...4...3...5.",{vol:.16,pan:.35,layer:"high",oct:5})]},B2:{chords:jg,parts:[_l,Wo,...zr,Yi,le("fiddle",Y0,{vol:.2,pan:.2}),le("flute",Y0,{vol:.24,pan:-.1}),je("strings",{vol:.08})]}}},yl="A4 D5 E5 F5:3 E5 D5 | F5:2 D5 Bb4:3 C5 D5 | C5 F5 G5 A5:3 G5 F5 | G5:3 E5 C5:4 | A5:2 F5 D5 E5 F5 G5 A5 | Bb5:3 A5 G5:2 D5 G5 | A5:2 G5 E5 C#5:2 E5 G5 | E5:3 C#5 A4:4",Z0="D5:4 F5:2 Bb5:2 | G5:4 E5:4 | A5:6 G5 F5 | F5:2 E5:2 D5:4 | D5:4 F5:2 Bb5:2 | C6:3 Bb5 G5:4 | A5:4 C#6:2 A5:2 | A5:6 -:2",J0="Dm Bb F C Dm Gm A A",Qg="Bb C Dm Dm Bb C A A",bl=$n("spic","0.000.000.000.20",{vol:.2,oct:3,rev:.25,pan:-.15}),Ml=$n("bass","0..0..0.0..0..2.",{vol:.42,oct:2,rev:.05}),j0=$n("lute","3.2.4.2.5.4.3.2.",{vol:.16,pan:.35,layer:"high"}),Sl=[An("taiko",["X.....x.....x...","X.....x...x.x..."],{vol:.4,layer:"base"}),An("tek",["..x...x...x...x.","..x...x.x.x.x.xx"],{vol:.16,pan:.25}),An("shaker",["xoooxoooxoooxooo"],{vol:.1,pan:-.35}),An("snare",["....x.......x..o"],{vol:.14,layer:"high"})],qM={bpm:140,beats:4,key:2,order:"A A2 B A3 B2",sections:{A:{chords:J0,parts:[bl,Ml,...Sl,le("fiddle",yl,{vol:.22})]},A2:{chords:J0,parts:[bl,Ml,j0,...Sl,le("fiddle",yl,{vol:.2}),le("flute",yl,{vol:.16,pan:-.25}),je("strings",{vol:.07})]},B:{chords:Qg,parts:[bl,Ml,j0,...Sl,Yi,le("flute",Z0,{vol:.28}),je("strings",{vol:.11}),je("choir",{vol:.05,layer:"high"})]},A3:{chords:J0,parts:[bl,Ml,...Sl,le("marimba",yl,{vol:.3}),le("bell",yl,{vol:.12,up:12,rev:.45}),je("strings",{vol:.06})]},B2:{chords:Qg,parts:[bl,Ml,j0,...Sl,Yi,le("fiddle",Z0,{vol:.24}),le("brass",Z0,{vol:.1,up:-12,layer:"high",rev:.3}),je("choir",{vol:.09})]}}},Mu="E5:3 B4 E5:2 G5:2 | F#5:3 E5 C5:4 | A4 C5 E5 A5:3 G5 E5 | F#5:4 D#5:4 | B5:3 G5 E5:2 G5 B5 | D6:3 B5 G5:4 | C6:2 A5 E5 C5:2 E5 A5 | B5:4 F#5:2 D#5:2",Q0="E5:6 D5 C5 | B4:8 | C5:3 E5:3 G5:2 | D5:8 | E5:4 A5:4 | G5:6 F#5 E5 | F5:4 A5:4 | F#5:4 B5:4",K0="Em C Am B Em G Am B",Kg="Am Em C G Am Em F B",wl=$n("marimba","0.3.2.3.0.3.4.3.",{vol:.24,oct:4,pan:-.3,rev:.3}),El=$n("bass","0.......0..0..2.",{vol:.42,oct:2}),Tl=$n("spic","0...0.0...0.0.0.",{vol:.2,oct:3,layer:"high",rev:.25}),Al=[An("taiko",["X.......x.....o.","X.......x..x..x."],{vol:.42,layer:"base",rev:.25}),An("tom",["......x.......xx","......x...x.x.x."],{vol:.2,pan:.25}),An("shaker",["x.o.x.o.x.o.x.oo"],{vol:.11,pan:-.35}),An("tek",["....x.......x..x"],{vol:.17,layer:"high"})],YM={bpm:126,beats:4,key:4,order:"A A2 B A3 B2",sections:{A:{chords:K0,parts:[wl,El,Tl,...Al,le("bell",Mu,{vol:.26,rev:.5}),je("strings",{vol:.06,oct:3})]},A2:{chords:K0,parts:[wl,El,Tl,...Al,le("bell",Mu,{vol:.2,up:12,rev:.5}),le("flute",Mu,{vol:.22,rev:.4}),je("strings",{vol:.08,oct:3})]},B:{chords:Kg,parts:[wl,El,Tl,...Al,Yi,le("fiddle",Q0,{vol:.2,rev:.4}),je("choir",{vol:.12}),je("strings",{vol:.08,oct:3})]},A3:{chords:K0,parts:[wl,El,Tl,...Al,le("harp",Mu,{vol:.36,rev:.45}),je("choir",{vol:.07})]},B2:{chords:Kg,parts:[wl,El,Tl,...Al,Yi,le("flute",Q0,{vol:.26,rev:.4}),le("fiddle",Q0,{vol:.12,up:-12,layer:"high"}),je("choir",{vol:.13})]}}},td="D4:3 A4:3 Ab4:2 | G4:3 F4:3 D4:2 | Eb4:3 Bb4:3 G4:2 | A4:6 F4:2 | D5:3 Bb4:3 F4:2 | G4:3 Bb4:3 D5:2 | Eb5:4 D5:2 Bb4:2 | C#5:4 E5:2 A4:2",Su="A4 D5 E5 F5:3 E5 D5 | F5:3 D5:3 Bb4:2 | E5:3 G5:3 C5:2 | E5:4 C#5:4 | A5 F5 D5 A5:3 G5 F5 | Bb5:3 F5:3 D5:2 | C6:3 G5:3 E5:2 | A5:8",tx="Dm Dm Eb Dm Bb Gm Eb A",ex="Dm Bb C A Dm Bb C A",Rl=$n("spic","0010002000100120",{vol:.25,oct:3,rev:.2}),Cl=$n("bass","0.00..0.0.00..2.",{vol:.42,oct:2}),ed=$n("spic","3.4.5.4.3.4.5.4.",{vol:.13,oct:4,layer:"high",pan:.3}),Pl=[An("taiko",["X..x..X...x.X...","X..x..X.x.x.X.xx"],{vol:.48,layer:"base",rev:.25}),An("snare",["....X..o....X.oo","....X..o.oo.X.xx"],{vol:.22}),An("tom",["..x...x...x...x.","..x...x.xxx.xxxx"],{vol:.16,pan:-.25}),An("tamb",["x.x.x.x.x.x.x.x."],{vol:.07,pan:.35,layer:"high"})],sx={bpm:152,beats:4,key:2,order:"I A B A2 B2",sections:{I:{chords:"Dm Dm Eb A",parts:[Rl,Cl,...Pl,Yi]},A:{chords:tx,parts:[Rl,Cl,...Pl,Yi,le("brass",td,{vol:.24,rev:.3}),je("choir",{vol:.06,layer:"high"})]},B:{chords:ex,parts:[Rl,Cl,ed,...Pl,Yi,le("fiddle",Su,{vol:.2,pan:.15}),je("choir",{vol:.13}),je("strings",{vol:.07})]},A2:{chords:tx,parts:[Rl,Cl,ed,...Pl,Yi,le("brass",td,{vol:.22,rev:.3}),le("brass",td,{vol:.12,up:12,pan:.3,rev:.3}),je("strings",{vol:.08})]},B2:{chords:ex,parts:[Rl,Cl,ed,...Pl,Yi,le("brass",Su,{vol:.18,up:-12,rev:.3}),le("fiddle",Su,{vol:.17,pan:.2}),le("flute",Su,{vol:.13,pan:-.2}),je("choir",{vol:.15})]}}},$M={...sx,bpm:160,shift:2,order:"B A2 B2 A"},Eu={title:wu,dawn:GM,defeat:HM,day:XM,dusk:qM,night:YM,boss:sx,last:$M},nx={X:1,x:.72,o:.42};function rx(n){let t=n.beats*4,e=[];for(let i of n.order.split(" ")){let s=n.sections[i],r=s.chords.split(" ").map(UM),o=e.length;r.forEach(a=>e.push({sec:i,chord:a,ev:[]})),s.parts.forEach(a=>{let l=n.shift||0;a.notes?a.notes.split("|").forEach((c,h)=>{let u=0;for(let f of c.trim().split(/\s+/)){let[p,d]=f.split(":"),_=(d?+d:1)*2;p!=="-"&&e[o+h].ev.push({p:a,t:u,d:_*.94,m:FM(p)+(a.up||0)+l,v:u%8===0?1:.86}),u+=_}if(u>t||u!==t&&c.trim()!=="-")throw new Error(`bar ${h+1} of ${i} (${a.i}) is ${u/2} eighths long`)}):a.pat?r.forEach((c,h)=>{for(let u=0;u<a.pat.length;u++){if(a.pat[u]===".")continue;let f=u+1;for(;f<a.pat.length&&a.pat[f]===".";)f++;let p=+a.pat[u],d=12*(a.oct+1)+c.root-(c.root>7?12:0)+c.iv[p%3]+12*Math.floor(p/3);e[o+h].ev.push({p:a,t:u,d:Math.max(1.8,f-u),m:d+l,v:u===0?1:u%4===0?.88:.72})}}):a.pad?r.forEach((c,h)=>{if(h&&r[h-1].root===c.root&&r[h-1].iv[1]===c.iv[1]&&h%2)return;let u=r[h+1]&&r[h+1].root===c.root&&r[h+1].iv[1]===c.iv[1]&&h%2===0?2:1;c.iv.forEach((f,p)=>{let d=12*a.oct+c.root+f;for(;d<12*a.oct+7;)d+=12;for(;d>12*a.oct+18;)d-=12;e[o+h].ev.push({p:a,t:0,d:t*u,m:d+l,v:p?.85:1,sp:(p-1)*.5})})}):r.forEach((c,h)=>{let u=a.hits[h%a.hits.length];for(let f=0;f<u.length;f++)nx[u[f]]&&e[o+h].ev.push({p:a,t:f,d:0,m:0,v:nx[u[f]]})})})}return{bars:e,spb:t,bpm:n.bpm,key:(n.key+(n.shift||0))%12}}var Yo=(n,t,e)=>Math.min(e,Math.max(t,n)),Ii=()=>performance.now(),ZM=2**(1/12),tr=new Map,ai=[],Pu=new Set,Mi=null;function ws(n,t){if(!(tr.has(n)||Mi&&Mi.key===n)){if(Pu.has(n)){if(!t)return;ai.splice(ai.indexOf(n),1)}Pu.add(n),t?ai.unshift(n):ai.push(n),ad()}}function ux(n){tr.set(n.key,q0(n.samples(),n.sr)),Pu.delete(n.key),Mi===n&&(Mi=null)}function Tu(n,t){let e=tr.get(n);if(e||!t)return e||ws(n,!0),e;let i=Mi&&Mi.key===n?Mi:null;if(!i){i=new gl(n);let s=ai.indexOf(n);s>=0&&ai.splice(s,1)}return i.run(1/0),ux(i),tr.get(n)}function JM(n){let t=Ii()+n;for(;Ii()<t;){if(!Mi){if(!ai.length)return!1;Mi=new gl(ai.shift())}Mi.run(t)&&ux(Mi)}return!0}var Il=null,$o=new Set;function ad(){for(;Il&&$o.size<6&&ai.length;){let n=ai.shift();$o.add(n),Il.postMessage(n)}}function jM(n){let t=!1,e=()=>{if(!t){t=!0,Il=null;for(let i of $o)tr.has(i)||ai.unshift(i);$o.clear(),n()}};try{let i=URL.createObjectURL(new Blob([Zg],{type:"text/javascript"})),s=new Worker(i),r=setTimeout(e,4e3);s.onerror=o=>{o.preventDefault?.(),clearTimeout(r),Il&&(t=!1),e()},s.onmessage=o=>{if(o.data[0]==="ready"){if(t){s.terminate();return}t=!0,clearTimeout(r),URL.revokeObjectURL(i),Il=s,ad();return}let[a,l,c]=o.data;$o.delete(a),Pu.delete(a),tr.has(a)||tr.set(a,q0(l,c)),ad()}}catch{e()}}var ox={},fx=n=>ox[n]||(ox[n]=rx(Eu[n]));function Dl(n){let t=new Set;return fx(n).bars.forEach(e=>e.ev.forEach(i=>t.add(`i:${i.p.i}:${X0(i.p.i,i.m)}`))),t}var dx=n=>Vo[n][2]||1,QM={swingSword:[.42,60,.09,.08],swingHammer:[.5,80,.08,.1],swingDagger:[.32,50,.12,.05],swingSpear:[.4,60,.09,.08],bow:[.6,60,.07,.08],bowEnemy:[.24,110,.1,.1],castFire:[.4,70,.08,.12],dragonFire:[.34,90,.1,.12],hitFlesh:[.5,45,.12,.03],hitSlime:[.44,45,.14,.04],hitBone:[.46,45,.12,.06],hitStone:[.58,45,.1,.08],hitBat:[.38,45,.12,.05],crit:[.62,90,.08,.14],dieSlime:[.5,50,.12,.08],dieGoblin:[.42,60,.1,.12],dieBat:[.36,60,.12,.12],dieBone:[.38,60,.1,.1],dieBrute:[.6,90,.06,.15],roarOgre:[.85,400,.02,.3],roarGolem:[.95,400,.02,.35],bossDie:[1,400,0,.35],grunt:[.55,200,.06,.2],boom:[.55,70,.1,.16],bigBoom:[.95,150,.04,.3],slam:[.68,80,.07,.16],spikes:[.6,90,.08,.2],rock:[.3,80,.12,.1],zap:[.55,80,.1,.25],frost:[.16,240,.12,.35],block:[.65,120,.02,.25],shieldUp:[.26,200,0,.35],hurt:[.95,120,.06,.08],heartbeat:[.6,300,0,0],dash:[.42,80,.07,.08],stepGrass:[.13,90,.14,0],stepStone:[.15,90,.12,.06],bossStep:[.55,180,.08,.15],portal:[.26,130,.14,.25],portalBig:[.7,300,0,.35],warn:[.3,160,0,.12],heal:[.42,80,.02,.3],equip:[.5,80,.03,.2],tap:[.3,30,.04,.03],open:[.3,80,.05,.1],firework:[.45,60,.15,.35],bird:[.07,0,.12,.5],owl:[.12,0,.04,.7]},KM={bass:.52,doum:.62,taiko:.5,lute:2.7,tek:3,shaker:3,tamb:4.5,snare:4,strings:2.3,spic:1.7,choir:2,fiddle:1.5,crash:3,harp:1.5,bell:1.3,marimba:1.2,brass:1.5,flute:.95},nd={day:[.045,0,5],golden:[.05,0,7],sunset:[.06,.012,11],dusk:[.06,.05,0,26],night:[.06,.065,0,18],blood:[.17,0,0,0],dawn:[.045,0,3]},tS=["tap","open","swingSword","bow","hitSlime","hitFlesh","dash","hurt","equip","dieSlime","crit","portal","stepGrass","stepStone","heal","dieGoblin","boom","slam","swingHammer","swingDagger","swingSpear","castFire","dragonFire","hitBat","dieBat","hitBone","dieBone","bowEnemy","zap","warn","roarOgre","bigBoom","bossStep"],Iu=class{constructor(t,e=!1){this.ctx=t,this.must=e;let i=c=>{let h=t.createGain();return h.gain.value=c,h};this.G=i,this.out=i(1);let s=t.createDynamicsCompressor();s.threshold.value=-16,s.knee.value=10,s.ratio.value=4,s.attack.value=.004,s.release.value=.16;let r=t.createWaveShaper(),o=2049,a=new Float32Array(o);for(let c=0;c<o;c++){let h=c/(o-1)*2-1,u=Math.abs(h);a[c]=Math.sign(h)*(u<.7?u:.7+.28*Math.tanh((u-.7)/.28))}r.curve=a,this.sfx=i(1.45),this.duck=i(1),this.music=i(.66),this.air=i(1),this.lid=t.createBiquadFilter(),this.lid.type="lowpass",this.lid.frequency.value=18e3,this.lid.Q.value=.4,this.rev=t.createConvolver(),this.rev.buffer=$g(t);let l=i(1.5);this.rev.connect(l),this.sfxRev=i(1),this.sfxRev.connect(this.rev),this.musRev=i(.66),this.musRev.connect(this.rev),this.music.connect(this.lid),this.lid.connect(this.duck),this.duck.connect(s),this.sfx.connect(s),this.air.connect(s),l.connect(s),s.connect(this.out),this.out.connect(r),r.connect(t.destination),this.born=Ii(),this.voices=0,this.last={},this.ear={x:0,z:0},this.on={sfx:!0,music:!0},this.cur=null,this.level=0,this.lidF=18e3,this.chordNow={root:2,iv:[0,4,7]}}pan(t){if(!this.ctx.createStereoPanner)return this.G(1);let e=this.ctx.createStereoPanner();return e.pan.value=Yo(t,-1,1),e}source(t,e,i=1,s=!1){let r=this.ctx.createBufferSource();return r.buffer=t,r.playbackRate.value=i,r.loop=s,r.start(e),r}play(t,{x:e,z:i,vol:s=1,rate:r=1,delay:o=0}={}){if(!this.on.sfx)return!1;let[a,l,c,h]=QM[t],u=Ii(),f=u-(this.last[t]??-1e9);if(f<l||this.voices>30)return!1;this.last[t]=u;let p=a*s*(l&&f<l*3?.72:1),d=0;if(e!==void 0){let S=e-this.ear.x,b=Math.hypot(S,i-this.ear.z);if(d=Yo(S/13,-.85,.85),p/=1+(Math.max(0,b-3)/10)**2,p<.012)return!1}let _=Tu(`s:${t}:${Math.floor(Math.random()*dx(t))}`,this.must||Vo[t][0]<.9||!ai.length)||Tu(`s:${t}:0`);if(!_)return!1;let m=this.ctx.currentTime+o,x=this.source(_,m,r*(1+(Math.random()*2-1)*c)),M=this.G(p);x.connect(M);let y=[x,M],v=M;if(d&&(v=this.pan(d),M.connect(v),y.push(v)),v.connect(this.sfx),h){let S=this.G(h);v.connect(S),S.connect(this.sfxRev),y.push(S)}return this.voices++,x.onended=()=>{this.voices--,y.forEach(S=>S.disconnect())},!0}note(t,e,i,s,r,o){let a=X0(t,e),l=Tu(`i:${t}:${a}`,this.must);if(!l)return;let c=this.source(l,i,a?ZM**(e-a):1),h=this.ctx.createGain();if(h.gain.setValueAtTime(r,i),s){let u=t==="strings"||t==="choir"?.35:t==="harp"||t==="bell"?.5:.09,f=i+Math.max(.05,s);h.gain.setValueAtTime(r,f),h.gain.setTargetAtTime(0,f,u/3),c.stop(f+u*1.6)}c.connect(h),h.connect(o),c.onended=()=>{c.disconnect(),h.disconnect()}}jingle(t){if(!this.on.sfx)return;let e=this.chordNow,i=this.ctx.currentTime+.02,s=60+e.root-(e.root>7?12:0),r=a=>s+e.iv[a%3]+12*Math.floor(a/3);if(!this.jg){this.jg=this.G(1),this.jg.connect(this.sfx);let a=this.G(.4);this.jg.connect(a),a.connect(this.sfxRev)}let o=(a,l,c,h,u=1)=>l.forEach((f,p)=>this.note(a,f,i+p*c,u,h*(.8+.2*p/l.length),this.jg));t==="skill"?(o("bell",[3,4,5,6].map(r),.065,.3),o("harp",[0,3].map(r),.13,.25)):t==="levelup"?(o("bell",[3,4,5,6,7,9].map(r),.055,.32),o("brass",[0,1,2].map(r),0,.09,.5)):t==="boon"?o("harp",[0,1,2,3,4,5].map(r),.05,.28,1.6):t==="pick"?(o("bell",[3,5,6].map(r),.05,.26),o("harp",[0,2,3].map(r),.02,.24,1.6)):t==="clear"?(o("harp",[0,1,2,3,4,5,6,7].map(r),.06,.32,1.8),o("brass",[0,2,3].map(r),0,.13,.9),this.note("crash",0,i,0,.12,this.jg)):t==="wave"?([0,.16,.32,.4].forEach((a,l)=>this.note(l>1?"taiko":"tom",0,i+a,0,.34+l*.05,this.jg)),[[-5,0],[0,.16],[2,.32],[e.iv[1],.48,1.1]].forEach(([a,l,c])=>{this.note("brass",s+a,i+l,c||.15,.2,this.jg),this.note("brass",s+a-12,i+l,c||.15,.14,this.jg)})):t==="boss"?([0,.42,.84,1.05,1.26].forEach((a,l)=>this.note("taiko",0,i+a,0,.5+l*.06,this.jg)),[38,45,50,51].forEach(a=>this.note("brass",a,i,1.6,.16,this.jg)),this.note("riser",0,i,0,.16,this.jg)):t==="win"?([[57,0,1],[62,1,1],[64,2,1],[66,3,3],[64,6,1],[66,7,1],[69,8,5]].forEach(([c,h,u])=>{this.note("brass",c,i+h*.21,u*.21*.95,.24,this.jg),this.note("brass",c-12,i+h*.21,u*.21*.95,.15,this.jg),this.note("bell",c+12,i+h*.21,1.2,.14,this.jg)}),[[50,3],[54,3],[57,3],[50,8],[57,8],[62,8],[66,8]].forEach(([c,h])=>this.note("brass",c,i+h*.21,(h===8?6:4)*.21,.11,this.jg)),[0,1,2,3,8].forEach(c=>this.note("taiko",0,i+c*.21,0,c>2?.55:.36,this.jg)),[3,8].forEach(c=>this.note("crash",0,i+c*.21,0,.2,this.jg)),[62,66,69,74,78,81,86].forEach((c,h)=>this.note("harp",c,i+8*.21+h*.07,2,.26,this.jg))):t==="lose"&&([[69,0],[65,.42],[62,.84],[61,1.3,1.6]].forEach(([a,l,c])=>{this.note("fiddle",a,i+l,c||.4,.22,this.jg),this.note("strings",a-12,i+l,c||.4,.14,this.jg)}),[38,45,53].forEach(a=>this.note("strings",a+12,i+1.3,1.8,.12,this.jg)),this.note("taiko",0,i+1.3,0,.5,this.jg))}song(t,{fade:e=1.2,wait:i=0}={}){if(this.cur&&this.cur.name===t)return;let s=this.ctx.currentTime,r=this.cur;if(r&&(r.bus.gain.cancelScheduledValues(s),r.bus.gain.setTargetAtTime(0,s,e/3),r.rev.gain.setTargetAtTime(0,s,e/3),this.dead=(this.dead||[]).concat([[r,s+e*2+4]])),this.cur=null,!t)return;let o=fx(t),a=this.G(1),l=this.G(1),c={},h={};a.connect(this.music),l.connect(this.musRev);for(let u of["base","lead","perc","high"])c[u]=this.G(0),c[u].connect(a),h[u]=this.G(0),h[u].connect(l);this.cur={name:t,s:o,bus:a,rev:l,layers:c,sends:h,strips:new Map,bar:0,at:s+.12+i,up:0,next:[],born:s+i},this.mixLayers(.01),[...Dl(t)].reverse().forEach(u=>ws(u,!0))}strip(t,e){let i=t.strips.get(e);if(i)return i;i=this.G(e.vol*(KM[e.i]||1));let s=this.pan(e.pan||0),r=this.G(e.rev??.22);return i.connect(s),s.connect(t.layers[e.layer]),s.connect(r),r.connect(t.sends[e.layer]),t.strips.set(e,i),i}mixLayers(t=.6){let e=this.cur;if(!e)return;let i=this.ctx.currentTime,s=this.level,r=(a,l)=>{e.layers[a].gain.setTargetAtTime(l,i,t),e.sends[a].gain.setTargetAtTime(l,i,t)},o=e.name==="title"||e.name==="dawn"||e.name==="defeat";r("base",1),r("lead",o?1:.72+.28*s),r("perc",o?1:Yo((s-.08)/.3,0,1)),r("high",o?1:Yo((s-.35)/.35,0,1))}intensity(t){t=Yo(t,0,1),(Math.abs(t-this.level)>.06||t===0&&this.level)&&(this.level=t,this.mixLayers())}enrage(){this.cur&&(this.cur.up=1)}cover(t){let e=t?620:18e3;if(e===this.lidF)return;this.lidF=e;let i=this.ctx.currentTime;this.lid.frequency.cancelScheduledValues(i),this.lid.frequency.setTargetAtTime(e,i,t?.12:.25)}dip(t,e){let i=this.duck.gain,s=this.ctx.currentTime;i.cancelScheduledValues(s),i.setTargetAtTime(t,s,.03),i.setTargetAtTime(1,s+e,.35)}schedule(t=1){let e=this.ctx.currentTime,i=this.cur;if(this.dead&&(this.dead=this.dead.filter(([s,r])=>e<r?!0:(s.bus.disconnect(),s.rev.disconnect(),!1))),!!i){if(!i.bar&&!i.held){if(!this.must&&e<i.born+4&&[...Dl(i.name)].some(s=>!tr.has(s))){i.at=Math.max(i.at,e+.3);return}i.held=!0}for(i.at<e-.05&&(i.at=e+.08);i.at<e+t;){let s=i.s.bars[i.bar%i.s.bars.length],r=15/(i.s.bpm*(i.up?1.07:1));if(this.on.music)for(let o of s.ev){let a=o.p,l=a.hits||a.notes?(Math.random()-.5)*.009:(Math.random()-.5)*.005;this.note(a.i,o.m?o.m+i.up:0,Math.max(e,i.at+o.t*r+l),o.d*r,o.v*(.92+Math.random()*.16),this.strip(i,a))}i.next.push([i.at,s.chord]),i.at+=i.s.spb*r,i.bar++}for(;i.next.length&&i.next[0][0]<=e+.05;){let s=i.next.shift()[1],r=(Eu[i.name].shift||0)+i.up;this.chordNow={root:(s.root+r)%12,iv:s.iv}}}}ambience(t){this.mood=t;let e=nd[t]||nd.day;this.tune("wind",e[0]),this.tune("crickets",e[1]),this.nextBird=this.ctx.currentTime+1,this.nextOwl=this.ctx.currentTime+6}tune(t,e,i=1.5){this.loops||(this.loops={});let s=this.loops[t];if(!s){if(e<.002)return;let r=Tu(`l:${t}`,this.must);if(!r)return;let o=this.G(0);this.source(r,this.ctx.currentTime,1,!0).connect(o),o.connect(this.air),s=this.loops[t]={g:o,v:0}}Math.abs(s.v-e)>.002&&(s.v=e,s.g.gain.setTargetAtTime(e,this.ctx.currentTime,i))}life(){if(!this.mood)return;let t=nd[this.mood],e=this.ctx.currentTime;this.tune("wind",t[0]),this.tune("crickets",t[1]),this.tune("water",.17/(1+(Math.hypot(this.ear.x,this.ear.z)/5)**2),.3),t[2]&&e>this.nextBird&&(this.nextBird=e+t[2]*(.4+Math.random()*1.3),this.play("bird",{x:this.ear.x+(Math.random()-.5)*22,z:this.ear.z+5})),t[3]&&e>this.nextOwl&&(this.nextOwl=e+t[3]*(.6+Math.random()),this.play("owl",{x:this.ear.x+(Math.random()-.5)*20,z:this.ear.z+5}))}},ax=n=>{try{return localStorage.getItem(n)}catch{return null}},bi={music:ax("lanternfall.music")!=="off",sfx:ax("lanternfall.sfx")!=="off"},Ct=null,Gr=()=>!1,id="title",Au="golden",eS=0,lx=()=>Ct&&!Gr()&&(Ct.ctx.state==="running"||Ii()-Ct.born<1500),sd=0,qo=!1,rd=-1,Ru=0,Cu="",cx="",nS=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1,kr=null;function hx(){try{let n=bi.sfx||bi.music?"playback":"ambient";navigator.audioSession&&navigator.audioSession.type!==n&&(navigator.audioSession.type=n)}catch{}}function od(n){if(nS){n=n&&(bi.sfx||bi.music);try{if(!kr){if(!n)return;let t=4e3,e=new DataView(new ArrayBuffer(44+t)),i=(s,r)=>{for(let o=0;o<r.length;o++)e.setUint8(s+o,r.charCodeAt(o))};i(0,"RIFF"),e.setUint32(4,36+t,!0),i(8,"WAVEfmt "),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,8e3,!0),e.setUint32(28,8e3,!0),e.setUint16(32,1,!0),e.setUint16(34,8,!0),i(36,"data"),e.setUint32(40,t,!0);for(let s=0;s<t;s++)e.setUint8(44+s,128);kr=new Audio(URL.createObjectURL(new Blob([e],{type:"audio/wav"}))),kr.loop=!0,kr.setAttribute("playsinline","")}n&&kr.paused?kr.play().catch(()=>{}):n||kr.pause()}catch{}}}var Qt={opt:bi,SFX:Vo,SONGS:Eu,get mixer(){return Ct},get ready(){return!!Ct&&Ct.ctx.state==="running"},get pendingSounds(){return ai.length+$o.size+(Mi?1:0)},init(n){if(Gr=n,typeof AudioBuffer!="function"||!(window.AudioContext||window.webkitAudioContext))return;Dl("title").forEach(i=>ws(i)),tS.forEach(i=>ws(`s:${i}:0`)),["wind","water"].forEach(i=>ws(`l:${i}`)),Dl("day").forEach(i=>ws(i));for(let i in Vo)for(let s=0;s<dx(i);s++)ws(`s:${i}:${s}`);["dusk","boss","last","night"].forEach(i=>Dl(i).forEach(s=>ws(s))),ws("l:crickets");let t=Ii(),e=()=>{let i=Ii(),s=Yo((i-t)*.2,4,120);t=i;try{document.hidden||JM(s)}catch(r){console.error(r);return}t=Ii(),setTimeout(e,ai.length||Mi?12:400)};jM(e);for(let i of["touchend","click","keydown"])window.addEventListener(i,()=>Qt.unlock(),{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{od(!document.hidden&&!!Ct),Ct&&(document.hidden?Ct.ctx.suspend():Ct.ctx.resume()).catch(()=>{})}),setInterval(()=>{if(Ct&&Ct.ctx.state==="running"&&!document.hidden){let s=Ct.ctx.currentTime,r=Ii();s!==rd?(rd=s,Ru=r,qo=!1,Cu=""):r-Ru>1500&&(qo=!0)}else Ru=Ii();let i=Ct&&Ii()-Ct.born<1500?"":Qt.blocked();i!==cx&&(cx=i,Qt.onState(i))},400),setInterval(()=>{!Ct||Ct.ctx.state!=="running"||Gr()||(Ct.schedule(),++eS%5===0&&Ct.life())},60)},unlock(){hx(),od(!0);let n=Ii();if(Ct){if(Ct.ctx.state==="running"&&!qo||document.hidden)return;if(n-Ct.born<1200||sd>=6){Ct.ctx.resume().catch(()=>{});return}try{Ct.ctx.close().catch(()=>{})}catch{}Ct=null}try{Ct=new Iu(new(window.AudioContext||window.webkitAudioContext))}catch(e){Ct=null,Cu=String(e.message||e),Qt.onState(Qt.blocked());return}sd++,qo=!1,rd=-1,Ru=n;let t=Ct.ctx.createBufferSource();t.buffer=Ct.ctx.createBuffer(1,64,Ct.ctx.sampleRate),t.connect(Ct.ctx.destination),t.start(0),Ct.ctx.resume().catch(e=>{Cu=String(e.message||e)}),Qt.apply(),Ct.song(id),Ct.ambience(Au)},onState(){},blocked(){return sd&&(!Ct||Ct.ctx.state!=="running"||qo)&&!document.hidden?Cu||(Ct?qo?"stuck":Ct.ctx.state:"none"):""},apply(){if(!Ct)return;let n=Ct.ctx.currentTime;Ct.on.sfx=bi.sfx,Ct.on.music=bi.music,Ct.sfx.gain.setTargetAtTime(bi.sfx?1.45:0,n,.02),Ct.sfxRev.gain.setTargetAtTime(bi.sfx?1:0,n,.02),Ct.air.gain.setTargetAtTime(bi.sfx?1:0,n,.02),Ct.music.gain.setTargetAtTime(bi.music?.66:0,n,.05),Ct.musRev.gain.setTargetAtTime(bi.music?.66:0,n,.05)},set(n,t){bi[n]=t;try{localStorage.setItem("lanternfall."+n,t?"on":"off")}catch{}Qt.apply(),hx(),od(!0)},play(n,t){return lx()?Ct.play(n,t):!1},jingle(n){lx()&&Ct.jingle(n)},song(n,t){id=n,Ct&&!Gr()&&Ct.song(n,t)},mood(n){Au=n,Ct&&!Gr()&&Ct.ambience(n)},intensity(n){Ct&&Ct.intensity(n)},enrage(){Ct&&!Gr()&&Ct.enrage()},cover(n){Ct&&Ct.cover(n)},dip(n,t){Ct&&!Gr()&&Ct.dip(n,t)},ear(n,t){Ct&&(Ct.ear.x=n,Ct.ear.z=t)},sync(){Ct&&(Ct.song(id),Ct.mood!==Au&&Ct.ambience(Au))},async bounce(n,t,e=44100){let i=new OfflineAudioContext(2,Math.floor(n*e),e),s=new Iu(i,!0);return t(s),s.schedule(n),i.startRendering()}};var Es=Math.PI*2,Se=(n=0,t=1)=>n+Math.random()*(t-n),iS=(n,t)=>Math.floor(Se(n,t+1)),Qo=n=>n[Math.floor(Math.random()*n.length)],Hu=(n,t,e)=>n<t?t:n>e?e:n,_e=(n,t,e)=>n+(t-n)*e,hi=(n,t)=>Math.atan2(n,t),Sx=n=>((n+Math.PI)%Es+Es)%Es-Math.PI,sS=(n,t)=>Math.abs(Sx(n-t)),Bl=(n,t,e)=>n+Sx(t-n)*e,Ol=n=>1-(1-n)*(1-n),Ou=n=>{for(let t=n.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[n[t],n[e]]=[n[e],n[t]]}return n},Gt=n=>document.getElementById(n),Ts=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),rS=new U(0,17.5,13.5),Si=new U(0,0,8),oS=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);gg();queueMicrotask(()=>wS());var Vt=(n,t,e,i)=>Qt.play(n,t===void 0?i:{x:t,z:e,...i}),aS={slime:"Slime",goblin:"Flesh",bat:"Bat",archer:"Bone",brute:"Flesh",ogre:"Flesh",golem:"Stone"},lS=n=>ci[n-1]?.boss==="golem"?"last":ci[n-1]?.boss?"boss":n>=8?"night":n>=6?"dusk":"day",cS=(n,t)=>Math.hypot(n,t)<6.9,Kn={sword:{name:"Greatsword",desc:"Wide cleaving arcs with heavy knockback.",cd:.72,dmg:24,range:3.3,arc:2.5,aim:5.2,kb:7,anim:.3},bow:{name:"Hunter Bow",desc:"Long-range arrows that pierce.",cd:.5,dmg:15,aim:17,kb:2.5,speed:30,anim:.25},hammer:{name:"War Hammer",desc:"Slow ground slams that stun everything nearby.",cd:1.15,dmg:40,range:3.4,aim:4.8,kb:10,anim:.42},daggers:{name:"Twin Daggers",desc:"Lightning-fast stabs with high critical chance.",cd:.21,dmg:8,range:2.5,arc:1.5,aim:3.6,kb:1.2,crit:.25,anim:.16},staff:{name:"Ember Staff",desc:"Fire bolts that explode on impact.",cd:.85,dmg:20,aoe:2.3,aim:15,kb:4,speed:17,anim:.3},spear:{name:"Storm Spear",desc:"Long thrusts that pierce a whole line.",cd:.5,dmg:27,range:5.4,width:1.1,aim:5.6,kb:5,anim:.24}},hS=Object.keys(Kn),Bu=8,md=5,Di={multi:{name:"Multi-Slash",color:"#ffd166",desc:n=>`Every attack strikes ${n} extra time${n>1?"s":""}.`},dragon:{name:"Dragon Pet",color:"#c86bff",desc:n=>`A baby dragon spits ${n>=5?3:n>=3?2:1} fireball${n>=3?"s":""} every ${(1.8-.2*n).toFixed(1)}s.`},orbs:{name:"Fire Orbs",color:"#ff7a33",desc:n=>`${n+1} fireballs circle you, burning whatever they touch.`},lightning:{name:"Thunder Call",color:"#7fd3ff",desc:n=>`Every ${(3.4-.4*n).toFixed(1)}s lightning strikes ${n} enem${n>1?"ies":"y"}.`},frost:{name:"Frost Aura",color:"#a8ecff",desc:n=>`Enemies within ${(2.4+.45*n).toFixed(1)}m are slowed ${30+5*n}% and take ${8*n} damage/s.`},swift:{name:"Swiftness",color:"#7ce0a3",desc:n=>`+${8*n}% move speed and +${10*n}% attack speed.`},might:{name:"Might",color:"#ff5d5d",desc:n=>`+${15*n}% damage on everything.`},vital:{name:"Vitality",color:"#ff8fb1",desc:n=>`+${20*n} max health.`},vamp:{name:"Bloodthirst",color:"#d6334a",desc:n=>`Heal ${n} health on every kill.`},magnet:{name:"Magnet",color:"#9aa7ff",desc:n=>`Collect drops from ${(2+1.5*n).toFixed(1)}m away.`},shield:{name:"Guardian Ward",color:"#5ee0e0",desc:n=>`A barrier blocks one hit, recharging every ${(12-1.5*n).toFixed(1)}s.`}},bd=Object.keys(Di),uS={multi:'<path d="M4 20L14 4M9 21L19 7M3 12L9 3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',dragon:'<path d="M2 15c5 0 8-3 9-9 1 4 3 6 6 6l5-3-1 5-4 3c-4 3-10 3-15-2z" fill="currentColor"/><circle cx="17" cy="11" r="1" fill="#000"/>',orbs:'<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 3"/><circle cx="12" cy="4" r="2.4" fill="currentColor"/><circle cx="19" cy="16" r="2.4" fill="currentColor"/><circle cx="5" cy="16" r="2.4" fill="currentColor"/>',lightning:'<path d="M13 2L4 14h6l-2 8 10-13h-6z" fill="currentColor"/>',frost:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',swift:'<path d="M4 5l7 7-7 7M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',might:'<path d="M12 3l3 6 6 1-4.5 4 1 6.5L12 17l-5.5 3.5 1-6.5L3 10l6-1z" fill="currentColor"/>',vital:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="currentColor"/>',vamp:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" fill="currentColor"/>',magnet:'<path d="M5 3h4v9a3 3 0 0 0 6 0V3h4v9a7 7 0 0 1-14 0z" fill="currentColor"/>',shield:'<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="currentColor"/>',temper:'<path d="M3 9h13l3-3 2 2-3 3v2H3zM8 13h6v3h3v4H5v-4h3z" fill="currentColor"/>',feast:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="currentColor"/><path d="M12 8v7M8.5 11.5h7" stroke="#000" stroke-width="2"/>',sword:'<path d="M20 2h2v2L9 17l-2-2zM5 13l6 6-1.5 1.5-1.5-1.5-3 3-2-2 3-3-1.5-1.5z" fill="currentColor"/>',bow:'<path d="M5 3c9 2 14 7 16 16" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M5 3l16 16M3 21l12-12M12 8l3 1 1 3" fill="none" stroke="currentColor" stroke-width="1.5"/>',hammer:'<path d="M10 3h9v7h-9zM13 10h3v11h-3z" fill="currentColor"/>',daggers:'<path d="M4 3l9 9-2 2-9-9zM20 3l-9 9 2 2 9-9z" fill="currentColor"/><path d="M8 15l-4 4M16 15l4 4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',staff:'<path d="M6 21L16 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="18" cy="6" r="4" fill="currentColor"/>',spear:'<path d="M3 21L16 8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M21 3l-2 8-6-6z" fill="currentColor"/>'},Xr=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${uS[n]||""}</svg>`,Vr={slime:{name:"Slime",hp:20,spd:3,dmg:7,r:.5,h:1.1,mass:.8},goblin:{name:"Goblin",hp:32,spd:3.7,dmg:9,r:.5,h:1.7,mass:1},bat:{name:"Bat",hp:14,spd:5,dmg:6,r:.42,h:1.8,mass:.6},archer:{name:"Skeleton Archer",hp:28,spd:2.9,dmg:8,r:.5,h:1.9,mass:1},brute:{name:"Orc Brute",hp:140,spd:2.35,dmg:17,r:.95,h:2.9,mass:3},ogre:{name:"The Ogre Chieftain",hp:1800,spd:2.7,dmg:22,r:1.7,h:4.6,mass:18,boss:!0},golem:{name:"The Golem King",hp:5400,spd:2.15,dmg:26,r:2.3,h:6.2,mass:40,boss:!0}},ci=[{mix:{slime:10},sub:"Slimes ooze out of the woods"},{mix:{slime:8,goblin:8},sub:"Goblins smell your lantern"},{mix:{slime:6,goblin:10,bat:6},sub:"Bats darken the sky"},{mix:{goblin:12,bat:8,archer:5},sub:"Skeleton archers take aim"},{mix:{slime:10,goblin:10,archer:6},boss:"ogre",sub:"The Ogre Chieftain approaches"},{mix:{goblin:14,bat:10,archer:6,brute:3},sub:"Orc brutes join the raid"},{mix:{goblin:14,bat:12,archer:8,brute:5},sub:"The horde grows bolder"},{mix:{slime:14,goblin:14,archer:10,brute:7},sub:"No end in sight"},{mix:{goblin:18,bat:14,archer:10,brute:10},sub:"The ground trembles"},{mix:{goblin:14,bat:10,archer:8,brute:6},boss:"golem",sub:"The Golem King awakens"}],D={run:0,phase:"title",paused:!1,wave:0,time:0,kills:0,dmgDealt:0,god:!1,bot:!1,get sim(){return on.sim},set sim(n){on.sim=n},hitStop:0,shake:0,phaseT:0,queue:[],spawnT:0,bossSpawned:!1,boss:null,waveWeaponDrop:!1,boonChoices:[],startWeapon:"sword",checkpoint:null,best:null,titleT:0,errors:0},A={x:0,z:8,vx:0,vz:0,face:0,hp:100,maxHp:100,inv:0,dashT:0,dashCd:0,dx:0,dz:0,atkT:0,animT:9,animDur:.3,animDir:0,animAlt:!1,weapon:{type:"sword",lvl:1},skills:{},shieldT:0,shieldReady:!1,walkPh:0,moveAmt:0,orbA:0,lightT:2,frostT:0,dragonT:1},Qe=[],As=[],Zi=[],Rs=[],nr=[],Li=[],ir=[],Be=n=>A.skills[n]||0,Ll=()=>1+.15*Be("might"),li=(n,t)=>nr.push({t:n,fn:t}),Qn=Ug();function Yr(){Qn.wpn.forEach(e=>e.parent&&e.parent.remove(e)),Qn.wpn=[];let{type:n,lvl:t}=A.weapon;if(n==="bow"){let e=Ho("bow",t);Qn.handL.add(e),Qn.wpn.push(e)}else if(n==="daggers"){let e=Ho("daggers",t),i=Ho("daggers",t);Qn.handR.add(e),Qn.handL.add(i),Qn.wpn.push(e,i)}else{let e=Ho(n,t);Qn.handR.add(e),Qn.wpn.push(e)}}var Wr=[];function Md(){let n=Be("orbs")?Be("orbs")+1:0;for(;Wr.length<n;){let t=Gg();t.position.set(A.x,1,A.z),Qn.orbs.add(t),Wr.push(t)}for(;Wr.length>n;){let t=Wr.pop();Qn.orbs.remove(t),Xi(t)}}Qn.orbs=new ye;Ot.add(Qn.orbs);var Zo=Wn(Ce.FROST,7324912,.5);Zo.visible=!1;Ot.add(Zo);var Hr=Wn(Ce.WARD,6282472,.6);Hr.visible=!1;Ot.add(Hr);var pe=Bg(),fS=(n,t,e)=>{n.wl.rotation.z=-t,n.wr.rotation.z=t,n.wl.userData.o.rotation.z=-e,n.wr.userData.o.rotation.z=e},wx=Gt("labels"),zl=[];for(let n=0;n<60;n++){let t=document.createElement("div");t.className="num",t.style.display="none",wx.appendChild(t),zl.push({el:t,life:0,x:0,y:0,z:0})}var ld=0;function Sd(n,t,e,i,s,r,o=null){if(D.sim)return;if(o&&o.num&&o.num.owner===o&&o.num.life>.3){let l=o.num;l.sum+=i,l.el.textContent=l.sum,s&&(l.el.className="num crit"),l.life=.6,l.x=n,l.z=e,l.y=Math.min(l.y,t+.7);return}let a=zl[ld];ld=(ld+1)%zl.length,a.el.textContent=i,a.el.className="num"+(s?" crit":"")+(r?" "+r:""),a.el.style.display="block",a.life=.75,a.x=n,a.y=t,a.z=e,a.sum=i,a.owner=o,o&&(o.num=a)}var Du=new U;function px(n,t,e){return Du.set(n,t,e).project(rn),[(Du.x+1)/2*window.innerWidth,(1-Du.y)/2*window.innerHeight,Du.z<1]}function dS(n){for(let t of zl){if(t.life<=0)continue;if(t.life-=n,t.y+=n*1.6,t.life<=0){t.el.style.display="none";continue}let[e,i,s]=px(t.x,t.y,t.z);t.el.style.transform=`translate(${e|0}px,${i|0}px) translate(-50%,-50%) scale(${.8+Math.min(1,(.75-t.life)*8)*.3})`,t.el.style.opacity=s?Math.min(1,t.life*3):0}for(let t of Rs){if(!t.label)continue;let[e,i,s]=px(t.x,2.3,t.z);t.label.style.transform=`translate(${e|0}px,${i|0}px) translate(-50%,-100%)`,t.label.style.opacity=s?1:0}}function cd(n,t,e,i,s,r=16726832){Vt("warn",n,t,{rate:1/i});let o=Tg(n,t,e,r);Ot.add(o),ir.push({g:o,t:0,dur:i,onDone:s})}function pS(n,t,e,i,s,r,o=16726832){let a=Ag(n,t,e,i,s,o);Ot.add(a),ir.push({g:a,t:0,dur:r,onDone:null})}function Ex(n,t,e,i={}){let s=Vr[n],r=Math.max(1,D.wave),o={type:n,def:s,g:new ye,mat:Ng(),parts:{},pose:{},x:t,z:e,kx:0,kz:0,ph:Math.random()*10,seed:Math.random()*100,flash:0,slow:0,stun:0,orbCd:0,frostCd:0,atkCd:Se(1,2.5),dying:0,boss:!!s.boss,elite:!!i.elite,mass:s.mass,face:hi(A.x-t,A.z-e),state:"chase",st:0,cd:2.5,enraged:!1,spawnT:.35},a=s.boss?1:1+.045*(r-1),l=s.hp*(s.boss?1:1+.27*(r-1)),c=s.dmg*(1+.1*(r-1));o.elite&&(a*=1.5,l*=4.2,c*=1.4,o.mass*=2.5),o.scale=a,o.hp=o.maxHp=Math.round(l),o.dmg=Math.round(c),o.r=s.r*a,o.h=s.h*a,o.spd=s.spd*(o.elite?.92:1)*Se(.92,1.08),Og[n](o,iS(0,5));let h=1+Se(-.1,.1);if(o.mat.userData.u.uTint.value.setRGB(h*Se(.94,1.06),h,h*Se(.92,1.06)),o.elite){o.mat.userData.u.uGlowC.value.setRGB(.62,.32,.04);let u=Wn(Ce.RUNE,16756781,.7);u.userData.u.uA.value.x=16,u.position.y=.08,u.scale.setScalar(s.r*1.9),o.g.add(u),o.eliteRing=u}return o.g.scale.setScalar(a*.01),o.g.position.set(t,0,e),o.g.rotation.y=o.face,Ot.add(o.g),o.boss&&(D.boss=o,o.cd=2.2),Qe.push(o),o}function wd(n){n.mat&&(Ot.remove(n.g),Xi(n.g),Fg(n.mat),n.mat=null)}function zu(n=11,t=18){for(let i=0;i<25;i++){let s=Math.random()*Es,r=Se(n,t),o=A.x+Math.sin(s)*r,a=A.z+Math.cos(s)*r,l=Math.hypot(o,a);if(l>yi-1.5&&(o*=(yi-1.5)/l,a*=(yi-1.5)/l),!(Math.hypot(o-A.x,a-A.z)<Math.min(8,n-.5))&&!Vn.some(c=>Math.hypot(o-c.x,a-c.z)<c.r+1.2))return[o,a]}let e=hi(-A.x,-A.z)+Se(-.6,.6);return[Math.sin(e)*(yi-3),Math.cos(e)*(yi-3)]}function Ed(n){Ot.remove(n.fx),Xi(n.fx)}function gd(n,t,e,i={}){let s=Vr[n].r*(i.elite?1.5:1)*1.4,r=Wn(Ce.PORTAL,i.elite?16756781:Vr[n].boss?16730714:10767615,1);r.position.set(t,.08,e),r.scale.setScalar(s*1.35),Ot.add(r),Vt(Vr[n].boss?"portalBig":"portal",t,e);let o=Vr[n].boss?1.4:.75;Li.push({type:n,x:t,z:e,opts:i,t:o,dur:o,fx:r,r:s})}function Tx(){let n=A.weapon,t=Kn[n.type];return{W:t,dmg:t.dmg*(1+.22*(n.lvl-1))*Ll(),cd:t.cd*(1-.04*(n.lvl-1))/(1+.1*Be("swift")),lvl:n.lvl}}function Gl(){return Qe.filter(n=>!n.dying)}function Ko(n,t,e,i){let s=null,r=e*e;for(let o of Qe){if(o.dying||i&&i.has(o))continue;let a=(o.x-n)**2+(o.z-t)**2-o.r*o.r;a<r&&(r=a,s=o)}return s}function sr(n,t,e,i,s,r={}){if(n.dying||n.hp<=0)return;let o=Math.random()<(r.crit??.08),a=Math.max(1,Math.round(t*(o?2:1)*Se(.9,1.1)));n.hp-=a,D.dmgDealt+=a,n.flash=.1;let l=Math.hypot(i,s)||1;if(n.kx+=i/l*e/n.mass,n.kz+=s/l*e/n.mass,r.stun&&(n.stun=Math.max(n.stun,r.stun*(n.boss?.12:1))),Sd(n.x,n.h+.2,n.z,a,o,r.col,n),o&&Vt("crit",n.x,n.z),r.col==="ice"?Vt("frost",n.x,n.z):Vt("hit"+aS[n.type],n.x,n.z,{rate:n.type==="brute"||n.boss?.75:1,vol:o?.7:1}),!D.sim&&r.crit!==0){let c=n.x-i/l*n.r*.6,h=n.z-s/l*n.r*.6;Xn(c,n.h*.5,h,r.pcol||[16777215,16771496],3,4,.1,.35,3),Ne("spark",c,n.h*.5,h,r.pcol||16769184,o?9:4,o?9:6,.1,.28,2.5,8),dl(c,n.h*.55,h,o?16761418:16773328,o?2.6:1.5,.12)}n.hp<=0&&IS(n)}function mx(n,t,e,i,s,r,o,a){let l=0;for(let c of Qe){if(c.dying)continue;let h=c.x-n,u=c.z-t,f=Math.hypot(h,u);f>i+c.r||f>.6+c.r&&sS(hi(h,u),e)>s/2+Math.atan2(c.r,f)||(sr(c,r,o,h||Math.sin(e),u||Math.cos(e),a),l++)}return l}function Ax(n,t,e,i,s,r){for(let o of Qe){if(o.dying)continue;let a=o.x-n,l=o.z-t;Math.hypot(a,l)<=e+o.r&&sr(o,i,s,a||.01,l,r)}}function mS(n){let{W:t,dmg:e,lvl:i}=Tx(),s=hi(n.x-A.x,n.z-A.z);A.animT=0,A.animDur=t.anim,A.animDir=s,A.face=s,A.animAlt=!A.animAlt;let r=Be("multi"),o=H0[xu(i)];switch(A.weapon.type){case"sword":{let a=[0,Math.PI,.8,-.8,Math.PI/2,-Math.PI/2],l=t.range*(1+.04*(i-1));for(let c=0;c<=r;c++){let h=s+a[c%a.length];li(c*.1,()=>{mx(A.x,A.z,h,l,t.arc,e*(c?.8:1),t.kb,{}),k0(A.x,A.z,h,l,t.arc+.5,c?16760909:o,1.05+c*.12,c%2?1:-1,c%2?.12:-.08,A),c&&Vt("swingSword",void 0,0,{rate:1.1+c*.05,vol:.75})})}Vt("swingSword");break}case"bow":{let a=1+r;for(let l=0;l<a;l++)gS(s+(l-(a-1)/2)*.13,e,1+Math.floor(i/3),o);Vt("bow");break}case"hammer":{li(.17,()=>{for(let a=0;a<=r;a++)li(a*.17,()=>{let l=1.5+a*1.6,c=A.x+Math.sin(s)*l,h=A.z+Math.cos(s)*l,u=t.range*(1+.05*(i-1))*(1+a*.12);Ax(c,h,u,e*(a?.75:1),t.kb,{stun:.7}),ko(c,h,u,a?16760909:i<3?16769712:o),Xn(c,.2,h,[13218954,10848860,9075292],14,7,.22,.6,5),D.shake=Math.max(D.shake,.28),Vt("slam",c,h),Qt.dip(.75,.05)})}),Vt("swingHammer");break}case"daggers":{let a=new Set([n]),l=c=>{mx(A.x,A.z,c,t.range,t.arc,e,t.kb,{crit:t.crit}),k0(A.x,A.z,c,t.range,t.arc+.35,o,1.1,A.animAlt?1:-1,A.animAlt?.4:-.4,A)};l(s);for(let c=1;c<=r;c++){let h=Ko(A.x,A.z,t.aim+1,a);h&&a.add(h);let u=h?hi(h.x-A.x,h.z-A.z):s+Se(-1,1);li(c*.06,()=>l(u))}Vt("swingDagger");break}case"staff":{let a=new Set;for(let l=0;l<=r;l++){let c=l===0?n:Ko(A.x,A.z,t.aim,a);c&&a.add(c);let h=c?hi(c.x-A.x,c.z-A.z):s+(l%2?1:-1)*.3*Math.ceil(l/2);li(l*.08,()=>xS(h,e,t.aoe*(1+.05*(i-1))))}Vt("castFire");break}case"spear":{let a=t.range*(1+.04*(i-1));for(let l=0;l<=r;l++){let c=s+(l?(l%2?1:-1)*.32*Math.ceil(l/2):0);li(l*.08,()=>{let h=Math.sin(c),u=Math.cos(c);for(let f of Qe){if(f.dying)continue;let p=f.x-A.x,d=f.z-A.z,_=p*h+d*u,m=Math.abs(p*u-d*h);_>-.3&&_<a+f.r&&m<t.width/2+f.r&&sr(f,e*(l?.8:1),t.kb,h,u,{})}Sg(A.x,A.z,c,a,l||i>=6?16760909:8376319),Ne("spark",A.x+h*a,1,A.z+u*a,10475775,7,4,.12,.3,1,2)})}Vt("swingSpear");break}}}function Hl(n,t,e,i,s,r,o){let a={kind:n,x:t,y:e,z:i,vx:Math.sin(s)*r,vz:Math.cos(s)*r,life:o.life??1,r:o.r??.35,dmg:o.dmg,pierce:o.pierce??0,aoe:o.aoe||0,hit:new Set,mesh:null,kb:o.kb??3,col:o.col},l=zg(n,o.col);l.position.set(t,e,i),l.rotation.y=s;let c={arrow:1.7,earrow:1.5,bolt:1.8,fire:1.3}[n];if(c){let h=Wn(Ce.STREAK,n==="earrow"?16726832:n==="arrow"?o.col===H0[0]?16768160:o.col:16742946,.85);h.scale.set(n==="arrow"||n==="earrow"?.26:.75,1,c),h.position.z=-c+.35,l.add(h)}return a.mesh=l,Ot.add(l),a}function gS(n,t,e,i){let s=Kn.bow;As.push(Hl("arrow",A.x+Math.sin(n)*.6,1.25,A.z+Math.cos(n)*.6,n,s.speed,{dmg:t,pierce:e,life:.75,r:.35,kb:s.kb,col:i}))}function xS(n,t,e){As.push(Hl("bolt",A.x+Math.sin(n)*.8,1.3,A.z+Math.cos(n)*.8,n,Kn.staff.speed,{dmg:t,aoe:e,life:1,r:.4,kb:Kn.staff.kb}))}function vS(n,t,e,i,s){Ax(n,t,e,i,s,{pcol:[16747069,16765286]}),wg(n,t,e),Xn(n,.6,t,[3813936,5917248,16756810],9,6,.18,.6,5),Vt("boom",n,t)}function kl(n,t){let e=n[t];e.mesh&&(Ot.remove(e.mesh),Xi(e.mesh)),n.splice(t,1)}function _S(n){for(let t=As.length-1;t>=0;t--){let e=As[t];e.x+=e.vx*n,e.z+=e.vz*n,e.life-=n,e.mesh&&(e.mesh.position.set(e.x,e.y,e.z),e.kind!=="arrow"&&(e.mesh.children[0].rotation.z+=n*12)),!D.sim&&(e.kind==="bolt"||e.kind==="fire")&&Math.random()<n*55&&(Ne("fire",e.x,e.y,e.z,16742946,1,.4,.42,.34,.5,-1),Math.random()<.4&&Ne("spark",e.x,e.y,e.z,16756800,1,1.2,.09,.5,.8,3));let i=e.life<=0||Math.hypot(e.x,e.z)>yi+4;if(!i&&Vn.some(s=>s.r>1.2&&Math.hypot(e.x-s.x,e.z-s.z)<s.r-.3)&&(i=!0),!i){for(let s of Qe)if(!(s.dying||e.hit.has(s))&&Math.hypot(s.x-e.x,s.z-e.z)<s.r+e.r){if(e.aoe){i=!0;break}if(e.hit.add(s),sr(s,e.dmg,e.kb,e.vx,e.vz,{}),e.hit.size>e.pierce){i=!0;break}}}i&&(e.aoe&&vS(e.x,e.z,e.aoe,e.dmg,e.kb),kl(As,t))}}function yS(n){for(let t=Zi.length-1;t>=0;t--){let e=Zi[t];e.x+=e.vx*n,e.z+=e.vz*n,e.life-=n,e.mesh&&(e.mesh.position.set(e.x,e.y,e.z),e.kind==="rock"&&(e.mesh.children[0].rotation.x+=n*6,!D.sim&&Math.random()<n*22&&Ne("smoke",e.x,e.y,e.z,9075312,1,.3,.6,.6,.3)));let i=e.life<=0||Math.hypot(e.x,e.z)>yi+4;!i&&Math.hypot(A.x-e.x,A.z-e.z)<e.r+.45&&(Vl(e.dmg,e.x,e.z),i=!0),i&&(e.kind==="rock"&&(Vt("rock",e.x,e.z),Xn(e.x,e.y,e.z,[8159894,5922934],8,4,.2,.5,3),Ne("smoke",e.x,e.y,e.z,10129544,3,1.2,.8,.6,.6)),kl(Zi,t))}}var $i=new Set,dn={active:!1,id:null,ox:0,oy:0,dx:0,dy:0};function Vl(n,t,e){if(A.inv>0||A.dashT>0||D.phase==="over"||D.phase==="won")return;if(A.shieldReady){A.shieldReady=!1,A.shieldT=12-1.5*Be("shield"),A.inv=.5,os(A.x,A.z,2.6,7336176,.45,1),Zs(A.x,1.5,A.z,7336176,60,.3),Xn(A.x,1.2,A.z,[7336176,16777215],14,5,.15,.4,3),Vt("block"),jo("Ward blocked a hit","shield");return}if(D.god){A.inv=.4;return}A.hp-=n,A.inv=.65;let i=A.x-t,s=A.z-e,r=Math.hypot(i,s)||1;A.vx+=i/r*9,A.vz+=s/r*9,D.shake=Math.max(D.shake,.35),Sd(A.x,2.3,A.z,n,!1,"hurt"),Xn(A.x,1.2,A.z,[16726832,12071466],10,5,.15,.5,3),Vt("hurt"),Qt.dip(.6,.12);let o=Gt("vignette");o.classList.remove("on"),o.offsetWidth,o.classList.add("on"),A.hp<=0&&(A.hp=0,HS())}function qr(n,t=!0){let e=A.hp;A.hp=Math.min(A.maxHp,A.hp+n),t&&A.hp>e&&Sd(A.x,2.4,A.z,"+"+Math.round(A.hp-e),!1,"heal")}function Rx(){let n=0,t=0;($i.has("KeyW")||$i.has("ArrowUp"))&&(t-=1),($i.has("KeyS")||$i.has("ArrowDown"))&&(t+=1),($i.has("KeyA")||$i.has("ArrowLeft"))&&(n-=1),($i.has("KeyD")||$i.has("ArrowRight"))&&(n+=1),dn.active&&(n+=dn.dx,t+=dn.dy),D.bot&&([n,t]=bS());let e=Math.hypot(n,t);return e>1?[n/e,t/e]:[n,t]}function bS(){let n=0,t=0;for(let a of Qe){if(a.dying)continue;let l=A.x-a.x,c=A.z-a.z,h=l*l+c*c+.1;h<64&&(n+=l/h,t+=c/h)}let e=Math.hypot(A.x,A.z);n+=-A.x/Math.max(e,1)*(e/yi)*.6,t+=-A.z/Math.max(e,1)*(e/yi)*.6;let i=Ko(A.x,A.z,60);if(i){let a=0;for(let f of Qe)!f.dying&&Math.hypot(f.x-A.x,f.z-A.z)<3.5&&a++;let l=i.x-A.x,c=i.z-A.z,h=Math.hypot(l,c)||1,u=Kn[A.weapon.type].aim*.7;if(a<4&&h>u){let f=xd(A.x,A.z,i.x,i.z,.5)?[l/h,c/h]:AS(i.x,i.z)||[l/h,c/h];n=n*.3+f[0],t=t*.3+f[1]}}let s=Rs.find(a=>a.kind!=="weapon"||Math.random()<.002);if(s){let a=s.x-A.x,l=s.z-A.z,c=Math.hypot(a,l)||1;n+=a/c*.25,t+=l/c*.25}let r=D.time;n+=Math.cos(r*.7)*.1,t+=Math.sin(r*.7)*.1;let o=Math.hypot(n,t)||1;return[n/o,t/o]}function Td(){if(A.dashCd>0||A.dashT>0||!Cs())return;let[n,t]=Rx();!n&&!t&&(n=Math.sin(A.face),t=Math.cos(A.face));let e=Math.hypot(n,t);A.dx=n/e,A.dz=t/e,A.dashT=.2,A.dashCd=1.1,Vt("dash"),Ne("smoke",A.x,.3,A.z,14207136,7,2.2,.9,.55,.6,0,.3),os(A.x,A.z,1.5,13625599,.3)}var Cs=()=>D.phase==="intro"||D.phase==="fight"||D.phase==="cleared";function Wl(n,t){for(let s of Vn){let r=n.x-s.x,o=n.z-s.z,a=Math.hypot(r,o),l=s.r+t;if(a<l){if(a<1e-4){n.x+=l;continue}n.x=s.x+r/a*l,n.z=s.z+o/a*l}}let e=Math.hypot(n.x,n.z),i=yi-t;e>i&&(n.x*=i/e,n.z*=i/e)}function MS(n){let[t,e]=Rx(),i=6.4*(1+.08*Be("swift"));if(A.dashT>0)A.dashT-=n,A.vx=A.dx*21,A.vz=A.dz*21,D.sim||(Ne("smoke",A.x,.3,A.z,14207136,1,.6,.8,.45,.5),Ne("spark",A.x,.5+Math.random(),A.z,16762976,1,.5,.16,.4,.2));else{let o=1-Math.exp(-14*n);A.vx=_e(A.vx,t*i,o),A.vz=_e(A.vz,e*i,o)}A.x+=A.vx*n,A.z+=A.vz*n,Wl(A,.45),A.moveAmt=Math.min(1,Math.hypot(A.vx,A.vz)/i),A.inv=Math.max(0,A.inv-n),A.dashCd=Math.max(0,A.dashCd-n),A.animT+=n,A.animT<A.animDur+.08?A.face=Bl(A.face,A.animDir,1-Math.exp(-30*n)):Math.hypot(t,e)>.1&&(A.face=Bl(A.face,hi(t,e),1-Math.exp(-14*n)));let{W:s,cd:r}=Tx();if(A.atkT-=n,A.atkT<=0&&D.phase!=="cleared"){let o=Ko(A.x,A.z,s.aim);o&&(mS(o),A.atkT=r)}Be("shield")&&!A.shieldReady&&(A.shieldT-=n,A.shieldT<=0&&(A.shieldReady=!0,Vt("shieldUp")))}function hd(n){let t=Qn,e=A.moveAmt,i=A.dashT>0,s=D.titleT,r=1-Math.exp(-22*n),o=1-Math.exp(-9*n);t.root.position.set(A.x,0,A.z),t.root.rotation.y=A.face;let a=A.walkPh;A.walkPh+=n*(4+9*e)*(e>.05||!i?1:.3);let l=Math.sin(A.walkPh),c=Math.cos(A.walkPh),h=Math.sin(s*2.1)*(1-e);e>.6&&!i&&!D.sim&&Math.floor(a/Math.PI)!==Math.floor(A.walkPh/Math.PI)&&(Vt(cS(A.x,A.z)?"stepStone":"stepGrass"),Ne("smoke",A.x,.12,A.z,13153418,2,.5,.42,.45,.35)),t.legL.rotation.x=_e(t.legL.rotation.x,i?.9:l*.85*e,r),t.legR.rotation.x=_e(t.legR.rotation.x,i?-.7:-l*.85*e,r),t.legL.userData.kn.rotation.x=_e(t.legL.userData.kn.rotation.x,i?.9:Math.max(0,-c)*1.15*e+.05,r),t.legR.userData.kn.rotation.x=_e(t.legR.userData.kn.rotation.x,i?.4:Math.max(0,c)*1.15*e+.05,r),t.body.position.y=Math.abs(c)*.09*e+h*.014-(i?.16:0);let u=i?.55:e*.13,f=-l*.1*e;t.body.rotation.z=_e(t.body.rotation.z,l*.035*e,r),t.cape.forEach((g,w)=>{let I=i?1.05-w*.28:.1+e*(.5-w*.12);g.rotation.x=_e(g.rotation.x,(w?I*.35:I)+Math.sin(s*(3+e*5)-w*.9)*(.035+e*.07),o)}),t.lan.rotation.x=_e(t.lan.rotation.x,-l*.35*e-u,o),t.lan.rotation.z=Math.sin(s*2.4)*.06,du(t.lg,.35+ke.uNight.value*.6);let p=[-l*.75*e+h*.02,0,-.1,-.25-.55*e],d=[l*.75*e-h*.02,0,.1,-.25-.55*e],_=A.weapon.type,m=Hu(A.animT/A.animDur,0,1),x=A.animT<A.animDur,M=Ol(m),y=Math.sin(m*Math.PI);if(_==="sword"&&(d=[-.35+l*.25*e,.1,.18,-.55]),_==="bow"&&(p=[-.75,.2,-.1,-.35]),_==="hammer"&&(d=[-.3+l*.18*e,0,.12,-.55]),_==="staff"&&(d=[-.65+l*.12*e,0,.18,-.4+1]),_==="spear"&&(d=[-.8+l*.1*e,.1,.12,-.35]),_==="daggers"&&(p=[-.4-l*.35*e,.15,-.15,-.9],d=[-.4+l*.35*e,-.15,.15,-.9]),x)switch(_){case"sword":d=[-1.5,_e(1.6,-1.8,M),0,0],p=[-.5,.4,-.5,-.8],f=_e(.7,-.75,M),u+=.12;break;case"bow":p=[-1.57,.05,0,0],d=[-1.45,-.15-.35*(1-m),.1,-1.7*(1-m)],f=.35;break;case"hammer":{let g=m<.4?Ol(m/.4):1-((m-.4)/.6)**.6;d=[_e(-.75,-3,g),0,0,-.35*g],p=[_e(-.75,-2.9,g),0,.45,-.5],u=m>.4?.42*(1-(m-.4)/.6):-.24*g,t.body.position.y+=(m<.4?g:0)*.12;break}case"daggers":{let g=[-.6-1.05*y,0,0,-.9*(1-y)];A.animAlt?(d=g,f=-.45*y):(p=g,f=.45*y),u+=.15;break}case"staff":d=[_e(-2.7,-1.35,M),0,0,_e(-.4,.5,M)],u+=.12*y,f=-.2;break;case"spear":d=[-1.57,0,0,0],p=[-1,-.3,0,-.8],f=_e(.35,-.35,y),u+=.1;break}let v=x?1-Math.exp(-60*n):1-Math.exp(-14*n);for(let[g,w]of[[t.armL,p],[t.armR,d]])g.rotation.set(_e(g.rotation.x,w[0],v),_e(g.rotation.y,w[1],v),_e(g.rotation.z,w[2],v)),g.userData.el.rotation.x=_e(g.userData.el.rotation.x,w[3],v);t.body.rotation.x=_e(t.body.rotation.x,u,v),t.body.rotation.y=_e(t.body.rotation.y,f,v),t.head.rotation.x=_e(t.head.rotation.x,i?-.3:-u*.5+h*.02,r),t.head.rotation.y=-t.body.rotation.y*.7+(D.phase==="title"?Math.sin(s*.6)*.25:0),t.armR.position.z=_==="spear"&&x?y*.75:0;let S=t.mat.userData.u,b=A.inv>0&&A.dashT<=0&&D.phase!=="title"&&D.phase!=="over";S.uFlash.value=b&&Math.floor(A.inv*16)%2?.75:0,S.uGlowC.value.setRGB(b?.5:0,0,0),t.root.rotation.x=_e(t.root.rotation.x,D.phase==="over"?-1.45:0,D.phase==="over"?1-Math.exp(-6*n):1),D.phase==="over"&&(t.root.position.y=.25)}function SS(n,t){let e=Be("orbs");if(e){A.orbA+=n*2.7;let o=Wr.length,a=2.3+.12*e,l=12*(1+.25*(e-1))*Ll();for(let c=0;c<o;c++){let h=A.orbA+c/o*Es,u=A.x+Math.sin(h)*a,f=A.z+Math.cos(h)*a;Wr[c].position.set(u,1+Math.sin(t*3+c)*.12,f);for(let p of Qe)p.dying||p.orbCd>0||Math.hypot(p.x-u,p.z-f)<p.r+.45&&(p.orbCd=.45,sr(p,l,3,p.x-A.x,p.z-A.z,{col:"fire",pcol:[16742954,16765286]}))}}let i=Be("dragon");if(pe.g.visible=i>0&&!D.sim,e&&!D.sim)for(let o of Wr)o.children[0].rotation.z+=n*9,Math.random()<n*24&&Ne("fire",o.position.x,o.position.y,o.position.z,16742946,1,.3,.42,.34,.7,-1);if(i){let o=A.x-1.5+Math.sin(t*.8)*.25,a=A.z-.9,l=1-Math.exp(-4*n);pe.x=_e(pe.x,o,l),pe.z=_e(pe.z,a,l),pe.y=2.6+Math.sin(t*3)*.18;let c=Ko(pe.x,pe.z,14),h=c?hi(c.x-pe.x,c.z-pe.z):A.face;pe.face=Bl(pe.face,h,1-Math.exp(-8*n)),pe.g.position.set(pe.x,pe.y,pe.z),pe.g.rotation.y=pe.face;let u=.9+.06*i;if(pe.g.scale.setScalar(u),fS(pe,Math.sin(t*13)*.65+.15,Math.sin(t*13-.9)*.6),pe.tail.forEach((f,p)=>{f.rotation.y=Math.sin(t*3-p*.7)*.28,f.rotation.x=Math.sin(t*4-p*.6)*.14+.08}),pe.head.rotation.x=Math.sin(t*3)*.08-Math.max(0,.3-(1.8-.2*i-A.dragonT))*1.2,pe.body.rotation.x=-.12,A.dragonT-=n,A.dragonT<=0&&c){A.dragonT=1.8-.2*i;let f=i>=5?3:i>=3?2:1,p=new Set;for(let d=0;d<f;d++){let _=d===0?c:Ko(pe.x,pe.z,14,p)||c;p.add(_),li(d*.12,()=>{if(!Be("dragon"))return;let m=hi(_.x-pe.x,_.z-pe.z);As.push(Hl("fire",pe.x+Math.sin(m)*.5,pe.y,pe.z+Math.cos(m)*.5,m,15,{dmg:(16+7*i)*Ll(),aoe:1.5+.12*i,life:1.1,r:.35,kb:3})),Vt("dragonFire",pe.x,pe.z)})}}}let s=Be("lightning");if(s&&(A.lightT-=n,A.lightT<=0)){let o=Gl().filter(a=>Math.hypot(a.x-A.x,a.z-A.z)<14);o.length?(A.lightT=3.4-.4*s,Ou(o).slice(0,s).forEach((a,l)=>li(l*.07,()=>{a.dying||(Mg(a.x,a.z,9427199),os(a.x,a.z,1.9,10478847,.35),Xn(a.x,.5,a.z,[10478847,16777215],10,6,.12,.35,5),sr(a,(30+8*s)*Ll(),2,a.x-A.x,a.z-A.z,{stun:.35,col:"zap"}),Vt("zap",a.x,a.z))}))):A.lightT=.3}let r=Be("frost");if(Zo.visible=r>0&&!D.sim,r){let o=2.4+.45*r;Zo.position.set(A.x,.08,A.z),Zo.scale.setScalar(o),Zo.userData.u.uA.value.x=o,A.frostT-=n;let a=A.frostT<=0;a&&(A.frostT=.5);for(let l of Qe)l.dying||Math.hypot(l.x-A.x,l.z-A.z)<o+l.r&&(l.slow=Math.max(l.slow,(.3+.05*r)*(l.boss?.5:1)),a&&sr(l,4*r*Ll(),0,0,0,{col:"ice",crit:0,pcol:[11070719,16777215]}));if(!D.sim&&Math.random()<.3){let l=Math.random()*Es,c=Math.random()*o;Ne("spark",A.x+Math.sin(l)*c,.2,A.z+Math.cos(l)*c,12578559,1,.3,.1,1,1.2,.4)}}Hr.visible=Be("shield")>0&&A.shieldReady&&!D.sim,Hr.visible&&(Hr.position.set(A.x,1.15,A.z),Hr.rotation.y+=n*.4,Hr.scale.setScalar(1.45+Math.sin(t*4)*.03))}var yn={N:64,off:32,dist:new Int32Array(4096),block:new Uint8Array(4096),queue:new Int32Array(4096),t:0};function wS(){let{N:n,off:t}=yn;for(let e=0;e<n;e++)for(let i=0;i<n;i++){let s=i-t+.5,r=e-t+.5,o=Math.hypot(s,r)>yi-.4;if(!o){for(let a of Vn)if(Math.hypot(s-a.x,r-a.z)<a.r+.45){o=!0;break}}yn.block[e*n+i]=o?1:0}}var ku=(n,t)=>{let e=Math.floor(n+yn.off),i=Math.floor(t+yn.off);return e<0||i<0||e>=yn.N||i>=yn.N?-1:i*yn.N+e},ta=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function ES(){let{N:n,dist:t,block:e,queue:i}=yn;t.fill(-1);let s=ku(A.x,A.z);if(s<0)return;let r=0,o=0;for(t[s]=0,i[o++]=s;r<o;){let a=i[r++],l=a%n,c=a/n|0,h=t[a];for(let u=0;u<8;u++){let f=l+ta[u][0],p=c+ta[u][1];if(f<0||p<0||f>=n||p>=n)continue;let d=p*n+f;t[d]!==-1||e[d]||u>=4&&(e[c*n+f]||e[p*n+l])||(t[d]=h+1,i[o++]=d)}}}function TS(n,t){let e=ku(n,t);if(e<0)return null;let{N:i,dist:s}=yn,r=e%i,o=e/i|0,a=s[e]>=0?s[e]:1e9,l=-1,c=-1;for(let p=0;p<8;p++){let d=r+ta[p][0],_=o+ta[p][1];if(d<0||_<0||d>=i||_>=i)continue;let m=s[_*i+d];m>=0&&m<a&&(a=m,l=d,c=_)}if(l<0)return null;let h=l-yn.off+.5-n,u=c-yn.off+.5-t,f=Math.hypot(h,u)||1;return[h/f,u/f]}function AS(n,t){let e=ku(A.x,A.z),i=ku(n,t);if(e<0||i<0||yn.dist[i]<0)return null;let{N:s,dist:r}=yn,o=e%s,a=e/s|0,l=-1,c=-1,h=-1;for(let d=0;d<8;d++){let _=o+ta[d][0],m=a+ta[d][1];if(_<0||m<0||_>=s||m>=s)continue;let x=r[m*s+_];if(x<0||x>r[i])continue;let M=-Math.hypot(_-yn.off+.5-n,m-yn.off+.5-t);(c<0||M>l)&&(l=M,c=_,h=m)}if(c<0)return null;let u=c-yn.off+.5-A.x,f=h-yn.off+.5-A.z,p=Math.hypot(u,f)||1;return[u/p,f/p]}function xd(n,t,e,i,s){let r=e-n,o=i-t,a=r*r+o*o||1;for(let l of Vn){let c=Hu(((l.x-n)*r+(l.z-t)*o)/a,0,1),h=n+r*c-l.x,u=t+o*c-l.z;if(h*h+u*u<(l.r+s)**2)return!1}return!0}function RS(n){if(n.dying||n.spawnT>0)return;Math.hypot(A.x-n.x,A.z-n.z)<n.r+.5&&Vl(n.dmg,n.x,n.z)}function Cx(n,t,e,i,s=0,r=!0){let o=Math.hypot(A.x-n.x,A.z-n.z),a=r?o/e:0,l=A.x+A.vx*a*.6,c=A.z+A.vz*a*.6,h=hi(l-n.x,c-n.z)+s;Zi.push(Hl(t,n.x+Math.sin(h)*n.r,t==="rock"?2.2:1.3,n.z+Math.cos(h)*n.r,h,e,{dmg:i,life:3,r:t==="rock"?.55:.3}))}function CS(n,t,e,i,s){let r=n.hp<n.maxHp*.5;r&&!n.enraged&&(n.enraged=!0,ea(n.def.name.replace("The ","")+" is enraged!","Attacks come faster",2),Vt(n.type==="golem"?"roarGolem":"roarOgre",n.x,n.z,{rate:1.12}),Qt.enrage(),Qt.dip(.4,1),D.shake=.5);let o=r?.68:1,a=1;switch(n.st-=t,n.state){case"chase":if(n.cd-=t,n.cd<=0){if(n.type==="ogre")e<7||Math.random()<.4?(n.state="slam",n.st=.95,Vt("grunt",n.x,n.z),cd(n.x,n.z,5,.95,()=>{n.dying||gx(n,5,1.25)})):(n.state="wind",n.st=.65,Vt("grunt",n.x,n.z,{rate:1.2}),n.lockA=hi(A.x-n.x,A.z-n.z),pS(n.x,n.z,n.lockA,13,n.r*1.6,.65));else{let l=["slam","volley","spikes","summon"].filter(h=>h!==n.last),c=e<6?"slam":Qo(l);if(n.last=c,c==="slam")n.state="slam",n.st=1.1,cd(n.x,n.z,6.5,1.1,()=>{n.dying||gx(n,6.5,1.3)});else if(c==="volley")n.state="cast",n.st=.8,Vt("grunt",n.x,n.z,{rate:.7}),li(.8,()=>{if(n.dying)return;Vt("slam",n.x,n.z);let h=r?18:14,u=Math.random();for(let f=0;f<h;f++)Zi.push(Hl("rock",n.x,2.2,n.z,(f+u)/h*Es,8.5,{dmg:Math.round(n.dmg*.6),life:4,r:.55}));for(let f=0;f<3;f++)li(f*.25,()=>{n.dying||Cx(n,"rock",13,Math.round(n.dmg*.6))});D.shake=.3});else if(c==="spikes"){n.state="cast",n.st=1.2;for(let h=0;h<(r?4:3);h++)li(h*.42,()=>{if(n.dying)return;let u=A.x+A.vx*.3,f=A.z+A.vz*.3;cd(u,f,2.2,.75,()=>{n.dying||(Eg(u,f,2.2),Math.hypot(A.x-u,A.z-f)<2.6&&Vl(Math.round(n.dmg*.8),u,f),Vt("spikes",u,f))})})}else{n.state="cast",n.st=.9;for(let h=0;h<(r?6:4);h++){let u=h/4*Es+Math.random(),f=n.x+Math.sin(u)*(n.r+2.5),p=n.z+Math.cos(u)*(n.r+2.5),d={x:f,z:p};Wl(d,.6),gd(Qo(["goblin","slime","bat"]),d.x,d.z)}ea("","The Golem King calls for help",1.4,!0)}}n.cd=(n.type==="ogre"?3:2.9)*o}break;case"slam":case"cast":a=0,n.st<=0&&(n.state="chase");break;case"wind":a=0,n.face=n.lockA,n.st<=0&&(n.state="dash",n.st=.8,Vt("swingHammer",n.x,n.z,{rate:.75,vol:1.3}));break;case"dash":a=0,n.x+=Math.sin(n.lockA)*15*t,n.z+=Math.cos(n.lockA)*15*t,n.face=n.lockA,!D.sim&&Math.random()<.5&&(Ne("smoke",n.x,.4,n.z,12626048,2,1.5,1.6,.7,.8,0,.8),Xn(n.x,.2,n.z,13218954,1,3,.25,.5,4)),n.st<=0&&(n.state="chase");break}return a}function gx(n,t,e){ko(n.x,n.z,t,n.type==="golem"?8382719:16760928),Xn(n.x,.3,n.z,[13218954,10848860,9080736],30,9,.3,.7,6),D.shake=Math.max(D.shake,.6),Vt("bigBoom",n.x,n.z),Qt.dip(.5,.25),Math.hypot(A.x-n.x,A.z-n.z)<t+.4&&Vl(Math.round(n.dmg*e),n.x,n.z)}function PS(n,t){let e=Qe.length;for(let i=0;i<e;i++){let s=Qe[i];if(s.dying)continue;s.flash-=n,s.orbCd-=n,s.spawnT>0&&(s.spawnT-=n);let r=A.x-s.x,o=A.z-s.z,a=Math.hypot(r,o)||.001,l=r/a,c=o/a,h=l,u=c,f=1;if(a>2.5&&!xd(s.x,s.z,A.x,A.z,s.r*.8)){let _=TS(s.x,s.z);_&&(h=_[0],u=_[1])}if(s.stun>0)s.stun-=n,f=0;else if(s.boss)f=CS(s,n,a,l,c);else if(s.type==="archer")a<6?(h=-l,u=-c):a<10.5&&xd(s.x,s.z,A.x,A.z,.3)&&(h=-c*.5,u=l*.5,Math.sin(s.seed+t*.5)<0&&(h=-h,u=-u)),s.atkCd-=n,s.atkCd<=0&&a<13&&(s.atkCd=Se(2.1,2.9),s.aim=.35,li(.35,()=>{!s.dying&&s.stun<=0&&(Cx(s,"earrow",12,s.dmg),Vt("bowEnemy",s.x,s.z))})),s.aim>0&&(s.aim-=n,f=0);else if(s.type==="bat"){let _=Math.sin(t*3+s.seed)*.7,m=Math.cos(_),x=Math.sin(_),M=h,y=u;h=M*m-y*x,u=M*x+y*m}if(f){for(let m of Vn){let x=s.x-m.x,M=s.z-m.z,y=Math.hypot(x,M);if(y<m.r+s.r+1&&y>.001){let v=x/y,S=M/y;if(h*v+u*S<0){let b=-S,g=v;b*h+g*u<0&&(b=-b,g=-g),h+=b*.9,u+=g*.9}}}let _=Math.hypot(h,u)||1;h/=_,u/=_}let p=s.spd*(1-s.slow)*(s.enraged?1.2:1)*f*(s.spawnT>0?0:1);s.x+=(h*p+s.kx)*n,s.z+=(u*p+s.kz)*n;let d=Math.exp(-7*n);if(s.kx*=d,s.kz*=d,s.slow=0,f&&p>0?s.face=Bl(s.face,s.type==="archer"&&a<13?hi(r,o):hi(h,u),1-Math.exp(-10*n)):(s.type==="archer"||s.boss&&s.state!=="dash"&&s.state!=="wind")&&(s.face=Bl(s.face,hi(r,o),1-Math.exp(-6*n))),s.ph+=n*(p*2.2+1),RS(s),s.spawnT<=0&&s.stun<=0&&s.state==="chase"){let _=s.type==="archer"?12:s.r+1.5;if(a<_||a<(s.bestD??1e9)-1)s.bestD=a,s.stuckT=0;else if((s.stuckT=(s.stuckT||0)+n)>5){Xn(s.x,.5,s.z,[11558143,8006911],8,3,.15,.4,3);let[m,x]=zu(s.boss?9:7,s.boss?12:10);s.x=m,s.z=x,s.kx=s.kz=0,s.stuckT=0,s.bestD=1e9,s.spawnT=.35}}}for(let i=0;i<e;i++){let s=Qe[i];if(!s.dying)for(let r=i+1;r<e;r++){let o=Qe[r];if(o.dying)continue;let a=o.x-s.x,l=o.z-s.z,c=s.r+o.r;if(Math.abs(a)>c||Math.abs(l)>c)continue;let h=Math.hypot(a,l);if(h<c&&h>1e-4){let u=c-h,f=s.mass+o.mass,p=a/h,d=l/h;s.x-=p*u*(o.mass/f),s.z-=d*u*(o.mass/f),o.x+=p*u*(s.mass/f),o.z+=d*u*(s.mass/f)}else h<=1e-4&&(o.x+=.05)}}for(let i of Qe){if(i.dying)continue;let s=i.x-A.x,r=i.z-A.z,o=Math.hypot(s,r),a=i.r+.42;o<a&&o>1e-4&&(i.x=A.x+s/o*a,i.z=A.z+r/o*a),Wl(i,i.r*.9),(!Number.isFinite(i.x)||!Number.isFinite(i.z))&&(i.x=0,i.z=-20,D.errors++)}}var Lu=(n,t,e,i,s)=>{n.rotation.x=_e(n.rotation.x,t,s),n.rotation.y=_e(n.rotation.y,e,s),n.rotation.z=_e(n.rotation.z,i,s)};function vd(n,t){for(let e=Qe.length-1;e>=0;e--){let i=Qe[e];if(i.dying){if(i.dying-=n,i.dying<=0){wd(i),Qe.splice(e,1);continue}if(D.sim)continue;let d=1-i.dying/i.dieT,_=i.mat.userData.u;_.uFlash.value=Math.max(0,.8-d*4),_.uDis.value=Hu((d-.12)/.88,0,1)*.95+.02,i.x+=i.kx*n*.6,i.z+=i.kz*n*.6,i.g.position.set(i.x,i.type==="bat"?-d*.8:Math.sin(Math.min(1,d*2)*Math.PI)*(i.boss?0:.35),i.z),i.g.rotation.x=-Ol(Math.min(1,d*1.4))*(i.type==="slime"?0:1.25);let m=i.type==="slime"?d*.6:0;i.g.scale.set(i.scale*(1+m),i.scale*(1-m),i.scale*(1+m)),Math.random()<n*(i.boss?60:16)&&Ne("spark",i.x+Se(-i.r,i.r),Se(.1,i.h*.6),i.z+Se(-i.r,i.r),16752704,1,.5,i.boss?.26:.13,.8,1.8,-.5);continue}if(D.sim)continue;let s=i.spawnT>0?1-i.spawnT/.35:1,r=Ol(s),o=Math.max(0,i.flash)/.1,a=i.boss?.03:.14,l=s<1?1+Math.sin(s*Math.PI)*.25:1;i.g.scale.set(i.scale*Math.max(.01,r)*(1+o*a),i.scale*Math.max(.01,r)*l*(1-o*a),i.scale*Math.max(.01,r)*(1+o*a)),i.g.position.set(i.x,0,i.z),i.g.rotation.y=i.face,i.g.rotation.x=-o*(i.boss?.02:.16);let c=i.mat.userData.u;if(c.uFlash.value=o*(i.boss?.16:i.elite||i.type==="brute"?.3:.5),i.enraged){let d=.45+.25*Math.sin(t*8);c.uGlowC.value.setRGB(d*1.5,d*.2,d*.1),Math.random()<n*14&&Ne("spark",i.x+Se(-1,1)*i.r,Se(.3,1)*i.h*.7,i.z+Se(-1,1)*i.r,16734762,1,.4,.2,.9,1.8,-.6)}let h=i.parts,u=Math.sin(i.ph),f=1-Math.exp(-16*n),p=Math.hypot(A.x-i.x,A.z-i.z)<i.r+1.3;if(i.type==="slime"){let d=Math.sin(i.ph*.9),_=Math.abs(d),m=.78+.42*_;h.body.scale.set(1.16-.24*_,m,1.16-.24*_),h.body.position.y=_*_*.42,h.body.rotation.x=Math.cos(i.ph*1.8)*.12,_<.12&&!i.sq?(i.sq=!0,Ne("smoke",i.x,.1,i.z,10141808,1,.6,.6,.4,.2)):_>.5&&(i.sq=!1)}else if(i.type==="bat"){let d=t*17+i.seed;h.wl.rotation.z=-Math.sin(d)*.75-.1,h.wr.rotation.z=Math.sin(d)*.75+.1,h.wl.userData.o.rotation.z=-Math.sin(d-1)*.7,h.wr.userData.o.rotation.z=Math.sin(d-1)*.7,h.body.position.y=1.35+Math.sin(t*4+i.seed)*.2-Math.sin(d)*.05,h.body.rotation.x=.2,h.body.rotation.z=Math.sin(t*3+i.seed)*.25}else if(h.legL){let d=i.stun>0?0:1,_=i.boss?.45:.75,m=i.type==="goblin"?.16:.05,x=-u*.12*d,M=[-u*_*.75*d,0,-.12],y=[u*_*.75*d,0,.12];if(Lu(h.legL,u*_*d,0,0,f),Lu(h.legR,-u*_*d,0,0,f),h.body.position.y=Math.abs(Math.cos(i.ph))*h.bob*d,h.body.rotation.z=_e(h.body.rotation.z,u*.06*d,f),p&&!i.boss&&i.type!=="archer"){let v=Math.sin(t*9+i.seed);y=[-1.5+v*1.1,.2,.1],m+=.12+v*.12,x=v*.25}if(i.type==="archer"&&(M=[-1.45,.15,0],y=i.aim>0?[-1.4,-.55,0]:[-.8,-.3,0],i.aim>0&&(x=.35)),i.boss){if(i.state==="slam"){let S=1-Math.max(0,i.st)/(i.type==="ogre"?.95:1.1),b=S<.85?-3*Ol(Math.min(1,S*1.35)):_e(-3,-.5,(S-.85)/.15);M=[b,0,.12],y=[b,0,-.12],m=S<.85?-.28*S:.4}else i.state==="cast"?(M=[-2.6+Math.sin(t*9)*.1,0,-.5],y=[-2.6-Math.sin(t*9)*.1,0,.5],m=-.18,Math.random()<n*30&&Ne("spark",i.x+Se(-2,2),Se(1,5),i.z+Se(-2,2),i.type==="golem"?7334143:16756800,1,.6,.24,.6,2.4,-1)):i.state==="wind"?(m=.38,y=[-2.3,.3,.2]):i.state==="dash"&&(m=.55,y=[-1.5,.2,0],M=[-1.2,-.2,0]);h.core&&(h.core.rotation.y+=n*2,h.core.scale.setScalar(1+Math.sin(t*5)*.08),h.orbit.rotation.y+=n*(i.enraged?1.8:.7),h.orbit.children.forEach((S,b)=>{S.position.y=Math.sin(t*1.6+b*1.3)*.7}));let v=Math.floor(i.ph/Math.PI);v!==i.step&&i.state==="chase"&&d&&(i.step=v,Vt("bossStep",i.x,i.z,{rate:i.type==="golem"?.8:1}),Ne("smoke",i.x,.2,i.z,12100220,4,1.8,1.1,.6,.5,0,i.r*.7),Math.hypot(A.x-i.x,A.z-i.z)<12&&(D.shake=Math.max(D.shake,.13)))}Lu(h.armL,M[0],M[1],M[2],f),Lu(h.armR,y[0],y[1],y[2],f),h.body.rotation.x=_e(h.body.rotation.x,m,f),h.body.rotation.y=_e(h.body.rotation.y,x,f),h.head.rotation.x=-h.body.rotation.x*.7,h.head.rotation.y=Math.sin(t*1.3+i.seed)*.12}h.head&&(h.head.rotation.z=i.stun>0?Math.sin(t*20)*.18:0),i.stun>0&&Math.random()<n*10&&Ne("spark",i.x+Se(-.4,.4),i.h+.2,i.z+Se(-.4,.4),16769120,1,.8,.14,.5,.6)}}function IS(n){n.dying=n.dieT=n.boss?1.3:.55,D.kills++;let t=n.type==="slime"?[7127626,10215514]:n.type==="bat"?[4863328,6966406]:n.type==="archer"?[15262416,13617333]:n.type==="golem"?[9080736,7336191]:[8106058,9067066,11563340];Xn(n.x,n.h*.5,n.z,t,n.boss?60:n.elite?22:9,n.boss?10:6,n.boss?.4:.18,.7,5),Ne("smoke",n.x,n.h*.3,n.z,9075334,n.boss?14:3,n.r*2,n.r*2.2,.7,1,-.5,n.r*.6),Vt({slime:"dieSlime",bat:"dieBat",archer:"dieBone",brute:"dieBrute"}[n.type]||(n.boss?"bossDie":"dieGoblin"),n.x,n.z,{rate:n.elite?.8:1}),Be("vamp")&&qr(Be("vamp"),!1),n.elite&&(D.hitStop=.06,os(n.x,n.z,2.5,16761405,.4)),n.boss&&(D.hitStop=.25,D.shake=.9,D.boss=null,Vt("bigBoom",n.x,n.z),Qt.dip(.15,1.6),ko(n.x,n.z,8,16765286),dl(n.x,2,n.z,16765286,16,.9),Zs(n.x,3,n.z,16760928,260,1),ea(n.def.name.replace("The ","")+" falls!","",2)),DS(n)}function Px(){return bd.filter(n=>Be(n)<md)}function Nl(n,t){let e=Hg();Ad("heart",null,n,t,e)}function Fl(n,t,e){let i=Px();if(!i.length){Nl(n,t);return}e=e||Qo(i);let s=new Ft(Di[e].color),r=Vg(s.getHex());Ad("skill",e,n,t,r)}function Jo(n,t,e,i,s=!1){if(!e){let f=hS.filter(p=>p!==A.weapon.type);e=Math.random()<.8?Qo(f):A.weapon.type}i=i||Math.max(1,1+Math.floor((D.wave-1)/3));let r=new ye,o=Ho(e,i),a=[16769184,8376575,16758845][xu(i)];o.rotation.x=Math.PI,o.position.y=e==="spear"?-1:e==="staff"?-.6:e==="bow"?.1:-.55,e==="bow"&&(o.rotation.x=Math.PI/2),o.scale.setScalar(.9);let l=new ye;l.add(o),r.add(l);let c=Wn(Ce.PILLAR,a,.9);c.scale.set(2,6.5,1),c.position.y=-.95,r.add(c);let h=Wn(Ce.RUNE,a,1);h.userData.u.uA.value.x=10,h.scale.setScalar(1.15),h.position.y=-.92,r.add(h);let u=Ad("weapon",e,n,t,r);if(u.spin=l,u.lvl=i,u.lock=s,u.delay=s?1.2:.4,!D.sim){let f=document.createElement("div");f.className="wlabel",f.innerHTML=`${Xr(e)}<span>${Ts(Kn[e].name)} <b>Lv ${i}</b></span>`,wx.appendChild(f),u.label=f}D.waveWeaponDrop=!0}function Ad(n,t,e,i,s){let r={x:e,z:i};Wl(r,.4);let o={kind:n,key:t,x:r.x,z:r.z,g:s,spin:s,t:Math.random()*6,delay:.3,vy:5,y:.2,label:null};return s.position.set(o.x,1,o.z),Ot.add(s),Rs.push(o),o}function Ix(n){let t=Rs[n];Ot.remove(t.g),Xi(t.g),t.label&&t.label.remove(),Rs.splice(n,1)}function DS(n){let t=n.x,e=n.z;if(n.boss){Jo(t+1.5,e),Fl(t-1.4,e+.5),Fl(t,e+1.6),Nl(t,e-1.5),Nl(t-1,e-1);return}if(n.elite){Fl(t,e),Math.random()<.4?Jo(t+1,e):Math.random()<.5&&Nl(t+.8,e);return}let i=Math.random();i<.022?Jo(t,e):i<.022+.05?Fl(t,e):i<.022+.05+.045&&Nl(t,e)}function LS(n){if(n.kind==="heart")qr(22),Vt("heal"),Xn(A.x,1.2,A.z,[16731501,16757697],8,3,.12,.5,3);else if(n.kind==="skill")Rd(n.key);else if(n.kind==="weapon"){let t=A.weapon;if(n.key===t.type)t.lvl<Bu?(t.lvl=Math.min(Bu,Math.max(t.lvl+1,n.lvl)),jo(`${Kn[t.type].name} upgraded to Lv ${t.lvl}`,t.type)):(qr(30),jo(`${Kn[t.type].name} is maxed. Healed instead`,t.type));else{let e={...t};A.weapon={type:n.key,lvl:n.lvl},Jo(A.x,A.z,e.type,e.lvl,!0),jo(`Equipped ${Kn[n.key].name} Lv ${n.lvl}`,n.key)}A.atkT=.1,Yr(),Vu(),Vt("equip"),Qt.jingle("levelup"),os(A.x,A.z,1.8,16765286,.4),Xn(A.x,1.2,A.z,[16765286,16777215],14,4,.14,.5,4)}}function Rd(n){if(Be(n)>=md){qr(20);return}A.skills[n]=Be(n)+1,n==="vital"&&(A.maxHp+=20,qr(20,!1)),n==="shield"&&Be("shield")===1&&(A.shieldReady=!0),n==="dragon"&&Be("dragon")===1&&(pe.x=A.x,pe.z=A.z),Md(),Lx(),jo(`${Di[n].name} Lv ${Be(n)}`,n,Di[n].color),Qt.jingle(Be(n)===md?"levelup":D.phase==="boon"?"pick":"skill"),Xn(A.x,1.2,A.z,[Di[n].color,"#ffffff"].map(t=>new Ft(t).getHex()),14,4,.14,.5,4)}function xx(n,t){let e=2+1.5*Be("magnet");for(let i=Rs.length-1;i>=0;i--){let s=Rs[i];s.t+=n,s.delay-=n,(s.y<1||s.vy>0)&&(s.vy-=18*n,s.y=Math.max(1,s.y+s.vy*n),s.y===1&&(s.vy=0));let r=A.x-s.x,o=A.z-s.z,a=Math.hypot(r,o);if(s.kind!=="weapon"&&s.delay<=0&&(a<e||t)){let l=(t?18:12)*n,c=Math.min(1,l/Math.max(a,.01));s.x+=r*c,s.z+=o*c}s.kind==="weapon"&&s.lock&&a>1.8&&(s.lock=!1),s.g.position.set(s.x,s.y+Math.sin(s.t*3)*.12,s.z),s.spin.rotation.y+=n*2,!D.sim&&Math.random()<n*3&&Ne("spark",s.x+Se(-.4,.4),s.y+Se(-.4,.5),s.z+Se(-.4,.4),s.kind==="heart"?16748456:16769696,1,.2,.12,.9,.9,-.2),s.delay<=0&&!s.lock&&a<(s.kind==="weapon"?1.1:.9)&&A.hp>0&&(LS(s),Ix(i))}}function NS(n){let t=[];for(let[e,i]of Object.entries(ci[n-1].mix))for(let s=0;s<i;s++)t.push(e);return Ou(t)}function $r(n,t){Dx(),D.run++,D.startWeapon=n,Object.assign(A,{x:0,z:8,vx:0,vz:0,face:Math.PI,hp:100,maxHp:100,inv:0,dashT:0,dashCd:0,atkT:.5,animT:9,skills:{},shieldReady:!1,shieldT:0,orbA:0,lightT:2,frostT:0,dragonT:1,weapon:{type:n,lvl:1}}),Object.assign(D,{wave:0,time:0,kills:0,dmgDealt:0,paused:!1,boss:null,hitStop:0,shake:0}),t&&(A.weapon={...t.weapon},A.skills={...t.skills},A.maxHp=t.maxHp,A.hp=Math.max(1,t.hp),D.wave=t.wave-1,D.kills=t.kills,D.time=t.time,D.dmgDealt=t.dmg||0,Be("shield")&&(A.shieldReady=!0)),pe.x=A.x,pe.z=A.z,Yr(),Md(),Lx(),Vu(),Ps(null),Gt("hud").hidden=!1,Cd()}function Dx(){Qe.forEach(wd),Qe=[];for(let n=As.length-1;n>=0;n--)kl(As,n);for(let n=Zi.length-1;n>=0;n--)kl(Zi,n);for(let n=Rs.length-1;n>=0;n--)Ix(n);bg(),ir.forEach(n=>{Ot.remove(n.g),Xi(n.g)}),ir=[],Li.forEach(Ed),Li=[],nr=[],zl.forEach(n=>{n.life=0,n.el.style.display="none"}),Ig(),Gt("boss").hidden=!0}function Cd(){if(D.wave++,D.wave>ci.length){Fx();return}let n=ci[D.wave-1];D.queue=NS(D.wave),D.waveTotal=D.queue.length+(n.boss?1:0),D.spawnT=.6,D.bossSpawned=!n.boss,D.waveWeaponDrop=!1,D.phase="intro",D.phaseT=2,ul(A0[D.wave]),ea(`Wave ${D.wave}`,n.sub,2);let t=lS(D.wave),e=Qt.mixer?.cur?.name!==t;Qt.song(t,{wait:e?1.1:0}),Qt.jingle("wave"),D.checkpoint={wave:D.wave,weapon:{...A.weapon},skills:{...A.skills},hp:Math.round(A.hp),maxHp:A.maxHp,kills:D.kills,time:Math.round(D.time),dmg:D.dmgDealt},Id()}function FS(n){if(D.phase==="intro"&&(D.phaseT-=n,D.phaseT<=0&&(D.phase="fight",D.phaseT=0)),D.phase==="fight"){D.phaseT+=n;let t=ci[D.wave-1];if(!D.bossSpawned&&D.phaseT>1.2){D.bossSpawned=!0;let[s,r]=zu(10,13);gd(t.boss,s,r),ea(Vr[t.boss].name,"Boss",2.4),Vt(t.boss==="golem"?"roarGolem":"roarOgre",s,r,{delay:.5,vol:1.2}),Qt.jingle("boss"),Qt.dip(.45,1.6),D.shake=.5}let e=Gl().length,i=Math.min(60,20+4*D.wave);if(D.spawnT-=n,D.queue.length&&D.spawnT<=0&&e+Li.length<i){D.spawnT=Math.max(.3,1.15-.09*D.wave);let s=Math.min(D.queue.length,1+Math.floor(Math.random()*(1+D.wave/3))),[r,o]=zu();for(let a=0;a<s;a++){let l=D.queue.pop(),c={x:r+Se(-1.6,1.6),z:o+Se(-1.6,1.6)};Wl(c,.8);let h=D.wave>=3&&l!=="bat"&&Math.random()<.03*D.wave;gd(l,c.x,c.z,{elite:h})}}if(!D.queue.length&&!Li.length&&e===0&&D.bossSpawned){if(D.phase="cleared",D.phaseT=2,Zi.slice().forEach(()=>kl(Zi,Zi.length-1)),ea(`Wave ${D.wave} cleared`,D.wave===ci.length?"":"The village holds",1.8),qr(Math.round(A.maxHp*.12)),!D.waveWeaponDrop&&D.wave%2===0&&D.wave<ci.length){let s=Se(0,Es);Jo(A.x+Math.sin(s)*2.5,A.z+Math.cos(s)*2.5)}Qt.jingle("clear")}}else D.phase==="cleared"&&(D.phaseT-=n,D.phaseT<=0&&(D.wave>=ci.length?Fx():GS()))}function US(n){for(let t=Li.length-1;t>=0;t--){let e=Li[t];if(e.t-=n,!D.sim){let i=1-e.t/e.dur;Js(e.fx,Math.min(1,i*3)),Math.random()<n*22&&Ne("spark",e.x+Se(-e.r,e.r)*.7,.1,e.z+Se(-e.r,e.r)*.7,e.opts.elite?16758848:11559167,1,.3,.16,.7,2.6,-.5)}e.t<=0&&(Ed(e),Li.splice(t,1),Ex(e.type,e.x,e.z,e.opts),D.sim||(os(e.x,e.z,e.r*1.8,11558143,.35),Ne("smoke",e.x,.5,e.z,6965904,4,1.4,.9,.6,1),Vr[e.type].boss&&(ko(e.x,e.z,5,16738906),D.shake=.7)))}}function OS(n){for(let t=ir.length-1;t>=0;t--){let e=ir[t];e.t+=n;let i=Math.min(1,e.t/e.dur);Js(e.g,i),i>=1&&(Ot.remove(e.g),Xi(e.g),ir.splice(t,1),e.onDone&&e.onDone())}}function vx(n){for(let e=0;e<nr.length;e++){let i=nr[e];i.t-=n}let t=nr.filter(e=>e.t<=0);t.length&&(nr=nr.filter(e=>e.t>0),t.forEach(e=>e.fn()))}var BS=["title","boon","pause","over"];function Ps(n){document.body.classList.toggle("modal",!!n),BS.forEach(t=>{Gt(t).hidden=t!==n})}var Ul=0;function ea(n,t,e=2,i=!1){if(D.sim)return;let s=Gt("banner");s.innerHTML=(n?`<h2>${Ts(n)}</h2>`:"")+(t?`<p>${Ts(t)}</p>`:""),s.className=i?"small show":"show",Ul=e}function jo(n,t,e){if(D.sim)return;let i=document.createElement("div");i.className="toast",i.innerHTML=`<i style="color:${e||"#f2c14e"}">${Xr(t)}</i><span>${Ts(n)}</span>`;let s=Gt("toasts");for(s.appendChild(i);s.children.length>1;)s.firstChild.remove();setTimeout(()=>i.classList.add("out"),1500),setTimeout(()=>i.remove(),1900)}function Lx(){Gt("skills").innerHTML=bd.filter(n=>Be(n)).map(n=>`<div class="chip" ${n==="shield"?'id="ward"':""} title="${Ts(Di[n].name)}" style="--c:${Di[n].color}">${Xr(n)}<b>${Be(n)}</b></div>`).join("")}function Vu(){let{type:n,lvl:t}=A.weapon;Gt("weaponCard").innerHTML=`<div class="chip" title="${Ts(Kn[n].name)}">${Xr(n)}<b>${t}</b></div>`}var na={};function ud(n,t){na[n]!==t&&(na[n]=t,Gt(n).textContent=t)}function Nu(n,t){let e=(t*100).toFixed(1)+"%";na[n]!==e&&(na[n]=e,Gt(n).style.width=e)}function Nx(n){return n=Math.floor(n),`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`}function zS(n){Nu("hpFill",A.hp/A.maxHp),ud("hpTxt",Math.ceil(A.hp)),ud("waveTxt",`Wave ${Math.max(1,D.wave)} / ${ci.length}`);let t=D.queue.length+Li.length+Gl().length+(D.bossSpawned?0:1);Nu("waveFill",D.waveTotal?1-t/D.waveTotal:0);let e=Gt("ward");e&&e.classList.toggle("ready",A.shieldReady),Nu("dashFill",1-A.dashCd/1.1);let i=(1-A.dashCd/1.1).toFixed(2);na.dp!==i&&(na.dp=i,Gt("dashBtn").style.setProperty("--p",i),Gt("dashBtn").classList.toggle("wait",A.dashCd>0));let s=D.boss&&!D.boss.dying?D.boss:null;Gt("boss").hidden=!s||Ul>0,s&&(ud("bossName",s.def.name),Nu("bossFill",Math.max(0,s.hp/s.maxHp))),Ul>0&&(Ul-=n,Ul<=0&&(Gt("banner").className="")),Gt("hud").classList.toggle("low",A.hp/A.maxHp<.3)}function kS(){let n=Ou(Px()).slice(0,3).map(t=>({kind:"skill",key:t}));for(A.weapon.lvl<Bu&&(n.length<3||Math.random()<.35)&&(n.length>=3&&n.pop(),n.push({kind:"temper"}));n.length<3;)n.push({kind:"feast"});return Ou(n)}function GS(){D.phase="boon",D.boonChoices=kS(),!D.sim&&(Gt("boonCards").innerHTML=D.boonChoices.map((n,t)=>{let e,i,s,r,o;if(n.kind==="skill"){let a=n.key,l=Be(a);e=Di[a].name,i=Di[a].desc(l+1),s=l?`Lv ${l} \u2192 ${l+1}`:"New",r=Di[a].color,o=a}else n.kind==="temper"?(e="Temper "+Kn[A.weapon.type].name,i=`+22% weapon damage and faster attacks (Lv ${A.weapon.lvl} \u2192 ${A.weapon.lvl+1}).`,s="Weapon",r="#f2c14e",o="temper"):(e="Feast",i="Fully restore your health.",s="Heal",r="#ff8fb1",o="feast");return`<button class="card" id="boon${t}" style="--c:${r}"><i>${Xr(o)}</i><b>${Ts(e)}</b><em>${Ts(s)}</em><p>${Ts(i)}</p></button>`}).join(""),D.boonChoices.forEach((n,t)=>{Gt("boon"+t).onclick=()=>Gu(t)}),Qt.jingle("boon"),Gt("boonTitle").textContent="Choose a boon",Ps("boon"),document.body.classList.contains("touch")||setTimeout(()=>Gt("boon0")&&Gt("boon0").focus({preventScroll:!0}),50))}function Gu(n){if(D.phase!=="boon")return;let t=D.boonChoices[n];t&&(Vt("tap"),t.kind==="skill"?Rd(t.key):t.kind==="temper"?(A.weapon.lvl=Math.min(Bu,A.weapon.lvl+1),Yr(),Vu(),jo(`${Kn[A.weapon.type].name} Lv ${A.weapon.lvl}`,A.weapon.type)):(qr(A.maxHp),Vt("heal")),Ps(null),Cd())}function Pd(){let n=bd.filter(t=>Be(t)).map(t=>`<span class="chip" style="--c:${Di[t].color}">${Xr(t)}<b>${Be(t)}</b></span>`).join("");return`<div class="stats"><div><b>${Math.min(D.wave,ci.length)}</b><span>wave</span></div><div><b>${D.kills}</b><span>kills</span></div><div><b>${Nx(D.time)}</b><span>time</span></div><div><b>${D.dmgDealt.toLocaleString()}</b><span>damage</span></div></div>
  <div class="build"><span class="chip">${Xr(A.weapon.type)}<b>${A.weapon.lvl}</b></span>${n}</div>`}function HS(){D.phase="over",D.checkpoint=D.checkpoint||null,Qt.song("defeat",{wait:3.2,fade:.5}),Qt.jingle("lose"),Id();let n=D.run;setTimeout(()=>{D.phase!=="over"||D.run!==n||(Gt("overTitle").textContent="You have fallen",Gt("overSub").textContent=`The horde broke through on wave ${D.wave}.`,Gt("overStats").innerHTML=Pd(),Gt("retryWave").hidden=!D.checkpoint||D.checkpoint.wave<=1,D.checkpoint&&(Gt("retryWave").textContent=`Retry wave ${D.checkpoint.wave}`),Gt("over").classList.remove("win"),Ps("over"),Gt("hud").hidden=!0)},1100)}function Fx(){D.phase="won",ul("dawn"),Qt.song("dawn",{wait:3.6,fade:.4}),Qt.jingle("win"),D.checkpoint=null,Id(!0);for(let t=0;t<6;t++)li(t*.25,()=>Xn(A.x+Se(-4,4),3,A.z+Se(-4,4),[16765286,16748465,8377343,8183971],30,7,.18,1.4,8,9));for(let t=0;t<9;t++)li(.2+t*.28,()=>{let e=A.x+Se(-7,7),i=A.z-Se(1,8),s=Se(5,8),r=Qo([16765286,16740256,7325951,8183971]);Ne("spark",e,s,i,r,46,9,.26,1.3,2.5,5),Vt("firework",e,i),dl(e,s,i,r,7,.3),Zs(e,s,i,r,120,.5)});let n=D.run;setTimeout(()=>{D.phase!=="won"||D.run!==n||(Gt("overTitle").textContent="The village is saved",Gt("overSub").textContent="All ten waves defeated, Golem King included.",Gt("overStats").innerHTML=Pd(),Gt("retryWave").hidden=!0,Gt("over").classList.add("win"),Ps("over"),Gt("hud").hidden=!0)},1800)}function ia(n){Cs()&&(D.paused=n??!D.paused,D.paused&&Vt("open"),D.paused?(Gt("pauseBuild").innerHTML=Pd(),Ps("pause")):Ps(null))}function Ux(){Dx(),ul("golden"),Qt.song("title"),D.run++,D.phase="title",D.paused=!1,Gt("hud").hidden=!0,A.x=0,A.z=8,A.face=0,A.moveAmt=0,A.skills={},Md(),A.weapon={type:D.startWeapon,lvl:1},Yr(),Dd(),Ps("title")}function Id(n){let t={wave:Math.min(D.wave,ci.length),won:!!n,kills:D.kills,time:Math.round(D.time)},e=D.best;(!e||t.won>e.won||t.won===e.won&&t.wave>e.wave||n&&e.won&&t.time<e.time)&&(D.best=t);try{localStorage.setItem("lanternfall.best",JSON.stringify(D.best))}catch{}}function Dd(){let n=D.best;Gt("bestTxt").textContent=n?n.won?`Best: village saved in ${Nx(n.time)}`:`Best: reached wave ${n.wave}`:"";let t=D.checkpoint;Gt("continueBtn").hidden=!(t&&t.wave>1),t&&(Gt("continueBtn").textContent=`Continue from wave ${t.wave}`),document.querySelectorAll(".wpick").forEach(e=>e.classList.toggle("on",e.dataset.w===D.startWeapon))}window.addEventListener("keydown",n=>{if(n.code==="Escape"||n.code==="KeyP"){ia();return}if(n.code==="KeyM"){VS();return}if(D.phase==="boon"&&["Digit1","Digit2","Digit3"].includes(n.code)){Gu(+n.code.slice(-1)-1);return}if(D.phase==="title"&&n.code==="Enter"&&document.activeElement===document.body){$r(D.startWeapon);return}(n.code==="Space"||n.code==="ShiftLeft"||n.code==="ShiftRight")&&Cs()&&!D.paused&&(n.preventDefault(),Td()),["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&($i.add(n.code),Cs()&&n.preventDefault())});window.addEventListener("keyup",n=>$i.delete(n.code));window.addEventListener("blur",()=>{$i.clear(),dn.active=!1,Gt("stick").hidden=!0,Cs()&&!D.sim&&ia(!0)});document.addEventListener("visibilitychange",()=>{document.hidden&&Cs()&&!D.sim&&ia(!0)});var Uu=Gt("stick"),Ox=Gt("knob");ss.addEventListener("pointerdown",n=>{if(!(n.pointerType==="mouse"||dn.active||!Cs())){dn.active=!0,dn.id=n.pointerId,dn.ox=n.clientX,dn.oy=n.clientY,dn.dx=dn.dy=0,Uu.hidden=!1,Uu.style.left=n.clientX+"px",Uu.style.top=n.clientY+"px",Ox.style.transform="translate(-50%,-50%)";try{ss.setPointerCapture(n.pointerId)}catch{}}});ss.addEventListener("pointermove",n=>{if(!dn.active||n.pointerId!==dn.id)return;let t=n.clientX-dn.ox,e=n.clientY-dn.oy,i=Math.hypot(t,e),s=48;i>s&&(t*=s/i,e*=s/i),dn.dx=t/s,dn.dy=e/s,Ox.style.transform=`translate(calc(-50% + ${t}px), calc(-50% + ${e}px))`});var Bx=n=>{n.pointerId===dn.id&&(dn.active=!1,dn.dx=dn.dy=0,Uu.hidden=!0)};ss.addEventListener("pointerup",Bx);ss.addEventListener("pointercancel",Bx);Gt("dashBtn").addEventListener("pointerdown",n=>{n.preventDefault(),Td()});function Wu(){for(let[n,t]of[[".muteBtn","sfx"],[".musicBtn","music"]])document.querySelectorAll(n).forEach(e=>{e.lastElementChild.textContent=Qt.opt[t]?"On":"Off",e.setAttribute("aria-pressed",String(Qt.opt[t]))})}function VS(){let n=!(Qt.opt.sfx||Qt.opt.music);Qt.set("sfx",n),Qt.set("music",n),Wu()}document.querySelectorAll(".wpick").forEach(n=>n.addEventListener("click",()=>{Vt("equip",void 0,0,{vol:.6}),D.startWeapon=n.dataset.w,A.weapon={type:n.dataset.w,lvl:1},Yr(),Dd()}));Gt("startBtn").addEventListener("click",()=>{Vt("tap"),$r(D.startWeapon)});Gt("continueBtn").addEventListener("click",()=>{Vt("tap");let n=D.checkpoint;$r(n.weapon.type,n)});Gt("resumeBtn").addEventListener("click",()=>{Vt("tap"),ia(!1)});Gt("restartBtn").addEventListener("click",()=>{Vt("tap"),D.paused=!1,$r(D.startWeapon)});Gt("quitBtn").addEventListener("click",()=>{Vt("tap"),Ux()});Gt("pauseBtn").addEventListener("click",()=>ia());Gt("againBtn").addEventListener("click",()=>{Vt("tap"),$r(D.startWeapon)});Gt("retryWave").addEventListener("click",()=>{Vt("tap");let n=D.checkpoint;n&&$r(n.weapon.type,n)});Gt("titleBtn").addEventListener("click",()=>{Vt("tap"),Ux()});document.querySelectorAll(".muteBtn").forEach(n=>n.addEventListener("click",()=>{Qt.set("sfx",!Qt.opt.sfx),Wu(),Vt("tap")}));document.querySelectorAll(".musicBtn").forEach(n=>n.addEventListener("click",()=>{Vt("tap"),Qt.set("music",!Qt.opt.music),Wu()}));if("IntersectionObserver"in window){let n=Gt("probe"),t=0,e=new IntersectionObserver(s=>{let r=s[s.length-1],o=r.intersectionRect;if(!o.height)return;let a=Math.round(Math.max(0,r.boundingClientRect.bottom-o.bottom)),l=a>4&&a<window.innerHeight*.4?a:0;l!==t&&(t=l,document.documentElement.style.setProperty("--cut",l+"px"))},{threshold:[...Array(101)].map((s,r)=>r/100)}),i=()=>{e.unobserve(n),e.observe(n)};i(),window.addEventListener("resize",i),setInterval(i,2e3)}window.matchMedia&&window.matchMedia("(pointer: coarse)").matches&&document.body.classList.add("touch");function WS(n){(D.phase==="boon"||D.phase==="over"||D.phase==="won")&&Qe.length&&vd(n,D.titleT)}function _d(n){if(D.titleT+=n,!D.sim&&(xg(n,D.titleT),Math.random()<n*5)){let e=Qo(dg);Math.hypot(e.x-Si.x,e.z-Si.z)<34&&Ne("smoke",e.x,e.y,e.z,13617348,1,.12,1.3,3.2,1,0,0,.7,0)}if(D.phase==="title"){hd(n),pu(n),pl(n);return}if(D.paused)return;if(D.phase!=="intro"&&D.phase!=="fight"&&WS(n),D.phase==="boon"||D.phase==="over"||D.phase==="won"){pu(n),pl(n),vx(D.phase==="won"?n:0),hd(n),D.phase!=="over"&&xx(n,!0);return}let t=D.time;D.time+=n,vx(n),MS(n),SS(n,t),US(n),yn.t-=n,yn.t<=0&&(yn.t=.2,ES()),PS(n,t),_S(n),yS(n),OS(n),xx(n,D.phase==="cleared"),FS(n),D.sim?vd(n,t):(vd(n,t),hd(n),pu(n),pl(n))}var Fu=0,_x="";function XS(n){let t=Cs()&&!D.paused,e=t&&A.hp>0&&A.hp/A.maxHp<.3;Qt.ear(Si.x,Si.z),Qt.cover(D.paused||D.phase==="boon"),Qt.intensity(!t||D.phase==="cleared"?0:D.boss?1:D.phase==="intro"?.2:.2+Math.min(1,Gl().length/(6+D.wave*1.6))*.8);let i=D.phase==="title"?"golden":D.phase==="won"?"dawn":A0[Math.min(D.wave,ci.length)];i!==_x&&(_x=i,Qt.mood(i)),e?(Fu-=n,Fu<=0&&(Fu=.55+1.6*A.hp/A.maxHp,Vt("heartbeat"))):Fu=0}var fd=new U,dd=new U,yx=new U,bx=new U,qS=(()=>{let n=0,t=-1;for(let e=-.9;e<=.9;e+=.1){let i=9;for(let s of Vn)for(let r=-.3;r<=.31;r+=.15)for(let o=2;o<=10;o++)i=Math.min(i,Math.hypot(Math.sin(e+r)*o-1.5-s.x,8+Math.cos(e+r)*o-s.z)-s.r*(s.r<1.3?2.6:1));i-=Math.abs(e)*.5,i>t&&(t=i,n=e)}return n})(),er=1;function zx(n){let t=D.phase==="title",e=rn.aspect;if(t)Si.set(A.x,0,A.z);else{let s=1-Math.exp(-8*n);Si.x=_e(Si.x,A.x,s),Si.z=_e(Si.z,A.z,s)}let i=e<.9?1.45:e<1.3?1.15:1;if(fd.copy(Si).addScaledVector(rS,i),dd.set(Si.x,.8,Si.z),er=Hu(er+(t?1:-1)*n/1.3,0,1),D.phase!=="intro"&&!t&&(er=0),er>0){let s=Math.sin(D.titleT*.11)*.2+qS,r=e<.9?10.5:7.6,o=e<.9?0:-1.75*Math.min(1.25,e/1.6),a=e<.9?-1.1:0,l=Math.sin(s),c=Math.cos(s),h=er*er*(3-2*er);yx.set(A.x+l*r+c*o,2.3+Math.sin(D.titleT*.17)*.25,A.z+c*r-l*o),bx.set(A.x+c*o,1.65+a,A.z-l*o),fd.lerp(yx,h),dd.lerp(bx,h)}if(rn.position.copy(fd),D.shake>0&&(D.shake=Math.max(0,D.shake-n*1.8),!oS)){let s=D.shake*D.shake*.8,r=D.titleT*47;rn.position.x+=Math.sin(r)*s,rn.position.y+=Math.sin(r*1.3+1)*s,rn.position.z+=Math.cos(r*.9)*s}rn.lookAt(dd),rn.updateMatrixWorld(),rg(D.paused?0:n,A,Si,er<.5),Ci.hurt.value=_e(Ci.hurt.value,Cs()&&A.hp/A.maxHp<.3?.28+Math.sin(D.titleT*5)*.1:0,.1),Pg(ss.height),dS(n),t||zS(n),XS(n),T0()}var yd=performance.now();function kx(n){requestAnimationFrame(kx);let t=n-yd,e=Math.min(.05,Math.max(0,t/1e3));if(yd=n,!(D.sim||document.hidden)){jm(t);try{let i=e;D.hitStop>0&&(D.hitStop-=e,i*=.1),_d(i),zx(e)}catch(i){D.errors++,console.error(i)}}}var pd=["auto","low","medium","high","ultra"],YS=n=>n[0].toUpperCase()+n.slice(1);function $S(){document.querySelectorAll(".gfxBtn").forEach(n=>{n.lastElementChild.textContent=YS(un.mode)})}un.onChange.push($S);document.querySelectorAll(".gfxBtn").forEach(n=>n.addEventListener("click",()=>{Vt("tap"),iu(pd[(pd.indexOf(un.mode)+1)%pd.length])}));function Mx(n){try{let t=JSON.parse(localStorage.getItem("lanternfall.best")||"null");t&&(D.best=t)}catch{}n&&n.checkpoint&&n.checkpoint.wave&&(D.checkpoint=n.checkpoint),n&&n.startWeapon&&Kn[n.startWeapon]&&(D.startWeapon=n.startWeapon),A.weapon={type:D.startWeapon,lvl:1},Yr(),Dd(),Ps("title"),Wu(),Qt.onState=t=>{Gt("soundNote").hidden=!t,Gt("soundNote").textContent=t?`Sound is blocked here (${t}). Tap again, or open the game in Safari.`:""},Qt.init(()=>D.sim),og(),Ze.compile(Ot,rn),Gt("loading").remove(),requestAnimationFrame(t=>{yd=t,kx(t)})}window.claude?.hot?.snapshot?.(()=>({checkpoint:D.phase==="won"?null:D.checkpoint,startWeapon:D.startWeapon}));window.claude?.hot?.ready?window.claude.hot.ready(Mx):Mx(window.claude?.hot?.data??{});window.__game={audio:Qt,S:D,P:A,WAVES:ci,WEAPONS:Kn,SKILLS:Di,scene:Ot,camera:rn,draw:T0,hero:Qn,dragon:pe,get enemies(){return Qe},get pickups(){return Rs},get pproj(){return As},get eproj(){return Zi},get fxs(){return on.fxs},get teles(){return ir},get pending(){return Li},get timers(){return nr},sceneCount:()=>Ot.children.length,start:(n="sword",t)=>$r(n,t),sim(n,{bot:t=!0,god:e=!0,autoBoon:i=!0,step:s=1/60,fx:r=!1}={}){D.bot=t,D.god=e,D.sim=!r;let o=Math.round(n/s),a=0;try{for(;a<o&&(D.phase==="boon"&&i&&Gu(Math.floor(Math.random()*D.boonChoices.length)),!(D.phase==="won"||D.phase==="over"||D.phase==="title"));a++)_d(s)}finally{D.sim=!1,D.bot=!1,Qt.sync()}return{phase:D.phase,wave:D.wave,steps:a,enemies:Qe.length,hp:A.hp}},give(n,t=1){for(let e=0;e<t;e++)Rd(n)},giveWeapon(n,t=1){A.weapon={type:n,lvl:t},Yr(),Vu()},dropWeapon:n=>Jo(A.x+1.5,A.z,n),dropSkill:n=>Fl(A.x+1.2,A.z,n),spawn:(n,t=!1)=>{let[e,i]=zu(5,7);return Ex(n,e,i,{elite:t})},jumpWave(n){D.boss=null,D.wave=n-1,D.queue=[],Li.forEach(Ed),Li=[],Qe.forEach(wd),Qe=[],Cd()},killAll(){Gl().forEach(n=>sr(n,1e9,0,0,1))},setQuality:iu,setMood:ul,Q:un,info:()=>({...Ze.info.render,geometries:Ze.info.memory.geometries,textures:Ze.info.memory.textures,programs:Ze.info.programs.length,tier:un.tier}),chooseBoon:Gu,togglePause:ia,tryDash:Td,update:_d,render:()=>zx(1/60),hurt:Vl};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
