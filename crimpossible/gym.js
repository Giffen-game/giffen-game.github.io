var GYM=(()=>{var al=Object.defineProperty;var cd=Object.getOwnPropertyDescriptor;var hd=Object.getOwnPropertyNames;var ud=Object.prototype.hasOwnProperty;var dd=(i,t)=>{for(var e in t)al(i,e,{get:t[e],enumerable:!0})},fd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of hd(t))!ud.call(i,s)&&s!==e&&al(i,s,{get:()=>t[s],enumerable:!(n=cd(t,s))||n.enumerable});return i};var pd=i=>fd(al({},"__esModule",{value:!0}),i);var M_={};dd(M_,{makeScene:()=>y_});var Ph=0,Hl=1,Lh=2;var Zi=1,Dh=2,Cs=3,Oi=0,$e=1,ln=2,Ji=0,Is=1,Wl=2,Xl=3,ql=4,Nh=5;var $i=100,Uh=101,Fh=102,Oh=103,Bh=104,zh=200,kh=201,Gh=202,Vh=203,Yl=204,Zl=205,Hh=206,Wh=207,Xh=208,qh=209,Yh=210,Zh=211,Jh=212,$h=213,Kh=214,pa=0,ma=1,ga=2,gs=3,_a=4,xa=5,va=6,ya=7,no=0,Qh=1,jh=2,oi=0,Jl=1,$l=2,Kl=3,Ql=4,jl=5,tc=6,ec=7;var nc=300,yi=301,Bi=302,xr=303,vr=304,_s=1e3,ti=1001,Ma=1002,ke=1003,io=1004;var ic=1005;var dn=1006,tu=1007;var Ki=1008;var gn=1009,sc=1010,rc=1011,Ps=1012,so=1013,Yn=1014,_n=1015,Zn=1016,ro=1017,ao=1018,Qi=1020,ac=35902,oc=35899,lc=1021,cc=1022,Jn=1023,ni=1026,li=1027,hc=1028,oo=1029,zi=1030,lo=1031;var co=1033,yr=33776,Mr=33777,Sr=33778,br=33779,ho=35840,uo=35841,fo=35842,po=35843,mo=36196,go=37492,_o=37496,xo=37488,vo=37489,Tr=37490,yo=37491,Mo=37808,So=37809,bo=37810,To=37811,Ao=37812,wo=37813,Eo=37814,Ro=37815,Co=37816,Io=37817,Po=37818,Lo=37819,Do=37820,No=37821,Uo=36492,Fo=36494,Oo=36495,Bo=36283,zo=36284,Ar=36285,ko=36286;var Zs=2300,Sa=2301,ua=2302,Ul=2303,Fl=2400,Ol=2401,Bl=2402;var eu=3200;var Go=0,nu=1,Mi="",Je="srgb",Js="srgb-linear",$s="linear",Te="srgb";var da=7680;var iu=519,su=512,ru=513,au=514,uc=515,ou=516,lu=517,dc=518,fc=519,cu=35044;var pc="300 es",Ln=2e3,xs=2001;function md(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gd.Float16Array=Float16Array);function _d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hu(){let i=Ks("canvas");return i.style.display="block",i}var $c={},vs=null;function mc(...i){let t="THREE."+i.shift();vs?vs("log",t,...i):console.log(t,...i)}function uu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=uu(i);let t="THREE."+i.shift();if(vs)vs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=uu(i);let t="THREE."+i.shift();if(vs)vs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ei(...i){let t=i.join(" ");t in $c||($c[t]=!0,Kt(...i))}function du(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fu={[pa]:pa,[ga]:va,[_a]:_a,[gs]:xa,[ma]:ma,[va]:ga,[ya]:ya,[xa]:gs},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fa=Math.PI/180,ba=180/Math.PI;function wr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function xd(i,t){return(i%t+t)%t}function ol(i,t,e){return(1-e)*i+e*t}function Vo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Sc=class Sc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sc.prototype.isVector2=!0;var Zt=Sc,si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],g=n[s+3],u=r[a+0],p=r[a+1],d=r[a+2],y=r[a+3];if(g!==y||l!==u||c!==p||h!==d){let _=l*u+c*p+h*d+g*y;_<0&&(u=-u,p=-p,d=-d,y=-y,_=-_);let m=1-o;if(_<.9995){let A=Math.acos(_),L=Math.sin(A);m=Math.sin(m*A)/L,o=Math.sin(o*A)/L,l=l*m+u*o,c=c*m+p*o,h=h*m+d*o,g=g*m+y*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+d*o,g=g*m+y*o;let A=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=A,c*=A,h*=A,g*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],g=r[a],u=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+h*g+l*p-c*u,t[e+1]=l*d+h*u+c*g-o*p,t[e+2]=c*d+h*p+o*u-l*g,t[e+3]=h*d-o*g-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),g=o(r/2),u=l(n/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=u*h*g+c*p*d,this._y=c*p*g-u*h*d,this._z=c*h*d+u*p*g,this._w=c*h*g-u*p*d;break;case"YXZ":this._x=u*h*g+c*p*d,this._y=c*p*g-u*h*d,this._z=c*h*d-u*p*g,this._w=c*h*g+u*p*d;break;case"ZXY":this._x=u*h*g-c*p*d,this._y=c*p*g+u*h*d,this._z=c*h*d+u*p*g,this._w=c*h*g-u*p*d;break;case"ZYX":this._x=u*h*g-c*p*d,this._y=c*p*g+u*h*d,this._z=c*h*d-u*p*g,this._w=c*h*g+u*p*d;break;case"YZX":this._x=u*h*g+c*p*d,this._y=c*p*g+u*h*d,this._z=c*h*d-u*p*g,this._w=c*h*g-u*p*d;break;case"XZY":this._x=u*h*g-c*p*d,this._y=c*p*g-u*h*d,this._z=c*h*d+u*p*g,this._w=c*h*g+u*p*d;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],g=e[10],u=n+o+g;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>g){let p=2*Math.sqrt(1+n-o-g);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>g){let p=2*Math.sqrt(1+o-n-g);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+g-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bc=class bc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+l*c+a*g-o*h,this.y=n+l*h+o*c-r*g,this.z=s+l*g+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bc.prototype.isVector3=!0;var H=bc,ll=new H,Kc=new si,Tc=class Tc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],g=n[7],u=n[2],p=n[5],d=n[8],y=s[0],_=s[3],m=s[6],A=s[1],L=s[4],w=s[7],C=s[2],b=s[5],f=s[8];return r[0]=a*y+o*A+l*C,r[3]=a*_+o*L+l*b,r[6]=a*m+o*w+l*f,r[1]=c*y+h*A+g*C,r[4]=c*_+h*L+g*b,r[7]=c*m+h*w+g*f,r[2]=u*y+p*A+d*C,r[5]=u*_+p*L+d*b,r[8]=u*m+p*w+d*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],g=h*a-o*c,u=o*l-h*r,p=c*r-a*l,d=e*g+n*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return t[0]=g*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cl.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Tc.prototype.isMatrix3=!0;var ae=Tc,cl=new ae,Qc=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jc=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:$s,toXYZ:Qc,fromXYZ:jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Qc,fromXYZ:jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var pe=Md();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=Ks("canvas")),ns.width=t.width,ns.height=t.height;let s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sd=0,ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hl(s[a].image)):r.push(hl(s[a]))}else r=hl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var bd=0,ul=new H,fn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=dn,a=Ki,o=Jn,l=gn,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=wr(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=nc;fn.DEFAULT_ANISOTROPY=1;var Ac=class Ac{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],g=l[8],u=l[1],p=l[5],d=l[9],y=l[2],_=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(g-y)<.01&&Math.abs(d-_)<.01){if(Math.abs(h+u)<.1&&Math.abs(g+y)<.1&&Math.abs(d+_)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,w=(p+1)/2,C=(m+1)/2,b=(h+u)/4,f=(g+y)/4,T=(d+_)/4;return L>w&&L>C?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=b/n,r=f/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=f/r,s=T/r),this.set(n,s,r,e),this}let A=Math.sqrt((_-d)*(_-d)+(g-y)*(g-y)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(_-d)/A,this.y=(g-y)/A,this.z=(u-h)/A,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ac.prototype.isVector4=!0;var Ce=Ac,Aa=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var eo=class eo{constructor(t,e,n,s,r,a,o,l,c,h,g,u,p,d,y,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,g,u,p,d,y,_)}set(t,e,n,s,r,a,o,l,c,h,g,u,p,d,y,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=g,m[14]=u,m[3]=p,m[7]=d,m[11]=y,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),a=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*g,d=o*h,y=o*g;e[0]=l*h,e[4]=-l*g,e[8]=c,e[1]=p+d*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*g,d=c*h,y=c*g;e[0]=u+y*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*g,e[5]=a*h,e[9]=-o,e[2]=p*o-d,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*g,d=c*h,y=c*g;e[0]=u-y*o,e[4]=-a*g,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*g,d=o*h,y=o*g;e[0]=l*h,e[4]=d*c-p,e[8]=u*c+y,e[1]=l*g,e[5]=y*c+u,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,d=o*l,y=o*c;e[0]=l*h,e[4]=y-u*g,e[8]=d*g+p,e[1]=g,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*g+d,e[10]=u-y*g}else if(t.order==="XZY"){let u=a*l,p=a*c,d=o*l,y=o*c;e[0]=l*h,e[4]=-g,e[8]=c*h,e[1]=u*g+y,e[5]=a*h,e[9]=p*g-d,e[2]=d*g-p,e[6]=o*h,e[10]=y*g+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Td,t,Ad)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),bi.crossVectors(n,Mn),bi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),bi.crossVectors(n,Mn)),bi.normalize(),Dr.crossVectors(Mn,bi),s[0]=bi.x,s[4]=Dr.x,s[8]=Mn.x,s[1]=bi.y,s[5]=Dr.y,s[9]=Mn.y,s[2]=bi.z,s[6]=Dr.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],g=n[5],u=n[9],p=n[13],d=n[2],y=n[6],_=n[10],m=n[14],A=n[3],L=n[7],w=n[11],C=n[15],b=s[0],f=s[4],T=s[8],F=s[12],D=s[1],W=s[5],V=s[9],O=s[13],Y=s[2],it=s[6],ht=s[10],tt=s[14],mt=s[3],nt=s[7],ot=s[11],Ct=s[15];return r[0]=a*b+o*D+l*Y+c*mt,r[4]=a*f+o*W+l*it+c*nt,r[8]=a*T+o*V+l*ht+c*ot,r[12]=a*F+o*O+l*tt+c*Ct,r[1]=h*b+g*D+u*Y+p*mt,r[5]=h*f+g*W+u*it+p*nt,r[9]=h*T+g*V+u*ht+p*ot,r[13]=h*F+g*O+u*tt+p*Ct,r[2]=d*b+y*D+_*Y+m*mt,r[6]=d*f+y*W+_*it+m*nt,r[10]=d*T+y*V+_*ht+m*ot,r[14]=d*F+y*O+_*tt+m*Ct,r[3]=A*b+L*D+w*Y+C*mt,r[7]=A*f+L*W+w*it+C*nt,r[11]=A*T+L*V+w*ht+C*ot,r[15]=A*F+L*O+w*tt+C*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],g=t[6],u=t[10],p=t[14],d=t[3],y=t[7],_=t[11],m=t[15],A=l*p-c*u,L=o*p-c*g,w=o*u-l*g,C=a*p-c*h,b=a*u-l*h,f=a*g-o*h;return e*(y*A-_*L+m*w)-n*(d*A-_*C+m*b)+s*(d*L-y*C+m*f)-r*(d*w-y*b+_*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],g=t[9],u=t[10],p=t[11],d=t[12],y=t[13],_=t[14],m=t[15],A=e*o-n*a,L=e*l-s*a,w=e*c-r*a,C=n*l-s*o,b=n*c-r*o,f=s*c-r*l,T=h*y-g*d,F=h*_-u*d,D=h*m-p*d,W=g*_-u*y,V=g*m-p*y,O=u*m-p*_,Y=A*O-L*V+w*W+C*D-b*F+f*T;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let it=1/Y;return t[0]=(o*O-l*V+c*W)*it,t[1]=(s*V-n*O-r*W)*it,t[2]=(y*f-_*b+m*C)*it,t[3]=(u*b-g*f-p*C)*it,t[4]=(l*D-a*O-c*F)*it,t[5]=(e*O-s*D+r*F)*it,t[6]=(_*w-d*f-m*L)*it,t[7]=(h*f-u*w+p*L)*it,t[8]=(a*V-o*D+c*T)*it,t[9]=(n*D-e*V-r*T)*it,t[10]=(d*b-y*w+m*A)*it,t[11]=(g*w-h*b-p*A)*it,t[12]=(o*F-a*W-l*T)*it,t[13]=(e*W-n*F+s*T)*it,t[14]=(y*L-d*C-_*A)*it,t[15]=(h*C-g*L+u*A)*it,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,g=o+o,u=r*c,p=r*h,d=r*g,y=a*h,_=a*g,m=o*g,A=l*c,L=l*h,w=l*g,C=n.x,b=n.y,f=n.z;return s[0]=(1-(y+m))*C,s[1]=(p+w)*C,s[2]=(d-L)*C,s[3]=0,s[4]=(p-w)*b,s[5]=(1-(u+m))*b,s[6]=(_+A)*b,s[7]=0,s[8]=(d+L)*f,s[9]=(_-A)*f,s[10]=(1-(u+y))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,h=1/o,g=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=g,kn.elements[9]*=g,kn.elements[10]*=g,e.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,h=2*r/(e-t),g=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),d,y;if(l)d=r/(a-r),y=a*r/(a-r);else if(o===Ln)d=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===xs)d=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=g,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,h=2/(e-t),g=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),d,y;if(l)d=1/(a-r),y=a/(a-r);else if(o===Ln)d=-2/(a-r),y=-(a+r)/(a-r);else if(o===xs)d=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=g,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};eo.prototype.isMatrix4=!0;var le=eo,is=new H,kn=new le,Td=new H(0,0,0),Ad=new H(1,1,1),bi=new H,Dr=new H,Mn=new H,th=new le,eh=new si,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],g=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-g,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wd=0,nh=new H,ss=new si,di=new le,Nr=new H,Gs=new H,Ed=new H,Rd=new si,ih=new H(1,0,0),sh=new H(0,1,0),rh=new H(0,0,1),ah={type:"added"},Cd={type:"removed"},rs={type:"childadded",child:null},dl={type:"childremoved",child:null},fl=!0,pl=!0,sn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new xi,n=new si,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new ae}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=fl,this.matrixWorldAutoUpdate=pl,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Gs,Nr,this.up):di.lookAt(Nr,Gs,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(di),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),rs.child=t,this.dispatchEvent(rs),rs.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),dl.child=t,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,Ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),g=a(t.shapes),u=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pl=t}};sn.DEFAULT_UP=new H(0,1,0);var Re=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Id={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let _=e.getJointPose(y,n),m=this._getHandJoint(c,y);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],u=h.position.distanceTo(g.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Hi={h:0,s:0,l:0};function ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=xd(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ml(a,r,t+1/3),this.g=ml(a,r,t),this.b=ml(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return pe.workingToColorSpace(on.copy(this),t),Math.round(de(on.r*255,0,255))*65536+Math.round(de(on.g*255,0,255))*256+Math.round(de(on.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Je){pe.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(Hi),Gn.s===0&&(Gn.h=Hi.h),Hi.s===0&&(Hi.h=Gn.h);let n=ol(Gn.h,Hi.h,e),s=ol(Gn.s,Hi.s,e),r=ol(Gn.l,Hi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new se;se.NAMES=pu;var tr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},er=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new H,fi=new H,gl=new H,pi=new H,as=new H,os=new H,oh=new H,_l=new H,xl=new H,vl=new H,yl=new Ce,Ml=new Ce,Sl=new Ce,Ss=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),fi.subVectors(n,e),gl.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(fi),l=Vn.dot(gl),c=fi.dot(fi),h=fi.dot(gl),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let u=1/g,p=(c*l-o*h)*u,d=(a*h-o*l)*u;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return yl.setScalar(0),Ml.setScalar(0),Sl.setScalar(0),yl.fromBufferAttribute(t,e),Ml.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yl,r.x),a.addScaledVector(Ml,r.y),a.addScaledVector(Sl,r.z),a}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),fi.subVectors(t,e),Vn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Vn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,n),os.subVectors(r,n),_l.subVectors(t,n);let l=as.dot(_l),c=os.dot(_l);if(l<=0&&c<=0)return e.copy(n);xl.subVectors(t,s);let h=as.dot(xl),g=os.dot(xl);if(h>=0&&g<=h)return e.copy(s);let u=l*g-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(as,a);vl.subVectors(t,r);let p=as.dot(vl),d=os.dot(vl);if(d>=0&&p<=d)return e.copy(r);let y=p*c-l*d;if(y<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(os,o);let _=h*d-p*g;if(_<=0&&g-h>=0&&p-d>=0)return oh.subVectors(r,s),o=(g-h)/(g-h+(p-d)),e.copy(s).addScaledVector(oh,o);let m=1/(_+y+u);return a=y*m,o=u*m,e.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vs),Fr.subVectors(this.max,Vs),ls.subVectors(t.a,Vs),cs.subVectors(t.b,Vs),hs.subVectors(t.c,Vs),!bl(Pd,ls,cs,hs,Fr)))return!1;Ti.subVectors(cs,ls),Ai.subVectors(hs,cs),Wi.subVectors(ls,hs);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Wi.z,Wi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Wi.z,0,-Wi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Wi.y,Wi.x,0];return bl(e,ls,cs,hs,Fr)?(Or.crossVectors(Ti,Ai),e=[Or.x,Or.y,Or.z],bl(e,ls,cs,hs,Fr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new H,new H,new H,new H,new H,new H,new H,new H],Hn=new H,Ur=new Ei,ls=new H,cs=new H,hs=new H,Ti=new H,Ai=new H,Wi=new H,Vs=new H,Fr=new H,Or=new H,Xi=new H,Pd=[1,0,0,0,1,0,0,0,1];function bl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ze=new H,Br=new Zt,Ld=0,Xe=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cu,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.array)}};var bs=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ts=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dd=new Ei,Hs=new H,Tl=new H,Ri=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(Tl)),this.expandByPoint(Hs.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nd=0,Pn=new le,Al=new sn,us=new H,Sn=new Ei,Ws=new Ei,Qn=new H,zr=new H,kr=new H,Ge=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?Ts:bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,Sn.min),kr.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(Sn.min,Ws.min),kr.addVectors(Sn.max,Ws.max),Sn.expandByPoint(zr),Sn.expandByPoint(kr)):(Sn.expandByPoint(Ws.min),Sn.expandByPoint(Ws.max))}Sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qn.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),Qn.add(us)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new H,l[F]=new H;let h=new H,g=new H,u=new H,p=new Zt,d=new Zt,y=new Zt,_=new H,m=new H;function A(F,D,W){c[F]=c[D]=c[W]=1,h.fromBufferAttribute(n,F),g.fromBufferAttribute(n,D),u.fromBufferAttribute(n,W),p.fromBufferAttribute(r,F),d.fromBufferAttribute(r,D),y.fromBufferAttribute(r,W),g.sub(h),u.sub(h),d.sub(p),y.sub(p);let V=1/(d.x*y.y-y.x*d.y);isFinite(V)&&(_.copy(g).multiplyScalar(y.y).addScaledVector(u,-d.y).multiplyScalar(V),m.copy(u).multiplyScalar(d.x).addScaledVector(g,-y.x).multiplyScalar(V),o[F].add(_),o[D].add(_),o[W].add(_),l[F].add(m),l[D].add(m),l[W].add(m))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let F=0,D=L.length;F<D;++F){let W=L[F],V=W.start,O=W.count;for(let Y=V,it=Math.min(t.count,V+O);Y<it;Y+=3)A(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let w=new H,C=new H,b=new H,f=new H;function T(F){b.fromBufferAttribute(s,F),f.copy(b);let D=o[F];w.copy(D),w.sub(b.multiplyScalar(b.dot(D))).normalize(),w.lengthSq()===0&&(Math.abs(f.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(f,w).normalize()),C.crossVectors(f,D);let V=C.dot(l[F])<0?-1:1;a.setXYZW(F,w.x,w.y,w.z,V)}for(let F=0,D=n.count;F<D;++F)c[F]&&T(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,g=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){let d=t.getX(u+0),y=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,_),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,_),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,g=o.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let y=0,_=l.length;y<_;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let m=0;m<h;m++)u[d++]=c[p++]}return new Xe(u,h,g)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,g=c.length;h<g;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,u=c.length;g<u;g++){let p=c[g];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],g=r[c];for(let u=0,p=g.length;u<p;u++)h.push(g[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wl=new H,Ud=new H,Fd=new ae,Wn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wl.subVectors(n,e).cross(Ud.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fd.getNormalMatrix(t),s=this.coplanarPoint(wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Od=0,ri=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=Is,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new H,El=new H,Gr=new H,Vr=new H,As=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){El.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(El);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Gr),o=Vr.dot(this.direction),l=-Vr.dot(Gr),c=Vr.lengthSq(),h=Math.abs(1-a*a),g,u,p,d;if(h>0)if(g=a*l-o,u=a*o-l,d=r*h,g>=0)if(u>=-d)if(u<=d){let y=1/h;g*=y,u*=y,p=g*(g+a*u+2*o)+u*(a*g+u+2*l)+c}else u=r,g=Math.max(0,-(a*u+o)),p=-g*g+u*(u+2*l)+c;else u=-r,g=Math.max(0,-(a*u+o)),p=-g*g+u*(u+2*l)+c;else u<=-d?(g=Math.max(0,-(-a*r+o)),u=g>0?-r:Math.min(Math.max(-r,-l),r),p=-g*g+u*(u+2*l)+c):u<=d?(g=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(g=Math.max(0,-(a*r+o)),u=g>0?r:Math.min(Math.max(-r,-l),r),p=-g*g+u*(u+2*l)+c);else u=a>0?-r:r,g=Math.max(0,-(a*u+o)),p=-g*g+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(El).addScaledVector(Gr,u),p}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-u.z)*g,l=(t.max.z-u.z)*g):(o=(t.max.z-u.z)*g,l=(t.min.z-u.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=t.x-a.x,u=t.y-a.y,p=t.z-a.z,d=e.x-a.x,y=e.y-a.y,_=e.z-a.z,m=n.x-a.x,A=n.y-a.y,L=n.z-a.z,w=Math.abs(l),C=Math.abs(c),b=Math.abs(h),f,T,F,D,W,V,O,Y,it,ht,tt,mt;if(w>=C&&w>=b?(F=l,V=g,it=d,mt=m,l>=0?(f=c,T=h,D=u,W=p,O=y,Y=_,ht=A,tt=L):(f=h,T=c,D=p,W=u,O=_,Y=y,ht=L,tt=A)):C>=b?(F=c,V=u,it=y,mt=A,c>=0?(f=h,T=l,D=p,W=g,O=_,Y=d,ht=L,tt=m):(f=l,T=h,D=g,W=p,O=d,Y=_,ht=m,tt=L)):(F=h,V=p,it=_,mt=L,h>=0?(f=l,T=c,D=g,W=u,O=d,Y=y,ht=m,tt=A):(f=c,T=l,D=u,W=g,O=y,Y=d,ht=A,tt=m)),F===0)return null;let nt=f/F,ot=T/F,Ct=1/F,Dt=D-nt*V,Qt=W-ot*V,ct=O-nt*it,Lt=Y-ot*it,kt=ht-nt*mt,Wt=tt-ot*mt,Mt=kt*Lt-Wt*ct,jt=Dt*Wt-Qt*kt,Me=ct*Qt-Lt*Dt;if(s){if(Mt<0||jt<0||Me<0)return null}else if((Mt<0||jt<0||Me<0)&&(Mt>0||jt>0||Me>0))return null;let Xt=Mt+jt+Me;if(Xt===0)return null;let fe=Ct*(Mt*V+jt*it+Me*mt);return(Xt>0?fe<0:fe>0)?null:this.at(fe/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xn=class extends ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=no,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lh=new le,qi=new As,Hr=new Ri,ch=new H,Wr=new H,Xr=new H,qr=new H,hh=new H,uh=new H,dh=new H,Yr=new Zt,Zr=new Zt,Jr=new Zt,Rl=new Ce,$r=new Ce,fh=new H,Kr=new H,Ne=class extends sn{constructor(t=new Ge,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$r.setScalar(0);for(let c=0,h=a.length;c<h;c++){let g=l[c];g!==0&&(Rl.fromBufferAttribute(a[c],e),o?$r.addScaledVector(Rl,g):$r.addScaledVector(Rl.sub(n),g))}n.add($r)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(Hr.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Hr,ch)===null||qi.origin.distanceToSquared(ch)>(t.far-t.near)**2))&&(lh.copy(r).invert(),qi.copy(t.ray).applyMatrix4(lh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,y=u.length;d<y;d++){let _=u[d],m=a[_.materialIndex],A=Math.max(_.start,p.start),L=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let w=A,C=L;w<C;w+=3){let b=o.getX(w),f=o.getX(w+1),T=o.getX(w+2);s=Qr(this,m,t,n,c,h,g,b,f,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let _=d,m=y;_<m;_+=3){let A=o.getX(_),L=o.getX(_+1),w=o.getX(_+2);s=Qr(this,a,t,n,c,h,g,A,L,w),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,y=u.length;d<y;d++){let _=u[d],m=a[_.materialIndex],A=Math.max(_.start,p.start),L=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let w=A,C=L;w<C;w+=3){let b=w,f=w+1,T=w+2;s=Qr(this,m,t,n,c,h,g,b,f,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let _=d,m=y;_<m;_+=3){let A=_,L=_+1,w=_+2;s=Qr(this,a,t,n,c,h,g,A,L,w),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Bd(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Oi,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kr);return c<e.near||c>e.far?null:{distance:c,point:Kr.clone(),object:i}}function Qr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Wr),i.getVertexAttribute("position",l,Xr),i.getVertexAttribute("position",c,qr);let h=Bd(i,t,e,n,Wr,Xr,qr,fh);if(h){let g=new H;Ss.getBarycoord(fh,Wr,Xr,qr,g),s&&(i.getVertexAttribute("uv",o,Yr),i.getVertexAttribute("uv",l,Zr),i.getVertexAttribute("uv",c,Jr),h.uv=new Zt().addScaledVector(Yr,g.x).addScaledVector(Zr,g.y).addScaledVector(Jr,g.z)),r&&(i.getVertexAttribute("uv1",o,Yr),i.getVertexAttribute("uv1",l,Zr),i.getVertexAttribute("uv1",c,Jr),h.uv1=new Zt().addScaledVector(Yr,g.x).addScaledVector(Zr,g.y).addScaledVector(Jr,g.z)),a&&(i.getVertexAttribute("normal",o,hh),i.getVertexAttribute("normal",l,uh),i.getVertexAttribute("normal",c,dh),h.normal=new H().addScaledVector(hh,g.x).addScaledVector(uh,g.y).addScaledVector(dh,g.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};Ss.getNormal(Wr,Xr,qr,u.normal),h.face=u,h.barycoord=g}return h}var Ea=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ke,h=ke,g,u){super(null,a,o,l,c,h,s,r,g,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=new Ri,zd=new Zt(.5,.5),jr=new H,Ci=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],g=r[5],u=r[6],p=r[7],d=r[8],y=r[9],_=r[10],m=r[11],A=r[12],L=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-a,p-h,m-d,C-A).normalize(),s[1].setComponents(c+a,p+h,m+d,C+A).normalize(),s[2].setComponents(c+o,p+g,m+y,C+L).normalize(),s[3].setComponents(c-o,p-g,m-y,C-L).normalize(),n)s[4].setComponents(l,u,_,w).normalize(),s[5].setComponents(c-l,p-u,m-_,C-w).normalize();else if(s[4].setComponents(c-l,p-u,m-_,C-w).normalize(),e===Ln)s[5].setComponents(c+l,p+u,m+_,C+w).normalize();else if(e===xs)s[5].setComponents(l,u,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=zd.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(jr.x=s.normal.x>0?t.max.x:t.min.x,jr.y=s.normal.y>0?t.max.y:t.min.y,jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ph=new le,Ra=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ph.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(ph,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ws=class extends ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ca=new H,Ia=new H,mh=new le,Xs=new As,ta=new Ri,Cl=new H,gh=new H,Pa=class extends sn{constructor(t=new Ge,e=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ca.fromBufferAttribute(e,s-1),Ia.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ca.distanceTo(Ia);t.setAttribute("lineDistance",new ve(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;mh.copy(s).invert(),Xs.copy(t.ray).applyMatrix4(mh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let y=p,_=d-1;y<_;y+=c){let m=h.getX(y),A=h.getX(y+1),L=ea(this,t,Xs,l,m,A,y);L&&e.push(L)}if(this.isLineLoop){let y=h.getX(d-1),_=h.getX(p),m=ea(this,t,Xs,l,y,_,d-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let y=p,_=d-1;y<_;y+=c){let m=ea(this,t,Xs,l,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=ea(this,t,Xs,l,d-1,p,d-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ea(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ca.fromBufferAttribute(o,s),Ia.fromBufferAttribute(o,r),e.distanceSqToSegment(Ca,Ia,Cl,gh)>n)return;Cl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Cl);if(!(c<t.near||c>t.far))return{distance:c,point:gh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var _h=new H,xh=new H,nr=class extends Pa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_h.fromBufferAttribute(e,s),xh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_h.distanceTo(xh);t.setAttribute("lineDistance",new ve(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var La=class extends ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vh=new le,zl=new As,na=new Ri,ia=new H,ir=class extends sn{constructor(t=new Ge,e=new La){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;vh.copy(s).invert(),zl.copy(t.ray).applyMatrix4(vh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,g=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=u,y=p;d<y;d++){let _=c.getX(d);ia.fromBufferAttribute(g,_),yh(ia,_,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(g.count,a.start+a.count);for(let d=u,y=p;d<y;d++)ia.fromBufferAttribute(g,d),yh(ia,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yh(i,t,e,n,s,r,a){let o=zl.distanceSqToPoint(i);if(o<e){let l=new H;zl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sr=class extends fn{constructor(t=[],e=yi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ii=class extends fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends fn{constructor(t,e,n=Yn,s,r,a,o=ke,l=ke,c,h=ni,g=1){if(h!==ni&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:g};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},rr=class extends vi{constructor(t,e=Yn,n=yi,s,r,a=ke,o=ke,l,c=ni){let h={width:t,height:t,depth:1},g=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ar=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ai=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],g=[],u=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(g,2));function d(y,_,m,A,L,w,C,b,f,T,F){let D=w/f,W=C/T,V=w/2,O=C/2,Y=b/2,it=f+1,ht=T+1,tt=0,mt=0,nt=new H;for(let ot=0;ot<ht;ot++){let Ct=ot*W-O;for(let Dt=0;Dt<it;Dt++){let Qt=Dt*D-V;nt[y]=Qt*A,nt[_]=Ct*L,nt[m]=Y,c.push(nt.x,nt.y,nt.z),nt[y]=0,nt[_]=0,nt[m]=b>0?1:-1,h.push(nt.x,nt.y,nt.z),g.push(Dt/f),g.push(1-ot/T),tt+=1}}for(let ot=0;ot<T;ot++)for(let Ct=0;Ct<f;Ct++){let Dt=u+Ct+it*ot,Qt=u+Ct+it*(ot+1),ct=u+(Ct+1)+it*(ot+1),Lt=u+(Ct+1)+it*ot;l.push(Dt,Qt,Lt),l.push(Qt,ct,Lt),mt+=6}o.addGroup(p,mt,F),p+=mt,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Pi=class i extends Ge{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,g=Math.PI/2*t,u=e,p=2*g+u,d=n*2+r,y=s+1,_=new H,m=new H;for(let A=0;A<=d;A++){let L=0,w=0,C=0,b=0;if(A<=n){let F=A/n,D=F*Math.PI/2;w=-h-t*Math.cos(D),C=t*Math.sin(D),b=-t*Math.cos(D),L=F*g}else if(A<=n+r){let F=(A-n)/r;w=-h+F*e,C=t,b=0,L=g+F*u}else{let F=(A-n-r)/n,D=F*Math.PI/2;w=h+t*Math.sin(D),C=t*Math.cos(D),b=t*Math.sin(D),L=g+u+F*g}let f=Math.max(0,Math.min(1,L/p)),T=0;A===0?T=-.5/s:A===d&&(T=.5/s);for(let F=0;F<=s;F++){let D=F/s,W=D*Math.PI*2,V=Math.sin(W),O=Math.cos(W);m.x=-C*O,m.y=w,m.z=C*V,o.push(m.x,m.y,m.z),_.set(-C*O,b,C*V),_.normalize(),l.push(_.x,_.y,_.z),c.push(D+T,f)}if(A>0){let F=(A-1)*y;for(let D=0;D<s;D++){let W=F+D,V=F+D+1,O=A*y+D,Y=A*y+D+1;a.push(W,V,O),a.push(V,Y,O)}}}this.setIndex(a),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Li=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,h=new Zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let g=0,u=3;g<=e;g++,u+=3){let p=n+g/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let g=1;g<=e;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],g=[],u=[],p=[],d=0,y=[],_=n/2,m=0;A(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(h),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(p,2));function A(){let w=new H,C=new H,b=0,f=(e-t)/n;for(let T=0;T<=r;T++){let F=[],D=T/r,W=D*(e-t)+t;for(let V=0;V<=s;V++){let O=V/s,Y=O*l+o,it=Math.sin(Y),ht=Math.cos(Y);C.x=W*it,C.y=-D*n+_,C.z=W*ht,g.push(C.x,C.y,C.z),w.set(it,f,ht).normalize(),u.push(w.x,w.y,w.z),p.push(O,1-D),F.push(d++)}y.push(F)}for(let T=0;T<s;T++)for(let F=0;F<r;F++){let D=y[F][T],W=y[F+1][T],V=y[F+1][T+1],O=y[F][T+1];(t>0||F!==0)&&(h.push(D,W,O),b+=3),(e>0||F!==r-1)&&(h.push(W,V,O),b+=3)}c.addGroup(m,b,0),m+=b}function L(w){let C=d,b=new Zt,f=new H,T=0,F=w===!0?t:e,D=w===!0?1:-1;for(let V=1;V<=s;V++)g.push(0,_*D,0),u.push(0,D,0),p.push(.5,.5),d++;let W=d;for(let V=0;V<=s;V++){let Y=V/s*l+o,it=Math.cos(Y),ht=Math.sin(Y);f.x=F*ht,f.y=_*D,f.z=F*it,g.push(f.x,f.y,f.z),u.push(0,D,0),b.x=it*.5+.5,b.y=ht*.5*D+.5,p.push(b.x,b.y),d++}for(let V=0;V<s;V++){let O=C+V,Y=W+V;w===!0?h.push(Y,Y+1,O):h.push(Y+1,Y,O),T+=3}c.addGroup(m,T,w===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Di=class i extends Tn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sa=new H,ra=new H,Il=new H,aa=new Ss,or=class extends Ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(fa*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],g=new Array(3),u=new Map,p=[];for(let d=0;d<l;d+=3){a?(c[0]=a.getX(d),c[1]=a.getX(d+1),c[2]=a.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:y,b:_,c:m}=aa;if(y.fromBufferAttribute(o,c[0]),_.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),aa.getNormal(Il),g[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,g[1]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,g[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let A=0;A<3;A++){let L=(A+1)%3,w=g[A],C=g[L],b=aa[h[A]],f=aa[h[L]],T=`${w}_${C}`,F=`${C}_${w}`,D=u.get(F);D?(Il.dot(D.normal)<=r&&(p.push(b.x,b.y,b.z),p.push(f.x,f.y,f.z)),u.set(F,null)):u.has(T)||u.set(T,{index0:c[A],index1:c[L],normal:Il.clone()})}}for(let d of u.values())if(d){let{index0:y,index1:_}=d;sa.fromBufferAttribute(o,y),ra.fromBufferAttribute(o,_),p.push(sa.x,sa.y,sa.z),p.push(ra.x,ra.y,ra.z)}this.setAttribute("position",new ve(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Zt:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new le;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),g=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(de(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(de(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),g=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*g+this.aX,c=u*g+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Da=class extends lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _c(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,g){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+g)+(l-o)/g;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Mh=new H,Sh=new H,Pl=new _c,Ll=new _c,Dl=new _c,Es=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Sh.subVectors(s[0],s[1]).add(s[0]),c=Sh);let g=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(g),p),y=Math.pow(g.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),d<1e-4&&(d=y),_<1e-4&&(_=y),Pl.initNonuniformCatmullRom(c.x,g.x,u.x,h.x,d,y,_),Ll.initNonuniformCatmullRom(c.y,g.y,u.y,h.y,d,y,_),Dl.initNonuniformCatmullRom(c.z,g.z,u.z,h.z,d,y,_)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(c.x,g.x,u.x,h.x,this.tension),Ll.initCatmullRom(c.y,g.y,u.y,h.y,this.tension),Dl.initCatmullRom(c.z,g.z,u.z,h.z,this.tension));return n.set(Pl.calc(l),Ll.calc(l),Dl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function kd(i,t){let e=1-i;return e*e*t}function Gd(i,t){return 2*(1-i)*i*t}function Vd(i,t){return i*i*t}function qs(i,t,e,n){return kd(i,t)+Gd(i,e)+Vd(i,n)}function Hd(i,t){let e=1-i;return e*e*e*t}function Wd(i,t){let e=1-i;return 3*e*e*i*t}function Xd(i,t){return 3*(1-i)*i*i*t}function qd(i,t){return i*i*i*t}function Ys(i,t,e,n,s){return Hd(i,t)+Wd(i,e)+Xd(i,n)+qd(i,s)}var Na=class extends Dn{constructor(t=new Zt,e=new Zt,n=new Zt,s=new Zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Zt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(t,s.x,r.x,a.x,o.x),Ys(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends Dn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(t,s.x,r.x,a.x,o.x),Ys(t,s.y,r.y,a.y,o.y),Ys(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends Dn{constructor(t=new Zt,e=new Zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends Dn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends Dn{constructor(t=new Zt,e=new Zt,n=new Zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Zt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(t,s.x,r.x,a.x),qs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cr=class extends Dn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(t,s.x,r.x,a.x),qs(t,s.y,r.y,a.y),qs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Zt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(bh(o,l.x,c.x,h.x,g.x),bh(o,l.y,c.y,h.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Zt().fromArray(s))}return this}},Yd=Object.freeze({__proto__:null,ArcCurve:Da,CatmullRomCurve3:Es,CubicBezierCurve:Na,CubicBezierCurve3:Ua,EllipseCurve:lr,LineCurve:Fa,LineCurve3:Oa,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:cr,SplineCurve:za});var qn=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,g=t/o,u=e/l,p=[],d=[],y=[],_=[];for(let m=0;m<h;m++){let A=m*u-a;for(let L=0;L<c;L++){let w=L*g-r;d.push(w,-A,0),y.push(0,0,1),_.push(L/o),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<o;A++){let L=A+c*m,w=A+c*(m+1),C=A+1+c*(m+1),b=A+1+c*m;p.push(L,w,b),p.push(w,C,b)}this.setIndex(p),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(y,3)),this.setAttribute("uv",new ve(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Nn=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],g=new H,u=new H,p=[],d=[],y=[],_=[];for(let m=0;m<=n;m++){let A=[],L=m/n,w=a+L*o,C=t*Math.cos(w),b=Math.sqrt(t*t-C*C),f=0;m===0&&a===0?f=.5/e:m===n&&l===Math.PI&&(f=-.5/e);for(let T=0;T<=e;T++){let F=T/e,D=s+F*r;g.x=-b*Math.cos(D),g.y=C,g.z=b*Math.sin(D),d.push(g.x,g.y,g.z),u.copy(g).normalize(),y.push(u.x,u.y,u.z),_.push(F+f,1-L),A.push(c++)}h.push(A)}for(let m=0;m<n;m++)for(let A=0;A<e;A++){let L=h[m][A+1],w=h[m][A],C=h[m+1][A],b=h[m+1][A+1];(m!==0||a>0)&&p.push(L,w,b),(m!==n-1||l<Math.PI)&&p.push(w,C,b)}this.setIndex(p),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(y,3)),this.setAttribute("uv",new ve(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Un=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],g=[],u=new H,p=new H,d=new H;for(let y=0;y<=n;y++){let _=a+y/n*o;for(let m=0;m<=s;m++){let A=m/s*r;p.x=(t+e*Math.cos(_))*Math.cos(A),p.y=(t+e*Math.cos(_))*Math.sin(A),p.z=e*Math.sin(_),c.push(p.x,p.y,p.z),u.x=t*Math.cos(A),u.y=t*Math.sin(A),d.subVectors(p,u).normalize(),h.push(d.x,d.y,d.z),g.push(m/s),g.push(y/n)}}for(let y=1;y<=n;y++)for(let _=1;_<=s;_++){let m=(s+1)*y+_-1,A=(s+1)*(y-1)+_-1,L=(s+1)*(y-1)+_,w=(s+1)*y+_;l.push(m,A,w),l.push(A,L,w)}this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var hr=class i extends Ge{constructor(t=new cr(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,l=new H,c=new Zt,h=new H,g=[],u=[],p=[],d=[];y(),this.setIndex(d),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(p,2));function y(){for(let L=0;L<e;L++)_(L);_(r===!1?e:0),A(),m()}function _(L){h=t.getPointAt(L/e,h);let w=a.normals[L],C=a.binormals[L];for(let b=0;b<=s;b++){let f=b/s*Math.PI*2,T=Math.sin(f),F=-Math.cos(f);l.x=F*w.x+T*C.x,l.y=F*w.y+T*C.y,l.z=F*w.z+T*C.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,g.push(o.x,o.y,o.z)}}function m(){for(let L=1;L<=e;L++)for(let w=1;w<=s;w++){let C=(s+1)*(L-1)+(w-1),b=(s+1)*L+(w-1),f=(s+1)*L+w,T=(s+1)*(L-1)+w;d.push(C,b,T),d.push(b,f,T)}}function A(){for(let L=0;L<=e;L++)for(let w=0;w<=s;w++)c.x=L/e,c.y=w/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Yd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Th(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Th(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=ji(i[e]);for(let s in n)t[s]=n[s]}return t}function Th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var mu={clone:ji,merge:cn},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=Zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ka=class extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ur=class extends ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=no,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ga=class extends ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Va=class extends ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ha=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:r=t,o=2*e-n;break;case Bl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ol:a=t,l=2*n-e;break;case Bl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),y=d*d,_=y*d,m=-u*_+2*u*y-u*d,A=(1+u)*_+(-1.5-2*u)*y+(-.5+u)*d+1,L=(-1-p)*_+(1.5+p)*y+.5*d,w=p*_-p*y;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+A*a[c+C]+L*a[l+C]+w*a[g+C];return r}},Wa=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),g=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*g+a[l+u]*h;return r}},Xa=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qa=class extends Ni{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let d=(n-e)/(s-e),y=1-d;for(let _=0;_!==o;++_)r[_]=a[c+_]*y+a[l+_]*d;return r}let u=o*2,p=t-1;for(let d=0;d!==o;++d){let y=a[c+d],_=a[l+d],m=p*u+d*2,A=g[m],L=g[m+1],w=t*u+d*2,C=h[w],b=h[w+1],f=Qd(n,e,A,C,s);r[d]=gu(f,y,L,b,_)}return r}};function gu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Kd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Qd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=gu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Kd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ds(e,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ds(t.times,Array),values:ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oa(t.settings)&&(n.settings={inTangents:ds(t.settings.inTangents,Array),outTangents:ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zs:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break;case Ul:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oa(this.settings)&&(Ah(this.settings.inTangents,t),Ah(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oa(this.settings)&&(wh(this.settings.inTangents,t),wh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ne("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_d(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let g=o*n,u=g-n,p=g+n;for(let d=0;d!==n;++d){let y=e[g+d];if(y!==e[u+d]||y!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[g+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ah(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Sa;var Ui=class extends An{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Zs;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Ya.prototype.ValueTypeName="color";var Za=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="number";var Ja=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)si.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends An{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Zs;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="vector";var Ka=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,u=c.length;g<u;g+=2){let p=c[g],d=c[g+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_u=new Ka,Qa=class{constructor(t){this.manager=t!==void 0?t:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},pr=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nl=new le,Eh=new H,Rh=new H,ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eh),Rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},la=new H,ca=new si,jn=new H,mr=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(la,ca,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wi=new H,Ch=new Zt,Ih=new Zt,un=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Ch,Ih),e.subVectors(Ih,Ch)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gr=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kl=class extends ja{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new kl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var fs=-90,ps=1,Rs=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(fs,ps,t,e);s.layers=this.layers,this.add(s);let r=new un(fs,ps,t,e);r.layers=this.layers,this.add(r);let a=new un(fs,ps,t,e);a.layers=this.layers,this.add(a);let o=new un(fs,ps,t,e);o.layers=this.layers,this.add(o);let l=new un(fs,ps,t,e);l.layers=this.layers,this.add(l);let c=new un(fs,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,g=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(g,u,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},to=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vc="\\[\\]\\.:\\/",jd=new RegExp("["+vc+"]","g"),yc="[^"+vc+"]",tf="[^"+vc.replace("\\.","")+"]",ef=/((?:WC+[\/:])*)/.source.replace("WC",yc),nf=/(WCOD+)?/.source.replace("WCOD",tf),sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),af=new RegExp("^"+ef+nf+sf+rf+"$"),of=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"],Gl=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(t){let e=af.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);of.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(e.objectIndex)||ha.includes(s)||ha.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Gl;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b_=new Float32Array(1);var wc=class wc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};wc.prototype.isMatrix2=!0;var Vl=wc;function Mc(i,t,e,n){let s=lf(n);switch(e){case lc:return i*t;case hc:return i*t/s.components*s.byteLength;case oo:return i*t/s.components*s.byteLength;case zi:return i*t*2/s.components*s.byteLength;case lo:return i*t*2/s.components*s.byteLength;case cc:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case co:return i*t*4/s.components*s.byteLength;case yr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:case po:return Math.max(i,16)*Math.max(t,8)/4;case ho:case fo:return Math.max(i,8)*Math.max(t,8)/2;case mo:case go:case xo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case Tr:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Po:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uo:case Fo:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bo:case zo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ar:case ko:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lf(i){switch(i){case gn:case sc:return{byteLength:1,components:1};case Ps:case rc:case Zn:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case Yn:case so:case _n:return{byteLength:4,components:1};case ac:case oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _f(i){let t=new WeakMap;function e(l,c){let h=l.array,g=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,g),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let g=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,g);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let y=u[p],_=u[d];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++p,u[p]=_)}u.length=p+1;for(let d=0,y=u.length;d<y;d++){let _=u[d];i.bufferSubData(h,_.start*g.BYTES_PER_ELEMENT,g,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=t.get(l);(!g||g.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vf=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wf=`#ifdef USE_BATCHING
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
#endif`,Ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pf=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gf=`#define PI 3.141592653589793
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
} // validated`,Vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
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
}`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cp=`#ifdef USE_ANISOTROPY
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
#endif`,hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pp=`PhysicalMaterial material;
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
#endif`,mp=`uniform sampler2D dfgLUT;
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
}`,gp=`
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ep=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kp=`#ifdef USE_NORMALMAP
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform float backgroundBlurriness;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,wm=`#define DISTANCE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,km=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Hm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,Jm=`uniform float rotation;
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
}`,$m=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:xf,alphahash_pars_fragment:vf,alphamap_fragment:yf,alphamap_pars_fragment:Mf,alphatest_fragment:Sf,alphatest_pars_fragment:bf,aomap_fragment:Tf,aomap_pars_fragment:Af,batching_pars_vertex:wf,batching_vertex:Ef,begin_vertex:Rf,beginnormal_vertex:Cf,bsdfs:If,iridescence_fragment:Pf,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Df,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Uf,clipping_planes_vertex:Ff,color_fragment:Of,color_pars_fragment:Bf,color_pars_vertex:zf,color_vertex:kf,common:Gf,defaultnormal_vertex:Vf,displacementmap_pars_vertex:Hf,displacementmap_vertex:Wf,emissivemap_fragment:Xf,emissivemap_pars_fragment:qf,colorspace_fragment:Yf,colorspace_pars_fragment:Zf,envmap_fragment:Jf,envmap_common_pars_fragment:$f,envmap_pars_fragment:Kf,envmap_pars_vertex:Qf,envmap_physical_pars_fragment:cp,envmap_vertex:jf,fog_vertex:tp,fog_pars_vertex:ep,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:sp,lightmap_pars_fragment:rp,lights_lambert_fragment:ap,lights_lambert_pars_fragment:op,lights_pars_begin:lp,lights_toon_fragment:hp,lights_toon_pars_fragment:up,lights_phong_fragment:dp,lights_phong_pars_fragment:fp,lights_physical_fragment:pp,lights_physical_pars_fragment:mp,lights_fragment_begin:gp,lights_fragment_maps:_p,lights_fragment_end:xp,lightprobes_pars_fragment:vp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:bp,map_fragment:Tp,map_pars_fragment:Ap,map_particle_fragment:wp,map_particle_pars_fragment:Ep,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Cp,morphinstance_vertex:Ip,morphcolor_vertex:Pp,morphnormal_vertex:Lp,morphtarget_pars_vertex:Dp,morphtarget_vertex:Np,normal_fragment_begin:Up,normal_fragment_maps:Fp,normal_pars_fragment:Op,normal_pars_vertex:Bp,normal_vertex:zp,normalmap_pars_fragment:kp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:qp,premultiplied_alpha_fragment:Yp,project_vertex:Zp,dithering_fragment:Jp,dithering_pars_fragment:$p,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:am,specularmap_fragment:om,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:_m,background_frag:xm,backgroundCube_vert:vm,backgroundCube_frag:ym,cube_vert:Mm,cube_frag:Sm,depth_vert:bm,depth_frag:Tm,distance_vert:Am,distance_frag:wm,equirect_vert:Em,equirect_frag:Rm,linedashed_vert:Cm,linedashed_frag:Im,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:Nm,meshmatcap_vert:Um,meshmatcap_frag:Fm,meshnormal_vert:Om,meshnormal_frag:Bm,meshphong_vert:zm,meshphong_frag:km,meshphysical_vert:Gm,meshphysical_frag:Vm,meshtoon_vert:Hm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:Zm,sprite_vert:Jm,sprite_frag:$m},Cr=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Ji});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=dn),new Rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Xo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new Ne(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===yi||t.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qo(i,t,e){return new Cr(i,{minFilter:Ki,generateMipmaps:t,type:Zn,colorSpace:Js,depthBuffer:e})}function Ds(i,t,e){return new Fn({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:$e,blending:Ji,depthTest:!1,depthWrite:!1})}function xu(i){return Ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vu(i){return Ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Km=256,yu=256,Qm=512,Cc=class{constructor(t){this._cubeMapGenerator=new Xo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vo(6/r),16),Km),o=Math.min(2*a,yu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=qo(a,!1,!1),n.texture.minFilter=dn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jm());let u=this._blurMaterial.uniforms;return u.envMap.value=g.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(g.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===yi||t.mapping===Bi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Vo(s),yu),Qm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function jm(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},hi={basic:{uniforms:cn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:cn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:cn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:cn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:cn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:cn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:cn([Ft.points,Ft.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:cn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:cn([Ft.common,Ft.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:cn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:cn([Ft.sprite,Ft.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:cn([Ft.common,Ft.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:cn([Ft.lights,Ft.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};hi.physical={uniforms:cn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Ho={r:0,b:0,g:0},t0=new le,ku=new ae;ku.set(-1,0,0,0,1,0,0,0,1);function e0(i,t,e,n,s,r){let a=new se(0),o=s===!0?0:1,l,c,h=null,g=0,u=null,p=new WeakMap,d=null;function y(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture){let f=b.mapping;(f===yi||f===Bi||f===xr||f===vr)&&C.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=_(C):b=t.get(b)}return b}function _(C){let b=C.background,f=p.get(C);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(C,f));let T=C.backgroundBlurriness;if(f.texture!==b||f.version!==b.pmremVersion||f.blurriness!==T){let F=b.image;if(!(F&&(b.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;d===null&&(d=new Cc(i)),f.renderTarget=d.fromTexture(b,T,f.renderTarget),f.texture!==b&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),b.addEventListener("dispose",f.onTextureDispose),f.texture=b),f.version=b.pmremVersion,f.blurriness=T}return f.renderTarget.texture}function m(C){let b=!1,f=y(C);f===null?L(a,o):f&&f.isColor&&(L(f,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(C,b){let f=y(b);f&&f.isCubeTexture?(c===void 0&&(c=new Ne(new ai(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:ji(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,F,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(t0.makeRotationFromEuler(b.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ku),c.material.toneMapped=pe.getTransfer(f.colorSpace)!==Te,(h!==f||g!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,g=f.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Ne(new qn(2,2),new Fn({name:"BackgroundMaterial",uniforms:ji(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pe.getTransfer(f.colorSpace)!==Te,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||g!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,g=f.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function L(C,b){C.getRGB(Ho,xc(i)),e.buffers.color.setClear(Ho.r,Ho.g,Ho.b,b,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(C,b=1){a.set(C),o=b,L(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,L(a,o)},render:m,addToRenderList:A,dispose:w}}function n0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(W,V,O,Y,it){let ht=!1,tt=g(W,Y,O,V);r!==tt&&(r=tt,c(r.object)),ht=p(W,Y,O,it),ht&&d(W,Y,O,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(ht||a)&&(a=!1,w(W,V,O,Y),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function g(W,V,O,Y){let it=Y.wireframe===!0,ht=n[V.id];ht===void 0&&(ht={},n[V.id]=ht);let tt=W.isInstancedMesh===!0?W.id:0,mt=ht[tt];mt===void 0&&(mt={},ht[tt]=mt);let nt=mt[O.id];nt===void 0&&(nt={},mt[O.id]=nt);let ot=nt[it];return ot===void 0&&(ot=u(l()),nt[it]=ot),ot}function u(W){let V=[],O=[],Y=[];for(let it=0;it<e;it++)V[it]=0,O[it]=0,Y[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:Y,object:W,attributes:{},index:null}}function p(W,V,O,Y){let it=r.attributes,ht=V.attributes,tt=0,mt=O.getAttributes();for(let nt in mt)if(mt[nt].location>=0){let Ct=it[nt],Dt=ht[nt];if(Dt===void 0&&(nt==="instanceMatrix"&&W.instanceMatrix&&(Dt=W.instanceMatrix),nt==="instanceColor"&&W.instanceColor&&(Dt=W.instanceColor)),Ct===void 0||Ct.attribute!==Dt||Dt&&Ct.data!==Dt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==Y}function d(W,V,O,Y){let it={},ht=V.attributes,tt=0,mt=O.getAttributes();for(let nt in mt)if(mt[nt].location>=0){let Ct=ht[nt];Ct===void 0&&(nt==="instanceMatrix"&&W.instanceMatrix&&(Ct=W.instanceMatrix),nt==="instanceColor"&&W.instanceColor&&(Ct=W.instanceColor));let Dt={};Dt.attribute=Ct,Ct&&Ct.data&&(Dt.data=Ct.data),it[nt]=Dt,tt++}r.attributes=it,r.attributesNum=tt,r.index=Y}function y(){let W=r.newAttributes;for(let V=0,O=W.length;V<O;V++)W[V]=0}function _(W){m(W,0)}function m(W,V){let O=r.newAttributes,Y=r.enabledAttributes,it=r.attributeDivisors;O[W]=1,Y[W]===0&&(i.enableVertexAttribArray(W),Y[W]=1),it[W]!==V&&(i.vertexAttribDivisor(W,V),it[W]=V)}function A(){let W=r.newAttributes,V=r.enabledAttributes;for(let O=0,Y=V.length;O<Y;O++)V[O]!==W[O]&&(i.disableVertexAttribArray(O),V[O]=0)}function L(W,V,O,Y,it,ht,tt){tt===!0?i.vertexAttribIPointer(W,V,O,it,ht):i.vertexAttribPointer(W,V,O,Y,it,ht)}function w(W,V,O,Y){y();let it=Y.attributes,ht=O.getAttributes(),tt=V.defaultAttributeValues;for(let mt in ht){let nt=ht[mt];if(nt.location>=0){let ot=it[mt];if(ot===void 0&&(mt==="instanceMatrix"&&W.instanceMatrix&&(ot=W.instanceMatrix),mt==="instanceColor"&&W.instanceColor&&(ot=W.instanceColor)),ot!==void 0){let Ct=ot.normalized,Dt=ot.itemSize,Qt=t.get(ot);if(Qt===void 0)continue;let ct=Qt.buffer,Lt=Qt.type,kt=Qt.bytesPerElement,Wt=Lt===i.INT||Lt===i.UNSIGNED_INT||ot.gpuType===so;if(ot.isInterleavedBufferAttribute){let Mt=ot.data,jt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Me=ot.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Xt=0;Xt<nt.locationSize;Xt++)m(nt.location+Xt,Mt.meshPerAttribute);W.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Xt=0;Xt<nt.locationSize;Xt++)_(nt.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Xt=0;Xt<nt.locationSize;Xt++)L(nt.location+Xt,Dt/nt.locationSize,Lt,Ct,jt*kt,(Me+Dt/nt.locationSize*Xt)*kt,Wt)}else{if(ot.isInstancedBufferAttribute){for(let Mt=0;Mt<nt.locationSize;Mt++)m(nt.location+Mt,ot.meshPerAttribute);W.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Mt=0;Mt<nt.locationSize;Mt++)_(nt.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Mt=0;Mt<nt.locationSize;Mt++)L(nt.location+Mt,Dt/nt.locationSize,Lt,Ct,Dt*kt,Dt/nt.locationSize*Mt*kt,Wt)}}else if(tt!==void 0){let Ct=tt[mt];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(nt.location,Ct);break;case 3:i.vertexAttrib3fv(nt.location,Ct);break;case 4:i.vertexAttrib4fv(nt.location,Ct);break;default:i.vertexAttrib1fv(nt.location,Ct)}}}}A()}function C(){F();for(let W in n){let V=n[W];for(let O in V){let Y=V[O];for(let it in Y){let ht=Y[it];for(let tt in ht)h(ht[tt].object),delete ht[tt];delete Y[it]}}delete n[W]}}function b(W){if(n[W.id]===void 0)return;let V=n[W.id];for(let O in V){let Y=V[O];for(let it in Y){let ht=Y[it];for(let tt in ht)h(ht[tt].object),delete ht[tt];delete Y[it]}}delete n[W.id]}function f(W){for(let V in n){let O=n[V];for(let Y in O){let it=O[Y];if(it[W.id]===void 0)continue;let ht=it[W.id];for(let tt in ht)h(ht[tt].object),delete ht[tt];delete it[W.id]}}}function T(W){for(let V in n){let O=n[V],Y=W.isInstancedMesh===!0?W.id:0,it=O[Y];if(it!==void 0){for(let ht in it){let tt=it[ht];for(let mt in tt)h(tt[mt].object),delete tt[mt];delete it[ht]}delete O[Y],Object.keys(O).length===0&&delete n[V]}}}function F(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:D,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:_,disableUnusedAttributes:A}}function i0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function s0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Jn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let T=f===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==gn&&f!==_n&&!T&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:g,maxTextures:p,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:A,maxVaryings:L,maxFragmentUniforms:w,maxSamples:C,samples:b}}function r0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,u){let p=g.length!==0||u||n!==0||s;return s=u,n=g.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,u){e=h(g,u,0)},this.setState=function(g,u,p){let d=g.clippingPlanes,y=g.clipIntersection,_=g.clipShadows,m=i.get(g);if(!s||d===null||d.length===0||r&&!_)r?h(null):c();else{let A=r?0:n,L=A*4,w=m.clippingState||null;l.value=w,w=h(d,u,L,p);for(let C=0;C!==L;++C)w[C]=e[C];m.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(g,u,p,d){let y=g!==null?g.length:0,_=null;if(y!==0){if(_=l.value,d!==!0||_===null){let m=p+y*4,A=u.matrixWorldInverse;o.getNormalMatrix(A),(_===null||_.length<m)&&(_=new Float32Array(m));for(let L=0,w=p;L!==y;++L,w+=4)a.copy(g[L]).applyMatrix4(A,o),a.normal.toArray(_,w),_[w+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,_}}var Mu=256,a0=3,o0=20,Gu=256,Vu=16,l0=3,c0=new H,h0=new se,Yo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=c0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(h0));let _=new Rs(n,s,h);return _.position.copy(o),_.update(l,t),l.autoClear=g,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mu,Vo(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===Bi?this._setSize(t.image.length===0?Mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=qo(t,!1,!1),n=Math.log2(t)-a0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u0(),this._integrationMaterial=d0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-l0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function u0(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gu}u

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
	`)}function d0(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vu}},`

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
	`)}function f0(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o0}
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
	`)}function p0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===xr||p===vr)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let y=new Cr(d.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===xr||p===vr,y=p===yi||p===Bi;if(d||y){let _=e.get(u),m=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Yo(i)),_=d?n.fromEquirectangular(u,_):n.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),_.texture;if(_!==void 0)return _.texture;{let A=u.image;return d&&A&&A.height>0||y&&A&&l(A)?(n===null&&(n=new Yo(i)),_=d?n.fromEquirectangular(u):n.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),u.addEventListener("dispose",h),_.texture):null}}}return u}function o(u,p){return p===xr?u.mapping=yi:p===vr&&(u.mapping=Bi),u}function l(u){let p=0,d=6;for(let y=0;y<d;y++)u[y]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function m0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function g0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let y=r.get(d);y&&(t.remove(y),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(d){let y=d.attributes;for(let _ in y)t.update(y[_],i.ARRAY_BUFFER)}function g(d){let y=d.index,_=d.attributes.position,m=0;if(_===void 0)return;let A=y!==null?y.count:_.count-1,L=_.count>=65535?Ts:bs,w=new L(Math.ceil(A/3)*6,1),C=w.array;if(y!==null){let f=y.array;m=y.version;for(let T=0,F=0;T<A;T+=3){let D=f[T+0],W=f[T+1],V=f[T+2];C[F++]=D,C[F++]=W,C[F++]=W,C[F++]=V,C[F++]=V,C[F++]=D}}else{m=_.version;for(let f=0,T=0;f<A;f+=3){let F=f+0,D=f+1,W=f+2;C[T++]=F,C[T++]=D,C[T++]=D,C[T++]=W,C[T++]=W,C[T++]=F}}w.version=m;let b=r.get(d);b&&t.remove(b),r.set(d,w)}function u(d){let y=r.get(d);if(y){let _=d.index;_!==null&&y.version<_.version&&g(d)}else g(d);return r.get(d)}function p(){for(let d in s){let y=s[d].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function _0(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,u){i.drawElements(n,u,r,g*a),e.update(u,n,1)}function c(g,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,g*a,p),e.update(u,n,p))}function h(g,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,g,0,p);let y=0;for(let _=0;_<p;_++)y+=u[_];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function x0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v0(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==g){let F=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],L=0;p===!0&&(L=1),d===!0&&(L=2),y===!0&&(L=3);let w=o.attributes.position.count*L,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let b=new Float32Array(w*C*4*g),f=new Qs(b,w,C,g);f.type=_n,f.needsUpdate=!0;let T=L*4;for(let D=0;D<g;D++){let W=_[D],V=m[D],O=A[D],Y=w*C*4*D;for(let it=0;it<W.count;it++){let ht=it*T;p===!0&&(s.fromBufferAttribute(W,it),b[Y+ht+0]=s.x,b[Y+ht+1]=s.y,b[Y+ht+2]=s.z,b[Y+ht+3]=0),d===!0&&(s.fromBufferAttribute(V,it),b[Y+ht+4]=s.x,b[Y+ht+5]=s.y,b[Y+ht+6]=s.z,b[Y+ht+7]=0),y===!0&&(s.fromBufferAttribute(O,it),b[Y+ht+8]=s.x,b[Y+ht+9]=s.y,b[Y+ht+10]=s.z,b[Y+ht+11]=O.itemSize===4?s.w:1)}}u={count:g,texture:f,size:new Zt(w,C)},n.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function y0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,g=c.geometry,u=t.get(c,g);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var M0={[Jl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[Kl]:"CINEON_TONE_MAPPING",[Ql]:"ACES_FILMIC_TONE_MAPPING",[tc]:"AGX_TONE_MAPPING",[ec]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function S0(i,t,e,n,s,r){let a=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ge;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));let g=new ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ne(h,g),p=new gr(-1,1,1,-1,0,1),d=null,y=null,_=!1,m,A=null,L=[],w=!1,C=performance.now();this.setSize=function(b,f){a.setSize(b,f),o!==null&&o.setSize(b,f),l!==null&&l.setSize(b,f);for(let T=0;T<L.length;T++){let F=L[T];F.setSize&&F.setSize(b,f)}},this.setEffects=function(b){L=b,w=L.length>0&&L[0].isRenderPass===!0;let f=a.width,T=a.height;L.length>0&&o===null&&(o=new bn(f,T,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(f,T,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&L.some(D=>D.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new vi(f,T),r===!0&&(c.format=li,c.type=Qi)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let D=0;D<L.length;D++){let W=L[D];W.setSize&&W.setSize(f,T),F&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(b,f){if(_||b.toneMapping===oi&&L.length===0)return!1;if(A=f,f!==null){let T=f.width,F=f.height;(a.width!==T||a.height!==F)&&this.setSize(T,F)}return w===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=oi,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=m,_=!0;let f=performance.now(),T=(f-C)/1e3;C=f;let F=a,D=o;for(let W=0;W<L.length;W++){let V=L[W];V.enabled!==!1&&(V.render(b,D,F,T),V.needsSwap!==!1&&(F=D,D=D===o?l:o))}if(d!==b.outputColorSpace||y!==b.toneMapping){d=b.outputColorSpace,y=b.toneMapping,g.defines={},pe.getTransfer(d)===Te&&(g.defines.SRGB_TRANSFER="");let W=M0[y];W&&(g.defines[W]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=F.texture,b.setRenderTarget(A),b.render(u,p),A=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),g.dispose()}}var Hu=new fn,Wu=new vi(1,1),Xu=new rr(1),qu=new Qs,Yu=new wa,Zu=new sr,Su=[],bu=[],Tu=new Float32Array(16),Au=new Float32Array(9),wu=new Float32Array(4);function Ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jo(i,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function b0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function E0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),Qe(e,n)}}function R0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),Qe(e,n)}}function C0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;Tu.set(n),i.uniformMatrix4fv(this.addr,!1,Tu),Qe(e,n)}}function I0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function N0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function $o(i){return i.version===0&&(i.compareFunction=fc,i.needsUpdate=!0),i}function B0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$o(Wu):r=Hu,e.setTexture2D(t||r,s)}function z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yu,s)}function k0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$o(Xu):r=Zu,e.setTextureCube(t||r,s)}function G0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qu,s)}function V0(i){switch(i){case 5126:return b0;case 35664:return T0;case 35665:return A0;case 35666:return w0;case 35674:return E0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return I0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return D0;case 5125:return N0;case 36294:return U0;case 36295:return F0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return G0}}function H0(i,t){i.uniform1fv(this.addr,t)}function W0(i,t){let e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function X0(i,t){let e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function q0(i,t){let e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function Y0(i,t){let e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z0(i,t){let e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J0(i,t){let e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $0(i,t){i.uniform1iv(this.addr,t)}function K0(i,t){i.uniform2iv(this.addr,t)}function Q0(i,t){i.uniform3iv(this.addr,t)}function j0(i,t){i.uniform4iv(this.addr,t)}function tg(i,t){i.uniform1uiv(this.addr,t)}function eg(i,t){i.uniform2uiv(this.addr,t)}function ng(i,t){i.uniform3uiv(this.addr,t)}function ig(i,t){i.uniform4uiv(this.addr,t)}function sg(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$o(Wu):a=Hu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function rg(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yu,r[a])}function ag(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$o(Xu):a=Zu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function og(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qu,r[a])}function lg(i){switch(i){case 5126:return H0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return $0;case 35667:case 35671:return K0;case 35668:case 35672:return Q0;case 35669:case 35673:return j0;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var Ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V0(e.type)}},Pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lg(e.type)}},Lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function Eu(i,t){i.seq.push(t),i.map[t.id]=t}function cg(i,t,e){let n=i.name,s=n.length;for(Ec.lastIndex=0;;){let r=Ec.exec(n),a=Ec.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Eu(e,c===void 0?new Ic(o,i,t):new Pc(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new Lc(o),Eu(e,g)),e=g}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ru(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hg=37297,ug=0;function dg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Cu=new ae;function fg(i){pe._getMatrix(Cu,pe.workingColorSpace,i);let t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case $s:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dg(i.getShaderSource(t),o)}else return r}function pg(i,t){let e=fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mg={[Jl]:"Linear",[$l]:"Reinhard",[Kl]:"Cineon",[Ql]:"ACESFilmic",[tc]:"AgX",[ec]:"Neutral",[jl]:"Custom"};function gg(i,t){let e=mg[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wo=new H;function _g(){pe.getLuminanceCoefficients(Wo);let i=Wo.x.toFixed(4),t=Wo.y.toFixed(4),e=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function vg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rr(i){return i!==""}function Pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(i){return i.replace(Mg,Sg)}function Sg(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dc(e)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(bg,Tg)}function Tg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ag={[Zi]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function wg(i){return Ag[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Eg={[Bi]:"ENVMAP_MODE_REFRACTION"};function Rg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Eg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cg={[no]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[jh]:"ENVMAP_BLENDING_ADD"};function Ig(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cg[i.combine]||"ENVMAP_BLENDING_NONE"}function Pg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=wg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rg(e),g=Ig(e),u=xg(e),p=vg(r),d=s.createProgram(),y,_,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rr).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rr).join(`
`),_.length>0&&(_+=`
`)):(y=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),_=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?he.tonemapping_pars_fragment:"",e.toneMapping!==oi?gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,pg("linearToOutputTexel",e.outputColorSpace),_g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Dc(a),a=Pu(a,e),a=Lu(a,e),o=Dc(o),o=Pu(o,e),o=Lu(o,e),a=Du(a),o=Du(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let A=m+y+a,L=m+_+o,w=Ru(s,s.VERTEX_SHADER,A),C=Ru(s,s.FRAGMENT_SHADER,L);s.attachShader(d,w),s.attachShader(d,C),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(D){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(d)||"",V=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(C)||"",Y=W.trim(),it=V.trim(),ht=O.trim(),tt=!0,mt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,w,C);else{let nt=Iu(s,w,"vertex"),ot=Iu(s,C,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+nt+`
`+ot)}else Y!==""?Kt("WebGLProgram: Program Info Log:",Y):(it===""||ht==="")&&(mt=!1);mt&&(D.diagnostics={runnable:tt,programLog:Y,vertexShader:{log:it,prefix:y},fragmentShader:{log:ht,prefix:_}})}s.deleteShader(w),s.deleteShader(C),f=new Ls(s,d),T=yg(s,d)}let f;this.getUniforms=function(){return f===void 0&&b(this),f};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(d,hg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=w,this.fragmentShader=C,this}var Lg=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uc(t),e.set(t,n)),n}},Uc=class{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}};function Dg(i){return i===zi||i===Tr||i===Ar}function Ng(i,t,e,n,s,r){let a=new js,o=new Nc,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function d(f,T,F,D,W,V){let O=D.fog,Y=W.geometry,it=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?D.environment:null,ht=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,tt=t.get(f.envMap||it,ht),mt=u[f.type],nt=n.precision;f.precision!==null&&(nt=n.getMaxPrecision(f.precision),nt!==f.precision&&Kt("WebGLProgram.getParameters:",f.precision,"not supported, using",nt,"instead."));let ot=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ct=ot!==void 0?ot.length:0,Dt=0;Y.morphAttributes.position!==void 0&&(Dt=1),Y.morphAttributes.normal!==void 0&&(Dt=2),Y.morphAttributes.color!==void 0&&(Dt=3);let Qt,ct,Lt,kt;if(mt){let Pt=hi[mt];Qt=Pt.vertexShader,ct=Pt.fragmentShader}else{Qt=f.vertexShader,ct=f.fragmentShader;let Pt=o.getVertexShaderStage(f),te=o.getFragmentShaderStage(f);o.update(f,Pt,te),Lt=Pt.id,kt=te.id}let Wt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),jt=W.isInstancedMesh===!0,Me=W.isBatchedMesh===!0,Xt=!!f.map,fe=!!f.matcap,Ae=!!tt,Ot=Ae&&tt.isPMREMTexture===!0,$t=!!f.aoMap,_e=!!f.lightMap,Be=!!f.bumpMap&&f.wireframe===!1,ye=!!f.normalMap,tn=!!f.displacementMap,Le=!!f.emissiveMap,Ie=!!f.metalnessMap,en=!!f.roughnessMap,re=f.anisotropy>0,G=f.clearcoat>0,nn=f.diffuseRoughness>0,me=f.dispersion>0,xe=f.retroreflectivity>0,St=f.iridescence>0,Pe=f.sheen>0,Jt=f.transmission>0,ee=re&&!!f.anisotropyMap,I=G&&!!f.clearcoatMap,S=G&&!!f.clearcoatNormalMap,K=G&&!!f.clearcoatRoughnessMap,_t=nn&&!!f.diffuseRoughnessMap,ut=St&&!!f.iridescenceMap,bt=St&&!!f.iridescenceThicknessMap,Rt=Pe&&!!f.sheenColorMap,rt=Pe&&!!f.sheenRoughnessMap,lt=!!f.specularMap,At=!!f.specularColorMap,Nt=!!f.specularIntensityMap,N=Jt&&!!f.transmissionMap,Q=Jt&&!!f.thicknessMap,dt=!!f.gradientMap,xt=!!f.alphaMap,Et=f.alphaTest>0,Tt=!!f.alphaHash,Gt=!!f.extensions,vt=oi;f.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(vt=i.toneMapping);let ie=Ot?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,zt={shaderID:mt,shaderType:f.type,shaderName:f.name,vertexShader:Qt,fragmentShader:ct,defines:f.defines,customVertexShaderID:Lt,customFragmentShaderID:kt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:nt,batching:Me,batchingColor:Me&&W._colorsTexture!==null,instancing:jt,instancingColor:jt&&W.instanceColor!==null,instancingMorph:jt&&W.morphTexture!==null,outputColorSpace:Wt===null?i.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Xt,matcap:fe,envMap:Ae,envMapMode:Ae&&tt.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?ie.length-1:null,envMapSize:Ot?ie[0].width:null,aoMap:$t,lightMap:_e,bumpMap:Be,normalMap:ye,displacementMap:tn,emissiveMap:Le,normalMapObjectSpace:ye&&f.normalMapType===nu,normalMapTangentSpace:ye&&f.normalMapType===Go,packedNormalMap:ye&&f.normalMapType===Go&&Dg(f.normalMap.format),metalnessMap:Ie,roughnessMap:en,anisotropy:re,anisotropyMap:ee,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:K,diffuseRoughness:nn,diffuseRoughnessMap:_t,dispersion:me,retroreflection:xe,iridescence:St,iridescenceMap:ut,iridescenceThicknessMap:bt,sheen:Pe,sheenColorMap:Rt,sheenRoughnessMap:rt,specularMap:lt,specularColorMap:At,specularIntensityMap:Nt,transmission:Jt,transmissionMap:N,thicknessMap:Q,gradientMap:dt,opaque:f.transparent===!1&&f.blending===Is&&f.alphaToCoverage===!1,alphaMap:xt,alphaTest:Et,alphaHash:Tt,combine:f.combine,mapUv:Xt&&p(f.map.channel),aoMapUv:$t&&p(f.aoMap.channel),lightMapUv:_e&&p(f.lightMap.channel),bumpMapUv:Be&&p(f.bumpMap.channel),normalMapUv:ye&&p(f.normalMap.channel),displacementMapUv:tn&&p(f.displacementMap.channel),emissiveMapUv:Le&&p(f.emissiveMap.channel),metalnessMapUv:Ie&&p(f.metalnessMap.channel),roughnessMapUv:en&&p(f.roughnessMap.channel),anisotropyMapUv:ee&&p(f.anisotropyMap.channel),clearcoatMapUv:I&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(f.sheenRoughnessMap.channel),specularMapUv:lt&&p(f.specularMap.channel),specularColorMapUv:At&&p(f.specularColorMap.channel),specularIntensityMapUv:Nt&&p(f.specularIntensityMap.channel),transmissionMapUv:N&&p(f.transmissionMap.channel),thicknessMapUv:Q&&p(f.thicknessMap.channel),alphaMapUv:xt&&p(f.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ye||re),vertexNormals:!!Y.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Y.attributes.uv&&(Xt||xt),fog:!!O,useFog:f.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||Y.attributes.normal===void 0&&ye===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Mt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Dt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:Xt&&f.map.isVideoTexture===!0&&pe.getTransfer(f.map.colorSpace)===Te,decodeVideoTextureEmissive:Le&&f.emissiveMap.isVideoTexture===!0&&pe.getTransfer(f.emissiveMap.colorSpace)===Te,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===ln,flipSided:f.side===$e,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Gt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&f.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function y(f){let T=[];if(f.shaderID?T.push(f.shaderID):(T.push(f.customVertexShaderID),T.push(f.customFragmentShaderID)),f.defines!==void 0)for(let F in f.defines)T.push(F),T.push(f.defines[F]);return f.isRawShaderMaterial===!1&&(_(T,f),m(T,f)),T.push(f.customProgramCacheKey),T.join()}function _(f,T){f.push(T.precision),f.push(T.outputColorSpace),f.push(T.envMapMode),f.push(T.envMapPMREM),f.push(T.envMapMaxLod),f.push(T.envMapSize),f.push(T.mapUv),f.push(T.alphaMapUv),f.push(T.lightMapUv),f.push(T.aoMapUv),f.push(T.bumpMapUv),f.push(T.normalMapUv),f.push(T.displacementMapUv),f.push(T.emissiveMapUv),f.push(T.metalnessMapUv),f.push(T.roughnessMapUv),f.push(T.anisotropyMapUv),f.push(T.clearcoatMapUv),f.push(T.clearcoatNormalMapUv),f.push(T.clearcoatRoughnessMapUv),f.push(T.diffuseRoughnessMapUv),f.push(T.iridescenceMapUv),f.push(T.iridescenceThicknessMapUv),f.push(T.sheenColorMapUv),f.push(T.sheenRoughnessMapUv),f.push(T.specularMapUv),f.push(T.specularColorMapUv),f.push(T.specularIntensityMapUv),f.push(T.transmissionMapUv),f.push(T.thicknessMapUv),f.push(T.combine),f.push(T.fogExp2),f.push(T.sizeAttenuation),f.push(T.morphTargetsCount),f.push(T.numSunLights),f.push(T.numDirLights),f.push(T.numPointLights),f.push(T.numSpotLights),f.push(T.numSpotLightMaps),f.push(T.numHemiLights),f.push(T.numRectAreaLights),f.push(T.numSunLightShadows),f.push(T.numDirLightShadows),f.push(T.numPointLightShadows),f.push(T.numSpotLightShadows),f.push(T.numSpotLightShadowsWithMaps),f.push(T.numLightProbeGrids),f.push(T.shadowMapType),f.push(T.toneMapping),f.push(T.numClippingPlanes),f.push(T.numClipIntersection),f.push(T.depthPacking)}function m(f,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function A(f){let T=u[f.type],F;if(T){let D=hi[T];F=mu.clone(D.uniforms)}else F=f.uniforms;return F}function L(f,T){let F=h.get(T);return F!==void 0?++F.usedTimes:(F=new Pg(i,T,f,s),c.push(F),h.set(T,F)),F}function w(f){if(--f.usedTimes===0){let T=c.indexOf(f);c[T]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function C(f){o.remove(f)}function b(){o.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:A,acquireProgram:L,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:b}}function Ug(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,d,y,_,m){let A=i[t];return A===void 0?(A={id:u.id,object:u,geometry:p,material:d,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:_,group:m},i[t]=A):(A.id=u.id,A.object=u,A.geometry=p,A.material=d,A.materialVariant=a(u),A.groupOrder=y,A.renderOrder=u.renderOrder,A.z=_,A.group=m),t++,A}function l(u,p,d,y,_,m,A){A.reversedDepth===!0&&(_=-_);let L=o(u,p,d,y,_,m);d.transmission>0?n.push(L):d.transparent===!0?s.push(L):e.push(L)}function c(u,p,d,y,_,m){let A=o(u,p,d,y,_,m);d.transmission>0?n.unshift(A):d.transparent===!0?s.unshift(A):e.unshift(A)}function h(u,p){e.length>1&&e.sort(u||Fg),n.length>1&&n.sort(p||Uu),s.length>1&&s.sort(p||Uu)}function g(){for(let u=t,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:h}}function Og(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fu,i.set(n,[a])):s>=r.length?(a=new Fu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new se};break;case"SpotLight":e={position:new H,direction:new H,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var kg=0;function Gg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vg(i){let t=new Bg,e=zg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new le,a=new le;function o(c){let h=0,g=0,u=0,p=0,d=0,y=0,_=0,m=0,A=0,L=0,w=0,C=0,b=0,f=0,T=0,F=0;c.sort(Gg);for(let W=0,V=c.length;W<V;W++){let O=c[W],Y=O.color,it=O.intensity,ht=O.distance,tt=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===zi?tt=O.shadow.map.texture:tt=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=Y.r*it,g+=Y.g*it,u+=Y.b*it;else if(O.isSunLight){let mt=t.get(O);if(mt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let nt=O.shadow,ot=e.get(O);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[d]=ot,n.sunShadowMap[d]=tt;let Ct=nt.getViewportCount();for(let Dt=0;Dt<Ct;Dt++)n.sunShadowMatrix[y+Dt]=nt.getMatrix(Dt),n.sunShadowCascade[y+Dt]=nt._cascadeData[Dt];y+=Ct,d++}n.sun[p]=mt,p++}else if(O.isDirectionalLight){let mt=t.get(O);if(mt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let nt=O.shadow,ot=e.get(O);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,n.directionalShadow[_]=ot,n.directionalShadowMap[_]=tt,n.directionalShadowMatrix[_]=O.shadow.matrix,C++}n.directional[_]=mt,_++}else if(O.isSpotLight){let mt=t.get(O);mt.position.setFromMatrixPosition(O.matrixWorld),mt.color.copy(Y).multiplyScalar(it),mt.distance=ht,mt.coneCos=Math.cos(O.angle),mt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),mt.decay=O.decay,n.spot[A]=mt;let nt=O.shadow;if(O.map&&(n.spotLightMap[T]=O.map,T++,nt.updateMatrices(O),O.castShadow&&F++),n.spotLightMatrix[A]=nt.matrix,O.castShadow){let ot=e.get(O);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,n.spotShadow[A]=ot,n.spotShadowMap[A]=tt,f++}A++}else if(O.isRectAreaLight){let mt=t.get(O);mt.color.copy(Y).multiplyScalar(it),mt.halfWidth.set(O.width*.5,0,0),mt.halfHeight.set(0,O.height*.5,0),n.rectArea[L]=mt,L++}else if(O.isPointLight){let mt=t.get(O);if(mt.color.copy(O.color).multiplyScalar(O.intensity),mt.distance=O.distance,mt.decay=O.decay,O.castShadow){let nt=O.shadow,ot=e.get(O);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,ot.shadowCameraNear=nt.camera.near,ot.shadowCameraFar=nt.camera.far,n.pointShadow[m]=ot,n.pointShadowMap[m]=tt,n.pointShadowMatrix[m]=O.shadow.matrix,b++}n.point[m]=mt,m++}else if(O.isHemisphereLight){let mt=t.get(O);mt.skyColor.copy(O.color).multiplyScalar(it),mt.groundColor.copy(O.groundColor).multiplyScalar(it),n.hemi[w]=mt,w++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=u;let D=n.hash;(D.sunLength!==p||D.directionalLength!==_||D.pointLength!==m||D.spotLength!==A||D.rectAreaLength!==L||D.hemiLength!==w||D.numSunShadows!==d||D.numDirectionalShadows!==C||D.numPointShadows!==b||D.numSpotShadows!==f||D.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=_,n.spot.length=A,n.rectArea.length=L,n.point.length=m,n.hemi.length=w,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+T-F,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=F,D.sunLength=p,D.directionalLength=_,D.pointLength=m,D.spotLength=A,D.rectAreaLength=L,D.hemiLength=w,D.numSunShadows=d,D.numDirectionalShadows=C,D.numPointShadows=b,D.numSpotShadows=f,D.numSpotMaps=T,n.version=kg++)}function l(c,h){let g=0,u=0,p=0,d=0,y=0,_=0,m=h.matrixWorldInverse;for(let A=0,L=c.length;A<L;A++){let w=c[A];if(w.isSunLight){let C=n.sun[g];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),g++}else if(w.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),u++}else if(w.isSpotLight){let C=n.spot[d];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let C=n.hemi[_];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Ou(i){let t=new Vg(i),e=[],n=[],s=[];function r(g){h.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),s.sort((g,u)=>g.priority-u.priority||g.id-u.id)}function c(g){t.setupView(e,g)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Hg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ou(i),t.set(s,[o])):r>=a.length?(o=new Ou(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`,qg=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Yg=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Bu=new le,Er=new H,Rc=new H;function Zg(i,t,e){let n=new Ci,s=new Zt,r=new Zt,a=new Ce,o=new Ga,l=new Va,c={},h=e.maxTextureSize,g={[Oi]:$e,[$e]:Oi,[ln]:ln},u=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new Ge;d.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ne(d,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zi;let m=this.type;this.render=function(b,f,T){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;this.type===Dh&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zi);let F=i.getRenderTarget(),D=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ji),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=m!==this.type;O&&f.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(it=>it.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,it=b.length;Y<it;Y++){let ht=b[Y],tt=ht.shadow;if(tt===void 0){Kt("WebGLShadowMap:",ht,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let mt=tt.getFrameExtents();s.multiply(mt),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,tt.mapSize.y=r.y));let nt=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=nt,tt.map===null||O===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===Cs){if(ht.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new bn(s.x,s.y,{format:zi,type:Zn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),tt.map.texture.name=ht.name+".shadowMap",tt.map.depthTexture=new vi(s.x,s.y,_n),tt.map.depthTexture.name=ht.name+".shadowMapDepth",tt.map.depthTexture.format=ni,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=ke,tt.map.depthTexture.magFilter=ke}else ht.isPointLight?(tt.map=new Cr(s.x),tt.map.depthTexture=new rr(s.x,Yn)):(tt.map=new bn(s.x,s.y),tt.map.depthTexture=new vi(s.x,s.y,Yn)),tt.map.depthTexture.name=ht.name+".shadowMap",tt.map.depthTexture.format=ni,this.type===Zi?(tt.map.depthTexture.compareFunction=nt?dc:uc,tt.map.depthTexture.minFilter=dn,tt.map.depthTexture.magFilter=dn):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=ke,tt.map.depthTexture.magFilter=ke);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let ot=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();ht.isPointLight!==!0&&tt.updateMatrices(ht,T);let Ct=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:T.layers;for(let Dt=0;Dt<ot;Dt++){let Qt=tt.getCamera(Dt);if(ht.isPointLight){let ct=tt.camera,Lt=tt.matrix,kt=ht.distance||ct.far;kt!==ct.far&&(ct.far=kt,ct.updateProjectionMatrix()),Er.setFromMatrixPosition(ht.matrixWorld),ct.position.copy(Er),Rc.copy(ct.position),Rc.add(qg[Dt]),ct.up.copy(Yg[Dt]),ct.lookAt(Rc),ct.updateMatrixWorld(),Lt.makeTranslation(-Er.x,-Er.y,-Er.z),Bu.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Bu,ct.coordinateSystem,ct.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,Dt),i.clear();else{Dt===0&&(i.setRenderTarget(tt.map),i.clear());let ct=tt.getViewport(Dt);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),V.viewport(a)}n=tt.getFrustum(Dt),w(f,T,Qt,ht,Ct,this.type)}tt.isPointLightShadow!==!0&&this.type===Cs&&A(tt,T),tt.needsUpdate=!1}m=this.type,_.needsUpdate=!1,i.setRenderTarget(F,D,W)};function A(b,f){let T=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new bn(s.x,s.y,{format:zi,type:Zn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(f,null,T,u,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(f,null,T,p,y,null)}function L(b,f,T,F){let D=null,W=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(W!==void 0)D=W;else if(D=T.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let V=D.uuid,O=f.uuid,Y=c[V];Y===void 0&&(Y={},c[V]=Y);let it=Y[O];it===void 0&&(it=D.clone(),Y[O]=it,f.addEventListener("dispose",C)),D=it}if(D.visible=f.visible,D.wireframe=f.wireframe,F===Cs?D.side=f.shadowSide!==null?f.shadowSide:f.side:D.side=f.shadowSide!==null?f.shadowSide:g[f.side],D.alphaMap=f.alphaMap,D.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,D.map=f.map,D.clipShadows=f.clipShadows,D.clippingPlanes=f.clippingPlanes,D.clipIntersection=f.clipIntersection,D.displacementMap=f.displacementMap,D.displacementScale=f.displacementScale,D.displacementBias=f.displacementBias,D.wireframeLinewidth=f.wireframeLinewidth,D.linewidth=f.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let V=i.properties.get(D);V.light=T}return D}function w(b,f,T,F,D,W){if(b.visible===!1)return;if(b.layers.test(D)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&W===Cs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let Y=t.update(b),it=b.material;if(Array.isArray(it)){let ht=Y.groups;for(let tt=0,mt=ht.length;tt<mt;tt++){let nt=ht[tt],ot=it[nt.materialIndex];if(ot&&ot.visible){let Ct=L(b,ot,F,W);b.onBeforeShadow(i,b,f,T,Y,Ct,nt),i.renderBufferDirect(T,null,Y,Ct,b,nt),b.onAfterShadow(i,b,f,T,Y,Ct,nt)}}}else if(it.visible){let ht=L(b,it,F,W);b.onBeforeShadow(i,b,f,T,Y,ht,null),i.renderBufferDirect(T,null,Y,ht,b,null),b.onAfterShadow(i,b,f,T,Y,ht,null)}}let O=b.children;for(let Y=0,it=O.length;Y<it;Y++)w(O[Y],f,T,F,D,W)}function C(b){b.target.removeEventListener("dispose",C);for(let T in c){let F=c[T],D=b.target.uuid;D in F&&(F[D].dispose(),delete F[D])}}}function Jg(i,t){function e(){let N=!1,Q=new Ce,dt=null,xt=new Ce(0,0,0,0);return{setMask:function(Et){dt!==Et&&!N&&(i.colorMask(Et,Et,Et,Et),dt=Et)},setLocked:function(Et){N=Et},setClear:function(Et,Tt,Gt,vt,ie){ie===!0&&(Et*=vt,Tt*=vt,Gt*=vt),Q.set(Et,Tt,Gt,vt),xt.equals(Q)===!1&&(i.clearColor(Et,Tt,Gt,vt),xt.copy(Q))},reset:function(){N=!1,dt=null,xt.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,dt=null,xt=null,Et=null;return{setReversed:function(Tt){if(Q!==Tt){let Gt=t.get("EXT_clip_control");Tt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Q=Tt;let vt=Et;Et=null,this.setClear(vt)}},getReversed:function(){return Q},setTest:function(Tt){Tt?Mt(i.DEPTH_TEST):jt(i.DEPTH_TEST)},setMask:function(Tt){dt!==Tt&&!N&&(i.depthMask(Tt),dt=Tt)},setFunc:function(Tt){if(Q&&(Tt=fu[Tt]),xt!==Tt){switch(Tt){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Tt}},setLocked:function(Tt){N=Tt},setClear:function(Tt){Et!==Tt&&(Et=Tt,Q&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){N=!1,dt=null,xt=null,Et=null,Q=!1}}}function s(){let N=!1,Q=null,dt=null,xt=null,Et=null,Tt=null,Gt=null,vt=null,ie=null;return{setTest:function(zt){N||(zt?Mt(i.STENCIL_TEST):jt(i.STENCIL_TEST))},setMask:function(zt){Q!==zt&&!N&&(i.stencilMask(zt),Q=zt)},setFunc:function(zt,Pt,te){(dt!==zt||xt!==Pt||Et!==te)&&(i.stencilFunc(zt,Pt,te),dt=zt,xt=Pt,Et=te)},setOp:function(zt,Pt,te){(Tt!==zt||Gt!==Pt||vt!==te)&&(i.stencilOp(zt,Pt,te),Tt=zt,Gt=Pt,vt=te)},setLocked:function(zt){N=zt},setClear:function(zt){ie!==zt&&(i.clearStencil(zt),ie=zt)},reset:function(){N=!1,Q=null,dt=null,xt=null,Et=null,Tt=null,Gt=null,vt=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},g={},u={},p=new WeakMap,d=[],y=null,_=!1,m=null,A=null,L=null,w=null,C=null,b=null,f=null,T=new se(0,0,0),F=0,D=!1,W=null,V=null,O=null,Y=null,it=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,mt=0,nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),tt=mt>=1):nt.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),tt=mt>=2);let ot=null,Ct={},Dt=i.getParameter(i.SCISSOR_BOX),Qt=i.getParameter(i.VIEWPORT),ct=new Ce().fromArray(Dt),Lt=new Ce().fromArray(Qt);function kt(N,Q,dt,xt){let Et=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(N,Tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<dt;Gt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(Q+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Tt}let Wt={};Wt[i.TEXTURE_2D]=kt(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[i.TEXTURE_2D_ARRAY]=kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(gs),ye(!1),tn(Hl),Mt(i.CULL_FACE),_e(Ji);function Mt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function jt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Me(N,Q){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Q&&u[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),u[i.DRAW_FRAMEBUFFER]=Q,u[i.READ_FRAMEBUFFER]=Q,!0):u[N]===Q?!1:(i.bindFramebuffer(N,Q),u[N]=Q,!0)}function Xt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function fe(N,Q){let dt=d,xt=!1;if(N){dt=p.get(Q),dt===void 0&&(dt=[],p.set(Q,dt));let Et=N.textures;if(dt.length!==Et.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Gt=Et.length;Tt<Gt;Tt++)dt[Tt]=i.COLOR_ATTACHMENT0+Tt;dt.length=Et.length,xt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(dt)}function Ae(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let Ot={[$i]:i.FUNC_ADD,[Uh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};Ot[Oh]=i.MIN,Ot[Bh]=i.MAX;let $t={[zh]:i.ZERO,[kh]:i.ONE,[Gh]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[Xh]:i.DST_COLOR,[Hh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[Zl]:i.ONE_MINUS_SRC_ALPHA,[qh]:i.ONE_MINUS_DST_COLOR,[Wh]:i.ONE_MINUS_DST_ALPHA,[Zh]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[$h]:i.CONSTANT_ALPHA,[Kh]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(N,Q,dt,xt,Et,Tt,Gt,vt,ie,zt){if(N===Ji){_===!0&&(jt(i.BLEND),_=!1);return}if(_===!1&&(Mt(i.BLEND),_=!0),N!==Nh){if(N!==m||zt!==D){if((A!==$i||C!==$i)&&(i.blendEquation(i.FUNC_ADD),A=$i,C=$i),zt)switch(N){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",N);break}else switch(N){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",N);break}L=null,w=null,b=null,f=null,T.set(0,0,0),F=0,m=N,D=zt}return}Et=Et||Q,Tt=Tt||dt,Gt=Gt||xt,(Q!==A||Et!==C)&&(i.blendEquationSeparate(Ot[Q],Ot[Et]),A=Q,C=Et),(dt!==L||xt!==w||Tt!==b||Gt!==f)&&(i.blendFuncSeparate($t[dt],$t[xt],$t[Tt],$t[Gt]),L=dt,w=xt,b=Tt,f=Gt),(vt.equals(T)===!1||ie!==F)&&(i.blendColor(vt.r,vt.g,vt.b,ie),T.copy(vt),F=ie),m=N,D=!1}function Be(N,Q){N.side===ln?jt(i.CULL_FACE):Mt(i.CULL_FACE);let dt=N.side===$e;Q&&(dt=!dt),ye(dt),N.blending===Is&&N.transparent===!1?_e(Ji):_e(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;o.setTest(xt),xt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(N){W!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),W=N)}function tn(N){N!==Ph?(Mt(i.CULL_FACE),N!==V&&(N===Hl?i.cullFace(i.BACK):N===Lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):jt(i.CULL_FACE),V=N}function Le(N){N!==O&&(tt&&i.lineWidth(N),O=N)}function Ie(N,Q,dt){N?(Mt(i.POLYGON_OFFSET_FILL),(Y!==Q||it!==dt)&&(Y=Q,it=dt,a.getReversed()&&(Q=-Q,dt=-dt),i.polygonOffset(Q,dt))):jt(i.POLYGON_OFFSET_FILL)}function en(N){N?Mt(i.SCISSOR_TEST):jt(i.SCISSOR_TEST)}function re(N){N===void 0&&(N=i.TEXTURE0+ht-1),ot!==N&&(i.activeTexture(N),ot=N)}function G(N,Q,dt){dt===void 0&&(ot===null?dt=i.TEXTURE0+ht-1:dt=ot);let xt=Ct[dt];xt===void 0&&(xt={type:void 0,texture:void 0},Ct[dt]=xt),(xt.type!==N||xt.texture!==Q)&&(ot!==dt&&(i.activeTexture(dt),ot=dt),i.bindTexture(N,Q||Wt[N]),xt.type=N,xt.texture=Q)}function nn(){let N=Ct[ot];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function St(){try{i.texSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function S(){try{i.texStorage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function K(){try{i.texImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function _t(){try{i.texImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function ut(N){return g[N]!==void 0?g[N]:i.getParameter(N)}function bt(N,Q){g[N]!==Q&&(i.pixelStorei(N,Q),g[N]=Q)}function Rt(N){ct.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ct.copy(N))}function rt(N){Lt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Lt.copy(N))}function lt(N,Q){let dt=c.get(Q);dt===void 0&&(dt=new WeakMap,c.set(Q,dt));let xt=dt.get(N);xt===void 0&&(xt=i.getUniformBlockIndex(Q,N.name),i.uniformBlockBinding(Q,xt,xt),dt.set(N,xt))}function At(N,Q,dt){let Et=c.get(Q).get(N);l[Et]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,dt),l[Et]=dt)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},ot=null,Ct={},u={},l={},p=new WeakMap,d=[],y=null,_=!1,m=null,A=null,L=null,w=null,C=null,b=null,f=null,T=new se(0,0,0),F=0,D=!1,W=null,V=null,O=null,Y=null,it=null,ct.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:jt,bindFramebuffer:Me,getBoundFramebuffer:Xt,drawBuffers:fe,useProgram:Ae,setBlending:_e,setMaterial:Be,setFlipSided:ye,setCullFace:tn,setLineWidth:Le,setPolygonOffset:Ie,setScissorTest:en,activeTexture:re,bindTexture:G,unbindTexture:nn,compressedTexImage2D:me,compressedTexImage3D:xe,texImage2D:K,texImage3D:_t,pixelStorei:bt,getParameter:ut,updateUBOMapping:lt,uniformBlockBinding:At,texStorage2D:I,texStorage3D:S,texSubImage2D:St,texSubImage3D:Pe,compressedTexSubImage2D:Jt,compressedTexSubImage3D:ee,scissor:Rt,viewport:rt,reset:Nt}}function $g(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap,g=new Set,u,p=new WeakMap,d=new Set,y=new FinalizationRegistry(I=>d.delete(I)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,S){return _?new OffscreenCanvas(I,S):Ks("canvas")}function A(I,S,K){let _t=1,ut=ee(I);if((ut.width>K||ut.height>K)&&(_t=K/Math.max(ut.width,ut.height)),_t<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let bt=Math.floor(_t*ut.width),Rt=Math.floor(_t*ut.height);u===void 0&&(u=m(bt,Rt));let rt=S?m(bt,Rt):u;return rt.width=bt,rt.height=Rt,rt.getContext("2d").drawImage(I,0,0,bt,Rt),Kt("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+bt+"x"+Rt+")."),rt}else return"data"in I&&Kt("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),I;return I}function L(I){return I.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function w(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,S,K,_t,ut,bt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Rt;_t&&(Rt=t.get("EXT_texture_norm16"),Rt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=S;if(S===i.RED&&(K===i.FLOAT&&(rt=i.R32F),K===i.HALF_FLOAT&&(rt=i.R16F),K===i.UNSIGNED_BYTE&&(rt=i.R8),K===i.UNSIGNED_SHORT&&Rt&&(rt=Rt.R16_EXT),K===i.SHORT&&Rt&&(rt=Rt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.R8UI),K===i.UNSIGNED_SHORT&&(rt=i.R16UI),K===i.UNSIGNED_INT&&(rt=i.R32UI),K===i.BYTE&&(rt=i.R8I),K===i.SHORT&&(rt=i.R16I),K===i.INT&&(rt=i.R32I)),S===i.RG&&(K===i.FLOAT&&(rt=i.RG32F),K===i.HALF_FLOAT&&(rt=i.RG16F),K===i.UNSIGNED_BYTE&&(rt=i.RG8),K===i.UNSIGNED_SHORT&&Rt&&(rt=Rt.RG16_EXT),K===i.SHORT&&Rt&&(rt=Rt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RG8UI),K===i.UNSIGNED_SHORT&&(rt=i.RG16UI),K===i.UNSIGNED_INT&&(rt=i.RG32UI),K===i.BYTE&&(rt=i.RG8I),K===i.SHORT&&(rt=i.RG16I),K===i.INT&&(rt=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),K===i.UNSIGNED_INT&&(rt=i.RGB32UI),K===i.BYTE&&(rt=i.RGB8I),K===i.SHORT&&(rt=i.RGB16I),K===i.INT&&(rt=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),K===i.UNSIGNED_INT&&(rt=i.RGBA32UI),K===i.BYTE&&(rt=i.RGBA8I),K===i.SHORT&&(rt=i.RGBA16I),K===i.INT&&(rt=i.RGBA32I)),S===i.RGB&&(K===i.UNSIGNED_SHORT&&Rt&&(rt=Rt.RGB16_EXT),K===i.SHORT&&Rt&&(rt=Rt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),S===i.RGBA){let lt=bt?$s:pe.getTransfer(ut);K===i.FLOAT&&(rt=i.RGBA32F),K===i.HALF_FLOAT&&(rt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(rt=lt===Te?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Rt&&(rt=Rt.RGBA16_EXT),K===i.SHORT&&Rt&&(rt=Rt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function f(I,S){let K;return I?S===null||S===Yn||S===Qi?K=i.DEPTH24_STENCIL8:S===_n?K=i.DEPTH32F_STENCIL8:S===Ps&&(K=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Yn||S===Qi?K=i.DEPTH_COMPONENT24:S===_n?K=i.DEPTH_COMPONENT32F:S===Ps&&(K=i.DEPTH_COMPONENT16),K}function T(I,S){return L(I)===!0||I.isFramebufferTexture&&I.minFilter!==ke&&I.minFilter!==dn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function F(I){let S=new WeakRef(I);n.get(I).__ref=S,d.add(S),y.register(I,S,S)}function D(I){let S=n.get(I).__ref;S!==void 0&&(d.delete(S),y.unregister(S))}function W(I){O(I.target)}function V(I){Y(I.target)}function O(I){I.removeEventListener("dispose",W),D(I),ht(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&g.delete(I)}function Y(I){I.removeEventListener("dispose",V),D(I),mt(I)}function it(){for(let I of d){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?Y(S):O(S))}d.clear(),g.clear()}function ht(I){let S=n.get(I);if(S.__webglInit===void 0)return;let K=I.source,_t=p.get(K);if(_t){let ut=_t[S.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&tt(I),Object.keys(_t).length===0&&p.delete(K)}n.remove(I)}function tt(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let K=I.source,_t=p.get(K);delete _t[S.__cacheKey],a.memory.textures--}function mt(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let K=I.depthTexture;if(K&&K.renderTarget===I&&O(K),I.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(S.__webglFramebuffer[ut]))for(let bt=0;bt<S.__webglFramebuffer[ut].length;bt++)i.deleteFramebuffer(S.__webglFramebuffer[ut][bt]);else i.deleteFramebuffer(S.__webglFramebuffer[ut]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ut])}else{if(Array.isArray(S.__webglFramebuffer))for(let ut=0;ut<S.__webglFramebuffer.length;ut++)i.deleteFramebuffer(S.__webglFramebuffer[ut]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ut=0;ut<S.__webglColorRenderbuffer.length;ut++)S.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ut]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let _t=I.textures;for(let ut=0,bt=_t.length;ut<bt;ut++){let Rt=n.get(_t[ut]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(_t[ut])}n.remove(I)}let nt=0;function ot(){nt=0}function Ct(){return nt}function Dt(I){nt=I}function Qt(){let I=nt;return I>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,I}function ct(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function Lt(I,S){let K=n.get(I);if(I.isVideoTexture&&Pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let _t=I.image;if(_t===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(K,I,S);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function kt(I,S){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){_e(K,I,S);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function Wt(I,S){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){_e(K,I,S);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function Mt(I,S){let K=n.get(I);if(I.version>0&&K.__version!==I.version){Be(K,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}let jt={[_s]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},Me={[ke]:i.NEAREST,[io]:i.NEAREST_MIPMAP_NEAREST,[ic]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[tu]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},Xt={[su]:i.NEVER,[fc]:i.ALWAYS,[ru]:i.LESS,[uc]:i.LEQUAL,[au]:i.EQUAL,[dc]:i.GEQUAL,[ou]:i.GREATER,[lu]:i.NOTEQUAL};function fe(I,S){let K=S.magFilter,_t=S.minFilter;if(S.type===_n&&S.format!==ni&&S.format!==li&&t.has("OES_texture_float_linear")===!1&&((K!==ke||_t!==ke&&_t!==io)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=ke,_t=_t!==ke&&_t!==dn&&S.mipmaps.length>0?io:ke),i.texParameteri(I,i.TEXTURE_WRAP_S,jt[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,jt[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,jt[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Me[K]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Me[_t]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ke||S.minFilter!==ic&&S.minFilter!==Ki||S.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ae(I,S){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",W),F(S));let _t=S.source,ut=p.get(_t);ut===void 0&&(ut={},p.set(_t,ut));let bt=ct(S);if(bt!==I.__cacheKey){ut[bt]===void 0&&(ut[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ut[bt].usedTimes++;let Rt=ut[I.__cacheKey];Rt!==void 0&&(ut[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&tt(S)),I.__cacheKey=bt,I.__webglTexture=ut[bt].texture}return K}function Ot(I,S,K){return Math.floor(Math.floor(I/K)/S)}function $t(I,S,K,_t){let bt=I.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,K,_t,S.data);else{bt.sort((Nt,N)=>Nt.start-N.start);let Rt=0;for(let Nt=1;Nt<bt.length;Nt++){let N=bt[Rt],Q=bt[Nt],dt=N.start+N.count,xt=Ot(Q.start,S.width,4),Et=Ot(N.start,S.width,4);Q.start<=dt+1&&xt===Et&&Ot(Q.start+Q.count-1,S.width,4)===xt?N.count=Math.max(N.count,Q.start+Q.count-N.start):(++Rt,bt[Rt]=Q)}bt.length=Rt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Nt=0,N=bt.length;Nt<N;Nt++){let Q=bt[Nt],dt=Math.floor(Q.start/4),xt=Math.ceil(Q.count/4),Et=dt%S.width,Tt=Math.floor(dt/S.width),Gt=xt,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,Et,Tt,Gt,vt,K,_t,S.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function _e(I,S,K){let _t=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(_t=i.TEXTURE_3D);let ut=Ae(I,S),bt=S.source;e.bindTexture(_t,I.__webglTexture,i.TEXTURE0+K);let Rt=n.get(bt);if(bt.version!==Rt.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let vt=pe.getPrimaries(pe.workingColorSpace),ie=S.colorSpace===Mi?null:pe.getPrimaries(S.colorSpace),zt=S.colorSpace===Mi||vt===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let lt=A(S.image,!1,s.maxTextureSize);lt=Jt(S,lt);let At=r.convert(S.format,S.colorSpace),Nt=r.convert(S.type),N=b(S.internalFormat,At,Nt,S.normalized,S.colorSpace,S.isVideoTexture);fe(_t,S);let Q,dt=S.mipmaps,xt=S.isVideoTexture!==!0,Et=Rt.__version===void 0||ut===!0,Tt=bt.dataReady,Gt=T(S,lt);if(S.isDepthTexture)N=f(S.format===li,S.type),Et&&(xt?e.texStorage2D(i.TEXTURE_2D,1,N,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,N,lt.width,lt.height,0,At,Nt,null));else if(S.isDataTexture)if(dt.length>0){xt&&Et&&e.texStorage2D(i.TEXTURE_2D,Gt,N,dt[0].width,dt[0].height);for(let vt=0,ie=dt.length;vt<ie;vt++)Q=dt[vt],xt?Tt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Q.width,Q.height,At,Nt,Q.data):e.texImage2D(i.TEXTURE_2D,vt,N,Q.width,Q.height,0,At,Nt,Q.data);S.generateMipmaps=!1}else xt?(Et&&e.texStorage2D(i.TEXTURE_2D,Gt,N,lt.width,lt.height),Tt&&$t(S,lt,At,Nt)):e.texImage2D(i.TEXTURE_2D,0,N,lt.width,lt.height,0,At,Nt,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,N,dt[0].width,dt[0].height,lt.depth);for(let vt=0,ie=dt.length;vt<ie;vt++)if(Q=dt[vt],S.format!==Jn)if(At!==null)if(xt){if(Tt)if(S.layerUpdates.size>0){let zt=Mc(Q.width,Q.height,S.format,S.type);for(let Pt of S.layerUpdates){let te=Q.data.subarray(Pt*zt/Q.data.BYTES_PER_ELEMENT,(Pt+1)*zt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Pt,Q.width,Q.height,1,At,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Q.width,Q.height,lt.depth,At,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,N,Q.width,Q.height,lt.depth,0,Q.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Q.width,Q.height,lt.depth,At,Nt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,N,Q.width,Q.height,lt.depth,0,At,Nt,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xt&&Et&&e.texStorage2D(i.TEXTURE_2D,Gt,N,dt[0].width,dt[0].height);for(let vt=0,ie=dt.length;vt<ie;vt++)Q=dt[vt],S.format!==Jn?At!==null?xt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,Q.width,Q.height,At,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,N,Q.width,Q.height,0,Q.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Tt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Q.width,Q.height,At,Nt,Q.data):e.texImage2D(i.TEXTURE_2D,vt,N,Q.width,Q.height,0,At,Nt,Q.data)}else if(S.isDataArrayTexture)if(xt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,N,lt.width,lt.height,lt.depth),Tt)if(S.layerUpdates.size>0){let vt=Mc(lt.width,lt.height,S.format,S.type);for(let ie of S.layerUpdates){let zt=lt.data.subarray(ie*vt/lt.data.BYTES_PER_ELEMENT,(ie+1)*vt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,lt.width,lt.height,1,At,Nt,zt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,At,Nt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,lt.width,lt.height,lt.depth,0,At,Nt,lt.data);else if(S.isData3DTexture)xt?(Et&&e.texStorage3D(i.TEXTURE_3D,Gt,N,lt.width,lt.height,lt.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,At,Nt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,N,lt.width,lt.height,lt.depth,0,At,Nt,lt.data);else if(S.isFramebufferTexture){if(Et)if(xt)e.texStorage2D(i.TEXTURE_2D,Gt,N,lt.width,lt.height);else{let vt=lt.width,ie=lt.height;for(let zt=0;zt<Gt;zt++)e.texImage2D(i.TEXTURE_2D,zt,N,vt,ie,0,At,Nt,null),vt>>=1,ie>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let vt=i.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==vt){vt.appendChild(lt),g.add(S),vt.onpaint=te=>{let Se=te.changedElements;for(let ue of g)Se.includes(ue.image)&&(ue.needsUpdate=!0)},vt.requestPaint();return}let ie;try{ie=vt.getElementImageDefaultSize(lt)}catch(te){if(te.name!=="InvalidStateError")throw te;vt.requestPaint();return}let zt=Math.ceil(ie.width),Pt=Math.ceil(ie.height);if(zt===0||Pt===0)return;(Et||I.__width!==zt||I.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=zt,I.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:zt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(xt&&Et){let vt=ee(dt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,N,vt.width,vt.height)}for(let vt=0,ie=dt.length;vt<ie;vt++)Q=dt[vt],xt?Tt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,At,Nt,Q):e.texImage2D(i.TEXTURE_2D,vt,N,At,Nt,Q);S.generateMipmaps=!1}else if(xt){if(Et){let vt=ee(lt);e.texStorage2D(i.TEXTURE_2D,Gt,N,vt.width,vt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Nt,lt)}else e.texImage2D(i.TEXTURE_2D,0,N,At,Nt,lt);L(S)&&S.mipmapsAutoUpdate===!0&&w(_t),Rt.__version=bt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Be(I,S,K){if(S.image.length!==6)return;let _t=Ae(I,S),ut=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+K);let bt=n.get(ut);if(ut.version!==bt.__version||_t===!0){e.activeTexture(i.TEXTURE0+K);let Rt=pe.getPrimaries(pe.workingColorSpace),rt=S.colorSpace===Mi?null:pe.getPrimaries(S.colorSpace),lt=S.colorSpace===Mi||Rt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let At=S.isCompressedTexture||S.image[0].isCompressedTexture,Nt=S.image[0]&&S.image[0].isDataTexture,N=[];for(let Pt=0;Pt<6;Pt++)!At&&!Nt?N[Pt]=A(S.image[Pt],!0,s.maxCubemapSize):N[Pt]=Nt?S.image[Pt].image:S.image[Pt],N[Pt]=Jt(S,N[Pt]);let Q=N[0],dt=r.convert(S.format,S.colorSpace),xt=r.convert(S.type),Et=b(S.internalFormat,dt,xt,S.normalized,S.colorSpace),Tt=S.isVideoTexture!==!0,Gt=bt.__version===void 0||_t===!0,vt=ut.dataReady,ie=T(S,Q);fe(i.TEXTURE_CUBE_MAP,S);let zt;if(S.isDepthTexture){if(Et=f(S.format===li,S.type),Gt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,Q.width,Q.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Et,Q.width,Q.height,0,dt,xt,null)}else if(At){Tt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Et,Q.width,Q.height);for(let Pt=0;Pt<6;Pt++){zt=N[Pt].mipmaps;for(let te=0;te<zt.length;te++){let Se=zt[te];S.format!==Jn?dt!==null?Tt?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te,0,0,Se.width,Se.height,dt,Se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te,Et,Se.width,Se.height,0,Se.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te,0,0,Se.width,Se.height,dt,xt,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te,Et,Se.width,Se.height,0,dt,xt,Se.data)}}}else{if(zt=S.mipmaps,Tt&&Gt){zt.length>0&&ie++;let Pt=ee(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Et,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Nt){Tt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,N[Pt].width,N[Pt].height,dt,xt,N[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Et,N[Pt].width,N[Pt].height,0,dt,xt,N[Pt].data);for(let te=0;te<zt.length;te++){let ue=zt[te].image[Pt].image;Tt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te+1,0,0,ue.width,ue.height,dt,xt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te+1,Et,ue.width,ue.height,0,dt,xt,ue.data)}}else{Tt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,dt,xt,N[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Et,dt,xt,N[Pt]);for(let te=0;te<zt.length;te++){let Se=zt[te];Tt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te+1,0,0,dt,xt,Se.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te+1,Et,dt,xt,Se.image[Pt])}}}L(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),bt.__version=ut.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ye(I,S,K,_t,ut,bt){let Rt=r.convert(K.format,K.colorSpace),rt=r.convert(K.type),lt=b(K.internalFormat,Rt,rt,K.normalized,K.colorSpace),At=n.get(S),Nt=n.get(K);if(Nt.__renderTarget=S,!At.__hasExternalTextures){let N=Math.max(1,S.width>>bt),Q=Math.max(1,S.height>>bt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,bt,lt,N,Q,S.depth,0,Rt,rt,null):e.texImage2D(ut,bt,lt,N,Q,0,Rt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),St(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ut,Nt.__webglTexture,0,xe(S)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,ut,Nt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(I,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let _t=S.depthTexture,ut=_t&&_t.isDepthTexture?_t.type:null,bt=f(S.stencilBuffer,ut),Rt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(S),bt,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(S),bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,I)}else{let _t=S.textures;for(let ut=0;ut<_t.length;ut++){let bt=_t[ut],Rt=r.convert(bt.format,bt.colorSpace),rt=r.convert(bt.type),lt=b(bt.internalFormat,Rt,rt,bt.normalized,bt.colorSpace);St(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(S),lt,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(S),lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,lt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(I,S,K){let _t=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(S.depthTexture);ut.__renderTarget=S;let bt=_t?S.depthTexture.image[0]:S.depthTexture.image;(!ut.__webglTexture||bt.width!==S.width||bt.height!==S.height)&&(bt.width=S.width,bt.height=S.height,S.depthTexture.needsUpdate=!0),_t?Mt(S.depthTexture,0):Lt(S.depthTexture,0);let Rt=ut.__webglTexture,rt=xe(S),lt=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,At=S.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ni)St(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,lt,Rt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,At,lt,Rt,0);else if(S.depthTexture.format===li)St(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,lt,Rt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,At,lt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(I){let S=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let _t=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),_t){let ut=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,_t.removeEventListener("dispose",ut)};_t.addEventListener("dispose",ut),S.__depthDisposeCallback=ut}S.__boundDepthTexture=_t}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(K)for(let _t=0;_t<6;_t++)Le(S.__webglFramebuffer[_t],I,_t);else I.texture.mipmaps.length>0?Le(S.__webglFramebuffer[0],I,0):Le(S.__webglFramebuffer,I,0);else if(K){S.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[_t]),S.__webglDepthbuffer[_t]===void 0)S.__webglDepthbuffer[_t]=i.createRenderbuffer(),tn(S.__webglDepthbuffer[_t],I,!1);else{let ut=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=S.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,bt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),tn(S.__webglDepthbuffer,I,!1);else{let ut=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function en(I,S,K){let _t=n.get(I);S!==void 0&&ye(_t.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ie(I)}function re(I){let S=I.texture,K=n.get(I),_t=n.get(S);I.addEventListener("dispose",V),F(I);let ut=I.textures,bt=I.isWebGLCubeRenderTarget===!0,Rt=ut.length>1;if(Rt||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=S.version,a.memory.textures++),bt){K.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(S.mipmaps.length>0){K.__webglFramebuffer[rt]=[];for(let lt=0;lt<S.mipmaps.length;lt++)K.__webglFramebuffer[rt][lt]=i.createFramebuffer()}else K.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){K.__webglFramebuffer=[];for(let rt=0;rt<S.mipmaps.length;rt++)K.__webglFramebuffer[rt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let rt=0,lt=ut.length;rt<lt;rt++){let At=n.get(ut[rt]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&St(I)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let rt=0;rt<ut.length;rt++){let lt=ut[rt];K.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[rt]);let At=r.convert(lt.format,lt.colorSpace),Nt=r.convert(lt.type),N=b(lt.internalFormat,At,Nt,lt.normalized,lt.colorSpace,I.isXRRenderTarget===!0),Q=xe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,K.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),tn(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),fe(i.TEXTURE_CUBE_MAP,S);for(let rt=0;rt<6;rt++)if(S.mipmaps.length>0)for(let lt=0;lt<S.mipmaps.length;lt++)ye(K.__webglFramebuffer[rt][lt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,lt);else ye(K.__webglFramebuffer[rt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);L(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let rt=0,lt=ut.length;rt<lt;rt++){let At=ut[rt],Nt=n.get(At),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Nt.__webglTexture),fe(N,At),ye(K.__webglFramebuffer,I,At,i.COLOR_ATTACHMENT0+rt,N,0),L(At)&&w(N)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(rt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,_t.__webglTexture),fe(rt,S),S.mipmaps.length>0)for(let lt=0;lt<S.mipmaps.length;lt++)ye(K.__webglFramebuffer[lt],I,S,i.COLOR_ATTACHMENT0,rt,lt);else ye(K.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,rt,0);L(S)?w(rt):S.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Ie(I)}function G(I){let S=I.textures;for(let K=0,_t=S.length;K<_t;K++){let ut=S[K];if(L(ut)&&ut.mipmapsAutoUpdate===!0){let bt=C(I),Rt=n.get(ut).__webglTexture;e.bindTexture(bt,Rt),w(bt),e.unbindTexture()}}}let nn=[];function me(I){if(I.samples>0){if(St(I)===!1){let S=I.textures,K=I.width,_t=I.height,ut=i.COLOR_BUFFER_BIT,bt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(I),rt=S.length>1;if(rt)for(let At=0;At<S.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let At=0;At<S.length;At++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);let Nt=n.get(S[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,K,_t,0,0,K,_t,ut,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+At),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&nn.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let At=0;At<S.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);let Nt=n.get(S[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function xe(I){return Math.min(s.maxSamples,I.samples)}function St(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pe(I){let S=a.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Jt(I,S){let K=I.colorSpace,_t=I.format,ut=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==Js&&K!==Mi&&(pe.getTransfer(K)===Te?(_t!==Jn||ut!==gn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",K)),S}function ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=ot,this.getTextureUnits=Ct,this.setTextureUnits=Dt,this.setTexture2D=Lt,this.setTexture2DArray=kt,this.setTexture3D=Wt,this.setTextureCube=Mt,this.rebindTextures=en,this.setupRenderTarget=re,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=St,this.dispose=it}function Kg(i,t){function e(n,s=Mi){let r,a=pe.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sc)return i.BYTE;if(n===rc)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===so)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===lc)return i.ALPHA;if(n===cc)return i.RGB;if(n===Jn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===hc)return i.RED;if(n===oo)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===lo)return i.RG_INTEGER;if(n===co)return i.RGBA_INTEGER;if(n===yr||n===Mr||n===Sr||n===br)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ho||n===uo||n===fo||n===po)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mo||n===go||n===_o||n===xo||n===vo||n===Tr||n===yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mo||n===go)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_o)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xo)return r.COMPRESSED_R11_EAC;if(n===vo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Tr)return r.COMPRESSED_RG11_EAC;if(n===yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mo||n===So||n===bo||n===To||n===Ao||n===wo||n===Eo||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===No)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===So)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Po)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===No)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Fo||n===Oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bo||n===zo||n===Ar||n===ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fn({vertexShader:Qg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,u=null,p=null,d=null,y=typeof XRWebGLBinding<"u",_=new Fc,m={},A=e.getContextAttributes(),L=null,w=null,C=[],b=[],f=new Zt,T=null,F=null,D=new un;D.viewport=new Ce;let W=new un;W.viewport=new Ce;let V=[D,W],O=new to,Y=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Lt=C[ct];return Lt===void 0&&(Lt=new Ms,C[ct]=Lt),Lt.getTargetRaySpace()},this.getControllerGrip=function(ct){let Lt=C[ct];return Lt===void 0&&(Lt=new Ms,C[ct]=Lt),Lt.getGripSpace()},this.getHand=function(ct){let Lt=C[ct];return Lt===void 0&&(Lt=new Ms,C[ct]=Lt),Lt.getHandSpace()};function ht(ct){let Lt=b.indexOf(ct.inputSource);if(Lt===-1)return;let kt=C[Lt];kt!==void 0&&(kt.update(ct.inputSource,ct.frame,c||a),kt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function tt(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",mt);for(let ct=0;ct<C.length;ct++){let Lt=b[ct];Lt!==null&&(b[ct]=null,C[ct].disconnect(Lt))}Y=null,it=null,_.reset();for(let ct in m)delete m[ct];if(t.setRenderTarget(L),p=null,u=null,g=null,s=null,w=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(f.width,f.height,!1),F!==null){let ct=F.camera;ct.fov=F.fov,ct.zoom=F.zoom,ct.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return g===null&&y&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",mt),A.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,Wt=null,Mt=null;A.depth&&(Mt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=A.stencil?li:ni,Wt=A.stencil?Qi:Yn);let jt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};g=this.getBinding(),u=g.createProjectionLayer(jt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new bn(u.textureWidth,u.textureHeight,{format:Jn,type:gn,depthTexture:new vi(u.textureWidth,u.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let kt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,kt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new bn(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function mt(ct){for(let Lt=0;Lt<ct.removed.length;Lt++){let kt=ct.removed[Lt],Wt=b.indexOf(kt);Wt>=0&&(b[Wt]=null,C[Wt].disconnect(kt))}for(let Lt=0;Lt<ct.added.length;Lt++){let kt=ct.added[Lt],Wt=b.indexOf(kt);if(Wt===-1){for(let jt=0;jt<C.length;jt++)if(jt>=b.length){b.push(kt),Wt=jt;break}else if(b[jt]===null){b[jt]=kt,Wt=jt;break}if(Wt===-1)break}let Mt=C[Wt];Mt&&Mt.connect(kt)}}function nt(ct,Lt){Lt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Lt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let Lt=ct.near,kt=ct.far;_.texture!==null&&(_.depthNear>0&&(Lt=_.depthNear),_.depthFar>0&&(kt=_.depthFar)),O.near=W.near=D.near=Lt,O.far=W.far=D.far=kt,(Y!==O.near||it!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),Y=O.near,it=O.far),O.layers.mask=ct.layers.mask|6,D.layers.mask=O.layers.mask&-5,W.layers.mask=O.layers.mask&-3;let Wt=ct.parent,Mt=O.cameras;nt(O,Wt);for(let jt=0;jt<Mt.length;jt++)nt(Mt[jt],Wt);O.projectionMatrix.copy(D.projectionMatrix),O.projectionMatrixInverse.copy(D.projectionMatrixInverse),F===null&&ct.isPerspectiveCamera&&(F={camera:ct,fov:ct.fov,zoom:ct.zoom}),ot(ct,O,Wt)};function ot(ct,Lt,kt){kt===null?ct.matrix.copy(Lt.matrixWorld):(ct.matrix.copy(kt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Lt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Lt.projectionMatrix),ct.projectionMatrixInverse.copy(Lt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=ba*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ct){l=ct,u!==null&&(u.fixedFoveation=ct),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ct)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(O)},this.getCameraTexture=function(ct){return m[ct]};let Ct=null;function Dt(ct,Lt){if(h=Lt.getViewerPose(c||a),d=Lt,h!==null){let kt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Wt=!1;kt.length!==O.cameras.length&&(O.cameras.length=0,Wt=!0);for(let Xt=0;Xt<kt.length;Xt++){let fe=kt[Xt],Ae=null;if(p!==null)Ae=p.getViewport(fe);else{let $t=g.getViewSubImage(u,fe);Ae=$t.viewport,Xt===0&&(t.setRenderTargetTextures(w,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(w))}let Ot=V[Xt];Ot===void 0&&(Ot=new un,Ot.layers.enable(Xt),Ot.viewport=new Ce,V[Xt]=Ot),Ot.matrix.fromArray(fe.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(fe.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Xt===0&&(O.matrix.copy(Ot.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Wt===!0&&O.cameras.push(Ot)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){g=n.getBinding();let Xt=g.getDepthInformation(kt[0]);Xt&&Xt.isValid&&Xt.texture&&_.init(Xt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&y){t.state.unbindTexture(),g=n.getBinding();for(let Xt=0;Xt<kt.length;Xt++){let fe=kt[Xt].camera;if(fe){let Ae=m[fe];Ae||(Ae=new ar,m[fe]=Ae);let Ot=g.getCameraImage(fe);Ae.sourceTexture=Ot}}}}for(let kt=0;kt<C.length;kt++){let Wt=b[kt],Mt=C[kt];Wt!==null&&Mt!==void 0&&Mt.update(Wt,Lt,c||a)}Ct&&Ct(ct,Lt),Lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Lt}),d=null}let Qt=new zu;Qt.setAnimationLoop(Dt),this.setAnimationLoop=function(ct){Ct=ct},this.dispose=function(){}}},t_=new le,Ju=new ae;Ju.set(-1,0,0,0,1,0,0,0,1);function e_(i,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function n(_,m){m.color.getRGB(_.fogColor.value,xc(i)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,A,L,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(_,m):m.isMeshLambertMaterial?(r(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(_,m),g(_,m)):m.isMeshPhongMaterial?(r(_,m),h(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(_,m),u(_,m),m.isMeshPhysicalMaterial&&p(_,m,w)):m.isMeshMatcapMaterial?(r(_,m),d(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),y(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&o(_,m)):m.isPointsMaterial?l(_,m,A,L):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===$e&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===$e&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let A=t.get(m),L=A.envMap,w=A.envMapRotation;L&&(_.envMap.value=L,_.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(w)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Ju),_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function o(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,A,L){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*A,_.scale.value=L*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function g(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function u(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function p(_,m,A){_.ior.value=m.ior,m.diffuseRoughness>0&&(_.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.retroreflectivity>0&&(_.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=A.texture,_.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function d(_,m){m.matcap&&(_.matcap.value=m.matcap)}function y(_,m){let A=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(A.matrixWorld),_.nearDistance.value=A.shadow.camera.near,_.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n_(i,t,e,n){let s={},r={};function a(A,L){let w=L.program;n.uniformBlockBinding(A,w,s[A.id])}function o(A,L){let w=s[A.id];w===void 0&&(d(A),w=l(A),s[A.id]=w,A.addEventListener("dispose",_));let C=L.program;n.updateUBOMapping(A,C);let b=t.render.frame;r[A.id]!==b&&(c(A),r[A.id]=b)}function l(A){let L=i.createBuffer(),w=A.__size,C=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function c(A){let L=s[A.id],w=A.uniforms,C=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let b=0,f=w.length;b<f;b++){let T=w[b];if(Array.isArray(T))for(let F=0,D=T.length;F<D;F++)h(T[F],b,F,C);else h(T,b,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(A,L,w,C){if(u(A,L,w,C)===!0){let b=A.__offset,f=A.value;if(Array.isArray(f)){let T=0;for(let F=0;F<f.length;F++){let D=f[F],W=y(D,!0);g(D,A.__data,T),T+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else g(f,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,A.__data)}}function g(A,L,w){typeof A=="number"||typeof A=="boolean"?L[w]=A:A.isMatrix3?(L[w]=A.elements[0],L[w+1]=A.elements[1],L[w+2]=A.elements[2],L[w+3]=0,L[w+4]=A.elements[3],L[w+5]=A.elements[4],L[w+6]=A.elements[5],L[w+7]=0,L[w+8]=A.elements[6],L[w+9]=A.elements[7],L[w+10]=A.elements[8],L[w+11]=0):ArrayBuffer.isView(A)?L.set(A.subarray(0,L.length-w),w):A.toArray(L,w)}function u(A,L,w,C){let b=A.value,f=L+"_"+w;if(Array.isArray(b)){C[f]===void 0&&(C[f]=[]);let T=C[f],F=!1;for(let D=0;D<b.length;D++)p(b[D],T,D)===!0&&(F=!0);return F}return p(b,C,f)}function p(A,L,w){if(L[w]===void 0)return typeof A=="number"||typeof A=="boolean"?L[w]=A:ArrayBuffer.isView(A)?L[w]=A.slice():L[w]=A.clone(),!0;{let C=L[w];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return L[w]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(C.equals(A)===!1)return C.copy(A),!0}}return!1}function d(A){let L=A.uniforms,w=0,C=16;for(let f=0,T=L.length;f<T;f++){let F=Array.isArray(L[f])?L[f]:[L[f]];for(let D=0,W=F.length;D<W;D++){let V=F[D],O=Array.isArray(V.value)?V.value:[V.value],Y=Array.isArray(L[f])||Array.isArray(V.value),it=w;for(let tt=0,mt=O.length;tt<mt;tt++){let nt=O[tt],ot=y(nt,Y),Ct=w%C,Dt=Ct%ot.boundary,Qt=Ct+Dt;w+=Dt,Qt!==0&&C-Qt<ot.storage&&(w+=C-Qt),tt===0&&(it=w),w+=ot.storage}let ht=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new ht((w-it)/Float32Array.BYTES_PER_ELEMENT),V.__offset=it}}let b=w%C;return b>0&&(w+=C-b),A.__size=w,A.__cache={},this}function y(A,L){let w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=16,w.storage=48):A.isMatrix4?(w.boundary=16,w.storage=64):A.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(w.boundary=16,w.storage=A.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",A),L===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function _(A){let L=A.target;L.removeEventListener("dispose",_),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function m(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:m}}var i_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function s_(){return ci===null&&(ci=new Ea(i_,16,16,zi,Zn),ci.name="DFG_LUT",ci.minFilter=dn,ci.magFilter=dn,ci.wrapS=ti,ci.wrapT=ti,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var Zo=class{constructor(t={}){let{canvas:e=hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:u=!1,outputBufferType:p=gn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let y=p,_=new Set([co,lo,oo]),m=new Set([gn,Yn,Ps,Qi,ro,ao]),A=new Uint32Array(4),L=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,b=null,f=[],T=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,W=!1,V=null,O=null,Y=null,it=null;this._outputColorSpace=Je;let ht=0,tt=0,mt=null,nt=-1,ot=null,Ct=new Ce,Dt=new Ce,Qt=null,ct=new se(0),Lt=0,kt=e.width,Wt=e.height,Mt=1,jt=null,Me=null,Xt=new Ce(0,0,kt,Wt),fe=new Ce(0,0,kt,Wt),Ae=!1,Ot=new Ci,$t=new Ra,_e=!1,Be=!1,ye=new le,tn=new H,Le=new Ce,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},en=!1;function re(){return mt===null?Mt:1}let G=n;function nn(v,P){return e.getContext(v,P)}let me,xe,St,Pe,Jt,ee,I,S,K,_t,ut,bt,Rt,rt,lt,At,Nt,N,Q,dt,xt,Et,Tt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),G===null){let P="webgl2";if(G=nn(P,v),G===null)throw nn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(v){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),ne("WebGLRenderer: "+v.message),v}function Gt(){me=new m0(G),me.init(),xt=new Kg(G,me),xe=new s0(G,me,t,xt),St=new Jg(G,me),xe.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),O=G.createFramebuffer(),Y=G.createFramebuffer(),it=G.createFramebuffer(),Pe=new x0(G),Jt=new Ug,ee=new $g(G,me,St,Jt,xe,xt,Pe),I=new p0(D),S=new _f(G),Et=new n0(G,S),K=new g0(G,S,Pe,Et),_t=new y0(G,K,S,Et,Pe),N=new v0(G,xe,ee),lt=new r0(Jt),ut=new Ng(D,I,me,xe,Et,lt),bt=new e_(D,Jt),Rt=new Og,rt=new Hg(me),Nt=new e0(D,I,St,_t,d,l),At=new Zg(D,_t,xe),Tt=new n_(G,Pe,xe,St),Q=new i0(G,me,Pe),dt=new _0(G,me,Pe),Pe.programs=ut.programs,D.capabilities=xe,D.extensions=me,D.properties=Jt,D.renderLists=Rt,D.shadowMap=At,D.state=St,D.info=Pe}y!==gn&&(F=new S0(y,e.width,e.height,o,s,r));let vt=new Oc(D,G);this.xr=vt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let v=me.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=me.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(v){v===void 0||v===Mt||(Mt=v,this.setSize(kt,Wt,!1))},this.getSize=function(v){return v.set(kt,Wt)},this.setSize=function(v,P,U=!0){if(vt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}kt=v,Wt=P,e.width=Math.floor(v*Mt),e.height=Math.floor(P*Mt),U===!0&&(e.style.width=v+"px",e.style.height=P+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(kt*Mt,Wt*Mt).floor()},this.setDrawingBufferSize=function(v,P,U){kt=v,Wt=P,Mt=U,e.width=Math.floor(v*U),e.height=Math.floor(P*U),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(y===gn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Ct)},this.getViewport=function(v){return v.copy(Xt)},this.setViewport=function(v,P,U,z){v.isVector4?Xt.set(v.x,v.y,v.z,v.w):Xt.set(v,P,U,z),St.viewport(Ct.copy(Xt).multiplyScalar(re()).round())},this.getScissor=function(v){return v.copy(fe)},this.setScissor=function(v,P,U,z){v.isVector4?fe.set(v.x,v.y,v.z,v.w):fe.set(v,P,U,z),St.scissor(Dt.copy(fe).multiplyScalar(re()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(v){St.setScissorTest(Ae=v)},this.setOpaqueSort=function(v){jt=v},this.setTransparentSort=function(v){Me=v},this.getClearColor=function(v){return v.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,U=!0){let z=0;if(v){let k=!1;if(mt!==null){let st=mt.texture.format;k=_.has(st)}if(k){let st=mt.texture.type,pt=m.has(st),at=Nt.getClearColor(),gt=Nt.getClearAlpha(),Ut=at.r,qt=at.g,Yt=at.b;pt?(A[0]=Ut,A[1]=qt,A[2]=Yt,A[3]=gt,G.clearBufferuiv(G.COLOR,0,A)):(L[0]=Ut,L[1]=qt,L[2]=Yt,L[3]=gt,G.clearBufferiv(G.COLOR,0,L))}else z|=G.COLOR_BUFFER_BIT}P&&(z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),U&&(z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&G.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),V=v},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),F!==null&&F.dispose(),Nt.dispose(),Rt.dispose(),rt.dispose(),ee.dispose(),Jt.dispose(),I.dispose(),_t.dispose(),K.dispose(),Et.dispose(),Tt.dispose(),ut.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",ui),vt.removeEventListener("sessionend",Cn),zn.stop()};function ie(v){v.preventDefault(),mc("WebGLRenderer: Context Lost."),W=!0}function zt(){mc("WebGLRenderer: Context Restored."),W=!1;let v=Pe.autoReset,P=At.enabled,U=At.autoUpdate,z=At.needsUpdate,k=At.type;Gt(),Pe.autoReset=v,At.enabled=P,At.autoUpdate=U,At.needsUpdate=z,At.type=k}function Pt(v){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function te(v){let P=v.target;P.removeEventListener("dispose",te),Se(P)}function Se(v){ue(v),Jt.remove(v)}function ue(v){let P=Jt.get(v).programs;P!==void 0&&(P.forEach(function(U){ut.releaseProgram(U)}),(v.isShaderMaterial||v.isNodeMaterial)&&ut.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,U,z,k,st){P===null&&(P=Ie);let pt=k.isMesh&&k.matrixWorld.determinantAffine()<0,at=J(v,P,U,z,k);St.setMaterial(z,pt);let gt=U.index,Ut=1;if(z.wireframe===!0){if(gt=K.getWireframeAttribute(U),gt===void 0)return;Ut=2}let qt=U.drawRange,Yt=U.attributes.position,j=qt.start*Ut,yt=(qt.start+qt.count)*Ut;st!==null&&(j=Math.max(j,st.start*Ut),yt=Math.min(yt,(st.start+st.count)*Ut)),gt!==null?(j=Math.max(j,0),yt=Math.min(yt,gt.count)):Yt!=null&&(j=Math.max(j,0),yt=Math.min(yt,Yt.count));let wt=yt-j;if(wt<0||wt===1/0)return;Et.setup(k,z,at,U,gt);let Ht,Vt=Q;if(gt!==null&&(Ht=S.get(gt),Vt=dt,Vt.setIndex(Ht)),k.isMesh)z.wireframe===!0?(St.setLineWidth(z.wireframeLinewidth*re()),Vt.setMode(G.LINES)):Vt.setMode(G.TRIANGLES);else if(k.isLine){let ce=z.linewidth;ce===void 0&&(ce=1),St.setLineWidth(ce*re()),k.isLineSegments?Vt.setMode(G.LINES):k.isLineLoop?Vt.setMode(G.LINE_LOOP):Vt.setMode(G.LINE_STRIP)}else k.isPoints?Vt.setMode(G.POINTS):k.isSprite&&Vt.setMode(G.TRIANGLES);if(k.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Vt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let ce=k._multiDrawStarts,It=k._multiDrawCounts,Fe=k._multiDrawCount,oe=gt?S.get(gt).bytesPerElement:1,vn=Jt.get(z).currentProgram.getUniforms();for(let He=0;He<Fe;He++)vn.setValue(G,"_gl_DrawID",He),Vt.render(ce[He]/oe,It[He])}else if(k.isInstancedMesh)Vt.renderInstances(j,wt,k.count);else if(U.isInstancedBufferGeometry){let ce=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,It=Math.min(U.instanceCount,ce);Vt.renderInstances(j,wt,It)}else Vt.render(j,wt)};function Ye(v,P,U,z){V!==null&&v.isNodeMaterial&&V.setObject(z,v),_e===!0&&lt.setState(v,U,!1),v.transparent===!0&&v.side===ln&&v.forceSinglePass===!1?(v.side=$e,v.needsUpdate=!0,Z(v,P,z),v.side=Oi,v.needsUpdate=!0,Z(v,P,z),v.side=ln):Z(v,P,z)}this.compile=function(v,P,U=null){U===null&&(U=v),V!==null&&V.renderStart(v,P,U),b=rt.get(U),b.init(P),T.push(b),U.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),v!==U&&v.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights(),V!==null&&V.updateLights(b.state.lightsArray),Be=this.localClippingEnabled,_e=lt.init(this.clippingPlanes,Be),_e===!0&&lt.setGlobalState(this.clippingPlanes,P),V!==null&&At.render(b.state.shadowsArray,U,P);let z=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let st=k.material;if(st)if(Array.isArray(st))for(let pt=0;pt<st.length;pt++){let at=st[pt];Ye(at,U,P,k),z.add(at)}else Ye(st,U,P,k),z.add(st)}),b=T.pop(),V!==null&&V.renderEnd(),z},this.compileAsync=function(v,P,U=null){let z=this.compile(v,P,U);return new Promise(k=>{function st(){if(z.forEach(function(pt){let gt=Jt.get(pt).currentProgram;(gt===void 0||gt.isReady())&&z.delete(pt)}),z.size===0){k(v);return}setTimeout(st,10)}me.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let On=null;function Bn(v){On&&On(v)}function ui(){zn.stop()}function Cn(){zn.start()}let zn=new zu;zn.setAnimationLoop(Bn),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(v){On=v,vt.setAnimationLoop(v),v===null?zn.stop():zn.start()},vt.addEventListener("sessionstart",ui),vt.addEventListener("sessionend",Cn),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;V!==null&&V.renderStart(v,P);let U=vt.enabled===!0&&vt.isPresenting===!0,z=F!==null&&(mt===null||U)&&F.begin(D,mt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(P),P=vt.getCamera()),v.isScene===!0&&v.onBeforeRender(D,v,P,mt),b=rt.get(v,T.length),b.init(P),b.state.textureUnits=ee.getTextureUnits(),T.push(b),ye.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?$t.setFromArrayCamera(P):Ot.setFromProjectionMatrix(ye,Ln,P.reversedDepth),Be=this.localClippingEnabled,_e=lt.init(this.clippingPlanes,Be),C=Rt.get(v,f.length),C.init(),f.push(C),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let pt=D.xr.getDepthSensingMesh();pt!==null&&xn(pt,P,-1/0,D.sortObjects)}xn(v,P,0,D.sortObjects),C.finish(),V!==null&&V.updateLights(b.state.lightsArray),D.sortObjects===!0&&C.sort(jt,Me),en=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,en&&Nt.addToRenderList(C,v),this.info.autoReset===!0&&this.info.reset(),_e===!0&&lt.beginShadows();let k=b.state.shadowsArray;if(At.render(k,v,P),_e===!0&&lt.endShadows(),(z&&F.hasRenderPass())===!1){let pt=C.opaque,at=C.transmissive;if(b.setupLights(),P.isArrayCamera){let gt=P.cameras;if(at.length>0)for(let Ut=0,qt=gt.length;Ut<qt;Ut++){let Yt=gt[Ut];M(pt,at,v,Yt)}en&&Nt.render(v);for(let Ut=0,qt=gt.length;Ut<qt;Ut++){let Yt=gt[Ut];$n(C,v,Yt,Yt.viewport)}}else at.length>0&&M(pt,at,v,P),en&&Nt.render(v),$n(C,v,P)}mt!==null&&tt===0&&(ee.updateMultisampleRenderTarget(mt),ee.updateRenderTargetMipmap(mt)),z&&F.end(D),v.isScene===!0&&v.onAfterRender(D,v,P),Et.resetDefaultState(),nt=-1,ot=null,T.pop(),T.length>0?(b=T[T.length-1],ee.setTextureUnits(b.state.textureUnits),_e===!0&&lt.setGlobalState(D.clippingPlanes,b.state.camera)):b=null,f.pop(),f.length>0?C=f[f.length-1]:C=null,V!==null&&V.renderEnd()};function xn(v,P,U,z){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)U=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){let pt=P.isArrayCamera?$t:Ot;if(!v.frustumCulled||v.intersectsFrustum(pt)){z&&Le.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ye);let at=_t.update(v),gt=v.material;gt.visible&&C.push(v,at,gt,U,Le.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let pt=P.isArrayCamera?$t:Ot;if(!v.frustumCulled||v.intersectsFrustum(pt)){let at=_t.update(v),gt=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Le.copy(v.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Le.copy(at.boundingSphere.center)),Le.applyMatrix4(v.matrixWorld).applyMatrix4(ye)),Array.isArray(gt)){let Ut=at.groups;for(let qt=0,Yt=Ut.length;qt<Yt;qt++){let j=Ut[qt],yt=gt[j.materialIndex];yt&&yt.visible&&C.push(v,at,yt,U,Le.z,j,P)}}else gt.visible&&C.push(v,at,gt,U,Le.z,null,P)}}}let st=v.children;for(let pt=0,at=st.length;pt<at;pt++)xn(st[pt],P,U,z)}function $n(v,P,U,z){let{opaque:k,transmissive:st,transparent:pt}=v;b.setupLightsView(U),_e===!0&&lt.setGlobalState(D.clippingPlanes,U),z&&St.viewport(Ct.copy(z)),k.length>0&&R(k,P,U),st.length>0&&R(st,P,U),pt.length>0&&R(pt,P,U),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function M(v,P,U,z){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let j=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new bn(1,1,{generateMipmaps:!0,type:j?Zn:gn,minFilter:Ki,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let st=b.state.transmissionRenderTarget[z.id],pt=z.viewport||Ct;st.setSize(pt.z*D.transmissionResolutionScale,pt.w*D.transmissionResolutionScale);let at=D.getRenderTarget(),gt=D.getActiveCubeFace(),Ut=D.getActiveMipmapLevel();D.setRenderTarget(st),D.getClearColor(ct),Lt=D.getClearAlpha(),Lt<1&&D.setClearColor(16777215,.5),D.clear(),en&&Nt.render(U);let qt=D.toneMapping;D.toneMapping=oi;let Yt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),_e===!0&&lt.setGlobalState(D.clippingPlanes,z),R(v,U,z),ee.updateMultisampleRenderTarget(st),ee.updateRenderTargetMipmap(st),me.has("WEBGL_multisampled_render_to_texture")===!1){let j=!1;for(let yt=0,wt=P.length;yt<wt;yt++){let Ht=P[yt],{object:Vt,geometry:ce,material:It,group:Fe}=Ht;if(It.side===ln&&Vt.layers.test(z.layers)){let oe=It.side;It.side=$e,It.needsUpdate=!0,E(Vt,U,z,ce,It,Fe),It.side=oe,It.needsUpdate=!0,j=!0}}j===!0&&(ee.updateMultisampleRenderTarget(st),ee.updateRenderTargetMipmap(st))}D.setRenderTarget(at,gt,Ut),D.setClearColor(ct,Lt),Yt!==void 0&&(z.viewport=Yt),D.toneMapping=qt}function R(v,P,U){let z=P.isScene===!0?P.overrideMaterial:null;for(let k=0,st=v.length;k<st;k++){let pt=v[k],{object:at,geometry:gt,group:Ut}=pt,qt=pt.material;qt.allowOverride===!0&&z!==null&&(qt=z),at.layers.test(U.layers)&&E(at,P,U,gt,qt,Ut)}}function E(v,P,U,z,k,st){V!==null&&k.isNodeMaterial&&V.setObject(v,k),v.onBeforeRender(D,P,U,z,k,st),v.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(D,P,U,z,v,st),k.transparent===!0&&k.side===ln&&k.forceSinglePass===!1?(k.side=$e,k.needsUpdate=!0,D.renderBufferDirect(U,P,z,k,v,st),k.side=Oi,k.needsUpdate=!0,D.renderBufferDirect(U,P,z,k,v,st),k.side=ln):D.renderBufferDirect(U,P,z,k,v,st),v.onAfterRender(D,P,U,z,k,st)}function X(v){let P=0;for(let U of v)U.texture!==null&&P++;return P}function Z(v,P,U){P.isScene!==!0&&(P=Ie);let z=Jt.get(v),k=b.state.lights,st=b.state.shadowsArray,pt=k.state.version,at=ut.getParameters(v,k.state,st,P,U,b.state.lightProbeGridArray),gt=ut.getProgramCacheKey(at),Ut=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;let qt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=I.get(v.envMap||z.environment,qt),z.envMapRotation=z.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Ut===void 0&&(v.addEventListener("dispose",te),Ut=new Map,z.programs=Ut,z.programVariants=new Map);let Yt=Ut.get(gt);if(Yt!==void 0){if(z.currentProgram===Yt&&z.lightsStateVersion===pt)return B(v,at),Yt}else at.uniforms=ut.getUniforms(v),V!==null&&v.isNodeMaterial&&V.build(v,U,at),v.onBeforeCompile(at,D),Yt=ut.acquireProgram(at,gt),Ut.set(gt,Yt),z.uniforms=at.uniforms;let j=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(j.clippingPlanes=lt.uniform),B(v,at),z.needsLights=q(v),z.lightsStateVersion=pt,z.needsLights&&(j.ambientLightColor.value=k.state.ambient,j.sunLights.value=k.state.sun,j.sunLightShadows.value=k.state.sunShadow,j.directionalLights.value=k.state.directional,j.directionalLightShadows.value=k.state.directionalShadow,j.spotLights.value=k.state.spot,j.spotLightShadows.value=k.state.spotShadow,j.rectAreaLights.value=k.state.rectArea,j.ltc_1.value=k.state.rectAreaLTC1,j.ltc_2.value=k.state.rectAreaLTC2,j.pointLights.value=k.state.point,j.pointLightShadows.value=k.state.pointShadow,j.hemisphereLights.value=k.state.hemi,j.sunShadowMatrix.value=k.state.sunShadowMatrix,j.sunShadowCascade.value=k.state.sunShadowCascade,j.directionalShadowMatrix.value=k.state.directionalShadowMatrix,j.spotLightMatrix.value=k.state.spotLightMatrix,j.spotLightMap.value=k.state.spotLightMap,j.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=X(b.state.lightProbeGridArray),z.currentProgram=Yt,z.uniformsList=null,Yt}function et(v,P,U,z,k){let st=Jt.get(v),pt=st.currentProgram.id+","+z+","+k,at=st.programVariants.get(pt);return at===void 0?(at=Z(v,P,U),st.programVariants.set(pt,at)):(st.currentProgram=at,st.uniformsList=null,st.outputColorSpace=z,st.toneMapping=k),at}function x(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Ls.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function B(v,P){let U=Jt.get(v);U.outputColorSpace=P.outputColorSpace,U.batching=P.batching,U.batchingColor=P.batchingColor,U.instancing=P.instancing,U.instancingColor=P.instancingColor,U.instancingMorph=P.instancingMorph,U.skinning=P.skinning,U.morphTargets=P.morphTargets,U.morphNormals=P.morphNormals,U.morphColors=P.morphColors,U.morphTargetsCount=P.morphTargetsCount,U.numClippingPlanes=P.numClippingPlanes,U.numIntersection=P.numClipIntersection,U.vertexAlphas=P.vertexAlphas,U.vertexTangents=P.vertexTangents,U.toneMapping=P.toneMapping}function J(v,P,U,z,k){P.isScene!==!0&&(P=Ie),ee.resetTextureUnits();let st=P.fog,pt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,at=mt===null?D.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:pe.workingColorSpace,gt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ut=I.get(z.envMap||pt,gt),qt=z.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,Yt=!!U.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),j=!!U.morphAttributes.position,yt=!!U.morphAttributes.normal,wt=!!U.morphAttributes.color,Ht=oi;z.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Ht=D.toneMapping);let Vt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ce=Vt!==void 0?Vt.length:0,It=Jt.get(z),Fe=b.state.lights;if(_e===!0&&(Be===!0||v!==ot)){let we=v===ot&&z.id===nt;lt.setState(z,v,we)}let oe=!1,vn=!1;z.version===It.__version?It.needsLights&&It.lightsStateVersion!==Fe.state.version||k.isBatchedMesh&&It.batching===!1||!k.isBatchedMesh&&It.batching===!0||k.isBatchedMesh&&It.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&It.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&It.instancing===!1||!k.isInstancedMesh&&It.instancing===!0||k.isSkinnedMesh&&It.skinning===!1||!k.isSkinnedMesh&&It.skinning===!0||k.isInstancedMesh&&It.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&It.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&It.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&It.instancingMorph===!1&&k.morphTexture!==null||It.envMap!==Ut||z.fog===!0&&It.fog!==st||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==lt.numPlanes||It.numIntersection!==lt.numIntersection)||It.vertexAlphas!==qt||It.vertexTangents!==Yt||It.morphTargets!==j||It.morphNormals!==yt||It.morphColors!==wt||It.morphTargetsCount!==ce||It.numLightProbeGrids!==X(b.state.lightProbeGridArray)?oe=!0:(It.outputColorSpace!==at||It.toneMapping!==Ht)&&(vn=!0):(oe=!0,It.__version=z.version);let He=It.currentProgram;(oe===!0||vn===!0)&&(He=vn===!0?et(z,P,k,at,Ht):Z(z,P,k),V&&z.isNodeMaterial&&V.onUpdateProgram(z,He,It));let Kn=!1,In=!1,pn=!1,ge=He.getUniforms(),We=It.uniforms;if(St.useProgram(He.program)&&(Kn=!0,In=!0,pn=!0),z.id!==nt&&(nt=z.id,In=!0),Kn||ot!==v){St.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ge.setValue(G,"projectionMatrix",v.projectionMatrix),ge.setValue(G,"viewMatrix",v.matrixWorldInverse);let ze=ge.map.cameraPosition;ze!==void 0&&ze.setValue(G,tn.setFromMatrixPosition(v.matrixWorld)),xe.logarithmicDepthBuffer&&ge.setValue(G,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ge.setValue(G,"isOrthographic",v.isOrthographicCamera===!0),ot!==v&&(ot=v,In=!0,pn=!0)}if(It.needsLights&&(Fe.state.sunShadowMap.length>0&&ge.setValue(G,"sunShadowMap",Fe.state.sunShadowMap,ee),Fe.state.directionalShadowMap.length>0&&ge.setValue(G,"directionalShadowMap",Fe.state.directionalShadowMap,ee),Fe.state.spotShadowMap.length>0&&ge.setValue(G,"spotShadowMap",Fe.state.spotShadowMap,ee),Fe.state.pointShadowMap.length>0&&ge.setValue(G,"pointShadowMap",Fe.state.pointShadowMap,ee)),k.isSkinnedMesh){ge.setOptional(G,k,"bindMatrix"),ge.setOptional(G,k,"bindMatrixInverse");let we=k.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),ge.setValue(G,"boneTexture",we.boneTexture,ee))}k.isBatchedMesh&&(ge.setOptional(G,k,"batchingTexture"),ge.setValue(G,"batchingTexture",k._matricesTexture,ee),ge.setOptional(G,k,"batchingIdTexture"),ge.setValue(G,"batchingIdTexture",k._indirectTexture,ee),ge.setOptional(G,k,"batchingColorTexture"),k._colorsTexture!==null&&ge.setValue(G,"batchingColorTexture",k._colorsTexture,ee));let mn=U.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&N.update(k,U,He),(In||It.receiveShadow!==k.receiveShadow)&&(It.receiveShadow=k.receiveShadow,ge.setValue(G,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(We.envMapIntensity.value=P.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=s_()),In){if(ge.setValue(G,"toneMappingExposure",D.toneMappingExposure),It.needsLights&&$(We,pn),st&&z.fog===!0&&bt.refreshFogUniforms(We,st),bt.refreshMaterialUniforms(We,z,Mt,Wt,b.state.transmissionRenderTarget[v.id]),It.needsLights&&It.numLightProbeGrids>0){let we=w,ze=0;for(let yn of b.state.lightProbeGridArray)yn.texture!==null&&(we.textures[ze]=yn.texture,we.min[ze]=yn.boundingBox.min,we.max[ze]=yn.boundingBox.max,we.resolution[ze]=yn.resolution,we.intensity[ze]=yn.intensity,ze++);for(let yn in we)we[yn].length=ze;We.probesSH.value=we.textures,We.probesMin.value=we.min,We.probesMax.value=we.max,We.probesResolution.value=we.resolution,We.probesIntensity.value=we.intensity}Ls.upload(G,x(It),We,ee)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ls.upload(G,x(It),We,ee),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ge.setValue(G,"center",k.center),ge.setValue(G,"modelViewMatrix",k.modelViewMatrix),ge.setValue(G,"normalMatrix",k.normalMatrix),ge.setValue(G,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let we=z.uniformsGroups;for(let ze=0,yn=we.length;ze<yn;ze++){let es=we[ze];Tt.update(es,He),Tt.bind(es,He)}}return He}function $(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function q(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return mt},this.setRenderTargetTextures=function(v,P,U){let z=Jt.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Jt.get(v.texture).__webglTexture=P,Jt.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:U,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let U=Jt.get(v);U.__webglFramebuffer=P,U.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,U=0){mt=v,ht=P,tt=U;let z=null,k=!1,st=!1;if(v){let at=Jt.get(v);if(at.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(G.FRAMEBUFFER,at.__webglFramebuffer),Ct.copy(v.viewport),Dt.copy(v.scissor),Qt=v.scissorTest,St.viewport(Ct),St.scissor(Dt),St.setScissorTest(Qt),nt=-1;return}else if(at.__webglFramebuffer===void 0)ee.setupRenderTarget(v);else if(at.__hasExternalTextures)ee.rebindTextures(v,Jt.get(v.texture).__webglTexture,Jt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let qt=v.depthTexture;if(at.__boundDepthTexture!==qt){if(qt!==null&&Jt.has(qt)&&(v.width!==qt.image.width||v.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(v)}}let gt=v.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(st=!0);let Ut=Jt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ut[P])?z=Ut[P][U]:z=Ut[P],k=!0):v.samples>0&&ee.useMultisampledRTT(v)===!1?z=Jt.get(v).__webglMultisampledFramebuffer:Array.isArray(Ut)?z=Ut[U]:z=Ut,Ct.copy(v.viewport),Dt.copy(v.scissor),Qt=v.scissorTest}else Ct.copy(Xt).multiplyScalar(Mt).round(),Dt.copy(fe).multiplyScalar(Mt).round(),Qt=Ae;if(U!==0&&(z=O),St.bindFramebuffer(G.FRAMEBUFFER,z)&&St.drawBuffers(v,z),St.viewport(Ct),St.scissor(Dt),St.setScissorTest(Qt),k){let at=Jt.get(v.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+P,at.__webglTexture,U)}else if(st){let at=P;for(let gt=0;gt<v.textures.length;gt++){let Ut=Jt.get(v.textures[gt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+gt,Ut.__webglTexture,U,at)}}else if(v!==null&&U!==0){let at=Jt.get(v.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,at.__webglTexture,U)}nt=-1};function ft(v){let P=Jt.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=xe.textureFormatReadable(v.format),P.__typeReadable=xe.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,U,z,k,st,pt,at=0){if(!(v&&v.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&pt!==void 0&&(gt=gt[pt]),Array.isArray(gt)&&(gt=gt[0]),gt){let Ut=St.getBoundFramebuffer(G.READ_FRAMEBUFFER);St.bindFramebuffer(G.READ_FRAMEBUFFER,gt);try{let qt=v.textures[at],Yt=qt.format,j=qt.type;v.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+at);let yt=ft(qt);if(yt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-z&&U>=0&&U<=v.height-k&&G.readPixels(P,U,z,k,xt.convert(Yt),xt.convert(j),st)}finally{St.bindFramebuffer(G.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(v,P,U,z,k,st,pt,at=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&pt!==void 0&&(gt=gt[pt]),Array.isArray(gt)&&(gt=gt[0]),gt)if(P>=0&&P<=v.width-z&&U>=0&&U<=v.height-k){let Ut=St.getBoundFramebuffer(G.READ_FRAMEBUFFER);St.bindFramebuffer(G.READ_FRAMEBUFFER,gt);let qt=v.textures[at],Yt=qt.format,j=qt.type;v.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+at);let yt=ft(qt);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,wt),G.bufferData(G.PIXEL_PACK_BUFFER,st.byteLength,G.STREAM_READ),G.readPixels(P,U,z,k,xt.convert(Yt),xt.convert(j),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);let Ht=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await du(G,Ht,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,wt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,st),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(wt),G.deleteSync(Ht),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,U=0){let z=Math.pow(2,-U),k=Math.floor(v.image.width*z),st=Math.floor(v.image.height*z),pt=P!==null?P.x:0,at=P!==null?P.y:0;ee.setTexture2D(v,0),St.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,U,0,0,pt,at,k,st),St.unbindTexture()},this.copyTextureToTexture=function(v,P,U=null,z=null,k=0,st=0){let pt,at,gt,Ut,qt,Yt,j,yt,wt,Ht=v.isCompressedTexture?v.mipmaps[st]:v.image;if(U!==null)pt=U.max.x-U.min.x,at=U.max.y-U.min.y,gt=U.isBox3?U.max.z-U.min.z:1,Ut=U.min.x,qt=U.min.y,Yt=U.isBox3?U.min.z:0;else{let ge=Math.pow(2,-k);pt=Math.floor(v.width*ge),at=Math.floor(v.height*ge),v.isDataArrayTexture?gt=Ht.depth:v.isData3DTexture?gt=Math.floor(Ht.depth*ge):gt=1,Ut=0,qt=0,Yt=0}z!==null?(j=z.x,yt=z.y,wt=z.z):(j=0,yt=0,wt=0);let Vt=xt.convert(P.format),ce=xt.convert(P.type),It;P.isData3DTexture?(ee.setTexture3D(P,0),It=G.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ee.setTexture2DArray(P,0),It=G.TEXTURE_2D_ARRAY):(ee.setTexture2D(P,0),It=G.TEXTURE_2D),St.activeTexture(G.TEXTURE0),St.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,P.flipY),St.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),St.pixelStorei(G.UNPACK_ALIGNMENT,P.unpackAlignment);let Fe=St.getParameter(G.UNPACK_ROW_LENGTH),oe=St.getParameter(G.UNPACK_IMAGE_HEIGHT),vn=St.getParameter(G.UNPACK_SKIP_PIXELS),He=St.getParameter(G.UNPACK_SKIP_ROWS),Kn=St.getParameter(G.UNPACK_SKIP_IMAGES);St.pixelStorei(G.UNPACK_ROW_LENGTH,Ht.width),St.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ht.height),St.pixelStorei(G.UNPACK_SKIP_PIXELS,Ut),St.pixelStorei(G.UNPACK_SKIP_ROWS,qt),St.pixelStorei(G.UNPACK_SKIP_IMAGES,Yt);let In=v.isDataArrayTexture||v.isData3DTexture,pn=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let ge=Jt.get(v),We=Jt.get(P),mn=Jt.get(ge.__renderTarget),we=Jt.get(We.__renderTarget);St.bindFramebuffer(G.READ_FRAMEBUFFER,mn.__webglFramebuffer),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ze=0;ze<gt;ze++)In&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Jt.get(v).__webglTexture,k,Yt+ze),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Jt.get(P).__webglTexture,st,wt+ze)),G.blitFramebuffer(Ut,qt,Ut+pt,qt+at,j,yt,j+pt,yt+at,G.DEPTH_BUFFER_BIT,G.NEAREST);St.bindFramebuffer(G.READ_FRAMEBUFFER,null),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||Jt.has(v)){let ge=Jt.get(v),We=Jt.get(P);St.bindFramebuffer(G.READ_FRAMEBUFFER,Y),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,it);for(let mn=0;mn<gt;mn++)In?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ge.__webglTexture,k,Yt+mn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ge.__webglTexture,k),pn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.__webglTexture,st,wt+mn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,We.__webglTexture,st),k!==0?G.blitFramebuffer(Ut,qt,Ut+pt,qt+at,j,yt,j+pt,yt+at,G.COLOR_BUFFER_BIT,G.NEAREST):pn?G.copyTexSubImage3D(It,st,j,yt,wt+mn,Ut,qt,pt,at):G.copyTexSubImage2D(It,st,j,yt,Ut,qt,pt,at);St.bindFramebuffer(G.READ_FRAMEBUFFER,null),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else pn?v.isDataTexture||v.isData3DTexture?G.texSubImage3D(It,st,j,yt,wt,pt,at,gt,Vt,ce,Ht.data):P.isCompressedArrayTexture?G.compressedTexSubImage3D(It,st,j,yt,wt,Ht.width,Ht.height,gt,Vt,Ht.data):G.texSubImage3D(It,st,j,yt,wt,pt,at,gt,Vt,ce,Ht):v.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,st,j,yt,pt,at,Vt,ce,Ht.data):v.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,st,j,yt,Ht.width,Ht.height,Vt,Ht.data):G.texSubImage2D(G.TEXTURE_2D,st,j,yt,pt,at,Vt,ce,Ht);St.pixelStorei(G.UNPACK_ROW_LENGTH,Fe),St.pixelStorei(G.UNPACK_IMAGE_HEIGHT,oe),St.pixelStorei(G.UNPACK_SKIP_PIXELS,vn),St.pixelStorei(G.UNPACK_SKIP_ROWS,He),St.pixelStorei(G.UNPACK_SKIP_IMAGES,Kn),st===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&G.generateMipmap(It),St.unbindTexture()},this.initRenderTarget=function(v){Jt.get(v).__webglFramebuffer===void 0&&ee.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ee.setTextureCube(v,0):v.isData3DTexture?ee.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ee.setTexture2DArray(v,0):ee.setTexture2D(v,0),St.unbindTexture()},this.resetState=function(){ht=0,tt=0,mt=null,St.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function Us(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ge;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let g=i[h],u=0,p=0;if(e!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in g.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(g.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in g.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(g.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=g.index.count;else if(g.attributes.position!==void 0)d=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,g=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let d=0;d<p.count;++d)g.push(p.getX(d)+h);h+=i[u].attributes.position.count}l.setIndex(g)}for(let h in r){let g=Ku(r[h]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,g)}for(let h in a){let g=a[h][0].length;if(g!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<g;++u){let p=[];for(let y=0;y<a[h].length;++y)p.push(a[h][y][u]);let d=Ku(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Ku(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let g=h.isInterleavedBufferAttribute?_n:h.gpuType;if(s===-1&&(s=g),s!==g)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Xe(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let g=l/e;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<e;d++){let y=h.getComponent(u,d);o.setComponent(u+g,d,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var r_=new Float64Array(1),Iy=new Int32Array(r_.buffer);var Bc=(i=0,t=0,e=0)=>[i,t,e],Bt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],hn=(i,t)=>Bt(i,t,-1),Qo=i=>Math.hypot(...i),Ir=(i,t)=>Qo(hn(i,t)),qe=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ue=(i,t,e)=>i+(t-i)*e,Ee=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Si=i=>(i=Ee(i),i*i*(3-2*i)),Oe=i=>{let t=Qo(i)||1;return i.map(e=>e/t)},a_=[.55,.6,.75,.8,1,1.35];function o_(i,t){let e=t*7919+13,n=()=>(e=e*16807%2147483647)/2147483647;return n(),Array.from({length:i},(s,r)=>[(r%2?1:-1)*(.42+n()*.24),2.6+r*.9+(n()-.5)*.16,Math.round((n()-.5)*28)])}var Ko=1.2,l_=1.04;function Qu(i,t={}){let e={t:0,on:t,spots:[]},n=u=>[e.spots[u][0],e.spots[u][1],i(e.spots[u][0],e.spots[u][1])],s=[],r=(u,p)=>s.push([e.t+u,p]),a=(u,p,d,y,_)=>{for(let m=0;m<u.p.length;m++)u.v[m]+=((p[m]-u.p[m])*d-u.v[m]*y)*_,u.p[m]+=u.v[m]*_},o=u=>({p:[u],v:[0]});function l(u){let p=[null,null];for(let f=u;f>=0&&!(p[0]&&p[1]);f--)e.tiers[f]&&!p[f%2]&&u-f<4&&(p[f%2]=f);if(u<2&&p[0]===null&&p[1]===null)return{c:[0,2.16,i(0,2)+.74],hip:[0,1.42,.72],hand:[[-.38,1.98,.13],[.38,2.1,.13]].map(f=>({p:f,k:null})),foot:[[-.2,.07,.7],[.2,.07,.62]]};let d=f=>{let T=n(f);return[T[0],T[1]+.13,T[2]+.33]},y=p.filter(f=>f!==null).map(d),_=y.length>1?qe(y[0],y[1],.5):y[0]||[0,e.spots[u][1],.3],m=[_[0]*.7,_[1]-.8,0];m[2]=i(m[0],m[1])+.66;let A=Math.max(...p.map(f=>f===null?-1:f)),L=A>=0?d(A):null;if(L&&u-A<2){let f=[m[0]+(A%2?.3:-.3),m[1]+.12,m[2]],T=Ir(L,f);T>.9&&(m=Bt(m,hn(L,f),1-.9/T))}m[1]<e.spots[u][1]-2.1&&(m[1]=e.spots[u][1]-2.1,m[2]=i(m[0],m[1])+.66);let w=[0,1].map(f=>{let T=p[f]===null?null:d(p[f]),F=[m[0]+(f?.3:-.3),m[1]+.12,m[2]];if(T&&Ir(T,F)<l_+.04)return{p:T,k:p[f]};let D=m[0]+(f?.72:-.72),W=m[1]+.5;return{p:[D,W,i(D,W)+.12],k:null}}),C=[m[0]*.7,m[1]-.74,0];C[2]=i(C[0],C[1])+.52;let b=[0,1].map(f=>{let T=[C[0]+(f?.46:-.46),C[1]-.86-(f===u%2?.1:-.06),0],F=.5;T[1]=Math.max(T[1],.12),T[2]=i(T[0],T[1])+.16;for(let D=0;D<u;D++)if(e.tiers[D]&&D%2===f&&p[f]!==D){let W=n(D),V=Math.hypot(W[0]-T[0],W[1]+.12-T[1]);V<F&&(F=V,T=[W[0],W[1]+.16,W[2]+.26])}return T});return{c:m,hip:C,hand:w,foot:b}}e.load=(u,p,d)=>{e.spots=o_(u,d),e.i=p.length-1,e.tiers=[...p],e.holds=e.tiers.map(()=>({wob:0,spin:o(0),size:o(1)})),s.length=0,e.fly=null,e.shake=0,e.kick=o(0),e.slow=1,e.slowTo=1,e.dim=0,e.dimTo=0,e.zoom=0,e.zoomTo=0,e.cheer=0,e.dog=0,e.tremble=0,e.smile=0,e.pump=0,e.dangle=0,e.flash=0,e.flashT=1,e.busy=!1,e.glow=0,e.lastHit=null;let y=l(e.i);e.P=y,e.chest={p:[...y.c],v:Bc()},e.hip={p:[...y.hip],v:Bc()},e.hand=y.hand.map(_=>({p:[..._.p],k:_.k,tw:null})),e.foot=y.foot.map(_=>({p:[..._],tw:null})),e.hair=Array.from({length:5},(_,m)=>({p:Bt(y.c,[0,.3-m*.12,.4]),o:Bt(y.c,[0,.3-m*.12,.4])})),e.lookTo=n(Math.min(e.i+1,u-1)),e.lookHold=e.t+2,[e.yaw,e.pit]=c(),e.twist=0,e.blink=0,e.blinkAt=e.t+2,e.cam={p:[.2,y.c[1],0],v:Bc()},e.bag=o(0)};let c=()=>{let u=e.lookTo;if(u==="cam")return[-1.5,.06];if(u==="crowd")return[1.4,-.05];if(u==="down")return[-.45,-.6];let p=Oe(hn(u,Bt(e.chest.p,[0,.55,0])));return[Ee(Math.atan2(p[0],Math.max(.3,-p[2])),-Ko,Ko),Ee(p[1],-.55,.5)]},h=(u,p,d,y,_)=>{u.tw={a:[...u.p],b:p,t0:e.t,dur:d,lift:y,done:_}},g=u=>{e.cheer=Math.max(e.cheer,u)};return e.answer=(u,p)=>{if(e.busy||e.i>=e.spots.length-1)return!1;e.busy=!0;let d=e.i+1,y=d%2,_=n(d),m=a_[u];if(e.lookTo=_,e.lookHold=e.t+2.2,u){e.fly={k:d,t:u,t0:e.t+.1,dur:u===5?.62:.46,from:[_[0]+(y?2.4:-2.4)*.7,_[1]-2.6,9],to:_},u>=4&&(e.dimTo=u===5?1:.45);let A=.1+e.fly.dur;r(A,()=>{e.fly=null,e.tiers[d]=u,e.holds[d]={wob:0,spin:{p:[u===5?-7:-3.2],v:[0]},size:{p:[1.45],v:[-4]}},e.shake=m,e.kick.v[0]-=2.6*m,e.flash=1,e.flashT=u,e.lastHit={p:_,at:e.t,t:u},e.holds.forEach((L,w)=>{w!==d&&(L.wob=.5*m)}),e.dog=1,u===5?(e.slow=.3,r(.16,()=>{e.slowTo=1}),e.zoomTo=1):u===4&&(e.zoomTo=.5),t.hit&&t.hit(d,u,m,_),p&&p()}),r(A+.22,()=>{e.i=d;let L=l(d);e.P=L,h(e.hand[y],L.hand[y].p,.3,.4,()=>{e.hand[y].k=d,e.chest.v=Bt(e.chest.v,[y?.7:-.7,1.1,.5],m),e.holds[d].size.v[0]-=2.4,e.glow=m,g(m),u===4&&(e.tremble=1),u>=3&&(e.smile=1),t.grab&&t.grab(d,u,m,L.hand[y].p)});let w=1-y;Ir(L.hand[w].p,e.hand[w].p)>.05&&r(.34,()=>h(e.hand[w],L.hand[w].p,.24,.25,()=>{e.hand[w].k=L.hand[w].k})),[y?0:1,y].forEach((C,b)=>r(.36+b*.26,()=>h(e.foot[C],L.foot[C],.26,.3,()=>t.step&&t.step(L.foot[C]))))}),u===3&&r(A+.95,()=>{let L=e.hand[y],w=[...L.p];h(L,Bt(w,[0,-.17,.03]),.4,0,()=>h(L,w,.16,.14,()=>{e.chest.v[1]+=.8,t.grab&&t.grab(d,1,.5,w)})),e.dog=.6}),u===5&&r(A+1.05,()=>{let L=1-y,w=e.hand[L],C=[...e.P.hand[L].p];e.lookTo="cam",e.lookHold=e.t+1.9,h(w,Bt(e.P.c,[L?.55:-.55,1.05,.55]),.28,.2,()=>{e.pump=1,r(1.15,()=>{e.pump=0,h(w,C,.3,.3,()=>{w.k=e.P.hand[L].k})})})}),(u===4||u===3)&&r(A+1.35,()=>{e.lookTo="cam",e.lookHold=e.t+1}),r(A+1.5,()=>{e.dimTo=0,e.zoomTo=0}),r(A+(u===5?2.3:1.25),()=>{e.busy=!1})}else{let A=e.hand[y],L=e.P.hand[y],w=[_[0],Math.min(_[1]-.05,e.chest.p[1]+1.02),_[2]+.1];r(.12,()=>h(A,w,.26,.3,()=>{e.shake=.5,e.kick.v[0]-=1.4,e.dog=.8,e.tiers[d]=0,e.holds[d]={wob:0,spin:o(0),size:o(1)},t.miss&&t.miss(d,w),p&&p(),e.dangle=1,e.lookTo="down",e.lookHold=e.t+.9,e.chest.v=Bt(e.chest.v,[y?-2.6:2.6,-4.2,3]),e.hip.v=Bt(e.hip.v,[y?3:-3,-2.4,3.4]),h(A,Bt(e.P.c,[y?.8:-.8,-.35,.5]),.3,.2,()=>{}),r(.75,()=>{e.dangle=0,e.i=d;let C=l(d);e.P=C,h(A,C.hand[y].p,.3,.3,()=>{A.k=C.hand[y].k,t.grab&&t.grab(d,1,.4,A.p)});let b=1-y;Ir(C.hand[b].p,e.hand[b].p)>.05&&h(e.hand[b],C.hand[b].p,.3,.2),[0,1].forEach(f=>r(.1+f*.16,()=>h(e.foot[f],C.foot[f],.26,.3,()=>t.step&&t.step(C.foot[f]))))})})),r(1.9,()=>{e.busy=!1})}return!0},e.top=()=>{if(e.busy)return;e.busy=!0;let u=e.i<0?1:1-e.i%2,p=e.hand[u],d=[...e.P.hand[u].p];e.cheer=1.4,e.dog=1,e.smile=1,e.lookTo="cam",e.lookHold=e.t+2.6,p.k=null,h(p,Bt(e.P.c,[u?.5:-.5,1.05,.5]),.35,.2,()=>{e.pump=1,r(1.8,()=>{e.pump=0,h(p,d,.35,.3,()=>{p.k=e.P.hand[u].k,e.busy=!1})})})},e.chalk=()=>{if(e.busy)return!1;e.busy=!0;let u=e.i<0?1:1-e.i%2,p=e.hand[u],d=[...e.P.hand[u].p],y=Bt(e.hip.p,[u?.1:-.1,-.02,.4]);return p.k=null,h(p,y,.4,.3,()=>{[0,1,2].forEach(_=>r(_*.15,()=>{h(p,Bt(y,[0,_%2?0:-.07,0]),.12,0),t.chalk&&t.chalk(y)})),r(.55,()=>h(p,d,.42,.3,()=>{p.k=e.P.hand[u].k,e.busy=!1}))}),e.lookTo="down",e.lookHold=e.t+.9,!0},e.step=u=>{e.slow=Ue(e.slow,e.slowTo,1-Math.exp(-u*5));let p=u*e.slow;e.t+=p;let d=e.t;for(let b=0;b<s.length;b++)if(s[b][0]<=d){let f=s[b][1];s.splice(b--,1),f()}let y=(b,f,T)=>{e[b]=Ue(e[b],f,1-Math.exp(-p*T))};y("shake",0,6),y("dim",e.dimTo,7),y("zoom",e.zoomTo,4),y("cheer",0,1.1),y("dog",0,.8),y("tremble",0,.9),y("smile",e.t<e.lookHold&&e.lookTo==="cam"?1:.15,3),y("flash",0,6),y("glow",0,3),a(e.kick,[0],420,11,p);for(let b of e.holds)b.wob*=Math.exp(-p*5),a(b.spin,[0],150,15,p),a(b.size,[1],320,17,p);for(let b of[...e.hand,...e.foot])if(b.tw){let f=b.tw,T=(d-f.t0)/f.dur,F=Si(T);b.p=qe(f.a,f.b,F),b.p[2]+=Math.sin(Math.PI*Ee(T))*f.lift,T>=1&&(b.p=[...f.b],b.tw=null,f.done&&f.done())}let _=Math.sin(d*2.1),m=e.tremble*.012,A=Bt(e.P.c,[Math.sin(d*.7)*.035,_*.014-e.dangle*.16,e.dangle*.25]),L=Bt(e.P.hip,[Math.sin(d*.7-.8)*.06,_*.008-e.dangle*.12,e.dangle*.35]);if(m&&(A[0]+=Math.sin(d*61)*m,A[1]+=Math.sin(d*73)*m),e.pump){let b=Math.sin(d*15)*.1;e.hand[1-e.i%2].p[1]+=b*p*14,A[1]+=.05}a(e.chest,A,62,9,p),a(e.hip,L,44,6.2,p),a(e.bag,[-e.hip.v[0]*.28+Math.sin(d*.9)*.05],70,5,p);for(let b of e.hand){let f=e.chest.p,T=Ir(b.p,f);T>1.32&&(e.chest.p=Bt(e.chest.p,hn(b.p,f),(1-1.32/T)*.5))}if(e.dangle>0&&e.foot.forEach((b,f)=>{let T=Bt(e.hip.p,[(f?.2:-.2)+Math.sin(d*9+f*2)*.13,-1.13,.3+Math.cos(d*8+f)*.12]);T[1]=Math.max(.07,T[1]),b.p=qe(b.p,T,1-Math.exp(-p*11))}),d>e.lookHold){let b=Math.min(e.i+1,e.spots.length-1),f=Math.random();e.lookTo=f<.55?n(b):f<.7?"cam":f<.85?"crowd":n(Math.max(0,e.i)),e.lookHold=d+1.4+Math.random()*2}{let[b,f]=c(),T=(F,D,W)=>F+Ee((D-F)*(1-Math.exp(-p*8)),-W*p,W*p);e.twist=T(e.twist,Ee(b*(e.pump?.45:.2),-.6,.6),2.5),e.yaw=Ee(T(e.yaw,b,6),e.twist-Ko,e.twist+Ko),e.pit=T(e.pit,f,4)}d>e.blinkAt&&(e.blink=1,e.blinkAt=d+1.6+Math.random()*3),e.blink=Math.max(0,e.blink-p*7);let w=e.fly,C=[e.chest.p[0]*.3+.12,e.P.c[1],0];if(w&&(C[1]+=.25),a(e.cam,C,14,6.6,p),e.hairRoot){let b=e.hair;b[0].p=[...e.hairRoot];for(let f=1;f<b.length;f++){let T=b[f],F=hn(T.p,T.o);T.o=[...T.p],T.p=Bt(Bt(T.p,F,.93),[Math.sin(d*1.3+f)*.02,-9,0],p*p);let D=hn(T.p,b[f-1].p),W=Qo(D)||1;T.p=Bt(b[f-1].p,D,.125/W)}}return p},e.at=n,e}function zc(i,t,e,n,s){let r=hn(t,i),a=Qo(r),o=Ee(a,.05,e+n-.004),l=Oe(r);t=Bt(i,l,o);let c=(e*e-n*n+o*o)/(2*o),h=Math.sqrt(Math.max(0,e*e-c*c)),g=s[0]*l[0]+s[1]*l[1]+s[2]*l[2],u=Oe(Bt(s,l,-g));return{mid:Bt(Bt(i,l,c),u,h),end:t}}var rd=(i=Math.random)=>Object.fromEntries(Object.keys(LOOK).map(t=>[t,Math.floor(i()*LOOK[t].length)])),ju=[{s:1,c:1,w:1,h:1,l:1},{s:1.13,c:1.1,w:1.09,h:1,l:1.13},{s:.93,c:.94,w:.92,h:1.07,l:.94},{s:1.07,c:1.2,w:1.32,h:1.18,l:1.17}],je="#1c1340",c_=Math.PI*2,wn=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],td=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Rn=i=>t=>{let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let n=i[e],s=i[e+1],r=Si((t-n[0])/(s[0]-n[0]))*.5+Ee((t-n[0])/(s[0]-n[0]))*.5;return n.slice(1).map((a,o)=>a+(s[o+1]-a)*r)},Gc=i=>{let t=parseInt(i.slice(1),16);return[t>>16,t>>8&255,t&255]},h_=i=>"#"+i.map(t=>Math.round(Ee(t,0,255)).toString(16).padStart(2,"0")).join(""),En=(i,t,e)=>h_(qe(Gc(i),Gc(t),e)),Os=i=>{let t=Gc(i);return(t[0]*.3+t[1]*.59+t[2]*.11)/255},ed=i=>Os(i)<.16?En(i,"#6d62d8",.38):i,Fs=i=>Os(i)<.3?En(i,"#ffffff",.42):je,Pr=i=>Os(i)>.62?"#5b2be0":"#fff3d6",nd=Rn([[0,.086,.084,.082],[.1,.092,.09,.088],[.28,.075,.073,.088],[.44,.058,.064,.057],[.5,.057,.07,.054],[.62,.075,.068,.073],[.76,.062,.055,.058],[.92,.043,.036,.037],[1,.04,.032,.033]]),id=Rn([[0,.124,.12,.14],[.12,.122,.124,.132],[.3,.102,.11,.105],[.45,.078,.09,.077],[.5,.076,.094,.072],[.57,.075,.078,.083],[.68,.078,.066,.098],[.82,.058,.052,.064],[.95,.043,.048,.046],[1,.045,.05,.05]]),u_=Rn([[0,.2,.12,.13],[.2,.182,.11,.116],[.45,.205,.134,.134],[.7,.238,.145,.156],[.81,.243,.13,.15],[.9,.2,.104,.13],[.96,.125,.082,.104],[1,.072,.068,.08]]),kc=Rn([[0,.25,.172,.2],[.13,.236,.156,.182],[.3,.206,.133,.142],[.5,.222,.149,.152],[.71,.251,.157,.168],[.81,.256,.143,.162],[.89,.234,.122,.15],[.95,.165,.1,.126],[1,.094,.085,.096]]),d_=Rn([[0,.05,.045,.05],[.14,.16,.09,.13],[.4,.226,.124,.182],[.7,.222,.124,.166],[1,.202,.12,.134]]),f_=Rn([[0,.008,.012,.01,0],[.05,.034,.05,.034,0],[.17,.046,.1,.042,0],[.33,.049,.1,.04,0],[.48,.051,.066,.038,0],[.68,.057,.046,.035,-.004],[.86,.05,.03,.029,-.014],[.96,.03,.018,.018,-.022],[1,.005,.004,.004,-.024]]),p_=Rn([[-1,.02,.1,0],[-.94,.062,.146,.02],[-.8,.098,.163,.06],[-.55,.133,.168,.11],[-.25,.156,.172,.165],[.1,.167,.178,.2],[.4,.165,.178,.206],[.68,.137,.148,.172],[.88,.085,.092,.108],[1,.001,.001,.001]]),m_=i=>i>0?i*.215:i*.225,sd=(i,t,e,n=.16)=>s=>{let r=Math.abs(s-.5)<n?(s-.5+n)/(2*n):-1;if(r<0)return s<.5?qe(i,t,s*2):qe(t,e,s*2-1);let a=qe(i,t,1-2*n),o=qe(t,e,2*n);return qe(qe(a,t,r),qe(t,o,r),r)};function Vc(i,t,e=!1){let{mat:n,line:s}=i,r=ju[t.build]||ju[0],a=new Re,o=[],l=M=>e?Math.max(5,Math.round(M*.5)):M,c=M=>LOOK[M][t[M]]||LOOK[M][0],h=c("skin"),g=c("hairc"),u=ed(c("top")[1]),p=ed(c("legs")[1]),d=c("shoes")[1],y=c("hat")[1]||"#ffffff",_=t.cut,m=t.fit,A=t.hair===6,L=M=>(o.push(M),M);function w(M,R,E,X){if(e)return null;let Z=document.createElement("canvas");Z.width=M,Z.height=R;let et=Z.getContext("2d");E&&(et.fillStyle=E,et.fillRect(0,0,M,R)),et.lineCap=et.lineJoin="round",X(et,M,R);let x=L(new Ii(Z));return x.colorSpace=Je,x.anisotropy=8,x}let C=(M,R,E,X,Z=1)=>{M.globalAlpha=Z,M.strokeStyle=X,M.lineWidth=E,M.beginPath(),M.moveTo(R[0],R[1]),R.length===4?M.lineTo(R[2],R[3]):M.quadraticCurveTo(R[2],R[3],R[4],R[5]),M.stroke(),M.globalAlpha=1},b=(M,R,E,X,Z,et,x,B,J,$=1)=>{M.globalAlpha=$,M.fillStyle=J,M.beginPath();let q=12,ft=[],v=[];for(let P=0;P<=q;P++){let U=P/q,z=(1-U)**2*R+2*U*(1-U)*X+U*U*et,k=(1-U)**2*E+2*U*(1-U)*Z+U*U*x,st=2*(1-U)*(X-R)+2*U*(et-X),pt=2*(1-U)*(Z-E)+2*U*(x-Z),at=Math.hypot(st,pt)||1,gt=B*.5*Math.sin(Math.PI*(U*.86+.07));ft.push([z-pt/at*gt,k+st/at*gt]),v.unshift([z+pt/at*gt,k-st/at*gt])}[...ft,...v].forEach((P,U)=>U?M.lineTo(...P):M.moveTo(...P)),M.fill(),M.globalAlpha=1},f=(M,R,E,X=.8)=>{M.setLineDash([7,6]),C(M,R,2.4,E,X),M.setLineDash([])},T=(M,R,E,X,Z,et)=>{M.globalAlpha=et,M.strokeStyle=X,M.lineWidth=1.6,M.beginPath();for(let x=-E;x<R;x+=Z)M.moveTo(x,E),M.lineTo(x+E,0);M.stroke(),M.globalAlpha=1},F=(M,R,E,X,Z,et,x=9,B=.55)=>{M.globalAlpha=B,M.strokeStyle=et,M.lineWidth=2.4,M.beginPath();for(let J=R;J<R+X;J+=x)M.moveTo(J,E),M.lineTo(J,E+Z);M.stroke(),M.globalAlpha=1};function D(M,R,E,X={}){M=X.exact?M:l(M),R=X.exact?R:l(R);let Z=(M+1)*(R+1),et=new Float32Array(Z*3),x=new Float32Array(Z*2),B=[],J=L(new Ge),[$,q]=X.arc||[0,c_],ft=[],v=[],P=[],U=X.sq||1;for(let k=0;k<=R;k++){let st=$+(q-$)*k/R,pt=Math.cos(st),at=Math.sin(st);P.push(st),ft.push(Math.sign(pt)*Math.abs(pt)**U),v.push(Math.sign(at)*Math.abs(at)**U)}for(let k=0;k<=M;k++)for(let st=0;st<=R;st++){let pt=k*(R+1)+st,at=pt+R+1;x[pt*2]=st/R,x[pt*2+1]=k/M,k<M&&st<R&&B.push(pt,pt+1,at,at,pt+1,at+1)}J.setAttribute("position",new Xe(et,3)),J.setAttribute("uv",new Xe(x,2)),J.setIndex(B);let z=new Ne(J,E);if(z.castShadow=X.cast!==!1,z.receiveShadow=!0,z.frustumCulled=!1,(X.par||a).add(z),X.line!==0){let k=new Ne(J,s(X.line||.014,X.lmap));k.frustumCulled=!1,z.add(k)}return z.n=M,z.k=R,z.an=P,z.ring=(k,st,pt,at,gt,Ut,qt,Yt)=>{let j=k*(R+1)*3;for(let yt=0;yt<=R;yt++){let wt=Yt?1+Yt(k/M,P[yt]):1,Ht=ft[yt]*gt*wt,Vt=v[yt]*(v[yt]>0?Ut:qt)*wt;et[j++]=st[0]+pt[0]*Ht+at[0]*Vt,et[j++]=st[1]+pt[1]*Ht+at[1]*Vt,et[j++]=st[2]+pt[2]*Ht+at[2]*Vt}},z.all=k=>{for(let st=0;st<=M;st++)for(let pt=0;pt<=R;pt++){let at=k(st/M,P[pt],pt/R),gt=(st*(R+1)+pt)*3;et[gt]=at[0],et[gt+1]=at[1],et[gt+2]=at[2]}return z.done()},z.done=()=>{if(J.attributes.position.needsUpdate=!0,J.computeVertexNormals(),q-$>6.28){let k=J.attributes.normal;for(let st=0;st<=M;st++){let pt=st*(R+1),at=pt+R,gt=k.getX(pt)+k.getX(at),Ut=k.getY(pt)+k.getY(at),qt=k.getZ(pt)+k.getZ(at),Yt=Math.hypot(gt,Ut,qt)||1;k.setXYZ(pt,gt/Yt,Ut/Yt,qt/Yt),k.setXYZ(at,gt/Yt,Ut/Yt,qt/Yt)}}return z},z}let W=(M,R,E,X,Z,et,x)=>{let B=hn(R(1),R(0)),J=Oe(wn(B,E));for(let $=0;$<=M.n;$++){let q=Ue(Z,et,$/M.n),ft=Oe(hn(R(Math.min(1,q+.02)),R(Math.max(0,q-.02)))),v=Oe(wn(J,ft)),P=X(q,$/M.n);M.ring($,R(q),wn(v,ft),v,P[0],P[1],P[2],x)}M.done()},V=(M,R,E={})=>{let X=L(n(R?"#ffffff":M,{map:R,...E}));return X.userData.base=M,X},O=(M,R,E,X,Z=.01)=>{let et=new Ne(L(M),R);return et.position.set(...E),et.castShadow=!0,et.receiveShadow=!0,Z&&et.add(new Ne(M,s(Z))),X.add(et),et},Y=En(h,je,Os(h)<.3?.62:.7),it=w(256,512,h,(M,R,E)=>{let X=R*.25;b(M,X-26,E*.5,X,E*.478,X+26,E*.5,5,Y),b(M,X-16,E*.522,X,E*.535,X+18,E*.52,4,Y),b(M,R*.75-34,E*.5,R*.75,E*.512,R*.75+34,E*.497,5,Y),b(M,R*.75-20,E*.53,R*.75+4,E*.54,R*.75+26,E*.525,3,Y),b(M,R*.5,E*.46,R*.44,E*.34,R*.52,E*.22,5,Y,.9),b(M,R*.95,E*.47,R*1,E*.36,R*.94,E*.25,5,Y,.9),b(M,R*.55,E*.82,R*.6,E*.66,R*.54,E*.56,5,Y,.9),b(M,R*.1,E*.8,R*.04,E*.68,R*.08,E*.57,4,Y,.8);for(let Z=0;Z<4;Z++)C(M,[R*(.32+Z*.035),E*(.62+Z*.012),R*(.32+Z*.035),E*(.655+Z*.012)],2.4,Y,.7)}),ht=w(256,512,h,(M,R,E)=>{let X=R*.25;b(M,X-34,E*.47,X,E*.44,X+34,E*.47,5,Y),b(M,X-28,E*.52,X,E*.55,X+28,E*.52,5,Y),b(M,R*.75-30,E*.5,R*.75,E*.51,R*.75+30,E*.5,4,Y),b(M,R*.75,E*.8,R*.7,E*.7,R*.74,E*.58,6,Y),b(M,R*.55,E*.9,R*.5,E*.78,R*.53,E*.62,5,Y,.9),b(M,R*.97,E*.9,R*1,E*.78,R*.96,E*.64,5,Y,.9)}),tt=V(h),mt=V(h,it),nt=V(h,ht),ot=Fs(u),Ct=Pr(u),Dt=_===3,Qt=_>=2,ct=w(1024,1024,u,(M,R,E)=>{let X=(et,x)=>[et*R,(1-x)*E];if(t.print===1){M.fillStyle=Ct;for(let et=0;et<7;et++)M.fillRect(0,E*(.24+et*.105),R,E*.045)}if(t.print===2&&(M.fillStyle=Ct,M.beginPath(),M.moveTo(0,0),M.lineTo(R,0),M.lineTo(R,E*.34),M.quadraticCurveTo(R*.75,E*.47,R*.5,E*.34),M.quadraticCurveTo(R*.25,E*.47,0,E*.34),M.fill(),C(M,[R*.5,E*.34,R*.75,E*.47,R,E*.34],5,ot),C(M,[0,E*.34,R*.25,E*.47,R*.5,E*.34],5,ot)),T(M,R,E,ot,11,Dt?.1:.055),t.print===3)for(let[et,x]of[[.75,1.3],[.25,.62]])M.save(),M.translate(R*et,E*(x>1,.4)),M.scale(x,x),M.fillStyle=Ct,M.beginPath(),M.arc(0,0,92,0,7),M.fill(),M.lineWidth=6,M.strokeStyle=ot,M.stroke(),M.save(),M.clip(),M.fillStyle="#19b89a",M.beginPath(),M.moveTo(-110,70),M.lineTo(-46,-14),M.lineTo(-16,24),M.lineTo(26,-52),M.lineTo(112,72),M.lineTo(112,110),M.lineTo(-112,110),M.fill(),M.stroke(),M.fillStyle="#fff",M.beginPath(),M.moveTo(26,-52),M.lineTo(-4,2),M.lineTo(14,-6),M.lineTo(28,12),M.lineTo(42,-8),M.lineTo(62,4),M.closePath(),M.fill(),M.stroke(),M.fillStyle="#ff7a2f",M.beginPath(),M.arc(-44,-46,17,0,7),M.fill(),M.stroke(),M.restore(),M.restore();for(let et of[0,.5,1])C(M,[R*et,E*.2,R*et,E],5,ot,.8);f(M,[0,E*.955,R,E*.955],ot),f(M,[0,E*.968,R,E*.968],ot,.5),F(M,0,E*.012,R,E*.03,ot),C(M,[0,E*.046,R,E*.046],4,ot);let Z=(et,x,B,J,$,q,ft,v)=>b(M,...X(et,x),...X(B,J),...X($,q),ft,ot,v);Z(.655,.74,.672,.64,.7,.575,12),Z(.845,.74,.828,.64,.8,.575,12),Z(.75,.5,.746,.42,.752,.3,8,.9),Z(.56,.73,.6,.69,.64,.705,10),Z(.545,.67,.59,.62,.635,.63,9),Z(.94,.73,.9,.69,.86,.705,10),Z(.955,.67,.91,.62,.865,.63,9),Z(.6,.33,.66,.28,.71,.3,11),Z(.9,.35,.84,.295,.79,.31,11),Z(.63,.25,.7,.205,.77,.23,10),Z(.88,.245,.83,.2,.79,.2,9),Z(.57,.22,.6,.17,.655,.165,9),Z(.94,.2,.9,.14,.84,.14,9),Z(.54,.44,.57,.39,.61,.4,8),Z(.96,.46,.93,.4,.89,.41,8),Z(.06,.72,.1,.67,.16,.69,10),Z(.44,.72,.4,.67,.34,.69,10),Z(.08,.34,.15,.28,.22,.3,11),Z(.42,.36,.35,.29,.28,.3,11),Z(.12,.22,.2,.17,.3,.2,10),Z(.4,.22,.37,.17,.32,.15,9);for(let et=0;et<6;et++)C(M,[...X(.665+et*.008,.55-et*.012),...X(.678+et*.008,.5-et*.012)],4,ot,.75),C(M,[...X(.835-et*.008,.55-et*.012),...X(.822-et*.008,.5-et*.012)],4,ot,.75);if(Dt&&(F(M,0,E*.9,R,E*.1,ot,12),C(M,[0,E*.9,R,E*.9],6,ot),M.fillStyle=u,M.strokeStyle=ot,M.lineWidth=6,M.beginPath(),M.moveTo(R*.12,E*.86),M.lineTo(R*.16,E*.66),M.lineTo(R*.34,E*.66),M.lineTo(R*.38,E*.86),M.closePath(),M.stroke(),f(M,[R*.135,E*.85,R*.172,E*.675],ot),f(M,[R*.365,E*.85,R*.328,E*.675],ot)),_===1){M.globalCompositeOperation="destination-out";let et=(x,B,J,$)=>{M.beginPath(),M.ellipse(R*x,E*$,R*B,E*J,0,0,7),M.fill()};for(let x of[0,.5,1])et(x,.105,.17,.17);et(.25,.1,.1,0),et(.75,.085,.06,0),M.globalCompositeOperation="source-atop",M.lineWidth=16,M.strokeStyle=ot;for(let x of[0,.5,1])M.beginPath(),M.ellipse(R*x,E*.17,R*.105,E*.17,0,0,7),M.stroke();for(let[x,B,J]of[[.25,.1,.1],[.75,.085,.06]])M.beginPath(),M.ellipse(R*x,0,R*B,E*J,0,0,7),M.stroke()}}),Lt=w(256,512,t.print===2?Ct:u,(M,R,E)=>{let X=t.print===2?Fs(Ct):ot;if(t.print===1){M.fillStyle=Ct;for(let Z=0;Z<7;Z++)M.fillRect(0,E*(.06+Z*.15),R,E*.06)}if(T(M,R,E,X,9,Dt?.12:.06),C(M,[R*.75,0,R*.75,E],4,X,.7),Qt){F(M,0,0,R,E*.07,X),C(M,[0,E*.07,R,E*.07],5,X);for(let[Z,et]of[[.75,.5],[.7,.44],[.8,.56],[.25,.47],[.3,.54],[.7,.16],[.3,.13],[.72,.8]])b(M,R*(Z-.16),E*et,R*Z,E*(et+.03),R*(Z+.16),E*(et-.01),8,X)}else{f(M,[0,E*.1,R,E*.1],X);for(let[Z,et]of[[.2,.55],[.7,.4],[.45,.7],[.85,.75]])b(M,R*(Z-.13),E*(et+.05),R*Z,E*et,R*(Z+.13),E*(et+.1),9,X)}}),kt=V(u,ct,_===1&&!e?{alphaTest:.5,side:ln}:{}),Wt=V(u,Lt),Mt=Fs(p),jt=m===0,Me=w(512,256,p,(M,R,E)=>{if(T(M,R,E,Mt,7,jt?.16:.07),C(M,[R*.75,E*.3,R*.75,E],4,Mt),C(M,[0,E*.16,R,E*.16],4,Mt),m===0||m===3)for(let X of[.655,.845])M.lineWidth=4,M.strokeStyle=Mt,M.beginPath(),M.moveTo(R*X-27,E*.34),M.lineTo(R*X+27,E*.34),M.lineTo(R*X+25,E*.6),M.lineTo(R*X,E*.68),M.lineTo(R*X-25,E*.6),M.closePath(),M.stroke(),f(M,[R*X-22,E*.4,R*X+22,E*.4],Mt);for(let X of[.6,.9])b(M,R*X-16,E*.86,R*X,E*.78,R*X+20,E*.82,7,Mt)}),Xt=w(256,1024,p,(M,R,E)=>{let X=R*.25,Z=R*.75,et=(x,B,J,$,q=9)=>b(M,x-J,E*B+$,x,E*B-$,x+J,E*B+$*.4,q,Mt);T(M,R,E,Mt,7,jt?.16:.07);for(let x of[0,.5,1])C(M,[R*x,0,R*x,E],4,Mt,.8),jt&&x&&f(M,[R*x-7,0,R*x-7,E],Mt,.7);if(m===1)f(M,[0,E*.95,R,E*.95],Mt),et(Z,.5,40,10),et(Z-14,.3,34,12),et(X,.4,36,-12),et(X+10,.7,40,10),et(Z+16,.72,30,12);else if(m===2)et(Z,.5,30,5,6),et(Z,.53,24,-5,5),et(X,.47,26,7,5),M.fillStyle=Pr(p),M.fillRect(R*.5-9,0,18,E),C(M,[R*.5-9,0,R*.5-9,E],3,Mt),C(M,[R*.5+9,0,R*.5+9,E],3,Mt);else{et(Z,.485,46,10,12),et(Z-8,.52,40,-10,11),et(Z+12,.455,34,10,9),et(Z,.56,34,12,8),et(X-20,.43,30,10),et(X+24,.54,30,-10),et(Z-10,.13,44,14,11),et(Z+14,.19,36,12,9),et(X,.1,40,14,10),et(X+14,.17,30,12,8);for(let[x,B]of[[.25,.83],[.6,.86],[.85,.82],[.1,.9],[.45,.93],[.75,.92]])et(R*x,B,34,9,9);jt?(M.fillStyle=En(p,"#ffffff",.22),M.strokeStyle=Mt,M.lineWidth=4,M.beginPath(),M.moveTo(X-38,E*.435),M.lineTo(X+38,E*.43),M.lineTo(X+40,E*.565),M.lineTo(X-36,E*.57),M.closePath(),M.fill(),M.stroke(),T(M,1,1,Mt,9,.1),M.setLineDash([7,6]),M.lineWidth=2.4,M.strokeRect(X-30,E*.443,61,E*.114),M.setLineDash([])):(F(M,0,E*.94,R,E*.06,Mt),C(M,[0,E*.94,R,E*.94],5,Mt))}});Xt&&(Xt.flipY=!1),ht&&(ht.flipY=!1),it&&(it.flipY=!1);let fe=V(p,Me),Ae=V(p,Xt),Ot={shirt:D(22,32,kt,{sq:.9,lmap:_===1?ct:null}),sleeve:_===1?null:[0,1].map(()=>D(Qt?22:9,16,Wt)),arm:[0,1].map(()=>D(24,16,mt,{line:.011})),leg:[0,1].map(()=>D(24,16,nt,{line:.011})),fit:[0,1].map(()=>D(m===1?12:28,18,Ae)),seat:D(9,28,fe,{sq:.92}),neck:D(5,14,tt,{line:.01}),body:_===1?D(16,26,tt,{sq:.9,line:.01}):null};Ot.arm.forEach(M=>{M.visible=!Qt});let $t=new Re;$t.scale.setScalar(1.1),a.add($t);let _e=(M,R,E=0,X=E)=>{let[Z,et,x]=p_(M),B=Math.sin(R);return[-Math.cos(R)*(Z+E),m_(M)+Math.max(0,M)*X,B*((B>0?et:x)+E)]},Be=(M,R,E,X,Z,et={})=>D(M,R,E,{par:$t,line:.012,...et}).all((x,B)=>{let J=Math.abs(Math.atan2(Math.cos(B),Math.sin(B))),$=X(J,B),q=$+(1-$)*x**.8,ft=Z*Math.min(1,x*(et.edge||7));return _e(q,B,ft*(et.f?et.f(x,B):1),et.top??Z)});D(26,30,tt,{par:$t,line:.012}).all((M,R)=>_e(M*2-1,R));let ye=D(6,10,tt,{par:$t,line:.008});{let M=Rn([[0,.004,.004,0],[.16,.03,.03,.02],[.4,.027,.034,.016],[.75,.015,.02,.012],[1,.008,.004,.01]]);for(let R=0;R<=ye.n;R++){let E=R/ye.n,X=M(E);ye.ring(R,[0,-.078+E*.1,.172+(1-E)*.012],[-1,0,0],[0,0,1],...X)}ye.done()}if(!A)for(let M of[-1,1]){let R=O(new Nn(1,12,10),tt,[M*.168,-.018,-.012],$t,0);R.scale.set(.018,.046,.03),R.rotation.y=M*.35;let E=new Ne(R.geometry,s(.3));R.add(E);let X=O(new Un(.014,.0035,5,10,4),V(Y),[M*.186,-.014,-.008],$t,0);X.rotation.y=M*1.7}let tn=(M,R)=>w(512,256,M,(E,X,Z)=>{let et=Os(M)<.2?En(M,"#8d83ff",.42):En(M,je,.5);for(let x=0;x<46;x++){let B=(x+.3*Math.sin(x*7))*X/45;b(E,B,Z*(R?.02:.1+.1*Math.sin(x*3)),B+9*Math.sin(x),Z*.5,B+14*Math.sin(x*1.7),Z*(.98-.22*Math.abs(Math.sin(x*5))),3.4,et,.85)}}),Le=V(g,t.hair===5?w(512,256,En(g,h,.3),(M,R,E)=>{M.fillStyle=g;for(let X=0;X<900;X++)M.beginPath(),M.arc(X*97.3%R,X*53.7%E,2.3,0,7),M.fill()}):tn(g)),Ie=t.hat&&t.hat!==5,en=Rn([[0,.56],[.55,.52],[.85,.34],[1.05,-.12],[1.25,-.16],[1.42,.2],[1.75,.18],[2.05,-.5],[2.5,-.66],[3.15,-.7]]),re=t.hair,G=null,nn=null;if(A){let M=V(g,w(512,256,g,(E,X,Z)=>{let et=Fs(g);for(let[x,B,J,$,q,ft]of[[.75,.1,.6,.4,.62,.9],[.8,.1,.9,.4,.93,.9],[.7,.2,.55,.5,.5,.8],[.84,.2,1,.5,1,.8],[.76,.4,.74,.6,.78,.95],[.1,.15,.02,.4,.03,.9],[.4,.15,.48,.4,.47,.9]])b(E,X*x,Z*B,X*J,Z*$,X*q,Z*ft,8,et)})),R=Rn([[0,.5],[.45,.42],[.7,.05],[.84,-.6],[.95,-1],[3.2,-1]]);Be(18,40,M,E=>R(E)[0],.028,{edge:12}),Ot.drape=D(9,28,M)}else{let M=re===0?(E,X)=>en(E)[0]-(E<1?.17+.07*Math.sin(X*17):0)+.025*Math.sin(X*23):E=>en(E)[0],R=[.034,.02,.02,.024,.028,.007][re]*(Ie?.5:1);if(Be(16,40,Le,M,R,{top:Ie?.012:[.05,.022,.022,.03,.032,.007][re],...re===0&&!Ie&&{f:(E,X)=>1+.5*Math.sin(X*9+E*7)*Math.sin(E*3.1)}}),re===3){let E=[],X=e?34:92;for(let Z=0;Z<X;Z++){let et=Z*2.39996,x=1-(Z+.5)/X*1.62,B=Math.abs(Math.atan2(Math.cos(et),Math.sin(et)));if(x<en(B)[0]+.06||Ie&&x>.12)continue;let J=_e(x,et,.03+.02*Math.sin(Z*5),.04),$=new Nn(.046+.013*Math.sin(Z*3),e?6:10,e?5:8);$.translate(...J),E.push($)}O(Us(E),V(g),[0,0,0],$t,.011)}if(re===2){let E=D(9,16,V(g,tn(g,1)),{par:$t,line:.012});for(let X=0;X<=E.n;X++){let Z=X/E.n,et=(Z-.5)*Math.PI,x=Math.cos(et)*.085+.001,B=[0,.125+Z*.06,-.2-Z*.12];E.ring(X,B,[1,0,0],Oe(wn(Oe([0,.06,-.12]),[1,0,0])),x,x,x,(J,$)=>.07*Math.sin($*3+J*9))}E.done()}(re===1||re===4)&&(G=D(re===1?14:12,re===1?12:20,V(g,tn(g,1))),nn=re===1?O(new Un(.034,.014,8,14),V("#f0438f"),[0,.088,-.222],$t,.008):null,nn&&(nn.rotation.x=-.35))}if(t.face===2&&!A&&D(9,26,Le,{par:$t,line:.01,arc:[Math.PI/2-1.62,Math.PI/2+1.62]}).all((M,R)=>{let E=Math.abs(R-Math.PI/2),X=Ue(E<.34?-.76:-.62+(E-.34)*.42,0,0),Z=Ue(-1,Math.min(-.02,X),M);return _e(Z,R,.017*Math.min(1,(1-M)*6+.15),0).map((et,x)=>x===1?et-.012*(1-M):et)}),t.face===3){let M=V(je);for(let E of[-1,1]){let X=O(new Un(.05,.0075,6,24),M,[E*.067,.002,.182],$t,0);X.rotation.y=E*.32,X.scale.y=.86,O(new Tn(.005,.005,.17,5),M,[E*.15,.014,.085],$t,0).rotation.set(1.57,0,E*-.36)}let R=O(new Tn(.006,.006,.04,5),M,[0,.012,.196],$t,0);R.rotation.z=1.57}let me=Fs(y),xe=M=>V(y,w(512,256,y,M));if(t.hat===1&&Be(14,36,xe((M,R,E)=>{F(M,0,0,R,E,me,13,.7),M.fillStyle=En(y,je,.12),M.fillRect(0,E*.66,R,E*.34),F(M,0,E*.66,R,E*.34,me,13,.8),C(M,[0,E*.655,R,E*.655],7,me)}),M=>M<1?.3:.3-(M-1)*.2,.042,{top:.075,edge:30,f:M=>M<.32?1.25:1}),t.hat===2){Be(14,36,xe((R,E,X)=>{for(let Z=0;Z<6;Z++)C(R,[E*Z/6,0,E*Z/6,X],4,me,.8),f(R,[E*Z/6+7,0,E*Z/6+7,X],me,.6)}),R=>R<.4?.42:.3-(R>1.2?.22:0),.034,{top:.04,edge:20});let M=D(6,14,V(En(y,je,.1)),{par:$t,arc:[Math.PI*1.16,Math.PI*1.84]}).all((R,E)=>{let X=_e(.06,E,.03+R*.14),Z=(R<.5,1);return[X[0]*(1-R*.12),X[1]-R*.05*Z,X[2]]});M.material.side=ln}if(t.hat===3){Be(12,36,xe((M,R,E)=>{M.fillStyle=Pr(y);for(let X=0;X<60;X++)M.beginPath(),M.arc(X%12*R/12+(X/12|0)%2*20,E*(.12+(X/12|0)*.19),7,0,7),M.fill();f(M,[0,E*.93,R,E*.93],me)}),M=>M<.8?.44:.44-(M-.8)*.24,.027,{top:.03,edge:20});for(let M of[-1,1]){let R=D(5,8,V(y),{par:$t,line:.01});for(let E=0;E<=R.n;E++){let X=E/R.n,Z=.012+.022*Math.sin(X*2.6);R.ring(E,[M*X*.07,-.03-X*.13,-.232-X*.02],[0,0,1],[1,0,0],Z*.35,Z,Z)}R.done()}O(new Nn(.026,10,8),V(y),[0,-.02,-.232],$t,.009)}if(t.hat===4&&(Be(14,36,xe((M,R,E)=>{M.fillStyle=En(y,je,.82);for(let X of[.14,.25,.36,.64,.75,.86])M.beginPath(),M.roundRect(R*X-11,E*.26,22,E*.34,11),M.fill();M.fillStyle="#ff7a2f",M.fillRect(0,E*.86,R,E*.07),C(M,[0,E*.86,R,E*.86],4,me),C(M,[0,E*.93,R,E*.93],4,me)}),M=>M<1?.38:.38-(M-1)*.24,.06,{top:.07,edge:24,f:(M,R)=>1+.1*Math.cos(R*6)*Math.sin(M*3.1)}),!A))for(let M of[-1,1])O(new Tn(.007,.007,.26,5),V(je),[M*.15,-.12,.045],$t,0).rotation.set(-.42,0,M*-.36);if(t.hat===5){let M=O(new Di(.095,.27,20,1),xe((R,E,X)=>{R.fillStyle="#f7c51e";for(let Z=0;Z<26;Z++)R.beginPath(),R.arc(Z*83%E,X*(.2+Z*37%100/130),11,0,7),R.fill()}),[.03,.325,-.01],$t,.012);M.rotation.z=-.14,O(new Nn(.03,10,8),V("#f7c51e"),[.05,.46,-.01],$t,.01)}let St=document.createElement("canvas");St.width=St.height=e?128:384;let Pe=St.getContext("2d"),Jt=L(new Ii(St));Jt.colorSpace=Je,Jt.anisotropy=4;let ee=V("#ffffff",Jt,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),I=1.32,S=D(14,18,ee,{par:$t,line:0,cast:!1,exact:!0,arc:[Math.PI/2-I,Math.PI/2+I]}).all((M,R)=>_e(-.96+M*1.46,R,.003));S.renderOrder=2;let K="",_t=Os(g)>.7||A?En(A?"#3a241c":g,je,.45):g;function ut({blink:M=0,mouth:R="calm",brow:E=0,gx:X=0,gy:Z=0}){let et=[M>.5,R,E.toFixed(1),X.toFixed(1),Z.toFixed(1)].join();if(et===K)return;K=et;let x=Pe,B=St.width/300;x.setTransform(B,0,0,B,0,0),x.clearRect(0,0,300,300),x.lineCap=x.lineJoin="round";let J=R==="oh",$=R==="grin";x.fillStyle="rgba(224,62,58,.3)";for(let v of[-1,1])x.beginPath(),x.ellipse(150+v*74,152,21,14,0,0,7),x.fill();if(t.face===1){x.fillStyle=Y;for(let v of[-1,1])for(let[P,U]of[[44,138],[58,146],[72,139],[50,156],[66,158],[82,150]])x.beginPath(),x.arc(150+v*P,U,2.7,0,7),x.fill()}for(let v of[-1,1]){let P=150+v*49,U=104,z=M>.5?0:J?27:$?19:22,k=28;if(!z)x.strokeStyle=je,x.lineWidth=7,x.beginPath(),x.moveTo(P-k,U+2),x.quadraticCurveTo(P,U+13,P+k,U+2),x.stroke();else{let at=()=>{x.beginPath(),x.moveTo(P-k,U+(v<0?-1:3)),x.quadraticCurveTo(P-4,U-z*1.35,P+k,U+(v<0?3:-1)),x.quadraticCurveTo(P,U+z*1.15,P-k,U+(v<0?-1:3))};x.fillStyle="#fff",at(),x.fill(),x.save(),at(),x.clip();let gt=P+X*10,Ut=U-1-Z*7;x.fillStyle="#5a3420",x.beginPath(),x.arc(gt,Ut,16,0,7),x.fill(),x.fillStyle=je,x.beginPath(),x.arc(gt,Ut,9.5,0,7),x.fill(),x.fillStyle="#fff",x.beginPath(),x.arc(gt-5,Ut-6,4,0,7),x.fill(),x.restore(),x.strokeStyle=je,x.lineWidth=3,at(),x.stroke(),x.lineWidth=7.5,x.beginPath(),x.moveTo(P-k,U+(v<0?-1:3)),x.quadraticCurveTo(P-4,U-z*1.35,P+k,U+(v<0?3:-1)),x.stroke(),re!==0&&re!==5&&t.face!==2&&(x.lineWidth=5,x.beginPath(),x.moveTo(P+v*k,U),x.lineTo(P+v*(k+9),U-9),x.moveTo(P+v*(k-7),U-6),x.lineTo(P+v*(k+1),U-16),x.stroke())}let st=62-E*10-(J?8:0),pt=R==="grit"?9:J?-7:0;x.fillStyle=_t,x.beginPath(),x.moveTo(P-v*27,st+4+pt),x.quadraticCurveTo(P,st-13,P+v*30,st+5-pt*.4),x.quadraticCurveTo(P,st-1,P-v*26,st+14+pt),x.closePath(),x.fill()}x.strokeStyle=Y,x.lineWidth=4;for(let v of[-1,1])x.beginPath(),x.arc(150+v*20,170,7,v<0?1.2:-.4,v<0?3.6:2),x.stroke();let q=222,ft=En(h,"#a3203a",.5);if(x.strokeStyle=je,x.lineWidth=6.5,R==="grin")x.fillStyle="#7a1230",x.beginPath(),x.moveTo(106,q-13),x.quadraticCurveTo(150,q+2,194,q-13),x.quadraticCurveTo(182,q+34,150,q+34),x.quadraticCurveTo(118,q+34,106,q-13),x.fill(),x.save(),x.clip(),x.fillStyle="#fff",x.fillRect(100,q-16,100,21),x.fillStyle="#ff6f7d",x.beginPath(),x.ellipse(150,q+33,24,13,0,0,7),x.fill(),x.restore(),x.stroke();else if(R==="grit"){x.fillStyle="#fff",x.beginPath(),x.roundRect(114,q-14,72,25,10),x.fill(),x.stroke(),x.lineWidth=3,x.beginPath(),x.moveTo(114,q-1),x.lineTo(186,q-1);for(let v=128;v<180;v+=14)x.moveTo(v,q-13),x.lineTo(v,q+10);x.stroke()}else R==="oh"?(x.fillStyle="#7a1230",x.beginPath(),x.ellipse(150,q+2,17,22,0,0,7),x.fill(),x.stroke()):(x.fillStyle=ft,x.beginPath(),x.moveTo(122,q-2),x.quadraticCurveTo(150,q+24,178,q-2),x.fill(),x.beginPath(),x.moveTo(114,q-7),x.quadraticCurveTo(150,q+13,186,q-8),x.stroke());Jt.needsUpdate=!0}let bt={jug:[[.75,1.15,.7],0],pinch:[[.75,.55,.35],1],sloper:[[.35,.3,.2],2],crimp:[[.35,1.55,-.25],3],mono:[[1.45,1.6,.9],4],fist:[[1.45,1.65,1],3],relax:[[.3,.5,.35],0]},Rt=new le,rt=e?0:.8;function lt(M){let[R,E]=bt[M],X=[],Z=new se(h),et=new se("#ffffff"),x=($,q,ft)=>{$.applyMatrix4(q);let v=$.attributes.position.count,P=new Float32Array(v*3),U=Z.clone().lerp(et,ft);for(let z=0;z<v;z++)P.set([U.r,U.g,U.b],z*3);$.setAttribute("color",new Xe(P,3)),X.push($)},B=($,q,ft,v,P)=>{q.forEach((U,z)=>{$.multiply(Rt.makeRotationX(-ft[z]));let k=new Pi(v*(1-z*.09),U,3,e?6:9);x(k,$.clone().multiply(new le().makeTranslation(0,U/2,0)),P*[0,.4,1][z]),$.multiply(new le().makeTranslation(0,U,0))})};x(new Nn(1,14,10),new le().makeTranslation(0,.058,0).multiply(new le().makeScale(.058,.075,.027)),0),x(new Pi(.034,.05,3,10),new le().makeTranslation(0,-.015,0).multiply(new le().makeScale(1.12,1,.86)),0);for(let $=0;$<4;$++){let q=[.94,1.06,1,.8][$],ft=E===4&&$===1,v=E===2?($-1.5)*-.17:($-1.5)*-.035;B(new le().makeTranslation(($-1.5)*.029,.112-Math.abs($-1.3)*.006,0).multiply(new le().makeRotationZ(v)),[.05*q,.036*q,.024*q],ft?[.55,.75,.5]:R,.0168,rt)}let J=[[.55,.45,[.35,.3]],[.95,1.1,[.35,.3]],[1,.3,[.15,.1]],[.1,1,[.9,.8]],[.2,1,[.7,.7]]][E];return B(new le().makeTranslation(-.046,.022,-.012).multiply(new le().makeRotationZ(J[0])).multiply(new le().makeRotationX(-J[1])),[.05,.036],J[2],.02,rt),L(Us(X))}let At=L(n("#ffffff",{vertexColors:!0})),Nt=[0,1].map(M=>{let R=new Re,E={};return R.scale.set(M?1.16:-1.16,1.16,1.16),a.add(R),{g:R,show(X){if(!E[X]){let Z=E[X]=new Ne(lt(X),At);Z.castShadow=!0,Z.receiveShadow=!0,Z.add(new Ne(Z.geometry,s(.0085))),R.add(Z)}for(let Z in E)E[Z].visible=Z===X}}}),N="#2b2352",Q=Fs(d),dt=w(256,512,d,(M,R,E)=>{M.fillStyle=En(d,je,.8),M.beginPath(),M.ellipse(R*.25,E*.265,R*.15,E*.075,0,0,7),M.fill();for(let[X,Z]of[[.43,Pr(d)],[.555,Pr(d)]])M.fillStyle=Z,M.strokeStyle=Q,M.lineWidth=5,M.beginPath(),M.roundRect(R*.02,E*X,R*.46,E*.075,6),M.fill(),M.stroke(),f(M,[R*.07,E*(X+.037),R*.43,E*(X+.037)],Z==="#fff3d6"?je:"#fff");M.fillStyle=N,M.beginPath(),M.moveTo(R*.53,0),M.lineTo(R*.55,E*.7),M.quadraticCurveTo(R*.46,E*.82,R*.25,E*.79),M.quadraticCurveTo(R*.04,E*.82,0,E*.7),M.lineTo(0,E),M.lineTo(R,E),M.lineTo(R,0),M.fill(),M.fillRect(0,0,R,E*.11),M.strokeStyle="#7a6fd0",M.lineWidth=4,M.beginPath(),M.moveTo(R*.08,E*.85),M.lineTo(R*.42,E*.85),M.moveTo(R*.12,E*.89),M.lineTo(R*.38,E*.89),M.stroke()});dt&&(dt.flipY=!1);let xt=V(d,dt),Et=[0,1].map(M=>{let R=new Re;a.add(R);let E=D(18,18,xt,{par:R,line:.012,sq:.9});for(let X=0;X<=E.n;X++){let Z=X/E.n,et=f_(Z);E.ring(X,[(M?-1:1)*.012*Z*Z,-.052+et[3],-.1+Z*.33],[1,0,0],[0,1,0],et[0],et[1],et[2])}return E.done(),R}),Tt=new Re;a.add(Tt);let Gt="#19b89a",vt=V(Gt,w(256,128,Gt,(M,R,E)=>{T(M,R,E,je,9,.12),M.fillStyle="#fff3d6",M.fillRect(0,E*.5,R,E*.16),C(M,[0,E*.5,R,E*.5],4,je),C(M,[0,E*.66,R,E*.66],4,je),f(M,[0,E*.9,R,E*.9],je)}));{let M=D(8,18,vt,{par:Tt,line:.012}),R=Rn([[0,.02],[.1,.072],[.5,.092],[1,.098]]);for(let et=0;et<=M.n;et++){let x=et/M.n,B=R(x)[0];M.ring(et,[0,-.27+x*.22,0],[1,0,0],[0,0,-1],B,B*.85,B*.95,(J,$)=>.03*Math.sin($*5+J*6))}M.done();let E=O(new Un(.096,.021,7,22),V("#ffffff"),[0,-.048,0],Tt,.01);E.rotation.x=1.57;let X=E.geometry.attributes.position;for(let et=0;et<X.count;et++){let x=1+.05*Math.sin(et*2.7);X.setXYZ(et,X.getX(et)*x,X.getY(et)*x,X.getZ(et)*(1+.3*Math.sin(et*1.9)))}E.geometry.computeVertexNormals(),O(new Li(.08,16),V("#e9f3f8"),[0,-.058,0],Tt,0).rotation.x=-1.57;let Z=O(new Tn(.011,.011,.2,7),V("#e0a45c"),[.106,-.12,0],Tt,.008);Z.rotation.z=-.12,O(new ai(.03,.045,.024),V("#5b2be0"),[.12,-.01,0],Tt,.008).rotation.z=-.12}let ie=D(2,28,V("#5b2be0"),{sq:.92,exact:!e,line:.008}),zt=Dt&&D(10,20,Wt,{}),Pt=Dt&&[0,1].map(()=>D(5,6,V("#ffffff"),{line:.006})),te=new sn,Se=new le,ue=(M,R)=>M.set(R[0],R[1],R[2]),Ye=new H,On=new H,Bn=new H,ui=!0,Cn=(M,R)=>Oe(Bt(M,R,-td(M,R)));function zn(M,R=1){let{H:E,C:X}=M,Z=Oe(hn(X,E)),et=Bt(X,Z,.3),x=M.arch??.03,B=Bt(E,Z,-.1),J=Bt(et,B,-1),$=j=>{let yt=Bt(B,J,j),wt=Math.sin(Math.PI*Ee(j));return[yt[0],yt[1],yt[2]-x*wt]},q=j=>Cn(qe(M.hs,M.ss,j),Z),ft=j=>wn(Z,j),v=(j,yt)=>(1-j)*.035*Math.sin(yt*5+j*8)+.012*Math.sin(yt*3-j*21)*Math.sin(j*3.14),P=j=>(j>.6?Ue(r.c,r.s,Si((j-.6)/.2)):Ue(r.h*.4+r.w*.6,r.c,Si((j-.15)/.4)))*(Dt?1.07:1),U=j=>Ue(r.w*.7+.3,Ue(1,r.c,.6),Si(j*2))*(Dt?1.09:1),z=M.lift||0,k=m===2&&_===1;for(let j=0;j<=Ot.shirt.n;j++){let yt=j/Ot.shirt.n,wt=yt*(1-z*.05)+z*.05,Ht=q(wt),Vt=kc(wt),ce=wt>.92?Ue(P(wt),1,(wt-.92)/.08):P(wt),It=wt>.92?1:U(wt);Ot.shirt.ring(j,$(wt),Ht,ft(Ht),Vt[0]*ce,Vt[1]*It,Vt[2]*It,v)}if(Ot.shirt.done(),Ot.body){for(let j=0;j<=Ot.body.n;j++){let yt=j/Ot.body.n,wt=Ue(.3,1,yt),Ht=q(wt),Vt=u_(Ue(.2,1,yt)),ce=Ue(P(wt),1,Si((wt-.88)/.12));Ot.body.ring(j,$(wt),Ht,ft(Ht),Vt[0]*ce,Vt[1]*U(wt),Vt[2]*U(wt))}Ot.body.done()}let st=q(0),pt=ft(st);for(let j=0;j<=Ot.seat.n;j++){let yt=j/Ot.seat.n,wt=d_(yt),Ht=yt>.5?Ue(r.h,r.w,(yt-.5)*2):r.h;Ot.seat.ring(j,Bt(E,Z,-.22+yt*.32),st,pt,wt[0]*Ht,wt[1]*Ht,wt[2]*Ht)}Ot.seat.done();for(let j=0;j<=ie.n;j++){let yt=kc(.1),wt=P(.1),Ht=U(.1);ie.ring(j,Bt($(.12),Z,(j/ie.n-.5)*.036),st,pt,yt[0]*wt+.012,yt[1]*Ht+.012,yt[2]*Ht+.012)}ie.done();{let j=Bt($(.12),pt,-(kc(.1)[2]*U(.1)+.085));ue(Tt.position,Bt(j,Z,.02)),Se.makeBasis(ue(Ye,st),ue(On,Z),ue(Bn,pt.map(yt=>-yt))),Tt.quaternion.setFromRotationMatrix(Se),Tt.rotateZ((M.bag||0)*1.4),Tt.rotateX(.1)}let at=Bt(Bt(et,Z,.17),[M.look[0]*.02,.07,-.035+M.look[2]*.015]);ue($t.position,at),ue(te.position,at),te.up.set(Z[0]*.5,1,0),te.lookAt(...Bt(at,M.look)),ui?$t.quaternion.copy(te.quaternion):$t.quaternion.slerp(te.quaternion,R),$t.updateMatrix();let gt=ue(Ye,[0,-.13,-.045]).applyMatrix4($t.matrix).toArray(),Ut=q(1),qt=ft(Ut);for(let j=0;j<=Ot.neck.n;j++){let yt=j/Ot.neck.n,wt=Ue(.074,.062,yt)*Ue(1,r.l,.5);Ot.neck.ring(j,qe(Bt(et,Z,-.07),gt,yt),Ut,qt,wt,wt*.95,wt)}if(Ot.neck.done(),ut(M.face||{}),$n.hairRoot=ue(Ye,re===4?[0,.03,-.19]:[0,.088,-.215]).applyMatrix4($t.matrix).toArray(),G){let j=M.hair||[0,1,2,3,4].map(Vt=>Bt($n.hairRoot,[0,-Vt*.115,.02+(Vt?.05:0)])),yt=re===4,wt=Vt=>{let ce=Vt*(j.length-1),It=Math.min(j.length-2,Math.floor(ce));return qe(j[It],j[It+1],ce-It)},Ht=Rn(yt?[[0,.13],[.2,.165],[.7,.15],[.92,.1],[1,.02]]:[[0,.026],[.14,.05],[.4,.064],[.75,.042],[1,.004]]);for(let Vt=0;Vt<=G.n;Vt++){let ce=Vt/G.n,It=Oe(hn(wt(Math.min(1,ce+.06)),wt(Math.max(0,ce-.06)))),Fe=Cn(M.ss,It),oe=Ht(ce)[0];G.ring(Vt,Bt(wt(ce),[0,0,yt?.02:0]),wn(wn(It,Fe),It),wn(It,Fe),oe,oe*(yt?.36:.9),oe*(yt?.36:.9),(vn,He)=>.06*Math.sin(He*4+vn*5))}G.done()}if(Ot.drape){for(let j=0;j<=Ot.drape.n;j++){let yt=1-j/Ot.drape.n,wt=Ue(.115,.235,Si(yt*1.1)),Ht=q(1);Ot.drape.ring(j,Bt(qe(Bt(gt,Z,.06),Bt(et,Z,-.13),yt),[0,0,0]),Ht,ft(Ht),wt*Ue(1,1.12,yt),wt*Ue(1.05,.82,yt),wt*Ue(1.1,.86,yt),(Vt,ce)=>.05*yt*Math.sin(ce*7)+.02*Math.sin(ce*3+Vt*9))}Ot.drape.done()}if(zt){for(let j=0;j<=zt.n;j++){let yt=j/zt.n,wt=Math.PI*(yt*1.5-.25),Ht=q(1),Vt=ft(Ht),ce=Bt(Bt(Bt(et,Ht,Math.cos(wt)*.135),Vt,-Math.sin(wt)*.13+.02),Z,.02+Math.max(0,Math.sin(wt))*-.015),It=Oe(Bt(Ht.map(vn=>-vn*Math.sin(wt)),Vt,-Math.cos(wt))),Fe=.03+.05*Math.max(0,Math.sin(wt)),oe=Oe(wn(Z,It));zt.ring(j,ce,oe,wn(It,oe),Fe,Fe*1.05,Fe*1.15)}zt.done(),Pt.forEach((j,yt)=>{let wt=q(.9),Ht=ft(wt);for(let Vt=0;Vt<=j.n;Vt++){let ce=Vt/j.n;j.ring(Vt,Bt(Bt(Bt(et,Z,-.03-ce*.2),wt,(yt?1:-1)*.05),Ht,.115+ce*.05),wt,wn(Z.map(It=>-It),wt),.008,.008,.008)}j.done()})}let Yt=q(.8);[-1,1].forEach((j,yt)=>{let wt=M.hands[yt],Ht=Bt(Bt(X,Z,.135),Yt,j*.232*r.s),Vt=Oe(hn(wt.p,Ht)),ce=Ee(td(Vt,Z)),It=Bt(Bt(Ht,Z,.065*ce),Yt,-j*.035*ce),Fe=ft(Yt),oe=wt.held?Oe([Vt[0]*.45,1+Vt[1]*.3,Vt[2]*.5-.12]):wt.dir||Vt,vn=Bt(wt.p,oe,-.15),He=Bt(Bt(Yt.map(be=>be*j*.85),Z,-.8),Fe,-.5),Kn=zc(It,vn,.56,.55,wt.pole||He),In=sd(It,Kn.mid,Kn.end),pn=r.l,ge=Bt(It,Yt,-j*.045),We=be=>be<.12?qe(ge,In(.12),be/.12):In(be),mn=be=>Math.sqrt(Ee(be/.11+.02));Qt||W(Ot.arm[yt],Ot.sleeve?In:We,He,be=>{let rn=Ot.sleeve?1:mn(be);return nd(be).map(Gi=>Gi*pn*rn)},Ot.sleeve?.2:0,1),Ot.sleeve&&W(Ot.sleeve[yt],We,He,(be,rn)=>{let Gi=nd(be),sl=Qt?(Dt?.024:.013)+(rn>.93?-.006:.008*Math.sin(be*30)):.014+.024*rn,rl=mn(be);return rn>.985?Gi.map(Vi=>Vi*pn*.8):Gi.map(Vi=>(Vi*pn+sl)*rl)},0,Qt?.97:.33+.02*(1-ce),(be,rn)=>(Dt?.05:.03)*Math.sin(rn*3+be*(Qt?34:9)));let we=Nt[yt];we.show(wt.grip||"relax");let ze=wt.held?oe:Oe(qe(Oe(hn(Kn.end,Kn.mid)),oe,.5)),yn=Cn(wt.back||[j*.12,.1,1],ze);Se.makeBasis(ue(Ye,wn(ze,yn)),ue(On,ze),ue(Bn,yn)),we.g.quaternion.setFromRotationMatrix(Se),ue(we.g.position,Kn.end);let es=M.feet[yt],Lr=Oe(es.dir),ld=Bt(Bt(es.p,Lr,-.2),[0,.066,0]),Xc=Bt(Bt(E,st,j*.112*r.h),Z,-.08),el=es.pole||Bt(Bt(st.map(be=>be*j*1.05),Z,.3),pt,.8),nl=zc(Xc,ld,.63,.62,el),qc=sd(Xc,nl.mid,nl.end);W(Ot.leg[yt],qc,el,be=>id(be).map(rn=>rn*pn),m===1?.2:.75,1);let il=[.02,.03,.006,.03][m],Yc=[.95,.4,.97,.93][m];W(Ot.fit[yt],qc,el,(be,rn)=>{let Gi=id(be),sl=m===1?.012+.03*rn:m===3?rn>.94?.012:il+.012*Math.sin(be*40):m===0?il+(be>.75?.012:0)+.005*Math.sin(be*44):il,rl=Ue(.8,1,Si(rn*9));return rn>.985?Gi.map(Vi=>Vi*pn*.85):Gi.map(Vi=>(Vi*pn+sl)*rl)},0,Yc,m===2?null:(be,rn)=>.032*Math.sin(rn*3+be*27)*Math.exp(-(((be*Yc-.5)/.16)**2))+.035*Math.sin(rn*2-be*38)*Ee(be*4-3));let Zc=Et[yt],Jc=Cn([0,1,1e-4],Lr);Se.makeBasis(ue(Ye,wn(Jc,Lr)),ue(On,Jc),ue(Bn,Lr)),Zc.quaternion.setFromRotationMatrix(Se),ue(Zc.position,nl.end)}),ui=!1}function xn(){a.updateMatrixWorld(!0);let M=a.matrixWorld.clone().invert(),R=[];a.traverse(et=>{if(!et.isMesh||et===S||et.material.side===$e)return;for(let B=et;B;B=B.parent)if(!B.visible)return;let x=et.geometry.index?et.geometry.toNonIndexed():et.geometry.clone();if(x.applyMatrix4(M.clone().multiply(et.matrixWorld)),et.matrixWorld.determinant()<0)for(let B of["position","normal","color"]){let J=x.attributes[B];if(J)for(let $=0;$<J.count;$+=3){let q=[J.getX($),J.getY($),J.getZ($)];J.setXYZ($,J.getX($+1),J.getY($+1),J.getZ($+1)),J.setXYZ($+1,...q)}}if(x.deleteAttribute("uv"),!x.attributes.color){let B=new se(et.material.userData.base),J=x.attributes.position.count,$=new Float32Array(J*3);for(let q=0;q<J;q++)$.set([B.r,B.g,B.b],q*3);x.setAttribute("color",new Xe($,3))}R.push(x)});let E=Us(R),X=new Ne(E,i.vc||(i.vc=n("#ffffff",{vertexColors:!0}))),Z=S.clone();return Z.geometry=S.geometry.clone().applyMatrix4($t.matrix),X.add(new Ne(E,s(.02)),Z),X.castShadow=!0,X.receiveShadow=!0,X}let $n={root:a,head:$t,update:zn,bake:xn,hairRoot:[0,2.5,0],look:t,dispose(){a.removeFromParent(),o.forEach(M=>M.dispose())}};return $n}function ts(i="down",t=0,e={}){let n=Math.sin(t*.9)*.025,s=Math.sin(t*2.1)*.006,r=[n+.02,1.425,0],a=[n*.4,2.165+s,.01],o=(l,c)=>({down:{p:[l*.47,1.22,-.06],dir:[l*.05,-1,-.18],back:[l,0,.2]},hip:c?{p:[.36,1.5,-.1],dir:[-.75,-.35,-.35],back:[.1,.3,-1],pole:[1,-.1,.5],grip:"relax"}:{p:[-.46,1.2,-.08],dir:[-.05,-1,-.18],back:[-1,0,.2]},up:{p:[l*.44,3.1+(e.a||0)*l,-.1],dir:[l*.1,1,-.05],back:[0,0,1],pole:[l,-.2,.1],grip:c?"fist":"sloper"},rail:{p:[l*.32,1.5,-.5],dir:[-l*.2,-.1,-1],back:[0,1,0],grip:"jug"},belay:{p:[l*.1+.05,c?1.75:1.35,-.45],dir:[-l*.3,.5,-1],back:[l*.8,.5,.3],grip:"fist"}})[i];return{H:r,C:a,hs:[1,.03,0],ss:[1,-.03,0],arch:-.02,hands:[-1,1].map(o),feet:[-1,1].map(l=>({p:[l*.15+l*.05,.042,-.17],dir:[l*.28,0,-1],pole:[l*.2,0,-1]})),look:Oe(e.look||[0,0,-1]),face:{mouth:e.mouth||"calm",blink:e.blink||0,brow:e.brow||0},lift:i==="up"?1:0}}var Bs=[0,16171548,16742955,2078872,15745679,6040543],zs=1839936,jo=1.32,g_="#a9dcf0",tl=16771529,ad=[.5,.55,.65,.75,.95,1.4],od=[[0,0,0],[0,-.08,.15],[0,-.05,.15],[0,.03,.05],[0,-.03,.06],[0,-.04,.06]],__=["relax","jug","pinch","sloper","crimp","mono"],ki=(i,t)=>{let e=t-3.3;return e<-.4?0:e>.4?e*.17:.17*(e+.4)*(e+.4)/1.6},Wc=7,ks=()=>(Wc=Wc*16807%2147483647)/2147483647,Ve=(i,t)=>i+ks()*(t-i),Hc=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ii(n);return s.wrapS=s.wrapT=_s,s.anisotropy=4,s},x_=15.5,v_=10;function y_(i,t,e={}){var et;Wc=7;let n=new Zo({canvas:i,antialias:!0}),r=Math.min(devicePixelRatio||1,2);n.setPixelRatio(r),n.shadowMap.enabled=!0,n.shadowMap.type=Zi;let a=new er,o=new un(33,1,.5,60);a.background=new se(tl),a.fog=new tr(tl,17,44);let l={value:4.6*r},c=[];function h(x,B={}){let{map:J,...$}=B,q=new ur({color:x,...J&&{map:J},...$});return q.onBeforeCompile=ft=>{ft.uniforms.uDot=l,ft.fragmentShader=`uniform float uDot;
`+ft.fragmentShader.replace("#include <opaque_fragment>",`
        float lum = dot(outgoingLight, vec3(.333)) / max(.02, dot(diffuseColor.rgb, vec3(.333)));
        vec2 g = mat2(.7071, -.7071, .7071, .7071) * gl_FragCoord.xy / uDot; float d = length(fract(g) - .5);
        float ink = clamp((.86 - lum) * 1.25, 0., .74); float k = smoothstep(ink + .07, ink - .07, d);
        vec3 sh = diffuseColor.rgb * vec3(.42, .36, .62); outgoingLight = mix(diffuseColor.rgb, sh, k) + totalEmissiveRadiance;
        #include <opaque_fragment>`)},c.push(q),q}let g={};function u(x,B){if(!B&&g[x])return g[x];let J=new Xn({color:B?16777215:zs,side:$e,...B&&{map:B,alphaTest:.5}});return J.onBeforeCompile=$=>{$.uniforms.uW={value:x},$.vertexShader=$.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normalize(normal) * uW;").replace("void main",`uniform float uW;
void main`),B&&($.fragmentShader=$.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = vec3(.0116, .0065, .0513);
#include <opaque_fragment>`))},J.customProgramCacheKey=()=>"line"+!!B,B||(g[x]=J),c.push(J),J}let p={mat:h,line:u},d=(x,B,J,$=a,q={})=>{let ft=new Ne(x,B);return J&&ft.position.set(...J),ft.castShadow=q.cast!==!1,ft.receiveShadow=!0,q.line!==!1&&ft.add(new Ne(x,u(.02))),$.add(ft),ft},y=(x,B=20)=>new Nn(x,B,Math.round(B*.75)),_=(x,B,J)=>new ai(x,B,J),m=(x,B)=>new Pi(x,B,5,12),A=new pr(16777215,16777215,1.35),L=new _r(16777215,2.5);Object.assign(L.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:1,far:24}),L.castShadow=!0,L.shadow.mapSize.set(2048,2048),L.shadow.bias=-6e-4,L.shadow.normalBias=.02,a.add(A,L,L.target);let w=1.65,C=Hc(512,512,(x,B)=>{x.fillStyle=g_,x.fillRect(0,0,B,B);for(let J=0;J<9;J++){x.strokeStyle="rgba(28,19,64,.13)",x.lineWidth=Ve(3,7),x.lineCap="round";let $=Ve(40,B-60),q=Ve(40,B-40);x.beginPath(),x.moveTo($,q),x.lineTo($+Ve(8,34),q+Ve(-14,14)),x.stroke()}for(let J=0;J<6;J++)for(let $=0;$<6;$++){let q=(J+.5)*B/6,ft=($+.5)*B/6;x.fillStyle="rgba(28,19,64,.42)",x.beginPath(),x.arc(q,ft,5,0,7),x.fill(),x.fillStyle="rgba(255,255,255,.35)",x.beginPath(),x.arc(q,ft+5,3,0,7),x.fill()}x.strokeStyle="rgba(28,19,64,.3)",x.lineWidth=5,x.strokeRect(0,0,B,B);for(let[J,$]of[[18,18],[B-18,18],[18,B-18],[B-18,B-18]])x.fillStyle="rgba(28,19,64,.45)",x.beginPath(),x.arc(J,$,4.5,0,7),x.fill()});C.colorSpace=Je;let b=Hc(256,256,(x,B)=>{x.fillStyle="#fff",x.fillRect(0,0,B,B);for(let J=0;J<260;J++)x.fillStyle=ks()<.8?"rgba(28,19,64,.32)":"rgba(28,19,64,.6)",x.beginPath(),x.arc(Ve(0,B),Ve(0,B),Ve(.8,2.3),0,7),x.fill()});b.colorSpace=Je;let f=46,T=84,F=-14,D=-.6,W=x_,V=new qn(1,1,f,T),O=V.attributes.position,Y=V.attributes.uv;for(let x=0;x<O.count;x++){let B=Ue(F,jo,Math.pow(O.getX(x)+.5,.5)),J=Ue(D,W,O.getY(x)+.5);O.setXYZ(x,B,J,ki(B,J)),Y.setXY(x,(B-jo)/w,J/w)}V.computeVertexNormals();let it=Float32Array.from({length:O.count},(x,B)=>O.getZ(B));d(V,h(16777215,{map:C,side:ln}),null,a,{line:!1});let ht=h(15779983),tt=new Re;a.add(tt);for(let x=0;x<32;x++){let B=D+x*.5+.25,J=d(_(.09,.52,.3),ht,[jo+.03,B,ki(0,B)-.12],tt,{line:!1});J.rotation.x=B>3.5?Math.atan(.17):0}{let x=[];for(let B=D;B<W;B+=.3)x.push(new H(jo+.08,B,ki(0,B)+.04));d(new hr(new Es(x),40,.025,5),new Xn({color:zs}),null,a,{line:!1})}let mt={1:x=>[[new Nn(.34,x+4,x/2|0,0,6.3,1.5,1.65),[1.16,1.2,.86],[0,.06,.14],[.42,0,0]],[new Un(.33,.062,x/2.3|0,x+8),[1.16,.86,1],[0,.06,.14],[-1.15,0,0]]],2:x=>{let B=y(.3,x),J=B.attributes.position;for(let $=0;$<J.count;$++){let q=J.getY($)/.3;J.setXYZ($,J.getX($)*(.52+.3*q*q),J.getY($)*1.45,J.getZ($)*(.95+.1*q))}return B.computeVertexNormals(),[[B,[1,1,1],[0,0,.12]]]},3:x=>[[y(.4,x),[1.12,.8,.62],[0,0,.06]]],4:x=>{let B=y(.34,x),J=B.attributes.position;for(let $=0;$<J.count;$++){let q=J.getY($);J.setXYZ($,J.getX($)*1.3,q>0?q*.28:q*.55,J.getZ($)*(q>0?.85:.6))}return B.computeVertexNormals(),[[B,[1,1,1],[0,0,.05]]]},5:x=>[[y(.31,x),[1,1,.7],[0,0,.04]],[new Un(.115,.055,12,24),[1,1,1],[0,0,.24]]]},nt={};function ot(x,B,J=Bs[x],$){var v,P;let q=new Re;for(let[U,z,k,st]of nt[v=$?"s"+x:x]||(nt[v]=mt[x]($?14:28))){let pt=d(U,$||nt[P="m"+x]||(nt[P]=h(J,{map:b})),k,q);pt.scale.set(...z),st&&pt.rotation.set(...st)}let ft=nt.dk||(nt.dk=h(zs));if(x===5)d(new Li(.095,20),ft,[0,0,.262],q,{line:!1,cast:!1});else{let U=d(new Tn(.05,.05,.03,14),ft,x===1?[0,-.13,.42]:x===4?[0,-.05,.24]:x===2?[0,0,.4]:[0,.02,.31],q,{line:!1,cast:!1});U.rotation.x=1.57}if(x===1){let U=d(new Li(.31,28),nt.in1||(nt.in1=h(11565584)),[0,.05,.14],q,{line:!1,cast:!1});U.scale.set(1.16,.86,1),U.rotation.x=-1.15}return B.add(q),q}let Ct=x=>{x.updateMatrixWorld(!0);let B=x.matrixWorld.clone().invert(),J=new Map;x.traverse($=>{if(!$.isMesh)return;let q=$.material.uuid+$.castShadow,ft=J.get(q)||J.set(q,{m:$.material,c:$.castShadow,r:$.receiveShadow,l:[]}).get(q),v=$.geometry.index?$.geometry.toNonIndexed():$.geometry.clone();v.applyMatrix4(B.clone().multiply($.matrixWorld)),ft.l.push(v)}),x.clear();for(let $ of J.values()){let q=new Ne(Us($.l),$.m);q.castShadow=$.c,q.receiveShadow=$.r,x.add(q),$.l.forEach(ft=>ft.dispose())}return x},Dt=h(15978912),Qt=new Re,ct=[[-1.95,2.35,.75,.4],[-3.5,6.6,1.05,1.2],[-4.3,3.9,1.1,2],[-2.1,9.4,.8,2.2],[-6.6,2.4,1.2,.3],[-5.6,9.2,1.3,.9],[-3.1,12,1,.2],[-9,5.6,1.4,1.7]];a.add(Qt);let Lt=h(9226466,{map:b});for(let x=0;x<11;x++)for(let B=0;B<10;B++){let J=-1.42-B*1.22+x%2*-.5+Ve(-.16,.16),$=1+x*1.3+Ve(-.25,.25);if(ks()<.22||ct.some(ft=>Math.hypot(ft[0]-J,ft[1]-$)<ft[2]*.95+.3)){ks(),ks();continue}let q=ot(1+Math.floor(ks()*4),Qt,0,Lt);q.position.set(J,$,ki(J,$)),q.scale.setScalar(Ve(.75,1.05)),q.rotation.z=Ve(-.8,.8)}for(let x of[1.05,4.6,8.3,11.6]){let B=ot(4,Qt,0,Lt);B.position.set(.98,x,ki(0,x)),B.scale.setScalar(.75),B.rotation.z=Ve(-.8,.8)}Ct(Qt),Ct(tt);for(let[x,B,J,$]of ct){let q=new Di(J,J*.55,3).toNonIndexed();q.computeVertexNormals();let ft=d(q,Dt,[x,B,ki(x,B)+J*.25],a,{line:!1});ft.add(new nr(new or(q),new ws({color:zs}))),ft.rotation.set(1.57,$,0)}let kt=Array.from({length:v_},()=>{let x=new Re;a.add(x);let B=d(new Un(.1,.02,8,24),new Xn({color:zs,transparent:!0,opacity:.55}),[0,0,.02],x,{line:!1,cast:!1});return{g:x,nut:B,t:0,h:null}}),Wt=new Re;a.add(Wt);let Mt=0,jt=Hc(256,256,x=>{x.translate(128,128),x.fillStyle="#fff",x.beginPath();for(let B=0;B<28;B++){let J=B%2?58:96+B*37%28,$=B/28*6.283;x.lineTo(Math.cos($)*J,Math.sin($)*J)}x.fill()}),Me=new Ne(new qn(1,1),new Xn({map:jt,transparent:!0,depthWrite:!1,opacity:0}));a.add(Me);let Xt=320,fe=Array.from({length:Xt},()=>({p:[0,-99,0],v:[0,0,0],a:2,l:1,s:0,g:0,c:[1,1,1]})),Ae=0,Ot=new Ge,$t=new Xe(new Float32Array(Xt*3),3),_e=new Xe(new Float32Array(Xt*4),4),Be=new Xe(new Float32Array(Xt*3),3);Ot.setAttribute("position",$t),Ot.setAttribute("b",_e),Ot.setAttribute("c",Be);let ye={value:800},tn=new ir(Ot,new Fn({transparent:!0,depthWrite:!1,uniforms:{uH:ye},vertexShader:"attribute vec4 b; attribute vec3 c; varying vec4 vb; varying vec3 vc; uniform float uH; void main(){ vb=b; vc=c; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=b.x*uH*1.69/-m.z; }",fragmentShader:`varying vec4 vb; varying vec3 vc; void main(){ vec2 q=gl_PointCoord-.5; float d=length(q); if(d>.5||vb.y<.02) discard; float w=.5-fwidth(d)*2.5; gl_FragColor=vec4(mix(vc,vec3(.11,.075,.25),vb.z*smoothstep(w-.02,w,d)),1.);
#include <colorspace_fragment>
 }`}));tn.frustumCulled=!1,a.add(tn);let Le=new se,Ie=(x,B,J,$,q=16777215,ft=.4,v=.9,P=[0,0,.6])=>{for(let U=0;U<B;U++){let z=fe[Ae++%Xt],k=Math.random()*6.283,st=Math.sqrt(Math.random())*J;z.p=[...x],z.v=[Math.cos(k)*st+P[0],Math.sin(k)*st+ft+P[1],Math.random()*P[2]*J],z.a=0,z.l=v*(.6+Math.random()*.8),z.s=$*(.5+Math.random()),z.g=.5,Le.set(q),z.c=[Le.r,Le.g,Le.b]}},en=()=>{let x=fe[Ae++%Xt];x.p=[Ve(-2.5,3),o.position.y+Ve(-3,3),Ve(1,4)],x.v=[Ve(-.05,.05),Ve(-.04,.05),0],x.a=0,x.l=Ve(4,8),x.s=Ve(.012,.03),x.g=0,x.c=[1,1,1]},re=new Re;a.add(re);let G=x=>({line:!1,cast:!1,...x});d(new qn(60,30),h(tl),[4,9,-11],re,G());let nn=d(new qn(60,40),h(6040543),[0,0,7],re,G());nn.rotation.x=-1.57;let me=new Xn({color:16777215,fog:!1}),xe=h(14715466);for(let x=0;x<3;x++)for(let B=0;B<5;B++)d(new qn(1.5,1.7),me,[2.6+x*3.6,4.6+B*2.1,-10.9],re,G()),d(_(1.7,.1,.12),xe,[2.6+x*3.6,3.7+B*2.1,-10.85],re,G()),d(_(.08,1.8,.12),xe,[2.6+x*3.6,4.6+B*2.1,-10.85],re,G());let St=new Re;St.position.set(5.4,7.6,-7.2),St.rotation.set(.1,-.42,0),re.add(St);let Pe=new Re;St.add(Pe),d(_(4.4,17,.6),h(16092524),null,Pe,G());for(let x=0;x<60;x++){let B=d(y(Ve(.09,.18),10),nt[et="m"+(1+x%5)]||(nt[et]=h(Bs[1+x%5],{map:b})),[Ve(-2,2),Ve(-7.5,8),.34],Pe,G());B.scale.z=.6}let Jt=h(6040543),ee=h(16777215),I=[2.81,7.41];for(let x of I){d(_(9,.22,2),ee,[5.9,x-.11,-3.6],re,{cast:!1}),d(m(.045,8.6),Jt,[5.9,x+1.01,-2.72],re,{cast:!1}).rotation.z=1.57;for(let B=0;B<18;B++)d(new Tn(.018,.018,1.1,6),Jt,[1.55+B*.5,x+.49,-2.72],re,G())}for(let x=0;x<3;x++){let B=1.95+x*2.6;d(new Tn(.012,.012,4,5),xe,[B,14.1,-2.4],re,G()),d(new Di(.42,.34,20,1,!0),h(Bs[1+x*2],{side:ln}),[B,12.1,-2.4],re,G()),d(y(.14),new Xn({color:16774872}),[B,11.95,-2.4],re,G())}{let x=new Re;for(let B of[...re.children])B!==St&&x.add(B);re.add(x),Ct(x),Ct(Pe)}let S=[],K={ink:h(zs)},_t=x=>({H:[0,1.5,.46],C:[x*.04,2.24,.5],hs:[1,x*.12,0],ss:[1,-x*.16,0],hands:[-1,1].map(B=>({p:[B*.42,2.95+B*x*.3,.16],held:1,grip:"jug"})),feet:[-1,1].map(B=>({p:[B*.42,.62-B*x*.22,.1],dir:[B*.5,-.1,-1]})),look:Oe([.2,.6,-.6]),face:{}});function ut(x,B,J,$,q=re,ft=S.length+3){let v=0,P=()=>{let at=Math.sin(++v*127.1+ft*311.7)*43758.5;return at-Math.floor(at)},U=rd(P);U.hat=P()<.55?0:1+Math.floor(P()*3),U.cut===1&&(U.cut=0);let z=Vc(p,U,!0),k=new Re;k.position.set(x,B,J),k.scale.setScalar(.74),q.add(k);let st=$==="climb"?[_t(1),_t(-1)]:$==="walk"?[ts("down",0),ts("down",2)]:[ts($,ft),ts("up",ft,{a:.07}),ts("up",ft+1,{a:-.07})];$==="walk"&&st.forEach((at,gt)=>{let Ut=gt?1:-1;at.feet[0].p[2]+=Ut*.24,at.feet[1].p[2]-=Ut*.24,at.hands[0].p=[-.4,1.2,Ut*-.3],at.hands[1].p=[.4,1.2,Ut*.3]});let pt=st.map(at=>{z.update({...at,face:{mouth:ft%3?"calm":"grin"}});let gt=z.bake();return gt.castShadow=B<1&&$!=="climb",k.add(gt),gt});z.root.removeFromParent(),S.push({g:k,pose:pt,kind:$,ph:ft*1.7,x,y:B})}let bt=[[1.95,I[0],-3.1,"rail"],[2.72,I[0],-3.2,"rail"],[2.5,0,-1.2,"belay"],[3.5,0,.1,"hip"],[-1.15,-1.9,.3,"climb",St],[.6,.4,.3,"climb",St],[3.6,I[0],-3.1,"rail"],[2.05,I[1],-3.1,"rail"],[3,I[1],-3.2,"rail"],[-1.2,4,.3,"climb",St],[5,0,-4,"walk"],[3,0,-5.5,"walk"],[4.6,I[0],-3.2,"rail"],[6.2,I[0],-3.1,"rail"],[4.3,I[1],-3.1,"rail"]],Rt=()=>(bt.length&&ut(...bt.shift()),bt.length),rt=new Re;rt.position.set(2.28,2.83,-2.98),re.add(rt);let lt=h(15247452),At=h(16774112);d(m(.13,.26),lt,[.12,.28,-.1],rt).rotation.set(1,0,0),[-.07,.07].forEach(x=>d(m(.04,.2),At,[.12+x,.13,.02],rt));let Nt=new Re;Nt.position.set(.12,.5,.06),rt.add(Nt),d(y(.13,16),lt,null,Nt),d(y(.08,14),At,[0,-.035,.1],Nt),d(y(.028,10),K.ink,[0,-.01,.175],Nt,{line:!1}),[-1,1].forEach(x=>{d(y(.018,8),K.ink,[x*.052,.035,.118],Nt,{line:!1,cast:!1});let B=d(m(.036,.08),h(12088378),[x*.115,.03,-.01],Nt);B.rotation.z=x*.35});let N=new Re;N.position.set(.12,.24,-.28),rt.add(N),d(m(.03,.2),lt,[0,.12,0],N);let Q=Qu(ki,{hit:(x,B,J,$)=>{let q=Bt($,[0,0,.12]);Ie(q,14+J*16,1.4+J*1.5,.1+J*.05,16777215,.5,.8),Ie(q,6+J*8,2+J*1.6,.05,Bs[B],.4,.7)},grab:(x,B,J,$)=>Ie($,8+J*10,.7+J*.6,.1,16777215,.3,1),step:x=>Ie(x,3,.4,.05,16777215,.1,.5),miss:(x,B)=>Ie(B,16,1.2,.08,16777215,-.6,1),chalk:x=>{Ie(x,7,.5,.11,16777215,.5,1.1),e.chalk&&e.chalk()}}),dt=null,xt=!1,Et=0,Tt=0,Gt=0,vt=[0,0];function ie(){let x=Q,B=x.t,J=x.hip.p,$=x.chest.p,q=hn(x.hand[1].p,x.hand[0].p),ft=x.foot[1].p[1]-x.foot[0].p[1],v=Ee(($[0]-J[0])*.5,-.4,.4),{yaw:P,pit:U}=x,z=Math.sqrt(1-U*U),k=x.dangle>.4?"oh":x.tremble>.3?"grit":x.pump||x.smile>.6?"grin":x.fly&&x.fly.t>=4?"oh":"calm";return{H:J,C:$,hs:Oe([1,Ee(ft*.16,-.22,.22),0]),ss:Oe([1,Ee(q[1]*.2,-.3,.3)-v*.4,Ee(q[1]*.16,-.26,.26)+Math.tan(x.twist)]),arch:.035+x.dangle*.03,bag:x.bag.p[0],look:[Math.sin(P)*z,U,-Math.cos(P)*z],hair:x.hair.map(st=>st.p),face:{blink:x.blink,mouth:k,brow:x.flash+x.dangle-x.tremble*.6,gx:x.lookTo==="cam"?1:Ee(Math.sin(B*.8)*.5,-1,1),gy:0},hands:x.hand.map((st,pt)=>{let at=st.k!==null&&!st.tw,gt=pt?1:-1;return{p:at?Bt(st.p,od[x.tiers[st.k]]||od[0]):st.p,held:at,grip:at?__[x.tiers[st.k]]||"jug":x.pump&&st.k===null?"fist":st.tw?"sloper":x.dangle>.3?"relax":"crimp",dir:!at&&!st.tw&&x.dangle<.3?[gt*.1,1,-.1]:null}}),feet:x.foot.map((st,pt)=>{let at=pt?1:-1,gt=Ee(x.dangle*1.5);return{p:Bt(st.p,[0,-.02,gt>.5?0:-.07]),dir:qe([at*.55,-.08,-1],[at*.1,-.95,-.45],gt),pole:[at*1.1,.4,.3]}})}}let zt=0;function Pt(){let x=Q,B=x.t;if(xt){dt.root.position.set(0,0,1.75),dt.root.rotation.y=Math.PI+Et;let q=ts("hip",Gt,{blink:x.blink,mouth:Gt-zt<1.1?"grin":"calm",brow:Gt-zt<1.1?.6:0,look:[Math.sin(Gt*.5)*.16+Ee(Math.sin(Et),-.6,.6)*.9*Ee(Math.cos(Et)*2),.02,-1]});dt.update(q)}else dt.root.position.set(0,0,0),dt.root.rotation.y=0,dt.update(ie()),x.hairRoot=dt.hairRoot;if(kt.forEach((q,ft)=>{let v=x.tiers[ft]||0,P=x.holds[ft];if(!(ft>=x.spots.length)&&(q.t!==v&&(q.h&&q.g.remove(q.h),q.h=v?ot(v,q.g):null,q.t=v),q.nut.visible=!v,q.h&&P)){let U=P.size.p[0];q.h.scale.set(U*1.05,U*1.05,2-U),q.h.rotation.set(Math.sin(B*34+ft)*P.wob*.14,Math.cos(B*29+ft)*P.wob*.12,P.spin.p[0]+x.spots[ft][2]*.017)}}),x.fly){let q=x.fly;Mt!==q.t&&(Wt.clear(),ot(q.t,Wt),Mt=q.t);let ft=Ee((B-q.t0)/q.dur),v=ft*ft*(2-ft)*.4+ft*.6;Wt.visible=B>q.t0;let P=qe(q.from,q.to,v);P[1]+=Math.sin(ft*3.14)*1.1,Wt.position.set(...P),Wt.rotation.set((1-ft)*5,(1-ft)*3,(1-ft)*9),Math.random()<.5&&Ie(P,1,.1,.06,Bs[q.t],0,.4,[0,0,0])}else Wt.visible=!1,Mt=0;let J=x.lastHit,$=J?B-J.at:9;if($<1.1){let q=.13*ad[J.t]*Math.exp(-$*4);for(let ft=0;ft<O.count;ft++){let v=Math.hypot(O.getX(ft)-J.p[0],O.getY(ft)-J.p[1]);v<4&&O.setZ(ft,it[ft]-q*Math.exp(-v*.7)*Math.cos(v*3.4-$*17)*Ee($*7-v+1))}O.needsUpdate=!0,V.computeVertexNormals(),Se=!0}else if(Se){for(let q=0;q<O.count;q++)O.setZ(q,it[q]);O.needsUpdate=!0,V.computeVertexNormals(),Se=!1}Me.visible=$<.43,Me.visible&&(Me.position.set(J.p[0],J.p[1],J.p[2]+.05),Me.rotation.set(J.p[1]>3.3?.168:0,0,J.at),Me.material.opacity=1,Me.material.color.set(Bs[J.t]),Me.scale.setScalar(1.5*(.75+.45*ad[J.t])*($<.1?.6+$*4.5:1.08)));for(let q of S){let ft=q.kind==="climb"||q.kind==="walk"?0:Math.max(0,x.cheer-.25),v=Gt*1.2+q.ph,P=0;q.kind==="climb"?(P=Math.floor(v*.45)%2,q.g.position.y=q.y+.16*Math.sin(v*.5)):q.kind==="walk"?(P=Math.floor(v*1.7)%2,q.g.position.x=q.x+Math.sin(v*.12)*4,q.g.rotation.y=Math.cos(v*.12)>0?-1.57:1.57,q.g.position.y=Math.abs(Math.sin(v*1.7*3.14))*.03):(P=ft>.02?1+Math.floor(Gt*7+q.ph)%2:0,q.g.position.y=q.y+Math.abs(Math.sin(Gt*9+q.ph))*ft*.2,q.g.rotation.set(0,Math.PI+.5+Math.sin(v*.4)*.16,Math.sin(v*.7)*.025)),q.pose.forEach((U,z)=>{U.visible=z===P})}{let q=dt&&te()[1]>I[1]+.5;rt.position.y=(q?I[1]:I[0])+.02+Math.abs(Math.sin(Gt*11))*Math.max(0,x.dog-.3)*.16}N.rotation.z=Math.sin(Gt*(7+x.dog*12))*(.35+x.dog*.5),N.rotation.x=-.6,Nt.lookAt(te()[0],te()[1],3),Nt.rotateZ(Math.sin(Gt*.8)*.14)}let te=()=>xn==="dress"?[0,2,0]:Q.chest.p,Se=!1,ue=0,Ye=0,On=0,Bn=null;function ui(x=i.clientWidth,B=i.clientHeight){x===ue&&B===Ye||!x||!B||(ue=x,Ye=B,n.setSize(x,B,!1),o.aspect=x/B,ye.value=B*r)}let Cn=[-.22,.015,1],zn={home:()=>({at:[Q.cam.p[0]+.2,Q.cam.p[1]-.35,0],h:3.7,w:2.7,dir:Cn}),icon:()=>({at:[Q.cam.p[0]-.02,Q.cam.p[1]+.42,0],h:2.1,w:1.9,dir:Cn}),climb:()=>({at:[Q.cam.p[0]+.1,Q.cam.p[1]-.3,0],h:4,w:2.7,dir:Cn}),route:()=>{let x=Q.spots.length,B=1.4,J=Math.max(Q.spots[x-1][1]+1.2,6);return{at:[.1,(B+J)/2,.2],h:J-B,w:3,dir:Cn}},dress:()=>({at:[0,1.47,1.75],h:3.25,w:1.18,dir:[-.05,.02,1]})},xn="home",$n=new H,M=!1;function R(x){M||ui();let B=Q,J=B.t,$=Math.tan(o.fov*Math.PI/360),q=zn[xn](),ft=Bn||{x:0,y:0,w:ue,h:Ye},v=Math.max(q.h*Ye/ft.h,q.w*Ye/ft.w)*(xn==="climb"?1-B.zoom*.12:1),P=v/(2*$),U=xt?0:1,z=B.shake*.05*U,k=(Math.sin(J*71)+Math.sin(J*113))*z,st=(Math.cos(J*83)+Math.sin(J*97))*z,pt=q.at[0]+k,at=q.at[1]+st;o.position.set(pt+q.dir[0]*P+Math.sin(J*.23)*.2*U,at+q.dir[1]*P+Math.sin(J*.31)*.1*U,q.at[2]+P),o.lookAt(pt,at,q.at[2]),o.rotation.z+=B.kick.p[0]*.012*U,o.setViewOffset(ue,Ye,ue/2-ft.x-ft.w/2,Ye/2-ft.y-ft.h/2,ue,Ye),a.fog.near=P+6,a.fog.far=P+33,o.far=P+40,o.updateProjectionMatrix();let gt=xt?1.4:q.at[1],Ut=xt?0:B.dim,qt=Ee(v/2+.8,4.2,9),Yt=L.shadow.camera;Math.abs(Yt.top-qt)>.4&&(Yt.left=Yt.bottom=-qt,Yt.right=Yt.top=qt,Yt.updateProjectionMatrix()),A.intensity=1.35*(1-Ut*.25),L.intensity=2.5*(1-Ut*.2),L.position.set(-4.5,gt+7,xt?9.5:7.5),L.target.position.set(0,gt-.3,xt?1:0),a.fog.color.set(tl).multiplyScalar(1-Ut*.5),a.background.copy(a.fog.color),On-=x,On<0&&(en(),On=.3),fe.forEach((j,yt)=>{if(j.a>1){_e.setXYZW(yt,0,0,0,0);return}let wt=x*B.slow;j.a+=wt/j.l,j.g&&(j.v=j.v.map(Vt=>Vt*Math.exp(-wt*2.6)),j.v[1]-=j.g*wt),j.p=Bt(j.p,j.v,wt);let Ht=Ee(j.a);$t.setXYZ(yt,...j.p),_e.setXYZW(yt,j.g?j.s*(Ht<.2?Ht*5:1)*(1-Math.max(0,Ht-.4)/.6):j.s,j.g?1-Ht+.03:Math.sin(Ht*3.14)*.8,j.g?1:0,yt),Be.setXYZ(yt,...j.c)}),$t.needsUpdate=_e.needsUpdate=Be.needsUpdate=!0,n.render(a,o)}let E=x=>{r=x,n.setPixelRatio(r),l.value=4.6*r,ye.value=Ye*r},X=()=>{Pt(),R(0)},Z={sim:Q,still:X,more:Rt,fig:()=>dt,ready:()=>n.compileAsync?n.compileAsync(a,o):Promise.resolve(),load(x,B,J){if(Q.load(x,B,J),kt.forEach(($,q)=>{let ft=Q.spots[q];$.g.visible=!!ft,ft&&($.g.position.set(ft[0],ft[1],ki(ft[0],ft[1])),$.g.rotation.x=ft[1]>3.3?.168:0)}),fe.forEach($=>{$.a=2}),dt&&!xt)for(let $=0;$<48;$++)Q.step(1/60),$%8===0&&Pt()},look(x,B){xn=x,Bn=B;let J=x==="dress";J!==xt&&(xt=J,Et=J?.35:0,zt=-9)},wear(x){let B=dt;dt=Vc(p,x),a.add(dt.root),B&&B.dispose(),xt&&B&&(zt=Gt)},tick(x){Q.step(xt?0:x),Gt+=x,xt&&(Q.blink=Math.max(0,Q.blink-x*7),Gt>Tt&&(Q.blink=1,Tt=Gt+2+Math.random()*3)),Pt(),R(x)},turn(x){Et+=x},chalk:()=>Q.chalk(),jug(){Q.holds[0]&&(Q.holds[0].spin.v[0]=60)},where(x){return $n.set(...x==="climber"?Bt(Q.chest.p,[0,-.35,0]):Array.isArray(x)?x:Q.at(x)).project(o),[($n.x+1)/2*ue,(1-$n.y)/2*Ye]},softer(){return r<=1?!1:(E(Math.max(1,r*.72)),!0)},snap(x,B,J,$,q){let ft=[ue,Ye,xn,Bn,r,xt];for(E(1),l.value=J/180,M=!0,xt=$==="dress",xn=$,Bn=q,ui(B,J);Rt(););Pt(),R(0),x.drawImage(i,0,0,B,J),[,,xn,Bn,,xt]=ft,M=!1,E(ft[4]),ue=0,ui(ft[0],ft[1]),ft[0]&&X()},info:()=>({...n.info.render,...n.info.memory}),dispose(){n.dispose(),n.forceContextLoss()}};return Z.wear(t),Z}return pd(M_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
